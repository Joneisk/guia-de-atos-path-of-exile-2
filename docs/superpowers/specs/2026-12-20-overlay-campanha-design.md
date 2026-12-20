# Guia de Campanha PoE2 — overlay em PT-BR (design curto)

Data: 2026-12-20 · Versão do jogo-alvo: Path of Exile 2 **1.0** (lançada em 11/12/2026)

## Intenção

Um overlay pequeno, em português do Brasil, que fica por cima do jogo e mostra,
para a área em que o jogador está, o caminho mais rápido, os bosses obrigatórios
e **todos os opcionais da área com o que cada um dá**. O objetivo é chegar ao
endgame rápido sem perder bônus permanentes (vida, resistências, espírito,
pontos de passiva).

## Metas

- Cobrir os **6 atos da 1.0** (sem Interlúdios, que foram removidos).
- Por área: para onde ir, boss obrigatório, opcionais (boss, baú, side quest)
  com a recompensa e uma marca **vale / pule**, nível sugerido.
- Destacar os bônus permanentes perdíveis.
- Avançar sozinho quando o jogador muda de área.
- **Caixa pequena**, sem exagero: não pode atrapalhar a visão do jogo.
- Todo o texto em PT-BR.

## Não-metas

- Gemas, builds, perfis de classe (o painel de gemas e o perfil Monk do ExileXP saem).
- Endgame, preços, trade.

## Anti-metas (falharia mesmo funcionando)

- Qualquer leitura da memória do jogo ou envio de teclas/cliques ao jogo (risco de ban).
- Informação incerta apresentada como certa.
- Uma janela grande que cubra a tela.

## Restrições

- Windows 10/11 x64. Só lê o arquivo `logs/Client.txt` do jogo.
- A 1.0 saiu há 9 dias: as fontes discordam em detalhes, principalmente nos
  Atos 5 e 6. O conteúdo vem das fontes públicas, e o que não tiver duas fontes
  concordando aparece marcado como "não confirmado".
- O cliente do jogo pode estar em português: o nome da área no log pode vir
  traduzido. A detecção não pode depender só do nome em inglês.

## Abordagens consideradas

1. **Overlay derivado do ExileXP (escolhida pelo usuário).** O ExileXP (MIT) já
   resolve janela transparente sempre no topo, clique que atravessa, esconder
   quando o jogo perde o foco e leitura do `Client.txt`. Troca: precisa de .exe
   sem assinatura (aviso do Windows na primeira execução).
2. **Página no celular/segunda tela.** Sem instalação e correção imediata, mas
   não fica no jogo e não avança sozinha. Descartada pelo usuário.
3. **App do zero.** Refaria o que o ExileXP já faz bem. Descartada.

## O que o usuário decidiu

- Overlay dentro do jogo, em caixa pequena.
- Os 6 atos, com conteúdo tirado das fontes.
- Mostrar os opcionais de cada mapa e o que eles dão.
- Tudo em PT-BR.

## Decisões minhas (para o usuário conferir)

- Base no código do ExileXP v0.1.2, mantendo a licença MIT e o crédito ao autor.
- Detecção de área pelo **ID interno** (`Generating level N area "G1_1"`), que é
  igual em qualquer idioma. O nome exibido (inglês ou português) fica de reserva.
- Nomes próprios (áreas, bosses, NPCs): nome oficial em PT-BR quando uma fonte
  confiável tiver; senão, o nome em inglês.
- Caixa com cerca de 320 px de largura, altura que se ajusta ao conteúdo.
- Entrega: um único `.exe` portátil (sem instalar).

## Fica para o builder

- Formato exato dos dados por área, ordem das áreas, textos curtos.
- Como gerar o .exe a partir deste container Linux (electron-builder com
  `--win portable`; se faltar algo, GitHub Actions em `windows-latest`).
