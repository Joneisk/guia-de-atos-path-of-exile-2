import { BrowserWindow, clipboard } from "electron";

// Explicador de item: quando LIGADO pelo jogador, olha a área de transferência
// e manda para a tela o texto de item que o próprio jogador copiou no jogo
// com Ctrl+C. Não aperta teclas nem toca no jogo: só lê o que foi copiado.
const POLL_MS = 500;
const ITEM_HEADER = /^(Item Class|Classe do Item):/;

export function createClipboardWatch(getWin: () => BrowserWindow | null) {
	let timer: ReturnType<typeof setInterval> | null = null;
	let last = "";

	function tick() {
		let text: string;
		try {
			text = clipboard.readText();
		} catch {
			return;
		}
		if (text === last) return;
		last = text;
		if (ITEM_HEADER.test(text.trimStart())) getWin()?.webContents.send("overlay:item-text", text);
	}

	return {
		setEnabled(on: boolean) {
			if (on && !timer) {
				// O que já estava copiado antes de ligar não conta.
				try {
					last = clipboard.readText();
				} catch {
					last = "";
				}
				timer = setInterval(tick, POLL_MS);
			} else if (!on && timer) {
				clearInterval(timer);
				timer = null;
			}
		},
		dispose() {
			if (timer) clearInterval(timer);
			timer = null;
		},
	};
}
