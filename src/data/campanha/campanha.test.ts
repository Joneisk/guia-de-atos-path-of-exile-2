import { describe, expect, it } from "vitest";
import { validateGuide } from "../../lib/validateGuide";
import { campaign } from "./index";
import { chefes } from "../chefes";
import { dicasPrimeiraVez } from "../referencia";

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

	// O caminho principal é marcado sozinho ao sair da área; um bônus que o
	// jogo deixa pular ficaria contado sem o jogador ter pegado.
	it("bônus permanente só fica no caminho principal quando o jogo obriga", () => {
		const principaisComPerm = campaign
			.flatMap((a) => a.zones)
			.flatMap((z) => z.tasks)
			.filter((t) => t.kind === "principal" && t.rewards?.some((r) => r.kind === "perm"))
			.map((t) => t.id);
		expect(principaisComPerm).toEqual(["a6-oriana-boss", "a6-refuge-doryani"]);
	});

	it("bônus permanentes opcionais vêm como 'vale'", () => {
		const opcionaisComPerm = campaign
			.flatMap((a) => a.zones)
			.flatMap((z) => z.tasks)
			.filter((t) => t.kind === "opcional" && t.rewards?.some((r) => r.kind === "perm"));
		expect(opcionaisComPerm.length).toBeGreaterThan(0);
		expect(opcionaisComPerm.filter((t) => t.verdict !== "vale").map((t) => t.id)).toEqual([]);
	});

	it("toda área tem pelo menos uma tarefa no caminho principal", () => {
		const semPrincipal = campaign
			.flatMap((a) => a.zones)
			.filter((z) => !z.tasks.some((t) => t.kind === "principal"))
			.map((z) => z.id);
		expect(semPrincipal).toEqual([]);
	});

	it("tem os atos prontos, em ordem", () => {
		expect(campaign.map((a) => a.id)).toEqual(["ato1", "ato2", "ato3", "ato4", "ato5", "ato6"]);
	});
});


describe("conteúdo de consulta aponta para dados que existem", () => {
	const taskIds = new Set(campaign.flatMap((a) => a.zones.flatMap((z) => z.tasks.map((t) => t.id))));
	const zoneIds = new Set(campaign.flatMap((a) => a.zones.map((z) => z.id)));

	it("cada ficha de chefe é de uma tarefa de chefe", () => {
		for (const id of Object.keys(chefes)) expect(taskIds.has(id), id).toBe(true);
	});

	it("cada dica de primeira vez é de uma zona", () => {
		for (const id of Object.keys(dicasPrimeiraVez)) expect(zoneIds.has(id), id).toBe(true);
	});
});
