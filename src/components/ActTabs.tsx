import type { Act, ActId } from "../types/campaign";

type Props = {
	acts: Act[];
	activeActId: ActId;
	onSelectAct: (id: ActId) => void;
};

export default function ActTabs({ acts, activeActId, onSelectAct }: Props) {
	return (
		<nav className="actTabs">
			{acts.map((act) => (
				<button
					key={act.id}
					data-testid={`act-tab-${act.id}`}
					className={`actTab ${act.id === activeActId ? "actTab--active" : ""}`}
					onClick={(e) => {
						e.currentTarget.blur();
						onSelectAct(act.id);
					}}
					title={`${act.label} · ${act.title}`}
				>
					{act.label}
				</button>
			))}
		</nav>
	);
}
