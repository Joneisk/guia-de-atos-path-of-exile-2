import type { Act } from "../types/campaign";

// Quantos bônus permanentes do ato o jogador já pegou.
export function permSummary(act: Act, completed: Record<string, boolean>): { done: number; total: number } {
	let done = 0;
	let total = 0;
	for (const zone of act.zones) {
		for (const task of zone.tasks) {
			if (!task.rewards?.some((r) => r.kind === "perm")) continue;
			total += 1;
			if (completed[task.id]) done += 1;
		}
	}
	return { done, total };
}
