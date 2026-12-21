import { describe, expect, it } from "vitest";
import { parseLogLine } from "./logLine";

describe("parseLogLine", () => {
	it("lê o ID interno da área", () => {
		expect(
			parseLogLine('2026/12/20 10:00:00 1 abc [DEBUG Client 99] Generating level 1 area "G1_1" with seed 7')
		).toEqual({ type: "area", id: "G1_1", level: 1 });
	});

	it("lê o nome da cena", () => {
		expect(parseLogLine("2026/12/20 10:00:01 2 abc [INFO Client 99] [SCENE] Set Source [Riverbank]")).toEqual({
			type: "name",
			name: "Riverbank",
		});
	});

	it("reconhece cena vazia", () => {
		expect(parseLogLine("2026/12/20 10:00:01 2 abc [INFO Client 99] [SCENE] Set Source [(null)]")).toEqual({
			type: "scene-cleared",
			kind: "(null)",
		});
		expect(parseLogLine("2026/12/20 10:00:01 2 abc [INFO Client 99] [SCENE] Set Source [(unknown)]")).toEqual({
			type: "scene-cleared",
			kind: "(unknown)",
		});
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

	// Mensagens de chat vão para o mesmo arquivo: quem escreve no chat não pode
	// mover o overlay de ninguém.
	it("ignora mensagem de chat que imita as linhas de área", () => {
		const chat = "2026/12/20 10:00:04 5 abc [INFO Client 99] ";
		expect(parseLogLine(`${chat}#Fulano: You have entered The Riverbank.`)).toBeNull();
		expect(parseLogLine(`${chat}@De Fulano: Você entrou em Margem do Rio.`)).toBeNull();
		expect(parseLogLine(`${chat}Fulano: [SCENE] Set Source [Clearfell]`)).toBeNull();
		expect(parseLogLine(`${chat}$Fulano: Generating level 1 area "G1_1" with seed 1`)).toBeNull();
		expect(parseLogLine(`${chat}#Fulano: x] Generating level 1 area "G1_1"`)).toBeNull();
	});

	it("ignora outras linhas", () => {
		expect(parseLogLine("2026/12/20 10:00:03 4 abc [INFO Client 99] Connecting to instance server")).toBeNull();
		expect(parseLogLine("")).toBeNull();
	});

	it("lê subida de nível em inglês e em português", () => {
		expect(parseLogLine("2026/12/20 10:05:00 9 abc [INFO Client 99] : Joneisk (Monk) is now level 12")).toEqual({
			type: "level-up",
			name: "Joneisk",
			className: "Monk",
			level: 12,
		});
		expect(parseLogLine("2026/12/20 10:05:00 9 abc [INFO Client 99] : Joneisk (Monge) chegou ao nível 3")).toEqual({
			type: "level-up",
			name: "Joneisk",
			className: "Monge",
			level: 3,
		});
	});

	it("lê morte do personagem", () => {
		expect(parseLogLine("2026/12/20 10:06:00 9 abc [INFO Client 99] : Joneisk has been slain.")).toEqual({
			type: "death",
			name: "Joneisk",
		});
	});

	it("chat de outro jogador não vira subida de nível nem morte", () => {
		expect(parseLogLine("2026/12/20 10:06:00 9 abc [INFO Client 99] #Fulano: Joneisk (Monk) is now level 99")).toBeNull();
		expect(parseLogLine("2026/12/20 10:06:00 9 abc [INFO Client 99] #Fulano: Joneisk has been slain.")).toBeNull();
	});
});
