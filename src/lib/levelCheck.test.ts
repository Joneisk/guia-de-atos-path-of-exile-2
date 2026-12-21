import { describe, expect, it } from "vitest";
import { levelStatus, safeRange } from "./levelCheck";

describe("levelCheck", () => {
	it("faixa cresce com o nível", () => {
		expect(safeRange(1)).toBe(3);
		expect(safeRange(16)).toBe(4);
		expect(safeRange(48)).toBe(6);
	});

	it("dentro da faixa não avisa", () => {
		expect(levelStatus(10, 13).kind).toBe("ok");
		expect(levelStatus(10, 7).kind).toBe("ok");
	});

	it("área forte demais = personagem atrasado", () => {
		expect(levelStatus(10, 14)).toEqual({ kind: "baixo", diff: 4 });
	});

	it("área fraca demais = personagem adiantado", () => {
		expect(levelStatus(20, 15)).toEqual({ kind: "alto", diff: -5 });
	});
});
