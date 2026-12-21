import type { Task, Zone } from "../types/campaign";

// Opcionais "vale" que ficaram sem marcar numa área que o jogador deixou para
// trás: normalmente um bônus permanente esquecido.
export function missedBonuses(zone: Zone, completed: Record<string, boolean>): Task[] {
	return zone.tasks.filter((t) => t.kind === "opcional" && t.verdict === "vale" && !completed[t.id]);
}

// Texto curto, sem marcações: "Beira of the Rotten Pack → +10% res. a frio".
export function shortTaskLabel(task: Task): string {
	const names = [...task.text.matchAll(/\{(?:npc|boss|loc|item):([^}]+)\}/g)].map((m) => m[1]);
	const who = names[0] ?? task.text.replace(/\{\w+:([^}]+)\}/g, "$1");
	const perm = task.rewards?.find((r) => r.kind === "perm") ?? task.rewards?.[0];
	return perm ? `${who} → ${perm.text}` : who;
}
