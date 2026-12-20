# Guia de Campanha PoE2 1.0 — Plano de Implementação

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Transformar o código do ExileXP num overlay pequeno, em PT-BR, que mostra a rota rápida dos 6 atos da 1.0 e todos os opcionais de cada área com o que eles dão.

**Architecture:** O app Electron do ExileXP continua igual na parte de janela (sempre no topo, clique que atravessa, some sem foco, leitura do `Client.txt`). A leitura do log passa a mandar o **ID interno da área** para a interface, que resolve a área pelo ID (vale em qualquer idioma do jogo) e, de reserva, pelo nome em inglês ou português. Os dados da campanha são reescritos do zero num formato novo, validado por teste.

**Tech Stack:** Electron 42, React 19, Vite 8, TypeScript 6, Vitest (novo), electron-builder (`--win portable`), Playwright (`_electron`) + `xvfb-run` para o teste ponta a ponta.

**Spec:** `docs/superpowers/specs/2026-12-20-overlay-campanha-design.md`

## Global Constraints

- Windows 10/11 x64. O app só lê `logs/Client.txt`; nunca lê a memória do jogo nem envia teclas/cliques ao jogo.
- Todo texto visível ao usuário em português do Brasil.
- Versão do jogo: 1.0 — **6 atos, sem Interlúdios**.
- Janela com **320 px** de largura; altura ajusta ao conteúdo (como hoje).
- Todo opcional mostra o que dá (recompensa) e uma marca **vale / pule**.
- Fato com menos de duas fontes concordando leva `unconfirmed: true`.
- Manter a licença MIT e o crédito ao ExileXP (andreins) no `LICENSE` e no `README.md`.
- Mensagens de commit terminam com:
  ```
  Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>
  Claude-Session: https://claude.ai/code/session_0131Ctmsa4aDpXJFPUSVP3DM
  ```

## Review Focus

1. **Jogo em português:** o log traz o nome da área traduzido; a área tem que ser achada pelo ID interno mesmo sem nome conhecido. (Testes: Task 2 `parseLogLine` linha PT e `resolveAreaId`; Task 6 e2e só com linha de ID.)
2. **Área desconhecida** (esconderijo, área nova da 1.0 sem ID nos dados): o overlay fica onde está e oferece aprender; nunca pula para outra área. (Testes: Task 2 `resolveAreaId` → `[]`; Task 6 e2e com `HideoutFelled`.)
3. **Cidade visitada duas vezes** (mesmo ID em duas zonas): vai para a próxima ainda não concluída. (Testes: Task 1 validador aceita ID repetido só com mesmo nome; Task 2 `pickHit`.)
4. **Acentos e maiúsculas** nos nomes ("Cemitério", "CEMITERIO"): resolvem para a mesma zona. (Teste: Task 2 `normalizeName`.)
5. **Texto longo estourando a caixa de 320 px.** (Testes: Task 1 limites de tamanho no validador; Task 7 screenshot da zona com mais opcionais.)

---

### Task 1: Formato novo dos dados + validador + Vitest

**Files:**
- Create: `src/types/campaign.ts`
- Create: `src/lib/validateGuide.ts`
- Test: `src/lib/validateGuide.test.ts`
- Modify: `package.json` (devDependency `vitest`, script `"test": "vitest run"`)

**Interfaces:**
- Produces (`src/types/campaign.ts`):
  ```ts
  export type ActId = "ato1" | "ato2" | "ato3" | "ato4" | "ato5" | "ato6";
  export type RewardKind = "perm" | "gema" | "item" | "outro";
  export type Reward = { text: string; kind: RewardKind };
  export type Verdict = "vale" | "pule";
  export type Task = {
    id: string;              // único no guia todo, ex. "ato1-margem-boss-miller"
    text: string;            // PT-BR; marcações {npc:X} {boss:X} {loc:X} {item:X}
    kind: "principal" | "opcional";
    boss?: boolean;
    rewards?: Reward[];
    verdict?: Verdict;       // obrigatório quando kind === "opcional"
    unconfirmed?: boolean;
    note?: string;           // dica curta PT-BR
  };
  export type Zone = {
    id: string;              // slug único no guia todo
    name: string;            // nome no cliente em inglês
    namePt?: string;         // nome oficial PT-BR, se uma fonte tiver
    areaIds: string[];       // IDs internos; inclui sub-áreas laterais; [] se desconhecido
    level?: string;          // "1" ou "2-3"
    town?: boolean;
    waypoint?: boolean;
    route?: string;          // dica de caminho PT-BR, uma linha
    tasks: Task[];
  };
  export type Act = { id: ActId; label: string; title: string; zones: Zone[] };
  ```
