import fs from "node:fs";
import { BrowserWindow } from "electron";
import { LineBuffer } from "./lineBuffer.js";
import { parseLogLine } from "./logLine.js";

// De quanto em quanto tempo olhar o fim do Client.txt.
const POLL_MS = 400;
// Quanto do fim do log ler ao abrir para achar o nível atual do personagem.
const LEVEL_SCAN_BYTES = 2 * 1024 * 1024;

// Tamanho real do arquivo, lido por um handle aberto agora. No Windows o
// tamanho que fs.stat/fs.watchFile veem só é atualizado de tempos em tempos
// enquanto o jogo mantém o arquivo aberto, e o overlay ficava áreas atrasado.
// Abrir o arquivo e perguntar pelo handle sempre dá o tamanho certo.
function openWithSize(p: string): { fd: number; size: number } | null {
	try {
		const fd = fs.openSync(p, "r");
		return { fd, size: fs.fstatSync(fd).size };
	} catch {
		return null;
	}
}

// Acompanha o logs/Client.txt do Path of Exile 2 e avisa a interface.
// Só lê o arquivo de texto: não toca no processo do jogo.
//
// Canais enviados para a interface:
//   overlay:area-id       ID interno da área ("G1_1") e o nível dela, igual em qualquer idioma
//   overlay:level-up      personagem subiu de nível (nome, classe, nível)
//   overlay:death         personagem morreu (nome)
//   overlay:zone-entered  nome exibido da área (reserva quando o ID não é conhecido)
//   overlay:scene-cleared tela de personagem / transição

type TailHooks = {
	onSceneCleared?: (opts: { immediate: boolean }) => void;
	onZoneEntered?: () => void;
};

export function createClientLogTail(
	getPath: () => string | null,
	win: BrowserWindow,
	hooks: TailHooks = {},
) {
	let watching: { path: string; offset: number; timer: ReturnType<typeof setInterval> } | null = null;
	const lineBuf = new LineBuffer();

	function stop() {
		if (watching) clearInterval(watching.timer);
		watching = null;
		lineBuf.reset();
	}

	function sendArea(id: string, level: number | null) {
		console.log("[clientLogTail] area id =", id, "level =", level);
		win.webContents.send("overlay:area-id", id, level);
		hooks.onZoneEntered?.();
	}

	function sendLevelUp(name: string, className: string, level: number) {
		win.webContents.send("overlay:level-up", { name, className, level });
	}

	function sendName(name: string) {
		console.log("[clientLogTail] area name =", name);
		win.webContents.send("overlay:zone-entered", name);
		hooks.onZoneEntered?.();
	}

	function sendSceneCleared(kind: string, immediate: boolean) {
		console.log("[clientLogTail] scene cleared =", kind);
		win.webContents.send("overlay:scene-cleared", kind);
		hooks.onSceneCleared?.({ immediate });
	}

	function emit(line: string) {
		const ev = parseLogLine(line);
		if (!ev) return;
		if (ev.type === "area") sendArea(ev.id, ev.level);
		else if (ev.type === "name") sendName(ev.name);
		else if (ev.type === "level-up") sendLevelUp(ev.name, ev.className, ev.level);
		else if (ev.type === "death") win.webContents.send("overlay:death", { name: ev.name });
		else sendSceneCleared(ev.kind, false);
	}

	// Ao abrir: lê os últimos ~64 KB e descobre onde o jogador está agora.
	// Andando de trás para frente, o primeiro sinal decide:
	//  - cena vazia → jogador na tela de personagem: esconde já;
	//  - nome da cena → procura o ID da mesma entrada (a linha "Generating"
	//    vem logo antes) e manda os dois, ID primeiro;
	//  - ID → manda o ID.
	function readTail(fd: number, size: number, bytes: number): string[] {
		const scanSize = Math.min(size, bytes);
		if (scanSize <= 0) return [];
		const buf = Buffer.alloc(scanSize);
		fs.readSync(fd, buf, 0, scanSize, size - scanSize);
		return buf.toString("utf8").split(/\r?\n/);
	}

	// Ao abrir: o nível atual do personagem é a última subida de nível do log.
	function catchUpLevel(fd: number, size: number) {
		const tail = readTail(fd, size, LEVEL_SCAN_BYTES);
		for (let i = tail.length - 1; i >= 0; i--) {
			const ev = parseLogLine(tail[i]);
			if (ev?.type === "level-up") {
				sendLevelUp(ev.name, ev.className, ev.level);
				return;
			}
		}
	}

	function catchUp(fd: number, size: number) {
		try {
			catchUpLevel(fd, size);
			const lines = readTail(fd, size, 64 * 1024);
			let name: string | null = null;
			for (let i = lines.length - 1; i >= 0; i--) {
				const ev = parseLogLine(lines[i]);
				if (!ev) continue;
				if (name === null) {
					if (ev.type === "scene-cleared") {
						sendSceneCleared(ev.kind, true);
						return;
					}
					if (ev.type === "area") {
						sendArea(ev.id, ev.level);
						return;
					}
					if (ev.type !== "name") continue;
					name = ev.name;
					continue;
				}
				// Já temos o nome; o ID da mesma entrada vem antes dele (pode haver
				// uma cena vazia da tela de carregamento no meio). Outro nome = outra
				// entrada: para.
				if (ev.type === "scene-cleared" || ev.type === "level-up" || ev.type === "death") continue;
				if (ev.type === "area") sendArea(ev.id, ev.level);
				break;
			}
			if (name !== null) sendName(name);
		} catch (e) {
			console.warn("[clientLogTail] catch-up scan failed:", e);
		}
	}

	function start() {
		const p = getPath();
		if (!p || !fs.existsSync(p)) {
			console.log("[clientLogTail] no path or file does not exist:", p);
			return;
		}
		const opened = openWithSize(p);
		if (!opened) return;
		console.log("[clientLogTail] watching", p, "size=" + opened.size);
		catchUp(opened.fd, opened.size);
		fs.closeSync(opened.fd);

		const state = { path: p, offset: opened.size, timer: setInterval(poll, POLL_MS) };
		watching = state;

		function poll() {
			if (watching !== state) return;
			const now = openWithSize(state.path);
			if (!now) return; // arquivo sumiu por um instante (jogo girando o log)
			try {
				if (now.size < state.offset) {
					state.offset = 0; // arquivo recriado
					lineBuf.reset();
				}
				const len = now.size - state.offset;
				if (len <= 0) return;
				const buf = Buffer.alloc(len);
				const read = fs.readSync(now.fd, buf, 0, len, state.offset);
				state.offset += read;
				for (const line of lineBuf.push(buf.subarray(0, read))) emit(line);
			} catch (e) {
				console.warn("[clientLogTail] read failed:", e);
			} finally {
				fs.closeSync(now.fd);
			}
		}
	}

	return {
		start,
		stop,
		restart() {
			stop();
			start();
		},
	};
}
