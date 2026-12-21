import { useState } from "react";
import { glossario, moedas } from "../data/referencia";

type Tab = "moedas" | "termos" | "filtro" | "item" | "notas";
const TABS: { id: Tab; label: string }[] = [
	{ id: "moedas", label: "Moedas" },
	{ id: "termos", label: "Termos" },
	{ id: "filtro", label: "Filtro" },
	{ id: "item", label: "Item" },
	{ id: "notas", label: "Notas" },
];

type Props = {
	character: string;
	itemWatch: "on" | "off";
	onItemWatchChange: (v: "on" | "off") => void;
	notes: { build: string; text: string };
	onNotesChange: (n: { build: string; text: string }) => void;
};

// Consulta rápida para iniciantes. Abre no lugar do guia, como as Configurações.
export default function ReferencePanel({ character, itemWatch, onItemWatchChange, notes, onNotesChange }: Props) {
	const [tab, setTab] = useState<Tab>("moedas");
	const [folderMsg, setFolderMsg] = useState("");

	return (
		<div className="settingsPanel refPanel" data-testid="reference-panel" data-always-interactive="true">
			<div className="refTabs">
				{TABS.map((t) => (
					<button
						key={t.id}
						className={`refTab${tab === t.id ? " refTab--active" : ""}`}
						data-testid={`ref-tab-${t.id}`}
						onClick={(e) => {
							e.currentTarget.blur();
							setTab(t.id);
						}}
					>
						{t.label}
					</button>
				))}
			</div>

			{tab === "moedas" && (
				<div className="refList">
					<span className="settingsMuted">Na campanha: use as baratas, guarde as raras para trocar depois.</span>
					{moedas.map((m) => (
						<div key={m.nome} className="refItem">
							<div className="refItem__name">{m.nome}</div>
							<div className="refItem__text">{m.faz}</div>
							<div className="refItem__hint">{m.campanha}</div>
						</div>
					))}
				</div>
			)}

			{tab === "termos" && (
				<div className="refList">
					{glossario.map((t) => (
						<div key={t.termo} className="refItem">
							<div className="refItem__name">{t.termo}</div>
							<div className="refItem__text">{t.explica}</div>
						</div>
					))}
				</div>
			)}

			{tab === "filtro" && (
				<div className="refList">
					<div className="refItem__text">
						Um filtro de loot esconde o lixo do chão e destaca moedas, runas e gemas. É um recurso oficial do jogo.
					</div>
					<div className="refItem__name">Jeito mais fácil</div>
					<div className="refItem__text">
						No site oficial, siga o filtro do NeverSink com sua conta. Depois, no jogo: Opções → Jogo → Filtro de itens.
					</div>
					<div className="refItem__name">Para personalizar</div>
					<div className="refItem__text">
						O FilterBlade edita o filtro do NeverSink. Para começar, "Regular" ou "Semi-Strict" bastam.
					</div>
					<div className="settingsPathRow">
						<button className="settingsActionBtn" onClick={() => window.overlay?.openUrl("https://www.filterblade.xyz/?game=Poe2")}>
							Abrir FilterBlade
						</button>
						<button
							className="settingsActionBtn"
							onClick={async () => {
								const p = await window.overlay?.openFilterFolder();
								setFolderMsg(p ? "" : "Pasta não encontrada. Abra o jogo uma vez e tente de novo.");
							}}
						>
							Abrir pasta de filtros
						</button>
					</div>
					{folderMsg && <span className="settingsMuted">{folderMsg}</span>}
					<span className="settingsMuted">Arquivo .filter baixado vai em Documentos\My Games\Path of Exile 2.</span>
				</div>
			)}

			{tab === "item" && (
				<div className="refList">
					<label className="settingsCheckLabel">
						<input
							type="checkbox"
							className="settingsCheckbox"
							data-testid="item-watch-toggle"
							checked={itemWatch === "on"}
							onChange={(e) => onItemWatchChange(e.target.checked ? "on" : "off")}
						/>
						<span className="settingsLabel">Explicar item copiado</span>
					</label>
					<div className="refItem__text">
						1. No jogo, passe o mouse sobre um item e aperte <strong>Ctrl+C</strong>.
						<br />
						2. Aperte <strong>Ctrl+Shift+E</strong>: o overlay explica cada modificador em português.
					</div>
					<span className="settingsMuted">
						O app só lê o que você copiou, uma vez a cada Ctrl+Shift+E, como pede a regra da GGG. Ele nunca aperta teclas.
					</span>
				</div>
			)}

			{tab === "notas" && (
				<div className="refList">
					<span className="settingsMuted">Notas de {character}</span>
					<div className="settingsPathRow">
						<input
							className="settingsInput"
							placeholder="Link da build (pobb.in, maxroll, mobalytics...)"
							value={notes.build}
							onChange={(e) => onNotesChange({ ...notes, build: e.target.value })}
						/>
						<button
							className="settingsActionBtn"
							disabled={!/^https:\/\/\S+\.\S+/.test(notes.build.trim())}
							onClick={() => window.overlay?.openUrl(notes.build.trim())}
						>
							Abrir
						</button>
					</div>
					<textarea
						className="settingsTextarea refNotes"
						rows={6}
						placeholder="Gemas que quer pegar, o que comprar, lembretes..."
						value={notes.text}
						onChange={(e) => onNotesChange({ ...notes, text: e.target.value })}
					/>
				</div>
			)}
		</div>
	);
}
