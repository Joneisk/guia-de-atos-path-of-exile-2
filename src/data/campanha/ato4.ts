import type { Act } from "../../types/campaign";
import { boss, gema, item, opcional, outro, perm, principal } from "./helpers";

// Fontes: docs/pesquisa/ato-4.md
const ato4: Act = {
	id: "ato4",
	label: "Ato 4",
	title: "Ilhas de Kingsmarch",
	zones: [
		{
			id: "a4-kingsmarch-1",
			name: "Kingsmarch",
			areaIds: ["G4_town"],
			town: true,
			waypoint: true,
			tasks: [
				principal("a4-kingsmarch-1-npcs", "Fale com {npc:Doryani}, {npc:Alva} e {npc:Rog}"),
				principal("a4-kingsmarch-1-tujen", "Aceite as missões de {npc:Tujen} e {npc:Farrow}", {
					note: "A do Farrow só termina em Plunder's Point.",
				}),
				principal("a4-kingsmarch-1-barco", "Dê o {item:Boat Charter} ao {npc:Makoru} no navio"),
			],
		},
		{
			id: "a4-whakapanu",
			name: "Whakapanu Island",
			areaIds: ["G4_3_1"],
			level: "46",
			waypoint: true,
			tasks: [
				principal("a4-whakapanu-mapa", "{item:Petrified Pirate} na costa", { rewards: [outro("Mapa rasgado (1 de 4)")] }),
				opcional("a4-whakapanu-shark", "Mate {boss:Great White One} e pegue a {item:Shark Fin}", "vale", [perm("Escolha permanente (Kaimana)")], {
					boss: true,
					unconfirmed: true,
					note: "Entregue ao Kaimana em Ngakanu ou no cais. Não dá para trocar.",
				}),
				principal("a4-whakapanu-caverns", "Entre em {loc:Singing Caverns}"),
				opcional("a4-whakapanu-clawcrunch", "{loc:Crabshell Cavern}: mate {boss:Clawcrunch}", "pule", [gema("Gema de suporte nv. 4")]),
			],
		},
		{
			id: "a4-singing",
			name: "Singing Caverns",
			areaIds: ["G4_3_2"],
			level: "47",
			waypoint: true,
			tasks: [
				boss("a4-singing-diamora", "Mate {boss:Diamora, Song of Death}", { rewards: [outro("Fragmento")] }),
				principal("a4-singing-volta", "Fale com {npc:The Hooded One} e volte"),
				opcional("a4-singing-clam", "{item:Beckoning Clam}: {item:Humming Pearl} para o {npc:Rog}", "pule", [outro("Pérola para o Rog")], {
					unconfirmed: true,
				}),
			],
		},
		{
			id: "a4-kingsmarch-2",
			name: "Kingsmarch",
			areaIds: ["G4_town"],
			town: true,
			waypoint: true,
			tasks: [
				principal("a4-kingsmarch-2-ange", "Fale com a {npc:Ange}: vá ao {loc:Shoreline Hideout}"),
				principal("a4-kingsmarch-2-hideout", "Limpe o esconderijo e fale com a {npc:Ange}", {
					rewards: [outro("Esconderijo + comércio")],
				}),
			],
		},
		{
			id: "a4-shrike",
			name: "Shrike Island",
			areaIds: ["G4_7"],
			level: "46",
			waypoint: true,
			tasks: [
				principal("a4-shrike-mapa", "{item:Corpse Nest} (Karui empalado)", { rewards: [outro("Mapa rasgado (2 de 4)")] }),
				boss("a4-shrike-scourge", "Mate {boss:Scourge of the Skies}", { rewards: [outro("Fragmento")] }),
			],
		},
		{
			id: "a4-prison",
			name: "Abandoned Prison",
			areaIds: ["G4_5_1"],
			level: "46",
			waypoint: true,
			tasks: [
				principal("a4-prison-key", "Mate monstros até cair a {item:Chapel Key}"),
				boss("a4-prison-forael", "Abra a capela e mate {boss:Forael}", { rewards: [item("Frasco à escolha")] }),
				principal("a4-prison-solitary", "Entre em {loc:Solitary Confinement}"),
				opcional("a4-prison-armoury", "{loc:Armoury} e {loc:Forgotten Cells}", "pule", [item("Joia + Blackstone")]),
			],
		},
		{
			id: "a4-solitary",
			name: "Solitary Confinement",
			areaIds: ["G4_5_2"],
			level: "47",
			waypoint: true,
			tasks: [
				boss("a4-solitary-prisoner", "Mate {boss:The Prisoner}", { rewards: [outro("Fragmento")] }),
				principal("a4-solitary-kin", "Fale com {npc:The Hooded One}; navegue a {loc:Isle of Kin}"),
			],
		},
		{
			id: "a4-kin",
			name: "Isle of Kin",
			areaIds: ["G4_1_1"],
			level: "46",
			waypoint: true,
			tasks: [
				principal("a4-kin-mapa", "{item:Flayed Sailor} perto da praia", { rewards: [outro("Mapa rasgado (3 de 4)")] }),
				boss("a4-kin-mimok", "Curral das feras: mate {boss:Mimok the Enslaved}", { rewards: [gema("Gema de suporte T4")] }),
				principal("a4-kin-warrens", "Entre em {loc:Volcanic Warrens}"),
				opcional("a4-kin-mine", "{loc:Doomed Mine}", "pule", [item("Lesser Jeweller's Orb")]),
				opcional("a4-kin-blind", "Arena: {boss:Blind Beast}", "pule", [item("Greater Blank Rune")]),
			],
		},
		{
			id: "a4-warrens",
			name: "Volcanic Warrens",
			areaIds: ["G4_1_2"],
			level: "47",
			waypoint: true,
			tasks: [
				boss("a4-warrens-krutog", "Mate {boss:Krutog, Lord of Kin}"),
				principal("a4-warrens-matiki", "Abra a jaula do {npc:Matiki} e fale com ele no navio"),
				opcional("a4-warrens-twins", "{boss:Magma Twins}: a ordem decide o anel", "pule", [item("Anel de Rubi ou Topázio")], {
					note: "Raio primeiro → Rubi · Fogo primeiro → Topázio.",
				}),
			],
		},
		{
			id: "a4-hinekora",
			name: "Eye of Hinekora",
			areaIds: ["G4_4_1"],
			level: "46",
			waypoint: true,
			tasks: [
				principal("a4-hinekora-poco", "Fale com o {npc:Matiki} no poço e clique nele"),
				principal("a4-hinekora-testes", "Faça os 3 testes: {item:Kaom}, {item:Maata} e {item:Rakiata}"),
				opcional(
					"a4-hinekora-navali",
					"Altar do {loc:Silent Hall}; fale com a {npc:Navali}",
					"vale",
					[perm("+5% mana máx.")]
				),
				opcional("a4-hinekora-cachoeira", "Baú atrás da cachoeira", "pule", [gema("Gema de Espírito nv. 12")]),
			],
		},
		{
			id: "a4-halls",
			name: "Halls of the Dead",
			areaIds: ["G4_4_2"],
			level: "47",
			waypoint: true,
			tasks: [
				opcional("a4-halls-tattoos", "Faça os 3 testes e pegue uma {item:Tattoo} em cada", "vale", [perm("+5% res. (ou +5 atributo) ×3")], {
					note: "Tawhoa: raio/Des · Tasalio: frio/Int · Ngamahu: fogo/For.",
				}),
				boss("a4-halls-yama", "Mate {boss:Yama the White} e pegue a {item:Silver Coin}"),
			],
		},
		{
			id: "a4-ancestors",
			name: "Trial of the Ancestors",
			areaIds: ["G4_4_3"],
			level: "51",
			waypoint: true,
			tasks: [
				opcional(
					"a4-ancestors-navali",
					"Entregue a {item:Silver Coin} à {npc:Navali}",
					"vale",
					[perm("+2 pontos de passiva")]
				),
				principal("a4-ancestors-kedge", "Navegue para {loc:Kedge Bay}"),
			],
		},
		{
			id: "a4-kedge",
			name: "Kedge Bay",
			areaIds: ["G4_2_1"],
			level: "46",
			waypoint: true,
			tasks: [
				principal("a4-kedge-mapa", "{item:Dead Man's Chest} / {item:Smuggler's Stash}", {
					rewards: [outro("Mapa rasgado (4 de 4)")],
				}),
				principal("a4-kedge-journey", "Entre em {loc:Journey's End}"),
				opcional("a4-kedge-ship", "{loc:Abandoned Ship}", "pule", [item("Loot")]),
				opcional("a4-kedge-tombgrowl", "{loc:Tidal Cay}: {boss:Tombgrowl}", "pule", [item("Loot")]),
				opcional("a4-kedge-doran", "{boss:Doran, the Deft} perto da entrada", "pule", [item("Loot")], {
					note: "Exilado difícil e muito rápido.",
				}),
			],
		},
		{
			id: "a4-journey",
			name: "Journey's End",
			areaIds: ["G4_2_2"],
			level: "47",
			waypoint: true,
			tasks: [
				boss("a4-journey-hartlin", "Mate {boss:Captain Hartlin} e pegue o {item:Verisium}"),
				principal("a4-journey-dannig", "Leve ao {npc:Dannig}; volte com os {item:Verisium Spikes}"),
				boss("a4-journey-omniphobia", "No totem, mate {boss:Omniphobia}"),
				opcional(
					"a4-journey-tujen",
					"Fale com o {npc:Tujen} na cidade",
					"vale",
					[perm("+2 pontos de passiva"), gema("Gema bruta de habilidade nv. 13")]
				),
			],
		},
		{
			id: "a4-plunder",
			name: "Plunder's Point",
			areaIds: ["G4_13"],
			level: "53",
			waypoint: true,
			tasks: [
				principal("a4-plunder-mapas", "Dê os 4 mapas ao {npc:Makoru} e navegue"),
				principal("a4-plunder-farrow", "Expedição até o {loc:Deserted Post}; invoque o {npc:Farrow}", {
					rewards: [outro("Libera a Bigorna de Verisium")],
					note: "Não pule: é o único jeito de liberar a bigorna.",
				}),
			],
		},
		{
			id: "a4-arastas",
			name: "Arastas",
			areaIds: ["G4_8a", "G4_8b"],
			level: "52",
			waypoint: true,
			tasks: [
				principal("a4-arastas-escudo", "Siga {npc:Missionari Lorandis} e destrua o escudo"),
				boss("a4-arastas-torvian", "Mate {boss:Torvian} e entre na {loc:The Excavation}", {
					note: "Faça ele jogar pedras nos 2 padres de cima.",
				}),
				opcional("a4-arastas-sinos", "{item:Evening Bells} ou {item:Morning Bells}", "pule", [item("3 Exalted ou 3 Regal")]),
			],
		},
		{
			id: "a4-excavation",
			name: "The Excavation",
			areaIds: ["G4_10"],
			level: "52",
			waypoint: true,
			tasks: [
				boss("a4-excavation-benedictus", "Mate {boss:Benedictus} na {loc:Precursor Forge}"),
				principal("a4-excavation-rhodri", "Volte e fale com o {npc:Rhodri}: navegue a {loc:Ngakanu}"),
				opcional("a4-excavation-cache", "{loc:Excavated Cache} no checkpoint", "pule", [item("Loot")]),
			],
		},
		{
			id: "a4-ngakanu",
			name: "Ngakanu",
			areaIds: ["G4_11_1a", "G4_11_1b"],
			level: "53",
			waypoint: true,
			tasks: [
				principal("a4-ngakanu-heart", "Entre em {loc:Heart of the Tribe}"),
				opcional("a4-ngakanu-abyss", "{loc:Abyss}: {loc:Abyssal Depths}", "pule", [item("Loot")]),
				opcional("a4-ngakanu-butcher", "{boss:Mad Butcher} na cabana grande", "pule", [item("Loot")]),
			],
		},
		{
			id: "a4-heart",
			name: "Heart of the Tribe",
			areaIds: ["G4_11_2"],
			level: "53",
			waypoint: true,
			tasks: [
				boss("a4-heart-tavakai", "Mate {boss:Tavakai}, chefe do ato, e fale com ele"),
				principal("a4-heart-ato5", "Volte e fale com {npc:The Hooded One}: libera o Ato 5"),
				opcional("a4-heart-meeting", "{loc:Meeting House} com baús", "pule", [item("Loot")]),
			],
		},
	],
};

export default ato4;
