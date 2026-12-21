# Guia Campanha PoE2

Overlay pequeno, em português, que mostra **a rota rápida dos 6 atos do Path of Exile 2 (versão 1.0)** e, em cada área, **todos os opcionais e o que eles dão**, com uma marca **vale** ou **pule**.

Ele fica por cima do jogo numa caixa de 320 px, troca de área sozinho conforme você anda pelo mapa e conta quantos **bônus permanentes** (vida, resistência, espírito, pontos de passiva…) do ato você já pegou.

<table align="center">
  <tr>
    <td align="center"><img src="docs/images/overlay-ato1.png" alt="Overlay no Ato 1" width="320"></td>
    <td align="center"><img src="docs/images/overlay-opcionais.png" alt="Área com vários opcionais" width="320"></td>
  </tr>
  <tr>
    <td>Ato 1: caminho principal em cima; o Beira é opcional <b>vale</b> (dourado = bônus permanente).</td>
    <td>Área com vários opcionais: <b>vale</b> em verde, <b>pule</b> em cinza, "?" = não confirmado.</td>
  </tr>
</table>

## Como usar

1. Baixe o .exe no ramo **download** deste repositório: no GitHub, troque o ramo de `main` para `download` (seletor acima da lista de arquivos), clique em `GuiaCampanhaPoE2-…-portable.exe` e no botão de download. Dê dois cliques no arquivo. Não tem instalação: as opções ficam em `%APPDATA%\Guia Campanha PoE2\`.
2. **Aviso do Windows:** o .exe não tem assinatura digital, então na primeira vez aparece "O Windows protegeu o computador". Clique em **Mais informações → Executar assim mesmo**.
3. O app procura o jogo sozinho nas pastas comuns da Steam e da GGG (discos C a H). Se não achar, abra **⚙ Configurações → Pasta do Path of Exile 2 → Procurar…** e escolha a pasta onde o jogo está instalado (a que tem a pasta `logs`).
4. Jogue. A cada área nova o overlay pula para ela.

### Atalhos

| Tecla | O que faz |
|---|---|
| `Ctrl + Shift + X` | Clique atravessa: o mouse passa pelo overlay e clica no jogo |
| `Ctrl + Shift + H` | Esconde / mostra o overlay |
| `Ctrl + Shift + E` | Explica o item que você copiou com Ctrl+C (só com a opção ligada em 📖 → Item) |

O botão ◎/⊘ no canto também liga e desliga o "clique atravessa", e continua clicável mesmo com ele ligado.

### Na tela

- **Abas Ato 1…6** e a **faixa de pontos**: cada ponto é uma área do ato. Clique para ver outra área.
- **Cartão da área**: nível da área, dica de caminho, tarefas do caminho principal e, abaixo de **Opcionais**, cada opcional com:
  - **VALE** (verde) ou **PULE** (cinza): se compensa o tempo para quem quer terminar rápido;
  - o que ele dá. Bônus permanente aparece em **dourado**, gema em azul e item em laranja;
  - **?**: informação que ainda não foi confirmada por duas fontes.
- **Concluir área** marca o caminho principal. Os bônus permanentes que o jogo deixa pular (Beira, Crowbell, ascensões…) ficam nos opcionais, como **VALE**, e você marca um por um; assim o contador mostra só o que você pegou de verdade. No caminho principal só ficam os obrigatórios (Oriana e o Doryani do refúgio, no Ato 6).
- **Até aqui** marca o caminho principal de todas as áreas anteriores (para quem começou a usar no meio da campanha).
- Em **Configurações**: personagens (cada um com o próprio progresso), detectar área automaticamente, esconder quando o jogo não estiver em foco, exportar/importar progresso e as áreas aprendidas.

### Avisos

Ficam escondidos enquanto está tudo certo e só aparecem quando ajudam. Dá para desligar em **⚙ Configurações → Avisos**.

- **Nível fora da faixa**: um selo pequeno no cabeçalho (`Nv 20 · área 34`). Laranja = a área está forte demais para o personagem (perigo e menos XP); azul = fraca demais (menos XP). Com diferença de até ⌊3 + nível/16⌋ níveis, nada aparece. Cidade não conta.
- **Bônus que ficou para trás**: ao seguir adiante deixando um opcional **VALE** sem marcar, uma linha avisa por 12 s, por exemplo "Ficou para trás em Clearfell: Beira of the Rotten Pack → +10% res. a frio".
- **Resumo do ato**: ao entrar no ato seguinte, quantos bônus permanentes do ato você pegou e quantas vezes morreu.
- **Mortes**: o cartão da área mostra ☠ com o número de mortes ali (só aparece se você morreu). Mortes de outros jogadores do grupo não contam.

O nível e as mortes vêm das linhas `… is now level N` e `… has been slain.` do `Client.txt`.

### Referência (📖)

O botão 📖 no cabeçalho abre a consulta rápida no lugar do guia:

- **Moedas**: o que cada orbe faz e se vale usar na campanha ou guardar.
- **Termos**: Espírito, gema bruta, charm, runa, resistências, ascensão…
- **Filtro**: como instalar o filtro de loot do NeverSink, botões para abrir o FilterBlade e a pasta de filtros do jogo.
- **Item**: liga o explicador de item. No jogo, passe o mouse num item, aperte **Ctrl+C** e depois **Ctrl+Shift+E**; o overlay explica cada modificador em português e diz se importa para a campanha. Vem **desligado**. Ligado, o app lê a área de transferência uma única vez a cada Ctrl+Shift+E, e nunca aperta teclas.
- **Notas**: link da build e anotações, por personagem.

### Chefes e dicas

- Os 6 chefes de ato têm um botão **dicas** no cartão: tipo de dano, o que levar e os golpes que mais matam. Se você morrer numa área com chefe de ato, a ficha abre sozinha.
- Algumas áreas mostram uma dica de primeira vez (cidade, checkpoints, provas de ascensão, Kingsmarch). Clique no ✕ e ela não volta.
- Ao entrar num ato novo, um aviso lembra a penalidade de resistência (−10% por ato).
- Com o jogo em português, o overlay aprende o nome de cada área pelo log e passa a mostrar o nome em português (o inglês fica embaixo).

<table align="center">
  <tr>
    <td align="center"><img src="docs/images/overlay-chefe.png" alt="Ficha do chefe" width="320"></td>
    <td align="center"><img src="docs/images/overlay-item.png" alt="Item explicado" width="320"></td>
  </tr>
</table>

### Troca de área sozinha

- Foi pegar um waypoint e voltou, ou voltou à cidade no meio de uma área? O overlay volta para a visita certa e **não** marca a área como feita.
- Com **concluir ao sair** ligado, a área é marcada quando você segue adiante, inclusive a que ficou para trás quando você passou pela cidade.
- Com o jogo em português, o overlay aprende sozinho o nome de cada área na primeira vez que vê o ID dela. Assim, quando o jogo volta a uma área já aberta e o log traz só o nome, o overlay troca do mesmo jeito.
- Se ele escolher a visita errada de uma área repetida (cidade, Grelwood…), clique no ponto certo da faixa: a detecção passa a seguir dali. As setas Anterior/Próxima só folheiam o guia.

### Área desconhecida

Se o jogo entrar numa área da campanha que o guia não conhece, o overlay **fica onde está** e mostra um aviso: clique nela na faixa de pontos em até 60 s e o app aprende. Na próxima vez ele já vai sozinho. Esconderijos e mapas do endgame não mostram aviso: o overlay só fica onde está.

## Regras da GGG

O app foi feito para seguir a [política da GGG para programas de terceiros](https://www.pathofexile.com/developer/docs) (conferida em 21/12/2026):

| Regra da GGG | O que o app faz |
|---|---|
| Ler o log do jogo pode, se o usuário souber para que serve | Lê `logs/Client.txt` só para saber a área, o nível e as mortes. Nada sai do seu computador |
| A área de transferência só pode ser lida uma vez por tecla apertada à mão | O explicador de item (desligado por padrão) lê uma vez a cada Ctrl+Shift+E seu |
| Nada de interagir com o jogo ou com os arquivos dele | Não lê nem altera a memória ou os arquivos do jogo |
| Macros têm limites rígidos | Não tem macro: não envia teclas nem cliques e não automatiza nada |

Também não captura a tela. A GGG não aprova nem recomenda programas de terceiros, então ninguém pode prometer risco zero; o que este projeto garante é seguir as regras publicadas.

É a mesma técnica dos overlays de leveling usados há anos no Path of Exile. A área é achada pelo **ID interno** que aparece no log (`Generating level 1 area "G1_1"`), então funciona com o jogo em **qualquer idioma**, inclusive português.

## De onde vêm os dados

- **Rota, passos, opcionais e recompensas:** guia [poe2-leveling](https://github.com/domistae/poe2-leveling) de Domistae (licença MIT), atualizado para a 1.0 em 19/12/2026.
- **IDs internos, nomes e níveis das áreas:** dados do jogo 1.0.0.5.3 extraídos pelo [RePoE](https://github.com/repoe-fork/poe2).
- **Conferência:** dados do ExileXP (Atos 1–4) e resumos de guias da comunidade (Atos 5–6).
- Os nomes das áreas aparecem em inglês porque nenhuma fonte acessível tinha os nomes oficiais em português. A detecção usa o ID, então isso não atrapalha.
- **"?" (não confirmado):** o item tem menos de duas fontes concordando. Os Atos 5 e 6 são os mais novos e têm mais itens assim; o próprio Domistae marca esses atos como "primeira versão".
- **Vale / pule:** "vale" quando o opcional dá bônus permanente ou é necessário para a ascensão; "pule" no resto (loot, gema, item), pensando em terminar o mais rápido possível.

As anotações de cada ato, com as fontes e as divergências, estão em [`docs/pesquisa/`](docs/pesquisa/).

## Para desenvolver

```bash
npm install
npm run dev        # interface (Vite) + Electron com recarga
npm test           # testes de unidade (Vitest)
npm run lint       # ESLint
npm run build      # checa tipos e gera dist/ e dist-electron/
npm run dist       # gera release/GuiaCampanhaPoE2-<versão>-portable.exe
```

Teste ponta a ponta (abre o app de verdade com um `Client.txt` falso):

```bash
npm run build && xvfb-run -a -s "-screen 0 1280x1024x24" node scripts/e2e.mjs
```

Os dados da campanha ficam em `src/data/campanha/ato1.ts` … `ato6.ts`, e um teste (`campanha.test.ts`) valida o formato de tudo.

## Créditos

- **[ExileXP](https://github.com/andreins/ExileXP)**, de andreins (licença MIT): este app é feito a partir dele (janela por cima do jogo, clique atravessa, leitura do `Client.txt`).
- **[Domistae / poe2-leveling](https://github.com/domistae/poe2-leveling)** (licença MIT): rota e opcionais dos 6 atos.
- **[RePoE](https://github.com/repoe-fork/poe2)**: dados do jogo (IDs, nomes, níveis e chefes das áreas).
- **Grinding Gear Games**: Path of Exile 2. Este produto não é afiliado à Grinding Gear Games nem endossado por ela. *This product isn't affiliated with or endorsed by Grinding Gear Games in any way.*

## Licença

[MIT](LICENSE). © 2026 andreins (ExileXP) e colaboradores do Guia Campanha PoE2.
