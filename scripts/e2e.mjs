// Teste ponta a ponta do overlay (Playwright + Electron).
//
// Uso (Linux, sem tela):
// (precisa do xdotool, que aperta o atalho de verdade)
//   npm run build && xvfb-run -a -s "-screen 0 1280x1024x24" node scripts/e2e.mjs
// Com E2E_SCALE=2 as imagens saem em alta resolução.
//
// Abre o app de verdade com um Client.txt falso, escreve linhas de log nele
// e confere o que o overlay mostra. As imagens vão para e2e-out/.

import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const { _electron } = require("playwright");

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outDir = path.join(root, "e2e-out");
fs.mkdirSync(outDir, { recursive: true });

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "guia-poe2-e2e-"));
const logPath = path.join(tmp, "logs", "Client.txt");
fs.mkdirSync(path.dirname(logPath), { recursive: true });
fs.writeFileSync(logPath, "");

let seq = 0;
function appendLog(body) {
	seq += 1;
	const line = `2026/12/20 10:00:${String(seq).padStart(2, "0")} 1234567 abcdef [INFO Client 4242] ${body}\r\n`;
	fs.appendFileSync(logPath, line);
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let failures = 0;
function check(ok, msg) {
	console.log(`${ok ? "ok  " : "FALHOU"} ${msg}`);
	if (!ok) failures += 1;
}

const app = await _electron.launch({
	// O Playwright fica fora do projeto; o Electron é o do projeto.
	executablePath: require("electron"),
	// E2E_SCALE=2 tira as imagens em alta resolução (a lógica do teste não muda).
	args: process.env.E2E_SCALE ? [`--force-device-scale-factor=${process.env.E2E_SCALE}`, "."] : ["."],
	cwd: root,
	// Pasta de dados própria: não mistura com nada que já exista na máquina.
	env: { ...process.env, NODE_ENV: "production", XDG_CONFIG_HOME: path.join(tmp, "config") },
});

// Saída do processo principal: mostra quando a leitura do log recomeça.
const mainOut = [];
app.process().stdout.on("data", (d) => mainOut.push(String(d)));
const tailRestarts = () => mainOut.join("").split("[clientLogTail] no path").length - 1;

try {
	const page = await app.firstWindow();
	await page.waitForLoadState("domcontentloaded");
	await page.evaluate((p) => {
		localStorage.setItem("guia-poe2-client-log-path", p);
		localStorage.setItem("guia-poe2-focus-track", "off");
	}, logPath);
	await page.reload();
	await page.waitForLoadState("domcontentloaded");

	const title = page.getByTestId("zone-title");
	await title.waitFor({ timeout: 10_000 });
	const startTitle = (await title.textContent())?.trim();
	check(startTitle === "The Riverbank", `começa em The Riverbank (veio: ${startTitle})`);

	// 1) Só a linha de ID (cliente em português não traz nome em inglês).
	appendLog('Generating level 1 area "G1_town" with seed 1');
	try {
		await page.waitForFunction(
			() => document.querySelector('[data-testid="zone-title"]')?.textContent?.trim() === "Clearfell Encampment",
			null,
			{ timeout: 5_000 }
		);
		check(true, "linha de ID G1_town → Clearfell Encampment");
	} catch {
		check(false, `linha de ID G1_town → Clearfell Encampment (ficou: ${(await title.textContent())?.trim()})`);
	}

	// 2) Nome conhecido, depois da janela de 5 s → troca pelo nome.
	await sleep(5_500);
	appendLog("[SCENE] Set Source [Clearfell]");
	try {
		await page.waitForFunction(
			() => document.querySelector('[data-testid="zone-title"]')?.textContent?.trim() === "Clearfell",
			null,
			{ timeout: 5_000 }
		);
		check(true, "nome [SCENE] Clearfell → Clearfell");
	} catch {
		check(false, `nome [SCENE] Clearfell → Clearfell (ficou: ${(await title.textContent())?.trim()})`);
	}

	// 3) Nome que não existe → fica onde está.
	appendLog("[SCENE] Set Source [Nome Que Não Existe]");
	await sleep(2_500);
	check((await title.textContent())?.trim() === "Clearfell", "nome desconhecido não troca a área");

	// 4) Esconderijo → fica onde está, sem aviso (esconderijo nunca vira área do guia).
	appendLog('Generating level 1 area "HideoutFelled" with seed 2');
	await sleep(2_500);
	const banner = page.getByTestId("learn-banner");
	check(!(await banner.isVisible()), "esconderijo não mostra aviso de área desconhecida");
	check((await title.textContent())?.trim() === "Clearfell", "esconderijo não troca a área");

	// 4b) ID desconhecido da campanha → fica onde está e oferece aprender.
	appendLog('Generating level 1 area "G9_99" with seed 3');
	try {
		await banner.waitFor({ timeout: 5_000 });
		check(true, "aviso de área desconhecida aparece");
	} catch {
		check(false, "aviso de área desconhecida aparece");
	}
	check((await title.textContent())?.trim() === "Clearfell", "ID desconhecido não troca a área");

	// Anterior/Próxima só folheiam o guia: não ensinam o ID.
	await page.getByTestId("zone-next").click();
	await sleep(300);
	check(await banner.isVisible(), "Próxima não ensina a área desconhecida");
	await page.getByTestId("zone-prev").click();
	await sleep(300);
	// Fecha o aviso antes de navegar (clicar num ponto com o aviso aberto ensina o ID).
	if (await banner.isVisible()) await page.getByTestId("learn-banner-close").click();

	// 5) Largura da janela.
	const [width] = await app.evaluate(({ BrowserWindow }) => BrowserWindow.getAllWindows()[0].getSize());
	check(width === 320, `janela com 320 px de largura (veio: ${width})`);

	// 6) Textos em português.
	const body = (await page.textContent("body")) ?? "";
	for (const t of ["Próxima", "Anterior", "Concluir área", "Bônus permanentes"]) {
		check(body.includes(t), `texto "${t}" na tela`);
	}

	await page.screenshot({ path: path.join(outDir, "e2e-ato1.png") });

	// 7) Passa por todas as áreas: nada pode sair da caixa; acha a que tem mais opcionais.
	let best = { act: "", dot: 0, count: -1, name: "" };
	const tabs = page.locator('[data-testid^="act-tab-"]');
	const tabCount = await tabs.count();
	check(tabCount === 6, `6 abas de ato (veio: ${tabCount})`);
	let overflowZones = [];
	for (let a = 0; a < tabCount; a++) {
		const tab = tabs.nth(a);
		const actKey = await tab.getAttribute("data-testid");
		await tab.click();
		const dots = page.getByTestId("zone-dot");
		const n = await dots.count();
		for (let i = 0; i < n; i++) {
			await dots.nth(i).click();
			const info = await page.evaluate(() => {
				const card = document.querySelector('[data-testid="zone-card"]');
				const cardRight = card ? card.getBoundingClientRect().right : window.innerWidth;
				let out = false;
				for (const el of document.querySelectorAll('[data-testid="zone-card"] *')) {
					const r = el.getBoundingClientRect();
					if (r.width > 0 && r.right > cardRight + 0.5) out = true;
				}
				const scroll = document.scrollingElement;
				return {
					name: document.querySelector('[data-testid="zone-title"]')?.textContent?.trim() ?? "",
					optionals: document.querySelectorAll('[data-testid="optional-task"]').length,
					overflow: out || (scroll ? scroll.scrollWidth > window.innerWidth : false),
				};
			});
			if (info.overflow) overflowZones.push(`${actKey}:${info.name}`);
			if (info.optionals > best.count) best = { act: actKey, dot: i, count: info.optionals, name: info.name };
		}
	}
	check(overflowZones.length === 0, `nada sai da caixa de 320 px${overflowZones.length ? ` (estoura: ${overflowZones.join(", ")})` : ""}`);
	check(best.count > 0, `zona com mais opcionais: ${best.name} (${best.count})`);

	await page.getByTestId(best.act).click();
	await page.getByTestId("zone-dot").nth(best.dot).click();
	await sleep(300);
	await page.screenshot({ path: path.join(outDir, "e2e-maior-zona.png"), fullPage: true });

	// 8) Mouse parado sobre um ponto que não existe no ato seguinte: o overlay não pode quebrar.
	await page.getByTestId("act-tab-ato3").click();
	const dots3 = page.getByTestId("zone-dot");
	await dots3.nth((await dots3.count()) - 1).hover();
	appendLog('Generating level 1 area "G4_town" with seed 4');
	try {
		await page.waitForFunction(
			() => /Kingsmarch/.test(document.querySelector('[data-testid="zone-title"]')?.textContent ?? ""),
			null,
			{ timeout: 5_000 }
		);
		check(true, "mouse sobre um ponto e troca de ato pelo log: overlay continua de pé");
	} catch {
		check(false, "mouse sobre um ponto e troca de ato pelo log: overlay continua de pé");
	}
	await page.mouse.move(0, 0);

	// Fecha o aviso da troca de ato (a volta do Ato 1 para o Ato 4 acima).
	if (await page.getByTestId("notice-bar").isVisible()) await page.locator('[data-testid="notice-bar"] button').click();

	// 8b) Nível do personagem fora da faixa → aviso pequeno no cabeçalho.
	appendLog(": Joneisk (Monk) is now level 20");
	appendLog('Generating level 34 area "G4_3_1" with seed 5');
	appendLog("[SCENE] Set Source [Ilha Whakapanu]");
	const levelChip = page.getByTestId("level-warning");
	try {
		await levelChip.waitFor({ timeout: 5_000 });
		const txt = (await levelChip.textContent())?.trim();
		check(txt === "Nv 20 · área 34", `aviso de nível aparece (veio: ${txt})`);
		await page.screenshot({ path: path.join(outDir, "e2e-nivel.png") });
	} catch {
		check(false, "aviso de nível aparece");
	}

	// 8c) Morte do personagem conta na área atual; morte de outro jogador não.
	appendLog(": Fulano has been slain.");
	appendLog(": Joneisk has been slain.");
	try {
		await page.getByTestId("zone-deaths").waitFor({ timeout: 5_000 });
		const txt = (await page.getByTestId("zone-deaths").textContent())?.trim();
		check(txt === "☠ 1", `contador de mortes da área (veio: ${txt})`);
	} catch {
		check(false, "contador de mortes da área aparece");
	}

	// 8d) Linha escrita em duas partes (o jogo grava aos poucos) e opcional VALE
	// esquecido na área que ficou para trás → aviso curto.
	appendLog(": Joneisk (Monk) is now level 33");
	seq += 1;
	const half = `2026/12/20 10:00:${String(seq).padStart(2, "0")} 1234567 abcdef [INFO Client 4242] Generating level 35 ar`;
	fs.appendFileSync(logPath, half);
	await sleep(1_200);
	fs.appendFileSync(logPath, 'ea "G4_3_2" with seed 6\r\n');
	try {
		await page.waitForFunction(
			() => document.querySelector('[data-testid="zone-title"]')?.textContent?.trim() === "Singing Caverns",
			null,
			{ timeout: 5_000 }
		);
		await page.getByTestId("notice-bar").waitFor({ timeout: 2_000 });
		const txt = (await page.getByTestId("notice-bar").textContent()) ?? "";
		check(/Ficou para trás/.test(txt) && /Great White One/.test(txt), `aviso de bônus esquecido (veio: ${txt.trim()})`);
	} catch {
		check(false, "linha em duas partes troca a área e mostra o aviso de bônus esquecido");
	}
	check(!(await levelChip.isVisible()), "nível dentro da faixa some o aviso de nível");
	await page.screenshot({ path: path.join(outDir, "e2e-avisos.png") });

	// 8e) Nome aprendido do log (cliente em português) aparece no guia.
	await page.getByTestId("zone-prev").click();
	await sleep(300);
	const ptTitle = (await title.textContent())?.trim();
	check(ptTitle === "Ilha Whakapanu", `nome em português aprendido do log (veio: ${ptTitle})`);
	await page.getByTestId("zone-next").click();

	// 8f) Ficha do chefe de ato: botão "dicas" abre e fecha.
	await page.getByTestId("act-tab-ato1").click();
	const dots1 = page.getByTestId("zone-dot");
	const tipsBtn = page.getByTestId("boss-tips-button");
	for (let i = (await dots1.count()) - 1; i >= 0; i--) {
		await dots1.nth(i).click();
		if ((await tipsBtn.count()) > 0) break;
	}
	check((await tipsBtn.count()) === 1, "chefe do Ato 1 tem botão de dicas");
	await tipsBtn.click();
	check(await page.getByTestId("boss-tips").isVisible(), "ficha do Geonor abre");
	await page.screenshot({ path: path.join(outDir, "e2e-chefe.png") });
	await tipsBtn.click();
	check(!(await page.getByTestId("boss-tips").isVisible()), "ficha fecha no segundo clique");

	// 8g) Referência: abas e explicador de item (Ctrl+C do jogador simulado).
	await page.getByTestId("reference-button").click();
	check(await page.getByTestId("reference-panel").isVisible(), "painel de referência abre");
	for (const t of ["termos", "filtro", "notas", "item"]) await page.getByTestId(`ref-tab-${t}`).click();
	await page.screenshot({ path: path.join(outDir, "e2e-referencia.png") });
	await app.evaluate(({ clipboard }) => clipboard.writeText("Item Class: Boots\nRarity: Rare\nAntes\n--------\n+10 to maximum Life"));
	await page.getByTestId("item-watch-toggle").check();
	await app.evaluate(({ clipboard }) =>
		clipboard.writeText(
			"Item Class: Boots\nRarity: Rare\nDoom Stride\nLeather Shoes\n--------\n+38 to maximum Life\n+21% to Fire Resistance\n20% increased Movement Speed"
		)
	);
	// Política da GGG: uma leitura por tecla. Copiar sozinho não pode mostrar nada.
	await sleep(1_500);
	check(!(await page.getByTestId("item-panel").isVisible()), "item copiado NÃO é lido sem o atalho");
	check(
		await app.evaluate(({ globalShortcut }) => globalShortcut.isRegistered("CommandOrControl+Shift+E")),
		"atalho Ctrl+Shift+E registrado com a opção ligada"
	);
	execFileSync("xdotool", ["key", "ctrl+shift+e"]); // tecla de verdade (precisa do xdotool)
	try {
		await page.getByTestId("item-panel").waitFor({ timeout: 3_000 });
		const v = (await page.getByTestId("item-verdict").textContent())?.trim();
		check(v === "Muito bom para a campanha", `item copiado é explicado (veio: ${v})`);
	} catch {
		check(false, "item copiado é explicado");
	}
	await page.getByTestId("reference-button").click();
	await page.screenshot({ path: path.join(outDir, "e2e-item.png") });
	await page.getByTestId("reference-button").click();
	await page.getByTestId("ref-tab-item").click();
	await page.getByTestId("item-watch-toggle").uncheck();
	await sleep(300);
	check(
		!(await app.evaluate(({ globalShortcut }) => globalShortcut.isRegistered("CommandOrControl+Shift+E"))),
		"desligar a opção solta o atalho"
	);
	await page.getByTestId("reference-button").click();

	// 8h) Personagem novo: o nível do anterior não pode aparecer.
	appendLog(": Joneisk (Monk) is now level 60");
	appendLog('Generating level 47 area "G4_3_2" with seed 8');
	await page.getByTestId("level-warning").waitFor({ timeout: 5_000 });
	appendLog('Generating level 1 area "G1_1" with seed 9');
	await sleep(1_500);
	check(!(await page.getByTestId("level-warning").isVisible()), "personagem novo não herda o nível do anterior");

	// 8i) Aviso de não afiliação à GGG visível nas Configurações.
	await page.getByTestId("settings-button").click();
	check(await page.getByTestId("ggg-notice").isVisible(), "aviso de não afiliação à GGG aparece");
	await page.getByTestId("settings-button").click();

	// 9) Sem pasta salva (achada sozinha), o app ainda pede a releitura do log ao abrir.
	const restartsBefore = tailRestarts();
	await page.evaluate(() => localStorage.removeItem("guia-poe2-client-log-path"));
	await page.reload();
	await page.waitForLoadState("domcontentloaded");
	await title.waitFor({ timeout: 10_000 });
	await sleep(1_500);
	check(tailRestarts() > restartsBefore, "sem pasta salva, a leitura do log recomeça ao abrir");
} finally {
	await app.close();
	fs.rmSync(tmp, { recursive: true, force: true });
}

if (failures > 0) {
	console.log(`\n${failures} verificação(ões) falharam`);
	process.exit(1);
}
console.log("\ne2e: tudo certo");