- Produces (`src/lib/validateGuide.ts`): `validateGuide(acts: Act[]): string[]` — lista de erros, vazia se ok. Mensagens exatas:
  - `zona duplicada: <zone.id>`
  - `tarefa duplicada: <task.id>`
  - `areaId em zonas com nomes diferentes: <areaId>`
  - `areaId inválido: <areaId>` (fora de `/^[A-Za-z0-9_]+$/`)
  - `opcional sem veredito: <task.id>`
  - `opcional sem recompensa: <task.id>`
  - `nível inválido: <zone.id>` (fora de `/^\d+(-\d+)?$/`)
  - `marcação inválida: <task.id>` (qualquer `{` ou `}` fora de um token `{npc|boss|loc|item:...}` válido)
  - `texto longo: <task.id>` (texto sem as chaves e o prefixo `tipo:` com mais de 70 caracteres)
  - `rota longa: <zone.id>` (`route` com mais de 100 caracteres)
  - `ato sem boss principal: <act.id>` (nenhuma tarefa `kind: "principal"` com `boss: true`)

- [ ] **Step 1: Instalar o Vitest** — `npm install` e depois `npm install -D vitest`; adicionar `"test": "vitest run"` em `scripts`. Esperado: `npx vitest --version` imprime a versão.

- [ ] **Step 2: Escrever os testes que falham** (`src/lib/validateGuide.test.ts`), com um ato de exemplo válido (`fixtureAct()`: 2 zonas, uma com boss principal e um opcional com `verdict: "vale"` e recompensa `perm`) e um teste por regra:

  ```ts
  it("aceita um guia válido", () => expect(validateGuide([fixtureAct()])).toEqual([]));
  it("acusa zona duplicada", () => /* duas zonas id "z1" */ expect(errs).toContain("zona duplicada: z1"));
  it("acusa tarefa duplicada", () => expect(errs).toContain("tarefa duplicada: t1"));
  it("aceita areaId repetido com o mesmo nome (cidade revisitada)", () => expect(errs).toEqual([]));
  it("acusa areaId repetido com nomes diferentes", () => expect(errs).toContain("areaId em zonas com nomes diferentes: G1_1"));
  it("acusa areaId inválido", () => /* "G1 1" */ expect(errs).toContain("areaId inválido: G1 1"));
  it("acusa opcional sem veredito", () => expect(errs).toContain("opcional sem veredito: t2"));
  it("acusa opcional sem recompensa", () => expect(errs).toContain("opcional sem recompensa: t2"));
  it("acusa nível inválido", () => /* "2 a 3" */ expect(errs).toContain("nível inválido: z1"));
  it("acusa marcação inválida", () => /* "Mate {boss:Miller" */ expect(errs).toContain("marcação inválida: t1"));
  it("conta 70 caracteres sem as marcações", () => /* "{boss:" + 70 letras + "}" passa; 71 letras falha */);
  it("acusa rota longa", () => /* 101 caracteres */ expect(errs).toContain("rota longa: z1"));
  it("acusa ato sem boss principal", () => expect(errs).toContain("ato sem boss principal: ato1"));
  ```

- [ ] **Step 3: Rodar e ver falhar** — `npx vitest run src/lib/validateGuide.test.ts`. Esperado: FAIL (`validateGuide` não existe).

- [ ] **Step 4: Implementar** `src/types/campaign.ts` e `validateGuide(acts: Act[]): string[]` em `src/lib/validateGuide.ts`.

- [ ] **Step 5: Rodar e ver passar** — `npx vitest run`. Esperado: todos PASS. Também `npm run build` continua passando (o app antigo não foi tocado).

- [ ] **Step 6: Commit** — `git add package.json package-lock.json src/types/campaign.ts src/lib/validateGuide.ts src/lib/validateGuide.test.ts` e commit "Formato dos dados da campanha 1.0 e validador".

---

### Task 2: Leitura do log e resolução da área (lógica pura)

**Files:**
- Create: `electron/logLine.ts`, Test: `electron/logLine.test.ts`
- Create: `src/lib/zoneResolve.ts`, Test: `src/lib/zoneResolve.test.ts`
- Create: `src/lib/permSummary.ts`, Test: `src/lib/permSummary.test.ts`
- Modify: `electron/tsconfig.json` (`"exclude": ["./**/*.test.ts"]`, para o teste não ir para `dist-electron` nem para o .exe)

