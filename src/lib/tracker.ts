import type { Act } from "../types/campaign";
import type { ZoneHit } from "./zoneResolve";
import { isZoneComplete, mainTasks } from "./zoneDisplay";

// Segue o jogador pelas áreas que o log mostra e decide qual visita do guia
// é a certa quando a mesma área aparece mais de uma vez (cidade, Grelwood...).
// A posição usada é a última área detectada, não o cartão que está na tela:
// olhar outra área no overlay não confunde a detecção.

export type TrackerState = {
	trail: ZoneHit[]; // áreas detectadas, a última é onde o jogador está
	autoMarks: Record<string, string[]>; // id da zona → tarefas marcadas sozinhas ao sair dela
	leftBehind: ZoneHit | null; // área deixada ao voltar (cidade, waypoint); marcada se o jogador passar dela
};

export type Step = {
	state: TrackerState;
	target: ZoneHit | null; // null = ficou onde estava
	mark: string[];
	unmark: string[];
	left: ZoneHit[]; // áreas deixadas para trás de vez (o jogador seguiu adiante)
};

const TRAIL_MAX = 20;

const same = (a: ZoneHit, b: ZoneHit) => a.actId === b.actId && a.zoneIndex === b.zoneIndex;

export function initialTracker(at: ZoneHit): TrackerState {
	return { trail: [at], autoMarks: {}, leftBehind: null };
}

// O jogador disse onde está (clique numa visita da área atual ou área ensinada).
export function placeAt(state: TrackerState, at: ZoneHit): TrackerState {
	return { ...state, trail: [...state.trail.slice(0, -1), at], leftBehind: null };
}

// Tarefas mexidas à mão deixam de ser "marcadas sozinhas" e não são mais desfeitas.
export function forgetAutoMarks(state: TrackerState, taskIds: string[]): TrackerState {
	const drop = new Set(taskIds);
	const autoMarks: Record<string, string[]> = {};
	for (const [zoneId, ids] of Object.entries(state.autoMarks)) {
		const kept = ids.filter((id) => !drop.has(id));
		if (kept.length > 0) autoMarks[zoneId] = kept;
	}
	return { ...state, autoMarks };
}

function makeOrder(acts: Act[]) {
	return (h: ZoneHit) => acts.findIndex((a) => a.id === h.actId) * 1000 + h.zoneIndex;
}

// Qual visita mostrar, em ordem de preferência:
//  1. a própria área atual (sub-área, mesma entrada);
//  2. a próxima visita deste ato, se tudo entre aqui e ela já foi feito;
//  3. a primeira visita do próximo ato, se este ato acabou;
//  4. a área de onde o jogador acabou de vir (foi pegar um WP e voltou);
//  5. a visita mais recente deste ato antes daqui (voltou à cidade no meio da área);
//  6. a primeira visita adiante (atalho para uma área à frente);
//  senão fica parado (área de um ato já passado).
export function chooseVisit(
	acts: Act[],
	candidates: ZoneHit[],
	state: TrackerState,
	completed: Record<string, boolean>
): ZoneHit | null {
	const cur = state.trail[state.trail.length - 1];
	const prev = state.trail.length > 1 ? state.trail[state.trail.length - 2] : undefined;
	if (candidates.length === 0) return null;
	if (candidates.some((c) => same(c, cur))) return cur;

	const order = makeOrder(acts);
	const act = acts.find((a) => a.id === cur.actId);
	if (!act) return null;
	const done = (from: number, to: number) => act.zones.slice(from, to).every((z) => isZoneComplete(z, completed));

	const inAct = candidates.filter((c) => c.actId === cur.actId).sort((a, b) => a.zoneIndex - b.zoneIndex);
	const ahead = candidates.filter((c) => order(c) > order(cur)).sort((a, b) => order(a) - order(b));

	const next = inAct.find((c) => c.zoneIndex > cur.zoneIndex);
	if (next && done(cur.zoneIndex + 1, next.zoneIndex)) return next;
	if (!next && ahead.length > 0 && done(cur.zoneIndex + 1, act.zones.length)) return ahead[0];
	if (prev && candidates.some((c) => same(c, prev))) return prev;
	const behind = inAct.filter((c) => c.zoneIndex < cur.zoneIndex).pop();
	if (behind) return behind;
	return ahead[0] ?? null;
}

// O jogador entrou numa área conhecida. Diz para onde o overlay vai e o que
// marcar/desmarcar. Só marca indo para a frente; voltar a uma área que foi
// marcada sozinha desfaz a marcação (era só uma ida rápida a um waypoint).
export function enterArea(
	acts: Act[],
	state: TrackerState,
	candidates: ZoneHit[],
	completed: Record<string, boolean>,
	autocomplete: boolean
): Step {
	const target = chooseVisit(acts, candidates, state, completed);
	const cur = state.trail[state.trail.length - 1];
	if (!target || same(target, cur)) return { state, target, mark: [], unmark: [], left: [] };

	const order = makeOrder(acts);
	const zoneAt = (h: ZoneHit) => acts.find((a) => a.id === h.actId)?.zones[h.zoneIndex];
	const forward = order(target) > order(cur);
	const autoMarks = { ...state.autoMarks };
	const mark: string[] = [];
	const marked = new Set<string>();

	const markZone = (h: ZoneHit) => {
		const zone = zoneAt(h);
		if (!zone) return;
		const ids = mainTasks(zone)
			.map((t) => t.id)
			.filter((id) => !completed[id] && !marked.has(id));
		if (ids.length === 0) return;
		ids.forEach((id) => marked.add(id));
		mark.push(...ids);
		autoMarks[zone.id] = [...(autoMarks[zone.id] ?? []), ...ids];
	};

	let leftBehind = state.leftBehind;
	const left: ZoneHit[] = [];
	if (forward) {
		if (autocomplete) markZone(cur);
		left.push(cur);
		if (leftBehind && order(target) > order(leftBehind)) {
			if (autocomplete) markZone(leftBehind);
			if (!same(leftBehind, cur)) left.push(leftBehind);
			leftBehind = null;
		} else if (leftBehind && same(target, leftBehind)) {
			leftBehind = null;
		}
	} else {
		leftBehind = cur;
	}

	let unmark: string[] = [];
	const entering = zoneAt(target);
	if (entering && !entering.town && autoMarks[entering.id]) {
		unmark = autoMarks[entering.id];
		delete autoMarks[entering.id];
	}

	return {
		state: { trail: [...state.trail, target].slice(-TRAIL_MAX), autoMarks, leftBehind },
		target,
		mark: mark.filter((id) => !unmark.includes(id)),
		unmark,
		left,
	};
}
