import { describe, expect, it } from "vitest";
import { parseLogLine } from "./logLine";

describe("parseLogLine", () => {
	it("lê o ID interno da área", () => {
		expect(
			parseLogLine('2026/12/20 10:00:00 1 abc [DEBUG Client 99] Generating level 1 area "G1_1" with seed 7')
		).toEqual({ type: "area", id: "G1_1" });
	});

	it("lê o nome da cena", () => {
		expect(parseLogLine("2026/12/20 10:00:01 2 abc [INFO Client 99] [SCENE] Set Source [Riverbank]")).toEqual({
			type: "name",
			name: "Riverbank",
		});
	});

	it("reconhece cena vazia", () => {
		expect(parseLogLine("... [SCENE] Set Source [(null)]")).toEqual({ type: "scene-cleared", kind: "(null)" });
		expect(parseLogLine("... [SCENE] Set Source [(unknown)]")).toEqual({ type: "scene-cleared", kind: "(unknown)" });
	});

	it("lê a frase em inglês", () => {
		expect(parseLogLine("2026/12/20 10:00:02 3 abc [INFO Client 99] : You have entered Clearfell Encampment.")).toEqual({
			type: "name",
			name: "Clearfell Encampment",
		});
	});

	it("lê a frase em português", () => {
		expect(parseLogLine("2026/12/20 10:00:02 3 abc [INFO Client 99] : Você entrou em Margem do Rio.")).toEqual({
			type: "name",
			name: "Margem do Rio",
		});
	});

	it("ignora outras linhas", () => {
		expect(parseLogLine("2026/12/20 10:00:03 4 abc [INFO Client 99] Connecting to instance server")).toBeNull();
		expect(parseLogLine("")).toBeNull();
	});
});
