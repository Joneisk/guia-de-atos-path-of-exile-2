# Pesquisa — Ato 2 (PoE2 1.0)

## Fontes

- **Rota, passos e recompensas:** guia Domistae poe2-leveling, `poe2_act2_guide.html` (https://github.com/domistae/poe2-leveling, commit de 19/12/2026 "Acts V and VI, Acts I–IV updated for 1.0", licença MIT). Texto extraído abaixo; passos da liga Conquerors removidos.
- **IDs internos, nomes e níveis das áreas:** dados do jogo 1.0.0.5.3 (RePoE, https://github.com/repoe-fork/poe2, `data/world_areas.json`). Tabela em `areas-1.0.0.5.3.md`.
- **Conferência:** dados do ExileXP v0.1.2 para a versão 0.5 (`src/data/acts/act2.ts` do repositório andreins/ExileXP).

## Divergências e decisões

- **Valley of the Titans:** Domistae (1.0) diz "+1 espaço de Charm + escolha de bônus"; ExileXP (0.5) diz "+30% cargas de Charm". Marcado como não confirmado.
- **Heart of Keth:** não existe como área separada nos dados do jogo 1.0; os passos dele ficam em Buried Shrines.
- **Trial of the Sekhemas:** nível da área 22 nos dados; o guia recomenda fazer com nível 28 usando a Djinn Barya de Deshar.
- **Dreadnought:** G2_11 (The Dreadnought's Wake) e G2_12 (Dreadnought) ficam na mesma zona.
- **Bônus permanentes:** Kabala +2, Fallen Dekhara +2, Sisters of Garukhan +10% res. a raio, 1ª Ascensão — Domistae e ExileXP concordam.

## Texto extraído do guia Domistae


## Vastiri Outskirts ⟨Lvl 14–15⟩
- Talk to {npc:The Hooded One}
- Kill {boss:Rathbreaker}
- TP back to start of zone
- Talk to {npc:Zarka} [R:gem: Uncut Skill Gem Lv5]
- Enter {loc:The Ardura Caravan}

## The Ardura Caravan ⟨TOWN⟩
- Talk to {npc:Hooded One} + {npc:Sekhema Asala} (×2)
- Use the {item:Desert Map} → travel to {loc:Mawdun Quarry}

## Mawdun Quarry ⟨Lvl 15⟩
- [SKIP: (Opt)] {item:Faridun War Cache} near checkpoint [R:optional: Artificer's Orb]
- Enter {loc:Mawdun Mine} (follow checkpoints)

## Mawdun Mine ⟨Lvl 16⟩
  > cue: <<Visual cue>> Railroad tracks. Follow the railroad tracks through the mine. At each intersection take the turnout that connects the tracks — staying on connected rail keeps you on the critical path and skips the dead ends.
- Kill {boss:Rudja} [R:gem: Uncut Skill Gem Lv6]
- Talk to {npc:Risu} in cage
- TP back to town

## The Ardura Caravan
- Talk to {npc:Risu} + {npc:Sekhema Asala}
- Travel to {loc:Traitor's Passage}

## Traitor's Passage ⟨Lvl 17⟩
  > cue: <<Visual cue>> Maraketh parchment. The passage now always generates with one guaranteed intersection. The branch strung with parchment — the paper the Maraketh use to bind djinns — leads to {npc:Balbala}. The other branch is the exit. You cannot miss the split.
- Interact with {item:Ancient Seal} door + Runic Seals
- [SKIP: (Opt)] Kill {boss:Balbala, the Traitor} [R:asc: Djinn Barya (Lvl 22)]
  > tip: Most builds skip — get backup Barya from Deshar vultures (less mobile fight, better XP at Lvl 28)
- [SKIP: (Opt)] {item:Bell Chest} in dead end [R:gem: Uncut Skill Gem Lv6]
- Enter {loc:The Halani Gates} (stairs up)

## The Halani Gates ⟨Lvl 18⟩
- Summon {npc:Asala} to open gates
  > tip: If Asala lags behind on terra-cotta soldiers, reset checkpoint — she'll snap to you
  > tip: Push forward to the command tents for loot before opening the gates
- Kill {boss:Jamanra} (first encounter)
- Stairs down, search checkpoint
- TP back to town

## The Ardura Caravan
- Talk to {npc:Shambrin}, {npc:Zarka}, {npc:Sekhema Asala} [R:gem: Uncut Skill Gem Lv7]
- Travel to {loc:Trial of Sekhemas} → take WP [R:asc: Run later at Lvl 28]
- TP back → travel to {loc:Mastodon Badlands}

## Mastodon Badlands ⟨Lvl 19–20⟩
  > cue: <<Visual cue>> Cracks in the ground. To find the Lightless Passage and track down the abyssal here, look for cracks in the ground — follow them and they lead straight to the lair, letting you find and unlock the Well of Souls.
  > tip: Run this BEFORE Keth — pushes Keth's level up so Kabala drops Lvl 7 gem
- [SKIP: (Opt)] {item:Shrine of Bones} (Effigy) near checkpoint [R:gem: Support Gem Lv2]
- Enter {loc:The Bone Pits}

## The Bone Pits ⟨Lvl 20–21⟩
  > tip: Loot the Effigy at the checkpoint on your way through
- Kill hyenas until {item:Sun Clan Relic} drops
  > tip: Tall hyenas (Goliaths) have higher drop chance. Save for Valley of the Titans altar
- Kill {boss:Iktab & Ekbab} → loot {item:Mastodon Tusks}
  > tip: Preserved Witness (Abyss objective): a target you survive/escort through a gauntlet for high-tier loot. Tends to spawn in the Lightless Passage / Well of Souls alongside mini-bosses like the Desiccated Lich — optional, build-dependent
- TP back to town

## The Ardura Caravan
- Give the {item:Mastodon Tusks} to {npc:Zarka} [R:gem: Uncut Support Gem Lv2]
- Travel to {loc:Keth}

## Keth ⟨Lvl 22⟩
- Kill snakes until {item:Kabala Clan Relic} drops
- [SKIP: (Opt)] {item:Abandoned Prayer} (down the stairs) [R:optional: Magic Amulet]
- Kill {boss:Kabala, Constrictor Queen} (the {loc:Venom Pit}) [R:default: +2 Skill Points]
  > tip: Drops Lvl 7 skill gem because Mastodon was done first — useful for all classes
- Enter {loc:The Lost City}

## The Lost City ⟨Lvl 23⟩
- [SKIP: (Opt)] Kill {boss:Ninth Treasure of Keth} (the {loc:Galleria}) [R:optional: Jewel]
- [SKIP: (Opt)] {item:Golden Tomb} [R:gem: Spirit Gem Lv7]
- Enter {loc:Buried Shrines}

## Buried Shrines ⟨Lvl 23⟩
- [SKIP: (Opt)] Guarded sarcophagus [R:gem: Support Gem (Lesser Jeweller's Orb)]
- [SKIP: (Opt)] Choose Offering: Fire, Water or Lightning [R:optional: Ruby / Sapphire / Topaz Ring + matching Lesser Rune]
- Enter {loc:The Heart of Keth}

## The Heart of Keth ⟨Lvl 24⟩
  > tip: Descend through the Vestibule (crumbling floors, acid-bursting hydrozoids) to the Halani Shrine at the bottom — that is where {boss:Azarian} waits
- Kill {boss:Azarian}
- Talk {npc:Water Goddess (Halani)} → {item:Everburning Cinders} → ignite Goddess [R:default: Essence of Water]
- TP back to town

## The Ardura Caravan
- Give the {item:Essence of Water} to {npc:Zarka} [R:gem: Uncut Support Gem Lv2]
- Travel to {loc:Valley of the Titans}

## Valley of the Titans ⟨WAYPOINT⟩ ⟨Lvl 25⟩
  > cue: <<Visual cue>> Titan heads. The giant buried titan heads are visible from the moment you enter. Each has an entrance nearby leading to a short linear canyon with a seal at the end and a portal back — so the whole zone's layout reads at a glance instead of being explored blind.
- Find 3 {item:Ancient Seals} (perimeter)
- Find {item:Medallion} (Relic Altar), place both relics [R:choice: +1 Charm Slot + choose buff]
  > tip: The Relic Altar sits on a side path off one of the routes to the Ancient Seals
  > tip: Grants +1 Charm Slot plus your choice of 30% increased Charm Charges gained OR 30% increased Charm Effect Duration (changeable later)
- Enter {loc:The Titan Grotto}

## The Titan Grotto ⟨Lvl 25–26⟩
- Kill {boss:Zalmarath, the Colossus} → loot {item:Flame Ruby}
- TP back to town

## The Ardura Caravan
- Give the {item:Flame Ruby} to {npc:Zarka} [R:gem: Uncut Support Gem Lv2] → {item:Horn of the Vastiri}, then talk to {npc:Sekhema Asala}
- Travel to {loc:Traitor's Passage} (don't enter)
- Sound {item:Horn} at top of caravan
- Talk to {npc:Sekhema Asala}
- Travel to {loc:Deshar}

## Deshar ⟨Lvl 26–27⟩
- Find/loot {item:Fallen Dekhara} near tower [R:default: +2 Skill Points]
  > tip: Loot the {item:Final Letter} and bring it to {npc:Shambrin} in town for the reward
- Kill the {boss:Watchful Twins} (two vultures) on side area [R:asc: Backup Djinn Barya (Lvl 28)]
  > success: This is the easy ascend path — much simpler than Balbala for all classes
- [SKIP: (Opt)] {item:The Unremembered} (skeleton) near checkpoint [R:optional: Artificer's Orb]
- Enter {loc:Path of Mourning}

## Path of Mourning ⟨Lvl 27⟩
  > tip: Trust the overworld map for direction — exit is straightforward
- [SKIP: (Opt)] Shifting Vases / Hushed Urn encounter [R:optional: 4 rares + Support Gem Lv2]
- Enter {loc:The Spires of Deshar}

## The Spires of Deshar ⟨Lvl 27⟩
- Interact with {item:Sisters of Garukhan} shrine [R:default: +10% Lightning Res]
- Kill {boss:Tor Gul}
  > warning: One of the hardest fights in Act II — cap lightning res, watch defiler attacks
- TP back to town → speak with {npc:Sekhema Asala} (×2)

## Trial of the Sekhemas ⟨WAYPOINT⟩ ⟨Lvl 28⟩
  > change: <<1.0 changes>> Damage to your Runic Ward now also costs Honour; your maximum Ward is still added to your starting Honour. The bench at the Trial entrance is now called the Forgemaster's Bench (it was the Reforging Bench). The Verisium Anvil is an Act 4 unlock, so you will usually have no Runic Ward yet at this point.
- On entry, manually pick the {item:Lvl 28 Djinn Barya} (Deshar vultures) — not the default Lvl 22 Balbala one
- Set relic affinity to keep your inventory clean
- Room priority: Ritual > Chalice > Hourglass > Gauntlet
  > tip: Hourglass: kill rares to chunk the timer · Chalice: points to rare locations
- Complete the trial ({boss:Rattlecage, the Earthbreaker}) → [R:asc: 1st Ascendancy] [R:gem: Uncut Spirit Gem (first kill)]
  > tip: Smith of Kitava (Warrior): stash a white chest piece first — ascending locks you out of magic/rare chests

## The Dreadnought ⟨Lvl 28–29⟩
- Travel to {loc:The Dreadnought}
- Kill {boss:Jamanra, the Abomination} (Act Boss)
  > tip: Already starts armor-broken. ~55k phys damage = stuns him before lightning fence phase
- TP back to town

## The Ardura Caravan (End of Act)
- Exit caravan (top left) → talk {npc:Hooded One} → wait animation
- Back → talk {npc:Sekhema Asala} → "Travel to the Sandswept Marsh"
  > success: Act II Complete — proceed to Act III ← Act I Index Act III →


## Conferência de 21/12/2026

- **Ancient Vows (Valley of the Titans):** +1 espaço de Charm mais +30% cargas **ou** +30% duração de Charm, trocável no altar. Confirmado pela poe2wiki (Ancient Vows) e poe2db (Valley of the Titans). "?" removido.
