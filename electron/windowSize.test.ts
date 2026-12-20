import { describe, expect, it } from "vitest";
import { OVERLAY_WIDTH, fitHeight } from "./windowSize";

// Janela falsa que imita o Windows com escala de tela (125%, 150%...): depois
// de cada setSize, getSize devolve 1 px a mais de largura.
function driftingWindow() {
	let size = [OVERLAY_WIDTH, 390];
	const widths: number[] = [];
	return {
		widths,
		getSize: () => size,
		getPosition: () => [100, 100],
		setSize: (w: number, h: number) => {
			widths.push(w);
			size = [w + 1, h];
		},
		setMinimumSize: (w: number) => {
			if (w > 0) widths.push(w);
		},
		setMaximumSize: (w: number) => {
			if (w > 0) widths.push(w);
		},
	};
}

const workArea = { y: 0, height: 1080 };

describe("fitHeight", () => {
	it("a largura fica em 320 mesmo quando o Windows devolve 1 px a mais a cada ajuste", () => {
		const win = driftingWindow();
		for (let i = 0; i < 50; i++) fitHeight(win, 400 + (i % 3), workArea);
		expect(new Set(win.widths)).toEqual(new Set([OVERLAY_WIDTH]));
	});

	it("a altura segue o conteúdo, entre 80 px e o fim da tela", () => {
		const win = driftingWindow();
		expect(fitHeight(win, 412.3, workArea)).toBe(413);
		expect(fitHeight(win, 20, workArea)).toBe(80);
		expect(fitHeight(win, 5000, workArea)).toBe(1080 - 100 - 8);
	});
});