**Interfaces:**
- Consumes: `Act`, `ActId`, `Zone` de `src/types/campaign.ts` (Task 1).
- Produces (`electron/logLine.ts`):
  ```ts
  export type LogEvent =
    | { type: "area"; id: string }
    | { type: "name"; name: string }
    | { type: "scene-cleared"; kind: string };
  export function parseLogLine(line: string): LogEvent | null;
  ```
  Padrões, nesta ordem: `/Generating level \d+ area "([^"]+)"/` → `area`; `/\[SCENE\] Set Source \[(.+?)\]/` → `scene-cleared` se o valor for `(null)` ou `(unknown)`, senão `name`; `/You have entered ([^.\r\n]+?)\./` → `name`; `/Você entrou em ([^.\r\n]+?)\./` → `name` (frase PT não confirmada; é só reserva).
- Produces (`src/lib/zoneResolve.ts`):
  ```ts
  export type ZoneHit = { actId: ActId; zoneIndex: number };
  export type ZoneIndex = {
    byAreaId: Map<string, ZoneHit[]>;
    byName: Map<string, ZoneHit[]>;   // chaves de name E namePt, normalizadas
    byZoneId: Map<string, ZoneHit>;
  };
  export function normalizeName(s: string): string;  // NFD sem acentos, minúsculas, só [a-z0-9]
  export function buildZoneIndex(acts: Act[]): ZoneIndex;
  export function resolveAreaId(index: ZoneIndex, learned: Record<string, string /* zone.id */>, rawId: string): ZoneHit[];
  export function resolveName(index: ZoneIndex, name: string): ZoneHit[];
  export function pickHit(candidates: ZoneHit[], current: ZoneHit, isZoneDone: (h: ZoneHit) => boolean): ZoneHit | null;
  ```
  `resolveAreaId` olha primeiro os dados (`byAreaId`) e depois o mapa aprendido. `pickHit` é a regra que hoje está em `switchToZoneByName` (`src/App.tsx`): prefere candidatos do ato atual; entre eles, os de índice ≥ atual; entre esses, o primeiro não concluído; senão o primeiro do grupo. Lista vazia → `null`.
- Produces (`src/lib/permSummary.ts`): `permSummary(act: Act, completed: Record<string, boolean>): { done: number; total: number }` — conta tarefas com alguma recompensa `kind: "perm"`.

- [ ] **Step 1: Testes que falham** — `electron/logLine.test.ts`:
  ```ts
  expect(parseLogLine('2026/12/20 10:00:00 1 abc [DEBUG Client 99] Generating level 1 area "G1_1" with seed 7')).toEqual({ type: "area", id: "G1_1" });
  expect(parseLogLine("... [INFO Client 99] [SCENE] Set Source [Riverbank]")).toEqual({ type: "name", name: "Riverbank" });
  expect(parseLogLine("... [SCENE] Set Source [(null)]")).toEqual({ type: "scene-cleared", kind: "(null)" });
  expect(parseLogLine("... : You have entered Clearfell Encampment.")).toEqual({ type: "name", name: "Clearfell Encampment" });
  expect(parseLogLine("... : Você entrou em Margem do Rio.")).toEqual({ type: "name", name: "Margem do Rio" });
  expect(parseLogLine("... qualquer outra coisa")).toBeNull();
  ```
  `src/lib/zoneResolve.test.ts` (fixture: ato1 com zonas `margem` {name "Riverbank", namePt "Margem do Rio", areaIds ["G1_1"]}, `acampamento` {name "Clearfell Encampment", areaIds ["G1_town"]}, `cemiterio` {name "Cemetery of the Eternals", namePt "Cemitério dos Eternos", areaIds ["G1_7","G1_8"]}, e uma segunda `acampamento-volta` com o mesmo name e areaIds ["G1_town"]):
  ```ts
  expect(normalizeName("Cemitério dos Eternos")).toBe("cemiteriodoseternos");
  expect(normalizeName("CEMITERIO dos eternos")).toBe("cemiteriodoseternos");
  expect(resolveAreaId(idx, {}, "G1_1")).toEqual([{ actId: "ato1", zoneIndex: 0 }]);
  expect(resolveAreaId(idx, {}, "G1_8")).toEqual([{ actId: "ato1", zoneIndex: 2 }]);   // sub-área → zona-mãe
  expect(resolveAreaId(idx, {}, "HideoutFelled")).toEqual([]);
  expect(resolveAreaId(idx, { G9_99: "cemiterio" }, "G9_99")).toEqual([{ actId: "ato1", zoneIndex: 2 }]);
  expect(resolveName(idx, "Margem do Rio")).toEqual(resolveName(idx, "Riverbank"));
  expect(resolveName(idx, "Cemiterio dos Eternos")).toEqual([{ actId: "ato1", zoneIndex: 2 }]);
  // pickHit — cidade revisitada (índices 1 e 3), jogador no índice 2:
  expect(pickHit([h1, h3], { actId: "ato1", zoneIndex: 2 }, () => false)).toEqual(h3);
  // jogador no índice 0, índice 1 já concluído:
  expect(pickHit([h1, h3], { actId: "ato1", zoneIndex: 0 }, (h) => h.zoneIndex === 1)).toEqual(h3);
  expect(pickHit([], { actId: "ato1", zoneIndex: 0 }, () => false)).toBeNull();
  ```
  `src/lib/permSummary.test.ts`: ato com 3 tarefas `perm` e 1 `gema`; com uma `perm` concluída → `{ done: 1, total: 3 }`.

