type Props = {
	open: boolean;
	onClick: () => void;
};

export default function SettingsButton({ open, onClick }: Props) {
	return (
		<button
			className={`settingsBtn${open ? " settingsBtn--active" : ""}`}
			data-testid="settings-button"
			onClick={(e) => {
				e.currentTarget.blur();
				onClick();
			}}
			title={open ? "Fechar configurações" : "Configurações"}
			data-always-interactive="true"
		>
			⚙
		</button>
	);
}
