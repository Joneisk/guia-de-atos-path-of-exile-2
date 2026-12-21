import type { Act } from "../../types/campaign";
import { boss, gema, item, opcional, outro, perm, principal } from "./helpers";

// Fontes: docs/pesquisa/ato-2.md
const caravana = (n: string) => ({
	id: `a2-caravana-${n}`,
	name: "The Ardura Caravan",
	areaIds: ["G2_town"],
	town: true,
	waypoint: true,
});

const ato2: Act = {
	id: "ato2",
	label: "Ato 2",
	title: "Deserto de Vastiri",
	zones: [
		{
			id: "a2-vastiri",
			name: "Vastiri Outskirts",
			areaIds: ["G2_1"],
			level: "16",
			waypoint: true,
			tasks: [
				principal("a2-vastiri-hooded", "Fale com {npc:The Hooded One}"),
				boss("a2-vastiri-rathbreaker", "Mate {boss:Rathbreaker}"),
				principal("a2-vastiri-zarka", "Volte ao início e fale com o {npc:Zarka}", {
					rewards: [gema("Gema bruta de habilidade nv. 5")],
				}),
				principal("a2-vastiri-caravana", "Entre em {loc:The Ardura Caravan}"),
			],
		},
		{
			...caravana("1"),
			tasks: [
				principal("a2-caravana-1-npcs", "Fale com {npc:The Hooded One} e {npc:Sekhema Asala}"),
				principal("a2-caravana-1-mapa", "Use o {item:Desert Map}: vá a {loc:Mawdun Quarry}"),
			],
		},
		{
			id: "a2-quarry",
			name: "Mawdun Quarry",
			areaIds: ["G2_10_1"],
			level: "17",
			waypoint: true,
			tasks: [
				principal("a2-quarry-mina", "Siga os checkpoints até {loc:Mawdun Mine}"),
				opcional("a2-quarry-cache", "{item:Faridun War Cache} perto do checkpoint", "pule", [item("Artificer's Orb")]),
			],
		},
		{
			id: "a2-mine",
			name: "Mawdun Mine",
			areaIds: ["G2_10_2"],
			level: "18",
			waypoint: true,
			tasks: [
				boss("a2-mine-rudja", "Mate {boss:Rudja}", { rewards: [gema("Gema bruta de habilidade nv. 6")] }),
				principal("a2-mine-risu", "Fale com o {npc:Risu} na jaula e volte à cidade"),
			],
		},
		{
			...caravana("2"),
			tasks: [
				principal("a2-caravana-2-npcs", "Fale com {npc:Risu} e {npc:Sekhema Asala}"),
				principal("a2-caravana-2-viagem", "Viaje para {loc:Traitor's Passage}"),
			],
		},
		{
			id: "a2-traitors",
			name: "Traitor's Passage",
			areaIds: ["G2_2"],
			level: "19",
			waypoint: true,
			tasks: [
				principal("a2-traitors-selo", "Use o {item:Ancient Seal} e os selos rúnicos"),
				principal("a2-traitors-halani", "Suba a escada para {loc:The Halani Gates}"),
				opcional("a2-traitors-balbala", "Mate {boss:Balbala, the Traitor}", "pule", [outro("Djinn Barya nv. 22 (ascensão)")], {
					note: "A Barya nv. 28 dos abutres de Deshar é mais fácil e dá mais XP.",
				}),
				opcional("a2-traitors-bell", "{item:Bell Chest} no beco sem saída", "pule", [gema("Gema bruta de habilidade nv. 6")]),
			],
		},
		{
			id: "a2-halani",
			name: "The Halani Gates",
			areaIds: ["G2_3", "G2_3a", "G2_3s"],
			level: "20",
			waypoint: true,
			tasks: [
				principal("a2-halani-asala", "Invoque a {npc:Asala} para abrir os portões"),
				boss("a2-halani-jamanra", "Mate {boss:Jamanra} (primeiro encontro)"),
				principal("a2-halani-volta", "Desça a escada e volte à cidade"),
			],
		},
		{
			...caravana("3"),
			tasks: [
				principal("a2-caravana-3-npcs", "Fale com {npc:Shambrin}, {npc:Zarka} e {npc:Sekhema Asala}", {
					rewards: [gema("Gema bruta de habilidade nv. 7")],
				}),
				principal("a2-caravana-3-trial", "Pegue o WP do {loc:Trial of the Sekhemas} e volte"),
				principal("a2-caravana-3-viagem", "Viaje para {loc:Mastodon Badlands}"),
			],
		},
		{
			id: "a2-mastodon",
			name: "Mastodon Badlands",
			areaIds: ["G2_5_1"],
			level: "21",
			waypoint: true,
			route: "Faça antes de Keth: assim a Kabala dá gema nv. 7.",
			tasks: [
				principal("a2-mastodon-pits", "Entre em {loc:The Bone Pits}"),
				opcional("a2-mastodon-shrine", "{item:Shrine of Bones} perto do checkpoint", "pule", [gema("Gema de suporte nv. 2")]),
			],
		},
		{
			id: "a2-bone-pits",
			name: "The Bone Pits",
			areaIds: ["G2_5_2"],
			level: "22",
			waypoint: true,
			tasks: [
				principal("a2-pits-relic", "Mate hienas até cair a {item:Sun Clan Relic}"),
				boss("a2-pits-boss", "Mate {boss:Iktab & Ekbab} e pegue as {item:Mastodon Tusks}"),
				principal("a2-pits-volta", "Portal para a cidade"),
			],
		},
		{
			...caravana("4"),
			tasks: [
				principal("a2-caravana-4-tusks", "Entregue as {item:Mastodon Tusks} ao {npc:Zarka}", {
					rewards: [gema("Gema bruta de suporte nv. 2")],
				}),
				principal("a2-caravana-4-viagem", "Viaje para {loc:Keth}"),
			],
		},
		{
			id: "a2-keth",
			name: "Keth",
			areaIds: ["G2_4_1"],
			level: "21",
			waypoint: true,
			tasks: [
				principal("a2-keth-relic", "Mate cobras até cair a {item:Kabala Clan Relic}"),
				opcional("a2-keth-kabala", "Mate {boss:Kabala, Constrictor Queen} no {loc:Venom Pit}", "vale", [perm("+2 pontos de passiva")], {
					boss: true,
				}),
				principal("a2-keth-lost-city", "Entre em {loc:The Lost City}"),
				opcional("a2-keth-prayer", "{item:Abandoned Prayer}, descendo a escada", "pule", [item("Amuleto mágico")]),
			],
		},
		{
			id: "a2-lost-city",
			name: "The Lost City",
			areaIds: ["G2_4_2"],
			level: "22",
			waypoint: true,
			tasks: [
				principal("a2-lost-shrines", "Entre em {loc:Buried Shrines}"),
				opcional("a2-lost-treasure", "{loc:Galleria}: mate {boss:Ninth Treasure of Keth}", "pule", [item("Joia")]),
				opcional("a2-lost-tomb", "{item:Golden Tomb}", "pule", [gema("Gema de Espírito nv. 7")]),
			],
		},
		{
			id: "a2-buried-shrines",
			name: "Buried Shrines",
			areaIds: ["G2_4_3"],
			level: "23",
			waypoint: true,
			tasks: [
				boss("a2-shrines-azarian", "Desça ao {loc:Heart of Keth} e mate {boss:Azarian}"),
				principal("a2-shrines-deusa", "Acenda a deusa com as {item:Everburning Cinders}"),
				principal("a2-shrines-volta", "Pegue a {item:Essence of Water} e volte à cidade"),
				opcional("a2-shrines-sarcofago", "Sarcófago guardado", "pule", [gema("Gema de suporte"), item("Lesser Jeweller's Orb")]),
				opcional("a2-shrines-oferenda", "Escolha a oferenda: Fogo, Água ou Raio", "pule", [item("Anel de resistência + runa")]),
			],
		},
		{
			...caravana("5"),
			tasks: [
				principal("a2-caravana-5-essence", "Entregue a {item:Essence of Water} ao {npc:Zarka}", {
					rewards: [gema("Gema bruta de suporte nv. 2")],
				}),
				principal("a2-caravana-5-viagem", "Viaje para {loc:Valley of the Titans}"),
			],
		},
		{
			id: "a2-valley",
			name: "Valley of the Titans",
			areaIds: ["G2_6"],
			level: "21",
			waypoint: true,
			tasks: [
				principal("a2-valley-seals", "Ache os 3 {item:Ancient Seals} (pelas bordas)"),
				opcional("a2-valley-altar", "Ache o {item:Medallion} e ponha as 2 relíquias no altar", "vale", [perm("+1 espaço de Charm")], {
					note: "Escolha também +30% cargas ou +30% duração de Charm (dá para trocar depois no altar).",
				}),
				principal("a2-valley-grotto", "Entre em {loc:The Titan Grotto}"),
			],
		},
		{
			id: "a2-grotto",
			name: "The Titan Grotto",
			areaIds: ["G2_7"],
			level: "22",
			waypoint: true,
			tasks: [
				boss("a2-grotto-zalmarath", "Mate {boss:Zalmarath, the Colossus} e pegue o {item:Flame Ruby}"),
				principal("a2-grotto-volta", "Volte à cidade"),
			],
		},
		{
			...caravana("6"),
			tasks: [
				principal("a2-caravana-6-ruby", "Entregue o {item:Flame Ruby} ao {npc:Zarka}", {
					rewards: [gema("Gema bruta de suporte nv. 2")],
				}),
				principal("a2-caravana-6-horn", "Toque o {item:Horn of the Vastiri} no alto da caravana"),
				principal("a2-caravana-6-viagem", "Fale com a {npc:Sekhema Asala} e viaje para {loc:Deshar}"),
			],
		},
		{
			id: "a2-deshar",
			name: "Deshar",
			areaIds: ["G2_8", "G2_8a"],
			level: "28",
			waypoint: true,
			tasks: [
				opcional("a2-deshar-dekhara", "Pegue o {item:Fallen Dekhara} perto da torre", "vale", [perm("+2 pontos de passiva")], {
					note: "Leve a Final Letter ao Shambrin na cidade.",
				}),
				boss("a2-deshar-twins", "Área lateral: mate os {boss:Watchful Twins} (abutres)", {
					rewards: [outro("Djinn Barya nv. 28 (ascensão)")],
				}),
				principal("a2-deshar-mourning", "Entre em {loc:Path of Mourning}"),
				opcional("a2-deshar-unremembered", "{item:The Unremembered} perto do checkpoint", "pule", [item("Artificer's Orb")]),
			],
		},
		{
			id: "a2-mourning",
			name: "Path of Mourning",
			areaIds: ["G2_9_1"],
			level: "29",
			waypoint: true,
			route: "Confie no mapa do mundo para achar a saída.",
			tasks: [
				principal("a2-mourning-spires", "Entre em {loc:The Spires of Deshar}"),
				opcional("a2-mourning-urn", "Vasos que mudam / {item:Hushed Urn}", "pule", [item("4 raros"), gema("Gema de suporte nv. 2")]),
			],
		},
		{
			id: "a2-spires",
			name: "The Spires of Deshar",
			areaIds: ["G2_9_2"],
			level: "30",
			waypoint: true,
			tasks: [
				opcional("a2-spires-shrine", "Use o santuário {item:Sisters of Garukhan}", "vale", [perm("+10% res. a raio")]),
				boss("a2-spires-tor-gul", "Mate {boss:Tor Gul}", { note: "Uma das lutas mais duras do ato: tenha res. a raio." }),
				principal("a2-spires-volta", "Volte e fale com a {npc:Sekhema Asala}"),
			],
		},
		{
			id: "a2-trial",
			name: "Trial of the Sekhemas",
			areaIds: [
				"G2_13",
				"Sanctum_1",
				"Sanctum_1_Foyer_1",
				"Sanctum_1_Foyer_2",
				"Sanctum_1_Foyer_3",
				"Sanctum_2",
				"Sanctum_2_Foyer_1",
				"Sanctum_2_Foyer_2",
				"Sanctum_2_Foyer_3",
				"Sanctum_3",
				"Sanctum_3_Foyer_1",
				"Sanctum_3_Foyer_2",
				"Sanctum_3_Foyer_3",
				"Sanctum_4",
				"Sanctum_4_Foyer_1",
				"Sanctum_4_Foyer_2",
				"Sanctum_4_Foyer_3",
			],
			waypoint: true,
			route: "Ordem das salas: Ritual > Cálice > Ampulheta > Desafio.",
			tasks: [
				principal("a2-trial-barya", "Na entrada, escolha a {item:Djinn Barya} nv. 28"),
				opcional("a2-trial-rattlecage", "Complete o trial: mate {boss:Rattlecage, the Earthbreaker}", "vale", [perm("1ª Ascensão"), gema("Gema bruta de Espírito")], {
					boss: true,
				}),
			],
		},
		{
			id: "a2-dreadnought",
			name: "Dreadnought",
			areaIds: ["G2_11", "G2_12"],
			level: "31",
			waypoint: true,
			tasks: [
				boss("a2-dreadnought-jamanra", "Mate {boss:Jamanra, the Abomination}, chefe do ato"),
				principal("a2-dreadnought-volta", "Volte à cidade"),
			],
		},
		{
			...caravana("fim"),
			tasks: [
				principal("a2-fim-hooded", "Saia da caravana e fale com {npc:The Hooded One}"),
				principal("a2-fim-ato3", "Fale com a {npc:Sekhema Asala}: vá ao {loc:Sandswept Marsh}"),
			],
		},
	],
};

export default ato2;
