import { describe, expect, it } from "vitest";
import type { Act } from "../types/campaign";
import { buildZoneIndex, type ZoneHit } from "./zoneResolve";
import { NAME_IGNORE_MS, detectAreaId, detectName, learnNameFor } from "./autodetect";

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

describe("detectAreaId", () => {
	it("ID conhecido devolve as visitas da área", () => {
		expect(detectAreaId(index, {}, "G1_7")).toEqual({ action: "enter", candidates: [at(2)] });
		expect(detectAreaId(index, {}, "G1_town")).toEqual({ action: "enter", candidates: [at(1), at(3)] });
	});
	it("ID aprendido devolve a área ensinada", () => {
		expect(detectAreaId(index, { G1_99: "cemiterio" }, "G1_99")).toEqual({ action: "enter", candidates: [at(2)] });
	});
	it("ID desconhecido com cara de campanha pede para aprender", () => {
		expect(detectAreaId(index, {}, "G1_99")).toEqual({ action: "learn", raw: "G1_99" });
	});
	it("esconderijo nunca é oferecido para aprender", () => {
		expect(detectAreaId(index, {}, "HideoutFelled")).toEqual({ action: "unknown", raw: "HideoutFelled" });
		expect(detectAreaId(index, {}, "MapHideoutShoreline_Claimable")).toEqual({
			action: "unknown",
			raw: "MapHideoutShoreline_Claimable",
		});
	});
	it("mapa do endgame não é oferecido para aprender", () => {
		expect(detectAreaId(index, {}, "MapBluff")).toEqual({ action: "unknown", raw: "MapBluff" });
	});
});

describe("detectName", () => {
	it("ignora o nome logo depois de uma troca por ID", () => {
		expect(detectName(index, "Cemetery of the Eternals", 10_000, 10_000 - NAME_IGNORE_MS + 1)).toEqual({
			action: "ignore",
		});
	});
	it("nome conhecido devolve as visitas quando não houve troca por ID recente", () => {
		expect(detectName(index, "Cemetery of the Eternals", 10_000, 0)).toEqual({ action: "enter", candidates: [at(2)] });
	});
	it("nome em português com ou sem acento acha a mesma área", () => {
		expect(detectName(index, "Cemitério dos Eternos", 10_000, 0)).toEqual({ action: "enter", candidates: [at(2)] });
		expect(detectName(index, "CEMITERIO DOS ETERNOS", 10_000, 0)).toEqual({ action: "enter", candidates: [at(2)] });
	});
	it("nome desconhecido não faz nada", () => {
		expect(detectName(index, "Nome Que Não Existe", 10_000, 0)).toEqual({ action: "ignore" });
	});
});

describe("nomes aprendidos (cliente em português)", () => {
	it("nome em português visto logo depois do ID vira atalho para a área", () => {
		const learned = learnNameFor("Margem do Rio", "G1_1", 1_000, 0);
		expect(learned).toEqual(["margemdorio", "G1_1"]);
		const det = detectName(index, "Margem do Rio", 60_000, 0, { margemdorio: "G1_1" });
		expect(det.action).toBe("enter");
	});

	it("nome que chega muito depois do ID não é aprendido", () => {
		expect(learnNameFor("Margem do Rio", "G1_1", 10_000, 0)).toBeNull();
	});
});
