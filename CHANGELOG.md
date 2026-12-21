# Changelog

Mudanças do Guia Campanha PoE2. O formato segue o [Keep a Changelog](https://keepachangelog.com/pt-BR/1.1.0/) e as versões seguem o [Versionamento Semântico](https://semver.org/lang/pt-BR/).

## [1.2.1] — 2026-12-21

### Corrigido
- **Explicador de item:** a 1.2.0 olhava a área de transferência sem parar enquanto a opção estava ligada, e a política da GGG só permite uma leitura por tecla apertada. Agora ele lê uma única vez a cada **Ctrl+Shift+E**. Quem ligou essa opção na 1.2.0 deve atualizar.
- Personagem novo (ou troca de personagem no app) não herda mais o nível do anterior no selo de nível.
- O link da build nas notas abre qualquer site https; antes, sites fora de uma lista não abriam e nada avisava.
- Dicas erradas: checkpoint leva, sim, a outro checkpoint da mesma área; para vender é Ctrl+clique; caos não perde resistência a cada ato.
- O corretor ortográfico do Electron foi desligado: ele baixava um dicionário da internet.

### Adicionado
- Aviso de que o app não é afiliado à GGG, nas Configurações e no README.

### Mudado
- README: a seção "Sem risco de ban" virou "Regras da GGG", com o que a política diz e o que o app faz.
- O GitHub Actions só gera o .exe quando alguém pede (Run workflow).

## [1.2.0] — 2026-12-21

### Adicionado
- Fichas dos 6 chefes de ato (botão **dicas**): dano, preparo e golpes que mais matam. Abre sozinha ao morrer na área do chefe.
- Botão 📖 **Referência**: moedas, termos, filtro de loot (FilterBlade e pasta de filtros), explicador de item e notas por personagem.
- Explicador de item: lê o item que o jogador copia com Ctrl+C e explica os modificadores em português (desligado por padrão).
- Dicas de primeira vez em áreas-chave e aviso da penalidade de resistência ao entrar num ato novo.
- Nomes das áreas em português, aprendidos do log do próprio jogo.
- Mensagem de boas-vindas na primeira abertura.

### Corrigido
- Livro de Especialização (Atos 5 e 6) e recompensa final do Doryani: confirmados como +2 pontos de set de arma.
- Altar do Valley of the Titans, essências e strongboxes do Ato 6: confirmados.

## [1.1.0] — 2026-12-21

### Corrigido
- No Windows, algumas áreas demoravam a trocar ou ficavam atrasadas. O app agora lê o `Client.txt` abrindo o arquivo a cada 0,4 s, em vez de esperar o Windows atualizar o tamanho dele (o que só acontece de tempos em tempos enquanto o jogo escreve).
- Linhas gravadas pelo jogo em duas partes não se perdem mais.
- Com o jogo em português, voltar a uma área já aberta (quando o log traz só o nome) também troca a área: o overlay aprende o nome de cada área ao ver o ID dela.

### Adicionado
- Selo de nível no cabeçalho, só quando a área está fora da faixa de XP do personagem.
- Aviso curto de opcional **VALE** que ficou para trás ao seguir adiante, e resumo do ato ao entrar no próximo.
- Contador de mortes por área (☠ no cartão, só quando há mortes).
- Opção **Avisos** nas Configurações para desligar tudo isso.

### Removido
- Plano antigo "buff mirror" (lia a tela) foi arquivado: está fora do escopo do projeto.

## [1.0.1] — 2026-12-20

### Corrigido
- No Windows com escala de tela (125%, 150%…), a caixa crescia até ocupar a largura da tela. Agora ela fica sempre com 320 px.

## [1.0.0] — 2026-12-20

Primeira versão do Guia Campanha PoE2, feita a partir do ExileXP 0.1.2.

### Adicionado
- Guia dos **6 atos do Path of Exile 2 1.0** (sem Interlúdios), todo em português: rota, nível de cada área e dica de caminho.
- **Todos os opcionais** de cada área com o que dão e a marca **vale / pule**; "?" para o que não foi confirmado por duas fontes.
- Contador de **bônus permanentes** do ato no cabeçalho. Os bônus que o jogo deixa pular são opcionais "vale" e só contam quando você marca.
- Detecção da área pelo **ID interno** do `Client.txt`, que funciona em qualquer idioma do jogo; o nome da área fica de reserva.
- Idas e voltas (pegar waypoint, voltar à cidade no meio da área) levam à visita certa da área e não marcam nada antes da hora; um clique no ponto certo corrige a visita.
- Área desconhecida da campanha: o overlay fica onde está e oferece aprender o ID com um clique no ponto. Esconderijos e mapas do endgame não mostram aviso.
- Teste ponta a ponta (`scripts/e2e.mjs`) e validação automática dos dados da campanha.

### Mudado
- Caixa menor: 320 px de largura.
- "Concluir área", "concluir ao sair" e "Até aqui" marcam só o caminho principal; opcionais são marcados um por um.
- A pasta do jogo escolhida à mão agora é lembrada ao reabrir o app, e a área atual é lida do log ao abrir mesmo com a pasta achada sozinha.
- Progresso e opções guardados com o prefixo `guia-poe2-` (não usa os dados do ExileXP).

### Removido
- Perfis de classe (Padrão / Monk), painel de gemas e regex de loja do ExileXP.
- Tabela fixa de IDs de área da 0.5.

---

Histórico do ExileXP (projeto original, em inglês):

## [0.1.0] — 2026-05-27

Initial public release.

### Added
- Standard and Monk class profiles with curated leveling content for Acts 1–4 + Interludes.
- Profile registry — adding a new class is a single file under `src/data/profiles/` plus a registry entry.
- Per-act **Skill Gems** panel (Monk only) — gem grid + support gems + collapsible Skill Gem Order / How to Play / Gem Level Up Priority sections. Interludes mirrors the Act 4 gem setup.
- Tempest Bell entries that fill in for Hollow Focus Technique are relabeled to **Hollow Focus** (one in Act 2 / Act 3, one of two in Act 4).
- **Zone autodetect** — Electron main process tails `logs/Client.txt` via `fs.watchFile` (1 s interval, rotation-safe) and pushes zone-entered events to the renderer.
- **Path of Exile 2 folder** picker in Settings (Electron native folder dialog). Default install locations on drives C–H are auto-detected at startup.
- **Click-through hot zone** — the on-screen toggle button stays clickable even with click-through ON, via renderer mousemove hit-tests against `[data-always-interactive]` elements.
- Always-on-top transparent overlay that auto-resizes to fit content via `ResizeObserver`.
- Per-profile progress storage (`poe2-overlay-progress:<profile>`); v2 → v3 storage migration.
- Base64 import/export of all progress + settings via clipboard.
- Per-profile reset and global reset.
- Mark-zone-complete auto-advances to the next zone when autodetect is off.
- Optional tasks render below mandatory ones (stable sort) regardless of authored order.
- "Target Level: N" zone badge.

### Known issues
- Gem icons are CSS-styled letter placeholders. Real PoE2 gem icons are tracked as a follow-up.
- No code signing — Windows SmartScreen will warn on first run. See README for the click-through.
- Auto-update via `electron-updater` is not wired up; users check the Releases page manually.
