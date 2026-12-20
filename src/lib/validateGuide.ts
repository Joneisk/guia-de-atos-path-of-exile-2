import type { Act } from "../types/campaign";

const MAX_TASK_TEXT = 70;
const MAX_ROUTE = 100;
const AREA_ID_RE = /^[A-Za-z0-9_]+$/;
const LEVEL_RE = /^\d+(-\d+)?$/;
const TOKEN_RE = /\{(npc|boss|loc|item):([^{}]+)\}/g;

// Texto como aparece na tela: tokens viram só o valor. Devolve null quando
// sobra alguma chave solta (marcação quebrada ou tipo desconhecido).
function visibleText(text: string): string | null {
	const plain = text.replace(TOKEN_RE, (_full, _kind, value: string) => value);
	return /[{}]/.test(plain) ? null : plain;
}

export function validateGuide(acts: Act[]): string[] {
	const errors: string[] = [];
	const zoneIds = new Set<string>();
	const taskIds = new Set<string>();
	const areaOwner = new Map<string, string>(); // areaId → nome da zona

	for (const act of acts) {
		let hasMainBoss = false;

		for (const zone of act.zones) {
			if (zoneIds.has(zone.id)) errors.push(`zona duplicada: ${zone.id}`);
			zoneIds.add(zone.id);

			if (zone.level !== undefined && !LEVEL_RE.test(zone.level)) {
				errors.push(`nível inválido: ${zone.id}`);
			}
			if (zone.route !== undefined && zone.route.length > MAX_ROUTE) {
				errors.push(`rota longa: ${zone.id}`);
			}

			for (const areaId of zone.areaIds) {
				if (!AREA_ID_RE.test(areaId)) {
					errors.push(`areaId inválido: ${areaId}`);
					continue;
				}
				const owner = areaOwner.get(areaId);
				if (owner === undefined) areaOwner.set(areaId, zone.name);
				else if (owner !== zone.name) errors.push(`areaId em zonas com nomes diferentes: ${areaId}`);
			}

			for (const task of zone.tasks) {
				if (taskIds.has(task.id)) errors.push(`tarefa duplicada: ${task.id}`);
				taskIds.add(task.id);

				const plain = visibleText(task.text);
				if (plain === null) errors.push(`marcação inválida: ${task.id}`);
				else if (plain.length > MAX_TASK_TEXT) errors.push(`texto longo: ${task.id}`);

				if (task.kind === "opcional") {
					if (!task.verdict) errors.push(`opcional sem veredito: ${task.id}`);
					if (!task.rewards || task.rewards.length === 0) errors.push(`opcional sem recompensa: ${task.id}`);
				} else if (task.boss) {
					hasMainBoss = true;
				}
			}
		}

		if (!hasMainBoss) errors.push(`ato sem boss principal: ${act.id}`);
	}

	return errors;
}
