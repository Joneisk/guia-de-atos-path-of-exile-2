import type { Task, Zone } from "../types/campaign";

// Nome mostrado: o oficial em português, quando alguma fonte tem; senão o do jogo.
export function zoneDisplayName(zone: Zone): string {
	return zone.namePt ?? zone.name;
}

// Caminho principal da área. Opcionais só ficam marcados quando o jogador
// marca um por um — assim o contador de bônus permanentes não mente.
export function mainTasks(zone: Zone): Task[] {
	const main = zone.tasks.filter((t) => t.kind === "principal");
	return main.length > 0 ? main : zone.tasks;
}

// Área concluída = tem tarefas e todas as principais foram marcadas.
export function isZoneComplete(zone: Zone, completed: Record<string, boolean>): boolean {
	const tasks = mainTasks(zone);
	return tasks.length > 0 && tasks.every((t) => completed[t.id]);
}
