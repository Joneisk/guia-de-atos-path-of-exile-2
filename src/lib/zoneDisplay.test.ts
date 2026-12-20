import { describe, expect, it } from "vitest";
import type { Zone } from "../types/campaign";
import { isZoneComplete, mainTasks, zoneDisplayName } from "./zoneDisplay";

const zone = (extra: Partial<Zone> = {}): Zone => ({
	id: "z",
	name: "The Riverbank",
	areaIds: ["G1_1"],
	tasks: [
		{ id: "t1", text: "a", kind: "principal" },
		{ id: "t2", text: "b", kind: "principal" },
	],
	...extra,
});

describe("zoneDisplayName", () => {
	it("usa o nome em português quando existe", () => {
		expect(zoneDisplayName(zone({ namePt: "A Margem do Rio" }))).toBe("A Margem do Rio");
	});
	it("cai para o nome do jogo quando não há nome em português", () => {
		expect(zoneDisplayName(zone())).toBe("The Riverbank");
	});
});

describe("isZoneComplete", () => {
	it("só conta como concluída com todas as tarefas marcadas", () => {
		expect(isZoneComplete(zone(), { t1: true })).toBe(false);
		expect(isZoneComplete(zone(), { t1: true, t2: true })).toBe(true);
	});
	it("opcional desmarcado não impede a área de ficar concluída", () => {
		const z = zone({ tasks: [...zone().tasks, { id: "o1", text: "c", kind: "opcional", verdict: "pule", rewards: [] }] });
		expect(isZoneComplete(z, { t1: true, t2: true })).toBe(true);
	});
	it("área sem tarefas nunca conta como concluída", () => {
		expect(isZoneComplete(zone({ tasks: [] }), {})).toBe(false);
	});
});

describe("mainTasks", () => {
	it("devolve só as tarefas principais", () => {
		const z = zone({ tasks: [...zone().tasks, { id: "o1", text: "c", kind: "opcional", verdict: "vale", rewards: [] }] });
		expect(mainTasks(z).map((t) => t.id)).toEqual(["t1", "t2"]);
	});
});
