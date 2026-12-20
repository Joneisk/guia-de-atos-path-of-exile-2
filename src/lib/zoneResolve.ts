import type { Act, ActId } from "../types/campaign";

export type ZoneHit = { actId: ActId; zoneIndex: number };

export type ZoneIndex = {
	byAreaId: Map<string, ZoneHit[]>;
	byName: Map<string, ZoneHit[]>; // chaves de name E namePt, normalizadas
	byZoneId: Map<string, ZoneHit>;
};

export function normalizeName(s: string): string {
	return s
		.normalize("NFD")
		.replace(/[\u0300-\u036f]/g, "")
		.toLowerCase()
		.replace(/[^a-z0-9]/g, "");
}

function push(map: Map<string, ZoneHit[]>, key: string, hit: ZoneHit) {
	if (!key) return;
	const list = map.get(key);
	if (!list) map.set(key, [hit]);
	else if (!list.some((h) => h.actId === hit.actId && h.zoneIndex === hit.zoneIndex)) list.push(hit);
}

export function buildZoneIndex(acts: Act[]): ZoneIndex {
	const index: ZoneIndex = { byAreaId: new Map(), byName: new Map(), byZoneId: new Map() };
	for (const act of acts) {
		act.zones.forEach((zone, zoneIndex) => {
			const hit: ZoneHit = { actId: act.id, zoneIndex };
			index.byZoneId.set(zone.id, hit);
			for (const areaId of zone.areaIds) push(index.byAreaId, areaId, hit);
			push(index.byName, normalizeName(zone.name), hit);
			if (zone.namePt) push(index.byName, normalizeName(zone.namePt), hit);
		});
	}
	return index;
}

export function resolveAreaId(index: ZoneIndex, learned: Record<string, string>, rawId: string): ZoneHit[] {
	const fromData = index.byAreaId.get(rawId);
	if (fromData) return fromData;
	const zoneId = learned[rawId];
	const hit = zoneId !== undefined ? index.byZoneId.get(zoneId) : undefined;
	return hit ? [hit] : [];
}

export function resolveName(index: ZoneIndex, name: string): ZoneHit[] {
	return index.byName.get(normalizeName(name)) ?? [];
}

// Entre várias zonas possíveis (cidade visitada duas vezes), escolhe a do ato
// atual que está à frente do jogador e ainda não foi concluída.
export function pickHit(
	candidates: ZoneHit[],
	current: ZoneHit,
	isZoneDone: (h: ZoneHit) => boolean
): ZoneHit | null {
	if (candidates.length === 0) return null;
	const sameAct = candidates.filter((c) => c.actId === current.actId);
	const pool = sameAct.length > 0 ? sameAct : candidates;
	const ahead = pool.filter((c) => c.actId !== current.actId || c.zoneIndex >= current.zoneIndex);
	const search = ahead.length > 0 ? ahead : pool;
	return search.find((c) => !isZoneDone(c)) ?? search[0];
}
