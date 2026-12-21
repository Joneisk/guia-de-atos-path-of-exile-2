import { describe, expect, it } from "vitest";
import { campaign } from "../data/campanha";
import { buildZoneIndex, resolveAreaId, type ZoneHit } from "./zoneResolve";
import { mainTasks } from "./zoneDisplay";
import { enterArea, forgetAutoMarks, initialTracker, placeAt, type TrackerState } from "./tracker";

// Repete caminhos reais da campanha (IDs do log) e confere qual cartão o
// overlay mostra e o que ele marca sozinho ao sair de cada área.

const index = buildZoneIndex(campaign);

function hitOf(zoneId: string): ZoneHit {
	const hit = index.byZoneId.get(zoneId);
	if (!hit) throw new Error(`zona não existe: ${zoneId}`);
	return hit;
}

function zoneIdOf(hit: ZoneHit): string {
	return campaign.find((a) => a.id === hit.actId)!.zones[hit.zoneIndex].id;
}

function mainIds(zoneId: string): string[] {
	const hit = hitOf(zoneId);
	return mainTasks(campaign.find((a) => a.id === hit.actId)!.zones[hit.zoneIndex]).map((t) => t.id);
}

// Tudo antes da zona de partida já feito, como num jogo de verdade.
function doneBefore(zoneId: string): Record<string, boolean> {
	const start = hitOf(zoneId);
	const done: Record<string, boolean> = {};
	for (const act of campaign) {
		const last = act.id === start.actId ? start.zoneIndex : act.zones.length;
		for (let i = 0; i < last; i++) for (const t of mainTasks(act.zones[i])) done[t.id] = true;
		if (act.id === start.actId) break;
	}
	return done;
}

type Replay = { shown: string[]; completed: Record<string, boolean>; state: TrackerState; history: Record<string, boolean>[] };

function replay(
	start: string,
	ids: string[],
	opts: { autocomplete?: boolean; completed?: Record<string, boolean>; state?: TrackerState } = {}
): Replay {
	let state = opts.state ?? initialTracker(hitOf(start));
	let completed = { ...(opts.completed ?? doneBefore(start)) };
	const shown: string[] = [];
	const history: Record<string, boolean>[] = [];
	for (const raw of ids) {
		const candidates = resolveAreaId(index, {}, raw);
		const step = enterArea(campaign, state, candidates, completed, opts.autocomplete ?? true);
		state = step.state;
		completed = { ...completed };
		for (const id of step.mark) completed[id] = true;
		for (const id of step.unmark) delete completed[id];
		shown.push(zoneIdOf(state.trail[state.trail.length - 1]));
		history.push(completed);
	}
	return { shown, completed, state, history };
}

const allDone = (c: Record<string, boolean>, ids: string[]) => ids.every((id) => c[id]);
const noneDone = (c: Record<string, boolean>, ids: string[]) => ids.every((id) => !c[id]);

