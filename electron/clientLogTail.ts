import fs from "node:fs";
import { BrowserWindow } from "electron";
import { parseLogLine } from "./logLine.js";

// Acompanha o logs/Client.txt do Path of Exile 2 e avisa a interface.
// Só lê o arquivo de texto: não toca no processo do jogo.
//
// Canais enviados para a interface:
//   overlay:area-id       ID interno da área ("G1_1"), igual em qualquer idioma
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
	let watching: { path: string; offset: number } | null = null;

	function stop() {
		if (watching) fs.unwatchFile(watching.path);
		watching = null;
	}

	function sendArea(id: string) {
		console.log("[clientLogTail] area id =", id);
		win.webContents.send("overlay:area-id", id);
		hooks.onZoneEntered?.();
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
		if (ev.type === "area") sendArea(ev.id);
		else if (ev.type === "name") sendName(ev.name);
		else sendSceneCleared(ev.kind, false);
	}

	// Ao abrir: lê os últimos ~64 KB e descobre onde o jogador está agora.
	// Andando de trás para frente, o primeiro sinal decide:
	//  - cena vazia → jogador na tela de personagem: esconde já;
	//  - nome da cena → procura o ID da mesma entrada (a linha "Generating"
	//    vem logo antes) e manda os dois, ID primeiro;
	//  - ID → manda o ID.
	function catchUp(p: string, size: number) {
		const scanSize = Math.min(size, 64 * 1024);
		if (scanSize <= 0) return;
		try {
			const fd = fs.openSync(p, "r");
			const buf = Buffer.alloc(scanSize);
			fs.readSync(fd, buf, 0, scanSize, size - scanSize);
			fs.closeSync(fd);
			const lines = buf.toString("utf8").split(/\r?\n/);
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
						sendArea(ev.id);
						return;
					}
					name = ev.name;
					continue;
				}
				// Já temos o nome; o ID da mesma entrada vem antes dele (pode haver
				// uma cena vazia da tela de carregamento no meio). Outro nome = outra
				// entrada: para.
				if (ev.type === "scene-cleared") continue;
				if (ev.type === "area") sendArea(ev.id);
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
		const stat = fs.statSync(p);
		console.log("[clientLogTail] watching", p, "size=" + stat.size);

		catchUp(p, stat.size);

		watching = { path: p, offset: stat.size };
		fs.watchFile(p, { interval: 1000 }, (curr) => {
			if (!watching) return;
			if (curr.size < watching.offset) watching.offset = 0; // arquivo recriado
			const len = curr.size - watching.offset;
			if (len <= 0) return;
			const fd = fs.openSync(watching.path, "r");
			const buf = Buffer.alloc(len);
			fs.readSync(fd, buf, 0, len, watching.offset);
			fs.closeSync(fd);
			watching.offset = curr.size;
			for (const line of buf.toString("utf8").split(/\r?\n/)) emit(line);
		});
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
