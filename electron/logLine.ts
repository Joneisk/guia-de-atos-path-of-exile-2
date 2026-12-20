// Interpreta uma linha do Client.txt do Path of Exile 2.
// Só leitura de texto: nada aqui toca no processo do jogo.

export type LogEvent =
	| { type: "area"; id: string }
	| { type: "name"; name: string }
	| { type: "scene-cleared"; kind: string };

// ID interno da área ("G1_1"): igual em qualquer idioma do cliente.
const GEN_RE = /Generating level \d+ area "([^"]+)"/;
// Nome exibido da cena; "(null)"/"(unknown)" marcam a tela de transição.
const SCENE_RE = /\[SCENE\] Set Source \[(.+?)\]/;
const SCENE_BLANK = new Set(["(null)", "(unknown)"]);
const ENTERED_EN_RE = /You have entered ([^.\r\n]+?)\./;
// Frase do cliente em português: não confirmada, serve só de reserva.
const ENTERED_PT_RE = /Você entrou em ([^.\r\n]+?)\./;

export function parseLogLine(line: string): LogEvent | null {
	const gen = line.match(GEN_RE);
	if (gen) return { type: "area", id: gen[1].trim() };

	const scene = line.match(SCENE_RE);
	if (scene) {
		const value = scene[1].trim();
		return SCENE_BLANK.has(value) ? { type: "scene-cleared", kind: value } : { type: "name", name: value };
	}

	const entered = line.match(ENTERED_EN_RE) ?? line.match(ENTERED_PT_RE);
	if (entered) return { type: "name", name: entered[1].trim() };

	return null;
}
