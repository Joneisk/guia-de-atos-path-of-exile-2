type Props = {
	lines: string[];
	onClose: () => void;
};

// Aviso curto que some sozinho: bônus que ficou para trás, resumo do ato.
export default function NoticeBar({ lines, onClose }: Props) {
	return (
		<div className="noticeBar" data-testid="notice-bar" data-always-interactive="true">
			<div className="noticeBar__body">
				{lines.map((line) => (
					<div key={line} className="noticeBar__line">
						{line}
					</div>
				))}
			</div>
			<button
				className="learnBanner__close"
				onClick={(e) => {
					e.currentTarget.blur();
					onClose();
				}}
				title="Fechar aviso"
			>
				✕
			</button>
		</div>
	);
}
