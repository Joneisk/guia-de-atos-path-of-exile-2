import type { Act } from "../../types/campaign";
import { boss, item, opcional, perm, principal } from "./helpers";

// Fontes: docs/pesquisa/ato-6.md
const livro = perm("+2 pontos (Livro de Especialização)");
const livroNota = "Fontes divergem: pontos de passiva ou de set de arma.";

const ato6: Act = {
	id: "ato6",
	label: "Ato 6",
	title: "Os Sonhos e a Fera",
	zones: [
		{
			id: "a6-remains",
			name: "All That Remains",
			areaIds: ["G6_town"],
			town: true,
			waypoint: true,
			tasks: [
				principal("a6-remains-loot", "Abra o baú {item:Lumerius's Loot}", { rewards: [item("Exalted + equipamento")] }),
				principal("a6-remains-expanse", "Fale com {npc:The Hooded One}; entre na {loc:Corrupted Expanse}"),
			],
		},
		{
			id: "a6-expanse",
			name: "Corrupted Expanse",
			areaIds: ["G6_1"],
			level: "61",
			waypoint: true,
			route: "Os 3 sonhos saem daqui e podem ser feitos em qualquer ordem.",
			tasks: [principal("a6-expanse-wp", "Pegue o WP e fale com {npc:The Hooded One}")],
		},
		{
			id: "a6-asala",
			name: "Asala's Dream",
			areaIds: ["G6_2"],
			level: "61",
			waypoint: true,
			tasks: [
				boss("a6-asala-boss", "Mate {boss:Asala, the Divine Sekhema}", {
					note: "Quase tudo é frio; ela toma mais dano de raio.",
				}),
				principal("a6-asala-casulo", "Abra o casulo, fale com a {npc:Asala} e volte"),
				opcional("a6-asala-kaladi", "{loc:Court of the Sacred Waters}: fale com a {npc:Kaladi}", "pule", [item("1 único grátis")], {
					note: "A entrada fica ao lado de uma cachoeira.",
				}),
				opcional("a6-asala-warden", "{loc:Asala's Ambition}: {boss:Reverent Warden}", "pule", [item("Loot")], {
					unconfirmed: true,
				}),
			],
		},
		{
			id: "a6-doryani",
			name: "Doryani's Dream",
			areaIds: ["G6_3"],
			level: "61",
			waypoint: true,
			tasks: [
				boss("a6-doryani-boss", "Mate {boss:Doryani, the Prodigium}", {
					note: "Começa com raio e termina com fogo; resiste aos dois.",
				}),
				principal("a6-doryani-casulo", "Abra o casulo, fale com o {npc:Doryani} e volte"),
				opcional("a6-doryani-prototype", "Protótipo descartado: raro na sala redonda", "pule", [item("Loot")], {
					unconfirmed: true,
				}),
			],
		},
		{
			id: "a6-tavakai",
			name: "Tavakai's Dream",
			areaIds: ["G6_4"],
			level: "61",
			waypoint: true,
			tasks: [
				boss("a6-tavakai-boss", "Mate {boss:Tavakai, the Ngakuramakoi}", {
					note: "Fique fora do jade quebrado no chão.",
				}),
				principal("a6-tavakai-casulo", "Abra o casulo, fale com o {npc:Tavakai} e volte"),
				opcional("a6-tavakai-akoya", "Jade Legacy: {boss:Shell of Akoya}", "pule", [item("Amuleto de Jade")], {
					unconfirmed: true,
				}),
			],
		},
		{
			id: "a6-expanse-volta",
			name: "Corrupted Expanse",
			areaIds: ["G6_1"],
			level: "61",
			waypoint: true,
			tasks: [
				principal("a6-expanse-volta-hooded", "Com os 3 livres, fale com {npc:The Hooded One}"),
				principal("a6-expanse-volta-oriana", "Entre em {loc:Oriana's Dream}, ao lado do WP"),
			],
		},
		{
			id: "a6-oriana",
			name: "Oriana's Dream",
			areaIds: ["G6_5"],
			level: "63",
			waypoint: true,
			tasks: [
				principal("a6-oriana-historia", "Ache a {npc:Oriana} e ouça a história"),
				boss("a6-oriana-boss", "Mate {boss:Oriana, the Fractured} e leia o livro", {
					rewards: [livro],
					unconfirmed: true,
					note: `O livro cai depois da fala, não na morte. ${livroNota}`,
				}),
				principal("a6-oriana-saida", "Saia pela parede quebrada: {loc:Domain of the Beast}"),
			],
		},
		{
			id: "a6-domain",
			name: "Domain of the Beast",
			areaIds: ["G6_6_1"],
			level: "64",
			waypoint: true,
			route: "Ignore os raros: têm vida enorme e não servem para nada.",
			tasks: [
				principal("a6-domain-membrane", "Abra a {item:Loose Membrane} no fim da área"),
				opcional("a6-domain-essences", "Duas {item:Essences} no caminho", "pule", [item("Essências")], { unconfirmed: true }),
			],
		},
		{
			id: "a6-nexus",
			name: "Nexus of Nightmare",
			areaIds: ["G6_6_2"],
			level: "64",
			waypoint: true,
			tasks: [
				boss("a6-nexus-beast", "Mate {boss:The Beast}, chefe final da campanha", {
					note: "3 formas: tenha as 3 resistências no máximo.",
				}),
				principal("a6-nexus-loot", "Abra {item:The Beast's Loot} e fale com o {npc:Doryani}"),
				opcional("a6-nexus-strongboxes", "{item:Strongboxes}", "pule", [item("Loot")], { unconfirmed: true }),
			],
		},
		{
			id: "a6-refuge",
			name: "The Ziggurat Refuge",
			areaIds: ["G_Endgame_Town"],
			town: true,
			waypoint: true,
			tasks: [
				principal("a6-refuge-doryani", "Fale com o {npc:Doryani}, siga-o escada abaixo e fale de novo", {
					rewards: [livro],
					unconfirmed: true,
					note: `Fácil de perder: leia o livro antes do 1º mapa. ${livroNota}`,
				}),
			],
		},
	],
};

export default ato6;
