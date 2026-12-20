import { pickHit, resolveAreaId, resolveName, type ZoneHit, type ZoneIndex } from "./zoneResolve";

// Depois de trocar de área pelo ID, o nome da mesma entrada chega logo em
// seguida no log; ele é ignorado por este tempo para não brigar com o ID.
export const NAME_IGNORE_MS = 5_000;

export type Decision =
	| { action: "switch"; hit: ZoneHit }
	| { action: "stay" } // área conhecida, mas só visitas já feitas para trás
	| { action: "learn"; raw: string } // ID desconhecido: fica onde está e oferece aprender
	| { action: "ignore" };

export function decideAreaId(
	index: ZoneIndex,
	learned: Record<string, string>,
	rawId: string,
	current: ZoneHit,
	isZoneDone: (h: ZoneHit) => boolean
): Decision {
	const candidates = resolveAreaId(index, learned, rawId);
	if (candidates.length === 0) return { action: "learn", raw: rawId };
	const hit = pickHit(candidates, current, isZoneDone);
	return hit ? { action: "switch", hit } : { action: "stay" };
}

export function decideName(
	index: ZoneIndex,
	name: string,
	current: ZoneHit,
	isZoneDone: (h: ZoneHit) => boolean,
	now: number,
	lastIdSwitchAt: number
): Decision {
	if (now - lastIdSwitchAt < NAME_IGNORE_MS) return { action: "ignore" };
	const candidates = resolveName(index, name);
	if (candidates.length === 0) return { action: "ignore" };
	const hit = pickHit(candidates, current, isZoneDone);
	return hit ? { action: "switch", hit } : { action: "stay" };
}
