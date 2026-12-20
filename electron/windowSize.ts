// Tamanho da janela do overlay: largura fixa, altura acompanha o conteúdo.
//
// A largura nunca é lida da janela: no Windows com escala de tela (125%,
// 150%...) getSize pode devolver 1 px a mais a cada ajuste, e mandar esse
// valor de volta fazia a janela crescer até passar da tela.

export const OVERLAY_WIDTH = 320;

export type SizableWindow = {
	getPosition(): number[];
	setSize(width: number, height: number): void;
	setMinimumSize(width: number, height: number): void;
	setMaximumSize(width: number, height: number): void;
};

export function fitHeight(win: SizableWindow, requested: number, workArea: { y: number; height: number }): number {
	const [, winY] = win.getPosition();
	const maxH = workArea.y + workArea.height - winY - 8;
	const newH = Math.min(Math.max(Math.ceil(requested), 80), maxH);
	// Solta a trava de tamanho, ajusta e trava de novo: o usuário não
	// consegue redimensionar arrastando a borda.
	win.setMinimumSize(0, 0);
	win.setMaximumSize(0, 0);
	win.setSize(OVERLAY_WIDTH, newH);
	win.setMinimumSize(OVERLAY_WIDTH, newH);
	win.setMaximumSize(OVERLAY_WIDTH, newH);
	return newH;
}
