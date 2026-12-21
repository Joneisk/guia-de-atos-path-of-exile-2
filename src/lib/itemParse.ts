// Lê o texto que o próprio jogo põe na área de transferência quando o
// JOGADOR aperta Ctrl+C sobre um item, e explica os modificadores em
// português. O app nunca aperta teclas: só lê o que o jogador copiou.
//
// Frases em inglês e português dos modificadores tiradas dos dados do
// Exiled Exchange 2 (licença MIT), arquivos en/pt stats.ndjson.

export type Peso = "alta" | "media" | "baixa";
export type ModInfo = { texto: string; peso: Peso; explica: string };

export type ParsedItem = {
	classe: string;
	raridade: string;
	nome: string;
	mods: { linha: string; info: ModInfo | null }[];
	corrompido: boolean;
};

type Regra = { en: string[]; pt: string[]; info: Omit<ModInfo, "texto"> };

// "#" = qualquer número. As frases são comparadas sem sinal, espaço extra ou marcação.
const REGRAS: Regra[] = [
	{ en: ["# to maximum Life"], pt: ["# de vida máxima"], info: { peso: "alta", explica: "Vida máxima: a defesa mais importante na campanha" } },
	{ en: ["#% to Fire Resistance"], pt: ["#% à resistência a dano de fogo"], info: { peso: "alta", explica: "Resistência a fogo" } },
	{ en: ["#% to Cold Resistance"], pt: ["#% à resistência a dano de frio"], info: { peso: "alta", explica: "Resistência a frio" } },
	{ en: ["#% to Lightning Resistance"], pt: ["#% à resistência a dano elétrico"], info: { peso: "alta", explica: "Resistência a raio" } },
	{ en: ["#% to all Elemental Resistances"], pt: ["#% a todas as resistências elementais"], info: { peso: "alta", explica: "Fogo, frio e raio de uma vez: ótimo" } },
	{ en: ["#% to Chaos Resistance"], pt: ["#% à resistência a dano de caos"], info: { peso: "media", explica: "Resistência a caos: útil, mas menos urgente na campanha" } },
	{ en: ["#% increased Movement Speed"], pt: ["Velocidade de movimento aumentada em #%"], info: { peso: "alta", explica: "Andar mais rápido: em botas é o melhor modificador para iniciante" } },
	{ en: ["# to Spirit"], pt: ["# de espírito", "# ao espírito"], info: { peso: "alta", explica: "Espírito: deixa manter mais auras/lacaios ativos" } },
	{ en: ["# to maximum Energy Shield"], pt: ["# de escudo de energia máximo", "# ao escudo de energia máximo"], info: { peso: "media", explica: "Escudo de energia: bom para quem usa itens de inteligência" } },
	{ en: ["#% increased Energy Shield"], pt: ["Escudo de energia aumentado em #%"], info: { peso: "media", explica: "Mais escudo de energia na peça" } },
	{ en: ["# to Armour"], pt: ["# de armadura", "# à armadura"], info: { peso: "media", explica: "Armadura: reduz dano físico" } },
	{ en: ["#% increased Armour"], pt: ["Armadura aumentada em #%"], info: { peso: "media", explica: "Mais armadura na peça" } },
	{ en: ["# to Evasion Rating"], pt: ["# de evasão", "# à evasão"], info: { peso: "media", explica: "Evasão: faz golpes errarem" } },
	{ en: ["#% increased Evasion Rating"], pt: ["Evasão aumentada em #%"], info: { peso: "media", explica: "Mais evasão na peça" } },
	{ en: ["# to maximum Mana"], pt: ["# de mana máximo", "# ao mana máximo"], info: { peso: "media", explica: "Mana máximo: importa para quem usa magias" } },
	{ en: ["#% increased Mana Regeneration Rate"], pt: ["Velocidade de regeneração de mana aumentada em #%"], info: { peso: "media", explica: "Recupera mana mais rápido" } },
	{ en: ["# Life Regeneration per second"], pt: ["# de regeneração de vida por segundo"], info: { peso: "media", explica: "Recupera vida sozinho" } },
	{ en: ["# to Strength"], pt: ["# à Força"], info: { peso: "baixa", explica: "Força: só importa se faltar para usar itens/gemas" } },
	{ en: ["# to Dexterity"], pt: ["# à Destreza"], info: { peso: "baixa", explica: "Destreza: só importa se faltar para usar itens/gemas" } },
	{ en: ["# to Intelligence"], pt: ["# à Inteligência"], info: { peso: "baixa", explica: "Inteligência: só importa se faltar para usar itens/gemas" } },
	{ en: ["# to all Attributes"], pt: ["# a todos os atributos"], info: { peso: "baixa", explica: "Todos os atributos" } },
	{ en: ["# to Level of all Skills"], pt: ["# ao nível de todas as habilidades"], info: { peso: "alta", explica: "Sobe o nível de todas as habilidades: muito forte" } },
	{ en: ["# to Level of all Spell Skills"], pt: ["# ao nível de todas as habilidades de magia"], info: { peso: "alta", explica: "Sobe o nível das magias: muito forte para quem usa magia" } },
	{ en: ["# to Level of all Melee Skills"], pt: ["# ao nível de todas as habilidades corpo a corpo"], info: { peso: "alta", explica: "Sobe o nível das habilidades corpo a corpo" } },
	{ en: ["# to Level of all Projectile Skills"], pt: ["# ao nível de todas as habilidades de projétil"], info: { peso: "alta", explica: "Sobe o nível das habilidades de projétil" } },
	{ en: ["# to Level of all Minion Skills"], pt: ["# ao nível de todas as habilidades de lacaio"], info: { peso: "alta", explica: "Sobe o nível dos lacaios" } },
	{ en: ["#% increased Physical Damage"], pt: ["Dano físico aumentado em #%"], info: { peso: "alta", explica: "Mais dano físico (em arma é ótimo)" } },
	{ en: ["Adds # to # Physical Damage"], pt: ["Adiciona de # a # de dano físico"], info: { peso: "alta", explica: "Dano físico somado à arma" } },
	{ en: ["Adds # to # Fire Damage"], pt: ["Adiciona de # a # de dano de fogo"], info: { peso: "alta", explica: "Dano de fogo somado à arma" } },
	{ en: ["Adds # to # Cold Damage"], pt: ["Adiciona de # a # de dano de frio"], info: { peso: "alta", explica: "Dano de frio somado à arma" } },
	{ en: ["Adds # to # Lightning Damage"], pt: ["Adiciona de # a # de dano elétrico"], info: { peso: "alta", explica: "Dano de raio somado à arma" } },
	{ en: ["#% increased Spell Damage"], pt: ["Dano mágico aumentado em #%"], info: { peso: "alta", explica: "Mais dano de magia" } },
	{ en: ["#% increased Attack Speed"], pt: ["Velocidade de ataque aumentada em #%"], info: { peso: "media", explica: "Ataca mais rápido" } },
	{ en: ["#% increased Cast Speed"], pt: ["Velocidade de conjuração aumentada em #%"], info: { peso: "media", explica: "Conjura magias mais rápido" } },
	{ en: ["#% increased Critical Hit Chance"], pt: ["Chance de golpe crítico aumentada em #%"], info: { peso: "baixa", explica: "Mais chance de crítico" } },
	{ en: ["#% increased Rarity of Items found"], pt: ["Raridade de itens encontrados aumentada em #%"], info: { peso: "baixa", explica: "Itens melhores caindo; não ajuda a sobreviver" } },
	{ en: ["# to Accuracy Rating"], pt: ["# à precisão", "# de precisão"], info: { peso: "baixa", explica: "Precisão: ajuda ataques a acertarem" } },
	{ en: ["# to Stun Threshold"], pt: ["# à resistência-limite a atordoamento"], info: { peso: "baixa", explica: "Fica atordoado menos vezes" } },
	{ en: ["#% increased Stun Threshold"], pt: ["Resistência-limite a atordoamento aumentada em #%"], info: { peso: "baixa", explica: "Fica atordoado menos vezes" } },
	{ en: ["#% increased Flask Charges gained"], pt: ["Ganho de cargas de frasco aumentado em #%"], info: { peso: "media", explica: "Frascos enchem mais rápido" } },
	{ en: ["#% increased Charm Charges gained"], pt: ["Cargas de patuá recebidas aumentadas em #%"], info: { peso: "baixa", explica: "Charms enchem mais rápido" } },
];

