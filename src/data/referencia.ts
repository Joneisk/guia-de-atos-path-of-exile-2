// Conteúdo de consulta para iniciantes: moedas, termos e dicas de primeira vez.

export type Moeda = { nome: string; faz: string; campanha: string };

// Fontes: poe-vault.com/poe2/guides/currency-and-crafting e
// allthings.how/path-of-exile-2-currency (consultados em 21/12/2026).
export const moedas: Moeda[] = [
	{ nome: "Orb of Transmutation", faz: "Item normal (branco) → mágico (azul), 1 modificador", campanha: "Use à vontade" },
	{ nome: "Orb of Augmentation", faz: "Põe mais 1 modificador num item mágico", campanha: "Use à vontade" },
	{ nome: "Regal Orb", faz: "Item mágico → raro, mantendo o que tinha e somando 1", campanha: "Use em armas e peças boas" },
	{ nome: "Orb of Alchemy", faz: "Item normal → raro direto", campanha: "Use em armas ou bases boas" },
	{ nome: "Exalted Orb", faz: "Põe mais 1 modificador num item raro", campanha: "Guarde: vale muito na troca" },
	{ nome: "Chaos Orb", faz: "Tira 1 modificador aleatório de um raro e põe outro", campanha: "Guarde" },
	{ nome: "Orb of Annulment", faz: "Tira 1 modificador aleatório, sem repor", campanha: "Guarde" },
	{ nome: "Divine Orb", faz: "Sorteia de novo os números dos modificadores", campanha: "Guarde: é a moeda mais valiosa do dia a dia" },
	{ nome: "Vaal Orb", faz: "Corrompe o item: resultado imprevisível e sem volta", campanha: "Não use em item que está vestindo" },
	{ nome: "Artificer's Orb", faz: "Abre 1 encaixe (socket) para runa em arma ou armadura", campanha: "Use: runa de resistência ajuda muito" },
];

export type Termo = { termo: string; explica: string };

export const glossario: Termo[] = [
	{ termo: "Espírito (Spirit)", explica: "Recurso para manter ativas gemas permanentes (auras, arautos, lacaios). Vem de recompensas da campanha e de alguns itens." },
	{ termo: "Gema bruta (Uncut)", explica: "Gema sem habilidade definida: você escolhe qual habilidade ela vira ao usar." },
	{ termo: "Gema de suporte", explica: "Encaixa numa habilidade e muda como ela funciona (mais dano, mais projéteis...)." },
	{ termo: "Charm (patuá)", explica: "Frasco que dispara sozinho numa situação, como ao ser congelado ou eletrocutado." },
	{ termo: "Runa", explica: "Vai no encaixe de arma ou armadura. As de resistência salvam na campanha." },
	{ termo: "Resistências", explica: "Diminuem dano de fogo, frio, raio e caos. O máximo normal é 75%. Cada ato tira 10% delas." },
	{ termo: "Escudo de energia", explica: "Camada que absorve dano antes da vida e recarrega sozinha se você não apanhar." },
	{ termo: "Evasão / Armadura", explica: "Evasão faz golpes errarem; armadura reduz dano físico dos golpes." },
	{ termo: "Ascensão", explica: "Subclasse com pontos especiais. Vem das provas: Trial of the Sekhemas (Ato 2) e Trial of Chaos (Ato 3)." },
	{ termo: "Barya / Ultimatum", explica: "Chaves das provas de ascensão. A missão da campanha entrega a primeira de cada." },
	{ termo: "Checkpoint", explica: "Ponto de retorno ao morrer dentro da área. Diferente do waypoint, não serve para viajar." },
	{ termo: "Cambalhota (dodge roll)", explica: "Rolar para desviar. Ataques que piscam em vermelho com som pedem a cambalhota." },
];

// Dica que aparece uma vez na primeira visita à área (chave = id da zona).
export const dicasPrimeiraVez: Record<string, string> = {
	"a1-cidade-1": "Cidade: venda itens que não usa (botão direito no vendedor) e troque fragmentos por moedas.",
	"a1-clearfell": "Checkpoints (pedras brilhantes) são onde você volta ao morrer. Waypoints servem para viajar entre áreas.",
	"a2-trial": "Trial of the Sekhemas: a primeira ascensão. Sua 'honra' cai ao apanhar; se zerar, você sai da prova.",
	"a3-trial-chaos": "Trial of Chaos: escolha a cada sala um modificador ruim para os monstros. Fuja dos que você não aguenta.",
	"a4-kingsmarch-1": "Kingsmarch: viaje de barco entre as ilhas. A ordem das ilhas é livre; o guia segue a mais segura.",
};
