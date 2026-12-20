import { describe, expect, it } from "vitest";
import { validateGuide } from "../../lib/validateGuide";
import { campaign } from "./index";

describe("dados da campanha", () => {
	it.each(campaign)("$id passa no validador", (act) => {
		expect(validateGuide([act])).toEqual([]);
	});

	it("o guia inteiro passa no validador", () => {
		expect(validateGuide(campaign)).toEqual([]);
	});

	it("começa na primeira área do Ato 1", () => {
		expect(campaign[0].zones[0].areaIds).toContain("G1_1");
	});

	it("lista as zonas sem ID interno (o app aprende no primeiro clique)", () => {
		const semId = campaign.flatMap((a) => a.zones).filter((z) => z.areaIds.length === 0).map((z) => z.id);
		console.log("zonas sem ID:", semId.length ? semId.join(", ") : "nenhuma");
		expect(Array.isArray(semId)).toBe(true);
	});

	it("tem os atos prontos, em ordem", () => {
		expect(campaign.map((a) => a.id)).toEqual(["ato1", "ato2", "ato3", "ato4", "ato5", "ato6"]);
	});
});
