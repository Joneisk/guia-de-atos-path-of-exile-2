import type { Act, Zone } from "../../types/campaign";
import { boss, gema, item, opcional, outro, perm, principal } from "./helpers";

// Fontes: docs/pesquisa/ato-3.md
const zigurate = (n: string, tasks: Zone["tasks"]): Zone => ({
	id: `a3-zigurate-${n}`,
	name: "Ziggurat Encampment",
	areaIds: ["G3_town"],
	town: true,
	waypoint: true,
	tasks,
});

const ato3: Act = {
	id: "ato3",
	label: "Ato 3",
	title: "Selva de Utzaal",
	zones: [
		{
			id: "a3-sandswept",
			name: "Sandswept Marsh",
			areaIds: ["G3_1"],
			level: "33",
			waypoint: true,
			tasks: [
				principal("a3-sandswept-hooded", "Fale com {npc:The Hooded One}"),
				principal("a3-sandswept-cidade", "Entre em {loc:Ziggurat Encampment}"),
				opcional("a3-sandswept-rootdredge", "Mate {boss:Rootdredge}", "pule", [gema("Gema de habilidade nv. 9")]),
				opcional("a3-sandswept-basket", "{item:Basket} no acampamento Orok", "pule", [item("Lesser Jeweller's Orb")]),
				opcional("a3-sandswept-arvore", "Cadáver pendurado na árvore", "pule", [item("Anel mágico"), gema("Gema de habilidade nv. 9")]),
			],
		},
		zigurate("1", [
			principal("a3-zig-1-npcs", "Fale com {npc:Alva}, {npc:Oswald} e {npc:The Hooded One}"),
			principal("a3-zig-1-frascos", "Troque os frascos pelos de nv. 30 com a {npc:Servi}"),
			principal("a3-zig-1-sair", "Saia por cima para {loc:Jungle Ruins}"),
		]),
		{
			id: "a3-jungle",
			name: "Jungle Ruins",
			areaIds: ["G3_3"],
			level: "34",
			waypoint: true,
			tasks: [
				opcional("a3-jungle-silverfist", "Mate {boss:Mighty Silverfist}", "vale", [perm("+2 pontos de passiva")], {
					boss: true,
					note: "Desvie do pisão para o LADO, não para trás.",
				}),
				principal("a3-jungle-crypts", "Pegue o WP e entre em {loc:The Venom Crypts}"),
				opcional("a3-jungle-camp", "Acampamento de {npc:Gwendolyn Albright}", "pule", [item("Luvas raras")]),
			],
		},
		{
			id: "a3-venom-crypts",
			name: "The Venom Crypts",
			areaIds: ["G3_4"],
			level: "35",
			waypoint: true,
			tasks: [
				principal("a3-crypts-poison", "Ache o cadáver e pegue o {item:Orok Poison}"),
				principal("a3-crypts-volta", "Volte à cidade"),
				opcional("a3-crypts-sarcofago", "Evento do sarcófago", "pule", [gema("Gema de suporte nv. 3")]),
			],
		},
		zigurate("2", [
			opcional("a3-zig-2-servi", "Entregue o {item:Orok Poison} à {npc:Servi}", "vale", [perm("Escolha permanente"), item("Artificer's Orb")], {
				note: "Não dá para trocar depois. +25% limiar de atordoamento é o mais usado.",
			}),
			principal("a3-zig-2-barrens", "Vá para {loc:Infested Barrens} pela {loc:Jungle Ruins}"),
		]),
		{
			id: "a3-barrens",
			name: "Infested Barrens",
			areaIds: ["G3_2_1"],
			level: "35",
			waypoint: true,
			tasks: [
				principal("a3-barrens-alva", "Ache e fale com a {npc:Alva}; pegue o WP"),
				principal("a3-barrens-wetlands", "Entre em {loc:Chimeral Wetlands}"),
				opcional("a3-barrens-camp", "Acampamento de {npc:Sebastian Carroway}", "pule", [item("Botas raras")]),
			],
		},
		{
			id: "a3-wetlands",
			name: "Chimeral Wetlands",
			areaIds: ["G3_5"],
			level: "36",
			waypoint: true,
			tasks: [
				principal("a3-wetlands-temple", "Pegue o WP do {loc:Temple of Chaos} e volte"),
				boss("a3-wetlands-chimera", "Mate {boss:Xyclucian, the Chimera}; pegue o {item:Inscribed Ultimatum}"),
				principal("a3-wetlands-machinarium", "Entre em {loc:Jiquani's Machinarium}"),
				opcional("a3-wetlands-camp", "{loc:Ravaged Camp}: {item:Lost Temple Logbook} e baú", "pule", [item("Armadura rara")]),
				opcional("a3-wetlands-behemoth", "Flor tóxica: {boss:Noxious Behemoth}", "pule", [item("Amuleto mágico")]),
			],
		},
		{
			id: "a3-trial-chaos",
			name: "The Trial of Chaos",
			areaIds: ["G3_10", "G3_10_Airlock"],
			level: "38",
			waypoint: true,
			tasks: [
				principal("a3-trial-ultimatum", "Use o {item:Inscribed Ultimatum} na entrada"),
				opcional("a3-trial-completo", "Complete o trial", "vale", [perm("2ª Ascensão")], {
					boss: true,
					note: "Evite runas de raio se a sua res. a raio estiver baixa.",
				}),
			],
		},
		{
			id: "a3-machinarium",
			name: "Jiquani's Machinarium",
			areaIds: ["G3_6_1"],
			level: "37",
			waypoint: true,
			route: "Formato de U: os geradores ficam nas duas pontas.",
			tasks: [
				principal("a3-machinarium-alva", "Invoque a {npc:Alva}; use a {item:Small Soul Core} no altar"),
				principal("a3-machinarium-cores", "Pegue as outras {item:Small Soul Cores} (4 no total)"),
				opcional("a3-machinarium-blackjaw", "Porta do Blackjaw: mate {boss:Blackjaw, the Remnant}", "vale", [perm("+10% res. a fogo")], {
					boss: true,
					note: "Use a Flame Core depois da luta.",
				}),
				principal("a3-machinarium-sanctum", "Abra outra porta: {loc:Jiquani's Sanctum}"),
			],
		},
		{
			id: "a3-sanctum",
			name: "Jiquani's Sanctum",
			areaIds: ["G3_6_2"],
			level: "38",
			waypoint: true,
			tasks: [
				principal("a3-sanctum-cores", "Ponha 2 {item:Medium Soul Cores} nos geradores"),
				boss("a3-sanctum-zicoatl", "Mate {boss:Zicoatl, Warden of the Core} e pegue o núcleo"),
				principal("a3-sanctum-volta", "Portal para {loc:Jungle Ruins}"),
			],
		},
		{
			id: "a3-jungle-volta",
			name: "Jungle Ruins",
			areaIds: ["G3_3"],
			level: "34",
			waypoint: true,
			tasks: [
				principal("a3-jungle-volta-altar", "Use a {item:Large Soul Core} no {item:Stone Altar}"),
				principal("a3-jungle-volta-matlan", "Entre em {loc:The Matlan Waterways}"),
			],
		},
		{
			id: "a3-matlan",
			name: "The Matlan Waterways",
			areaIds: ["G3_2_2"],
			level: "39",
			waypoint: true,
			route: "Pise nas placas de pressão; o fim do canal já vem drenado.",
			tasks: [
				principal("a3-matlan-placas", "Pise nas placas de pressão e siga até o fim"),
				principal("a3-matlan-bog", "Entre em {loc:The Azak Bog} pela entrada lateral"),
				opcional("a3-matlan-narag", "{loc:Narag's Hut}: mate {boss:Narag of the Vile Word}", "pule", [item("Arma rara + Whetstone")]),
				opcional("a3-matlan-corpse", "{item:Ravaged Corpse} na entrada do pântano", "pule", [item("Cinto raro")], {
					note: "Invoque a Servi ali; ela não está dentro do pântano.",
				}),
			],
		},
		{
			id: "a3-azak",
			name: "The Azak Bog",
			areaIds: ["G3_7"],
			level: "40",
			waypoint: true,
			route: "A arena do boss fica sempre no alto à direita.",
			tasks: [
				opcional("a3-azak-ignagduk", "Mate {boss:Ignagduk, the Bog Witch}; use o {item:Gemrot Skull}", "vale", [perm("+30 Espírito"), gema("Gema bruta de Espírito nv. 10")], {
					boss: true,
				}),
				principal("a3-azak-lanca", "Leve a lança da Ignagduk à {npc:Servi}", { rewards: [item("Charm à escolha")] }),
				principal("a3-azak-volta", "Volte à cidade"),
				opcional("a3-azak-rituais", "Rituais Flameskin", "pule", [outro("Buff: res. a fogo + raridade")]),
			],
		},
		zigurate("3", [
			principal("a3-zig-3-alva", "Desça e fale com a {npc:Alva}"),
			principal("a3-zig-3-sair", "Saia por baixo para {loc:The Drowned City}"),
		]),
		{
			id: "a3-drowned",
			name: "The Drowned City",
			areaIds: ["G3_8"],
			level: "40",
			waypoint: true,
			tasks: [
				principal("a3-drowned-wps", "Pegue os WPs de {loc:Apex of Filth} e {loc:The Molten Vault}"),
				principal("a3-drowned-vault", "Portal para {loc:The Molten Vault} (1º personagem)"),
				opcional("a3-drowned-quarters", "{loc:Drowned Quarters}: salas escondidas", "pule", [item("Runas e ouro")]),
			],
		},
		{
			id: "a3-molten",
			name: "The Molten Vault",
			areaIds: ["G3_9"],
			level: "41",
			waypoint: true,
			tasks: [
				boss("a3-molten-mektul", "(1º personagem) Mate {boss:Mektul, the Forgemaster}", {
					rewards: [outro("Bancada do Forjador"), gema("Gema bruta de habilidade nv. 10")],
					note: "Lava sobe em ~4 min: leve res. a fogo. Pule em outros personagens.",
				}),
				principal("a3-molten-volta", "Volte à cidade"),
				opcional("a3-molten-frost", "Use as {item:Frost Cores} nos altares", "pule", [item("Baús de ouro")]),
			],
		},
		zigurate("4", [
			principal("a3-zig-4-oswald", "Fale com o {npc:Oswald}"),
			principal("a3-zig-4-apex", "Portal para {loc:Apex of Filth}"),
		]),
		{
			id: "a3-apex",
			name: "Apex of Filth",
			areaIds: ["G3_11"],
			level: "41",
			waypoint: true,
			tasks: [
				boss("a3-apex-queen", "Mate {boss:Queen of Filth} e pegue o {item:Temple Door Idol}", {
					note: "Fique perto dela: se afastar dispara o golpe rolante.",
				}),
				principal("a3-apex-volta", "Volte à cidade"),
				opcional("a3-apex-caldeirao", "3 cogumelos no caldeirão do {npc:Cauldron Keeper}", "pule", [item("Frascos com qualidade")]),
			],
		},
		zigurate("5", [
			principal("a3-zig-5-alva", "Desça e fale com a {npc:Alva}"),
			principal("a3-zig-5-kopec", "Entre no {loc:Temple of Kopec} pela porta atrás dela"),
		]),
		{
			id: "a3-kopec",
			name: "Temple of Kopec",
			areaIds: ["G3_12"],
			level: "42",
			route: "Cada andar é um triângulo: olhe primeiro o canto mais longe.",
			tasks: [
				boss("a3-kopec-ketzuli", "Suba e mate {boss:Ketzuli, High Priest of the Sun}", {
					note: "A luz do sol queima: fique na sombra entre os grupos.",
				}),
				principal("a3-kopec-alva", "Fale com a {npc:Alva}"),
			],
		},
		zigurate("6", [principal("a3-zig-6-utzaal", "Use o portal e desça para {loc:Utzaal}")]),
		{
			id: "a3-utzaal",
			name: "Utzaal",
			areaIds: ["G3_14"],
			level: "43",
			waypoint: true,
			route: "Siga a estrada pavimentada até a Viper.",
			tasks: [
				principal("a3-utzaal-heart", "Pegue um {item:Sacrificial Heart} de um Vaal Goliath", {
					note: "Só o Goliath com tanque no ombro dropa; também cai em Aggorat.",
				}),
				boss("a3-utzaal-viper", "Mate {boss:Viper Napuatzi}"),
				principal("a3-utzaal-aggorat", "Entre em {loc:Aggorat}"),
				opcional("a3-utzaal-idolos", "Portas laterais com ídolos", "pule", [item("Ídolos para vender (ouro)")]),
			],
		},
		{
			id: "a3-aggorat",
			name: "Aggorat",
			areaIds: ["G3_16"],
			level: "44",
			waypoint: true,
			route: "O canto do pregoeiro aponta o caminho.",
			tasks: [
				opcional(
					"a3-aggorat-altar",
					"Ponha o {item:Sacrificial Heart} no altar (alto à direita)",
					"vale",
					[perm("+2 pontos de passiva")]
				),
				principal("a3-aggorat-chambers", "Entre em {loc:The Black Chambers} (alto à esquerda)"),
			],
		},
		{
			id: "a3-black-chambers",
			name: "The Black Chambers",
			areaIds: ["G3_17"],
			level: "45",
			waypoint: true,
			tasks: [
				boss("a3-chambers-doryani", "Mate {boss:Doryani, Royal Thaumaturge}, chefe do ato", {
					note: "Três fases; o loot demora uns 30 s para cair.",
				}),
				principal("a3-chambers-volta", "Volte à cidade"),
			],
		},
		zigurate("fim", [
			principal("a3-fim-npcs", "Fale com {npc:Doryani}, {npc:Alva} e {npc:The Hooded One}"),
		]),
	],
};

export default ato3;
