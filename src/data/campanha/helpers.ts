import type { Reward, Task, Verdict } from "../../types/campaign";

type Extra = Partial<Pick<Task, "boss" | "rewards" | "note" | "unconfirmed">>;

export const principal = (id: string, text: string, extra: Extra = {}): Task => ({
	id,
	text,
	kind: "principal",
	...extra,
});

export const boss = (id: string, text: string, extra: Extra = {}): Task => principal(id, text, { boss: true, ...extra });

export const opcional = (
	id: string,
	text: string,
	verdict: Verdict,
	rewards: Reward[],
	extra: Omit<Extra, "rewards"> = {}
): Task => ({ id, text, kind: "opcional", verdict, rewards, ...extra });

export const perm = (text: string): Reward => ({ text, kind: "perm" });
export const gema = (text: string): Reward => ({ text, kind: "gema" });
export const item = (text: string): Reward => ({ text, kind: "item" });
export const outro = (text: string): Reward => ({ text, kind: "outro" });