const norm = (s: string) =>
	s
		.replace(/\s*\((implicit|rune|enchant|crafted|desecrated|fractured|augmented)\)\s*$/i, "")
		.replace(/[+-]?\d+(?:[.,]\d+)?/g, "#")
		.replace(/\s+/g, " ")
		.trim()
		.toLowerCase();

const TABELA = new Map<string, Omit<ModInfo, "texto">>();
for (const r of REGRAS) for (const f of [...r.en, ...r.pt]) TABELA.set(norm(f), r.info);

const SEP = /^-{4,}$/;
const CLASSE_RE = /^(Item Class|Classe do Item):\s*(.+)$/;
const RARIDADE_RE = /^(Rarity|Raridade):\s*(.+)$/;
// Linhas de cabeçalho/propriedades que não são modificadores.
const NAO_MOD = /^(Requires|Requer|Requirements|Requisitos|Item Level|Nível do Item|Quality|Qualidade|Sockets|Encaixes|Level|Nível|Armour|Armadura|Evasion Rating|Evasão|Energy Shield|Escudo de Energia|Physical Damage|Dano Físico|Elemental Damage|Dano Elemental|Critical Hit Chance|Chance de Golpe Crítico|Attacks per Second|Ataques por Segundo|Block chance|Chance de Bloqueio|Stack Size|Tamanho da Pilha|Spirit|Espírito|Str|Dex|Int|Força|Destreza|Inteligência)\b.*:/i;