- [ ] **Step 2: Rodar e ver falhar** — `npx vitest run`. Esperado: FAIL (módulos não existem).

- [ ] **Step 3: Implementar** as três funções/módulos acima com as assinaturas exatas.

- [ ] **Step 4: Rodar e ver passar** — `npx vitest run`. Esperado: todos PASS.

- [ ] **Step 5: Commit** — "Leitura do log por ID e resolução de área".

---

### Tasks 3, 4 e 5: Dados da campanha (Atos 1–2, 3–4, 5–6)

Uma task por par de atos; as três seguem os mesmos passos. Task 3 = Atos 1 e 2, Task 4 = Atos 3 e 4, Task 5 = Atos 5 e 6.

**Files (por ato N):**
- Create: `docs/pesquisa/ato-N.md` (anotações com a fonte de cada fato)
- Create: `src/data/campanha/atoN.ts` (exporta `default` do tipo `Act`)
- Create/Modify: `src/data/campanha/index.ts` — `export const campaign: Act[] = [ato1, ...]` com os atos prontos até aqui
- Test: `src/data/campanha/campanha.test.ts` (criado na Task 3, estendido nas outras)

**Interfaces:**
- Consumes: `Act`, `Zone`, `Task` (Task 1); `validateGuide` (Task 1).
- Produces: `campaign: Act[]` em `src/data/campanha/index.ts`, na ordem ato1…ato6 (completo ao fim da Task 5).

**Fontes** (ler com o agente `web-fetch`; anotar a URL de cada fato):
- Zonas, bosses e níveis dos 6 atos: https://outputlag.com/guides/path-of-exile-2-1-0-campaign-acts-zones-bosses/
- Rota rápida e níveis alvo: https://outputlag.com/guides/path-of-exile-2-1-0-leveling-guide-level-fast/
- Bônus permanentes Atos 1–6: https://guidesofexile.com/poe2/kampagne
- Atos 5–6, bônus perdíveis: https://note.com/poe2note/n/n83b982a9046d?hl=en
- Atos 5–6, rota/bosses/recompensas: https://gamingcy.com/blog/poe-2-act-5-act-6-walkthrough
- IDs internos (campo "Id:" das páginas de área) e nomes PT-BR (versão em português do site, se existir): https://poe2db.tw
- Base dos Atos 1–4 (versão 0.5, conferir contra a 1.0): `src/data/acts/act1.ts`…`act4.ts` e o mapa `INTERNAL_TO_DISPLAY` em `electron/clientLogTail.ts`; rota genérica em https://domistae.github.io/poe2-leveling/ (se atualizada para a 1.0).

**Regras de conteúdo:**
- Zonas na ordem em que a rota rápida as visita. Cidade revisitada vira outra zona com o mesmo `name` e `areaIds`.
- Área lateral (caverna, tumba, arena de boss opcional) **não** vira zona: o ID dela entra nos `areaIds` da zona-mãe e o conteúdo vira tarefa opcional nela.
- `verdict: "vale"` quando dá bônus permanente (vida, resistência, espírito, pontos de passiva, pontos de weapon set) ou fica no caminho; `"pule"` quando é desvio só por gema, item ou XP.
- `unconfirmed: true` quando menos de duas fontes concordam; a divergência fica anotada em `docs/pesquisa/ato-N.md`.
- ID interno não achado → `areaIds: []` (o app aprende no primeiro clique) e uma linha "ID não encontrado" nas anotações.
- `namePt` só com fonte; nunca traduzir nome próprio por conta própria.
- Textos curtos e diretos em PT-BR (o validador barra > 70 caracteres).

