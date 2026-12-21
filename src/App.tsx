import { useEffect, useMemo, useRef, useState } from "react";
import "./App.css";
import type { ActId } from "./types/campaign";
import { campaign } from "./data/campanha";
import { buildZoneIndex, type ZoneHit } from "./lib/zoneResolve";
import { detectAreaId, detectName, learnNameFor } from "./lib/autodetect";
import { levelStatus } from "./lib/levelCheck";
import { missedBonuses, shortTaskLabel } from "./lib/missedBonuses";
import { enterArea, forgetAutoMarks, initialTracker, placeAt } from "./lib/tracker";
import { permSummary } from "./lib/permSummary";
import { isZoneComplete, mainTasks, zoneDisplayName } from "./lib/zoneDisplay";
import { KEYS, STORAGE_PREFIX, deathsKey, loadJson, notesKey, progressKey, zoneByActKey } from "./lib/storage";
import { setLearnedDisplayNames } from "./lib/zoneDisplay";
import { normalizeName } from "./lib/zoneResolve";
import { parseItem, type ParsedItem } from "./lib/itemParse";
import { chefes } from "./data/chefes";
import ReferencePanel from "./components/ReferencePanel";
import ItemPanel from "./components/ItemPanel";
import OverlayHeader from "./components/OverlayHeader";
import SettingsPanel, { type CharacterRecord, type DetectedArea } from "./components/SettingsPanel";
import ActTabs from "./components/ActTabs";
import ProgressStrip from "./components/ProgressStrip";
import ZoneCard from "./components/ZoneCard";
import ZoneNav from "./components/ZoneNav";
import NoticeBar from "./components/NoticeBar";

const DEFAULT_CHARACTER_NAME = "Principal";
// Depois de um ID desconhecido, o próximo clique numa área (em até 60 s) ensina o ID.
const LEARN_WINDOW_MS = 60_000;
// Quanto tempo um aviso (bônus esquecido, resumo do ato) fica na tela.
const NOTICE_MS = 12_000;

type LogPlayer = { name: string; level: number };

const zoneIndex = buildZoneIndex(campaign);
// Item explicado some sozinho depois deste tempo.
const ITEM_MS = 60_000;

// Nomes aprendidos do log valem desde a primeira tela.
setLearnedDisplayNames(loadJson<Record<string, string>>(KEYS.displayNames, {}));

// Penalidade de resistência elemental de cada ato: −10% por ato concluído.
function resPenalty(actIndex: number): number {
	return actIndex * 10;
}

type Notes = { build: string; text: string };
const EMPTY_NOTES: Notes = { build: "", text: "" };

function loadProgress(character: string): Record<string, boolean> {
	return loadJson<Record<string, boolean>>(progressKey(character), {});
}

function loadZoneByAct(character: string): Record<string, number> {
	return loadJson<Record<string, number>>(zoneByActKey(character), {});
}

function loadOnOff(key: string, fallback: "on" | "off"): "on" | "off" {
	const saved = localStorage.getItem(key);
	return saved === "on" || saved === "off" ? saved : fallback;
}

function zoneAt(hit: ZoneHit) {
	return campaign.find((a) => a.id === hit.actId)?.zones[hit.zoneIndex];
}

// Primeira área com o caminho principal ainda não feito (início para personagem novo).
function findFirstUncompleted(progress: Record<string, boolean>): ZoneHit | null {
	for (const act of campaign) {
		for (let i = 0; i < act.zones.length; i++) {
			if (!isZoneComplete(act.zones[i], progress)) return { actId: act.id, zoneIndex: i };
		}
	}
	return null;
}

// Onde abrir o guia para um personagem: a posição salva, ou a primeira área
// ainda não feita (personagem novo ou zerado).
function startPosition(character: string, progress: Record<string, boolean>) {
	const saved = loadZoneByAct(character);
	if (Object.keys(saved).length > 0) {
		const savedAct = localStorage.getItem(KEYS.activeAct);
		return { actId: campaign.find((a) => a.id === savedAct)?.id ?? campaign[0].id, zoneByAct: saved };
	}
	const target = findFirstUncompleted(progress);
	if (!target) return { actId: campaign[0].id, zoneByAct: {} as Record<string, number> };
	return { actId: target.actId, zoneByAct: { [target.actId]: target.zoneIndex } };
}

