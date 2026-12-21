// Explicador de item: lê a área de transferência UMA vez por vez que o jogador
// aperta o atalho, e só com a opção ligada.
//
// Isto segue a política da GGG para programas de terceiros
// (pathofexile.com/developer/docs, seção de políticas): a área de transferência
// só pode ser lida uma vez por tecla apertada à mão. Por isso NÃO existe aqui
// timer nem leitura contínua. Não troque isto por uma leitura automática.
export const ITEM_SHORTCUT = "CommandOrControl+Shift+E";

export type ItemReaderDeps = {
	register: (accelerator: string, onPress: () => void) => boolean;
	unregister: (accelerator: string) => void;
	readText: () => string;
	send: (text: string) => void;
};

export function createItemReader(deps: ItemReaderDeps) {
	let enabled = false;

	function onPress() {
		let text: string;
		try {
			text = deps.readText();
		} catch {
			text = "";
		}
		deps.send(text);
	}

	return {
		// Devolve false se outro programa já usa o atalho.
		setEnabled(on: boolean): boolean {
			if (on === enabled) return true;
			if (on) {
				enabled = deps.register(ITEM_SHORTCUT, onPress);
				return enabled;
			}
			deps.unregister(ITEM_SHORTCUT);
			enabled = false;
			return true;
		},
	};
}
