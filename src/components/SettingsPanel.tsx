import { useEffect, useRef, useState } from "react";
import { STORAGE_PREFIX, fromBase64Utf8, toBase64Utf8 } from "../lib/storage";

function formatAgo(at: number): string {
	const s = Math.max(0, Math.round((Date.now() - at) / 1000));
	if (s < 60) return `há ${s} s`;
	if (s < 3600) return `há ${Math.round(s / 60)} min`;
	return `há ${Math.round(s / 3600)} h`;
}

export type CharacterRecord = { createdAt: number };
export type DetectedArea = { label: string; at: number; unknown?: boolean };

type Props = {
	autodetect: "on" | "off";
	autocompleteOnLeave: "on" | "off";
	warnings: "on" | "off";
	onWarningsChange: (v: "on" | "off") => void;
	clientLogPath: string;
	defaultClientLogPath: string;
	lastDetected: DetectedArea | null;
	focusTracking: "on" | "off";
	learnedMap: Record<string, string>;
	zoneLabel: (zoneId: string) => string;
	characters: Record<string, CharacterRecord>;
	activeCharacter: string;
	onCharacterChange: (name: string) => void;
	onDeleteCharacter: (name: string) => void;
	onAutodetectChange: (v: "on" | "off") => void;
	onAutocompleteOnLeaveChange: (v: "on" | "off") => void;
	onClientLogPathChange: (p: string) => void;
	onFocusTrackingChange: (v: "on" | "off") => void;
	onDeleteLearned: (raw: string) => void;
	onClearAllLearned: () => void;
	onResetCharacter: () => void;
	onResetAll: () => void;
};

const EXPORT_APP = "guia-campanha-poe2";
const EXPORT_VERSION = 1;

