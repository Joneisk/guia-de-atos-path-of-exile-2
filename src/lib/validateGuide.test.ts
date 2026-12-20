import { describe, expect, it } from "vitest";
import type { Act } from "../types/campaign";
import { validateGuide } from "./validateGuide";

function fixtureAct(): Act {
	return {
		id: "ato1",
		label: "Ato 1",
		title: "Teste",
		zones: [
			{
				id: "z1",
				name: "Riverbank",
				areaIds: ["G1_1"],
				level: "1",
				route: "Siga o rio até o boss.",
				tasks: [
					{ id: "t1", text: "Mate {boss:The Bloated Miller}", kind: "principal", boss: true },
					{
						id: "t2",
						text: "Baú escondido",
						kind: "opcional",
						verdict: "vale",
						rewards: [{ text: "+10% Res. Fogo", kind: "perm" }],
					},
				],
			},
			{
				id: "z2",
				name: "Clearfell Encampment",
				areaIds: ["G1_town"],
				level: "2-3",
				town: true,
				tasks: [{ id: "t3", text: "Fale com {npc:Renly}", kind: "principal" }],
			},
		],
	};
}

describe("validateGuide", () => {
	it("aceita um guia válido", () => {
		expect(validateGuide([fixtureAct()])).toEqual([]);
	});

	it("acusa zona duplicada", () => {
		const act = fixtureAct();
		act.zones[1].id = "z1";
		expect(validateGuide([act])).toContain("zona duplicada: z1");
	});

	it("acusa tarefa duplicada", () => {
		const act = fixtureAct();
		act.zones[1].tasks[0].id = "t1";
		expect(validateGuide([act])).toContain("tarefa duplicada: t1");
	});

	it("aceita areaId repetido com o mesmo nome (cidade revisitada)", () => {
		const act = fixtureAct();
		act.zones.push({ ...act.zones[1], id: "z2-volta", tasks: [{ id: "t4", text: "Volte", kind: "principal" }] });
		expect(validateGuide([act])).toEqual([]);
	});

	it("acusa areaId repetido com nomes diferentes", () => {
		const act = fixtureAct();
		act.zones[1].areaIds = ["G1_1"];
		expect(validateGuide([act])).toContain("areaId em zonas com nomes diferentes: G1_1");
	});

	it("acusa areaId inválido", () => {
		const act = fixtureAct();
		act.zones[0].areaIds = ["G1 1"];
		expect(validateGuide([act])).toContain("areaId inválido: G1 1");
	});

	it("acusa opcional sem veredito", () => {
		const act = fixtureAct();
		delete act.zones[0].tasks[1].verdict;
		expect(validateGuide([act])).toContain("opcional sem veredito: t2");
	});

	it("acusa opcional sem recompensa", () => {
		const act = fixtureAct();
		act.zones[0].tasks[1].rewards = [];
		expect(validateGuide([act])).toContain("opcional sem recompensa: t2");
	});

	it("acusa nível inválido", () => {
		const act = fixtureAct();
		act.zones[0].level = "2 a 3";
		expect(validateGuide([act])).toContain("nível inválido: z1");
	});

	it("acusa marcação inválida", () => {
		const act = fixtureAct();
		act.zones[0].tasks[0].text = "Mate {boss:Miller";
		expect(validateGuide([act])).toContain("marcação inválida: t1");
	});

	it("acusa marcação com tipo desconhecido", () => {
		const act = fixtureAct();
		act.zones[0].tasks[0].text = "Mate {chefe:Miller}";
		expect(validateGuide([act])).toContain("marcação inválida: t1");
	});

	it("conta 70 caracteres sem as marcações", () => {
		const ok = fixtureAct();
		ok.zones[0].tasks[0].text = `{boss:${"a".repeat(70)}}`;
		expect(validateGuide([ok])).toEqual([]);

		const longo = fixtureAct();
		longo.zones[0].tasks[0].text = `{boss:${"a".repeat(71)}}`;
		expect(validateGuide([longo])).toContain("texto longo: t1");
	});

	it("acusa rota longa", () => {
		const act = fixtureAct();
		act.zones[0].route = "r".repeat(101);
		expect(validateGuide([act])).toContain("rota longa: z1");
	});

	it("aceita rota de 100 caracteres", () => {
		const act = fixtureAct();
		act.zones[0].route = "r".repeat(100);
		expect(validateGuide([act])).toEqual([]);
	});

	it("acusa ato sem boss principal", () => {
		const act = fixtureAct();
		act.zones[0].tasks[0].boss = false;
		expect(validateGuide([act])).toContain("ato sem boss principal: ato1");
	});

	it("não conta boss opcional como boss principal", () => {
		const act = fixtureAct();
		act.zones[0].tasks[0].boss = false;
		act.zones[0].tasks[1].boss = true;
		expect(validateGuide([act])).toContain("ato sem boss principal: ato1");
	});
});