export function looksLikeItem(text: string): boolean {
	const first = text.split(/\r?\n/, 1)[0] ?? "";
	return CLASSE_RE.test(first.trim());
}

export function parseItem(text: string): ParsedItem | null {
	const lines = text.split(/\r?\n/).map((l) => l.trim());
	const classe = lines[0]?.match(CLASSE_RE)?.[2];
	if (!classe) return null;
	const raridade = lines[1]?.match(RARIDADE_RE)?.[2] ?? "";
	const nomeLinhas: string[] = [];
	let i = 2;
	for (; i < lines.length && !SEP.test(lines[i]); i++) if (lines[i]) nomeLinhas.push(lines[i]);

	const mods: ParsedItem["mods"] = [];
	let corrompido = false;
	for (; i < lines.length; i++) {
		const l = lines[i];
		if (!l || SEP.test(l)) continue;
		if (/^(Corrupted|Corrompido)$/i.test(l)) {
			corrompido = true;
			continue;
		}
		if (NAO_MOD.test(l)) continue;
		if (!/\d/.test(l) && !TABELA.has(norm(l))) continue; // texto de ajuda, citação de único...
		const info = TABELA.get(norm(l));
		mods.push({ linha: l, info: info ? { texto: l, ...info } : null });
	}
	return { classe, raridade, nome: nomeLinhas.join(" — "), mods, corrompido };
}

// Resumo de uma linha para o iniciante.
export function itemVerdict(item: ParsedItem): string {
	const altas = item.mods.filter((m) => m.info?.peso === "alta").length;
	if (altas >= 3) return "Muito bom para a campanha";
	if (altas >= 1) return "Tem o que importa: vale comparar com o que você usa";
	if (item.mods.length === 0) return "Sem modificadores";
	return "Pouco útil para sobreviver: provavelmente pode vender";
}
