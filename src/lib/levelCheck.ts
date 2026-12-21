// Compara o nível do personagem com o da área, para avisar o iniciante que
// está atrasado (morre muito e perde XP) ou adiantado demais (perde XP).
//
// Área acima do personagem: até ⌊3 + nível/16⌋ níveis não há perda de XP (conta
// do Exiled Exchange 2, dados do speedrunner CrimsonCasts). Área abaixo: a XP
// começa a cair logo, mas pouco; usamos a mesma folga só para não encher a
// tela de aviso por uma perda pequena.

export type LevelStatus = { kind: "ok" | "baixo" | "alto"; diff: number };

export function safeRange(playerLevel: number): number {
	return Math.floor(3 + playerLevel / 16);
}

// diff = nível da área − nível do personagem (positivo = área mais forte).
export function levelStatus(playerLevel: number, areaLevel: number): LevelStatus {
	const diff = areaLevel - playerLevel;
	const range = safeRange(playerLevel);
	if (diff > range) return { kind: "baixo", diff };
	if (-diff > range) return { kind: "alto", diff };
	return { kind: "ok", diff };
}
