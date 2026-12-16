// Tutorial: First Steps of a Tenno (Tutorials v2, data-driven; rendered by js/tutorials.js).
// Written 2026-12-16. Every number is from wiki.warframe.com, current to Update 45 (hotfix 45.0.3).
// Spoiler policy: zero spoilers. No later quest twist, quest-locked place or quest-locked system is named;
// the last section is an abstract "locked doors" teaser.
// Large wiki images use the wiki's own 960px thumbnails (same host and /images/ path) to keep the page light.
TUTORIALS.push({
  slug: "first-steps",
  order: 1,
  level: 1,
  tags: [{ en: "Onboarding" }],
  // wiki: https://wiki.warframe.com/w/Awakening (quest infobox art: Excalibur, Mag and Volt kneeling)
  cover: { img: "https://wiki.warframe.com/images/Awakening.png", position: "center 70%" },
  title: { en: "First Steps of a Tenno" },
  summary: { en: "A spoiler-free guide to your first sessions: the opening quests, the HUD, movement, combat, mods, the Foundry and how to move across the Star Chart." },
  intro: { en: "For brand-new players, or anyone coming back after a long break. Read it next to the game: in about twenty minutes you will know what every early system does, what to build first and which mistakes to skip. No story spoilers anywhere." },
  minutes: 20, // ~3,900 words at the ~200 wpm the other tutorials use
  requires: null,
  sections: [
    // wiki: https://wiki.warframe.com/w/Awakening , https://wiki.warframe.com/w/Orbiter , https://wiki.warframe.com/w/Quest
    {
      id: "welcome",
      title: { en: "Welcome, Tenno" },
      lede: { en: "What kind of game Warframe is, and how to use this guide." },
      hero: {
        img: "https://wiki.warframe.com/images/thumb/Orbiter_Hall_Interior_41.1.2.jpg/960px-Orbiter_Hall_Interior_41.1.2.jpg",
        alt: { en: "The inside of a Tenno Orbiter: a long white hall with consoles on both sides." },
        caption: { en: "Your Orbiter. Between missions you live here: the Arsenal, Foundry, Market and Star Chart are all on board." },
      },
      blocks: [
        { type: "p", text: { en: "You play a **Tenno**, an ancient warrior who has just woken from a very long sleep. You fight with a **Warframe**: a biomechanical suit with four abilities of its own. Two voices guide you from the start: **Ordis**, the Cephalon (ship AI) of your Orbiter, and **the Lotus**, who gives you orders over comms." } },
        { type: "p", text: { en: "Warframe is a free-to-play co-op action game, and it opens up in layers. First you learn to move and shoot, then to upgrade your gear with mods, then to build new Warframes and weapons in the Foundry, and only later do the big systems arrive. This guide follows [[the order you will meet them]], one short section at a time." } },
        { type: "callout", kind: "note", title: { en: "Spoiler policy" }, text: { en: "Warframe has a famous story twist, and it is worth experiencing yourself. This tutorial never names the places or systems that later quests unlock. Elsewhere on the site, quest-locked content stays blurred until you turn on 'Show Spoilers' in that section, so you decide when to look." } },
        { type: "callout", kind: "tip", title: { en: "Before you start" }, text: { en: "Install the game and keep it open next to this page. Your first goal is simple: finish the opening quest, **Awakening**, and then **Vor's Prize**. Everything else in this guide builds on those two." } },
      ],
    },

    // wiki: https://wiki.warframe.com/w/Awakening , https://wiki.warframe.com/w/Vor%27s_Prize , https://wiki.warframe.com/w/The_Teacher ,
    //       https://wiki.warframe.com/w/Excalibur , https://wiki.warframe.com/w/Mag , https://wiki.warframe.com/w/Volt
    {
      id: "first-hour",
      title: { en: "Your first hour" },
      lede: { en: "Awakening, your starter Warframe and Vor's Prize: what happens and what each step unlocks." },
      blocks: [
        { type: "p", text: { en: "The game opens with **Awakening**, a guided tutorial quest. After the opening film you choose one of three starter Warframes, then fight your way out while the game teaches jumping, sliding, wall running, Bullet Jumps, your three weapons and console hacking. Along the way you pick one weapon of each kind: a melee weapon (Skana sword or Bo staff), a sidearm (Lato pistol or Kunai knives) and a primary (Braton rifle or Paris bow). You also get the primary you did not pick." } },
        { type: "h3", text: { en: "Pick your starter Warframe" } },
        {
          type: "cards",
          items: [
            { frame: "excalibur", title: { en: "Excalibur" }, tags: [{ en: "Melee" }, { en: "Balanced" }], text: { en: "A swordsman with balanced mobility and offense. Slash Dash cuts through enemies in a line, and Exalted Blade summons an energy sword that also fires waves. His passive boosts swords, so he is a good way to learn melee." } },
            { frame: "mag", title: { en: "Mag" }, tags: [{ en: "Crowd control" }, { en: "Caster" }], text: { en: "A caster who controls the fight with magnetism. Pull yanks enemies to the ground, and Polarize strips shields and armor. Her Magnetic damage is strong against the Corpus, a shield-heavy faction." } },
            { frame: "volt", title: { en: "Volt" }, tags: [{ en: "Speed" }, { en: "Electricity" }], text: { en: "A fast Warframe built around Electricity. Speed boosts you and nearby allies, Electric Shield blocks enemy fire and powers up shots that pass through it, and Shock chains between enemies." } },
          ],
        },
        { type: "callout", kind: "note", text: { en: "There is no wrong choice. You can build the other two later: Excalibur's parts drop from a boss on Mars, Mag's from a boss on Phobos, and Volt comes from clan research in a Dojo. Pick the one whose look you like most." } },
        { type: "h3", text: { en: "Vor's Prize, step by step" } },
        { type: "p", text: { en: "Right after Awakening, **Vor's Prize** repairs your Orbiter piece by piece. Every mission takes place on Earth, and regular missions stay locked until the quest is done, so just follow the next marker." } },
        {
          type: "steps",
          items: [
            { title: { en: "Back on the Orbiter" }, text: { en: "Restore the **Arsenal**, where you change Warframe, weapons and appearance." } },
            { title: { en: "Outreach (E Prime)" }, text: { en: "A Spy mission: sneak into a Grineer data vault for the Communications segment. It unlocks the **Market** and matchmaking with other players." } },
            { title: { en: "Familiar Faces (Mariana)" }, text: { en: "Rescue Darvo, a Corpus trader. He gives you the blueprint for the Ascaris Negator, which you need to finish the quest." } },
            { title: { en: "Oppression (Mantle)" }, text: { en: "Take back the Foundry segment, then clear out the Grineer. This unlocks the **Foundry**." } },
            { title: { en: "Loot & Pillage (Gaia)" }, text: { en: "Grab resources from three supply caches, then build the Negator in the Foundry. It takes 10 seconds, and rushing it is free." } },
            { title: { en: "Navigation Recovery (Pacific)" }, text: { en: "Steal the Navigation segment from a Grineer Galleon. This unlocks the **Star Chart**. You may also destroy the ship's reactor to save a colonist convoy, which gives you 5 minutes to escape." } },
            { title: { en: "Faceoff (Cambria)" }, text: { en: "Assassinate Captain Vor. The quest ends with a Burston rifle blueprint and 25,000 Credits." } },
          ],
        },
        { type: "figure", img: "https://wiki.warframe.com/images/thumb/Vor%27sPrize.png/960px-Vor%27sPrize.png", alt: { en: "Captain Vor, a scarred Grineer officer, holding up a glowing golden key." }, caption: { en: "Captain Vor, the Grineer officer you chase through the whole quest." } },
        { type: "callout", kind: "tip", title: { en: "Next: The Teacher" }, text: { en: "When Vor's Prize ends, open the **Codex** on your Orbiter and start **The Teacher**. This short quest teaches modding hands-on, installs the Mod segment and hands you your first damage, health and shield mods, plus 500 Endo and 30,000 Credits. It also unlocks Nightwave, and it is the first task of the Venus Junction." } },
      ],
    },

    // wiki: https://wiki.warframe.com/w/HUD , https://wiki.warframe.com/w/Shield , https://wiki.warframe.com/w/Health ,
    //       https://wiki.warframe.com/w/Melee_Combo , https://wiki.warframe.com/w/Settings
    {
      id: "hud",
      title: { en: "HUD anatomy" },
      lede: { en: "What every corner of the screen is telling you." },
      blocks: [
        { type: "p", text: { en: "Warframe packs information into every corner of the screen. After a few missions you will read it without thinking, but at first it helps to know [[where to look]]." } },
        { type: "figure", img: "https://wiki.warframe.com/images/thumb/WarframeHUD.png/960px-WarframeHUD.png", alt: { en: "A Warframe gameplay screen with numbered labels on each part of the HUD." }, caption: { en: "The wiki's annotated HUD (an older screenshot; the corners still work the same way). 1 shields and health, 2 companion and squad, 3 weapon and ammo, 4 abilities and Energy, 5 minimap, 6 objective, 7 waypoint, 8 reticle, 10 chat, 11 Nightwave challenge." } },
        {
          type: "cards",
          items: [
            { title: { en: "Top left: minimap" }, tags: [{ en: "Navigation" }], text: { en: "You are the **white triangle**. Yellow markers are objectives, green is extraction, blue marks allies, and red marks enemies (only with an enemy-detecting mod or ability). The current objective and its progress sit just below. Press **M** for the large map." } },
            { title: { en: "Top right: shields and health" }, tags: [{ en: "Survival" }], text: { en: "The **blue** number is your shields and the **red** one your health. Shields refill on their own 1 second after the last hit, or 4 seconds after they break. Health does not: grab red Health Orbs or bring a healing aura. Your companion and squad are listed underneath." } },
            { title: { en: "Bottom right: weapon and abilities" }, tags: [{ en: "Combat" }], text: { en: "Ammo shows as **magazine / reserve**. With melee out, a combo counter appears after 5 hits; its big number is the multiplier your next Heavy Attack will use. Below are your four abilities (keys **1** to **4**) and the Energy bar that pays for them. A grey icon means not enough Energy, or not unlocked yet." } },
            { title: { en: "Center: reticle" }, tags: [{ en: "Aim" }], text: { en: "The reticle turns **red** on enemies and **blue** on allies, and the four dots under it mirror your abilities. Health bars use fixed colours: blue for shields, yellow for armor, red for health. Yellow, orange and red damage numbers are critical hits, from weakest to strongest." } },
          ],
        },
        { type: "callout", kind: "warn", title: { en: "A busy screen is normal" }, text: { en: "Buffs (blue icons) and debuffs (red icons) pile up next to your health once you have a squad and a few mods. If it feels crowded, the game's Options let you scale the HUD down and pick colour-blind friendly colour themes." } },
      ],
    },

    // wiki: https://wiki.warframe.com/w/Maneuvers , https://wiki.warframe.com/w/Key_Bindings , https://wiki.warframe.com/w/Jupiter_Junction
    {
      id: "movement",
      title: { en: "Movement" },
      lede: { en: "The moves that make Warframe fast, and how to chain them." },
      blocks: [
        { type: "p", text: { en: "Warframe calls its movement **Parkour**, and it is one of the best parts of the game. Moving fast keeps you alive, crosses big maps quickly and gets you to the loot first. You tried the basics in Awakening; here is what each move does. Keys are the PC defaults." } },
        {
          type: "table",
          head: [{ en: "Move" }, { en: "Key (PC)" }, { en: "What it does" }],
          rows: [
            [{ en: "Sprint" }, { en: "Hold Shift" }, { en: "Run faster. Firing a gun stops the sprint. You can make it a toggle in the Accessibility settings." }],
            [{ en: "Roll" }, { en: "Tap Shift" }, { en: "A quick dodge that cuts the damage you take by 75% while it lasts and stops knockdowns. It also shakes off some clinging enemies and effects." }],
            [{ en: "Slide" }, { en: "Ctrl while moving" }, { en: "Slide low under obstacles. You can keep shooting while you slide." }],
            [{ en: "Bullet Jump" }, { en: "Ctrl, then Space" }, { en: "Launches you toward where the camera points. Works best out of a slide." }],
            [{ en: "Aim Glide" }, { en: "Hold right mouse in the air" }, { en: "Slows your fall for up to 3 seconds so you can aim. Enemies also hit you less often." }],
            [{ en: "Wall Latch" }, { en: "Hold right mouse on a wall" }, { en: "Stick to a wall for up to 6 seconds. It shares its timer with Aim Glide." }],
          ],
          caption: { en: "You also have a double jump (tap Space twice) and wall running (sprint at a wall and jump)." },
        },
        { type: "h3", text: { en: "Chain them together" } },
        {
          type: "steps",
          items: [
            { title: { en: "Sprint and slide" }, text: { en: "Sprint, then press Ctrl to drop into a slide and keep your speed." } },
            { title: { en: "Bullet Jump" }, text: { en: "Press Space while sliding to fly forward. Point the camera higher for height, lower for distance." } },
            { title: { en: "Glide or double jump" }, text: { en: "Hold aim to glide while you shoot, or tap Space again for a double jump." } },
            { title: { en: "Use the walls" }, text: { en: "Jump at a wall to run along it. Touching a wall resets your Bullet Jump, roll and double jump, so you can chain them again without landing." } },
            { title: { en: "Land clean" }, text: { en: "A long fall ends in a hard landing that freezes you for a moment. Roll, glide or double jump just before you touch the ground to skip it." } },
          ],
        },
        { type: "callout", kind: "tip", title: { en: "Practice for free" }, text: { en: "The Codex on your Orbiter has an **Advanced Movement** tutorial in its Training tab. Do it early: a later Junction lists it as a task, and it pays 500 Endo." } },
      ],
    },

    // wiki: https://wiki.warframe.com/w/Melee , https://wiki.warframe.com/w/Melee_Combo , https://wiki.warframe.com/w/Ammo ,
    //       https://wiki.warframe.com/w/Damage , https://wiki.warframe.com/w/Damage_Type_Modifier , https://wiki.warframe.com/w/Shield ,
    //       https://wiki.warframe.com/w/Enemy_Body_Parts (Weak Point, incl. the Update 44 change) , https://wiki.warframe.com/w/Eximus
    {
      id: "combat",
      title: { en: "Basic combat" },
      lede: { en: "Your three weapons, ammo, damage types, weak points and the elite enemies to kill first." },
      blocks: [
        { type: "p", text: { en: "You always carry three weapons. Your **primary** is the big gun (rifles, shotguns, bows, snipers), your **secondary** is a sidearm such as a pistol or throwing knives, and your **melee** weapon never needs ammo. Press **F** to swap guns and **E** to swing your melee weapon: a melee attack switches to it instantly, and firing switches back." } },
        { type: "p", text: { en: "Ammo shows as magazine / reserve. **Purple** pickups refill your primary and **orange** ones your secondary. If you run dry, go melee for a while: chaining hits builds a combo, and a **Heavy Attack** (middle mouse button) spends it for 2x to 12x damage." } },
        { type: "h3", text: { en: "Damage types, the short version" } },
        { type: "p", text: { en: "Every hit has a damage type. Most weapons start with physical damage: **Impact**, **Puncture** and **Slash**. Mods add the four basic elements, **Heat**, **Cold**, **Electricity** and **Toxin**, and two elements on one weapon merge into a combined one: Cold + Electricity makes Magnetic, Electricity + Toxin makes Corrosive. Each type can also trigger a {{glossary:status-effects|status effect}}, such as a burn or a slow." } },
        {
          type: "table",
          head: [{ en: "Enemy faction" }, { en: "Takes extra damage from" }, { en: "Easy way to get it" }],
          rows: [
            [{ en: "Grineer (armored soldiers)" }, { en: "Impact, Corrosive" }, { en: "Electricity + Toxin mods" }],
            [{ en: "Corpus (shields and robots)" }, { en: "Puncture, Magnetic" }, { en: "Cold + Electricity mods" }],
            [{ en: "Infested (mutated swarms)" }, { en: "Slash, Heat" }, { en: "A Heat mod" }],
          ],
          caption: { en: "Each listed type deals 1.5x damage to that faction. Toxin also skips shields entirely." },
        },
        { type: "h3", text: { en: "Weak points" } },
        { type: "p", text: { en: "Heads are the classic **weak point**: against Grineer, Corpus and Infested, a head hit usually deals [[3x damage]]. Since Update 44 the game says 'weak point' instead of 'headshot', because some weak points are not heads, such as the back of most MOA robots. Mods and effects that used to trigger on headshots now trigger on weak points." } },
        { type: "h3", text: { en: "Eximus: kill these first" } },
        { type: "figure", img: "https://wiki.warframe.com/images/thumb/EliteLancerEximus.png/960px-EliteLancerEximus.png", alt: { en: "Three Grineer Eximus soldiers outlined by a glowing aura." }, caption: { en: "Eximus units glow and look bigger than the normal version of the same enemy." } },
        { type: "p", text: { en: "**Eximus** are elite versions of normal enemies with special powers, such as fire waves or protective bubbles. They are bigger, they glow, and they carry **Overguard**, an extra layer that makes them immune to most crowd control until you break it. They start to appear after the first minute of a mission, usually up to five at a time. They are worth the effort: each one drops 1 Energy Orb, 2 Health Orbs and an ammo pickup. More in the {{glossary:eximus|Eximus glossary entry}}." } },
      ],
    },

    // wiki: https://wiki.warframe.com/w/Mod , https://wiki.warframe.com/w/Fusion , https://wiki.warframe.com/w/Endo ,
    //       https://wiki.warframe.com/w/Orokin_Reactor , https://wiki.warframe.com/w/Orokin_Catalyst , https://wiki.warframe.com/w/Venus_Junction ,
    //       https://wiki.warframe.com/w/Vitality , https://wiki.warframe.com/w/Redirection , https://wiki.warframe.com/w/Intensify ,
    //       https://wiki.warframe.com/w/Streamline , https://wiki.warframe.com/w/Flow , https://wiki.warframe.com/w/Serration ,
    //       https://wiki.warframe.com/w/Split_Chamber , https://wiki.warframe.com/w/Point_Blank , https://wiki.warframe.com/w/Hornet_Strike ,
    //       https://wiki.warframe.com/w/Barrel_Diffusion , https://wiki.warframe.com/w/Pressure_Point , https://wiki.warframe.com/w/Phobos_Junction
    {
      id: "modding",
      title: { en: "Essential modding" },
      lede: { en: "What mods are, how capacity works, and which ones to rank first." },
      blocks: [
        { type: "p", text: { en: "**Mods** are cards that upgrade your gear. You slot them in the Arsenal: choose an item, then **Upgrade**. Installing and removing is free and instant, and one copy can sit on several items at once. A Warframe has 8 normal slots plus an Aura slot and an Exilus slot; guns have 8 plus Exilus, and melee weapons add a Stance slot. Stuck? **Actions, Apply Auto Installation** fills the slots for you." } },
        { type: "p", text: { en: "Every mod has a **drain** cost (the number in its corner), paid from the item's **capacity**. Capacity grows as the item levels up, to 30 at rank 30. Ranking a mod makes it stronger but raises its drain by 1 per rank. If the mod's **polarity** symbol matches the slot, its drain is halved (Serration drops from 14 to 7); a mismatched symbol raises it a little. Aura and Stance mods work the other way round: they [[add capacity]]." } },
        { type: "p", text: { en: "Ranking mods is called **Fusion**, and it costs **Endo** plus **Credits**. Each rank costs twice the one before: a common mod needs 310 Endo in total to reach rank 5, but 10,230 to reach rank 10 (uncommon mods cost double, rare ones triple). Endo drops from enemies and missions, and you get more by dissolving spare mods. The glossary covers {{glossary:endo|Endo}} and {{glossary:modding|modding}} in more depth." } },
        {
          type: "table",
          head: [{ en: "Slot" }, { en: "Rank these first" }, { en: "Max-rank effect" }],
          rows: [
            [{ en: "Warframe" }, { en: "Vitality, Redirection" }, { en: "+100% Health, +100% Shields" }],
            [{ en: "Warframe abilities" }, { en: "Intensify, Streamline, Flow" }, { en: "+30% Strength, +30% Efficiency, +100% Energy" }],
            [{ en: "Rifle" }, { en: "Serration, Split Chamber" }, { en: "+165% damage, +90% multishot" }],
            [{ en: "Shotgun" }, { en: "Point Blank" }, { en: "+90% damage" }],
            [{ en: "Pistol" }, { en: "Hornet Strike, Barrel Diffusion" }, { en: "+220% damage, +120% multishot" }],
            [{ en: "Melee" }, { en: "Pressure Point" }, { en: "+120% damage" }],
          ],
          caption: { en: "The Teacher gives you Vitality, Redirection, Serration, Hornet Strike and Pressure Point. Streamline, Flow and Intensify are early Junction rewards; the rest drop in missions." },
        },
        { type: "figure", img: "https://wiki.warframe.com/images/thumb/ArsenalMods.png/960px-ArsenalMods.png", alt: { en: "The Arsenal upgrade screen for Excalibur, with the Aura slot on top and a grid of mods below." }, caption: { en: "The upgrade screen: capacity in the top left, the Aura slot at the top, your mods in the grid." } },
        { type: "callout", kind: "tip", title: { en: "Coming later: Reactor and Catalyst" }, text: { en: "An **Orokin Reactor** (Warframes) or **Orokin Catalyst** (weapons) permanently [[doubles one item's capacity]], to 60 at rank 30. The Venus Junction gives you a free Reactor; after that they cost 20 Platinum each in the Market or 75 Creds in the Nightwave shop. Save them for gear you plan to keep." } },
      ],
    },

    // wiki: https://wiki.warframe.com/w/Foundry , https://wiki.warframe.com/w/Market , https://wiki.warframe.com/w/Rhino ,
    //       https://wiki.warframe.com/w/Jackal , https://wiki.warframe.com/w/Mercury_Junction , https://wiki.warframe.com/w/Ferrite ,
    //       https://wiki.warframe.com/w/Rubedo , https://wiki.warframe.com/w/Neurodes , https://wiki.warframe.com/w/Circuits ,
    //       https://wiki.warframe.com/w/Polymer_Bundle , https://wiki.warframe.com/w/Alloy_Plate , https://wiki.warframe.com/w/Platinum
    {
      id: "first-craft",
      title: { en: "Your first craft" },
      lede: { en: "How the Foundry turns blueprints and resources into new gear, with Rhino as the example." },
      hero: {
        img: "https://wiki.warframe.com/images/thumb/FoundryConsole.jpg/960px-FoundryConsole.jpg",
        alt: { en: "The Foundry console inside the Orbiter." },
        caption: { en: "The Foundry: every Warframe and weapon you build starts here." },
      },
      blocks: [
        { type: "p", text: { en: "The **Foundry** builds items from a **blueprint**, some **resources** and **Credits**. Many blueprints are sold in the Market for Credits (open an item and click the Credits icon). Others drop from bosses or come from quests and events. The Market also sells finished items for Platinum, which is the fast, paid route." } },
        { type: "p", text: { en: "A Warframe takes four blueprints: the main one plus three **components** (Neuroptics, Chassis and Systems), each built on its own. Builds run on a [[real-time timer]], even while you are offline, and you can run as many builds as you like at once, just not two of the same item." } },
        { type: "h3", text: { en: "Example: building Rhino" } },
        { type: "p", text: { en: "{{frame:rhino|Rhino}} is a tough Warframe (the game sums him up as 'high survivability') and a classic first build. The Mercury Junction even asks you to start him." } },
        {
          type: "steps",
          items: [
            { title: { en: "Buy the blueprint" }, text: { en: "Rhino's main blueprint costs 35,000 Credits in the Market." } },
            { title: { en: "Hunt Jackal" }, text: { en: "Jackal is the boss of Fossa, on Venus. Each kill can drop one component blueprint: Neuroptics and Chassis at 38.72% each, Systems at 22.56%. Expect a few runs." } },
            { title: { en: "Gather resources" }, text: { en: "Ferrite, Rubedo and Neurodes drop on Earth; Circuits, Polymer Bundles and Alloy Plates on Venus. In the Foundry, hover over a resource to see where it drops." } },
            { title: { en: "Build the components" }, text: { en: "Each one costs 15,000 Credits and takes 12 hours. Start all three at the same time." } },
            { title: { en: "Build Rhino" }, text: { en: "The main blueprint needs the three components, 1 Neurodes and 25,000 Credits, then takes 1 day. You need a free Warframe slot to claim him." } },
          ],
        },
        {
          type: "table",
          head: [{ en: "Blueprint" }, { en: "Credits" }, { en: "Resources" }, { en: "Time" }],
          rows: [
            [{ en: "Neuroptics" }, { en: "15,000" }, { en: "150 Alloy Plate, 150 Polymer Bundle, 500 Rubedo, 1 Neurodes" }, { en: "12 h" }],
            [{ en: "Chassis" }, { en: "15,000" }, { en: "1,000 Ferrite, 450 Circuits, 300 Rubedo" }, { en: "12 h" }],
            [{ en: "Systems" }, { en: "15,000" }, { en: "500 Ferrite, 250 Circuits, 100 Polymer Bundle, 400 Rubedo" }, { en: "12 h" }],
            [{ en: "Rhino" }, { en: "25,000" }, { en: "The 3 components, 1 Neurodes" }, { en: "1 day" }],
          ],
          caption: { en: "Rhino's full build cost, from the wiki." },
        },
        { type: "h3", text: { en: "Rushing with Platinum" } },
        { type: "p", text: { en: "Any build can be finished instantly with Platinum: 25 for a Warframe component, 50 for the Warframe itself. The price only starts to drop once the build is halfway done, down to half price at the very end. This early it is almost never worth it: start long builds before you log off and they will be waiting when you come back." } },
      ],
    },

    // wiki: https://wiki.warframe.com/w/Star_Chart , https://wiki.warframe.com/w/Junction , https://wiki.warframe.com/w/Venus_Junction ,
    //       https://wiki.warframe.com/w/Mercury_Junction , https://wiki.warframe.com/w/Mars_Junction , https://wiki.warframe.com/w/Mastery_Rank ,
    //       https://wiki.warframe.com/w/Sortie
    {
      id: "star-chart",
      title: { en: "Star Chart and Junctions" },
      lede: { en: "How new planets open up, and how Mastery Rank tests work." },
      hero: {
        img: "https://wiki.warframe.com/images/thumb/Junction.jpg/960px-Junction.jpg",
        alt: { en: "A Junction station floating in space, connected to a bright blue Solar Rail." },
        caption: { en: "Junctions sit on the rails between planets." },
      },
      blocks: [
        { type: "p", text: { en: "The **Star Chart** (the Navigation console) is your map of the solar system. Each planet has nodes, and each node is a mission. Finishing a node opens the nodes connected to it. Planets also differ in enemy level and in which resources drop there, which matters once you start crafting." } },
        { type: "p", text: { en: "You start on Earth. To reach a new planet you clear its **Junction**, a solo mission on the rail between two planets. First you finish a short list of tasks, which double as a tutorial. Then you beat a **Specter**, a hostile copy of a Warframe. The first win pays Credits, a weapon or a quest, and [[1,000 Mastery points]]." } },
        {
          type: "table",
          head: [{ en: "Junction" }, { en: "Opens" }, { en: "Its tasks teach you" }, { en: "Specter" }],
          rows: [
            [{ en: "Venus Junction (on Earth)" }, { en: "Venus" }, { en: "Starting quests, equipping and ranking your first Aura mod, starting a Foundry build" }, { en: "Volt" }],
            [{ en: "Mercury Junction (on Venus)" }, { en: "Mercury" }, { en: "A Venus quest, buying a blueprint, a boss hunt, building a Rhino component" }, { en: "Rhino" }],
            [{ en: "Mars Junction (on Earth)" }, { en: "Mars" }, { en: "A quest that opens after Mercury, side quests, swapping weapons, buying a ready-made MK1 weapon" }, { en: "Loki" }],
          ],
          caption: { en: "The first three Junctions. Tasks only gate the Specter fight: you can walk in at any time to read them." },
        },
        { type: "figure", img: "https://wiki.warframe.com/images/thumb/StarChartEarthU32.jpg/960px-StarChartEarthU32.jpg", alt: { en: "Earth on the Star Chart, with its mission nodes and the Venus and Mars Junctions." }, caption: { en: "Earth on the Star Chart. Junctions sit at the edge of a planet, here toward Venus and Mars." } },
        { type: "h3", text: { en: "Mastery Rank tests" } },
        { type: "p", text: { en: "Your account level is your {{glossary:mr|Mastery Rank}}. You earn Mastery points by levelling gear (100 per rank for a weapon, 200 for a Warframe, up to rank 30), by clearing each node for the first time, and from Junctions. When you have enough, hover over your profile and choose **Rank Up** to take a short solo test. Pass it and the next test unlocks 23 hours later; fail it and you can simply try again. New ranks unlock gear and features: trading at rank 2, Syndicates at rank 3, Sorties at rank 5 (Sorties also need a later quest)." } },
        { type: "p", text: { en: "Plan your route on the site's {{tab:star-chart|Star Chart tab}}, and read more about {{glossary:star-chart-junctions|Junctions}} in the glossary." } },
      ],
    },

    // wiki: https://wiki.warframe.com/w/Mod , https://wiki.warframe.com/w/Forma , https://wiki.warframe.com/w/Endo , https://wiki.warframe.com/w/Credits ,
    //       https://wiki.warframe.com/w/Platinum , https://wiki.warframe.com/w/Void_Relic , https://wiki.warframe.com/w/Eximus , https://wiki.warframe.com/w/Sortie ,
    //       https://wiki.warframe.com/w/Mastery_Rank , https://wiki.warframe.com/w/Syndicates , https://wiki.warframe.com/w/Nightwave , https://wiki.warframe.com/w/The_Steel_Path
    {
      id: "vocabulary",
      title: { en: "Essential vocabulary" },
      lede: { en: "Twelve words you will hear in your first week, most of them linked to the glossary." },
      blocks: [
        { type: "p", text: { en: "Warframe chat is full of jargon. Click a chip to open the matching glossary entry, or read the one-line version below." } },
        {
          type: "chips",
          items: [
            { text: { en: "Mods" }, glossary: "modding" },
            { text: { en: "Forma" }, glossary: "forma" },
            { text: { en: "Endo" }, glossary: "endo" },
            { text: { en: "Credits" } },
            { text: { en: "Platinum" }, glossary: "platinum-trading" },
            { text: { en: "Void Relics" }, glossary: "relics" },
            { text: { en: "Eximus" }, glossary: "eximus" },
            { text: { en: "Sortie" }, glossary: "sorties" },
            { text: { en: "Mastery Rank" }, glossary: "mr" },
            { text: { en: "Syndicates" }, glossary: "syndicates" },
            { text: { en: "Nightwave" }, glossary: "nightwave" },
            { text: { en: "Steel Path" }, glossary: "steel-path" },
          ],
        },
        {
          type: "list",
          items: [
            { en: "**Mods**: cards that upgrade your gear, ranked up with Endo and Credits." },
            { en: "**Forma**: an item used on max-rank gear to change the polarity of one mod slot. It resets the item to rank 0, so you level it again." },
            { en: "**Endo**: the resource that pays for ranking mods." },
            { en: "**Credits**: the everyday currency, earned in every mission. It buys blueprints and pays for crafting and Fusion." },
            { en: "**Platinum**: the premium currency. You buy it with real money, or trade items with other players for it (trading opens at Mastery Rank 2)." },
            { en: "**Void Relics**: sealed containers you open in Void Fissure missions. Each holds one of six rewards, often Prime parts." },
            { en: "**Eximus**: elite enemies with special powers and Overguard." },
            { en: "**Sortie**: a daily set of three hard missions with special conditions. Needs Mastery Rank 5 and a later quest." },
            { en: "**Mastery Rank**: your account level, raised by levelling new gear and passing a test." },
            { en: "**Syndicates**: factions you can join from Mastery Rank 3. They reward your work with Standing and sell special mods and weapons." },
            { en: "**Nightwave**: daily and weekly challenges (Acts) that rank up a season track and earn Creds for its shop." },
            { en: "**Steel Path**: a much harder version of the whole Star Chart, unlocked once you clear nearly every node." },
          ],
        },
      ],
    },

    // wiki: https://wiki.warframe.com/w/Platinum , https://wiki.warframe.com/w/Slots , https://wiki.warframe.com/w/Foundry , https://wiki.warframe.com/w/Credits ,
    //       https://wiki.warframe.com/w/Weapons_Required_as_Crafting_Ingredients , https://wiki.warframe.com/w/Mastery_Rank , https://wiki.warframe.com/w/Mod
    {
      id: "mistakes",
      title: { en: "Mistakes to avoid" },
      lede: { en: "Five traps that cost new players time, Credits or Platinum." },
      blocks: [
        { type: "p", text: { en: "Almost everyone makes at least one of these. None of them ruins an account, but each one is easy to skip once you know about it." } },
        {
          type: "cards",
          items: [
            { title: { en: "Spending your starting Platinum on rushes" }, tags: [{ en: "Platinum" }], text: { en: "Every new account gets **50 Platinum** that cannot be traded. One Warframe rush would eat all of it. Slots are the better buy: a Warframe slot costs 20 Platinum and two weapon slots cost 12, and you will run out of both sooner than you expect." } },
            { title: { en: "Selling things you will need" }, tags: [{ en: "Credits" }], text: { en: "Some weapons are crafting ingredients: the Lato pistol goes into the Bolto, the Bo and Kunai into the Tipedo, and two Furis make the Afuris. Selling an item also throws away any Reactor, Catalyst or Forma on it. Check before you sell." } },
            { title: { en: "Rushing builds" }, tags: [{ en: "Foundry" }], text: { en: "Foundry timers keep running while you are offline. Start long builds before you log off instead of paying to skip them, and keep your Platinum for slots." } },
            { title: { en: "Skipping Mastery" }, tags: [{ en: "Mastery" }], text: { en: "Gear gives Mastery points only while it levels, up to rank 30. Level every new item fully before you sell it: the points stay on your account even after the item is gone." } },
            { title: { en: "Ignoring mods" }, tags: [{ en: "Mods" }], text: { en: "Enemies get tougher fast, and unmodded gear falls behind. Rank your damage, health and shield mods, and keep at least one copy of every mod you find: mods take no inventory slots." } },
          ],
        },
      ],
    },

    // wiki: https://wiki.warframe.com/w/Quest , https://wiki.warframe.com/w/Star_Chart
    {
      id: "locked-doors",
      title: { en: "Locked doors" },
      lede: { en: "Some things stay hidden on purpose. Here is how to handle them, and where to go next." },
      blocks: [
        { type: "p", text: { en: "Warframe keeps some of its best moments behind its main quests. The story has a [[big twist]], and several systems stay locked until you reach the quest that introduces them. That is by design, and it works best if you meet them in the game first." } },
        { type: "p", text: { en: "You will notice the hints: quests in the Codex that you cannot start yet, or a requirement that names a quest you have never heard of. Play the main quests in order and those doors open one by one." } },
        { type: "callout", kind: "note", title: { en: "How this site keeps the secret" }, text: { en: "Quest-locked content on Tenno Helper is blurred until you choose to see it. Each part of the site that has some, such as the Star Chart tab and the glossary, has its own 'Show Spoilers' toggle. Turn it on only after you finish the matching quest." } },
        { type: "h3", text: { en: "What next" } },
        { type: "p", text: { en: "You now know enough to handle the early game on your own. When you are ready for your first Prime Warframe, read the next tutorial, **Prime Hunting**: Void Relics, fissures and how to farm Prime parts for free. Until then, the site's tools are one click away." } },
        { type: "cta", text: { en: "Next tutorial: Prime Hunting" }, tutorial: "prime-hunting" },
        { type: "cta", text: { en: "Compare Warframes on the Archetypes tab" }, tab: "archetypes" },
        { type: "cta", text: { en: "Plan your route on the Star Chart tab" }, tab: "star-chart" },
        { type: "cta", text: { en: "Look up any term in the Glossary" }, tab: "glossary" },
        { type: "cta", text: { en: "Browse Void Relics and their rewards" }, tab: "relics" },
      ],
    },
  ],
});
