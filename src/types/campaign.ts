// Formato dos dados da campanha do Path of Exile 2 (versão 1.0).

export type ActId = "ato1" | "ato2" | "ato3" | "ato4" | "ato5" | "ato6";

// perm = bônus permanente (vida, resistência, espírito, pontos de passiva...)
export type RewardKind = "perm" | "gema" | "item" | "outro";
export type Reward = { text: string; kind: RewardKind };

export type Verdict = "vale" | "pule";

export type Task = {
	id: string; // único no guia todo, ex. "ato1-margem-boss-miller"
	text: string; // PT-BR; marcações {npc:X} {boss:X} {loc:X} {item:X}
	kind: "principal" | "opcional";
	boss?: boolean;
	rewards?: Reward[];
	verdict?: Verdict; // obrigatório quando kind === "opcional"
	unconfirmed?: boolean; // menos de duas fontes concordam
	note?: string; // dica curta PT-BR
};

export type Zone = {
	id: string; // slug único no guia todo
	name: string; // nome no cliente em inglês
	namePt?: string; // nome oficial PT-BR, se uma fonte tiver
	areaIds: string[]; // IDs internos do log; inclui sub-áreas laterais; [] se desconhecido
	level?: string; // "1" ou "2-3"
	town?: boolean;
	waypoint?: boolean;
	route?: string; // dica de caminho PT-BR, uma linha
	tasks: Task[];
};

export type Act = { id: ActId; label: string; title: string; zones: Zone[] };
