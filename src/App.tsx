import { useEffect, useMemo, useRef, useState } from "react";
import "./App.css";
import type { ActId } from "./types/campaign";
import { campaign } from "./data/campanha";
import { buildZoneIndex, type ZoneHit } from "./lib/zoneResolve";
import { decideAreaId, decideName } from "./lib/autodetect";
import { permSummary } from "./lib/permSummary";
import { isZoneComplete, mainTasks, zoneDisplayName } from "./lib/zoneDisplay";
import { KEYS, STORAGE_PREFIX, loadJson, progressKey, zoneByActKey } from "./lib/storage";
import OverlayHeader from "./components/OverlayHeader";
import SettingsPanel, { type CharacterRecord, type DetectedArea } from "./components/SettingsPanel";
import ActTabs from "./components/ActTabs";
import ProgressStrip from "./components/ProgressStrip";
import ZoneCard from "./components/ZoneCard";
import ZoneNav from "./components/ZoneNav";

const DEFAULT_CHARACTER_NAME = "Principal";
// Depois de um ID desconhecido, o próximo clique numa área (em até 60 s) ensina o ID.
const LEARN_WINDOW_MS = 60_000;

const zoneIndex = buildZoneIndex(campaign);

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

	const appRef = useRef<HTMLDivElement>(null);

	// ── Derivados ────────────────────────────────────────────────────────
	const activeAct = campaign.find((a) => a.id === activeActId) ?? campaign[0];
	const activeZoneIndex = Math.min(activeZoneByAct[activeAct.id] ?? 0, activeAct.zones.length - 1);
	const activeZone = activeAct.zones[activeZoneIndex];
	const isZoneDone = activeZone ? isZoneComplete(activeZone, completed) : false;
	const perm = useMemo(() => permSummary(activeAct, completed), [activeAct, completed]);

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
	// por refs para não perder eventos a cada re-render.
	const currentZoneRef = useRef<ZoneHit>({ actId: activeActId, zoneIndex: activeZoneIndex });
	const completedRef = useRef(completed);
	const learnedRef = useRef(learnedMap);
	const autodetectRef = useRef(autodetect);
	const autocompleteOnLeaveRef = useRef(autocompleteOnLeave);
	const lastIdSwitchAtRef = useRef(0);
	useEffect(() => {
		currentZoneRef.current = { actId: activeActId, zoneIndex: activeZoneIndex };
	}, [activeActId, activeZoneIndex]);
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
		const isHitDone = (h: ZoneHit) => {
			const zone = zoneAt(h);
			return zone ? isZoneComplete(zone, completedRef.current) : false;
		};

		// Troca de área vinda do jogo. Antes de sair, marca o caminho principal
		// da área anterior (se a opção estiver ligada).
		const goTo = (hit: ZoneHit) => {
			const current = currentZoneRef.current;
			const changed = current.actId !== hit.actId || current.zoneIndex !== hit.zoneIndex;
			if (changed && autocompleteOnLeaveRef.current === "on") {
				const leaving = zoneAt(current);
				if (leaving) {
					setCompleted((c) => {
						const next = { ...c };
						for (const task of mainTasks(leaving)) next[task.id] = true;
						return next;
					});
				}
			}
			currentZoneRef.current = hit;
			setActiveActId(hit.actId);
			setActiveZoneByAct((prev) => ({ ...prev, [hit.actId]: hit.zoneIndex }));
		};

		const unsubArea = window.overlay?.onAreaId((raw) => {
			const now = Date.now();
			const decision = decideAreaId(zoneIndex, learnedRef.current, raw, currentZoneRef.current, isHitDone);
			if (decision.action === "learn") {
				setLastDetected({ label: raw, at: now, unknown: true });
				setPendingUnmapped({ raw, at: now });
				return;
			}
			lastIdSwitchAtRef.current = now;
			setPendingUnmapped(null);
			if (decision.action === "switch") {
				const zone = zoneAt(decision.hit);
				setLastDetected({ label: zone ? `${zoneDisplayName(zone)} (${raw})` : raw, at: now });
				if (autodetectRef.current === "on") goTo(decision.hit);
			} else {
				setLastDetected({ label: raw, at: now });
			}
		});

		const unsubName = window.overlay?.onZoneEntered((name) => {
			const now = Date.now();
			const decision = decideName(
				zoneIndex,
				name,
				currentZoneRef.current,
				isHitDone,
				now,
				lastIdSwitchAtRef.current
			);
			if (decision.action === "ignore" || decision.action === "learn") return;
			setPendingUnmapped(null);
			setLastDetected({ label: name, at: now });
			if (decision.action === "switch" && autodetectRef.current === "on") goTo(decision.hit);
		});

		return () => {
			unsubArea?.();
			unsubName?.();
		};
	}, []);

	// Pasta do jogo escolhida antes: avisa o processo principal ao abrir
	// (depois da inscrição acima, para não perder a leitura inicial do log).
	useEffect(() => {
		if (clientLogPath) window.overlay?.setClientLogPath(clientLogPath);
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
	const toggleTask = (id: string) => {
		setCompleted((c) => ({ ...c, [id]: !c[id] }));
	};

	const setZoneIndex = (index: number) => {
		if (!activeAct.zones.length) return;
		const next = Math.max(0, Math.min(index, activeAct.zones.length - 1));
		setActiveZoneByAct((c) => ({ ...c, [activeAct.id]: next }));

		// Aprendizado: ID desconhecido recente + clique numa área = ID dessa área.
		if (pendingUnmapped && Date.now() - pendingUnmapped.at <= LEARN_WINDOW_MS) {
			const zone = activeAct.zones[next];
			if (zone) setLearnedMap((m) => ({ ...m, [pendingUnmapped.raw]: zone.id }));
			setPendingUnmapped(null);
		}
	};

	const markZoneDone = () => {
		if (!activeZone) return;
		const wasDone = isZoneDone;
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
		setActiveCharacter(name);
		setCompleted(nextCompleted);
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
		setCompleted((c) => {
			const next = { ...c };
			for (const act of campaign) {
				const last = act.id === activeActId ? activeZoneIndex : act.zones.length;
				for (let i = 0; i < last; i++) {
					for (const task of mainTasks(act.zones[i])) next[task.id] = true;
				}
				if (act.id === activeActId) break;
			}
			return next;
		});
	};

	const handleResetCharacter = () => {
		localStorage.removeItem(progressKey(activeCharacter));
		localStorage.removeItem(zoneByActKey(activeCharacter));
		setCompleted({});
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
				clickThrough={clickThrough}
				onToggleClickThrough={toggleClickThrough}
				settingsOpen={settingsOpen}
				onOpenSettings={() => setSettingsOpen((o) => !o)}
				onCloseApp={() => window.overlay?.closeApp()}
			/>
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
			{settingsOpen ? (
				<SettingsPanel
					autodetect={autodetect}
					autocompleteOnLeave={autocompleteOnLeave}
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
					onAutodetectChange={setAutodetect}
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
						zones={activeAct.zones}
						activeZoneIndex={activeZoneIndex}
						completed={completed}
						onZoneSelect={setZoneIndex}
					/>
					<main className="guideMain">
						{activeZone && (
							<ZoneCard
								zone={activeZone}
								completed={completed}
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
