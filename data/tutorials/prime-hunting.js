// Tutorial: Prime Hunting (Tutorials v2, data-driven; rendered by js/tutorials.js).
// Written 2026-12-16. Every number is from wiki.warframe.com, current to Update 45 (hotfix 45.0.3).
// Spoiler policy: the Prime Legends drop location (Tau quest) and Void Storms (Rising Tide) sit in spoiler blocks.
TUTORIALS.push({
  slug: "prime-hunting",
  order: 2,
  level: 2,
  tags: [{ en: "Farming" }],
  // wiki: https://wiki.warframe.com/w/Prime (infobox art: the Prime Vanguard)
  cover: { img: "https://wiki.warframe.com/images/Prime-vanguard-art.png", position: "center 30%" },
  title: { en: "Prime Hunting" },
  summary: { en: "How to farm Prime Warframes and weapons for free: Void Relics, fissures, refinement, squad runs, the Prime Vault, and what to do with spare parts." },
  intro: { en: "For players who know the basics and want their first Prime. You will learn where Prime parts come from, how to open relics in Void Fissures, how to improve your odds for the rare part, and how to turn spare parts into Ducats or Platinum." },
  minutes: 14,
  requires: null,
  sections: [
    // wiki: https://wiki.warframe.com/w/Prime , https://wiki.warframe.com/w/Ash_Prime , https://wiki.warframe.com/w/Mastery_Rank
    {
      id: "what-is-prime",
      title: { en: "What a Prime is" },
      lede: { en: "Why players chase the golden versions of Warframes and weapons." },
      blocks: [
        { type: "p", text: { en: "A **Prime** is the Orokin-era version of a Warframe, weapon or companion, easy to spot by its gold trim. Regular versions are based on Orokin designs, but Primes show that technology at its best: they usually have [[better stats or an extra polarity]], which makes modding easier." } },
        { type: "p", text: { en: "Take {{frame:ash|Ash}} and Ash Prime. Same abilities, but the Prime is tougher, a little faster and has one more polarity slot:" } },
        {
          type: "table",
          head: [{ en: "Stat" }, { en: "Ash" }, { en: "Ash Prime" }],
          rows: [
            [{ en: "Shields (rank 30)" }, { en: "370" }, { en: "465" }],
            [{ en: "Armor" }, { en: "105" }, { en: "185" }],
            [{ en: "Sprint speed" }, { en: "1.15" }, { en: "1.2" }],
            [{ en: "Polarity slots" }, { en: "2" }, { en: "3" }],
          ],
          caption: { en: "Ash compared with Ash Prime (wiki values)." },
        },
        { type: "p", text: { en: "Primes also feed your {{glossary:mr|Mastery Rank}}. A Prime counts as a separate item from its base version, so each one gives its own Mastery points as you level it: 6,000 for a Warframe and 3,000 for a weapon at rank 30. Braton, MK1-Braton, Braton Vandal and Braton Prime are four different weapons, worth 12,000 points together." } },
        { type: "p", text: { en: "The free way to get a Prime is to build it in the Foundry from parts. A Prime Warframe needs its main Blueprint plus Neuroptics, Chassis and Systems blueprints, and every one of those comes from a **Void Relic**. Relics give you blueprints even if your Mastery Rank is too low to build them yet, and Prime Warframes themselves have no Mastery requirement." } },
        { type: "callout", kind: "tip", title: { en: "Keep the Mastery, free the slot" }, text: { en: "Mastery points stay on your account. Level the base version to rank 30 first; once the Prime is built you can sell the base one to free its slot without losing anything." } },
      ],
    },

    // wiki: https://wiki.warframe.com/w/Void_Relic (intro, List of Void Relics, Drop Chances, Requiem Relics, Notes, Trivia)
    {
      id: "void-relics",
      title: { en: "Void Relics and their eras" },
      lede: { en: "What a relic is, what is inside, and how to read its name." },
      blocks: [
        { type: "p", text: { en: "A **Void Relic** is a sealed Orokin container. Each one holds [[six possible rewards]]: Prime parts, Prime blueprints and often a Forma blueprint. When you open it, exactly one of the six comes out." } },
        { type: "p", text: { en: "The rewards come in three rarities, shown by the colour of the name: **3 common** (bronze), **2 uncommon** (silver) and **1 rare** (gold). The rare reward has the lowest chance by far, so it is the one you will chase most." } },
        { type: "p", text: { en: "Relics belong to four eras, in rising order of value. The name gives the era plus a code: in **Lith C7**, Lith is the era, and the letter is usually the first letter of the rare reward (here, Cernos Prime Lower Limb). You can only open a relic in a fissure of its own era." } },
        {
          type: "cards",
          items: [
            { img: "https://wiki.warframe.com/images/LithRelicIntact.png", title: { en: "Lith" }, tags: [{ en: "Era 1" }], text: { en: "The lowest tier. Named after the Greek word for stone, and it looks it: dusty and old." } },
            { img: "https://wiki.warframe.com/images/MesoRelicIntact.png", title: { en: "Meso" }, tags: [{ en: "Era 2" }], text: { en: "The second tier. From the Greek word for middle." } },
            { img: "https://wiki.warframe.com/images/NeoRelicIntact.png", title: { en: "Neo" }, tags: [{ en: "Era 3" }], text: { en: "The third tier. From the Greek word for new." } },
            { img: "https://wiki.warframe.com/images/AxiRelicIntact.png", title: { en: "Axi" }, tags: [{ en: "Era 4" }], text: { en: "The highest tier. From 'axial', and the most refined-looking relic of the four." } },
          ],
        },
        { type: "p", text: { en: "Relics can be traded between players, and so can most of what comes out of them (more on that near the end)." } },
        { type: "callout", kind: "note", title: { en: "What about Requiem relics?" }, text: { en: "You may also see red **Requiem** relics. They hold special mods instead of Prime parts, cannot be refined like normal relics, and open only in Requiem Fissures. They belong to a later system, so the Adversary Hunting tutorial covers them, not this one." } },
      ],
    },

    // wiki: https://wiki.warframe.com/w/Void_Relic#Acquisition , https://wiki.warframe.com/w/Relic_Pack , https://wiki.warframe.com/w/Void_Fissure#Endless_Missions
    {
      id: "getting-relics",
      title: { en: "Getting relics" },
      lede: { en: "Where relics drop and how to find the one you need." },
      blocks: [
        { type: "p", text: { en: "Relics are mostly mission rewards. **Endless missions** such as Survival, Defense, Interception and Excavation pay out in rotations, and many of those reward tables include relics; {{glossary:rotations|Rotations}} explains how A, B and C work. Some normal missions, such as Spy, can also give a relic at the end." } },
        {
          type: "list",
          items: [
            { en: "**Void missions** always give one relic or some Aya (Varzia's currency, explained under Vaulting below)." },
            { en: "**Endless Void Fissures** add a refined relic every fifth rotation: Exceptional at the 5th, Flawless at the 10th, then Radiant at the 15th, 20th and so on." },
            { en: "**Elite Sanctuary Onslaught** can reward relics that are already Radiant." },
            { en: "**Open-world bounties** have relics in some of their reward tables." },
            { en: "**Relic Packs** hold 3 random relics: 20,000 Standing at most {{glossary:syndicates|Syndicates}} (from Rank 2), or 15 Steel Essence from Teshin (up to 25 a week). The Market also sells a 5-relic pack for 50 Platinum." },
          ],
        },
        { type: "p", text: { en: "Not every relic drops right now. Older ones are vaulted (see below), so always check a relic before you farm for it." } },
        { type: "callout", kind: "tip", title: { en: "Let the site do the searching" }, text: { en: "Open the {{tab:relics|Void Relics tab}}, type the part you want (for example 'Rhino Prime') and turn on **Unvaulted**. Each relic shows its drop chances and where it drops, and **View on map** jumps to those nodes on the Star Chart." } },
      ],
    },

    // wiki: https://wiki.warframe.com/w/Void_Fissure , https://wiki.warframe.com/w/Void_Relic#Usage , https://wiki.warframe.com/w/The_Steel_Path
    {
      id: "void-fissures",
      title: { en: "Opening relics in Void Fissures" },
      lede: { en: "How a fissure mission works, step by step." },
      hero: {
        img: "https://wiki.warframe.com/images/Void_Fissure_selection.jpg",
        alt: { en: "The Void Fissures list in Navigation, showing Lith, Meso and Neo fissures with their timers" },
        caption: { en: "Each fissure is a normal mission with an era and a timer." },
      },
      blocks: [
        { type: "p", text: { en: "A relic only opens inside a **Void Fissure**: a normal Star Chart mission where Void tears spawn Corrupted enemies. Most of the time there are one or two fissures of each era open, each with a timer, in the Void Fissures tab of Navigation." } },
        {
          type: "steps",
          items: [
            { title: { en: "Get the Void Relic Segment" }, text: { en: "Clear the Mars {{glossary:star-chart-junctions|Junction}} (on Earth) and install the Void Relic Segment it gives you in your Orbiter. It lets you browse and refine your relics." } },
            { title: { en: "Pick a fissure" }, text: { en: "Choose a fissure of the same era as your relic: Lith relics need a Lith Fissure. The node must be unlocked on your Star Chart, except on Steel Path." } },
            { title: { en: "Equip one relic" }, text: { en: "Before the mission starts, each player picks one relic to bring." } },
            { title: { en: "Collect 10 Reactant" }, text: { en: "Corrupted enemies drop Reactant. Picking up 10 opens your relic and earns you 6-30 Void Traces at the end." } },
            { title: { en: "Finish and choose" }, text: { en: "Complete the mission and pick your reward from **any** relic the squad opened, not only your own. Your relic is used up only if you opened it: without 10 Reactant you keep it." } },
          ],
        },
        { type: "h3", text: { en: "Always open relics in a squad" } },
        { type: "p", text: { en: "At the end of a fissure, every player who opened a relic sees **all** the rewards the squad revealed, up to four, and picks **one**. Picking a teammate's reward gives you **your own copy**: it does not take it away from them, and several players can pick the same one." } },
        {
          type: "callout",
          kind: "tip",
          title: { en: "One lucky roll is a rare for everyone" },
          text: { en: "If any of the four relics rolls the rare part, all four players can take it. Solo you get one roll per mission; in a full squad you get four rolls and keep the best. That is the whole idea behind the {{tutorial:prime-hunting#refinement|radshare}}: four players open the same relic at Radiant to multiply the chance of the rare part." },
        },
        { type: "p", text: { en: "Opening a relic also gives one piece of your gear a buff for 30 seconds per fissure tier (30 for Lith up to 120 for Axi). A Warframe gets double Ability Strength and Range; guns get infinite ammo and 25% more damage." } },
        { type: "p", text: { en: "In endless fissures you pick a new relic every rotation. **Omnia Fissures** accept any of the four eras (but not Requiem). **Steel Path** fissures add 100 enemy levels, but give 1 Steel Essence for each relic you open; see {{glossary:steel-path|The Steel Path}}." } },
        {
          type: "spoiler",
          quest: { en: "Rising Tide" },
          blocks: [
            { type: "p", text: { en: "Railjack missions have their own fissures, called **Void Storms**. Reactant there is shared by the whole crew, they can reward relics that are already Radiant, and a few relics drop only in Railjack." } },
          ],
        },
      ],
    },

    // wiki: https://wiki.warframe.com/w/Void_Relic#Refinement , https://wiki.warframe.com/w/Void_Relic#Drop_Chances , https://wiki.warframe.com/w/Void_Relic#Notes , https://wiki.warframe.com/w/Void_Traces
    {
      id: "refinement",
      title: { en: "Refinement, Void Traces and radshares" },
      lede: { en: "Two ways to raise your odds for the rare part: refine the relic, and open it with a squad." },
      hero: {
        img: "https://wiki.warframe.com/images/Void_Relic_Refinement_Screen_41.0.7.png",
        alt: { en: "The Void Relic refinement screen: a grid of owned relics, the six rewards of the selected relic and the refine button" },
        caption: { en: "Refining costs Void Traces; the counter shows how many you hold and your cap." },
      },
      blocks: [
        { type: "p", text: { en: "**Refining** a relic moves chance away from the common rewards and into the uncommon and rare ones. It costs **Void Traces**: 25 for Exceptional, 50 for Flawless and 100 for Radiant. If the relic is already refined you only pay the difference, and a refined relic splits off from your Intact stack." } },
        { type: "p", text: { en: "You earn 6-30 Traces each time you collect 10 Reactant, plus 5 for each teammate who picks the reward from your relic. You can hold at most **50 × Mastery Rank + 100** Traces (750 at MR 13, 1,600 at MR 30). Anything above the cap is lost, so spend them." } },
        { type: "p", text: { en: "In a squad, everyone who opened a relic sees all the revealed rewards (up to four) and picks **any one**, their own or a teammate's. That is why players run [[radshares]]: four players bring the same relic at Radiant, which gives four tries at the rare. An **intshare** is the same idea with Intact relics, used for common parts. Squads are organised in the Recruiting chat." } },
        {
          type: "table",
          head: [{ en: "Refinement" }, { en: "Traces" }, { en: "Each common" }, { en: "Each uncommon" }, { en: "Rare (one relic)" }, { en: "Rare (4-player share)" }],
          rows: [
            [{ en: "Intact" }, { en: "0" }, { en: "25.33%" }, { en: "11%" }, { en: "2%" }, { en: "7.76%" }],
            [{ en: "Exceptional" }, { en: "25" }, { en: "23.33%" }, { en: "13%" }, { en: "4%" }, { en: "15.07%" }],
            [{ en: "Flawless" }, { en: "50" }, { en: "20%" }, { en: "17%" }, { en: "6%" }, { en: "21.93%" }],
            [{ en: "Radiant" }, { en: "100" }, { en: "16.67%" }, { en: "20%" }, { en: "10%" }, { en: "34.39%" }],
          ],
          caption: { en: "Chance per reward. The last column is the chance that at least one of four relics of that refinement shows the rare." },
        },
        { type: "callout", kind: "tip", title: { en: "Short on Traces?" }, text: { en: "Run a fissure with no relic equipped: you still get Traces for 10 Reactant. Do it solo or tell your squad, since public players expect everyone to bring a relic. A Resource Booster doubles the Traces you get." } },
      ],
    },

    // wiki: https://wiki.warframe.com/w/Prime_Vault , https://wiki.warframe.com/w/Prime_Access , https://wiki.warframe.com/w/Prime_Resurgence , https://wiki.warframe.com/w/Varzia , https://wiki.warframe.com/w/Aya , https://wiki.warframe.com/w/Regal_Aya
    {
      id: "vaulting",
      title: { en: "Vaulting, Prime Access and Prime Resurgence" },
      lede: { en: "Why some relics stop dropping, and how vaulted Primes come back." },
      blocks: [
        { type: "p", text: { en: "Primes follow a cycle. A new Prime arrives with **Prime Access**, and older ones go into the **Prime Vault**: their relics leave the drop tables. Relics, blueprints and parts you already own stay yours, and you can still open or trade them. Most relics in the game are vaulted at any given time." } },
        {
          type: "cards",
          items: [
            { title: { en: "Prime Access" }, tags: [{ en: "Newest Prime" }], text: { en: "Real-money bundles that give the newest Prime Warframe and its weapons right away, with no build time. The same Prime can always be farmed from relics for free. As of Update 45 (December 9, 2026), it is Kullervo Prime with Rauta Prime and Vitrica Prime." } },
            { title: { en: "Prime Vault" }, tags: [{ en: "Relics stop dropping" }], text: { en: "Vaulted relics leave the drop tables, but copies you own still work and can be traded. As of Update 45, for example, Lavos Prime, Cedo Prime and Dual Zoren Prime went into the vault when Kullervo Prime arrived." } },
            { title: { en: "Prime Resurgence" }, tags: [{ en: "Aya and Regal Aya" }], text: { en: "Varzia in Maroo's Bazaar (Mars) brings a few vaulted Primes back at a time. Their relics cost 1 Aya each and are sold only by her; the finished items cost Regal Aya. Visit her to see the current rotation." } },
          ],
        },
        { type: "p", text: { en: "Varzia's offer changes every 28 days at 18:00 UTC (events can shift it), and the {{tab:relics|Void Relics tab}} shows which relics are unvaulted right now. **Aya** is free: it comes from Void missions, bounties and Relic Packs, and Varzia also trades 1 Aya for 5 Ducats or 5 Void Traces." } },
        { type: "p", text: { en: "**Regal Aya** is bought with real money only and cannot be traded. A Prime Warframe costs 3, a Prime weapon 2 and a single-Prime bundle 6. Items bought this way arrive built, with an Orokin Reactor or Catalyst and a slot, and skip Mastery Rank locks." } },
        { type: "callout", kind: "note", title: { en: "Baro's relics" }, text: { en: "Baro Ki'Teer sometimes brings relics that only he sells. When he leaves they are gone again, sometimes for months." } },
      ],
    },

    // wiki: https://wiki.warframe.com/w/Prime_Legends , https://wiki.warframe.com/w/Prime_Vault , https://wiki.warframe.com/w/Catulast , https://wiki.warframe.com/w/Aya (U45)
    {
      id: "prime-legends",
      title: { en: "Prime Legends: unvaulted for good" },
      lede: { en: "Update 45 took ten older Primes out of the vault rotation permanently." },
      hero: {
        img: "https://wiki.warframe.com/images/5b7d38eb959e680c5687523a09bd5b0d.png",
        alt: { en: "Prime Legends key art: several gold Prime Warframes standing in an Orokin hall" },
        caption: { en: "Prime Legends started with Update 45, on December 9, 2026." },
      },
      blocks: [
        { type: "p", text: { en: "With more than 40 Warframes in the Resurgence rotation, waiting for one specific Prime could take many months. So Update 45 started **Prime Legends**: older Primes that are [[permanently unvaulted]] and never go back into the vault. The first ten are:" } },
        { type: "p", text: { en: "{{frame:ash|Ash}}, {{frame:ember|Ember}}, {{frame:frost|Frost}}, {{frame:loki|Loki}}, {{frame:mag|Mag}}, {{frame:mesa|Mesa}}, {{frame:nova|Nova}}, {{frame:nyx|Nyx}}, {{frame:rhino|Rhino}} and {{frame:volt|Volt}} Prime." } },
        { type: "p", text: { en: "Each one comes with the weapons and gear from its original release, for example Rhino Prime with Boltor Prime and Ankyros Prime, or Nova Prime with Soma Prime and Vasto Prime. You can buy any of these sets directly from Varzia with Regal Aya, and Baro Ki'Teer can still bring Volt Prime too." } },
        { type: "p", text: { en: "As of Update 45 they have **22 relics**. These drop for free, but only in an area that opens after the main quest added in Update 45. If you have not finished it, skip the spoiler below and read on at Ducats." } },
        {
          type: "spoiler",
          quest: { en: "Tau" },
          blocks: [
            { type: "p", text: { en: "Prime Legends relics drop from the mission reward tables on **Perita**, a moon in the Tau system. As of Update 45, Catulast, in the World-Seeder Oasis hub, sells all 22 of them for **7,500 Cleaving Glaive Standing** each; some unlock at Rank 2, the rest at Rank 3 or 4." } },
            { type: "p", text: { en: "Catulast also sells Aya bundles of 5, 10 and 15, each once a week: up to 30 Aya for 450 Distilled Lashali in total. In the {{tab:relics|Void Relics tab}}, Prime Legends relics carry a note and list Perita and Catulast as their sources." } },
          ],
        },
        { type: "callout", kind: "tip", title: { en: "A safe first target" }, text: { en: "A Prime Legends Warframe makes a good first Prime project: its relics will not be vaulted halfway through your farm." } },
      ],
    },

    // wiki: https://wiki.warframe.com/w/Orokin_Ducats , https://wiki.warframe.com/w/Baro_Ki%27Teer , https://wiki.warframe.com/w/Relay , https://wiki.warframe.com/w/Void_Relic#Ducat_Farming
    {
      id: "ducats-baro",
      title: { en: "Ducats and Baro Ki'Teer" },
      lede: { en: "Turn spare Prime parts into Ducats, and spend them when the Void Trader visits." },
      hero: {
        img: "https://wiki.warframe.com/images/BaroBanner.png",
        alt: { en: "Baro Ki'Teer, the Void Trader, in his promotional banner" },
        caption: { en: "Baro Ki'Teer visits a Relay every two weeks." },
      },
      blocks: [
        { type: "p", text: { en: "Relic farming leaves you with lots of duplicates. Any Prime part or blueprint can be sold for **Orokin Ducats** at the Ducat Kiosks in the Relays (not in Maroo's Bazaar), at any time. The value depends on the part's rarity in its relic:" } },
        {
          type: "table",
          head: [{ en: "Rarity" }, { en: "Name colour" }, { en: "Ducats" }],
          rows: [
            [{ en: "Common" }, { en: "Bronze" }, { en: "15" }],
            [{ en: "Uncommon" }, { en: "Silver" }, { en: "45" }],
            [{ en: "Rare" }, { en: "Gold" }, { en: "100" }],
            [{ en: "Moved down a rarity" }, { en: "Bronze or silver" }, { en: "25 or 65" }],
          ],
          caption: { en: "A part that was rarer on an older, vaulted relic keeps a bonus: 25 instead of 15, or 65 instead of 45." },
        },
        { type: "p", text: { en: "**Baro Ki'Teer** is where you spend them. He arrives every **two weeks** and stays up to **48 hours** at one of four Relays: Larunda (Mercury), Strata (Earth), Kronia (Saturn) or Orcus (Pluto, MR 8 and up). The Ducat Kiosks show a countdown and his next Relay, you get an inbox message when he lands, and typing **when baro** in Region chat also tells you." } },
        { type: "p", text: { en: "His stock changes every visit and costs Ducats plus Credits: Primed mods, cosmetics, special weapons and sometimes relics. Ducats themselves cannot be traded." } },
        { type: "callout", kind: "tip", title: { en: "Farming Ducats" }, text: { en: "If you only want Ducats, open Intact relics in full squads and always take the rarest reward on offer. The wiki works out about 23 Ducats per Intact relic solo, against about 39 in a squad of four." } },
      ],
    },

    // wiki: https://wiki.warframe.com/w/Trading , https://wiki.warframe.com/w/Maroo%27s_Bazaar , https://wiki.warframe.com/w/Orokin_Ducats
    {
      id: "trading",
      title: { en: "Trading Primes for Platinum" },
      lede: { en: "Other players pay Platinum for parts you do not need. These are the rules." },
      hero: {
        img: "https://wiki.warframe.com/images/TradingDiorama.png",
        alt: { en: "A gold Prime Warframe handing an item to another Warframe" },
        caption: { en: "Trades happen in Maroo's Bazaar or at a Clan Dojo Trading Post." },
      },
      blocks: [
        { type: "p", text: { en: "Platinum is the premium currency, and players can pass it to each other in trades. Selling spare Prime parts is the main way to earn it without paying. {{glossary:platinum-trading|Platinum and trading}} has the general picture; this is what matters for Primes." } },
        {
          type: "list",
          items: [
            { en: "You need **Mastery Rank 2** and Two-Factor Authentication turned on for your account on warframe.com." },
            { en: "Trade in **Maroo's Bazaar** on Mars (10% extra tax) or at a Clan Dojo **Trading Post**." },
            { en: "You get as many trades per day as your Mastery Rank, with up to 6 items from each side per trade." },
            { en: "**Tradeable:** Prime blueprints, Prime weapon parts, and relics (vaulted or not, Intact or refined). **Not tradeable:** Warframe parts you already crafted, built Primes, Ducats, and Platinum you got for free, such as your starting amount." },
            { en: "Whoever **receives** an item pays a Credit tax: 2,000 for most Prime parts and for Lith and Meso relics, 4,000 for Neo and Axi relics and a few Warframe blueprints." },
            { en: "A blueprint cannot go to a player below its Mastery Rank requirement." },
          ],
        },
        { type: "p", text: { en: "Prices are set by players, so check what a part is worth before you sell it at a kiosk: a part can be worth far more as Platinum than as {{glossary:ducats|Ducats}}, or the other way round." } },
        { type: "callout", kind: "warn", title: { en: "Trade only in the trade window" }, text: { en: "Everything goes through the in-game trade window. Deals made outside the game break the Terms of Service, and promises or favours are never enforced." } },
      ],
    },

    // wiki: https://wiki.warframe.com/w/Void_Relic , https://wiki.warframe.com/w/Prime_Legends
    {
      id: "what-next",
      title: { en: "What next" },
      lede: { en: "A simple plan for your first Prime, and where to go from here." },
      blocks: [
        {
          type: "steps",
          items: [
            { title: { en: "Pick a target" }, text: { en: "A Prime Legends Warframe or the current Prime Access Warframe: both have relics that drop right now." } },
            { title: { en: "Find its relics" }, text: { en: "Search it in the Void Relics tab and note which relics hold each part and where they drop." } },
            { title: { en: "Farm and open" }, text: { en: "Run those missions, then open the relics in fissures of the matching era." } },
            { title: { en: "Chase the rare part" }, text: { en: "Refine to Radiant, or join a radshare, for the gold reward." } },
            { title: { en: "Cash in the spares" }, text: { en: "Sell duplicates for Ducats at a Relay or trade them for Platinum." } },
          ],
        },
        { type: "p", text: { en: "Once your Prime is built, its extra polarities pay off with good mods and Forma. The next tutorial, **Advanced Modding**, picks up from there." } },
        { type: "cta", text: { en: "Next tutorial: Advanced Modding" }, tutorial: "advanced-modding" },
        { type: "cta", text: { en: "Open the Void Relics tab" }, tab: "relics" },
        { type: "cta", text: { en: "What Forma does" }, glossary: "forma" },
      ],
    },
  ],
});
