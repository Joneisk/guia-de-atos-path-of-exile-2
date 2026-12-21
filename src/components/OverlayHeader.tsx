import { useRef, useState } from "react";
import type { Act } from "../types/campaign";
import type { LevelStatus } from "../lib/levelCheck";
import SettingsButton from "./SettingsButton";

type Props = {
	act: Act;
	perm: { done: number; total: number };
	levelWarning: (LevelStatus & { player: number; area: number }) | null;
	clickThrough: boolean;
	onToggleClickThrough: () => void;
	settingsOpen: boolean;
	onOpenSettings: () => void;
	refOpen: boolean;
	onOpenRef: () => void;
	onCloseApp: () => void;
};

export default function OverlayHeader({
	act,
	perm,
	levelWarning,
	clickThrough,
	onToggleClickThrough,
	settingsOpen,
	onOpenSettings,
	refOpen,
	onOpenRef,
	onCloseApp,
}: Props) {
	// Fechar pede dois cliques: o primeiro vira "?" por 3 s.
	const [closeConfirming, setCloseConfirming] = useState(false);
	const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

	function clearCloseTimer() {
		if (closeTimerRef.current) {
			clearTimeout(closeTimerRef.current);
			closeTimerRef.current = null;
		}
	}

	function handleClose(e: React.MouseEvent<HTMLButtonElement>) {
		e.currentTarget.blur();
		if (!closeConfirming) {
			setCloseConfirming(true);
			clearCloseTimer();
			closeTimerRef.current = setTimeout(() => setCloseConfirming(false), 3000);
			return;
		}
		clearCloseTimer();
		setCloseConfirming(false);
		onCloseApp();
	}

	return (
		<div className="overlayHeader">
			<div className="overlayHeaderTop">
				<span className="overlayTitle" data-testid="act-title" title={`${act.label} · ${act.title}`}>
					{act.label} · {act.title}
				</span>
				<div className="overlayHeaderRight">
					<button
						className={`settingsBtn${refOpen ? " settingsBtn--active" : ""}`}
						data-testid="reference-button"
						onClick={(e) => {
							e.currentTarget.blur();
							onOpenRef();
						}}
						title={refOpen ? "Fechar referência" : "Referência: moedas, termos, filtro, item, notas"}
						data-always-interactive="true"
					>
						📖
					</button>
					<SettingsButton open={settingsOpen} onClick={onOpenSettings} />
					<button
						className={`clickThroughBtn ${clickThrough ? "clickThroughBtn--locked" : ""}`}
						onClick={(e) => {
							onToggleClickThrough();
							e.currentTarget.blur();
						}}
						title={
							clickThrough
								? "Clique atravessa: ligado — clique aqui para desligar (Ctrl+Shift+X)"
								: "Clique atravessa: desligado (Ctrl+Shift+X)"
						}
						data-always-interactive="true"
					>
						{clickThrough ? "⊘" : "◎"}
					</button>
					<button
						className={`closeAppBtn${closeConfirming ? " closeAppBtn--confirming" : ""}`}
						onClick={handleClose}
						title={closeConfirming ? "Clique de novo para fechar" : "Fechar"}
						data-always-interactive="true"
					>
						{closeConfirming ? "?" : "✕"}
					</button>
				</div>
			</div>
			<div className="overlayHeaderBottom">
				<span
					className="permSummary"
					data-testid="perm-summary"
					title="Bônus permanentes deste ato (vida, resistência, espírito, pontos de passiva...)"
				>
					Bônus permanentes: {perm.done}/{perm.total}
				</span>
				{levelWarning && (
					<span
						className={`levelChip levelChip--${levelWarning.kind}`}
						data-testid="level-warning"
						title={
							levelWarning.kind === "baixo"
								? "Área bem acima do seu nível: perigo e menos XP. Vale farmar um pouco antes."
								: "Área bem abaixo do seu nível: menos XP. Pode seguir sem limpar tudo."
						}
					>
						Nv {levelWarning.player} · área {levelWarning.area}
					</span>
				)}
				<button
					className="overlayHint overlayHintBtn"
					onClick={(e) => {
						e.currentTarget.blur();
						window.overlay?.toggleHide();
					}}
					title="Esconder / mostrar o overlay (Ctrl+Shift+H)"
					data-always-interactive="true"
				>
					{levelWarning ? "Esconder" : "Esconder (Ctrl+Shift+H)"}
				</button>
			</div>
		</div>
	);
}