- [ ] **Step 1: Pesquisar** — ler as fontes e escrever `docs/pesquisa/ato-N.md` para cada ato da task: uma tabela por zona com nome EN/PT, IDs, nível, obrigatórios, opcionais + recompensa, fontes, divergências.

- [ ] **Step 2: Teste que falha** — em `src/data/campanha/campanha.test.ts`:
  ```ts
  it.each(campaign)("$id passa no validador", (act) => expect(validateGuide([act])).toEqual([]));
  it("o guia inteiro passa no validador", () => expect(validateGuide(campaign)).toEqual([]));
  ```
  Mais, conforme a task:
  - Task 3: `expect(campaign[0].zones[0].areaIds).toContain("G1_1")`; `expect(campaign.map((a) => a.id)).toEqual(["ato1", "ato2"])`.
  - Task 4: `expect(campaign.map((a) => a.id)).toEqual(["ato1", "ato2", "ato3", "ato4"])`.
  - Task 5: `expect(campaign.map((a) => a.id)).toEqual(["ato1", "ato2", "ato3", "ato4", "ato5", "ato6"])`; `expect(campaign.flatMap((a) => a.zones).filter((z) => z.areaIds.length === 0).map((z) => z.id))` impresso no console (lista do que o app terá de aprender), sem falhar.
  Rodar `npx vitest run src/data/campanha` → FAIL (atos ainda não existem).

- [ ] **Step 3: Escrever** `src/data/campanha/atoN.ts` a partir das anotações e incluir no `index.ts`.

- [ ] **Step 4: Rodar e ver passar** — `npx vitest run`. Esperado: todos PASS. Corrigir o dado, nunca afrouxar o validador.

- [ ] **Step 5: Commit** — anotações + dados + teste: "Dados da campanha 1.0: Atos X e Y".

---

### Task 6: Ligar o app aos dados novos, caixa pequena e tudo em PT-BR

**Files:**
- Modify: `electron/clientLogTail.ts` (usar `parseLogLine`, importado como `./logLine.js` por ser ESM; remover `INTERNAL_TO_DISPLAY`; evento `area` → canal `overlay:area-id` com o ID cru; `name` → `overlay:zone-entered`; `scene-cleared` como hoje; chamar `hooks.onZoneEntered` também para `area`; a varredura inicial dos últimos 64 KB usa a mesma função)
- Modify: `electron/preload.cts` e `src/global.d.ts` (trocar `onZoneInternal` por `onAreaId(cb: (id: string) => void): () => void`)
- Modify: `electron/main.ts` (largura inicial `320`)
- Modify: `src/App.tsx`, `src/components/{OverlayHeader,SettingsPanel,ActTabs,ProgressStrip,ZoneCard,ZoneNav,TaskRow,TaskNote}.tsx`, `src/App.css`
- Delete: `src/components/GemsPanel.tsx`, `src/components/GemCard.tsx`, `src/lib/gemAttr.ts`, `src/lib/profile.ts`, `src/lib/zoneLookup.ts`, `src/data/profiles/`, `src/data/acts/`, `src/data/shopRegex.ts`, `src/types/guide.ts`
- Create: `scripts/e2e.mjs`

**Interfaces:**
- Consumes: `campaign` (Tasks 3–5); `buildZoneIndex`, `resolveAreaId`, `resolveName`, `pickHit` (Task 2); `permSummary` (Task 2); `parseLogLine` (Task 2).
- Produces: canal IPC `overlay:area-id` (string); `window.overlay.onAreaId`.

**Comportamento:**
- Evento `area-id`: `resolveAreaId` → se vazio, guarda como pendente para aprender (fluxo atual do ExileXP, janela de 60 s) e **não troca de zona**; se achou, `pickHit` e troca. Guarda o horário da troca.
- Evento de nome: ignorado se houve troca por ID nos últimos 5 s; senão `resolveName` → `pickHit` → troca; nome não achado → nada.
- Mapa aprendido: ID cru → `zone.id`, chave `guia-poe2-areas-aprendidas`.
- Sem perfis de classe e sem painel de gemas. Os personagens (vários progressos) continuam.
- Chaves do `localStorage` com prefixo `guia-poe2-` no lugar de `poe2-overlay-`.
- Cartão da zona: título `namePt ?? name`; linha pequena com "Nível X" e a `route`; tarefas principais; depois o separador "Opcionais" e, em cada opcional, selo **vale** (verde) ou **pule** (cinza) e os selos de recompensa (`perm` em dourado). `unconfirmed` mostra um "?" com `title="Não confirmado"`.
- Cabeçalho: "Ato N · título" e "Bônus permanentes: done/total" (`permSummary`).
- Textos PT-BR, entre eles: "Próxima", "Anterior", "Concluir área", "Configurações", "Detectar área automaticamente", "Pasta do Path of Exile 2", "Procurar…", "Personagem", "Exportar progresso", "Importar progresso", "Áreas aprendidas", "Esquecer", "Créditos", "Clique atravessa", "Esconder quando o jogo não estiver em foco".

