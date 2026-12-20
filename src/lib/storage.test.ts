import { describe, expect, it } from "vitest";
import { STORAGE_PREFIX, fromBase64Utf8, progressKey, toBase64Utf8, zoneByActKey } from "./storage";

describe("chaves do localStorage", () => {
	it("todas começam com guia-poe2-", () => {
		expect(STORAGE_PREFIX).toBe("guia-poe2-");
		expect(progressKey("Mônica")).toBe("guia-poe2-progresso:Mônica");
		expect(zoneByActKey("Mônica")).toBe("guia-poe2-zona-por-ato:Mônica");
	});
});

describe("base64 do exportar/importar", () => {
	it("volta igual com acentos e emoji", () => {
		const text = '{"nome":"Ação Çé 🗡"}';
		expect(fromBase64Utf8(toBase64Utf8(text))).toBe(text);
	});
	it("gera só caracteres de base64", () => {
		expect(toBase64Utf8("Mônica")).toMatch(/^[A-Za-z0-9+/=]+$/);
	});
});
