import { describe, expect, it } from "vitest";
import type { Act } from "../types/campaign";
import { buildZoneIndex, type ZoneHit } from "./zoneResolve";
import { NAME_IGNORE_MS, decideAreaId, decideName } from "./autodetect";

const t = (id: string) => ({ id, text: id, kind: "principal" as const });
const acts: Act[] = [
	{
		id: "ato1",
		label: "Ato 1",
		title: "x",
		zones: [
			{ id: "margem", name: "The Riverbank", areaIds: ["G1_1"], tasks: [t("m1")] },
			{ id: "cidade-1", name: "Clearfell Encampment", areaIds: ["G1_town"], tasks: [t("c1")] },
			{ id: "cemiterio", name: "Cemetery of the Eternals", namePt: "Cemitério dos Eternos", areaIds: ["G1_7"], tasks: [t("e1")] },
			{ id: "cidade-2", name: "Clearfell Encampment", areaIds: ["G1_town"], tasks: [t("c2")] },
		],
	},
];
const index = buildZoneIndex(acts);
const at = (zoneIndex: number): ZoneHit => ({ actId: "ato1", zoneIndex });
const notDone = () => false;

describe("decideAreaId", () => {
	it("ID conhecido troca para a área", () => {
		expect(decideAreaId(index, {}, "G1_7", at(0), notDone)).toEqual({ action: "switch", hit: at(2) });
	});
	it("ID desconhecido (esconderijo) não troca e pede para aprender", () => {
		expect(decideAreaId(index, {}, "HideoutFelled", at(1), notDone)).toEqual({ action: "learn", raw: "HideoutFelled" });
	});
	it("ID aprendido troca para a área ensinada", () => {
		expect(decideAreaId(index, { G1_99: "cemiterio" }, "G1_99", at(0), notDone)).toEqual({ action: "switch", hit: at(2) });
	});
	it("cidade revisitada vai para a próxima visita ainda não concluída", () => {
		const done = (h: ZoneHit) => h.zoneIndex === 1;
		expect(decideAreaId(index, {}, "G1_town", at(2), done)).toEqual({ action: "switch", hit: at(3) });
	});
	it("ID conhecido mas só de áreas já feitas para trás → fica parado", () => {
		const done = () => true;
		expect(decideAreaId(index, {}, "G1_1", at(3), done)).toEqual({ action: "stay" });
	});
});

describe("decideName", () => {
	it("ignora o nome logo depois de uma troca por ID", () => {
		expect(decideName(index, "Cemetery of the Eternals", at(0), notDone, 10_000, 10_000 - NAME_IGNORE_MS + 1)).toEqual({
			action: "ignore",
		});
	});
	it("nome conhecido troca quando não houve troca por ID recente", () => {
		expect(decideName(index, "Cemetery of the Eternals", at(0), notDone, 10_000, 0)).toEqual({ action: "switch", hit: at(2) });
	});
	it("nome em português com ou sem acento troca para a mesma área", () => {
		expect(decideName(index, "Cemitério dos Eternos", at(0), notDone, 10_000, 0)).toEqual({ action: "switch", hit: at(2) });
		expect(decideName(index, "CEMITERIO DOS ETERNOS", at(0), notDone, 10_000, 0)).toEqual({ action: "switch", hit: at(2) });
	});
	it("nome desconhecido não faz nada", () => {
		expect(decideName(index, "Nome Que Não Existe", at(1), notDone, 10_000, 0)).toEqual({ action: "ignore" });
	});
});
