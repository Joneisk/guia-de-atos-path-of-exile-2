import { describe, expect, it } from "vitest";
import type { Act } from "../types/campaign";
import { permSummary } from "./permSummary";

const act: Act = {
	id: "ato1",
	label: "Ato 1",
	title: "Teste",
	zones: [
		{
			id: "z1",
			name: "Z1",
			areaIds: [],
			tasks: [
				{ id: "a", text: "A", kind: "principal", boss: true, rewards: [{ text: "+10% Res. Frio", kind: "perm" }] },
				{ id: "b", text: "B", kind: "opcional", verdict: "pule", rewards: [{ text: "Gema", kind: "gema" }] },
			],
		},
		{
			id: "z2",
			name: "Z2",
			areaIds: [],
			tasks: [
				{
					id: "c",
					text: "C",
					kind: "opcional",
					verdict: "vale",
					rewards: [
						{ text: "Gema", kind: "gema" },
						{ text: "+2 passivas", kind: "perm" },
					],
				},
				{ id: "d", text: "D", kind: "opcional", verdict: "vale", rewards: [{ text: "+40 Espírito", kind: "perm" }] },
			],
		},
	],
};

describe("permSummary", () => {
	it("conta só tarefas com bônus permanente", () => {
		expect(permSummary(act, { a: true, b: true })).toEqual({ done: 1, total: 3 });
	});

	it("começa em zero", () => {
		expect(permSummary(act, {})).toEqual({ done: 0, total: 3 });
	});
});