describe("enterArea: caminhos do Ato 1", () => {
	it("buscar o WP de Grim Tangle e voltar fica na primeira visita de Grelwood", () => {
		const r = replay("a1-clearfell", ["G1_4", "G1_6", "G1_4", "G1_5"]);
		expect(r.shown).toEqual(["a1-grelwood", "a1-grim-tangle", "a1-grelwood", "a1-red-vale"]);
		expect(noneDone(r.history[2], mainIds("a1-grelwood"))).toBe(true);
		expect(allDone(r.completed, mainIds("a1-grelwood"))).toBe(true);
		expect(noneDone(r.completed, mainIds("a1-grim-tangle"))).toBe(true);
	});

	it("WPs de Freythorn e Farmlands: volta para Hunting Grounds sem marcar nada antes da hora", () => {
		const r = replay("a1-cidade-3", ["G1_11", "G1_12", "G1_11", "G1_13_1", "G1_11", "G1_12"]);
		expect(r.shown).toEqual(["a1-hunting", "a1-freythorn", "a1-hunting", "a1-farmlands", "a1-hunting", "a1-freythorn"]);
		expect(noneDone(r.history[2], mainIds("a1-hunting"))).toBe(true);
		expect(noneDone(r.history[4], mainIds("a1-hunting"))).toBe(true);
		expect(noneDone(r.completed, mainIds("a1-freythorn"))).toBe(true);
		expect(noneDone(r.completed, mainIds("a1-farmlands"))).toBe(true);
	});

	it("Cemitério → WP de Hunting Grounds → cidade volta para a 3ª visita, não para a última", () => {
		const r = replay("a1-cemiterio", ["G1_11", "G1_town", "G1_11"]);
		expect(r.shown).toEqual(["a1-hunting", "a1-cidade-3", "a1-hunting"]);
		expect(noneDone(r.history[1], mainIds("a1-hunting"))).toBe(true);
	});

	it("voltar à cidade no meio de Clearfell não marca Clearfell nem pula visitas", () => {
		const r = replay("a1-clearfell", ["G1_town", "G1_2"]);
		expect(r.shown).toEqual(["a1-cidade-1", "a1-clearfell"]);
		expect(noneDone(r.completed, mainIds("a1-clearfell"))).toBe(true);
	});

	it("depois do Red Vale a cidade é a 2ª visita e Grelwood é a volta", () => {
		const r = replay("a1-red-vale", ["G1_town", "G1_4"]);
		expect(r.shown).toEqual(["a1-cidade-2", "a1-grelwood-volta"]);
		expect(allDone(r.completed, mainIds("a1-red-vale"))).toBe(true);
	});

	it("Ramparts → cidade → Ramparts não marca Ramparts; seguir para a Manor marca", () => {
		const r = replay("a1-ramparts", ["G1_town", "G1_14", "G1_15"]);
		expect(r.shown).toEqual(["a1-cidade-3", "a1-ramparts", "a1-manor"]);
		expect(noneDone(r.history[1], mainIds("a1-ramparts"))).toBe(true);
		expect(allDone(r.completed, mainIds("a1-ramparts"))).toBe(true);
	});

	it("sub-área da mesma zona não muda nada", () => {
		const r = replay("a1-cemiterio", ["G1_8", "G1_9"]);
		expect(r.shown).toEqual(["a1-cemiterio", "a1-cemiterio"]);
		expect(noneDone(r.completed, mainIds("a1-cemiterio"))).toBe(true);
	});

	it("caminho único para o próximo ato segue mesmo com áreas abertas", () => {
		const r = replay("a1-village", ["G2_1"], { completed: {} });
		expect(r.shown).toEqual(["a2-vastiri"]);
	});
});

