import { describe, expect, it } from "vitest";
import type { Zone } from "../types/campaign";
import { missedBonuses, shortTaskLabel } from "./missedBonuses";

const zone: Zone = {
	id: "z",
	name: "Clearfell",
	areaIds: ["G1_2"],
	tasks: [
		{ id: "main", text: "Siga", kind: "principal" },
		{
			id: "beira",
			text: "Mate {boss:Beira of the Rotten Pack} (ao norte)",
			kind: "opcional",
			verdict: "vale",
			rewards: [{ text: "+10% res. a frio", kind: "perm" }],
		},
		{ id: "loot", text: "Baú", kind: "opcional", verdict: "pule" },
	],
};

describe("missedBonuses", () => {
	it("lista só os VALE ainda não marcados", () => {
		expect(missedBonuses(zone, {}).map((t) => t.id)).toEqual(["beira"]);
		expect(missedBonuses(zone, { beira: true })).toEqual([]);
	});

	it("texto curto usa o nome e o bônus", () => {
		expect(shortTaskLabel(zone.tasks[1])).toBe("Beira of the Rotten Pack → +10% res. a frio");
	});
});
