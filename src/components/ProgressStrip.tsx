import { useState } from "react";
import type { Zone } from "../types/campaign";
import { isZoneComplete, zoneDisplayName } from "../lib/zoneDisplay";

type Props = {
	zones: Zone[];
	activeZoneIndex: number;
	completed: Record<string, boolean>;
	onZoneSelect: (index: number) => void;
};

export default function ProgressStrip({ zones, activeZoneIndex, completed, onZoneSelect }: Props) {
	const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

	if (zones.length === 0) return null;

	// O ponto sob o mouse pode sumir (troca de ato pelo log): aí volta ao contador.
	const hovered = hoveredIndex !== null ? zones[hoveredIndex] : undefined;
	const labelText = hovered ? zoneDisplayName(hovered) : `${activeZoneIndex + 1} / ${zones.length}`;

	return (
		<div className="progressStrip">
			<div className="progressDots">
				{zones.map((zone, i) => {
					const done = isZoneComplete(zone, completed);
					const active = i === activeZoneIndex;
					let cls = "progressDot";
					if (active) cls += " progressDot--active";
					else if (done) cls += " progressDot--done";
					return (
						<button
							key={zone.id}
							data-testid="zone-dot"
							className={cls}
							title={zoneDisplayName(zone)}
							onClick={(e) => {
								e.currentTarget.blur();
								onZoneSelect(i);
							}}
							onMouseEnter={() => setHoveredIndex(i)}
							onMouseLeave={() => setHoveredIndex(null)}
						/>
					);
				})}
			</div>
			<span className={`progressLabel ${hovered ? "progressLabel--zone" : ""}`}>{labelText}</span>
		</div>
	);
}
