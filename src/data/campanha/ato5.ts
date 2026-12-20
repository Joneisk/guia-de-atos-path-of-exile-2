import type { Act, Reward, Task, Verdict, Zone } from "../../types/campaign";
import { boss, gema, item, opcional as opcionalBase, perm, principal } from "./helpers";

// Fontes: docs/pesquisa/ato-5.md
// Opcionais só de loot têm uma fonte só (Domistae, "primeira versão") → não confirmados.
const opcional = (id: string, text: string, verdict: Verdict, rewards: Reward[], note?: string): Task =>
	opcionalBase(id, text, verdict, rewards, { unconfirmed: true, ...(note ? { note } : {}) });

const livro = perm("+2 pontos (Livro de Especialização)");
const livroNota = "Fontes divergem: pontos de passiva ou de set de arma.";

const hideaway = (n: string, tasks: Zone["tasks"]): Zone => ({
	id: `a5-hideaway-${n}`,
	name: "The Hideaway",
	areaIds: ["G5_town"],
	town: true,
	waypoint: true,
	tasks,
});

const ato5: Act = {
	id: "ato5",
	label: "Ato 5",
	title: "Oriath",
	zones: [
		{
			id: "a5-kingsmarch",
			name: "Kingsmarch",
			areaIds: ["G4_town"],
			town: true,
			waypoint: true,
			tasks: [principal("a5-kingsmarch-makoru", "Fale com {npc:The Hooded One} e {npc:Makoru}: vá a Oriath")],
		},
		{
			id: "a5-harbour",
			name: "Oriath Harbour",
			areaIds: ["G5_1"],
			level: "54",
			waypoint: true,
			tasks: [
				principal("a5-harbour-cedrus", "Liberte o {npc:Stranded Man} ({npc:Cedrus}) e fale com ele"),
				boss("a5-harbour-odyg", "Mate {boss:Odyg, the Watch Sergeant}", {
					note: "Role para o lado na investida do escudo; saia do chão em chamas.",
				}),
				principal("a5-harbour-hideaway", "Suba a escada até {loc:The Hideaway}"),
				opcional("a5-harbour-korvan", "{loc:Naval Boatshed}: {boss:Admiral Korvan, the Festering}", "pule", [item("Seafarer's Key")]),
				opcional("a5-harbour-trunk", "{loc:The Fair Marylene}: baú trancado (use a chave)", "pule", [
					item("Joias de Rubi, Safira e Esmeralda"),
				]),
			],
		},
		hideaway("1", [
			principal("a5-hideaway-1-npcs", "Fale com {npc:Cedrus} e {npc:The Hooded One}"),
			principal("a5-hideaway-1-quest", "Fale com o {npc:Elwynian}: aceite Restoring the Supply", {
				note: "É a missão do +5% de vida.",
			}),
		]),
		{
			id: "a5-slums",
			name: "Slums of Theopolis",
			areaIds: ["G5_2"],
			level: "54",
			route: "Sem waypoint: vá direto até as Cisterns, passando o orfanato.",
			tasks: [
				principal("a5-slums-cisterns", "Entre em {loc:The Cisterns}, logo depois do orfanato"),
				opcional("a5-slums-hollows", "{loc:Thieves' Hollows}: 3 porões com escada", "pule", [item("1 item raro em cada")]),
				opcional("a5-slums-constance", "{loc:Humble Convent}: {boss:Constance, Disgraced Nun}", "pule", [item("Loot")]),
				opcional("a5-slums-yard", "{loc:Hanging Yard}: grupo raro entre as jaulas", "pule", [item("Loot")]),
				opcional("a5-slums-ursea", "{loc:The Orphanage}: {boss:Ursea, Matron of the Slumborn}", "pule", [gema("Gema de suporte nv. 4")]),
			],
		},
		{
			id: "a5-cisterns",
			name: "The Cisterns",
			areaIds: ["G5_3_1"],
			level: "55",
			waypoint: true,
			tasks: [
				principal("a5-cisterns-ninhos", "{loc:The Waterwheel}: destrua os {item:Roach Nests}"),
				boss("a5-cisterns-vermin", "Mate {boss:The Vermin Lord}", {
					note: "Lute pelo lado dele; o golpe rolante não dá para bloquear.",
				}),
				principal("a5-cisterns-plaza", "Suba a escada, pegue o WP do {loc:Plaza of Patrons} e volte"),
				opcional("a5-cisterns-stashes", "{loc:Smugglers' Stashes}: desligue a água no interruptor", "pule", [item("Loot")]),
				opcional("a5-cisterns-mimic", "{loc:Skittering Horror}: {boss:Ravenous Mimic}", "pule", [item("Loot")]),
			],
		},
		hideaway("2", [
			opcionalBase("a5-hideaway-2-vial", "Fale com o {npc:Elwynian} e beba o {item:Mysterious Vial}", "vale", [perm("+5% vida máx.")], {
				note: "Só destruir os ninhos não dá o bônus: beba o frasco.",
			}),
			principal("a5-hideaway-2-plaza", "Pegue o WP para o {loc:Plaza of Patrons}"),
		]),
		{
			id: "a5-plaza",
			name: "Plaza of Patrons",
			areaIds: ["G5_5"],
			level: "55",
			waypoint: true,
			tasks: [
				principal("a5-plaza-cedrus", "No portão da arena, invoque o {npc:Cedrus}: Dear Veronica"),
				opcional("a5-plaza-gnaeus", "{loc:Gallery of Heroes}: {boss:Gnaeus, the Fell Sculptor}", "pule", [item("Loot")]),
				opcional("a5-plaza-colossus", "{loc:Reverent Fountain}: {boss:The Profane Colossus}", "pule", [item("Loot")], "Resiste a frio, toma mais dano de fogo."),
			],
		},
		{
			id: "a5-arena",
			name: "The Grand Arena",
			areaIds: ["G5_6"],
			level: "56",
			waypoint: true,
			tasks: [
				boss("a5-arena-thrax", "Mate {boss:Thrax, Cyclops of Trarthus} e pegue a {item:Veronica}"),
				opcionalBase("a5-arena-livro", "Entregue a {item:Veronica} ao {npc:Cedrus} e leia o livro", "vale", [livro], {
					unconfirmed: true,
					note: livroNota,
				}),
				opcional("a5-arena-cassius", "{npc:Cassius, the Wounded}: pegue o equipamento", "pule", [item("Conjunto aleatório")]),
				opcional("a5-arena-feras", "Feras: {boss:Radafilk}, {boss:Eridon} e {boss:Barok}", "pule", [gema("Gema de habilidade nv. 13")]),
			],
		},
		{
			id: "a5-pantheon",
			name: "Eternal Pantheon",
			areaIds: ["G5_7"],
			level: "56",
			waypoint: true,
			tasks: [
				principal("a5-pantheon-innocence", "{loc:Temple of Innocence}: fale com {npc:Innocence}"),
				principal("a5-pantheon-tombs", "Entre em {loc:The Hallowed Tombs}"),
				opcional("a5-pantheon-statues", "{loc:Ring of Statues}: levante os 8 cajados", "pule", [item("Acessório único")], "Estátua abaixada = 1; use 1·3·4·6·7 no sentido horário."),
				opcional("a5-pantheon-severian", "Altar do salão longo: {boss:Severian, Cleric of Sin}", "pule", [item("Loot")]),
				opcional("a5-pantheon-phanos", "{loc:Temple of Wealth}: {boss:Phanos, Last Disciple of Auria}", "pule", [item("Currency")]),
			],
		},
		{
			id: "a5-tombs",
			name: "The Hallowed Tombs",
			areaIds: ["G5_8_1"],
			level: "56",
			waypoint: true,
			tasks: [
				principal("a5-tombs-crypt", "Entre na {loc:Blighted Crypt} (escada com raízes)"),
				opcional("a5-tombs-sarcofago", "{loc:Cemetery Block}: sarcófago", "pule", [item("Artificer's Orb")]),
				opcional("a5-tombs-derian", "{loc:Groundskeeper's Cottage}: {boss:Derian, Plagued Groundskeeper}", "pule", [item("Loot")]),
				opcional("a5-tombs-caelus", "{boss:Caelus, Blighted Knight}", "pule", [item("Loot")]),
			],
		},
		{
			id: "a5-crypt",
			name: "Blighted Crypt",
			areaIds: ["G5_8_2"],
			level: "58",
			waypoint: true,
			tasks: [
				principal("a5-crypt-elwynian", "Invoque o {npc:Elwynian} na entrada"),
				opcionalBase("a5-crypt-revulsion", "Mate a {boss:Blighted Revulsion}; use o {item:Gemcrust Skull}", "vale", [perm("+40 Espírito")], {
					boss: true,
					note: "Destrua o Heart of the Blight primeiro; fique de costas para a parede.",
				}),
				principal("a5-crypt-gema", "Fale com o {npc:Elwynian}", { rewards: [gema("Gema bruta de habilidade nv. 14")] }),
				principal("a5-crypt-gardens", "Volte às Tombs e entre em {loc:Gardens of Cecilia}"),
				opcional("a5-crypt-broodmother", "{loc:Luminous Nest}: {boss:Furious Broodmother}", "pule", [gema("Gema de suporte nv. 5")]),
				opcional("a5-crypt-fungal", "{loc:Guarded Tombs}: {boss:Risen Fungalmancer}", "pule", [item("Loot")]),
			],
		},
		{
			id: "a5-gardens",
			name: "Gardens of Cecilia",
			areaIds: ["G5_9"],
			level: "57",
			waypoint: true,
			tasks: [
				principal("a5-gardens-estates", "Entre em {loc:Fallen Estates}"),
				opcional("a5-gardens-xadrez", "Tabuleiro de xadrez: dois baús", "pule", [item("Runas Greater Mind + Body")]),
				opcional("a5-gardens-maze", "{loc:Cecilia's Hedge Maze}: baús dos cantos", "pule", [item("Loot")]),
				opcional("a5-gardens-anatolia", "{boss:Anatolia, the Dawn Artist}", "pule", [item("Prismatic Ring")]),
			],
		},
		{
			id: "a5-estates",
			name: "Fallen Estates",
			areaIds: ["G5_10"],
			level: "57",
			waypoint: true,
			tasks: [
				principal("a5-estates-diario", "Leia o {item:Valora's Diary}: marca o {loc:Den of Pleasure}"),
				principal("a5-estates-den", "Entre no {loc:Den of Pleasure}", {
					note: "Nível 59: se estiver difícil, volte depois pela Undercroft.",
				}),
				opcional("a5-estates-cellar", "{loc:Wine Cellar}: baú raro no fundo", "pule", [item("Loot")]),
				opcional("a5-estates-ayon", "{boss:Ayon, Gemling Commander}, antes do {loc:Sealed Gate}", "pule", [item("Loot")]),
			],
		},
		{
			id: "a5-den",
			name: "Den of Pleasure",
			areaIds: ["G5_4"],
			level: "59",
			waypoint: true,
			tasks: [
				opcionalBase("a5-den-armando", "{loc:Theater of Flesh}: mate {boss:Armando, the Showman}", "vale", [livro], {
					boss: true,
					unconfirmed: true,
					note: `Leia o livro que ele dropa. ${livroNota}`,
				}),
				principal("a5-den-gate", "No {loc:Sealed Gate}, invoque {npc:Cedrus} e {npc:Elwynian}"),
				opcional("a5-den-valora", "{loc:Madam's Quarters}: {boss:Madam Valora}", "pule", [item("Loot")]),
			],
		},
		{
			id: "a5-templar",
			name: "Estate of the High Templar",
			areaIds: ["G5_11"],
			level: "58",
			waypoint: true,
			tasks: [
				principal("a5-templar-bustos", "Pegue os 4 {item:Busts}, dois em cada andar"),
				boss("a5-templar-siro", "Ponha os bustos e mate {boss:Siro, the Tortured Beast}", {
					note: "Afaste-se depois do grito de guerra dele.",
				}),
				principal("a5-templar-undercroft", "Entre em {loc:The Undercroft}"),
				opcional("a5-templar-apparatus", "{loc:Gemling Apparatus}, no térreo", "pule", [item("Gemcutter's Prism")]),
				opcional("a5-templar-vitrine", "Vitrine de riqueza: clique até quebrar", "pule", [item("Exalted + Regal + Alchemy")]),
				opcional("a5-templar-busto", "Busto dourado no quarto: {loc:Hidden Room}", "pule", [item("Loot")]),
			],
		},
		{
			id: "a5-undercroft",
			name: "The Undercroft",
			areaIds: ["G5_12"],
			level: "58",
			waypoint: true,
			tasks: [
				principal("a5-undercroft-cradle", "Entre no {loc:Cradle of the Nine}"),
				opcional("a5-undercroft-rafe", "Liberte o {npc:Rafe}; abra o {item:Rafe's Stash} nas Cisterns", "pule", [gema("Gema de Espírito nv. 13")], "O interruptor fica na parede perto do WP das Cisterns."),
				opcional("a5-undercroft-bloodbilge", "{loc:Pottery Storage}: {boss:Bloodbilge}", "pule", [item("Loot")]),
				opcional("a5-undercroft-terror", "{loc:Shuddering Pit}: {boss:Writhing Terror}", "pule", [item("Loot")]),
				opcional("a5-undercroft-stash", "{loc:Smuggler's Stash}: baús no fundo", "pule", [item("Ouro")]),
			],
		},
		{
			id: "a5-cradle",
			name: "Cradle of the Nine",
			areaIds: ["G5_13"],
			level: "59",
			waypoint: true,
			tasks: [
				principal("a5-cradle-cerimonia", "Invoque o {npc:Cedrus} e assista à cerimônia"),
				boss("a5-cradle-paulius", "Fale com {npc:Essie}; mate {boss:Paulius, Protector of the Nine}"),
				principal("a5-cradle-sarcofago", "Investigue o sarcófago; entre em {loc:The Procession Hall}"),
				opcional("a5-cradle-doctrine", "{loc:Children's Library}: {item:Twilight Doctrine}", "pule", [item("Muita XP")]),
				opcional("a5-cradle-office", "{loc:Oriana's Office}: dois baús", "pule", [item("Loot")]),
				opcional("a5-cradle-austerus", "{loc:Headmaster's Office}: {boss:Rector Austerus}", "pule", [item("Loot")]),
			],
		},
		{
			id: "a5-procession",
			name: "The Procession Hall",
			areaIds: ["G5_14"],
			level: "59",
			waypoint: true,
			tasks: [
				boss("a5-procession-nero", "Mate {boss:Nero, Pontifex of Utopia}", {
					note: "Resiste muito a raio; fuja da esfera antes que ela puxe você.",
				}),
				principal("a5-procession-terraces", "Entre em {loc:Noble Terraces}"),
				opcional("a5-procession-vitrines", "Quatro vitrines (Forgotten Tithings)", "pule", [item("Exalted + Regal")]),
				opcional("a5-procession-sicarius", "{boss:Sicarius, Hand of Truth}", "pule", [item("Loot")]),
			],
		},
		{
			id: "a5-terraces",
			name: "Noble Terraces",
			areaIds: ["G5_15"],
			level: "60",
			waypoint: true,
			tasks: [
				boss("a5-terraces-magnus", "Mate {boss:Magnus, Gavel of the Saviour}; puxe a alavanca", {
					note: "Quase tudo é frio; ele é fraco contra raio.",
				}),
				principal("a5-terraces-square", "Entre na {loc:Square of the Saviour}"),
				opcional("a5-terraces-sinos", "Três {item:Tolling Bells}", "pule", [item("Chance, Alchemy ou Greater Regal")]),
				opcional("a5-terraces-sicarius", "{boss:Sicarius, Hand of Truth} de novo", "pule", [item("Loot")]),
			],
		},
		{
			id: "a5-square",
			name: "Square of the Saviour",
			areaIds: ["G5_16"],
			level: "60",
			waypoint: true,
			tasks: [
				principal("a5-square-hooded", "Fale com {npc:The Hooded One} no waypoint"),
				boss("a5-square-lumerius", "Mate {boss:Lumerius, the Saviour}, chefe do ato", {
					note: "Fase 2 é raio e fogo: tenha res. a raio no máximo.",
				}),
				opcional("a5-square-bureaus", "{loc:Twilight Bureaus}: porta escondida na praça", "pule", [item("Baú raro")]),
				opcional("a5-square-tiberius", "{boss:Tiberius, the Fervent Martyr}", "pule", [item("Loot")]),
			],
		},
	],
};

export default ato5;
