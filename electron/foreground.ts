// Decide se o overlay aparece conforme o programa em primeiro plano.

// Nomes de processo (parte do nome, sem maiúsculas) que contam como o jogo.
const POE_NAMES = ["pathofexile2", "pathofexilesteam", "pathofexile"];

// O próprio overlay em foco também mantém a janela visível (para mexer nas
// Configurações sem ela sumir). O nome vem do próprio .exe, então continua
// certo se o arquivo for renomeado; "electron" cobre o modo de desenvolvimento.
export function selfNamesFor(execPath: string): string[] {
	const file = execPath.split(/[\\/]/).pop() ?? "";
	const name = file.replace(/\.exe$/i, "").trim().toLowerCase();
	return name ? [name, "electron"] : ["electron"];
}

export function shouldShowFor(processName: string, selfNames: string[]): boolean {
	const name = processName.trim().toLowerCase();
	if (!name) return false;
	return POE_NAMES.some((n) => name.includes(n)) || selfNames.some((n) => name.includes(n));
}
