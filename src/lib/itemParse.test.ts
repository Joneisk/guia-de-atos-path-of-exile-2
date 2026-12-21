import { describe, expect, it } from "vitest";
import { itemVerdict, looksLikeItem, parseItem } from "./itemParse";

const EN = `Item Class: Boots
Rarity: Rare
Doom Stride
Leather Shoes
--------
Evasion Rating: 42
--------
Requires: Level 10, 18 Dex
--------
Item Level: 14
--------
+38 to maximum Life
+21% to Fire Resistance
20% increased Movement Speed
+8 to Dexterity`;

const PT = `Classe do Item: Botas
Raridade: Raro
Passo da Ruína
Sapatos de Couro
--------
Evasão: 42
--------
Nível do Item: 14
--------
+38 de vida máxima
+21% à resistência a dano de frio
Velocidade de movimento aumentada em 15%
--------
Corrompido`;

describe("itemParse", () => {
	it("reconhece texto de item em inglês e português", () => {
		expect(looksLikeItem(EN)).toBe(true);
		expect(looksLikeItem(PT)).toBe(true);
		expect(looksLikeItem("olá, mundo")).toBe(false);
	});

	it("lê classe, raridade, nome e mods em inglês", () => {
		const item = parseItem(EN)!;
		expect(item.classe).toBe("Boots");
		expect(item.raridade).toBe("Rare");
		expect(item.nome).toBe("Doom Stride — Leather Shoes");
		expect(item.mods.map((m) => m.info?.peso)).toEqual(["alta", "alta", "alta", "baixa"]);
		expect(itemVerdict(item)).toBe("Muito bom para a campanha");
	});

	it("lê mods em português e marca corrompido", () => {
		const item = parseItem(PT)!;
		expect(item.mods).toHaveLength(3);
		expect(item.mods.every((m) => m.info?.peso === "alta")).toBe(true);
		expect(item.corrompido).toBe(true);
	});

	it("mod desconhecido aparece sem explicação", () => {
		const item = parseItem("Item Class: Rings\nRarity: Magic\nAnel\n--------\n+5 to Something Weird")!;
		expect(item.mods).toEqual([{ linha: "+5 to Something Weird", info: null }]);
		expect(itemVerdict(item)).toMatch(/Pouco útil/);
	});
});
