// Tutorial: Advanced Modding (Tutorials v2, 2026-12-16). Content current to Update 45 "Tau", hotfix 45.0.3.
// Every number below comes from wiki.warframe.com; each section cites its pages.
// Spoiler policy: Tau drop locations, the Umbra story, Helminth and Archon Shards sit inside `spoiler` blocks.
TUTORIALS.push({
  slug: "advanced-modding",
  order: 3,
  level: 2,
  tags: [{ en: "Builds" }],
  // wiki: https://wiki.warframe.com/w/Arsenal (File:Arsenal_Upgrade_Screen_41.0.7.png)
  cover: { img: "https://wiki.warframe.com/images/Arsenal_Upgrade_Screen_41.0.7.png", position: "center 35%" },
  title: { en: "Advanced Modding" },
  summary: { en: "Capacity math, Forma, elements, crits and status, special mods, Arcanes and the new Riven rules, ending with a step-by-step Rhino build." },
  intro: { en: "For players whose first Warframes and weapons are reaching rank 30 and who want builds that hold up in harder missions. You will learn how capacity and polarity work, how damage and status are put together, what special mods, Arcanes and Rivens add, and then mod a Rhino step by step." },
  minutes: 15,
  requires: null,
  sections: [
    // wiki: https://wiki.warframe.com/w/Mod (Mod Capacity, polarity drain rules), https://wiki.warframe.com/w/Polarity,
    //       https://wiki.warframe.com/w/Orokin_Reactor, https://wiki.warframe.com/w/Orokin_Catalyst, https://wiki.warframe.com/w/Aura,
    //       https://wiki.warframe.com/w/Stance, https://wiki.warframe.com/w/Serration, https://wiki.warframe.com/w/Intensify,
    //       https://wiki.warframe.com/w/Steel_Charge, https://wiki.warframe.com/w/Fusion
    {
      id: "capacity",
      title: { en: "Capacity math" },
      lede: { en: "How many mods fit on an item, and why a rank 30 item can still run out of room." },
      hero: {
        img: "https://wiki.warframe.com/images/Aura_mech.png",
        alt: { en: "Three Arsenal capacity bars reading 60, 74 and 67" },
        caption: { en: "The same Warframe with a Reactor and no Aura (60), a matching Aura (+14) and a mismatched Aura (+7)." },
      },
      blocks: [
        { type: "p", text: { en: "Every Warframe and weapon has a [[mod capacity]] equal to its rank, so a rank 30 item has 30 points to spend (a few items go to rank 40). Each mod has a **drain**: its cost at rank 0 plus 1 for every rank you add. A max-rank Serration (rank 10) drains 14. You raise a mod's rank with {{glossary:endo|Endo}} and Credits." } },
        { type: "p", text: { en: "Three things change the math:" } },
        {
          type: "list",
          items: [
            { en: "**Orokin Reactor** (Warframes) and **Orokin Catalyst** (weapons) double capacity, so rank 30 becomes 60. Each item takes one, and Forma never removes it." },
            { en: "**Polarity**: a mod in a slot with its own symbol costs [[half, rounded up]]. In a slot with a different symbol it costs about a quarter more. A slot with no symbol charges the normal price." },
            { en: "**Aura and Stance mods** add capacity instead of using it. A matching polarity doubles what they give; a mismatched one gives less." },
          ],
        },
        {
          type: "table",
          head: [{ en: "Mod and slot" }, { en: "Capacity" }, { en: "Rule" }],
          rows: [
            [{ en: "Serration (14), slot with no polarity" }, { en: "14" }, { en: "Full price" }],
            [{ en: "Serration (14), Madurai slot" }, { en: "7" }, { en: "Matching: half" }],
            [{ en: "Serration (14), Vazarin slot" }, { en: "18" }, { en: "Mismatched: about +25%" }],
            [{ en: "Intensify (11), Madurai slot" }, { en: "6" }, { en: "Half of 11 is 5.5, rounded up" }],
            [{ en: "Steel Charge Aura (9), Madurai Aura slot" }, { en: "+18" }, { en: "Matching Aura: doubled" }],
            [{ en: "Steel Charge Aura (9), Naramon Aura slot" }, { en: "+7" }, { en: "Mismatched Aura: reduced" }],
          ],
          caption: { en: "Serration, Intensify and Steel Charge are all Madurai mods. Values at max rank." },
        },
        { type: "h3", text: { en: "Worked example" } },
        { type: "p", text: { en: "A rank 30 {{frame:rhino|Rhino}} has 30 capacity. Add an Orokin Reactor and he has 60. His Aura slot is Madurai, so a max-rank Steel Charge (Madurai, gives 9) adds 18: 60 + 18 = **78**, the most a Warframe with one Aura slot can reach. Without the Reactor the same Rhino tops out at 48, which is why the Reactor comes first." } },
        { type: "callout", kind: "tip", title: { en: "Getting Reactors and Catalysts" }, text: { en: "Both cost 20 platinum in the Market or 75 Cred in the {{glossary:nightwave|Nightwave}} shop. Their blueprints also drop from Sorties, Invasions and Daily Tribute milestones. Save them for gear you really use." } },
      ],
    },

    // wiki: https://wiki.warframe.com/w/Forma, https://wiki.warframe.com/w/Polarity, https://wiki.warframe.com/w/Mod (minimum capacity),
    //       https://wiki.warframe.com/w/Exilus_Warframe_Adapter, https://wiki.warframe.com/w/Exilus_Weapon_Adapter,
    //       https://wiki.warframe.com/w/Primary_Arcane_Adapter, https://wiki.warframe.com/w/Secondary_Arcane_Adapter,
    //       https://wiki.warframe.com/w/Melee_Arcane_Adapter, https://wiki.warframe.com/w/Arcane_Enhancement
    {
      id: "polarities",
      title: { en: "Polarities, Forma and adapters" },
      lede: { en: "How to reshape an item's slots so your best mods cost less, and how to open the extra slots." },
      hero: {
        img: "https://wiki.warframe.com/images/ModSlotPolarization.png",
        alt: { en: "The Polarize screen in the Arsenal, showing a melee weapon's mod slots" },
        caption: { en: "Polarizing a slot. Each Forma changes one slot and resets the item to unranked." },
      },
      blocks: [
        { type: "p", text: { en: "A {{glossary:forma|Forma}} changes the polarity of one mod slot. It only works on max-rank gear (rank 30) and [[resets the item to unranked]], so you level it again. The Reactor or Catalyst stays, and leveling again gives no new Mastery. Even unranked, the item keeps 15 capacity plus 1 per 2 Mastery Ranks." } },
        { type: "p", text: { en: "The symbols you will use most:" } },
        {
          type: "list",
          items: [
            { en: "**Madurai** (V): damage and ability strength, like Serration and Intensify." },
            { en: "**Vazarin** (D): defense, like Vitality and Steel Fiber." },
            { en: "**Naramon** (dash): utility, like Streamline, Stretch and Flow." },
            { en: "**Zenurik** (scratch): Warframe augments and some Stances. **Unairu** (R) is for some Stances and **Penjaga** (Y) for companion precepts." },
          ],
        },
        { type: "p", text: { en: "Put Forma under your most expensive mods first: a 14-drain mod in a matching slot saves 7 points, a 4-drain mod only 2. Once an item has been polarized, **Swap Polarity** lets you move its polarities around without another reset." } },
        { type: "p", text: { en: "Special Forma: **Omni Forma** makes a slot that matches any polarity except Umbra, **Stance Forma** does the same for a melee Stance slot, and **Umbra Forma** adds the Umbra polarity (see Late-game upgrades). Forma blueprints drop from {{glossary:relics|Void Relics}}; a built Forma costs 20 platinum, or 35 for three." } },
        { type: "h3", text: { en: "Exilus and Arcane slots" } },
        {
          type: "list",
          items: [
            { en: "**Exilus slot**: one extra slot for utility and mobility mods on every Warframe, Primary and Secondary (Melee later in the game). Unlock it with an **Exilus Warframe Adapter** or **Exilus Weapon Adapter**, 20 platinum each. Warframe adapters also come from Sorties and the Natah quest; weapon adapter blueprints from any faction Syndicate. Mods in this slot still use capacity." },
            { en: "**Arcane slots**: every Warframe has two. A weapon has one, opened with a **Primary**, **Secondary** or **Melee Arcane Adapter**. The Primary and Secondary adapters cost 20 platinum (listed once you unlock {{glossary:steel-path|The Steel Path}}) or 15 Steel Essence from Teshin." },
          ],
        },
      ],
    },

    // wiki: https://wiki.warframe.com/w/Damage (Physical, Elemental, Modding), https://wiki.warframe.com/w/Status_Effect,
    //       https://wiki.warframe.com/w/Heavy_Trauma, https://wiki.warframe.com/w/Sawtooth_Clip, https://wiki.warframe.com/w/Piercing_Caliber (U45),
    //       https://wiki.warframe.com/w/Damage/Tau_Damage, https://wiki.warframe.com/w/Sensate_Rounds, https://wiki.warframe.com/w/Sensate_Strike (U45)
    {
      id: "damage",
      title: { en: "Elements, mod order and status" },
      lede: { en: "How elemental mods combine, why their order matters, and what Update 45 changed for physical damage." },
      hero: {
        img: "https://wiki.warframe.com/images/ElementalDamageGraph.png",
        alt: { en: "A wheel of the four base elements with the six combined elements between them" },
        caption: { en: "Heat, Cold, Electricity and Toxin pair up into six combined elements." },
      },
      blocks: [
        { type: "p", text: { en: "Most weapons deal physical damage: **Impact**, **Puncture** and **Slash**. Elemental mods add one of four base elements (Heat, Cold, Electricity, Toxin), and two base elements on the same weapon always merge into a [[combined element]]. Once merged, the base elements and their status effects are gone." } },
        {
          type: "table",
          head: [{ en: "Combine" }, { en: "Result" }, { en: "Status effect" }],
          rows: [
            [{ en: "Heat + Cold" }, { en: "Blast" }, { en: "Delayed explosion" }],
            [{ en: "Electricity + Heat" }, { en: "Radiation" }, { en: "Target attacks its allies" }],
            [{ en: "Heat + Toxin" }, { en: "Gas" }, { en: "Damaging cloud" }],
            [{ en: "Cold + Electricity" }, { en: "Magnetic" }, { en: "Extra damage to Shields and Overguard" }],
            [{ en: "Cold + Toxin" }, { en: "Viral" }, { en: "Extra damage to Health" }],
            [{ en: "Electricity + Toxin" }, { en: "Corrosive" }, { en: "Strips Armor" }],
          ],
        },
        { type: "p", text: { en: "**Mod order decides the pairs.** The game reads your mods from the top-left slot to the bottom-right and combines elements in the order it meets them. Cold, Toxin, Heat in that order gives Viral (Cold + Toxin) plus plain Heat. A weapon's built-in element counts last, unless you add a mod of the same element, which moves it to that mod's place. Every effect is explained in {{glossary:status-effects|Status Effects}}." } },
        { type: "h3", text: { en: "Update 45: stronger physical mods and Tau damage" } },
        { type: "p", text: { en: "Update 45 raised many Impact, Puncture and Slash mods. **Heavy Trauma** (Melee Impact) and **Sawtooth Clip** (Rifle Slash) went from +90% to +150%, and **Piercing Caliber** (Rifle Puncture) went from +120% to +180% and now adds one extra maximum Puncture stack. On weapons with a big share of one physical type, these can now be worth a slot." } },
        { type: "p", text: { en: "It also made **Tau damage** moddable. Tau is an older Sentient damage type; each stack of its status makes the target 10% more likely to take status effects (up to 10 stacks). The new **Sensate** mods add Tau (+90% at max rank on the Rifle and Melee versions). Tau never mixes with elements. It combines with one physical type instead: Impact + Tau = **Bind**, Puncture + Tau = **Marrow**, Slash + Tau = **Rend**. The weapon needs that physical type in its base damage plus a mod for it, and mod order picks the pair." } },
        {
          type: "spoiler",
          quest: { en: "Tau" },
          blocks: [
            { type: "p", text: { en: "Sensate mods drop from Drowner enemies in the Tau system. Sensate Rounds (Rifle) and Sensate Strike (Melee) each drop from Drowner Clotholysts and Alliance Clotholysts at a 0.1293% chance per kill." } },
          ],
        },
      ],
    },

    // wiki: https://wiki.warframe.com/w/Critical_Hit (tiers, Lenz example), https://wiki.warframe.com/w/Status_Effect (Multishot, proc weighting),
    //       https://wiki.warframe.com/w/Enemy_Body_Parts (weak points, U44 hitboxes), https://wiki.warframe.com/w/Update_44:_Iceblade_of_Narin (Weak Point Standardization),
    //       https://wiki.warframe.com/w/Argon_Scope, https://wiki.warframe.com/w/Primary_Acuity
    {
      id: "crit-status",
      title: { en: "Crit and status builds" },
      lede: { en: "The two main ways weapons scale, and the Update 44 switch from headshots to weak points." },
      blocks: [
        { type: "p", text: { en: "Every weapon has a base **critical chance** and a **critical damage** multiplier. Most crit mods add a percentage of the base, so they shine on weapons that start high. The wiki's example: a Lenz (50% base) with Point Strike (+150%) reaches 50% × 2.5 = **125%**." } },
        { type: "p", text: { en: "Crit chance can pass 100%, and that opens [[higher crit tiers]]:" } },
        {
          type: "list",
          items: [
            { en: "Up to 100%: a chance for a **yellow** crit." },
            { en: "Over 100%: every hit crits, with a chance for an **orange** crit, where the bonus damage is doubled. At 125%, a quarter of hits are orange." },
            { en: "Over 200%: a chance for a **red** crit, with triple bonus. Past that, red crits gain ! marks." },
          ],
        },
        {
          type: "figure",
          img: "https://wiki.warframe.com/images/Crit_numbers.png",
          alt: { en: "Damage numbers in white, yellow, orange and red over an enemy" },
          caption: { en: "White is a normal hit; yellow, orange and red are crit tiers 1, 2 and 3." },
        },
        { type: "p", text: { en: "**Status chance** is the chance that a hit applies a status effect. Which effect you get follows each damage type's share of the damage, so a weapon built around Viral mostly applies Viral. Over 100%, one hit can apply several. On shotguns the listed chance is [[per pellet]]: a Strun Wraith showing 12% gives each of its ten pellets a 12% chance." } },
        { type: "h3", text: { en: "Weak points (Update 44)" } },
        { type: "p", text: { en: "Update 44 standardized **weak points**. Heads are still the usual one (3x damage on most factions), but other parts count too, such as the rear of most MOAs and Bursas.Effects that said \"On Headshot\" now say \"On Weak Point\": the mods Argon Scope, Hydraulic Crosshairs, Galvanized Scope, Galvanized Crosshairs, Sharpshooter and Longbow Sharpshot, and the Arcanes Primary Deadhead, Secondary Deadhead, Arcane Precision and Arcane Pistoleer. Weak Point damage mods such as Primary Acuity raise that multiplier." } },
        { type: "callout", kind: "tip", title: { en: "Pick one plan per weapon" }, text: { en: "A high-crit weapon wants crit chance and crit damage mods; a high-status weapon wants status chance and the right combined element. {{glossary:crits|Crits}} in the glossary has a worked example table." } },
      ],
    },

    // wiki: https://wiki.warframe.com/w/Mod (Primed, Galvanized, Set, Corrupted, Augment, Exilus), https://wiki.warframe.com/w/Primed_Mods,
    //       https://wiki.warframe.com/w/Galvanized_Mods, https://wiki.warframe.com/w/Set_Mods, https://wiki.warframe.com/w/Augur_Set,
    //       https://wiki.warframe.com/w/Warframe_Augment_Mods, https://wiki.warframe.com/w/Ironclad_Charge, https://wiki.warframe.com/w/Primed_Continuity,
    //       https://wiki.warframe.com/w/Galvanized_Chamber
    {
      id: "mod-families",
      title: { en: "Special mod families" },
      lede: { en: "Stronger or stranger versions of the mods you know, and where each kind comes from." },
      blocks: [
        {
          type: "cards",
          items: [
            { title: { en: "Primed" }, tags: [{ en: "Baro Ki'Teer" }], text: { en: "Upgraded versions of common mods that go to rank 10, like Primed Continuity (+55% duration against +30%). Baro Ki'Teer sells them for Credits and Ducats. Primed Fury, Vigor, Shred and Sure Footed come from Daily Tribute at 200, 400, 600 and 900 days." } },
            { title: { en: "Galvanized" }, tags: [{ en: "Arbitrations" }], text: { en: "Start a little weaker than the original, then stack bonuses on kills. Galvanized Chamber gives +80% Multishot plus +30% per kill, up to 5 stacks. Sold by the {{glossary:arbitrations|Arbitrations}} vendor for 20 Vitus Essence each." } },
            { title: { en: "Set mods" }, tags: [{ en: "Bounties" }], text: { en: "Each piece has its own effect plus a set bonus that grows with every piece of the same set you equip. The Augur, Gladiator and Vigilante sets come from Plains of Eidolon bounties." } },
            { title: { en: "Exilus mods" }, tags: [{ en: "Exilus slot" }], text: { en: "Utility and mobility mods that can go in the Exilus slot (or a normal one), such as Sure Footed. Most drop like normal mods; only the slot needs an adapter." } },
            { title: { en: "Augments" }, tags: [{ en: "Syndicates" }], text: { en: "Change one Warframe ability or one weapon. Rhino's Ironclad Charge makes every enemy hit by Rhino Charge add 50% Armor for 10 s. Most are sold by {{glossary:syndicates|Syndicates}} for Standing; two augments for the same ability can't be used together." } },
            { title: { en: "Corrupted" }, tags: [{ en: "Orokin Derelict" }], text: { en: "One large bonus paired with a penalty. They come from Orokin Derelict vaults, opened while carrying a Dragon Key." } },
          ],
        },
        { type: "p", text: { en: "All of these follow the same capacity rules. Primed and Galvanized mods drain more at max rank (Primed Continuity drains 14, Continuity 7), so they pay off most in a slot with their polarity. Umbra mods, a mix of Primed and set mods, are covered in Late-game upgrades." } },
      ],
    },

    // wiki: https://wiki.warframe.com/w/Arcane_Enhancement (slots, ranks, sources), https://wiki.warframe.com/w/Arcane_Energize,
    //       https://wiki.warframe.com/w/Primary_Merciless, https://wiki.warframe.com/w/Arcane_Pistoleer
    {
      id: "arcanes",
      title: { en: "Arcanes" },
      lede: { en: "Conditional bonuses that sit in their own slots, apart from your mods." },
      blocks: [
        { type: "p", text: { en: "An **Arcane** is an upgrade with a trigger: land a crit, take damage, kill on a weak point, and so on. When the trigger happens, it has a chance to apply its effect, and timed effects refresh if you trigger them again. Arcanes go in [[their own slots]], separate from your mods." } },
        {
          type: "list",
          items: [
            { en: "**Slots**: two on every Warframe, and one on each weapon once you add an Arcane Adapter (see Polarities, Forma and adapters). You can't equip two copies of the same Arcane on one item." },
            { en: "**Ranks**: you rank an Arcane by feeding it duplicates. Each rank needs one more copy than the one before, so rank 5 takes **21 copies** in total (1, 3, 6, 10, 15, 21). A few families stop at rank 3, which takes 10." },
          ],
        },
        { type: "h3", text: { en: "Where to find them" } },
        {
          type: "list",
          items: [
            { en: "**Eidolon hunts** on the Plains of Eidolon: Warframe Arcanes such as Arcane Energize, a reward for capturing an Eidolon Hydrolyst." },
            { en: "**Acolytes** in {{glossary:steel-path|The Steel Path}}: weapon Arcanes such as Primary Merciless." },
            { en: "**Arbitrations** rotation rewards: Arcanes such as Arcane Pistoleer." },
            { en: "**Trading**: Arcanes can be traded, so buying copies with {{glossary:platinum-trading|platinum}} is common." },
          ],
        },
        { type: "callout", kind: "note", text: { en: "Rank before you judge. Many Arcanes look weak at rank 0 and only come alive near max rank, so check the max-rank numbers before you sell or skip one." } },
        { type: "cta", text: { en: "Popular Arcanes and rank costs in the glossary" }, glossary: "arcanes" },
      ],
    },

    // wiki: https://wiki.warframe.com/w/Riven_Mods (traits, states, cycling, Trait Locking, Splicing, slots),
    //       https://wiki.warframe.com/w/Riven_Disposition (retired in 44.1.3), https://wiki.warframe.com/w/Riven_Splicer,
    //       https://wiki.warframe.com/w/Riven_Mods/Patch_History (U44, U44.1, 44.1.3)
    {
      id: "rivens",
      title: { en: "Rivens" },
      lede: { en: "Random, weapon-specific mods, and the big Riven changes of Updates 44 and 44.1." },
      hero: {
        img: "https://wiki.warframe.com/images/719b62373942bb73a86fcde3e983a75d.jpg",
        alt: { en: "A purple Riven mod card on the result screen after splicing" },
        caption: { en: "A spliced Riven from the Update 44.1 notes: its Weak Point Damage trait was made from two other traits." },
      },
      blocks: [
        { type: "p", text: { en: "A {{glossary:rivens|Riven}} is made for one weapon (and its variants) and rolls [[two or three positive traits]] plus zero or one negative; a negative makes the positives stronger. New Rivens arrive **veiled**: equip one and complete its challenge to reveal the weapon and traits. An unveiled Riven needs Mastery Rank 8 to 16 to equip. Sorties, Steel Path rewards and trading are the usual sources." } },
        { type: "p", text: { en: "**Cycling** rerolls the traits for {{glossary:kuva|Kuva}}. You see the old and new version side by side and keep the one you like. The first cycle costs 900 Kuva, and the price rises to a cap of 3,500 from the 10th cycle on." } },
        {
          type: "table",
          head: [{ en: "Cycle" }, { en: "Kuva" }, { en: "With a locked trait" }],
          rows: [
            [{ en: "1st" }, { en: "900" }, { en: "1,800" }],
            [{ en: "2nd" }, { en: "1,000" }, { en: "2,000" }],
            [{ en: "5th" }, { en: "1,700" }, { en: "3,400" }],
            [{ en: "10th and later" }, { en: "3,500" }, { en: "7,000" }],
          ],
        },
        { type: "h3", text: { en: "What changed in Updates 44 and 44.1" } },
        {
          type: "list",
          items: [
            { en: "**Dispositions are gone** (Hotfix 44.1.3, 22 October 2026). Each weapon used to scale its Rivens by its own value, from 0.5 to 1.55. Now [[every Riven uses 1.2]] (●●●●○), so a trait rolls in the same range on every weapon." },
            { en: "**Trait Locking** (Update 44): in the Cycle menu you can lock one trait for free. It stays, and so does the number of positives and negatives, but each cycle costs **double Kuva**. The lock clears when you close the menu." },
            { en: "**Splicing** (Update 44.1): a **Riven Splicer** merges two specific traits into one spliced trait, such as Heat + Cold into Blast, or Damage + Multishot into Weak Point Damage. A random trait takes the free place. One spliced trait per Riven; it keeps the higher of the two rolls and stays locked without doubling the Kuva cost, so you can still lock one more trait." },
          ],
        },
        { type: "p", text: { en: "Riven Splicers come from The Icebind: one per successful run, up to 3 a week. You start with 15 Riven slots; more cost 20 platinum each (up to 165), and Mastery Rank 30 adds 30." } },
        { type: "cta", text: { en: "Grade a Riven in the Riven Evaluator" }, tab: "rivens" },
      ],
    },

    // wiki: https://wiki.warframe.com/w/Umbra_Mods, https://wiki.warframe.com/w/Umbral_Set, https://wiki.warframe.com/w/Kinbound_Set (U45),
    //       https://wiki.warframe.com/w/Umbra_Forma (Secondary weapons since U45), https://wiki.warframe.com/w/The_Sacrifice,
    //       https://wiki.warframe.com/w/Helminth (Ability Replacement), https://wiki.warframe.com/w/Rhino (Subsumed: Roar),
    //       https://wiki.warframe.com/w/Archon_Shard (types, acquisition, usage)
    {
      id: "late-game",
      title: { en: "Late-game upgrades" },
      lede: { en: "Umbra mods, plus two power systems that open through later quests (veiled below)." },
      blocks: [
        { type: "p", text: { en: "**Umbra mods** are Legendary mods that work like Primed mods and set mods at once, with a bonus against Sentient enemies. They have their own [[Umbra polarity]], which only an **Umbra Forma** can add to a slot. They can't be traded; after their quest, Cephalon Simaris sells extra copies for 100,000 Standing." } },
        {
          type: "list",
          items: [
            { en: "**Umbral set** (Warframes): Umbral Vitality, Umbral Intensify and Umbral Fiber. Two equipped boost each other by 25 to 30%; all three by 75 to 80%." },
            { en: "**Sacrificial set** (Melee): Sacrificial Pressure and Sacrificial Steel." },
            { en: "**Kinbound set** (Secondary, new in Update 45): Kinbound Hornet Strike and Kinbound Gunslinger, rewarded by the Jade Shadows: Constellations quest. With it, **Umbra Forma now works on Secondary weapons** as well as Warframes and Melee." },
          ],
        },
        { type: "p", text: { en: "Umbra Forma come from Nightwave ranks, the Steel Path Honors shop (a blueprint for 150 Steel Essence, offered once every 8 weeks) and the Mastery Rank 30 test, which gives 3." } },
        {
          type: "spoiler",
          quest: { en: "The Sacrifice" },
          blocks: [
            { type: "p", text: { en: "The Umbral mods are a reward of The Sacrifice, already at rank 5 on Excalibur Umbra. Umbra is a Warframe that still holds the memories of the man inside it, and the quest uses him to reveal where Warframes really come from." } },
          ],
        },
        {
          type: "spoiler",
          quest: { en: "Heart of Deimos" },
          blocks: [
            { type: "h3", text: { en: "Helminth" } },
            { type: "p", text: { en: "The Helminth, the Infested being in the sealed room of your ship, can swap Warframe abilities. You need the **Helminth Segment**: its blueprint costs 15,000 Standing from Son in the Necralisk (Mastery Rank 8 and Rank 3 with the Entrati)." } },
            {
              type: "list",
              items: [
                { en: "**Subsume**: feed it a built, non-Prime Warframe. The frame is consumed, and after 23 hours you own its subsumable ability (Mag gives Pull, Rhino gives Roar)." },
                { en: "**Infuse**: place a subsumed ability over one ability of any Warframe, Primes included, one per mod config. It costs Secretions, made by feeding the Helminth resources, and they are not refunded if you remove it." },
                { en: "Augments for an infused ability still work." },
              ],
            },
            { type: "p", text: { en: "Every cost and subsumable ability: {{glossary:helminth|Helminth}}." } },
          ],
        },
        {
          type: "spoiler",
          quest: { en: "The New War and Veilbreaker" },
          blocks: [
            { type: "h3", text: { en: "Archon Shards" } },
            { type: "p", text: { en: "**Archon Shards** are permanent Warframe upgrades from the weekly Archon Hunts: Crimson from Archon Amar, Amber from Archon Nira, Azure from Archon Boreal. The Helminth sockets them once you build the Helminth Archon Shard Segment from the Veilbreaker quest." } },
            {
              type: "list",
              items: [
                { en: "Every Warframe has **5 shard slots**, and each shard lets you pick one of five stats." },
                { en: "Crimson boosts ability and weapon stats, Amber utility, Azure survivability. Topaz, Violet and Emerald come mostly from fusing the common colours." },
                { en: "**Tauforged** shards give 50% more." },
              ],
            },
            { type: "p", text: { en: "All stats and sources: {{glossary:archon-shards|Archon Shards}}." } },
          ],
        },
      ],
    },

    // wiki: https://wiki.warframe.com/w/Rhino (polarities, Madurai aura), https://wiki.warframe.com/w/Iron_Skin, https://wiki.warframe.com/w/Roar,
    //       https://wiki.warframe.com/w/Module:Mods/data (drain + max rank), https://wiki.warframe.com/w/Vitality, https://wiki.warframe.com/w/Steel_Fiber,
    //       https://wiki.warframe.com/w/Redirection, https://wiki.warframe.com/w/Intensify, https://wiki.warframe.com/w/Continuity,
    //       https://wiki.warframe.com/w/Stretch, https://wiki.warframe.com/w/Streamline, https://wiki.warframe.com/w/Flow,
    //       https://wiki.warframe.com/w/Steel_Charge, https://wiki.warframe.com/w/Primed_Continuity, https://wiki.warframe.com/w/Mod (Arsenal drag highlights)
    {
      id: "rhino-build",
      title: { en: "Build walkthrough: Rhino" },
      lede: { en: "Turning a stock Rhino into a sturdy, useful build with mods most players already own." },
      blocks: [
        { type: "p", text: { en: "{{frame:rhino|Rhino}} is a great first project. **Iron Skin** gives him Overguard that grows with Armor and Ability Strength, and **Roar** buffs the damage of everyone nearby (+50% at max rank, 25 m, 30 s). Rhino has [[two Vazarin slots]] and a Madurai Aura slot. All mods below are at max rank, with their full drain in brackets." } },
        {
          type: "steps",
          items: [
            { title: { en: "Reach rank 30 and add an Orokin Reactor" }, text: { en: "Capacity goes from 30 to 60. Do this first: the finished build needs 70 points." } },
            { title: { en: "Steel Charge in the Aura slot" }, text: { en: "It is Madurai like the slot, so it gives 18 instead of 9, for 78 in total. It also gives your squad +60% melee damage." } },
            { title: { en: "Survival in the Vazarin slots" }, text: { en: "Vitality (12) and Steel Fiber (14) match the two Vazarin slots and cost only 6 and 7. Add Redirection (12) for Shields. Extra Armor also makes Iron Skin stronger." } },
            { title: { en: "Ability stats" }, text: { en: "Intensify (11) for strength, Continuity (7) for Roar's duration, Stretch (9) for its range and Streamline (9) so every cast costs less." } },
            { title: { en: "Energy" }, text: { en: "Flow (9) for a bigger Energy pool. Total: 6 + 7 + 12 + 11 + 7 + 9 + 9 + 9 = 70 of 78, with all 8 slots full." } },
            { title: { en: "Your first Forma" }, text: { en: "Put a Madurai polarity on Intensify's slot: 11 becomes 6 and 13 points are free. That is room to upgrade later, for example Continuity to Primed Continuity (14)." } },
          ],
        },
        { type: "callout", kind: "tip", title: { en: "Let the Arsenal check your math" }, text: { en: "The capacity bar at the top left shows used and total points. When you drag a mod, matching slots light up green and mismatched ones red, and hovering a slot shows what the mod will cost there." } },
        { type: "cta", text: { en: "Open Rhino on the Archetypes tab" }, frame: "rhino" },
      ],
    },

    // wiki: (no new numbers; links to the next tutorial and the glossary)
    {
      id: "what-next",
      title: { en: "What next" },
      lede: { en: "Where to go once your first builds are done." },
      blocks: [
        { type: "p", text: { en: "You can now fit mods, pick polarities, build the element you want and read the new Riven rules. Next is the **Adversary Hunting** tutorial, which opens after you finish The War Within. Until then, polish one favourite weapon: a Catalyst, two or three Forma and a combined element that suits the faction you fight most." } },
        { type: "cta", text: { en: "Next tutorial: Adversary Hunting" }, tutorial: "adversary-hunting" },
        { type: "p", text: { en: "Two site tools help along the way: the {{tab:rivens|Riven Evaluator}} grades any Riven you roll, and {{glossary:status-effects|Status Effects}} shows which damage types each faction is weak to." } },
        {
          type: "chips",
          items: [
            { text: { en: "Modding" }, glossary: "modding" },
            { text: { en: "Forma" }, glossary: "forma" },
            { text: { en: "Status Effects" }, glossary: "status-effects" },
            { text: { en: "Crits" }, glossary: "crits" },
            { text: { en: "Arcanes" }, glossary: "arcanes" },
            { text: { en: "Rivens" }, glossary: "rivens" },
            { text: { en: "Kuva" }, glossary: "kuva" },
            { text: { en: "Endo" }, glossary: "endo" },
          ],
        },
        { type: "cta", text: { en: "Open the Builds & Mods glossary" }, glossary: "modding" },
      ],
    },
  ],
});
