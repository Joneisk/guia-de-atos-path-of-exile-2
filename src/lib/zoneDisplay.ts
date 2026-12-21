import type { Task, Zone } from "../types/campaign";

// Nomes vistos no log do cliente do jogador (ID da área → nome na língua do
// jogo). O app aprende sozinho; com o jogo em português o guia passa a
// mostrar o nome em português.
let learnedDisplay: Record<string, string> = {};
export function setLearnedDisplayNames(map: Record<string, string>) {
	learnedDisplay = map;
}

// Nome mostrado: o oficial em português de uma fonte; senão o que o jogo do
// jogador mostrou no log; senão o nome em inglês.
export function zoneDisplayName(zone: Zone): string {
	if (zone.namePt) return zone.namePt;
	for (const id of zone.areaIds) if (learnedDisplay[id]) return learnedDisplay[id];
	return zone.name;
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
