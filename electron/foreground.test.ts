import { describe, expect, it } from "vitest";
import { selfNamesFor, shouldShowFor } from "./foreground";

describe("selfNamesFor", () => {
	it("usa o nome do próprio .exe, sem extensão e em minúsculas", () => {
		expect(selfNamesFor("C:\\Users\\x\\AppData\\Local\\Temp\\abc\\Guia Campanha PoE2.exe")).toContain("guia campanha poe2");
	});
	it("continua aceitando o electron (modo de desenvolvimento)", () => {
		expect(selfNamesFor("/opt/app/electron")).toContain("electron");
	});
});

describe("shouldShowFor", () => {
	const self = selfNamesFor("C:\\Temp\\Guia Campanha PoE2.exe");
	it("mostra com o jogo em foco", () => {
		expect(shouldShowFor("PathOfExileSteam", self)).toBe(true);
		expect(shouldShowFor("PathOfExile_x64", self)).toBe(true);
	});
	it("mostra com o próprio overlay em foco (nome novo do .exe)", () => {
		expect(shouldShowFor("Guia Campanha PoE2", self)).toBe(true);
	});
	it("esconde com outro programa em foco", () => {
		expect(shouldShowFor("chrome", self)).toBe(false);
		expect(shouldShowFor("explorer", self)).toBe(false);
	});
});
