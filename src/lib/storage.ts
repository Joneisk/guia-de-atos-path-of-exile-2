// Tudo o que o app guarda no localStorage usa este prefixo.
export const STORAGE_PREFIX = "guia-poe2-";

export const KEYS = {
	characters: `${STORAGE_PREFIX}personagens`,
	activeCharacter: `${STORAGE_PREFIX}personagem-ativo`,
	activeAct: `${STORAGE_PREFIX}ato-ativo`,
	autodetect: `${STORAGE_PREFIX}autodetect`,
	autocompleteOnLeave: `${STORAGE_PREFIX}concluir-ao-sair`,
	focusTrack: `${STORAGE_PREFIX}focus-track`,
	clientLogPath: `${STORAGE_PREFIX}client-log-path`,
	learnedAreas: `${STORAGE_PREFIX}areas-aprendidas`,
	learnedNames: `${STORAGE_PREFIX}nomes-aprendidos`,
	warnings: `${STORAGE_PREFIX}avisos`,
	lastPlayer: `${STORAGE_PREFIX}ultimo-personagem-do-log`,
	itemWatch: `${STORAGE_PREFIX}explicar-item`,
	tipsSeen: `${STORAGE_PREFIX}dicas-vistas`,
	displayNames: `${STORAGE_PREFIX}nomes-exibidos`,
	welcomed: `${STORAGE_PREFIX}boas-vindas`,
} as const;

export function progressKey(character: string): string {
	return `${STORAGE_PREFIX}progresso:${character}`;
}

export function zoneByActKey(character: string): string {
	return `${STORAGE_PREFIX}zona-por-ato:${character}`;
}

export function deathsKey(character: string): string {
	return `${STORAGE_PREFIX}mortes:${character}`;
}

export function notesKey(character: string): string {
	return `${STORAGE_PREFIX}notas:${character}`;
}

export function loadJson<T>(key: string, fallback: T): T {
	try {
		const raw = localStorage.getItem(key);
		return raw ? (JSON.parse(raw) as T) : fallback;
	} catch {
		return fallback;
	}
}

// btoa/atob só aceitam latim-1; nomes de personagem podem ter acento.
export function toBase64Utf8(text: string): string {
	let bin = "";
	for (const byte of new TextEncoder().encode(text)) bin += String.fromCharCode(byte);
	return btoa(bin);
}

export function fromBase64Utf8(b64: string): string {
	const bin = atob(b64);
	return new TextDecoder().decode(Uint8Array.from(bin, (c) => c.charCodeAt(0)));
}
