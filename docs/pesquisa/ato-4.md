# Pesquisa — Ato 4 (PoE2 1.0)

## Fontes

- **Rota, passos e recompensas:** guia Domistae poe2-leveling, `poe2_act4_guide.html` (https://github.com/domistae/poe2-leveling, commit de 19/12/2026 "Acts V and VI, Acts I–IV updated for 1.0", licença MIT). Texto extraído abaixo; passos da liga Conquerors removidos.
- **IDs internos, nomes e níveis das áreas:** dados do jogo 1.0.0.5.3 (RePoE, https://github.com/repoe-fork/poe2, `data/world_areas.json`). Tabela em `areas-1.0.0.5.3.md`.
- **Conferência:** dados do ExileXP v0.1.2 para a versão 0.5 (`src/data/acts/act4.ts` do repositório andreins/ExileXP).

## Divergências e decisões

- **Níveis:** usados os do jogo 1.0.
- **Trial of the Ancestors:** o ExileXP (0.5) diz "fale com Hinekora", o Domistae (1.0) "entregue a Silver Coin à Navali"; os dois dão +2 pontos. Seguimos o Domistae.
- **Tattoos (Halls of the Dead):** +5% res. ou +5 atributo por teste — Domistae e ExileXP concordam.
- **Shark Fin / Kaimana:** escolha permanente; só no Domistae 1.0 → não confirmado.
- **Esconderijo (Shoreline Hideout, ID MapHideoutShoreline_Claimable):** fica fora dos dados de propósito; o jogador volta ao esconderijo o jogo todo e o overlay não deve pular para o Ato 4 por isso.
- **Isle of Decay (G4_9_) e Brinerot Cove (G4_14):** existem nos dados do jogo, mas o guia não passa por elas; ficam fora.

## Texto extraído do guia Domistae


## Kingsmarch ⟨HUB TOWN⟩ ⟨Lvl 42⟩
- Talk to {npc:Doryani}
- Continue to town, talk to {npc:Alva} and {npc:Rog} → take the {item:Boat Charter}
- Talk to {npc:Tujen} → accept quest
- Talk to {npc:Farrow} → accept The Runeseeker [R:craft: Unlocks Verisium Anvil]
  > change: <<Verisium Anvil>> This Act 4 chain is the only way to unlock the {npc:Verisium Anvil}, in every league. Once unlocked, {npc:Farrow} can be placed in your Hideout, and Farrow / Dannig / Expedition are core Atlas content, Standard included.
  > tip: <<Heads-up>> {npc:Farrow} does nothing further here — the quest only completes later at the Plunder's Point Deserted Post.
- Give the {item:Boat Charter} to {npc:Makoru} on ship, choose destination

## Whakapanu Island FRAGMENT MAP ⟨Lvl 42–43⟩
- {item:Petrified Pirate} on coast [R:map: Torn Map (4 in total)]
- Shark Pit: {boss:Great White One} → {item:Shark Fin} for {npc:Kaimana} [R:perm: PERMANENT CHOICE]
  > tip: <<Tribal Medicine>> Hand the Shark Fin to {npc:Kaimana} — at {loc:Ngakanu} early, or on the Kingsmarch docks after the act boss. You cannot change the choice later:• Kaom's Lesson: 30% increased Armour, Evasion and Energy Shield• Rakiata's Lesson: 15% of Armour also applies to Elemental Damage, Deflection equal to 12% of Evasion, Energy Shield recharge starts 12% faster
- [SKIP: (Opt)] Crabshell Cavern: {boss:Clawcrunch} [R:gem: Support Gem 4]
- Enter {loc:Singing Caverns}

## Singing Caverns ⟨WAYPOINT⟩
- [SKIP: (Opt)] {item:Beckoning Clam} → {item:Humming Pearl} (give to Rog)
- Kill {boss:Diamora, Song of Death} [R:frag: Fragment]
- Talk to {npc:Hooded One}, TP to town

## Kingsmarch — Hideout
- Talk to {npc:Ange} → {loc:Shoreline Hideout}
- Clear hideout, talk to {npc:Ange} [R:perm: Hideout + Trading]

## Shrike Island FRAGMENT MAP ⟨Lvl 43–44⟩
- {item:Corpse Nest} (Impaled Karui) [R:map: Torn Map (4 in total)]
- Kill {boss:Scourge of the Skies} [R:frag: Fragment]
- Talk to {npc:Hooded One}, TP, sail next

## Abandoned Prison FRAGMENT ⟨WAYPOINT⟩ ⟨Lvl 44⟩
- Kill mobs until {item:Chapel Key} drops
- [SKIP: (Opt)] Side areas: {loc:Armoury} (kill the elite for a Jewel + Blackstone) & {loc:Forgotten Cells} (loot)
- Open Chapel, kill {boss:Forael}, use {item:Goddess of Justice} [R:choice: Flask choice]
- Enter {loc:Solitary Confinement}

## Solitary Confinement
- Kill {boss:The Prisoner} [R:frag: Fragment]
- Talk to {npc:Hooded One}, sail to {loc:Isle of Kin}

## Isle of Kin MATIKI MAP ⟨Lvl 45⟩
- {item:Flayed Sailor} near shore [R:map: Torn Map (4 in total)]
- [SKIP: (Opt)] {loc:Doomed Mine} — abandoned delving site (Fossilised Formation) [R:optional: Lesser Jeweller's Orb]
- Beast Pen: kill {boss:Mimok the Enslaved} [R:gem: Tier 4 Support Gem]
- [SKIP: (Opt)] Primal Arena: {boss:Blind Beast} [R:optional: Greater Blank Rune]
- Enter {loc:Volcanic Warrens}

## Volcanic Warrens ⟨WAYPOINT⟩ ⟨Lvl 45–46⟩
- [SKIP: (Opt)] Volcanic Nest: {boss:Magma Twins} — kill order matters: Lightning first → Ruby Ring · Fire first → Topaz Ring [R:optional: Ruby / Topaz Ring]
- Kill {boss:Krutog, Lord of Kin} ({loc:The Tyrant Throne})
- Open {npc:Matiki}'s cage, then talk to him on the ship [R:default: Unlocks Eye of Hinekora]
- TP to {loc:Kingsmarch}

## Eye of Hinekora ⟨WAYPOINT⟩ ⟨Lvl 46–47⟩
- Talk to {npc:Matiki} at the well (he's at the well, not in town), click well
- [SKIP: (Opt)] Chest behind waterfall [R:gem: Spirit Gem 12]
- Complete the 3 Tests of Mettle: {item:Kaom}, {item:Maata} and {item:Rakiata}
- {loc:Silent Hall} altar (Pay Respects), talk to {npc:Navali} [R:perm: +5% Max Mana]
- Enter {loc:Halls of the Dead}

## Halls of the Dead ⟨Lvl 47⟩
- Do the 3 tests (clover-leaf) and loot a {item:Tattoo} in each [R:perm: +5% Res (recommended) or +5 attribute]
  > tip: Tawhoa's Test: Lightning Res or Dexterity · Tasalio's: Cold Res or Intelligence · Ngamahu's: Fire Res or Strength
- Fight {boss:Yama the White} (low life pool — easy stun) → loot the {item:Silver Coin}
- Enter {loc:Trial of Ancestors}

## Trial of the Ancestors ⟨Lvl 47–48⟩
- Give the {item:Silver Coin} to {npc:Navali} [R:perm: +2 Skill Points]
- TP, sail to {loc:Kedge Bay}

## Kedge Bay MAP ⟨WAYPOINT⟩ ⟨Lvl 47–48⟩
- {item:Dead Man's Chest} / {item:Smuggler's Stash} [R:map: Torn Map (4 in total)]
- [SKIP: (Opt)] {loc:Abandoned Ship} (loot)
- [SKIP: (Opt)] {loc:Tidal Cay} with {boss:Tombgrowl} (loot)
- [SKIP: (Opt)] {boss:Doran, the Deft} — challenging, highly mobile Rogue Exile near the entrance (loot)
- Enter {loc:Journey's End}

## Journey's End ⟨WAYPOINT⟩ ⟨Lvl 48–49⟩
- Talk to {npc:Tujen}
- Kill {boss:Captain Hartlin}, loot {item:Verisium}
- Talk to {npc:Freya Hartlin}
- Town → {npc:Dannig} → {item:Verisium Spikes}
- Back to Journey's End → {npc:Freya}
- Totem → kill {boss:Omniphobia}
- Talk to {npc:Tujen} in town for reward [R:perm: +2 Skill Points] [R:gem: Uncut Skill Gem Lv13]

## Plunder's Point
  > change: <<Gating>> Plunder's Point can only be entered once you have turned in all 4 Map Pieces at Kingsmarch (Torn Maps from Whakapanu, Shrike, Isle of Kin, Kedge Bay).
  > warning: <<Required — don't skip>> This is The Runeseeker, the most-skipped quest of the act. The Plunder's Point expedition opens the Deserted Post → summon {npc:Farrow} → Runesmithing of Knowledge. This is what unlocks the Verisium Anvil — skip it and you have no Runeforging. The expedition allows one attempt: dying clears it.
- Give 4 maps to {npc:Makoru} → sail → {npc:Dannig} → Expedition → {loc:Deserted Post} → summon {npc:Farrow}

## Arastas ⟨WAYPOINT⟩ ⟨Lvl 49–50⟩
- {npc:Missionari Lorandis} → follow → destroy shield
- [SKIP: (Opt)] {item:Evening / Morning Bells} [R:optional: Evening → 3 Exalted · Morning → 3 Regal]
- Kill {boss:Torvian} → enter {loc:Excavation}
  > tip: <<Tactic>> Let {boss:Torvian} throw stones at the 2 priests above to break the fight open.

## The Excavation ⟨Lvl 50–51⟩
- Kill {boss:Benedictus} ({loc:Precursor Forge}), talk to {npc:Hooded One}
- [SKIP: (Opt)] {loc:Excavated Cache} at the checkpoint (loot)
- TP to {loc:Kingsmarch} → talk to {npc:Rhodri} to sail to {loc:Ngakanu}

## Ngakanu ⟨Lvl 51⟩
- [SKIP: (Opt)] {loc:Abyss} → {loc:Abyssal Depths} (loot)
- [SKIP: (Opt)] {boss:Mad Butcher} in the large hut (loot)
- Enter {loc:Heart of the Tribe}

## Heart of the Tribe ⟨Lvl 52⟩
- [SKIP: (Opt)] {loc:Meeting House} in the Heart of the Tribe has chests (loot)
- Kill {boss:Tavakai} (Final Act 4 Boss), talk to him
- Return, talk to {npc:Hooded One} → unlocks Act V
