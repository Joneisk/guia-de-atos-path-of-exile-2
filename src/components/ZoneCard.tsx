import type { Task, Zone } from "../types/campaign";
import { zoneDisplayName } from "../lib/zoneDisplay";
import TaskRow from "./TaskRow";

type Props = {
	zone: Zone;
	completed: Record<string, boolean>;
	deaths: number;
	onToggleTask: (taskId: string) => void;
	autocompleteOnLeave: "on" | "off";
};

export default function ZoneCard({ zone, completed, deaths, onToggleTask, autocompleteOnLeave }: Props) {
	const main = zone.tasks.filter((t) => t.kind === "principal");
	const optional = zone.tasks.filter((t) => t.kind === "opcional");
	const showEnglish = zone.namePt !== undefined && zone.namePt !== zone.name;

	const row = (task: Task) => (
		<TaskRow
			key={task.id}
			task={task}
			done={Boolean(completed[task.id])}
			onToggle={() => onToggleTask(task.id)}
			autocompleteOnLeave={autocompleteOnLeave}
		/>
	);

	return (
		<section className="zoneCard" data-testid="zone-card">
			<header className="zoneHeader">
				<h2 className="zoneName" data-testid="zone-title">
					{zoneDisplayName(zone)}
				</h2>
				{showEnglish && <span className="zoneNameEn">{zone.name}</span>}
				<div className="zoneMeta">
					{zone.level && <span className="zoneBadge">Nível {zone.level}</span>}
					{zone.town && <span className="zoneBadge zoneBadge--town">Cidade</span>}
					{zone.waypoint && <span className="zoneBadge zoneBadge--waypoint">Waypoint</span>}
					{deaths > 0 && (
						<span className="zoneBadge zoneBadge--deaths" data-testid="zone-deaths" title="Mortes nesta área">
							☠ {deaths}
						</span>
					)}
				</div>
				{zone.route && <p className="zoneRoute">{zone.route}</p>}
			</header>

			<div className="taskList">{main.map(row)}</div>

			{optional.length > 0 && (
				<>
					<div className="optionalDivider">
						<span>Opcionais</span>
					</div>
					<div className="taskList">{optional.map(row)}</div>
				</>
			)}
		</section>
	);
}
