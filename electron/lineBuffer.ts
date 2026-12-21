import { StringDecoder } from "node:string_decoder";

// Junta os pedaços lidos do Client.txt em linhas inteiras.
// O jogo escreve aos poucos: uma leitura pode pegar meia linha (ou meio
// caractere acentuado). A sobra fica guardada até o resto chegar, em vez de
// virar uma linha quebrada que nenhuma regra reconhece.
export class LineBuffer {
	private decoder = new StringDecoder("utf8");
	private rest = "";

	push(chunk: Buffer): string[] {
		const text = this.rest + this.decoder.write(chunk);
		const parts = text.split(/\r?\n/);
		this.rest = parts.pop() ?? "";
		return parts.filter((l) => l.length > 0);
	}

	reset() {
		this.decoder = new StringDecoder("utf8");
		this.rest = "";
	}
}
