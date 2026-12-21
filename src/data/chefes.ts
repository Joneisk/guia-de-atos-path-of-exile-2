// Fichas curtas dos chefes de ato: o que mata iniciantes e como evitar.
// Escritas em português a partir dos guias citados em `fonte` (versão 1.0).
// Chave = id da tarefa do chefe nos dados da campanha.

export type BossInfo = {
	dano: string; // tipos de dano principais
	preparo: string[]; // o que levar / ajustar antes
	perigos: string[]; // golpes que mais matam e como escapar
	fonte: string;
};

export const chefes: Record<string, BossInfo> = {
	"a1-manor-geonor": {
		dano: "Frio e físico; congela rápido",
		preparo: [
			"Leve um Thawing Charm (tira o congelamento)",
			"Pegue o +10% res. a frio da Beira e some mais no equipamento",
			"Entre com frascos cheios; os lacaios da névoa recarregam",
		],
		perigos: [
			"Estocada gelada em linha reta: saia da linha",
			"Investida com a espada apontada: role para o lado",
			"Círculos de runas no chão: não pise, congelam",
			"Fase 2, feixes de luz caindo: não pare de andar",
		],
		fonte: "https://conquestcapped.com/guides/path-of-exile-2/count-geonor/",
	},
	"a2-dreadnought-jamanra": {
		dano: "Elétrico e físico, um pouco de fogo; fraco a frio",
		preparo: [
			"Resistência elétrica o mais alta possível (o +10% do Ato 2 ajuda)",
			"Preencha todos os espaços de charm",
			"Guarde cargas de frasco para a segunda arena",
		],
		perigos: [
			"Tempestade de areia: corra para trás do escudo da Asala",
			"Pilares com raio entre eles: nunca fique no meio nem encurralado na borda",
			"Tornados deixam lento antes de um golpe forte: fique longe",
			"Muita coisa ao mesmo tempo: pare de atacar e reposicione",
		],
		fonte: "https://conquestcapped.com/guides/path-of-exile-2/jamanra/",
	},
	"a3-chambers-doryani": {
		dano: "Físico, frio, fogo e elétrico",
		preparo: ["Equilibre as três resistências elementais", "Frascos cheios: são duas barras de vida"],
		perigos: [
			"Punho gigante que desacelera antes de bater: saia do caminho",
			"Disparos que caem do céu após carregar: continue andando ou role",
			"Lasers girando no sentido horário: vá para o lado direito de onde começam",
			"Armadilhas de cristal acendendo: role para longe",
		],
		fonte: "https://poe-vault.com/poe2/guides/act-3-boss-guide",
	},
	"a4-heart-tavakai": {
		dano: "Físico, fogo, frio e elétrico, mais Corrupted Blood",
		preparo: [
			"Priorize resistência a fogo (um golpe dele reduz essa resistência)",
			"Charms contra as afecções que mais te pegam",
			"Frascos cheios: ele volta com vida cheia em cada uma das 3 fases",
		],
		perigos: [
			"Fase 2, chuva de projéteis: fique onde ele estava ao disparar, não fuja",
			"Marca de Kitava: o dano que você leva cura ele por 15 s; jogue seguro",
			"Fase 3, espinhos diagonais brilhando: saia deles quando ele se curvar",
			"Vários perigos juntos: fuja primeiro do pior e não pare",
		],
		fonte: "https://conquestcapped.com/guides/path-of-exile-2/tavakai/",
	},
	"a5-square-lumerius": {
		dano: "Físico, fogo e elétrico",
		preparo: [
			"Chegue perto do nível 60 com fogo e elétrico altos (confira a resistência já no fim do Ato 5)",
			"Mais vida/escudo de energia e botas com velocidade de movimento",
			"Guarde cargas de frasco para a segunda forma",
		],
		perigos: [
			"Martelo erguido: saia da área, não comece um ataque longo",
			"Artilharia dos oficiais: saia dos círculos marcados no chão",
			"Fase 2, raios em linha: atravesse a linha antes de disparar",
			"Anel ou jato de fogo: ande de lado pela abertura; não confie num canto",
		],
		fonte: "https://expcarry.com/poe-2-lumerius",
	},
	"a6-nexus-beast": {
		dano: "Principalmente físico (inclui Corrupted Blood); elementos nas fases finais",
		preparo: [
			"Fogo, frio e elétrico em 75% e alguma defesa física (armadura)",
			"Nível perto de 64, botas rápidas e frascos cheios",
		],
		perigos: [
			"Fase 1, feixe ao recuar: saia de lado, não para trás",
			"Fase 1, retângulo físico grande: saia pelo lado mais perto",
			"Fase 2, feixes de fogo, frio e raio em sequência: ande entre as áreas seguras",
			"Fase 3, pouso com onda de projéteis: desvie do pouso e ache um vão na onda",
		],
		fonte: "https://expcarry.com/poe-2-act-6-final-boss-guide",
	},
};
