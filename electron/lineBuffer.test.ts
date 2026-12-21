import { describe, expect, it } from "vitest";
import { LineBuffer } from "./lineBuffer";

describe("LineBuffer", () => {
	it("devolve só linhas inteiras e guarda a sobra", () => {
		const b = new LineBuffer();
		expect(b.push(Buffer.from('linha 1\r\nGenerating level 2 area "G1'))).toEqual(["linha 1"]);
		expect(b.push(Buffer.from('_2" with seed 5\r\n'))).toEqual(['Generating level 2 area "G1_2" with seed 5']);
	});

	it("não quebra um acento dividido entre duas leituras", () => {
		const b = new LineBuffer();
		const bytes = Buffer.from("Você entrou\n");
		const cut = bytes.indexOf(0xc3) + 1; // no meio do "ê"
		expect(b.push(bytes.subarray(0, cut))).toEqual([]);
		expect(b.push(bytes.subarray(cut))).toEqual(["Você entrou"]);
	});

	it("reset descarta a sobra", () => {
		const b = new LineBuffer();
		b.push(Buffer.from("meia"));
		b.reset();
		expect(b.push(Buffer.from(" linha\n"))).toEqual([" linha"]);
	});
});
