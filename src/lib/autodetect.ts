import { resolveAreaId, resolveName, type ZoneHit, type ZoneIndex } from "./zoneResolve";

// Depois de trocar de área pelo ID, o nome da mesma entrada chega logo em
// seguida no log; ele é ignorado por este tempo para não brigar com o ID.
export const NAME_IGNORE_MS = 5_000;

export type Detection =
	| { action: "enter"; candidates: ZoneHit[] } // área do guia (uma ou mais visitas)
	| { action: "learn"; raw: string } // ID desconhecido da campanha: oferece aprender
	| { action: "unknown"; raw: string } // esconderijo, mapa do endgame: só registra
	| { action: "ignore" };

// IDs da campanha começam com G + número do ato (G1_1, G3_town). Esconderijos
// e mapas do endgame nunca viram área do guia.
function isLearnable(raw: string): boolean {
	return /^G\d+_/.test(raw) && !/hideout/i.test(raw);
}

export function detectAreaId(index: ZoneIndex, learned: Record<string, string>, rawId: string): Detection {
	const candidates = resolveAreaId(index, learned, rawId);
	if (candidates.length > 0) return { action: "enter", candidates };
	return isLearnable(rawId) ? { action: "learn", raw: rawId } : { action: "unknown", raw: rawId };
}

export function detectName(index: ZoneIndex, name: string, now: number, lastIdSwitchAt: number): Detection {
	if (now - lastIdSwitchAt < NAME_IGNORE_MS) return { action: "ignore" };
	const candidates = resolveName(index, name);
	return candidates.length > 0 ? { action: "enter", candidates } : { action: "ignore" };
}
