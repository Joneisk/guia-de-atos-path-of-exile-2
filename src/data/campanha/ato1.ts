import type { Act } from "../../types/campaign";
import { boss, gema, item, opcional, outro, perm, principal } from "./helpers";

// Fontes: docs/pesquisa/ato-1.md
const ato1: Act = {
	id: "ato1",
	label: "Ato 1",
	title: "Clearfell e Ogham",
	zones: [
		{
			id: "a1-margem",
			name: "The Riverbank",
			areaIds: ["G1_1"],
			level: "1",
			route: "Siga a trilha até o boss; a cidade fica logo atrás dele.",
			tasks: [
				principal("a1-margem-ferido", "Fale com o {npc:Wounded Man} e equipe a arma inicial"),
				boss("a1-margem-miller", "Mate {boss:The Bloated Miller}"),
				principal("a1-margem-cidade", "Entre em {loc:Clearfell Encampment}, atrás do boss"),
			],
		},
		{
			id: "a1-cidade-1",
			name: "Clearfell Encampment",
			areaIds: ["G1_town"],
			town: true,
			waypoint: true,
			tasks: [
				principal("a1-cidade-1-renly", "Fale com o {npc:Renly}", { rewards: [gema("Gema de habilidade nv. 1")] }),
				principal("a1-cidade-1-sair", "Saia para {loc:Clearfell}"),
			],
		},
		{
			id: "a1-clearfell",
			name: "Clearfell",
			areaIds: ["G1_2", "G1_3"],
			level: "2",
			waypoint: true,
			tasks: [
				opcional("a1-clearfell-beira", "Mate {boss:Beira of the Rotten Pack} (ao norte)", "vale", [perm("+10% res. a frio")], {
					boss: true,
				}),
				principal("a1-clearfell-sair", "Siga pela ponte até {loc:The Grelwood}"),
				opcional("a1-clearfell-devourer", "{loc:Mud Burrow}: mate {boss:The Devourer}", "pule", [gema("Gema de habilidade nv. 2")], {
					note: "Tem WP ao lado. Depois o Renly dá uma gema de suporte.",
				}),
				opcional("a1-clearfell-stash", "{item:Abandoned Stash} no {loc:Mysterious Campsite}", "pule", [gema("Gema de habilidade nv. 1")]),
			],
		},
		{
			id: "a1-grelwood",
			name: "The Grelwood",
			areaIds: ["G1_4", "G1_10"],
			level: "4",
			waypoint: true,
			route: "Raízes brilhantes levam à árvore; o rio leva ao Red Vale.",
			tasks: [
				principal("a1-grelwood-una", "Ache e fale com a {npc:Una}; pegue o waypoint"),
				principal("a1-grelwood-tangle", "Pegue o WP de {loc:The Grim Tangle} e volte"),
				principal("a1-grelwood-vale", "Entre em {loc:The Red Vale}"),
				opcional("a1-grelwood-gerung", "Mate {boss:Gerung, the Brambleghast}", "pule", [gema("Gema de habilidade nv. 2")]),
				opcional("a1-grelwood-areagne", "Cabana do caldeirão: mate {boss:Areagne}", "pule", [gema("Gema de suporte nv. 1")], {
					note: "Luta difícil para o começo; a cabana tem frascos.",
				}),
			],
		},
		{
			id: "a1-red-vale",
			name: "The Red Vale",
			areaIds: ["G1_5"],
			level: "5",
			waypoint: true,
			tasks: [
				principal("a1-vale-obeliscos", "Ache os 3 {item:Obelisks of Rust} e pegue os itens rúnicos"),
				boss("a1-vale-rust-king", "Mate {boss:The Rust King} no último obelisco", { rewards: [gema("Gema de habilidade nv. 3")] }),
				principal("a1-vale-cidade", "Portal para a cidade"),
			],
		},
		{
			id: "a1-cidade-2",
			name: "Clearfell Encampment",
			areaIds: ["G1_town"],
			town: true,
			waypoint: true,
			tasks: [
				principal("a1-cidade-2-spikes", "Fale com o {npc:Renly} e pegue as {item:Runed Spikes}"),
				principal("a1-cidade-2-grelwood", "Portal para {loc:The Grelwood}"),
			],
		},
		{
			id: "a1-grelwood-volta",
			name: "The Grelwood",
			areaIds: ["G1_4", "G1_10"],
			level: "4",
			waypoint: true,
			tasks: [
				principal("a1-grelwood-volta-selos", "Ative os 3 {item:Runic Seals} e fale com a {npc:Una}"),
				principal("a1-grelwood-volta-wp", "WP para {loc:The Grim Tangle}; invoque a {npc:Una} lá"),
			],
		},
		{
			id: "a1-grim-tangle",
			name: "The Grim Tangle",
			areaIds: ["G1_6"],
			level: "6",
			waypoint: true,
			route: "Cogumelos levam ao druida; caixões levam ao cemitério.",
			tasks: [
				principal("a1-tangle-cemiterio", "Entre em {loc:Cemetery of the Eternals}"),
				opcional("a1-tangle-ervig", "Mate {boss:Ervig, the Rotted Druid}", "pule", [gema("Gema de suporte")]),
			],
		},
		{
			id: "a1-cemiterio",
			name: "Cemetery of the Eternals",
			areaIds: ["G1_7", "G1_8", "G1_9"],
			level: "7",
			waypoint: true,
			tasks: [
				principal("a1-cemiterio-lachlann", "Fale com {npc:Lachlann the Lost}"),
				boss("a1-cemiterio-draven", "{loc:Mausoleum of the Praetor}: mate {boss:Draven}, pegue a chave"),
				boss("a1-cemiterio-asinia", "{loc:Tomb of the Consort}: mate {boss:Asinia}, pegue a chave"),
				boss("a1-cemiterio-boss", "Abra o {item:Memorial Gate} e mate {boss:Lachlann}", {
					rewards: [gema("Gema de habilidade nv. 3")],
				}),
				principal("a1-cemiterio-hunting", "Pegue o WP de {loc:Hunting Grounds} e volte à cidade"),
				opcional("a1-cemiterio-ruins", "Sarcófago {item:Ancient Ruins} perto do checkpoint", "pule", [item("Anel de Ferro ou Lazuli")]),
				opcional("a1-cemiterio-riches", "Esconderijo {item:Forgotten Riches} no mausoléu", "pule", [item("Ouro e baús raros")], {
					note: "O interruptor fica num pilar que brilha quando você chega perto.",
				}),
				opcional("a1-cemiterio-haunted", "Segredo {item:Haunted Treasure}", "pule", [gema("Gema de suporte nv. 1")]),
			],
		},
		{
			id: "a1-cidade-3",
			name: "Clearfell Encampment",
			areaIds: ["G1_town"],
			town: true,
			waypoint: true,
			tasks: [
				principal("a1-cidade-3-npcs", "Fale com {npc:Finn}, {npc:Una} e {npc:The Hooded One}", {
					rewards: [gema("Gema de suporte")],
				}),
				principal("a1-cidade-3-forja", "(1º personagem) Fale com o {npc:Renly}: Finding the Forge"),
			],
		},
		{
			id: "a1-hunting",
			name: "Hunting Grounds",
			areaIds: ["G1_11"],
			level: "10",
			waypoint: true,
			route: "Rastros de sangue levam ao Crowbell; a placa aponta as Farmlands.",
			tasks: [
				opcional("a1-hunting-crowbell", "Mate {boss:The Crowbell}", "vale", [perm("+2 pontos de passiva")], {
					boss: true,
					note: "Cuidado com o pisão; ele foge com pouca vida.",
				}),
				principal("a1-hunting-wps", "Pegue os WPs de {loc:Freythorn} e {loc:Ogham Farmlands}"),
				principal("a1-hunting-ritual", "Faça o ritual pequeno: os gafanhotos levam a Freythorn", {
					rewards: [gema("Gema de suporte nv. 1")],
				}),
			],
		},
		{
			id: "a1-freythorn",
			name: "Freythorn",
			areaIds: ["G1_12"],
			level: "11",
			waypoint: true,
			route: "A fumaça do altar grande aponta para cada altar pequeno.",
			tasks: [
				principal("a1-freythorn-altares", "Ative os 3 {item:Ritual Altars} pequenos"),
				opcional("a1-freythorn-king", "No altar grande, mate {boss:The King in the Mists}", "vale", [perm("+30 Espírito"), gema("Gema de Espírito nv. 4")], {
					boss: true,
				}),
				opcional("a1-freythorn-ominous", "Purifique os {item:Ominous Altars}; Charm com o {npc:Finn}", "pule", [
					item("Charm (Rubi, Safira ou Topázio)"),
				]),
			],
		},
		{
			id: "a1-farmlands",
			name: "Ogham Farmlands",
			areaIds: ["G1_13_1"],
			level: "12",
			waypoint: true,
			tasks: [
				opcional("a1-farmlands-lute", "Pegue o {item:Una's Lute} na casa perto do checkpoint", "vale", [perm("+2 pontos de passiva")], {
					note: "Entregue à Una na cidade para ganhar os pontos.",
				}),
				principal("a1-farmlands-vila", "Entre em {loc:Ogham Village}"),
				opcional("a1-farmlands-caes", "Cães raros no círculo da plantação", "pule", [gema("Gema de habilidade nv. 4")]),
			],
		},
		{
			id: "a1-village",
			name: "Ogham Village",
			areaIds: ["G1_13_2"],
			level: "13",
			waypoint: true,
			route: "Siga a estrada de pedra até a casa do ferreiro.",
			tasks: [
				principal("a1-village-tools", "(1º personagem) Leve as {item:Smithing Tools} ao {npc:Renly}", {
					rewards: [outro("Bancada de desmonte")],
				}),
				boss("a1-village-executioner", "Mate {boss:The Executioner} (ao norte)", { rewards: [gema("Gema de suporte nv. 1")] }),
				principal("a1-village-leitis", "Suba, puxe a alavanca e fale com a {npc:Leitis}"),
				opcional("a1-village-bau", "{item:Blacksmith's Chest} na casa do ferreiro", "pule", [item("Runa vazia + Artificer's Orb")]),
			],
		},
		{
			id: "a1-ramparts",
			name: "The Manor Ramparts",
			areaIds: ["G1_14"],
			level: "14",
			waypoint: true,
			tasks: [
				principal("a1-ramparts-leitis", "WP para a cidade e fale com a {npc:Leitis}", {
					rewards: [gema("Gema bruta de habilidade nv. 5")],
				}),
				principal("a1-ramparts-manor", "Entre em {loc:Ogham Manor}"),
				opcional("a1-ramparts-gallows", "Segredo {item:Gallows}: corda do enforcado", "pule", [gema("Gema de suporte nv. 1")]),
			],
		},
		{
			id: "a1-manor",
			name: "Ogham Manor",
			areaIds: ["G1_15"],
			level: "15",
			waypoint: true,
			route: "Em cada andar, vá no sentido oposto ao do andar de cima.",
			tasks: [
				opcional("a1-manor-candlemass", "Mate {boss:Candlemass} no 1º andar", "vale", [perm("+20 vida máx.")], {
					boss: true,
				}),
				boss("a1-manor-geonor", "Desça e mate {boss:Geonor}, o chefe do ato", {
					note: "Fase 2: role por baixo da espada dele.",
				}),
			],
		},
		{
			id: "a1-cidade-fim",
			name: "Clearfell Encampment",
			areaIds: ["G1_town"],
			town: true,
			waypoint: true,
			tasks: [
				principal("a1-fim-npcs", "Fale com todos os NPCs", { rewards: [gema("Gema bruta de suporte")] }),
				principal("a1-fim-ato2", "Fale com {npc:The Hooded One} e siga para o Ato 2"),
			],
		},
	],
};

export default ato1;