describe("enterArea: Atos 2 a 6", () => {
	it("Ato 2: WP do Trial e volta para a mesma visita da caravana", () => {
		const r = replay("a2-caravana-3", ["G2_13", "G2_town", "G2_5_1"]);
		expect(r.shown).toEqual(["a2-trial", "a2-caravana-3", "a2-mastodon"]);
		expect(noneDone(r.completed, mainIds("a2-trial"))).toBe(true);
	});

	it("Ato 2: voltar à cidade e seguir adiante marca a área deixada (Spires)", () => {
		const r = replay("a2-mourning", ["G2_9_2", "G2_town", "G2_13"]);
		expect(r.shown).toEqual(["a2-spires", "a2-caravana-6", "a2-trial"]);
		expect(noneDone(r.history[1], mainIds("a2-spires"))).toBe(true);
		expect(allDone(r.completed, mainIds("a2-spires"))).toBe(true);
	});

	it("Ato 3: passar pela Jungle Ruins já feita mostra a 1ª visita e marca a cidade ao seguir", () => {
		const r = replay("a3-venom-crypts", ["G3_town", "G3_3", "G3_2_1"]);
		expect(r.shown).toEqual(["a3-zigurate-2", "a3-jungle", "a3-barrens"]);
		expect(allDone(r.completed, mainIds("a3-zigurate-2"))).toBe(true);
	});

	it("Ato 4: voltar a Kingsmarch de uma ilha fica no Ato 4", () => {
		const r = replay("a4-prison", ["G4_town"]);
		expect(r.shown).toEqual(["a4-kingsmarch-2"]);
		expect(noneDone(r.completed, mainIds("a4-prison"))).toBe(true);
	});

	it("Ato 4: ilha → Kingsmarch → outra ilha marca a ilha anterior", () => {
		const r = replay("a4-shrike", ["G4_town", "G4_5_1"]);
		expect(r.shown).toEqual(["a4-kingsmarch-2", "a4-prison"]);
		expect(allDone(r.completed, mainIds("a4-shrike"))).toBe(true);
	});

	it("Ato 4: Kingsmarch depois de Tavakai vai para o Ato 5", () => {
		const r = replay("a4-heart", ["G4_town"]);
		expect(r.shown).toEqual(["a5-kingsmarch"]);
		expect(allDone(r.completed, mainIds("a4-heart"))).toBe(true);
	});

	it("Ato 6: os três sonhos saindo da Corrupted Expanse", () => {
		const r = replay("a6-expanse", ["G6_2", "G6_1", "G6_3", "G6_1", "G6_4", "G6_1", "G6_5"]);
		expect(r.shown).toEqual([
			"a6-asala",
			"a6-expanse",
			"a6-doryani",
			"a6-expanse",
			"a6-tavakai",
			"a6-expanse-volta",
			"a6-oriana",
		]);
		for (const z of ["a6-asala", "a6-doryani", "a6-tavakai", "a6-expanse-volta"]) {
			expect(allDone(r.completed, mainIds(z))).toBe(true);
		}
	});

	it("área de um ato já passado não puxa o overlay de volta (Sanctum no endgame, cidade antiga)", () => {
		const r = replay("a6-refuge", ["Sanctum_1", "G1_town"]);
		expect(r.shown).toEqual(["a6-refuge", "a6-refuge"]);
	});
});

describe("enterArea: opções e correções", () => {
	it("sem 'concluir ao sair' nada é marcado", () => {
		const r = replay("a1-clearfell", ["G1_4", "G1_5"], { autocomplete: false, completed: {} });
		expect(r.shown).toEqual(["a1-grelwood", "a1-red-vale"]);
		expect(r.completed).toEqual({});
	});

	it("tarefa marcada à mão não é desmarcada ao voltar", () => {
		const first = replay("a1-grelwood", ["G1_6"]);
		const kept = forgetAutoMarks(first.state, ["a1-grelwood-una"]);
		const r = replay("a1-grelwood", ["G1_4"], { state: kept, completed: first.completed });
		expect(r.completed["a1-grelwood-una"]).toBe(true);
		expect(r.completed["a1-grelwood-tangle"]).toBeUndefined();
	});

	it("ID desconhecido não move nada", () => {
		const r = replay("a1-clearfell", ["HideoutFelled"]);
		expect(r.shown).toEqual(["a1-clearfell"]);
	});

	it("o jogador corrige a visita: a detecção parte de onde ele disse", () => {
		const wrong = initialTracker(hitOf("a1-grelwood-volta"));
		const fixed = placeAt(wrong, hitOf("a1-grelwood"));
		const r = replay("a1-grelwood", ["G1_5"], { state: fixed, completed: doneBefore("a1-grelwood") });
		expect(r.shown).toEqual(["a1-red-vale"]);
		expect(allDone(r.completed, mainIds("a1-grelwood"))).toBe(true);
	});
});

describe("enterArea: áreas deixadas para trás", () => {
	it("seguir adiante devolve a área anterior; voltar à cidade não", () => {
		const start = hitOf("a1-clearfell");
		const state = initialTracker(start);
		const done = doneBefore("a1-clearfell");
		const town = resolveAreaId(index, {}, "G1_town");
		const back = enterArea(campaign, state, town, done, true);
		expect(back.left).toEqual([]);
		const grelwood = resolveAreaId(index, {}, "G1_4");
		const fwd = enterArea(campaign, back.state, grelwood, done, true);
		expect(fwd.left.map(zoneIdOf)).toContain("a1-clearfell");
	});
});
