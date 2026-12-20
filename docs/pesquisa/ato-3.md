# Pesquisa — Ato 3 (PoE2 1.0)

## Fontes

- **Rota, passos e recompensas:** guia Domistae poe2-leveling, `poe2_act3_guide.html` (https://github.com/domistae/poe2-leveling, commit de 19/12/2026 "Acts V and VI, Acts I–IV updated for 1.0", licença MIT). Texto extraído abaixo; passos da liga Conquerors removidos.
- **IDs internos, nomes e níveis das áreas:** dados do jogo 1.0.0.5.3 (RePoE, https://github.com/repoe-fork/poe2, `data/world_areas.json`). Tabela em `areas-1.0.0.5.3.md`.
- **Conferência:** dados do ExileXP v0.1.2 para a versão 0.5 (`src/data/acts/act3.ts` do repositório andreins/ExileXP).

## Divergências e decisões

- **Níveis:** usados os do jogo 1.0 (ex. Jungle Ruins 34, Black Chambers 45); o guia usa níveis de personagem.
- **Bônus permanentes:** Silverfist +2 pontos, Blackjaw +10% res. a fogo, Ignagduk +30 Espírito, 2ª Ascensão, Orok Poison (escolha permanente) — Domistae e ExileXP concordam. Altar de Aggorat: +2 pontos nos dois.
- **Sacrificial Heart:** o Domistae marca o farm como opcional, mas o coração é necessário para os +2 pontos de Aggorat; aqui ele é passo principal.
- **Trial of Chaos:** G3_10 e G3_10_Airlock (The Temple of Chaos) ficam na mesma zona.
- **Mecânica da liga (Crag Tooth, Fate of the Vaal):** fora do guia.

## Texto extraído do guia Domistae

  > change: <<Routing>> The steps follow this order — Jungle Ruins → Venom Crypts → Infested Barrens → Chimeral Wetlands (matching the sidebar). You reach the Infested Barrens from the Jungle Ruins, and the Azak Bog is reached later via the Matlan Waterways rather than from the Infested Barrens.

## Sandswept Marsh ⟨Lvl 30⟩
- Talk to {npc:The Hooded One}
- [SKIP: (Opt)] Kill {boss:Rootdredge} [R:gem: Skill Gem Lv9]
- [SKIP: (Opt)] {item:Basket} at Orok Campsite [R:optional: Lesser Jeweller's Orb]
- [SKIP: (Opt)] Hanging tree corpse [R:optional: Magic Ring] [R:gem: Skill Gem Lv9]
- Enter {loc:Ziggurat Encampment}

## Ziggurat Encampment ⟨TOWN⟩
- Talk {npc:Alva}, {npc:Oswald}, {npc:The Hooded One}
- Lvl 30 flask upgrade from the town vendor ({npc:Servi}) — increased recovery + charges
- Enter {loc:Jungle Ruins} (top exit)

## Jungle Ruins ⟨WAYPOINT⟩ ⟨Lvl 30–31⟩
  > cue: <<Visual cue>> Explorer camps. The jungle's explorer camps are no longer just vendors. Talk to the explorers — they point you toward the next area, and the destination is revealed on your minimap. Cuts most of the wandering out of the act.
  > change: <<Fate of the Vaal>> A Vaal Beacon appears in the jungle — your first Fate-of-the-Vaal encounter (a red-stone ring that empowers the pack around it; that dense corrupted pack is the "warning"). Clear the pack to light a crystal — this is beacon 1 of 6. Six beacons across Act 3 open a portal to the Vaal Ruins. See the endgame guide →
- Kill {boss:Mighty Silverfist} [R:default: +2 Skill Points]
  > warning: Dodge slam SIDEWAYS (not backwards) — wave travels in attack direction
- [SKIP: (Opt)] Troubled Camp ({npc:Gwendolyn Albright}) [R:default: Guaranteed Rare Gloves]
- Find WP near {loc:Venom Crypts} → Enter {loc:The Venom Crypts}

## The Venom Crypts ⚠ ⟨Area Lvl 35⟩
  > change: <<Fate of the Vaal>> Another Vaal Beacon spawns here (2 of 6) — clear its pack to light another crystal toward the six needed for the Vaal Ruins.
- [SKIP: (Opt)] Sarcophagus event [R:gem: Guaranteed Lv3 Support]
- Find corpse → loot {item:Orok Poison} → head to the safe zone {loc:A Reprieve}
- TP back to town

## Ziggurat Encampment
- Hand {item:Orok Poison} to {npc:Servi} [R:perm: PERMANENT CHOICE] [R:craft: Artificer's Orb]
  > warning: PERMANENT — cannot change later!• +25% Stun Threshold (popular — logout cures bleeds/freeze)• +30% Elemental Ailment Threshold (good if tree lacks it)• +25% Mana Regeneration (rarely picked)
- Head to the {loc:Infested Barrens} (via the Jungle Ruins for now)

## Infested Barrens ⟨WAYPOINT⟩ ⟨Lvl 31–32⟩
  > change: <<Routing>> You reach the Infested Barrens from the Jungle Ruins.
  > change: <<Fate of the Vaal>> A Vaal Beacon spawns here (3 of 6) — clear its pack toward the six needed for the Vaal Ruins.
- Find/talk {npc:Alva}, take WP near her
- [SKIP: (Opt)] Troubled Camp ({npc:Sebastian Carroway}) [R:default: Guaranteed Rare Boots]
- Enter {loc:Chimeral Wetlands}

## Chimeral Wetlands ⟨WAYPOINT⟩ ⟨Lvl 32–33⟩
  > change: <<Fate of the Vaal>> A Vaal Beacon spawns here (4 of 6) — clear its pack toward the six needed for the Vaal Ruins.
- [SKIP: (Opt)] {loc:Ravaged Camp} → {item:Lost Temple Logbook} (reveals the Temple of Chaos) + gold chest [R:default: Guaranteed Rare Armour]
- [SKIP: (Opt)] Toxic Bloom point of interest ({boss:Noxious Behemoth}) [R:optional: Magic Amulet]
- [SKIP: (Opt)] League mech [R:gem: Skill Gem Lv9]
- Enter {loc:Temple of Chaos} → take WP → return [R:asc: 2nd Ascendancy]
- Kill {boss:Xyclucian, the Chimera} → loot {item:Inscribed Ultimatum}
- Enter {loc:Jiquani's Machinarium} behind boss 2nd Ascendancy (when ready)

## Trial of Chaos ⟨Lvl 33+⟩
- Use {item:Inscribed Ultimatum} at trial entrance
- Pick favorable mods (avoid lightning runes if low Lightning Res)
  > tip: Soul Core skip: dodge roll between slam & twist of placement animation — duplicates core into all sockets
- Complete trial → [R:asc: 2nd Ascendancy]

## Jiquani's Machinarium ⟨Lvl 33⟩
  > tip: Layout = squared U-shape, generators at opposite tips
- Summon/talk {npc:Alva}
- Loot {item:Small Soul Core} → use on Stone Altar next to Alva
- Loot the remaining {item:Small Soul Cores} (4 total) — 1 opens Jiquani's Sanctum, 2 for the optional Blackjaw door or a secret loot room
- Open the Blackjaw door → kill {boss:Blackjaw, the Remnant} → use {item:Flame Core} [R:default: +10% Fire Res]
- Open another door → enter {loc:Jiquani's Sanctum}

## Jiquani's Sanctum ⟨Lvl 33–34⟩
- Summon/talk {npc:Alva}
- Loot 2 {item:Medium Soul Cores}, place in Generators
- Back to start → click {item:Large Soul Core} → kill {boss:Zicoatl, Warden of the Core} → loot core
  > change: <<Fate of the Vaal>> A Vaal Beacon spawns in the Sanctum (5 of 6) — clear its pack toward the six needed for the Vaal Ruins.
  > tip: Paquate's Mechanism (corruption altar) sits in the Sanctum — Vaal-orb-style item corruption while you clear.
- TP to the {loc:Jungle Ruins}

## Jungle Ruins (Return)
  > change: <<Routing>> After the Sanctum you return to the Jungle Ruins (not the Infested Barrens) and use the Large Soul Core on the Stone Altar there to resurface the Matlan Waterways entrance.
- Use the {item:Large Soul Core} on the {item:Stone Altar} → resurfaces the {loc:Matlan Waterways} entrance
- Enter {loc:The Matlan Waterways}

## The Matlan Waterways ⟨Lvl 35⟩
- [SKIP: (Opt)] {loc:Narag's Hut} → kill {boss:Narag of the Vile Word} [R:default: Rare Weapon] [R:craft: Blacksmith's Whetstone]
- Walk over {item:pressure pads} (6–8 per layout) — auto-activate on contact
- Proceed to end of zone — final section is now pre-drained
  > change: <<Canal>> Levers became walk-over pressure pads, and the final canal section ships pre-drained. The old portal-skip is no longer needed — just walk straight through.
  > change: <<Fate of the Vaal>> The 6th and final Vaal Beacon spawns here — energising it completes the set and opens the portal to the Vaal Ruins (enter promptly; the entrance can disappear and stall the quest). See the endgame guide's Fate of the Vaal section →
- [SKIP: (Opt)] {item:Ravaged Corpse} at the Azak Bog entrance → summon {npc:Servi} [R:default: Unidentified Rare Belt]
  > tip: Servi appears here at the entrance only — she is not inside Azak Bog.
- Take the {loc:Azak Bog} side entrance (off the Waterways)

## Azak Bog ⟨WAYPOINT⟩ ⟨Lvl 33–34⟩
  > change: <<Routing>> Azak Bog is now a side zone off the Matlan Waterways (no longer reached from the Drowned City).
- [SKIP: (Opt)] Flameskin rituals [R:optional: Ignagduk's Harvest (Fire Res + Rarity)]
  > tip: Boss arena always top-right; rotation depends on entrance side. Reset farm magic packs around fire shrine for XP
- Kill {boss:Ignagduk, the Bog Witch} → use {item:Gemrot Skull} [R:default: +30 Spirit] [R:gem: Uncut Spirit Gem Lv10]
- Return {item:Ignagduk's Ghastly Spear} to {npc:Servi} in town [R:default: Charm (choice of 5)]
  > tip: Thawing, Staunching, Antidote, Dousing or Grounding Charm
- TP back to town

## Ziggurat Encampment
- Downstairs → talk {npc:Alva}
- Enter {loc:The Drowned City} (bottom exit)

## The Drowned City ⟨Lvl 35–36⟩
  > tip: Layout is fixed and mirrors Utzaal — the post-bridge chokepoint here is where Viper later ambushes in Utzaal.
- Find {loc:Apex of Filth} → take WP → return
- Find {loc:The Molten Vault} → take WP → return
- [SKIP: (Opt)] {loc:Drowned Quarters} — hidden rooms/doors with rare monsters, gold & chests [R:default: Rune drops]
  > warning: A Crawler swarm ambushes a chokepoint just after a bridge-with-checkpoint — has loot. Drowning orbs (teal) cut vision and kill if you linger; keep moving.
- TP to {loc:The Molten Vault} (1st char) or town

## The Molten Vault ⟨WAYPOINT⟩ ⟨Lvl 36⟩
- (1st char) Kill {boss:Mektul, the Forgemaster} [R:craft: Forgemaster's Bench] [R:gem: Uncut Skill Gem Lv10] [R:craft: Artificer's Orb]
  > tip: Return Hammer of Kamasa to Oswald in town to unlock the bench. It was called the Reforging Bench before 1.0. Skip on alt characters
  > warning: Mektul has a ~4-minute molten-flood timer — overlevel and bring Fire Res.
  > tip: [SKIP: (Opt)] Frost Cores → Stone Altars clear the Molten Flow blockages → Gold Chests.
- TP back to town

## Ziggurat Encampment
- Talk to {npc:Oswald}
- TP to {loc:Apex of Filth}

## Apex of Filth ⟨WAYPOINT⟩ ⟨Lvl 36–37⟩
- [SKIP: (Opt)] Find 3 Mushrooms → use the Cauldron ({npc:Cauldron Keeper}) [R:optional: Quality Life/Mana Flasks]
  > tip: Pass through bottleneck-with-checkpoint, then check the back corners. The {npc:Cauldron Keeper} is also a secret vendor — caster gear + jewellery.
- Kill {boss:Queen of Filth} → loot {item:Temple Door Idol}
  > warning: Stay close to her — moving away triggers ultimate rolling slam
- TP back to town

## Ziggurat Encampment
- Downstairs → talk {npc:Alva}
- Door behind her → enter {loc:Temple of Kopec}

## Temple of Kopec ⟨Lvl 37⟩
  > tip: Each floor is a triangle — far corner has 50% chance of being correct. Always check it first
- Kill {boss:Ketzuli, High Priest of the Sun} (upstairs)
  > warning: Indoors the sunlight stacks a burning debuff — stay in the shade between packs.
- Talk {npc:Alva}, wait for lore

## Ziggurat Encampment
- Take the Gateway
- Downstairs → enter {loc:Utzaal}

## Utzaal ⟨Lvl 38–39⟩
  > tip: Same layout as Drowned City. Follow the paved road — it leads to Viper
- [SKIP: (Opt)] Farm {item:Sacrificial Heart} from Vaal Goliaths (canister on shoulder)
  > tip: Can also drop in Aggorat — only specific monster type drops it
- [SKIP: (Opt)] Side doors for idols (sell to Oswald for gold)
  > tip: [SKIP: (Opt)] A Chaos Statue here grants an Inscribed Ultimatum usable in the Temple of Chaos.
- Kill {boss:Viper Napuatzi}
  > warning: Highly mobile + evasive — bait first attack cycle from consistent position to predict her
- Enter {loc:Aggorat}

## Aggorat ⟨Lvl 39–40⟩
  > tip: Town crier chanting tells you the right direction. Edge of pyramid = boss
- Find {item:Sacrificial Altar} (top right of map)
- Place {item:Sacrificial Heart} → stab with Dagger [R:default: +2 Skill Points]
- [SKIP: (Opt)] League mech (Crag Tooth) [R:craft: Vaal Orb]
- Enter {loc:The Black Chambers} (top left of map)

## The Black Chambers ⟨Lvl 40–42⟩
- Kill {boss:Doryani, Royal Thaumaturge} (Act Boss)
  > warning: Three phases: caster → Doryani's Triumph mech below 50% (rage → fortifying buff before engaging) → airborne phase.
- Wait for loot (~30s)
- TP back to town

## Ziggurat Encampment (End of Act)
- Talk to {npc:Doryani}
- Talk {npc:Doryani} again → {npc:Alva} → {npc:Hooded One} → {npc:Alva}
  > success: Act III Complete — proceed to Act IV (Kingsmarch) ← Act II Index Act IV →
