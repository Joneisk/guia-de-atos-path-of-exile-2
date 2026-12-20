import { describe, expect, it } from "vitest";
import type { Act } from "../types/campaign";
import { buildZoneIndex, normalizeName, pickHit, resolveAreaId, resolveName, type ZoneHit } from "./zoneResolve";

const ato1: Act = {
	id: "ato1",
	label: "Ato 1",
	title: "Teste",
	zones: [
		{ id: "margem", name: "Riverbank", namePt: "Margem do Rio", areaIds: ["G1_1"], tasks: [] },
		{ id: "acampamento", name: "Clearfell Encampment", areaIds: ["G1_town"], town: true, tasks: [] },
		{
			id: "cemiterio",
			name: "Cemetery of the Eternals",
			namePt: "Cemitério dos Eternos",
			areaIds: ["G1_7", "G1_8"],
			tasks: [],
		},
		{ id: "acampamento-volta", name: "Clearfell Encampment", areaIds: ["G1_town"], town: true, tasks: [] },
	],
};
const ato2: Act = {
	id: "ato2",
	label: "Ato 2",
	title: "Teste 2",
	zones: [{ id: "caravana", name: "The Ardura Caravan", areaIds: ["G2_town"], town: true, tasks: [] }],
};

const idx = buildZoneIndex([ato1, ato2]);
const h1: ZoneHit = { actId: "ato1", zoneIndex: 1 };
const h3: ZoneHit = { actId: "ato1", zoneIndex: 3 };

describe("normalizeName", () => {
	it("tira acentos, espaços e maiúsculas", () => {
		expect(normalizeName("Cemitério dos Eternos")).toBe("cemiteriodoseternos");
		expect(normalizeName("CEMITERIO dos eternos")).toBe("cemiteriodoseternos");
		expect(normalizeName("Traitor's Passage")).toBe("traitorspassage");
	});
});

describe("resolveAreaId", () => {
	it("acha a zona pelo ID", () => {
		expect(resolveAreaId(idx, {}, "G1_1")).toEqual([{ actId: "ato1", zoneIndex: 0 }]);
	});

	it("leva a sub-área para a zona-mãe", () => {
		expect(resolveAreaId(idx, {}, "G1_8")).toEqual([{ actId: "ato1", zoneIndex: 2 }]);
	});

	it("devolve as duas visitas de uma cidade", () => {
		expect(resolveAreaId(idx, {}, "G1_town")).toEqual([h1, h3]);
	});

	it("não acha área desconhecida", () => {
		expect(resolveAreaId(idx, {}, "HideoutFelled")).toEqual([]);
	});

	it("usa o mapa aprendido", () => {
		expect(resolveAreaId(idx, { G9_99: "cemiterio" }, "G9_99")).toEqual([{ actId: "ato1", zoneIndex: 2 }]);
	});

	it("ignora aprendizado que aponta para zona que não existe mais", () => {
		expect(resolveAreaId(idx, { G9_99: "zona-apagada" }, "G9_99")).toEqual([]);
	});

	it("prefere os dados ao mapa aprendido", () => {
		expect(resolveAreaId(idx, { G1_1: "cemiterio" }, "G1_1")).toEqual([{ actId: "ato1", zoneIndex: 0 }]);
	});
});

describe("resolveName", () => {
	it("acha pelo nome em português e em inglês", () => {
		expect(resolveName(idx, "Margem do Rio")).toEqual([{ actId: "ato1", zoneIndex: 0 }]);
		expect(resolveName(idx, "Margem do Rio")).toEqual(resolveName(idx, "Riverbank"));
	});

	it("acha sem acento", () => {
		expect(resolveName(idx, "Cemiterio dos Eternos")).toEqual([{ actId: "ato1", zoneIndex: 2 }]);
	});

	it("não acha nome desconhecido", () => {
		expect(resolveName(idx, "Nome Que Não Existe")).toEqual([]);
	});
});

describe("pickHit", () => {
	it("escolhe a visita à frente do jogador", () => {
		expect(pickHit([h1, h3], { actId: "ato1", zoneIndex: 2 }, () => false)).toEqual(h3);
	});

	it("pula a visita já concluída", () => {
		expect(pickHit([h1, h3], { actId: "ato1", zoneIndex: 0 }, (h) => h.zoneIndex === 1)).toEqual(h3);
	});

	it("prefere candidatos do ato atual", () => {
		const outroAto: ZoneHit = { actId: "ato2", zoneIndex: 0 };
		expect(pickHit([outroAto, h1], { actId: "ato1", zoneIndex: 0 }, () => false)).toEqual(h1);
	});

	it("aceita candidato de outro ato quando é o único", () => {
		const outroAto: ZoneHit = { actId: "ato2", zoneIndex: 0 };
		expect(pickHit([outroAto], { actId: "ato1", zoneIndex: 3 }, () => false)).toEqual(outroAto);
	});

	it("volta para a primeira quando todas estão concluídas", () => {
		expect(pickHit([h1, h3], { actId: "ato1", zoneIndex: 0 }, () => true)).toEqual(h1);
	});

	it("prefere a visita do próximo ato a voltar no ato atual", () => {
		const proximoAto: ZoneHit = { actId: "ato2", zoneIndex: 0 };
		expect(pickHit([h1, proximoAto], { actId: "ato1", zoneIndex: 3 }, () => true)).toEqual(proximoAto);
		expect(pickHit([h1, proximoAto], { actId: "ato1", zoneIndex: 3 }, () => false)).toEqual(proximoAto);
	});

	it("volta para uma visita anterior ainda não concluída", () => {
		expect(pickHit([h1], { actId: "ato2", zoneIndex: 0 }, () => false)).toEqual(h1);
	});

	it("fica parado quando todas as visitas ficaram para trás e foram concluídas", () => {
		expect(pickHit([h1, h3], { actId: "ato2", zoneIndex: 0 }, () => true)).toBeNull();
	});

	it("devolve null sem candidatos", () => {
		expect(pickHit([], { actId: "ato1", zoneIndex: 0 }, () => false)).toBeNull();
	});
});