export default function SettingsPanel({
	autodetect,
	autocompleteOnLeave,
	warnings,
	onWarningsChange,
	clientLogPath,
	defaultClientLogPath,
	lastDetected,
	focusTracking,
	learnedMap,
	zoneLabel,
	characters,
	activeCharacter,
	onCharacterChange,
	onDeleteCharacter,
	onAutodetectChange,
	onAutocompleteOnLeaveChange,
	onClientLogPathChange,
	onFocusTrackingChange,
	onDeleteLearned,
	onClearAllLearned,
	onResetCharacter,
	onResetAll,
}: Props) {
	const [toast, setToast] = useState<string | null>(null);
	const [importText, setImportText] = useState("");
	const [newCharName, setNewCharName] = useState("");
	const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

	function showToast(msg: string) {
		if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
		setToast(msg);
		toastTimerRef.current = setTimeout(() => setToast(null), 2000);
	}

	function handleAddCharacter() {
		const name = newCharName.trim();
		if (!name) return;
		if (characters[name]) {
			showToast(`O personagem "${name}" já existe`);
			return;
		}
		onCharacterChange(name);
		setNewCharName("");
		showToast(`Agora em "${name}"`);
	}

	function handleDeleteCharacterClick(name: string) {
		if (!confirm(`Apagar o personagem "${name}" e todo o progresso dele? Não dá para desfazer.`)) return;
		onDeleteCharacter(name);
		showToast(`"${name}" apagado`);
	}

	// Atualiza o "há X s" a cada 5 s enquanto as configurações estão abertas.
	const [, setTick] = useState(0);
	useEffect(() => {
		if (!lastDetected) return;
		const id = setInterval(() => setTick((n) => n + 1), 5000);
		return () => clearInterval(id);
	}, [lastDetected]);

	async function handleBrowse() {
		const result = await window.overlay?.pickClientLogPath();
		if (result === null || result === undefined) return; // cancelado
		if (result === "not-found") {
			showToast("Não achei o Client.txt nessa pasta");
			return;
		}
		onClientLogPathChange(result);
		showToast("Pasta atualizada");
	}

	function handleResetPath() {
		onClientLogPathChange("");
		showToast(defaultClientLogPath ? "Voltou para a pasta automática" : "Pasta escolhida removida");
	}

	// Exporta tudo o que o app guarda (progresso, personagens, áreas aprendidas, opções).
	function buildExportPayload() {
		const data: Record<string, string> = {};
		for (let i = 0; i < localStorage.length; i++) {
			const key = localStorage.key(i);
			if (key && key.startsWith(STORAGE_PREFIX)) data[key] = localStorage.getItem(key) ?? "";
		}
		return { app: EXPORT_APP, version: EXPORT_VERSION, exportedAt: new Date().toISOString(), data };
	}

	async function handleExport() {
		const encoded = toBase64Utf8(JSON.stringify(buildExportPayload()));
		try {
			await navigator.clipboard.writeText(encoded);
			showToast("Copiado!");
		} catch {
			setImportText(encoded);
			showToast("Não deu para copiar — o texto está na caixa abaixo");
		}
	}

	function handleImport() {
		const trimmed = importText.trim();
		if (!trimmed) return;
		try {
			const payload = JSON.parse(fromBase64Utf8(trimmed)) as {
				app?: string;
				version?: number;
				data?: Record<string, string>;
			};
			if (payload.app !== EXPORT_APP || typeof payload.version !== "number" || !payload.data) {
				showToast("Esse texto não é um progresso exportado deste app");
				return;
			}
			if (!confirm("Importar o progresso? Isso substitui os dados atuais e recarrega o overlay.")) return;
			for (const [key, value] of Object.entries(payload.data)) {
				if (key.startsWith(STORAGE_PREFIX) && typeof value === "string") localStorage.setItem(key, value);
			}
			location.reload();
		} catch {
			showToast("Não consegui ler esse texto — confira se copiou tudo");
		}
	}

	function handleResetCharacter() {
		if (!confirm(`Zerar o progresso de "${activeCharacter}"? Os outros personagens não mudam.`)) return;
		onResetCharacter();
	}

	function handleResetAll() {
		if (!confirm("Zerar TUDO? Personagens, progresso, áreas aprendidas e opções serão apagados.")) return;
		onResetAll();
	}

	const effectivePath = clientLogPath || defaultClientLogPath || null;
	const isAutoDetected = !clientLogPath && !!defaultClientLogPath;
	// Mostra só a pasta do jogo, sem o /logs/Client.txt do final.
	const displayFolder = effectivePath ? effectivePath.replace(/[/\\]logs[/\\]Client\.txt$/i, "") : null;
	const learnedEntries = Object.entries(learnedMap).sort(([a], [b]) => a.localeCompare(b));
	const characterNames = Object.keys(characters).sort((a, b) => a.localeCompare(b));

	return (
		<div className="settingsPanel" data-testid="settings-panel">
			{toast && <div className="settingsToast">{toast}</div>}

			{/* Personagem */}
			<div className="settingsRow settingsRow--column">
				<span className="settingsLabel">Personagem</span>
				<div className="settingsPathRow">
					<select
						className="settingsInput"
						value={activeCharacter}
						onChange={(e) => {
							if (e.target.value !== activeCharacter) onCharacterChange(e.target.value);
						}}
					>
						{!characters[activeCharacter] && <option value={activeCharacter}>{activeCharacter}</option>}
						{characterNames.map((name) => (
							<option key={name} value={name}>
								{name}
							</option>
						))}
					</select>
					{characters[activeCharacter] && characterNames.length > 1 && (
						<button
							className="settingsLinkBtn"
							onClick={(e) => {
								e.currentTarget.blur();
								handleDeleteCharacterClick(activeCharacter);
							}}
							title={`Apagar ${activeCharacter}`}
						>
							Apagar
						</button>
					)}
				</div>
				<div className="settingsPathRow">
					<input
						type="text"
						className="settingsInput"
						placeholder="Nome do novo personagem…"
						value={newCharName}
						onChange={(e) => setNewCharName(e.target.value)}
						onKeyDown={(e) => {
							if (e.key === "Enter") handleAddCharacter();
						}}
						maxLength={48}
					/>
					<button
						className="settingsActionBtn"
						onClick={(e) => {
							e.currentTarget.blur();
							handleAddCharacter();
						}}
						disabled={!newCharName.trim()}
					>
						Adicionar
					</button>
				</div>
				<span className="settingsMuted">Cada personagem tem o próprio progresso.</span>
			</div>

			{/* Detecção */}
			<div className="settingsRow settingsRow--column">
				<label className="settingsCheckLabel">
					<input
						type="checkbox"
						className="settingsCheckbox"
						checked={autodetect === "on"}
						onChange={(e) => onAutodetectChange(e.target.checked ? "on" : "off")}
					/>
					<span className="settingsLabel">Detectar área automaticamente</span>
				</label>
				<label className="settingsCheckLabel">
					<input
						type="checkbox"
						className="settingsCheckbox"
						checked={focusTracking === "on"}
						onChange={(e) => onFocusTrackingChange(e.target.checked ? "on" : "off")}
					/>
					<span className="settingsLabel">Esconder quando o jogo não estiver em foco</span>
				</label>
				<label className="settingsCheckLabel">
					<input
						type="checkbox"
						className="settingsCheckbox"
						checked={autocompleteOnLeave === "on"}
						onChange={(e) => onAutocompleteOnLeaveChange(e.target.checked ? "on" : "off")}
					/>
					<span className="settingsLabel">Concluir a área anterior ao entrar na próxima</span>
				</label>
				<label className="settingsCheckLabel">
					<input
						type="checkbox"
						className="settingsCheckbox"
						checked={warnings === "on"}
						onChange={(e) => onWarningsChange(e.target.checked ? "on" : "off")}
					/>
					<span className="settingsLabel">Avisos: nível fora da faixa e bônus que ficaram para trás</span>
				</label>
				{lastDetected ? (
					lastDetected.unknown ? (
						<span className="settingsMuted">
							Área desconhecida: <strong className="settingsStrong">{lastDetected.label}</strong> —{" "}
							{formatAgo(lastDetected.at)}.<br />
							Feche as Configurações e clique na área certa em até 60 s para o overlay aprender.
						</span>
					) : (
						<span className="settingsMuted">
							Última área detectada: <strong className="settingsStrong">{lastDetected.label}</strong> —{" "}
							{formatAgo(lastDetected.at)}
						</span>
					)
				) : (
					<span className="settingsMuted">
						Nenhuma área detectada ainda. Entre numa área no jogo para testar a leitura do log.
					</span>
				)}
			</div>

			{/* Pasta do jogo */}
			<div className="settingsRow settingsRow--column">
				<span className="settingsLabel">Pasta do Path of Exile 2</span>
				<div className="settingsPathRow">
					<button
						className="settingsActionBtn"
						onClick={handleBrowse}
						title="Escolha a pasta onde o Path of Exile 2 está instalado — o Client.txt é achado sozinho"
					>
						Procurar…
					</button>
					{clientLogPath && (
						<button className="settingsLinkBtn" onClick={handleResetPath} title="Voltar para a pasta achada automaticamente">
							Usar automática
						</button>
					)}
				</div>
				{displayFolder ? (
					<span className="settingsMuted settingsPath" title={effectivePath ?? undefined}>
						{isAutoDetected ? "Achada automaticamente: " : "Escolhida: "}
						{displayFolder}
					</span>
				) : (
					<span className="settingsMuted">
						Não encontrada — clique em Procurar… e escolha a pasta do Path of Exile 2.
					</span>
				)}
			</div>

			{/* Exportar / importar */}
			<div className="settingsDivider" />
			<div className="settingsRow">
				<span className="settingsLabel">Exportar progresso</span>
				<button className="settingsActionBtn" onClick={handleExport}>
					Copiar
				</button>
			</div>
			<div className="settingsRow settingsRow--column">
				<span className="settingsLabel">Importar progresso</span>
				<textarea
					className="settingsTextarea"
					placeholder="Cole aqui o texto exportado…"
					value={importText}
					onChange={(e) => setImportText(e.target.value)}
					rows={3}
					spellCheck={false}
				/>
				<button
					className="settingsActionBtn settingsActionBtn--full"
					onClick={handleImport}
					disabled={!importText.trim()}
				>
					Importar
				</button>
			</div>

			{/* Zerar */}
			<div className="settingsDivider" />
			<div className="settingsRow settingsRow--spaced">
				<button className="settingsDangerBtn" onClick={handleResetCharacter}>
					Zerar "{activeCharacter}"
				</button>
				<button className="settingsDangerBtn settingsDangerBtn--all" onClick={handleResetAll}>
					Zerar tudo
				</button>
			</div>

			{/* Áreas aprendidas */}
			{learnedEntries.length > 0 && (
				<>
					<div className="settingsDivider" />
					<div className="settingsRow settingsRow--column">
						<div className="settingsRow settingsRow--spaced">
							<span className="settingsLabel">Áreas aprendidas ({learnedEntries.length})</span>
							<button
								className="settingsLinkBtn"
								onClick={(e) => {
									e.currentTarget.blur();
									if (confirm("Esquecer todas as áreas aprendidas?")) onClearAllLearned();
								}}
							>
								Esquecer todas
							</button>
						</div>
						<div className="learnedList">
							{learnedEntries.map(([raw, zoneId]) => (
								<div className="learnedRow" key={raw}>
									<code className="learnedRow__raw">{raw}</code>
									<span className="learnedRow__arrow">→</span>
									<span className="learnedRow__name">{zoneLabel(zoneId)}</span>
									<button
										className="learnedRow__delete"
										onClick={(e) => {
											e.currentTarget.blur();
											onDeleteLearned(raw);
										}}
										title="Esquecer"
									>
										Esquecer
									</button>
								</div>
							))}
						</div>
						<span className="settingsMuted">
							Os IDs que já vêm no guia sempre têm prioridade. Se uma área foi aprendida errada, esqueça e
							entre nela de novo.
						</span>
					</div>
				</>
			)}

			{/* Créditos */}
			<div className="settingsDivider" />
			<div className="settingsRow settingsRow--column settingsCredits">
				<span className="settingsLabel">Créditos</span>
				<span className="settingsCredits__line">
					Feito a partir do{" "}
					<a className="settingsLink" href="https://github.com/andreins/ExileXP" target="_blank" rel="noopener noreferrer">
						ExileXP
					</a>
					, de andreins (licença MIT).
				</span>
				<span className="settingsCredits__line">
					Rota baseada no guia{" "}
					<a
						className="settingsLink"
						href="https://domistae.github.io/poe2-leveling/"
						target="_blank"
						rel="noopener noreferrer"
					>
						poe2-leveling
					</a>
					, de Domistae (licença MIT).
				</span>
				<span className="settingsCredits__line">
					IDs, nomes e níveis das áreas:{" "}
					<a className="settingsLink" href="https://github.com/repoe-fork/poe2" target="_blank" rel="noopener noreferrer">
						dados do jogo (RePoE)
					</a>
					. Itens com "?" ainda não foram confirmados por duas fontes.
				</span>
				<span className="settingsCredits__line">
					O app lê o arquivo de log do jogo (Client.txt) neste computador e não envia nada para fora.
				</span>
				<span className="settingsCredits__line" data-testid="ggg-notice">
					Este produto não é afiliado à Grinding Gear Games nem endossado por ela. (This product isn't affiliated with or
					endorsed by Grinding Gear Games in any way.)
				</span>
				<span className="settingsCredits__line">Versão {__APP_VERSION__}</span>
			</div>
		</div>
	);
}
