import type { Task } from "../types/campaign";
import { renderMarkup } from "../lib/markup";
import { chefes } from "../data/chefes";
import BossTips from "./BossTips";

type Props = {
	task: Task;
	done: boolean;
	onToggle: () => void;
	autocompleteOnLeave: "on" | "off";
	tipsOpen?: boolean;
	onToggleTips?: () => void;
};

const VERDICT_TITLE = {
	vale: "Vale a pena fazer",
	pule: "Pode pular para terminar mais rápido",
} as const;

export default function TaskRow({ task, done, onToggle, autocompleteOnLeave, tipsOpen, onToggleTips }: Props) {
	const bossInfo = chefes[task.id];
	const optional = task.kind === "opcional";
	let rowClass = "taskRow";
	// Com "concluir ao sair" ligado o texto não é riscado: o jogador volta
	// muito e um texto riscado é mais difícil de reler.
	if (done && autocompleteOnLeave !== "on") rowClass += " taskRow--done";
	if (optional) rowClass += " taskRow--optional";
	const bullet = autocompleteOnLeave === "on";
	const hasChips =
		(optional && task.verdict) || (task.rewards && task.rewards.length > 0) || task.unconfirmed || bossInfo;

	return (
		<div className="taskGroup" data-testid={optional ? "optional-task" : "main-task"}>
			<div className={rowClass} onClick={onToggle}>
				<button
					className={`checkbox${bullet ? " checkbox--bullet" : ""}${done ? " checkbox--done" : ""}`}
					role="checkbox"
					aria-checked={done}
					tabIndex={0}
					onClick={(e) => {
						e.stopPropagation();
						e.currentTarget.blur();
						onToggle();
					}}
					onKeyDown={(e) => {
						if (e.key === " " || e.key === "Enter") {
							e.preventDefault();
							onToggle();
						}
					}}
				>
					{bullet && !done && <span className="checkbox__bullet">•</span>}
				</button>
				<div className="taskBody">
					<span className="taskText">{renderMarkup(task.text)}</span>
					{hasChips && (
						<div className="taskChips">
							{optional && task.verdict && (
								<span
									className={`chip chip--${task.verdict}`}
									data-testid={`verdict-${task.verdict}`}
									title={VERDICT_TITLE[task.verdict]}
								>
									{task.verdict}
								</span>
							)}
							{task.rewards?.map((reward, i) => (
								<span key={i} className={`chip chip--reward chip--${reward.kind}`}>
									{reward.text}
								</span>
							))}
							{bossInfo && (
								<button
									className={`chip chip--tips${tipsOpen ? " chip--tipsOpen" : ""}`}
									data-testid="boss-tips-button"
									title="Como vencer este chefe"
									onClick={(e) => {
										e.stopPropagation();
										e.currentTarget.blur();
										onToggleTips?.();
									}}
								>
									dicas
								</button>
							)}
							{task.unconfirmed && (
								<span className="chip chip--unconfirmed" title="Não confirmado">
									?
								</span>
							)}
						</div>
					)}
					{task.note && <span className="taskNote">{task.note}</span>}
					{bossInfo && tipsOpen && <BossTips info={bossInfo} />}
				</div>
			</div>
		</div>
	);
}
