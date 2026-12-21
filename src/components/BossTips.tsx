import type { BossInfo } from "../data/chefes";

// Ficha curta do chefe, aberta pelo botão "dicas" da tarefa.
export default function BossTips({ info }: { info: BossInfo }) {
	return (
		<div className="bossTips" data-testid="boss-tips">
			<div className="bossTips__dano">Dano: {info.dano}</div>
			<div className="bossTips__title">Antes de entrar</div>
			<ul className="bossTips__list">
				{info.preparo.map((t) => (
					<li key={t}>{t}</li>
				))}
			</ul>
			<div className="bossTips__title">O que mais mata</div>
			<ul className="bossTips__list">
				{info.perigos.map((t) => (
					<li key={t}>{t}</li>
				))}
			</ul>
			<button
				className="settingsLinkBtn"
				onClick={(e) => {
					e.stopPropagation();
					window.overlay?.openUrl(info.fonte);
				}}
				data-always-interactive="true"
			>
				guia completo (inglês)
			</button>
		</div>
	);
}
