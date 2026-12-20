# Pesquisa — Ato 1 (PoE2 1.0)

## Fontes

- **Rota, passos e recompensas:** guia Domistae poe2-leveling, `poe2_act1_guide.html` (https://github.com/domistae/poe2-leveling, commit de 19/12/2026 "Acts V and VI, Acts I–IV updated for 1.0", licença MIT). Texto extraído abaixo; passos da liga Conquerors removidos.
- **IDs internos, nomes e níveis das áreas:** dados do jogo 1.0.0.5.3 (RePoE, https://github.com/repoe-fork/poe2, `data/world_areas.json`). Tabela em `areas-1.0.0.5.3.md`.
- **Conferência:** dados do ExileXP v0.1.2 para a versão 0.5 (`src/data/acts/act1.ts` do repositório andreins/ExileXP).

## Divergências e decisões

- **Níveis:** o guia usa níveis de personagem da 0.5 (ex. Grelwood 3–5, Ogham Manor 13–14); os dados do jogo 1.0 dão o nível da área (Grelwood 4, Ogham Manor 15). Usamos os do jogo.
- **Bônus permanentes:** Beira +10% res. a frio, Crowbell +2 pontos, King in the Mists +30 Espírito, Una's Lute +2 pontos, Candlemass +20 vida — Domistae (1.0) e ExileXP (0.5) concordam.
- **Sub-áreas:** Mud Burrow (G1_3) entra em Clearfell; Root Hollow (G1_10) entra em The Grelwood; Mausoleum (G1_8) e Tomb (G1_9) entram no Cemetery.
- **Nomes:** usamos o nome dos dados do jogo (ex. "The Riverbank"), não o do guia ("Riverbank").

## Texto extraído do guia Domistae


## Riverbank ⟨Lvl 1⟩
- Talk to {npc:Wounded Man}, equip starter weapon
- Loot Large Chests, equip items + skills
- Kill {boss:The Bloated Miller}
- Enter {loc:Clearfell Encampment} behind boss

## Clearfell Encampment ⟨TOWN⟩ ⟨Lvl 2⟩
- Talk to {npc:Renly} [R:gem: Skill Gem Lv1]
- Enter {loc:Clearfell}

## Clearfell ⟨Lvl 2–3⟩
  > change: <<Verisium Anvil>> The Anvil is not unlocked here — you unlock it by completing The Runeseeker quest in Act 4. After that, {npc:Farrow} can be placed in your Hideout, and Farrow / Dannig / Expedition are core Atlas content. See the Act 4 guide.
- Kill {boss:Beira of the Rotten Pack} (north) [R:default: +10% Cold Res]
- [SKIP: (Opt)] {loc:Mud Burrow} → {boss:The Devourer} [R:gem: Skill Gem Lv2]
  > tip: A {loc:waypoint} sits right next to {loc:Mud Burrow}; the bridge onward leads to {loc:The Grelwood}
  > tip: After the kill, talk to {npc:Renly} in town for a Support Gem Lv1
- [SKIP: (Opt)] {item:Abandoned Stash} (inside the {loc:Mysterious Campsite}) [R:gem: Skill Gem Lv1]
- Enter {loc:The Grelwood}

## The Grelwood ⟨WAYPOINT⟩ ⟨Lvl 3–5⟩
  > cue: <<Visual cue>> Glowing roots. Magical roots with a subtle glow thread through the Grelwood and all lead the same way — toward the {loc:Tree of Souls}. Separately, follow the river upstream and it always brings you to the {loc:Red Vale} entrance.
- Find/summon/talk {npc:Una}
- Take {loc:waypoint}
- Enter {loc:Grim Tangle} → take WP → return
- Enter {loc:The Red Vale} → take WP → return
- [SKIP: (Opt)] Kill {boss:Gerung, the Brambleghast} [R:gem: Skill Gem Lv2]
- [SKIP: (Opt)] Hut with Cauldron (medium life + mana flasks) → {boss:Areagne} [R:gem: Support Gem Lv1]
  > tip: Areagne is the hardest early fight — frost bomb chills her, makes it manageable
- Enter {loc:The Red Vale}

## The Red Vale ⟨WAYPOINT⟩ ⟨Lvl 5–6⟩
- Find 3 {item:Obelisks of Rust} → loot {item:Runed Girdle}, {item:Runed Guard} and {item:Runed Skull Cap} (one at each)
- {boss:The Rust King} spawns on last obelisk [R:gem: Skill Gem Lv3]
  > tip: Kite mobs under his feet for AoE damage uptime
- TP back to town

## Clearfell Encampment
- Talk to {npc:Renly}, get {item:Runed Spikes}
- TP to {loc:Grelwood}

## The Grelwood (Return)
- Activate 3 {item:Runic Seals}
- Talk to {npc:Una} (frees {npc:The Hooded One})
- Waypoint to {loc:Grim Tangle} → summon {npc:Una} there (no trip to town needed)

## Grim Tangle ⟨WAYPOINT⟩ ⟨Lvl 6⟩
  > cue: <<Visual cue>> Mushrooms and caskets. Clusters of mushrooms on the ground mean the {loc:Grim Tangle} entrance is nearby — follow them toward the Druid. A separate trail of caskets runs toward the {loc:Cemetery of the Eternals}. The two diverge, so pick the trail matching your objective.
- [SKIP: (Opt)] Kill {boss:Ervig, the Rotted Druid} [R:gem: Support Gem]
- Enter {loc:Cemetery of the Eternals}

## Cemetery of the Eternals ⟨Lvl 6–9⟩
- Talk to {npc:Lachlann the Lost}
- [SKIP: (Opt)] {item:Ancient Ruins} (sarcophagus near checkpoint) [R:optional: Iron or Lazuli Ring]
- {loc:Mausoleum of the Praetor} → {boss:Draven} → {item:Draven's Memorial Key Piece}, TP back
- [SKIP: (Opt)] {loc:Mausoleum of the Praetor} — {item:Forgotten Riches} hidden cache [R:optional: Loot] [R:craft: Gold]
  > cue: <<Visual cue>> Lit pillar switch. The {item:Forgotten Riches} cache sits behind a large sarcophagus near a checkpoint. The hidden switch is on a nearby pillar and lights up as you approach it — that glow is the tell. Pure loot (gold + rare chests, no guaranteed item), and it is repeatable by resetting the zone from the waypoint.
- {loc:Tomb of the Consort} → {boss:Asinia} → {item:Asinia's Memorial Key Piece}, TP back
- [SKIP: (Opt)] {item:Haunted Treasure} secret [R:gem: Support Gem Lv1]
- Open {item:Memorial Gate} next to Lachlann
- Kill {boss:Lachlann}, loot Ring [R:gem: Skill Gem Lv3]
- Exit to {loc:Hunting Grounds} — take {item:Waypoint} [R:default: WP]
- TP to town

## Clearfell Encampment
- Talk to {npc:Finn}, {npc:Una}, {npc:The Hooded One} [R:gem: Support Gem]
  > tip: <<Revival>> {npc:The Hooded One} revives upon return — Identify is now available
- (1st char) Talk to {npc:Renly} → starts Finding the Forge

## Hunting Grounds ⟨WAYPOINT⟩ ⟨Lvl 10⟩
  > cue: <<Visual cue>> Locust trail. Completing this zone's small ritual encounter spawns a trail of locusts running straight to the {loc:Freythorn} entrance. Ritual chains always point to the next-closest one — the same trick carries into endgame rituals.
  > cue: <<Visual cue>> Blood trails + signpost. Crowbells peck at dead livestock and leave blood trails leading directly to the boss — a "farm-to-table" path straight to {boss:The Crowbell}. A signpost on the road points the way onward to {loc:Ogham Farmlands} — the Farmlands come first, the Village is the zone after.
- [SKIP: (Opt)] Talk to {npc:Delwyn} — starts the wisp mechanic only
- Kill {boss:The Crowbell} [R:default: +2 Skill Points]
  > warning: Watch slam attacks — can one-shot. Boss flees at low HP, kite carefully
- Enter {loc:Freythorn} → take WP → return
- Enter {loc:Ogham Farmlands} → take WP → return
- Small ritual event (not near the start of the zone) — do this one, it spawns the locust trail [R:gem: Support Gem Lv1]
- TP to {loc:Freythorn}

## Freythorn ⟨WAYPOINT⟩ ⟨Lvl 11–12⟩
- Activate 3 small {item:Ritual Altars}
  > cue: <<Visual cue>> Smoke tendrils. The big central altar trails smoke that reaches out toward each of the three small {item:Ritual Altars} — follow a tendril and it leads you straight to one. No need to sweep the zone.
- Big Ritual Altar → kill {boss:The King in the Mists} [R:default: +30 Spirit] [R:gem: Spirit Gem Lv4 (Persistent Buff)]
  > tip: {npc:Aoife} spawns in this fight (Druid class only?) and drops a spirit gem
  > warning: Phase 2: dodge totem summons + curses (stand still vs keep moving differ)
- [SKIP: (Opt)] {item:Ominous Altars} → cleanse, then claim a Charm from {npc:Finn} in town [R:optional: Ruby/Sapphire/Topaz Charm]
- TP to {loc:Ogham Farmlands}

## Ogham Farmlands ⟨WAYPOINT⟩ ⟨Lvl 12⟩
- {item:Una's Lute Box} in house near checkpoint → {item:Una's Lute} [R:default: +2 Skill Points]
  > tip: Deliver to Una in town for the reward
- [SKIP: (Opt)] Rare dogs in crop circle [R:gem: Skill Gem Lv4]
- Enter {loc:Ogham Village}

## Ogham Village ⟨Lvl 12–13⟩
- (1st char) {item:Smithing Tools} in house → bring them to {npc:Renly} [R:craft: Salvage Bench]
  > cue: <<Visual cue>> Cobble road. Follow the paved cobble road through the village — it runs straight to the smithing house. Stay on the stone rather than cutting between buildings and you land on the Smithing Tools and the Blacksmith's Chest without searching.
- [SKIP: (Opt)] {item:Blacksmith's Chest} same house [R:optional: Blank Rune + Artificer's Orb]
- Kill {boss:The Executioner} [R:gem: Support Gem Lv1]
  > tip: Fight is mostly in the north of the village
- Upstairs → Lever → talk to {npc:Leitis} (otherwise she does not come to town)
- Enter {loc:The Manor Ramparts}

## The Manor Ramparts ⟨WAYPOINT⟩ ⟨Lvl 13⟩
- Take the waypoint to town → talk to {npc:Leitis} [R:gem: Uncut Skill Gem Lv5]
- [SKIP: (Opt)] {item:Gallows} secret (rope on hanging man, near checkpoint) [R:gem: Support Gem Lv1]
  > tip: Confirm Lvl 10 flask + Lvl 11 chest piece before entering Manor — much safer
- Enter {loc:Ogham Manor}

## Ogham Manor ⟨Lvl 13–14⟩
- Kill {boss:Candlemass} (1st floor) [R:default: +20 Max Life]
  > tip: Usually after the first walkway (when you first see the Count), sometimes earlier — drops Essence + double-res belt
- Downstairs → kill {boss:Geonor} (Act Boss)
  > tip: Manor descent: take each floor heading the opposite direction from the floor above — retrace how you crossed the walkway
  > warning: Phase 2: dodge roll under his sword. Frost bomb at start of Phase 2 chills him
- TP back to town

## Clearfell Encampment (End of Act)
- Talk to all NPCs [R:gem: Uncut Support Gem]
- Talk to {npc:The Hooded One} → "Follow the Beast's Trail"
  > success: Act I Complete — proceed to Act II ← Index Act II →
