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

const actNumber = (id: ActId) => Number(id.slice(3));

function isAhead(c: ZoneHit, current: ZoneHit): boolean {
	const diff = actNumber(c.actId) - actNumber(current.actId);
	return diff > 0 || (diff === 0 && c.zoneIndex >= current.zoneIndex);
}

// Entre várias zonas possíveis (cidade visitada mais de uma vez), escolhe a que
// está à frente do jogador — de preferência no ato atual — e ainda não foi
// concluída. Se todas ficaram para trás, só volta para uma não concluída;
// senão devolve null e o overlay fica onde está.
export function pickHit(
	candidates: ZoneHit[],
	current: ZoneHit,
	isZoneDone: (h: ZoneHit) => boolean
): ZoneHit | null {
	const ahead = candidates.filter((c) => isAhead(c, current));
	if (ahead.length > 0) {
		const sameAct = ahead.filter((c) => c.actId === current.actId);
		const search = sameAct.length > 0 ? sameAct : ahead;
		return search.find((c) => !isZoneDone(c)) ?? search[0];
	}
	return candidates.find((c) => !isZoneDone(c)) ?? null;
}