- [ ] **Step 1: Teste ponta a ponta que falha** — `scripts/e2e.mjs` (Playwright `_electron`):
  1. cria um `Client.txt` temporário vazio;
  2. abre o app (`_electron.launch({ args: ["."] })`), grava no `localStorage` o caminho da pasta temporária em `guia-poe2-client-log-path` e `"off"` em `guia-poe2-focus-track` (no Linux não existe janela do PoE2, e o observador de foco esconderia o overlay), e recarrega;
  3. acrescenta `Generating level 1 area "G1_1"` → espera o título da zona `Riverbank` (ou o `namePt` dela) em até 5 s;
  4. acrescenta só `[SCENE] Set Source [Nome Que Não Existe]` → o título não muda;
  5. acrescenta `Generating level 1 area "HideoutFelled"` → o título não muda e aparece o aviso de área desconhecida;
  6. confere que a janela tem 320 px de largura;
  7. tira `e2e-ato1.png` (deviceScaleFactor 1) e `e2e-maior-zona.png` com a zona de mais opcionais aberta.
  Rodar `npm run build && xvfb-run -a node scripts/e2e.mjs` → FAIL (app ainda no formato antigo).

- [ ] **Step 2: Implementar** as mudanças listadas em Files/Comportamento.

- [ ] **Step 3: Rodar tudo** — `npx vitest run`, `npm run lint`, `npm run build`, `xvfb-run -a node scripts/e2e.mjs`. Esperado: tudo passa; olhar as duas imagens e confirmar que nada estoura a caixa (texto quebra linha, selos não saem da borda).

- [ ] **Step 4: Commit** — "App ligado à campanha 1.0, caixa de 320 px, PT-BR".

---

### Task 7: Gerar o .exe, README e entrega

**Files:**
- Modify: `package.json` (`name: "guia-campanha-poe2"`, `version: "1.0.0"`, `productName: "Guia Campanha PoE2"`, `build.appId: "br.guia.campanha.poe2"`, `artifactName: "GuiaCampanhaPoE2-${version}-portable.exe"` em `win` e `portable`, `homepage`/`repository` removidos)
- Modify: `README.md` (reescrito em PT-BR), `LICENSE` (mantém o copyright de andreins e acrescenta a linha do novo projeto), `CHANGELOG.md` (entrada 1.0.0)
- Delete: `.github/workflows/release.yml` (aponta para o repositório do ExileXP)

- [ ] **Step 1: Gerar o executável** — `npm run dist`. Se falhar por falta do Wine, pôr `"signAndEditExecutable": false` em `build.win` e rodar de novo. Esperado: `release/GuiaCampanhaPoE2-1.0.0-portable.exe` existe; anotar tamanho e SHA-256 (`sha256sum`).

- [ ] **Step 2: README** — seções: O que é; Como usar (baixar, aviso do Windows "Mais informações → Executar assim mesmo", escolher a pasta do jogo, atalhos `Ctrl+Shift+X` e `Ctrl+Shift+H`); Sem risco de ban (só lê `Client.txt`); Dados (fontes e o que é "não confirmado"); Créditos (ExileXP/andreins MIT, Domistae, poe2db, fontes da Task 3–5).

- [ ] **Step 3: Verificação final** — `npx vitest run && npm run lint && npm run build && xvfb-run -a node scripts/e2e.mjs`. Esperado: tudo passa.

- [ ] **Step 4: Commit** — "Versão 1.0.0: executável, README em PT-BR".

- [ ] **Step 5: Entregar** — mandar ao usuário o `.exe` (SendUserFile, `display: "attach"`) e o screenshot `e2e-ato1.png` refeito com deviceScaleFactor 2 (`display: "render"`), com o SHA-256 na mensagem e a lista de zonas sem ID (que o app vai aprender).
