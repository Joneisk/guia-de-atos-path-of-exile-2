import { Component, type ReactNode } from "react";

type Props = { children: ReactNode };
type State = { failed: boolean };

// Se algo quebrar na tela, mostra um aviso com "Recarregar" em vez de deixar
// a caixa em branco por cima do jogo.
export default class ErrorBoundary extends Component<Props, State> {
	state: State = { failed: false };

	static getDerivedStateFromError(): State {
		return { failed: true };
	}

	componentDidCatch(error: unknown) {
		console.error("[overlay] erro na tela:", error);
	}

	render() {
		if (!this.state.failed) return this.props.children;
		return (
			<div className="app appError" role="alert">
				<p>O overlay encontrou um erro.</p>
				<button className="appError__reload" onClick={() => location.reload()}>
					Recarregar
				</button>
			</div>
		);
	}
}
