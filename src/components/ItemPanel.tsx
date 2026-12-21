import { itemVerdict, type ParsedItem } from "../lib/itemParse";

type Props = { item: ParsedItem; onClose: () => void };

const PESO_LABEL = { alta: "importa", media: "ajuda", baixa: "pouco" } as const;

// Explicação do item que o jogador copiou com Ctrl+C.
export default function ItemPanel({ item, onClose }: Props) {
	return (
		<div className="itemPanel" data-testid="item-panel" data-always-interactive="true">
			<div className="itemPanel__head">
				<div>
					<div className="itemPanel__name">{item.nome || item.classe}</div>
					<div className="itemPanel__meta">
						{item.classe} · {item.raridade}
						{item.corrompido ? " · corrompido" : ""}
					</div>
				</div>
				<button className="learnBanner__close" onClick={onClose} title="Fechar">
					✕
				</button>
			</div>
			<div className="itemPanel__verdict" data-testid="item-verdict">
				{itemVerdict(item)}
			</div>
			<ul className="itemPanel__mods">
				{item.mods.map((m, i) => (
					<li key={i} className={`itemMod itemMod--${m.info?.peso ?? "nada"}`}>
						<span className="itemMod__line">{m.linha}</span>
						{m.info ? (
							<span className="itemMod__explain">
								<b>{PESO_LABEL[m.info.peso]}</b> · {m.info.explica}
							</span>
						) : (
							<span className="itemMod__explain">sem explicação ainda</span>
						)}
					</li>
				))}
			</ul>
		</div>
	);
}
