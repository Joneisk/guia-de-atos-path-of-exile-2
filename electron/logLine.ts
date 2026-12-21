// Interpreta uma linha do Client.txt do Path of Exile 2.
// Só leitura de texto: nada aqui toca no processo do jogo.

export type LogEvent =
	| { type: "area"; id: string; level: number | null }
	| { type: "level-up"; name: string; className: string; level: number }
	| { type: "death"; name: string }
	| { type: "name"; name: string }
	| { type: "scene-cleared"; kind: string };

// Toda linha começa com data, hora, números e "[NÍVEL Client N] ". As regras
// abaixo exigem a mensagem logo depois disso: chat ("#Fulano: ...") não casa.
const PREFIX = String.raw`^[^\[]*\[[A-Z]+ Client \d+\] `;

// ID interno da área ("G1_1"): igual em qualquer idioma do cliente.
const GEN_RE = new RegExp(PREFIX + String.raw`Generating level (\d+) area "([^"]+)"`);
// Nome exibido da cena; "(null)"/"(unknown)" marcam a tela de transição.
const SCENE_RE = new RegExp(PREFIX + String.raw`\[SCENE\] Set Source \[(.+?)\]`);
const SCENE_BLANK = new Set(["(null)", "(unknown)"]);
const ENTERED_EN_RE = new RegExp(PREFIX + String.raw`: You have entered ([^.\r\n]+?)\.`);
// Frase do cliente em português: não confirmada, serve só de reserva.
// Mensagens do jogo para o jogador começam com ": " (chat de outros começa com
// "#", "@", "$"...). Frases confirmadas no Exiled Exchange 2 (en e pt).
const LEVEL_EN_RE = new RegExp(PREFIX + String.raw`: (.+) \((.+)\) is now level (\d+)\s*$`);
const LEVEL_PT_RE = new RegExp(PREFIX + String.raw`: (.+) \((.+)\) chegou ao nível (\d+)\s*$`);
const DEATH_EN_RE = new RegExp(PREFIX + String.raw`: (.+) has been slain\.`);
// Frase em português ainda não confirmada: serve de reserva.
const DEATH_PT_RE = new RegExp(PREFIX + String.raw`: (.+) foi mort[oa]\.`);
const ENTERED_PT_RE = new RegExp(PREFIX + String.raw`: Você entrou em ([^.\r\n]+?)\.`);

export function parseLogLine(line: string): LogEvent | null {
	const gen = line.match(GEN_RE);
	if (gen) return { type: "area", id: gen[2].trim(), level: Number(gen[1]) };

	const lvl = line.match(LEVEL_EN_RE) ?? line.match(LEVEL_PT_RE);
	if (lvl) return { type: "level-up", name: lvl[1].trim(), className: lvl[2].trim(), level: Number(lvl[3]) };

	const death = line.match(DEATH_EN_RE) ?? line.match(DEATH_PT_RE);
	if (death) return { type: "death", name: death[1].trim() };

	const scene = line.match(SCENE_RE);
	if (scene) {
		const value = scene[1].trim();
		return SCENE_BLANK.has(value) ? { type: "scene-cleared", kind: value } : { type: "name", name: value };
	}

	const entered = line.match(ENTERED_EN_RE) ?? line.match(ENTERED_PT_RE);
	if (entered) return { type: "name", name: entered[1].trim() };

	return null;
}
