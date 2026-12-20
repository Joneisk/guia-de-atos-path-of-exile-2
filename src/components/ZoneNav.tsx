import { useRef, useState } from "react";

type Props = {
	activeIndex: number;
	totalZones: number;
	isZoneDone: boolean;
	canCatchUp: boolean;
	onPrev: () => void;
	onNext: () => void;
	onMarkDone: () => void;
	onCatchUp: () => void;
	currentZoneName: string | null;
};

export default function ZoneNav({
	activeIndex,
	totalZones,
	isZoneDone,
	canCatchUp,
	onPrev,
	onNext,
	onMarkDone,
	onCatchUp,
	currentZoneName,
}: Props) {
	const [confirming, setConfirming] = useState(false);
	const confirmTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

	function clearConfirmTimer() {
		if (confirmTimerRef.current) {
			clearTimeout(confirmTimerRef.current);
			confirmTimerRef.current = null;
		}
	}

	function handleCatchUp(e: React.MouseEvent<HTMLButtonElement>) {
		e.currentTarget.blur();
		if (!confirming) {
			setConfirming(true);
			clearConfirmTimer();
			// Volta ao normal se não confirmar em 3 s.
			confirmTimerRef.current = setTimeout(() => setConfirming(false), 3000);
			return;
		}
		clearConfirmTimer();
		setConfirming(false);
		onCatchUp();
	}

	const catchUpTitle = confirming
		? "Clique de novo para confirmar"
		: currentZoneName
			? `Marcar como feito o caminho principal das áreas antes de "${currentZoneName}"`
			: "Marcar como feito o caminho principal das áreas antes desta";

	return (
		<div className="zoneNav">
			<button
				className="zoneNavBtn"
				data-testid="zone-prev"
				onClick={(e) => {
					e.currentTarget.blur();
					onPrev();
				}}
				disabled={activeIndex === 0}
			>
				‹ Anterior
			</button>

			{canCatchUp && (
				<button
					className={`zoneNavBtn zoneNavBtn--catchup ${confirming ? "zoneNavBtn--confirming" : ""}`}
					onClick={handleCatchUp}
					title={catchUpTitle}
				>
					{confirming ? "Certeza?" : "⇤ Até aqui"}
				</button>
			)}

			<button
				className={`zoneNavBtn zoneNavBtn--complete ${isZoneDone ? "zoneNavBtn--done" : ""}`}
				data-testid="zone-done"
				onClick={(e) => {
					e.currentTarget.blur();
					onMarkDone();
				}}
				title={
					isZoneDone
						? "Desmarcar o caminho principal desta área"
						: "Marcar o caminho principal desta área (os opcionais você marca um por um)"
				}
			>
				{isZoneDone ? "↺ Desfazer" : "✓ Concluir área"}
			</button>

			<button
				className="zoneNavBtn"
				data-testid="zone-next"
				onClick={(e) => {
					e.currentTarget.blur();
					onNext();
				}}
				disabled={activeIndex >= totalZones - 1}
			>
				Próxima ›
			</button>
		</div>
	);
}
