# Pesquisa — Ato 6 (PoE2 1.0)

## Fontes

- **Rota, passos e recompensas:** guia Domistae poe2-leveling, `poe2_act6_guide.html` (https://github.com/domistae/poe2-leveling, commit de 19/12/2026 "Acts V and VI, Acts I–IV updated for 1.0", licença MIT). Texto extraído abaixo; passos da liga Conquerors removidos.
- **IDs internos, nomes e níveis das áreas:** dados do jogo 1.0.0.5.3 (RePoE, https://github.com/repoe-fork/poe2, `data/world_areas.json`). Tabela em `areas-1.0.0.5.3.md`.
- **Conferência:** resumos de busca na web (game8, gameclubz, outputlag, showgamer, raiddex, onlyfarms; 12/2026). Os sites em si estão fora da rede desta sessão.

## Divergências e decisões

- **Status das fontes:** o Domistae marca o Ato 6 como "primeira versão". Os dados do jogo confirmam áreas, níveis e bosses (AsalaDreamBoss, DreamDoryani, TavakaiDreamBoss, CountessDreamBoss, TheBeast).
- **Bônus permanentes:** Livro de Especialização da Oriana e conversa final com o Doryani no Ziggurat Refuge, +2 cada — Domistae e busca concordam na quantidade; o tipo (passiva ou set de arma) diverge → não confirmado.
- **Kaladi (Asala's Dream):** único grátis — Domistae e busca concordam (detalhes de como escolher divergem).
- **Shell of Akoya / Jade Amulet:** só no Domistae → não confirmado.
- **The Ziggurat Refuge:** ID G_Endgame_Town (cidade do endgame).

## Texto extraído do guia Domistae

  > change: <<First version>> Built in the first days of 1.0 from the official patch notes and community guides, not yet checked step by step in game. Something wrong? Tell us.

## All That Remains ⟨HUB TOWN⟩
- Open the {item:Lumerius's Loot} chest — the Act V boss drops are in here [R:craft: Exalted + gear]
- Talk to the {npc:Hooded One}, enter the {loc:Corrupted Expanse}

## Corrupted Expanse ⟨WAYPOINT⟩ ⟨Lvl 61⟩
- Tag the waypoint, talk to the {npc:Hooded One}
  > change: <<Any order>> The entrances to {loc:Asala's}, {loc:Doryani's} and {loc:Tavakai's Dream} are all here. This page starts with Asala for the free Unique. Casters can take Doryani first (caster vendor), martial builds Tavakai (weapon vendor).

## Asala's Dream ⟨WAYPOINT⟩ ⟨Lvl 61⟩
- [SKIP: (Opt)] {loc:Court of the Sacred Waters}: talk to {npc:Kaladi, the Water Priestess} [R:optional: Pick 1 free Unique]
  > cue: <<Visual cue>> Waterfall. The way in to {npc:Kaladi} is an entrance beside a waterfall, near a checkpoint.
- [SKIP: (Opt)] {loc:Asala's Ambition}: walk up to the statue to wake the {boss:Reverent Warden} (loot)
- Kill {boss:Asala, the Divine Sekhema} ({loc:Dream of Worship})
  > tip: <<Tactic>> Nearly all cold, and she takes extra lightning. Get away from the ice walls before they explode; the arrow rain cannot be blocked.
- Open the {item:Cocoon}, talk to {npc:Asala} (now gambles in town), back to the {loc:Corrupted Expanse}

## Doryani's Dream ⟨WAYPOINT⟩ ⟨Lvl 61⟩
- [SKIP: (Opt)] Discarded Prototype: rare in a round chamber (loot) — does not always spawn
- Kill {boss:Doryani, the Prodigium} ({loc:Dream of Eternity})
  > tip: <<Tactic>> Starts with lightning, ends with fire, and resists both. Move out of range of the uppercut and chest blast: neither can be blocked.
- Open the {item:Cocoon}, talk to {npc:Doryani} (now sells caster gear and jewellery in town), back to the {loc:Corrupted Expanse}

## Tavakai's Dream ⟨WAYPOINT⟩ ⟨Lvl 61⟩
- [SKIP: (Opt)] Jade Legacy: {boss:Shell of Akoya} [R:optional: Jade Amulet]
- Kill {boss:Tavakai, the Ngakuramakoi} ({loc:Dream of Legacy})
  > tip: <<Tactic>> Mostly physical. Stay off the shattered jade on the floor, and roll the Taniwha's breath.
- Open the {item:Cocoon}, talk to {npc:Tavakai} (now sells martial weapons in town), back to the {loc:Corrupted Expanse}

## Corrupted Expanse (Return)
- With all three freed, talk to the {npc:Hooded One} → enter {loc:Oriana's Dream}, next to the waypoint

## Oriana's Dream ⟨WAYPOINT⟩ ⟨Lvl 63⟩
- Find {npc:Oriana} and hear her story out
- Kill {boss:Oriana, the Fractured} ({loc:Church of the Fractured}), read the {item:Book of Specialisation} [R:perm: +2 Skill Points]
  > tip: <<Tactic>> Physical, no resistances. Her sword fan can also come out of the portals; roll the marked line of World Splitter, it cannot be blocked.
  > warning: <<Wait for the book>> It drops after her speech, not when she dies.
- Leave through the broken church wall → {loc:Domain of the Beast}

## Domain of the Beast ⟨WAYPOINT⟩ ⟨Lvl 64⟩
- [SKIP: (Opt)] Two {item:Essences} on the way (loot)
- Open the {item:Loose Membrane} at the far end → {loc:Nexus of Nightmare}
  > tip: <<Skip the rares>> They have close to half a million life each and are not needed for anything.

## Nexus of Nightmare ⟨WAYPOINT⟩ ⟨Lvl 64⟩
- [SKIP: (Opt)] {item:Strongboxes} (loot)
- Open the {item:Loose Membrane}, kill {boss:The Beast} (Final Campaign Boss)
  > tip: <<Form 1>> Physical: beams, tentacles and the big pulse, its hardest physical hit.
  > tip: <<Form 2>> Slams and stomps, then fire, cold and lightning beams that end in a lightning blast.
  > tip: <<Form 3>> Leaps and strikes from below, with lightning pillars, a cold explosion and burning ground. Cap all three resistances.
  > change: <<1.0.0c>> Forms 2 and 3 were rebalanced to be harder overall but clearer to read, and the "invisible damage" in form 3 is fixed. You now get flask charges between phases.
- Open {item:The Beast's Loot}, talk to {npc:Doryani}

## The Ziggurat Refuge ⟨ENDGAME TOWN⟩ ⟨Lvl 65⟩
- World Map → {loc:The Ziggurat Refuge}: talk to {npc:Doryani}, follow him down the stairs and talk again [R:perm: +2 Skill Points]
  > warning: <<Easy to miss>> The last 2 points come from this talk, not from killing the Beast. Read the book before your first map.
- Use the Map Device, run your first map → Endgame guide ← Act V Index Endgame →


## Conferência de 21/12/2026

- **Livro de Especialização:** dá **2 pontos de passiva de set de arma**. Confirmado pela poe2wiki (página Book of Specialisation), poe2db e game8. O guia agora mostra "+2 pontos de set de arma" e tirou o "?".
- Oriana e a conversa com o Doryani no Ziggurat Refuge: +2 pontos de set de arma cada (conquestcapped.com/guides/path-of-exile-2/act-6). Duas fontes concordam → confirmado.
- Essências no Domain of the Beast e strongboxes no Nexus of Nightmare: confirmados pelo mesmo guia (sem lista do conteúdo).
- Reverent Warden, protótipo descartado e Shell of Akoya: ainda com uma fonte só → continuam com "?".