function App() {
	// ── Personagens (cada um com o próprio progresso) ────────────────────
	const [characters, setCharacters] = useState<Record<string, CharacterRecord>>(() =>
		loadJson<Record<string, CharacterRecord>>(KEYS.characters, {})
	);
	const [activeCharacter, setActiveCharacter] = useState<string>(() => {
		const saved = localStorage.getItem(KEYS.activeCharacter);
		if (saved) return saved;
		const first = Object.keys(loadJson<Record<string, CharacterRecord>>(KEYS.characters, {}))[0];
		return first ?? DEFAULT_CHARACTER_NAME;
	});

	const [completed, setCompleted] = useState<Record<string, boolean>>(() => loadProgress(activeCharacter));
	const [start] = useState(() => startPosition(activeCharacter, completed));
	const [activeActId, setActiveActId] = useState<ActId>(start.actId);
	const [activeZoneByAct, setActiveZoneByAct] = useState<Record<string, number>>(start.zoneByAct);

	// ── Opções ───────────────────────────────────────────────────────────
	const [focusTracking, setFocusTracking] = useState<"on" | "off">(() => loadOnOff(KEYS.focusTrack, "on"));
	const [autodetect, setAutodetect] = useState<"on" | "off">(() => loadOnOff(KEYS.autodetect, "on"));
	const [autocompleteOnLeave, setAutocompleteOnLeave] = useState<"on" | "off">(() =>
		loadOnOff(KEYS.autocompleteOnLeave, "on")
	);
	const [clientLogPath, setClientLogPath] = useState<string>(() => localStorage.getItem(KEYS.clientLogPath) ?? "");
	const [defaultClientLogPath, setDefaultClientLogPath] = useState<string>("");
	const [settingsOpen, setSettingsOpen] = useState(false);
	const [clickThrough, setClickThrough] = useState(false);
	const [warnings, setWarnings] = useState<"on" | "off">(() => loadOnOff(KEYS.warnings, "on"));

	// ── O que o log diz do personagem ────────────────────────────────────
	const [logPlayer, setLogPlayer] = useState<LogPlayer | null>(() => loadJson<LogPlayer | null>(KEYS.lastPlayer, null));
	const [areaLevel, setAreaLevel] = useState<number | null>(null);
	const [deaths, setDeaths] = useState<Record<string, number>>(() => loadJson(deathsKey(activeCharacter), {}));
	const [notices, setNotices] = useState<string[]>(() =>
		localStorage.getItem(KEYS.welcomed)
			? []
			: [
					"Bem-vindo! O guia troca de área sozinho enquanto você joga.",
					"📖 = moedas, termos, filtro de loot, explicar item e notas. ⚙ = opções.",
					"Ctrl+Shift+X: o clique atravessa o overlay. Ctrl+Shift+H: esconde.",
				]
	);
	const [refOpen, setRefOpen] = useState(false);
	const [itemWatch, setItemWatch] = useState<"on" | "off">(() => loadOnOff(KEYS.itemWatch, "off"));
	const [item, setItem] = useState<ParsedItem | null>(null);
	const [notes, setNotes] = useState<Notes>(() => loadJson(notesKey(activeCharacter), EMPTY_NOTES));
	const [openTips, setOpenTips] = useState<string | null>(null);
	const [tipsSeen, setTipsSeen] = useState<Record<string, boolean>>(() => loadJson(KEYS.tipsSeen, {}));
	const [displayNames, setDisplayNames] = useState<Record<string, string>>(() => loadJson(KEYS.displayNames, {}));

	const appRef = useRef<HTMLDivElement>(null);

	// ── Derivados ────────────────────────────────────────────────────────
	const activeAct = campaign.find((a) => a.id === activeActId) ?? campaign[0];
	const activeZoneIndex = Math.min(activeZoneByAct[activeAct.id] ?? 0, activeAct.zones.length - 1);
	const activeZone = activeAct.zones[activeZoneIndex];
	const isZoneDone = activeZone ? isZoneComplete(activeZone, completed) : false;
	const perm = useMemo(() => permSummary(activeAct, completed), [activeAct, completed]);

	// Aviso de nível: só aparece fora da faixa sem penalidade (cidade não conta).
	const levelWarning =
		warnings === "on" && logPlayer && areaLevel !== null
			? { ...levelStatus(logPlayer.level, areaLevel), player: logPlayer.level, area: areaLevel }
			: null;

	// "Até aqui" só aparece se alguma área antes da atual ainda tem o caminho principal aberto.
	const canCatchUp = useMemo(() => {
		for (const act of campaign) {
			const last = act.id === activeActId ? activeZoneIndex : act.zones.length;
			for (let i = 0; i < last; i++) {
				if (mainTasks(act.zones[i]).some((t) => !completed[t.id])) return true;
			}
			if (act.id === activeActId) return false;
		}
		return false;
	}, [activeActId, activeZoneIndex, completed]);

	// ── Salvar ───────────────────────────────────────────────────────────
	useEffect(() => {
		localStorage.setItem(progressKey(activeCharacter), JSON.stringify(completed));
	}, [completed, activeCharacter]);
	useEffect(() => {
		localStorage.setItem(KEYS.activeAct, activeActId);
	}, [activeActId]);
	useEffect(() => {
		localStorage.setItem(zoneByActKey(activeCharacter), JSON.stringify(activeZoneByAct));
	}, [activeZoneByAct, activeCharacter]);
	useEffect(() => {
		localStorage.setItem(KEYS.activeCharacter, activeCharacter);
	}, [activeCharacter]);
	useEffect(() => {
		localStorage.setItem(KEYS.characters, JSON.stringify(characters));
	}, [characters]);
	useEffect(() => {
		localStorage.setItem(KEYS.autodetect, autodetect);
	}, [autodetect]);
	useEffect(() => {
		localStorage.setItem(KEYS.warnings, warnings);
	}, [warnings]);
	useEffect(() => {
		if (logPlayer) localStorage.setItem(KEYS.lastPlayer, JSON.stringify(logPlayer));
		else localStorage.removeItem(KEYS.lastPlayer);
	}, [logPlayer]);
	useEffect(() => {
		localStorage.setItem(deathsKey(activeCharacter), JSON.stringify(deaths));
	}, [deaths, activeCharacter]);
	useEffect(() => {
		localStorage.setItem(KEYS.welcomed, "1");
	}, []);
	useEffect(() => {
		localStorage.setItem(KEYS.itemWatch, itemWatch);
		window.overlay?.setItemReader(itemWatch === "on").then((ok) => {
			if (!ok) setNotices(["O atalho Ctrl+Shift+E já é usado por outro programa: feche-o e ligue de novo."]);
		});
	}, [itemWatch]);
	useEffect(() => {
		localStorage.setItem(notesKey(activeCharacter), JSON.stringify(notes));
	}, [notes, activeCharacter]);
	useEffect(() => {
		localStorage.setItem(KEYS.tipsSeen, JSON.stringify(tipsSeen));
	}, [tipsSeen]);
	useEffect(() => {
		localStorage.setItem(KEYS.displayNames, JSON.stringify(displayNames));
		setLearnedDisplayNames(displayNames);
	}, [displayNames]);
	useEffect(() => {
		return window.overlay?.onItemText((text) => {
			const parsed = parseItem(text);
			if (parsed) setItem(parsed);
			else setNotices(["Nenhum item copiado. No jogo, aperte Ctrl+C sobre o item e depois Ctrl+Shift+E."]);
		});
	}, []);
	useEffect(() => {
		if (!item) return;
		const id = setTimeout(() => setItem(null), ITEM_MS);
		return () => clearTimeout(id);
	}, [item]);
	useEffect(() => {
		if (notices.length === 0) return;
		const id = setTimeout(() => setNotices([]), NOTICE_MS);
		return () => clearTimeout(id);
	}, [notices]);
	useEffect(() => {
		localStorage.setItem(KEYS.autocompleteOnLeave, autocompleteOnLeave);
	}, [autocompleteOnLeave]);
	useEffect(() => {
		if (clientLogPath) localStorage.setItem(KEYS.clientLogPath, clientLogPath);
		else localStorage.removeItem(KEYS.clientLogPath);
	}, [clientLogPath]);

	// ── Clique atravessa ─────────────────────────────────────────────────
	useEffect(() => {
		return window.overlay?.onClickThroughChanged((value) => setClickThrough(value));
	}, []);

	// Com "clique atravessa" ligado a janela ignora o mouse, inclusive o próprio
	// botão. Elementos marcados com [data-always-interactive] continuam clicáveis.
	useEffect(() => {
		if (!clickThrough) return;
		let lastInteractive = false;
		const onMove = (e: MouseEvent) => {
			const target = document.elementFromPoint(e.clientX, e.clientY);
			const interactive = target?.closest("[data-always-interactive]") != null;
			if (interactive !== lastInteractive) {
				lastInteractive = interactive;
				window.overlay?.setMouseInteractive(interactive);
			}
		};
		document.addEventListener("mousemove", onMove);
		return () => {
			document.removeEventListener("mousemove", onMove);
			window.overlay?.setMouseInteractive(false);
		};
	}, [clickThrough]);

	useEffect(() => {
		window.overlay?.getDefaultClientLogPath().then((p) => {
			if (p) setDefaultClientLogPath(p);
		});
	}, []);

	// ── Áreas aprendidas: ID cru → id da zona ────────────────────────────
	const [learnedMap, setLearnedMap] = useState<Record<string, string>>(() =>
		loadJson<Record<string, string>>(KEYS.learnedAreas, {})
	);
	useEffect(() => {
		localStorage.setItem(KEYS.learnedAreas, JSON.stringify(learnedMap));
	}, [learnedMap]);

	const [learnedNames, setLearnedNames] = useState<Record<string, string>>(() =>
		loadJson<Record<string, string>>(KEYS.learnedNames, {})
	);
	useEffect(() => {
		localStorage.setItem(KEYS.learnedNames, JSON.stringify(learnedNames));
	}, [learnedNames]);

	const [pendingUnmapped, setPendingUnmapped] = useState<{ raw: string; at: number } | null>(null);
	useEffect(() => {
		if (!pendingUnmapped) return;
		const remaining = Math.max(0, pendingUnmapped.at + LEARN_WINDOW_MS - Date.now());
		const id = setTimeout(() => setPendingUnmapped(null), remaining);
		return () => clearTimeout(id);
	}, [pendingUnmapped]);

	const [lastDetected, setLastDetected] = useState<DetectedArea | null>(null);

	// ── Detecção automática ──────────────────────────────────────────────
	// A inscrição nos eventos do log é feita uma vez só; o estado atual é lido
	// por refs para não perder eventos a cada re-render. O rastreador guarda
	// onde o jogador está de verdade (pode ser outro cartão do que o da tela).
	const trackerRef = useRef(initialTracker({ actId: start.actId, zoneIndex: start.zoneByAct[start.actId] ?? 0 }));
	const lastAreaIdRef = useRef("");
	const completedRef = useRef(completed);
	const learnedRef = useRef(learnedMap);
	const autodetectRef = useRef(autodetect);
	const autocompleteOnLeaveRef = useRef(autocompleteOnLeave);
	const lastIdSwitchAtRef = useRef(0);
	const lastIdAtRef = useRef(0);
	const learnedNamesRef = useRef(learnedNames);
	const warningsRef = useRef(warnings);
	const logPlayerRef = useRef(logPlayer);
	const deathsRef = useRef(deaths);
	useEffect(() => {
		learnedNamesRef.current = learnedNames;
	}, [learnedNames]);
	useEffect(() => {
		warningsRef.current = warnings;
	}, [warnings]);
	useEffect(() => {
		logPlayerRef.current = logPlayer;
	}, [logPlayer]);
	useEffect(() => {
		deathsRef.current = deaths;
	}, [deaths]);
	useEffect(() => {
		completedRef.current = completed;
	}, [completed]);
	useEffect(() => {
		learnedRef.current = learnedMap;
	}, [learnedMap]);
	useEffect(() => {
		autodetectRef.current = autodetect;
	}, [autodetect]);
	useEffect(() => {
		autocompleteOnLeaveRef.current = autocompleteOnLeave;
	}, [autocompleteOnLeave]);

	useEffect(() => {
		const forgetLogPlayer = () => {
			logPlayerRef.current = null;
			setLogPlayer(null);
		};

		// Área do guia detectada: o rastreador escolhe a visita certa e diz o que
		// marcar ao sair (só indo para a frente) ou desfazer ao voltar.
		const enter = (candidates: ZoneHit[], label: string, now: number) => {
			if (autodetectRef.current !== "on") {
				setLastDetected({ label, at: now });
				return;
			}
			const from = trackerRef.current.trail[trackerRef.current.trail.length - 1];
			const step = enterArea(
				campaign,
				trackerRef.current,
				candidates,
				completedRef.current,
				autocompleteOnLeaveRef.current === "on"
			);
			trackerRef.current = step.state;
			if (step.mark.length > 0 || step.unmark.length > 0) {
				const apply = (c: Record<string, boolean>) => {
					const next = { ...c };
					for (const id of step.mark) next[id] = true;
					for (const id of step.unmark) delete next[id];
					return next;
				};
				completedRef.current = apply(completedRef.current);
				setCompleted(apply);
			}
			if (warningsRef.current === "on" && step.left.length > 0) {
				const lines: string[] = [];
				for (const hit of step.left) {
					const left = zoneAt(hit);
					if (!left) continue;
					const missed = missedBonuses(left, completedRef.current);
					if (missed.length > 0)
						lines.push(`Ficou para trás em ${zoneDisplayName(left)}: ${missed.map(shortTaskLabel).join(", ")}`);
				}
				if (step.target && step.target.actId !== from.actId) {
					const prevAct = campaign.find((a) => a.id === from.actId);
					if (prevAct) {
						const p = permSummary(prevAct, completedRef.current);
						const died = prevAct.zones.reduce((n, z) => n + (deathsRef.current[z.id] ?? 0), 0);
						lines.push(`${prevAct.label} fechado: bônus ${p.done}/${p.total} · ${died} ${died === 1 ? "morte" : "mortes"}`);
					}
					const nextIndex = campaign.findIndex((a) => a.id === step.target!.actId);
					const nextAct = campaign[nextIndex];
					if (nextAct && nextIndex > 0)
						lines.push(
							`${nextAct.label}: resistências elementais −${resPenalty(nextIndex)}% a partir daqui. Mantenha cada uma acima de ~30%.`
						);
				}
				if (lines.length > 0) setNotices(lines.slice(-3));
			}
			const zone = step.target ? zoneAt(step.target) : undefined;
			setLastDetected({ label: zone ? `${zoneDisplayName(zone)} (${label})` : label, at: now });
			if (step.target) {
				const { actId, zoneIndex: index } = step.target;
				setActiveActId(actId);
				setActiveZoneByAct((prev) => ({ ...prev, [actId]: index }));
			}
		};

		const unsubArea = window.overlay?.onAreaId((raw, level) => {
			const now = Date.now();
			lastAreaIdRef.current = raw;
			lastIdAtRef.current = now;
			// Cidade e esconderijo não têm monstros: não comparam nível.
			setAreaLevel(/_town$|hideout/i.test(raw) ? null : level);
			// Primeira área do jogo = personagem novo: o nível guardado é do anterior.
			if (raw === "G1_1") forgetLogPlayer();
			const detection = detectAreaId(zoneIndex, learnedRef.current, raw);
			if (detection.action === "learn" || detection.action === "unknown") {
				setLastDetected({ label: raw, at: now, unknown: true });
				if (detection.action === "learn") setPendingUnmapped({ raw, at: now });
				return;
			}
			if (detection.action !== "enter") return;
			lastIdSwitchAtRef.current = now;
			setPendingUnmapped(null);
			enter(detection.candidates, raw, now);
		});

		const unsubName = window.overlay?.onZoneEntered((name) => {
			const now = Date.now();
			const learned = learnNameFor(name, lastAreaIdRef.current, now, lastIdAtRef.current);
			if (learned && learnedNamesRef.current[learned[0]] !== learned[1]) {
				const [key, raw] = learned;
				learnedNamesRef.current = { ...learnedNamesRef.current, [key]: raw };
				setLearnedNames(learnedNamesRef.current);
			}
			// Nome na língua do jogo, para mostrar no guia (só se for diferente do inglês).
			if (learned) {
				const raw = learned[1];
				const hits = zoneIndex.byAreaId.get(raw) ?? [];
				const english = hits.length > 0 ? zoneAt(hits[0])?.name : undefined;
				if (english && normalizeName(english) !== learned[0])
					setDisplayNames((d) => (d[raw] === name.trim() ? d : { ...d, [raw]: name.trim() }));
			}
			const detection = detectName(
				zoneIndex,
				name,
				now,
				lastIdSwitchAtRef.current,
				learnedNamesRef.current,
				learnedRef.current
			);
			if (detection.action !== "enter") return;
			setPendingUnmapped(null);
			enter(detection.candidates, name, now);
		});

		const unsubLevel = window.overlay?.onLevelUp(({ name, level }) => {
			const next = { name, level };
			logPlayerRef.current = next;
			setLogPlayer(next);
		});

		// Morte de outro jogador do grupo não conta.
		const unsubDeath = window.overlay?.onDeath(({ name }) => {
			const me = logPlayerRef.current?.name;
			if (me && me !== name) return;
			const here = trackerRef.current.trail[trackerRef.current.trail.length - 1];
			const zone = here ? zoneAt(here) : undefined;
			if (!zone) return;
			setDeaths((d) => ({ ...d, [zone.id]: (d[zone.id] ?? 0) + 1 }));
			// Morreu numa área com chefe de ato ainda vivo: abre a ficha dele.
			const bossTask = zone.tasks.find((t) => chefes[t.id] && !completedRef.current[t.id]);
			if (bossTask) setOpenTips(bossTask.id);
		});

		return () => {
			unsubArea?.();
			unsubName?.();
			unsubLevel?.();
			unsubDeath?.();
		};
	}, []);

	// Ao abrir: passa a pasta do jogo ao processo principal (depois da
	// inscrição acima, para não perder a leitura inicial do log).
	useEffect(() => {
		// Sempre avisa, mesmo sem pasta salva: o processo principal relê o fim do
		// log e manda a área atual agora que a tela já está ouvindo.
		window.overlay?.setClientLogPath(clientLogPath || null);
		window.overlay?.setFocusTracking(focusTracking === "on");
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []);

	// ── Altura da janela acompanha o conteúdo ────────────────────────────
	useEffect(() => {
		const el = appRef.current;
		if (!el) return;
		const push = () => {
			const h = el.offsetHeight;
			if (h > 0) window.overlay?.setWindowHeight(h);
		};
		push();
		const observer = new ResizeObserver(push);
		observer.observe(el);
		return () => observer.disconnect();
	}, []);

	// ── Ações ────────────────────────────────────────────────────────────
	// Tarefa mexida à mão: a detecção não desfaz mais.
	const forgetAuto = (ids: string[]) => {
		trackerRef.current = forgetAutoMarks(trackerRef.current, ids);
	};

	const toggleTask = (id: string) => {
		forgetAuto([id]);
		setCompleted((c) => ({ ...c, [id]: !c[id] }));
	};

	const setZoneIndex = (index: number) => {
		if (!activeAct.zones.length) return -1;
		const next = Math.max(0, Math.min(index, activeAct.zones.length - 1));
		setActiveZoneByAct((c) => ({ ...c, [activeAct.id]: next }));
		return next;
	};

	// Clique num ponto da barra: além de mostrar a área, é o jogador dizendo
	// onde está. Ensina um ID desconhecido recente ou corrige a visita da área
	// atual (Anterior/Próxima só folheiam o guia e não fazem nada disso).
	const selectZone = (index: number) => {
		const next = setZoneIndex(index);
		const zone = activeAct.zones[next];
		if (!zone) return;
		const hit = { actId: activeAct.id, zoneIndex: next };
		if (pendingUnmapped && Date.now() - pendingUnmapped.at <= LEARN_WINDOW_MS) {
			setLearnedMap((m) => ({ ...m, [pendingUnmapped.raw]: zone.id }));
			setPendingUnmapped(null);
			trackerRef.current = placeAt(trackerRef.current, hit);
		} else if (lastAreaIdRef.current && zone.areaIds.includes(lastAreaIdRef.current)) {
			trackerRef.current = placeAt(trackerRef.current, hit);
		}
	};

	const markZoneDone = () => {
		if (!activeZone) return;
		const wasDone = isZoneDone;
		forgetAuto(mainTasks(activeZone).map((t) => t.id));
		setCompleted((c) => {
			const next = { ...c };
			for (const task of mainTasks(activeZone)) next[task.id] = !wasDone;
			return next;
		});
		// Sem detecção automática, concluir já avança para a próxima área.
		if (!wasDone && autodetect !== "on" && activeZoneIndex + 1 < activeAct.zones.length) {
			setActiveZoneByAct((c) => ({ ...c, [activeAct.id]: activeZoneIndex + 1 }));
		}
	};

	const toggleClickThrough = async () => {
		const result = await window.overlay?.setClickThrough(!clickThrough);
		setClickThrough(Boolean(result));
	};

	const switchCharacter = (name: string) => {
		const nextCompleted = loadProgress(name);
		const next = startPosition(name, nextCompleted);
		trackerRef.current = initialTracker({ actId: next.actId, zoneIndex: next.zoneByAct[next.actId] ?? 0 });
		// O nível lido do log era do outro personagem; o novo aparece ao subir de nível.
		logPlayerRef.current = null;
		setLogPlayer(null);
		setActiveCharacter(name);
		setCompleted(nextCompleted);
		setDeaths(loadJson(deathsKey(name), {}));
		setNotes(loadJson(notesKey(name), EMPTY_NOTES));
		setActiveActId(next.actId);
		setActiveZoneByAct(next.zoneByAct);
	};

	const handleCharacterChange = (name: string) => {
		const trimmed = name.trim();
		if (!trimmed || trimmed === activeCharacter) return;
		setCharacters((cs) => {
			const base = cs[activeCharacter] ? cs : { ...cs, [activeCharacter]: { createdAt: Date.now() } };
			return base[trimmed] ? base : { ...base, [trimmed]: { createdAt: Date.now() } };
		});
		switchCharacter(trimmed);
	};

	const handleDeleteCharacter = (name: string) => {
		if (!characters[name]) return;
		localStorage.removeItem(progressKey(name));
		localStorage.removeItem(zoneByActKey(name));
		localStorage.removeItem(deathsKey(name));
		localStorage.removeItem(notesKey(name));
		setCharacters((cs) => {
			const next = { ...cs };
			delete next[name];
			return next;
		});
		if (activeCharacter === name) {
			const remaining = Object.keys(characters).filter((c) => c !== name);
			switchCharacter(remaining[0] ?? DEFAULT_CHARACTER_NAME);
		}
	};

	const handleClientLogPathChange = async (p: string) => {
		setClientLogPath(p);
		await window.overlay?.setClientLogPath(p || null);
	};

	const handleFocusTrackingChange = (next: "on" | "off") => {
		setFocusTracking(next);
		localStorage.setItem(KEYS.focusTrack, next);
		window.overlay?.setFocusTracking(next === "on");
	};

	// Marca o caminho principal de todas as áreas antes da atual.
	const catchUpToHere = () => {
		const ids: string[] = [];
		for (const act of campaign) {
			const last = act.id === activeActId ? activeZoneIndex : act.zones.length;
			for (let i = 0; i < last; i++) {
				for (const task of mainTasks(act.zones[i])) ids.push(task.id);
			}
			if (act.id === activeActId) break;
		}
		forgetAuto(ids);
		setCompleted((c) => {
			const next = { ...c };
			for (const id of ids) next[id] = true;
			return next;
		});
	};

	const handleResetCharacter = () => {
		localStorage.removeItem(progressKey(activeCharacter));
		localStorage.removeItem(zoneByActKey(activeCharacter));
		localStorage.removeItem(deathsKey(activeCharacter));
		trackerRef.current = initialTracker({ actId: campaign[0].id, zoneIndex: 0 });
		setCompleted({});
		setDeaths({});
		setActiveActId(campaign[0].id);
		setActiveZoneByAct({});
	};

	const handleResetAll = () => {
		const keys: string[] = [];
		for (let i = 0; i < localStorage.length; i++) {
			const key = localStorage.key(i);
			if (key && key.startsWith(STORAGE_PREFIX)) keys.push(key);
		}
		keys.forEach((k) => localStorage.removeItem(k));
		location.reload();
	};

	const zoneLabel = (zoneId: string) => {
		const hit = zoneIndex.byZoneId.get(zoneId);
		const zone = hit ? zoneAt(hit) : undefined;
		if (!hit || !zone) return zoneId;
		const act = campaign.find((a) => a.id === hit.actId);
		return `${zoneDisplayName(zone)} (${act?.label ?? hit.actId})`;
	};

	return (
		<div className="app" ref={appRef}>
			<OverlayHeader
				act={activeAct}
				perm={perm}
				levelWarning={levelWarning && levelWarning.kind !== "ok" ? levelWarning : null}
				clickThrough={clickThrough}
				onToggleClickThrough={toggleClickThrough}
				settingsOpen={settingsOpen}
				onOpenSettings={() => {
					setRefOpen(false);
					setSettingsOpen((o) => !o);
				}}
				refOpen={refOpen}
				onOpenRef={() => {
					setSettingsOpen(false);
					setRefOpen((o) => !o);
				}}
				onCloseApp={() => window.overlay?.closeApp()}
			/>
			{notices.length > 0 && !settingsOpen && !refOpen && <NoticeBar lines={notices} onClose={() => setNotices([])} />}
			{item && <ItemPanel item={item} onClose={() => setItem(null)} />}
			{pendingUnmapped && (
				<div className="learnBanner" data-testid="learn-banner" data-always-interactive="true">
					<div className="learnBanner__body">
						<div className="learnBanner__title">
							Área desconhecida: <strong>{pendingUnmapped.raw}</strong>
						</div>
						<div className="learnBanner__hint">
							O overlay ficou onde estava. Se for uma área da campanha, clique nela na barra abaixo para ensinar;
							se for esconderijo, pode fechar este aviso.
							{settingsOpen && <em> (Feche as Configurações antes.)</em>}
						</div>
					</div>
					<button
						className="learnBanner__close"
						data-testid="learn-banner-close"
						onClick={(e) => {
							e.currentTarget.blur();
							setPendingUnmapped(null);
						}}
						title="Fechar aviso"
					>
						✕
					</button>
				</div>
			)}
			{refOpen && !settingsOpen ? (
				<ReferencePanel
					character={activeCharacter}
					itemWatch={itemWatch}
					onItemWatchChange={setItemWatch}
					notes={notes}
					onNotesChange={setNotes}
				/>
			) : settingsOpen ? (
				<SettingsPanel
					autodetect={autodetect}
					autocompleteOnLeave={autocompleteOnLeave}
					warnings={warnings}
					onWarningsChange={setWarnings}
					clientLogPath={clientLogPath}
					defaultClientLogPath={defaultClientLogPath}
					lastDetected={lastDetected}
					focusTracking={focusTracking}
					learnedMap={learnedMap}
					zoneLabel={zoneLabel}
					characters={characters}
					activeCharacter={activeCharacter}
					onCharacterChange={handleCharacterChange}
					onDeleteCharacter={handleDeleteCharacter}
					onAutodetectChange={(next) => {
						// Religar a detecção parte do cartão que está na tela.
						if (next === "on") trackerRef.current = initialTracker({ actId: activeActId, zoneIndex: activeZoneIndex });
						setAutodetect(next);
					}}
					onAutocompleteOnLeaveChange={setAutocompleteOnLeave}
					onClientLogPathChange={handleClientLogPathChange}
					onFocusTrackingChange={handleFocusTrackingChange}
					onDeleteLearned={(raw) =>
						setLearnedMap((m) => {
							const next = { ...m };
							delete next[raw];
							return next;
						})
					}
					onClearAllLearned={() => setLearnedMap({})}
					onResetCharacter={handleResetCharacter}
					onResetAll={handleResetAll}
				/>
			) : (
				<>
					<ActTabs acts={campaign} activeActId={activeActId} onSelectAct={setActiveActId} />
					<ProgressStrip
						key={activeAct.id}
						zones={activeAct.zones}
						activeZoneIndex={activeZoneIndex}
						completed={completed}
						onZoneSelect={selectZone}
					/>
					<main className="guideMain">
						{activeZone && (
							<ZoneCard
								zone={activeZone}
								completed={completed}
								deaths={deaths[activeZone.id] ?? 0}
								openTips={openTips}
								onToggleTips={(id) => setOpenTips((cur) => (cur === id ? null : id))}
								tipDismissed={Boolean(tipsSeen[activeZone.id])}
								onDismissTip={() => setTipsSeen((t) => ({ ...t, [activeZone.id]: true }))}
								onToggleTask={toggleTask}
								autocompleteOnLeave={autocompleteOnLeave}
							/>
						)}
					</main>
					{activeZone && (
						<ZoneNav
							activeIndex={activeZoneIndex}
							totalZones={activeAct.zones.length}
							isZoneDone={isZoneDone}
							canCatchUp={canCatchUp}
							onPrev={() => setZoneIndex(activeZoneIndex - 1)}
							onNext={() => setZoneIndex(activeZoneIndex + 1)}
							onMarkDone={markZoneDone}
							onCatchUp={catchUpToHere}
							currentZoneName={zoneDisplayName(activeZone)}
						/>
					)}
				</>
			)}
		</div>
	);
}

export default App;
