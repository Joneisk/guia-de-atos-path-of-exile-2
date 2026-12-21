import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { ITEM_SHORTCUT, createItemReader } from "./itemReader";

function setup(registerOk = true) {
	const keys = new Map<string, () => void>();
	const readText = vi.fn(() => "Item Class: Boots");
	const send = vi.fn();
	const reader = createItemReader({
		register: (k, cb) => {
			if (registerOk) keys.set(k, cb);
			return registerOk;
		},
		unregister: (k) => void keys.delete(k),
		readText,
		send,
	});
	return { keys, readText, send, reader };
}

describe("itemReader (política da GGG: uma leitura por tecla)", () => {
	beforeEach(() => void vi.useFakeTimers());
	afterEach(() => void vi.useRealTimers());

	it("ligado, não lê nada enquanto o jogador não aperta o atalho", () => {
		const { reader, readText } = setup();
		reader.setEnabled(true);
		vi.advanceTimersByTime(10 * 60_000);
		expect(readText).not.toHaveBeenCalled();
	});

	it("lê exatamente uma vez por aperto", () => {
		const { reader, readText, send, keys } = setup();
		reader.setEnabled(true);
		keys.get(ITEM_SHORTCUT)!();
		vi.advanceTimersByTime(60_000);
		expect(readText).toHaveBeenCalledTimes(1);
		expect(send).toHaveBeenCalledWith("Item Class: Boots");
		keys.get(ITEM_SHORTCUT)!();
		expect(readText).toHaveBeenCalledTimes(2);
	});

	it("desligado, solta o atalho", () => {
		const { reader, keys } = setup();
		reader.setEnabled(true);
		reader.setEnabled(false);
		expect(keys.size).toBe(0);
	});

	it("avisa quando outro programa já usa o atalho", () => {
		const { reader } = setup(false);
		expect(reader.setEnabled(true)).toBe(false);
	});
});
