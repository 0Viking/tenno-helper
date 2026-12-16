// Tutorial: Adversary Hunting (Tutorials v2, 2026-12-16; split into parts per the owner's review). English first; PT-BR after review.
// Whole topic is veiled behind The War Within (Kuva Liches; Sisters also need Call of the Tempestarii).
// Parts (section.part): The basics, Kuva Lich, Sister of Parvos, Technocyte Coda, After the hunt.
// Railjack details sit in `spoiler` blocks (Rising Tide). Every block of the Technocyte Coda part, and Elemental Vice,
// sits in a `spoiler` block (The Hex); section titles and ledes there stay neutral because they show in the contents rail.
// Brysko (Tau quest) is left out of the Progenitor table and named in a `spoiler` block (Tau) right under it.
// Facts current to Update 45 "Tau" (hotfix 45.0.3). No adversary system changes in U43-U45 beyond fixes (patch digests).
TUTORIALS.push({
  slug: 'adversary-hunting',
  order: 4,
  level: 2,
  tags: [{ en: 'Nemesis' }],
  // wiki: https://wiki.warframe.com/w/File:KuvaLiches.jpg
  cover: { img: 'https://wiki.warframe.com/images/KuvaLiches.jpg?e49c0', position: 'center 30%' },
  title: { en: 'Adversary Hunting' },
  summary: { en: 'Hunt down personal nemesis enemies: create one, uncover its weakness, then finish it for good or turn it into an ally. The reward is a unique weapon you can’t get any other way.' },
  intro: { en: 'For players who just finished The War Within and want their first Kuva Lich or Sister of Parvos. Each kind of adversary has its own part: how to spawn it (alone, so nobody takes it), how your Warframe picks its weapon’s element, how to find its weakness and what to do at the end.' },
  minutes: 25,
  requires: {
    quest: { en: 'The War Within' },
    note: { en: 'Everything in this guide opens up after The War Within quest and Mastery Rank 5. Parts that need later quests stay hidden behind their own spoiler.' },
  },
  sections: [
    // ===== Part: The basics =====
    // wiki: https://wiki.warframe.com/w/Adversary_System , https://wiki.warframe.com/w/Kuva_Lich/Gameplay (Tips) , https://wiki.warframe.com/w/Kuva_Lich (Creation) , https://wiki.warframe.com/w/Sisters_of_Parvos (Creation)
    {
      id: 'what-are-adversaries',
      part: { en: 'The basics' },
      title: { en: 'What adversaries are' },
      lede: { en: 'The one loop every nemesis follows, from its birth to your final choice.' },
      hero: {
        img: 'https://wiki.warframe.com/images/Sisters_of_parvos_kuva_lich_shildeg_blog-scaled.webp?e44fd',
        alt: { en: 'A Kuva Lich crouching in a corridor with a Kuva Shildeg hammer' },
        caption: { en: 'A Kuva Lich: a named boss that exists only in your game.' },
      },
      blocks: [
        { type: 'p', text: { en: 'An adversary is a named boss made just for you. You create it yourself, it takes over part of the Star Chart, and it keeps coming back until you learn how to end it. Two kinds open up right after The War Within: the Grineer [[Kuva Lich]] and the Corpus [[Sister of Parvos]]. A third kind, the Technocyte Coda, comes with a later quest. Each one has its own part below, but the first two follow the same loop.' } },
        { type: 'steps', items: [
          { title: { en: 'Spawn' }, text: { en: 'Down a special enemy (a Kuva Larvling or a Candidate) and finish it with a Parazon Mercy. The Warframe you use becomes its Progenitor and sets the bonus element of its weapon.' } },
          { title: { en: 'Hunt' }, text: { en: 'It claims nodes on one planet. Play those nodes and Mercy its minions (Thralls or Hounds) to collect Murmurs, which reveal its weakness.' } },
          { title: { en: 'Find the sequence' }, text: { en: 'Its weakness is three Requiem mods in a fixed order. Equip your guess on the Parazon and stab it when it shows up. A wrong guess makes it stronger but teaches you something.' } },
          { title: { en: 'Finish or convert' }, text: { en: 'Once the sequence works, it flees for one last fight. Win it, then Vanquish it to keep its weapon or Convert it into an ally.' } },
        ] },
        { type: 'callout', kind: 'warn', title: { en: 'One at a time, and start it solo' }, text: { en: 'You can only have [[one active adversary]] at a time, of any kind. Start each one **solo**: in a squad, the enemy that creates it can end up with a squadmate instead of you. Each part gives the exact rule.' } },
        { type: 'callout', kind: 'note', title: { en: 'Taxes' }, text: { en: 'While it lives, your nemesis steals part of the rewards on the nodes it controls: almost everything for a Lich, Credits only for a Sister. You get all of it back when you defeat it.' } },
        { type: 'callout', kind: 'tip', text: { en: 'There is no rush. If your arsenal still feels thin at Mastery Rank 5, just walk away from the Larvling or Candidate. It dies on its own after 30 seconds and nothing is created.' } },
      ],
    },

    // ===== Part: Kuva Lich =====
    // wiki: https://wiki.warframe.com/w/Kuva_Lich (Creation: "In a squad, only the last player that damaged the larvling may take the Mercy kill" , active adversary rule) , https://wiki.warframe.com/w/Kuva_Larvling (Notes, Tips: co-op killing blow, Solo mode, kill count +10 per Tenno) , https://wiki.warframe.com/w/Kuva_Lich/Patch_History (U39 prerequisites) , https://wiki.warframe.com/w/Rising_Tide
    {
      id: 'kuva-lich-spawn',
      part: { en: 'Kuva Lich' },
      title: { en: 'Spawning a Lich' },
      lede: { en: 'Where to find a Kuva Larvling, why to do it alone and how to make sure the Lich you get carries a weapon you want.' },
      hero: {
        img: 'https://wiki.warframe.com/images/U27.1LarvlingDown.jpg?c98d3',
        alt: { en: 'A downed Kuva Larvling with a Kuva Ogris icon and a Spawn Lich prompt above it' },
        caption: { en: 'Stand close to a downed Larvling to see the weapon its Lich would carry.' },
      },
      blocks: [
        { type: 'p', text: { en: 'Kuva Larvlings start appearing once you have finished The War Within and the quest it unlocks, **Rising Tide**, and reached **Mastery Rank 5**. They show up in regular Grineer missions of level 20 or higher. Sorties, Void Fissures, Invasions, quests and Dark Sectors don’t count, and neither does Uranus. Steel Path missions do.' } },
        { type: 'callout', kind: 'warn', title: { en: 'Run it solo' }, text: { en: 'In a squad, only the player who lands the last hit on the Larvling (the one who downs it) gets the Mercy prompt. If a squadmate downs it first, it is theirs to turn into their own Lich, and you can’t take it. A squadmate who already has an adversary can’t Mercy it at all, so if they land that hit, nobody gets it. Play the mission in **Solo mode**, or make sure your friends leave the Larvling to you.' } },
        { type: 'steps', items: [
          { title: { en: 'Pick your Progenitor' }, text: { en: 'Equip the Warframe whose element you want on the weapon. The full list is in the next section.' } },
          { title: { en: 'Pick a quick mission' }, text: { en: 'Short level 20+ Saturn missions such as Cassini (Capture) or Telesto (Exterminate) are popular.' } },
          { title: { en: 'Watch for the flicker' }, text: { en: 'When the lights flicker yellow, kill a quick burst of enemies (10 to 15, within 30 seconds to a minute). Each extra player in the squad can raise that count. A Kuva Guardian then announces the Larvling, and a red marker shows where it is.' } },
          { title: { en: 'Read the weapon' }, text: { en: 'Down it yourself and stand within 3 meters. Its icon shows the [[Kuva weapon]] your Lich will carry. Just downing it gives the whole squad 100 Kuva at the end of the mission.' } },
          { title: { en: 'Decide' }, text: { en: 'Hold the Mercy prompt to create your Lich, or walk away. After 30 seconds the Larvling dies and nothing happens.' } },
        ] },
        { type: 'callout', kind: 'tip', title: { en: 'Narrow the weapon pool' }, text: { en: 'If you ignore a Larvling and **complete** the mission, its weapon goes on a reject list and won’t be offered again until you accept an adversary or reject every weapon. Aborting the mission doesn’t count.' } },
        { type: 'p', text: { en: 'Your new Lich starts on Earth. Its profile opens from the Navigation console or the main menu banner.' } },
      ],
    },

    // wiki: https://wiki.warframe.com/w/Adversary_System/Progenitor (table from Module:Warframes/data, fetched 2026-12-16) , https://wiki.warframe.com/w/Adversary_System#Progenitor_Warframe , https://wiki.warframe.com/w/Adversary_System#Adversary_Weapons (Notes: base damage, 25-60%, applied after mods) , https://wiki.warframe.com/w/Adversary_System/Patch_History (U42 valence roll) , https://wiki.warframe.com/w/Kuva_Larvling (Tips: crowd-clearing Progenitors)
    {
      id: 'kuva-lich-progenitor',
      part: { en: 'Kuva Lich' },
      title: { en: 'Progenitor and Kuva weapon' },
      lede: { en: 'What a Progenitor is, and which element every Warframe puts on your weapon.' },
      hero: {
        img: 'https://wiki.warframe.com/images/Kuva-lich-screen.jpg?05554',
        alt: { en: 'A Kuva Lich profile listing a Kuva Kraken with a 25% Cold weapon bonus and Hildryn as Progenitor' },
        caption: { en: 'Hildryn gives Cold, so this Lich’s Kuva Kraken has a 25% Cold bonus.' },
      },
      blocks: [
        { type: 'p', text: { en: 'The Warframe you are playing when you Mercy the Larvling becomes your Lich’s [[Progenitor]]. Walking away creates nothing, so only that Mercy counts. The Progenitor sets four things: the **bonus element** of the Kuva weapon, the Lich’s abilities, the element of its Ephemera (if it rolls one) and the Warframe helmet it wears on its shoulder.' } },
        { type: 'p', text: { en: 'The bonus is extra damage of the Progenitor’s element, worth [[25% to 60%]] of the weapon’s base damage. The element is fixed by the table below. The percentage is random, and since Update 42 every value in that range is equally likely. You see the exact number on the Lich’s profile once it exists.' } },
        { type: 'table', head: [{ en: 'Element' }, { en: 'Progenitor Warframes' }], rows: [
          [{ en: 'Impact' }, { en: '{{frame:baruuk|Baruuk}}, {{frame:dante|Dante}}, {{frame:gauss|Gauss}}, {{frame:grendel|Grendel}}, {{frame:rhino|Rhino}}, {{frame:sevagoth|Sevagoth}}, Sirius & Orion, {{frame:wukong|Wukong}}, {{frame:zephyr|Zephyr}}' }],
          [{ en: 'Heat' }, { en: '{{frame:chroma|Chroma}}, {{frame:ember|Ember}}, {{frame:inaros|Inaros}}, {{frame:jade|Jade}}, {{frame:kullervo|Kullervo}}, {{frame:nezha|Nezha}}, {{frame:protea|Protea}}, {{frame:temple|Temple}}, {{frame:uriel|Uriel}}, {{frame:vauban|Vauban}}, {{frame:wisp|Wisp}}' }],
          [{ en: 'Cold' }, { en: '{{frame:frost|Frost}}, {{frame:gara|Gara}}, {{frame:hildryn|Hildryn}}, {{frame:koumei|Koumei}}, {{frame:narin|Narin}}, {{frame:revenant|Revenant}}, {{frame:styanax|Styanax}}, {{frame:titania|Titania}}, {{frame:trinity|Trinity}}' }],
          [{ en: 'Electricity' }, { en: '{{frame:banshee|Banshee}}, {{frame:caliban|Caliban}}, {{frame:excalibur|Excalibur}}, {{frame:follie|Follie}}, {{frame:gyre|Gyre}}, {{frame:limbo|Limbo}}, {{frame:nova|Nova}}, {{frame:valkyr|Valkyr}}, {{frame:volt|Volt}}' }],
          [{ en: 'Toxin' }, { en: '{{frame:atlas|Atlas}}, {{frame:dagath|Dagath}}, {{frame:ivara|Ivara}}, {{frame:khora|Khora}}, {{frame:nekros|Nekros}}, {{frame:nidus|Nidus}}, {{frame:nokko|Nokko}}, {{frame:oberon|Oberon}}, {{frame:oraxia|Oraxia}}, {{frame:saryn|Saryn}}' }],
          [{ en: 'Magnetic' }, { en: '{{frame:citrine|Citrine}}, {{frame:cyte-09|Cyte-09}}, {{frame:harrow|Harrow}}, {{frame:hydroid|Hydroid}}, {{frame:lavos|Lavos}}, {{frame:mag|Mag}}, {{frame:mesa|Mesa}}, {{frame:xaku|Xaku}}, {{frame:yareli|Yareli}}' }],
          [{ en: 'Radiation' }, { en: '{{frame:ash|Ash}}, {{frame:equinox|Equinox}}, {{frame:garuda|Garuda}}, {{frame:loki|Loki}}, {{frame:mirage|Mirage}}, {{frame:nyx|Nyx}}, {{frame:octavia|Octavia}}, {{frame:qorvex|Qorvex}}, {{frame:voruna|Voruna}}' }],
        ], caption: { en: 'Every Warframe and its Progenitor element, from the wiki’s Progenitor table (Update 45). Prime and Umbra versions share the element of the base Warframe. Click a name to open it on the Archetypes tab.' } },
        { type: 'spoiler', quest: { en: 'Tau' }, blocks: [
          { type: 'p', text: { en: 'One Warframe is missing from the table above because it comes from the Tau quest: {{frame:brysko|Brysko}} also gives **Electricity**.' } },
        ] },
        { type: 'list', items: [
          { en: 'Heat, Cold, Electricity and Toxin bonuses combine with the elements on your mods, because the bonus is added after your mods. A Heat bonus plus a Cold mod gives Blast, for example. Impact, Magnetic and Radiation bonuses stay as they are.' },
          { en: 'You only need the Progenitor for the Mercy. Fight the Lich later with any Warframe you like.' },
          { en: 'Pick a Progenitor that clears crowds fast, since the Larvling only appears after a quick burst of kills. The wiki suggests {{frame:gauss|Gauss}} or {{frame:wukong|Wukong}} for Impact, {{frame:ember|Ember}} for Heat, {{frame:revenant|Revenant}} for Cold, {{frame:volt|Volt}} for Electricity, {{frame:saryn|Saryn}} for Toxin, {{frame:mag|Mag}} for Magnetic and {{frame:octavia|Octavia}} for Radiation.' },
        ] },
      ],
    },

    // wiki: https://wiki.warframe.com/w/Kuva_Lich (Thrall, Level, Rage Meter) , https://wiki.warframe.com/w/Kuva_Lich/Gameplay , https://wiki.warframe.com/w/Adversary_System (Murmurs) , https://wiki.warframe.com/w/Requiem_Eterna , https://wiki.warframe.com/w/Void_Relic#Requiem_Relics , https://wiki.warframe.com/w/Requiem_Ultimatum
    {
      id: 'thralls-murmurs',
      part: { en: 'Kuva Lich' },
      title: { en: 'Thralls, Murmurs and Requiem relics' },
      lede: { en: 'How you find out which three Requiem mods your Lich is weak to, and where those mods come from.' },
      hero: {
        img: 'https://wiki.warframe.com/images/ParazonMercy.jpg?8a8f1',
        alt: { en: 'A Thrall kneeling under a red Parazon icon, ready for a Mercy' },
        caption: { en: 'A downed Thrall kneels and waits for your Parazon.' },
      },
      blocks: [
        { type: 'p', text: { en: 'Your Lich shows up as a red cloud on the Star Chart. Its nodes offer a Lich version of each mission, with short endless rounds (3 Defense waves, 5 minutes of Survival). Some Grineer there become [[Thralls]]: they have a blue outline and a red marker, and take 25% less damage. They don’t die normally, so bring them down and Mercy them.' } },
        { type: 'list', items: [
          { en: 'Each Thrall Mercy gives everyone in the squad **1 Murmur**. Up to 10 Thralls spawn on their own in one mission.' },
          { en: 'Murmurs fill three rings on the Lich profile. Each full ring reveals one mod of the sequence, but not its position. The wiki puts the average at about 36, 60 and 84 Murmurs for the three reveals.' },
          { en: 'Killing Thralls on its own nodes also fills its rage meter (Indifferent up to Enraged). The angrier it is, the more likely it shows up.' },
          { en: 'Impatient? A Requiem Ultimatum (1 per week from Palladino for 10 Riven Slivers) summons it at once on one of its nodes.' },
        ] },
        { type: 'table', head: [{ en: 'Lich level' }, { en: 'Planet' }, { en: 'Enemy level' }], rows: [
          [{ en: '1' }, { en: 'Earth' }, { en: '55-75' }],
          [{ en: '2' }, { en: 'Mars' }, { en: '50-60' }],
          [{ en: '3' }, { en: 'Ceres' }, { en: '55-70' }],
          [{ en: '4' }, { en: 'Sedna' }, { en: '75-90' }],
          [{ en: '5' }, { en: 'Kuva Fortress' }, { en: '90-110' }],
        ], caption: { en: 'Each level up (a failed stab, or clearing every node on its planet) moves the Lich somewhere tougher.' } },
        { type: 'h3', text: { en: 'Requiem relics' } },
        { type: 'p', text: { en: 'Requiem mods come from the [[Requiem Eterna]] relic. Since Update 42 it holds the 8 Requiem mods at equal odds and can’t be refined. Get it from Kuva Flood missions (guaranteed), Kuva Siphons (50%), or the 5% drop on any Thrall or Hound. Open it in a **Requiem Fissure**, a Void Fissure that only appears on the Kuva Fortress.' } },
      ],
    },

    // wiki: https://wiki.warframe.com/w/Requiem_Mods , https://wiki.warframe.com/w/Parazon (Secret & Requiem Mercy) , https://wiki.warframe.com/w/Kuva_Lich/Gameplay (Combat, Tips) , https://wiki.warframe.com/w/Adversary_System (Enrage System)
    {
      id: 'requiem-mods',
      part: { en: 'Kuva Lich' },
      title: { en: 'Parazon and finishing' },
      lede: { en: 'What happens when you stab your Lich, and how to find the order in as few tries as possible.' },
      hero: {
        img: 'https://wiki.warframe.com/images/ParazonMods.jpg?fac0e',
        alt: { en: 'The eight Requiem mods: Lohk, Xata, Ris, Fass, Jahu, Vome, Netra and Khra' },
        caption: { en: 'The eight Requiem mods. Three of them, in one order, end your nemesis.' },
      },
      blocks: [
        { type: 'p', text: { en: 'Your Parazon gets three extra Requiem slots once you own your first Requiem mod. There are 8 Requiems (Fass, Jahu, Khra, Lohk, Netra, Ris, Vome, Xata) plus [[Oull]], a wildcard that counts as any of them. You can equip one copy of each, and they are read left to right.' } },
        { type: 'p', text: { en: 'A Lich has a shield bar and three health bars. Bring a bar down to 5% and it stumbles for 10 seconds: that is your chance to Mercy. If the mod in the next slot is right, the bar breaks and you go again. If it is wrong, the Lich shrugs you off, **levels up** and leaves. Even a wrong stab pays: 10 Murmurs for the squad and 150 to 300 Kuva, depending on its rank.' } },
        { type: 'steps', items: [
          { title: { en: 'Wait for the first reveal' }, text: { en: 'Don’t stab before you know one mod. Put it in slot 1 and fill the other slots with any Requiems. If slot 1 fails, move it to slot 2.' } },
          { title: { en: 'Add the second reveal' }, text: { en: 'Put it in the first slot you haven’t confirmed yet. If it fails there, move it one slot to the right.' } },
          { title: { en: 'Add the third reveal' }, text: { en: 'By now slot 1 is confirmed. In the worst case you only need to swap slots 2 and 3.' } },
          { title: { en: 'Finish' }, text: { en: 'Attempt four is guaranteed. An Oull in slot 1 early on speeds this up.' } },
        ] },
        { type: 'callout', kind: 'tip', text: { en: 'Check the profile before a fight: it lists the damage types your Lich resists (-50%) and is immune to (-100%). Kuva Lich armor can’t be stripped, but its shields can drop.' } },
        { type: 'callout', kind: 'note', title: { en: 'Charges' }, text: { en: 'Each Requiem mod has 3 charges. When the full sequence works, every equipped mod loses one, and there is a 25% chance your nemesis drops an Oull for you. A mod with no charges left is Defiled (see Leftovers in the last part).' } },
      ],
    },

    // wiki: https://wiki.warframe.com/w/Adversary_System (Railjack Confrontation Encounter, Vanquish, Convert) , https://wiki.warframe.com/w/Kuva_Lich/Gameplay (Final Confrontation) , https://wiki.warframe.com/w/Kuva_Lich/Rewards (Ally, Railjack Crew)
    {
      id: 'vanquish-or-convert',
      part: { en: 'Kuva Lich' },
      title: { en: 'Vanquish or convert' },
      lede: { en: 'The final fight and the choice that decides what you keep.' },
      hero: {
        img: 'https://wiki.warframe.com/images/Kuva_lich_trailer_sshot_edit.webp?6eca7',
        alt: { en: 'A Kuva Lich in red armor on a Grineer ship' },
        caption: { en: 'A Kuva Lich from The Old Blood trailer.' },
      },
      blocks: [
        { type: 'p', text: { en: 'When your third stab lands, the Lich loses its immortality and flees to a final hideout, and every equipped Requiem mod loses a charge. Track it down and beat it one last time. A final Mercy prompt then gives you [[20 seconds]] to choose. If you do nothing, it is Vanquished.' } },
        { type: 'spoiler', quest: { en: 'Rising Tide' }, blocks: [
          { type: 'p', text: { en: 'The last fight is a Railjack mission. A Lich flees to Saturn Proxima (Kuva Lich Confrontation, needs one Railjack Intrinsic at rank 5). Clear the fighters and crewships, board the enemy ship and win. With Command Intrinsic rank 8, a converted Lich can also join your Railjack crew as a defender.' } },
        ] },
        { type: 'cards', items: [
          { title: { en: 'Vanquish' }, tags: [{ en: 'Keep the weapon' }], text: { en: 'It dies for good. Its weapon, named after it (for example “Ulogg Stakk Kuva Quartakk”), waits in your Foundry ready to claim, with no Mastery Rank requirement.' } },
          { title: { en: 'Convert' }, tags: [{ en: 'Gain an ally' }], text: { en: 'It lives and joins your side. It may show up to help after you have been downed, at level 20 per rank (up to 80, or 135 on the Steel Path), and stays at least 2 minutes. You don’t get its weapon.' } },
        ] },
        { type: 'p', text: { en: 'Either way, you get back everything it taxed, plus its Ephemera if it had one. There is also a 25% chance it drops a Requiem Ultimatum for your next hunt.' } },
        { type: 'callout', kind: 'tip', title: { en: 'Trading a converted nemesis' }, text: { en: 'A converted Lich or Sister can be traded once, in a Clan Dojo’s Crimson Branch room. The new owner must have no active adversary, and has to defeat it with a new Requiem sequence to earn its weapon.' } },
      ],
    },

    // ===== Part: Sister of Parvos =====
    // wiki: https://wiki.warframe.com/w/Sisters_of_Parvos (Creation: "In a squad, only the last player who damaged the Candidate may perform the Mercy kill") , https://wiki.warframe.com/w/Candidate (Notes, Tips: co-op killing blow, Solo mode, active adversary when grouped) , https://wiki.warframe.com/w/Granum_Void , https://wiki.warframe.com/w/Call_of_the_Tempestarii (requirements)
    {
      id: 'sister-spawn',
      part: { en: 'Sister of Parvos' },
      title: { en: 'Finding a Candidate' },
      lede: { en: 'The Corpus nemesis needs one more quest and a harder start, and it is just as easy to lose to a squadmate.' },
      hero: {
        img: 'https://wiki.warframe.com/images/SistersOfParvosTeaser2.jpg',
        alt: { en: 'Three Sisters of Parvos in helmets standing next to a robotic Hound' },
        caption: { en: 'The Sisters of Parvos and a Hound. The Candidate you Mercy becomes one of them.' },
      },
      blocks: [
        { type: 'callout', kind: 'note', title: { en: 'Extra requirement' }, text: { en: 'Sisters need one more quest on top of The War Within and **Mastery Rank 5**: [[Call of the Tempestarii]]. That quest itself asks for The Deadlock Protocol, Rising Tide and Mastery Rank 4. The Deadlock Protocol is also what opens the Granum Void you need below.' } },
        { type: 'p', text: { en: 'Instead of a Larvling you hunt a **Candidate**, a Corpus enemy that only appears after a hard Granum Void run on a Corpus ship.' } },
        { type: 'steps', items: [
          { title: { en: 'Get a Zenith Granum Crown' }, text: { en: 'Kill the Treasurer who appears on Corpus ship missions of level 30 or higher, such as Acheron or Hydra on Pluto, or on any Steel Path or Sister mission.' } },
          { title: { en: 'Open the Nightmare Granum Void' }, text: { en: 'Spend the crown at a Golden Hand Tribute on any Corpus ship mission of level 10 or higher, then kill at least 25 Errant Specters inside the Void (25 more for each extra squad member).' } },
          { title: { en: 'Catch the Candidate' }, text: { en: 'Back on the ship a Candidate spawns. She can flee, so go for her first. Down her, stand close to read her Tenet weapon icon, then Mercy or walk away, just like a Larvling.' } },
        ] },
        { type: 'callout', kind: 'warn', title: { en: 'Run it solo' }, text: { en: 'In a squad, only the last player who damaged the Candidate can Mercy her. If a squadmate lands that hit, she becomes their Sister, not yours. If she is downed by a squadmate who already has an adversary or hasn’t done the quests, she dies on the spot with no Mercy at all. Play in **Solo mode**: you keep the Candidate, and the Void only asks for 25 kills.' } },
        { type: 'callout', kind: 'tip', title: { en: 'Reject list' }, text: { en: 'Ignoring a Candidate works like ignoring a Larvling: let her expire, finish the mission, and her weapon won’t be offered again until you accept an adversary or reject every weapon.' } },
      ],
    },

    // wiki: https://wiki.warframe.com/w/Sisters_of_Parvos (Progenitor Warframe: same transcluded table, immunity) , https://wiki.warframe.com/w/Adversary_System#Progenitor_Warframe (helmet on the Hound) , https://wiki.warframe.com/w/Sisters_of_Parvos (Abilities/Attacks) , https://wiki.warframe.com/w/Sisters_of_Parvos/Rewards (Ephemera 20%) , https://wiki.warframe.com/w/Tenet_Weapons , https://wiki.warframe.com/w/Adversary_System#Adversary_Weapons (Corrupted Holokey)
    {
      id: 'sister-progenitor',
      part: { en: 'Sister of Parvos' },
      title: { en: 'Progenitor and Tenet weapon' },
      lede: { en: 'The same Progenitor rule as a Lich, with a few twists for the Sister herself.' },
      hero: {
        img: 'https://wiki.warframe.com/images/CorpusSisterScreen.jpg',
        alt: { en: 'A Sister of Parvos profile listing a Tenet Detron with a 29% Radiation bonus and Octavia Prime as Progenitor' },
        caption: { en: 'Octavia Prime gives Radiation (Primes share the base Warframe’s element), so this Tenet Detron has a 29% Radiation bonus.' },
      },
      blocks: [
        { type: 'p', text: { en: 'It works exactly like the Kuva Lich: the Warframe you use for the Candidate Mercy becomes her [[Progenitor]]. The wiki uses the **very same table** for Sisters, so look up your Warframe in the {{tutorial:adversary-hunting#kuva-lich-progenitor|Progenitor table in the Kuva Lich part}}. The bonus works the same way too: that element, at a random 25% to 60% of the weapon’s base damage.' } },
        { type: 'list', items: [
          { en: 'She is usually **immune** to her Progenitor’s element, so leave that element out of your loadout when you fight her.' },
          { en: 'The element also picks her first three abilities and her Ephemera (20% chance). Her fourth ability is a random movement skill (Lurch, Stampede, Teleport or Vault), and from level 4 she can create Spectralyst copies of your Warframe.' },
          { en: 'The Progenitor’s helmet goes on her Hound instead of her shoulder.' },
        ] },
        { type: 'h3', text: { en: 'Tenet weapons' } },
        { type: 'p', text: { en: '11 Tenet weapons come from Sisters and carry the Progenitor bonus. The other 5 (the melee weapons and the Ferrox speargun) are sold by Ergo Glast in any Relay for 40 Corrupted Holokeys each. Those have a **random** bonus element that changes every 4 days, and you need their Mastery Rank to buy them. Every player in the squad gets Corrupted Holokeys when a Sister is defeated.' } },
      ],
    },

    // wiki: https://wiki.warframe.com/w/Sisters_of_Parvos (Star Chart Influence and Reward Tax, Rage Meter, Level, Mechanized Hound, Notes) , https://wiki.warframe.com/w/Sisters_of_Parvos/Gameplay (Requiem Murmurs) , https://wiki.warframe.com/w/Hound
    {
      id: 'sister-hounds',
      part: { en: 'Sister of Parvos' },
      title: { en: 'Hounds and Murmurs' },
      lede: { en: 'Her robotic Hounds take the place of Thralls. Mercy them to learn her weakness.' },
      hero: {
        img: 'https://wiki.warframe.com/images/thumb/SistersOfParvosTeaser1.jpg/1280px-SistersOfParvosTeaser1.jpg?0e983',
        alt: { en: 'A Sister of Parvos aiming a Tenet weapon next to her mechanical Hound' },
        caption: { en: 'A Sister never hunts alone: her Hounds guard her territory.' },
      },
      blocks: [
        { type: 'p', text: { en: 'Your Sister starts on Venus and claims nodes there, like a Lich. Instead of Thralls, her nodes have [[Hounds]]: robotic dogs that come looking for you. One appears at the start of every mission on her nodes and more join as you kill enemies, up to **3 per mission**. They take 25% less damage, and Toxin doesn’t bypass their shields.' } },
        { type: 'list', items: [
          { en: 'Mercy a Hound to give everyone in the squad **1 Murmur**. Murmurs fill the same three rings as for a Lich and reveal her Requiem mods, but not their order.' },
          { en: 'Killing Hounds on her own nodes fills her rage meter (Indifferent up to Enraged). A Requiem Ultimatum summons her right away.' },
          { en: 'Every Hound has a 5% chance to drop a Requiem Eterna relic.' },
          { en: 'Her tax only takes Credits, but a much bigger cut than a Lich. Clearing every node on her planet levels her up and moves her on.' },
        ] },
        { type: 'table', head: [{ en: 'Sister level' }, { en: 'Planet' }, { en: 'Enemy level' }], rows: [
          [{ en: '1' }, { en: 'Venus' }, { en: '55-75' }],
          [{ en: '2' }, { en: 'Phobos' }, { en: '50-60' }],
          [{ en: '3' }, { en: 'Jupiter' }, { en: '55-70' }],
          [{ en: '4' }, { en: 'Neptune' }, { en: '75-90' }],
          [{ en: '5' }, { en: 'Pluto' }, { en: '90-110' }],
        ], caption: { en: 'Same levels as a Lich, on Corpus planets.' } },
      ],
    },

    // wiki: https://wiki.warframe.com/w/Sisters_of_Parvos/Gameplay (Combat, Final Confrontation, Tips) , https://wiki.warframe.com/w/Sisters_of_Parvos (Notes: Neptune Proxima, tax on Neptune) , https://wiki.warframe.com/w/Adversary_System (Vanquish, Convert)
    {
      id: 'sister-finishing',
      part: { en: 'Sister of Parvos' },
      title: { en: 'Finishing a Sister' },
      lede: { en: 'Same Requiem mods and the same stabs as a Lich, with a few differences in the fight.' },
      blocks: [
        { type: 'p', text: { en: 'Finding her sequence works exactly like a Lich: the same 8 Requiem mods and Oull, three slots, and a stab each time a health bar drops to 5% (see {{tutorial:adversary-hunting#requiem-mods|Parazon and finishing}}). A wrong stab also gives the squad 10 Murmurs, levels her up and sends her to the next planet. What changes is the fight itself.' } },
        { type: 'list', items: [
          { en: '**Kill her Hound first.** She arrives with an extra Hound and can call one more per health bar you break. If that Hound is still alive when her health bar drops, it self-destructs and gives no Murmurs.' },
          { en: 'Her shields and her armor can both be stripped (a Lich’s armor can’t), but Toxin doesn’t bypass her shields, and Corpus shields come back fast.' },
          { en: 'If she stumbles three times without you trying a Mercy, she leaves on her own without levelling up.' },
        ] },
        { type: 'spoiler', quest: { en: 'Rising Tide' }, blocks: [
          { type: 'p', text: { en: 'Her last fight is a Railjack mission too: she flees to Neptune Proxima (Sister Confrontation, needs one Railjack Intrinsic at rank 3), where two Warframe Specters and her Hound guard her. Until you beat her there, she keeps taxing Credits on normal Neptune missions.' } },
        ] },
        { type: 'cards', items: [
          { title: { en: 'Vanquish' }, tags: [{ en: 'Weapon and Hound' }], text: { en: 'She dies for good. Her Tenet weapon and her Hound, both named after her, wait in your Foundry ready to claim. Everyone in the squad also gets a random Hound part blueprint.' } },
          { title: { en: 'Convert' }, tags: [{ en: 'Gain an ally' }], text: { en: 'She joins your side like a converted Lich and can be traded once. You don’t get her weapon or her Hound.' } },
        ] },
        { type: 'p', text: { en: 'Either way you get back every Credit she taxed, plus her Ephemera if she had one, and there is a 25% chance she drops a Requiem Ultimatum.' } },
      ],
    },

    // ===== Part: Technocyte Coda (every block behind The Hex) =====
    // wiki: https://wiki.warframe.com/w/Technocyte_Coda (Creation) , https://wiki.warframe.com/w/Höllvania ("Upon initiating the Hacking, regardless of completion or failure, a Technocyte Coda ... will be created") , https://wiki.warframe.com/w/Adversary_System (U38.5 notes: Mixtape, active adversary hides Mixtapes) , https://wiki.warframe.com/w/Hacking
    {
      id: 'coda-spawn',
      part: { en: 'Technocyte Coda' },
      title: { en: 'Raising a Coda' },
      lede: { en: 'How the third adversary is born, and why you should do that alone too.' },
      blocks: [
        { type: 'spoiler', quest: { en: 'The Hex' }, blocks: [
          { type: 'p', text: { en: 'After The Hex you can raise a [[Technocyte Coda]]: a Techrot copy of the 1999 boy band On-lyne, a frontman plus his backing band. With no other adversary active, Techrot enemies in Höllvania **Exterminate**, **Hell-Scrub** and **Legacyte Harvest** missions (or their bounties) can drop a **Mixtape** with its own waypoint.' } },
          { type: 'steps', items: [
            { title: { en: 'Grab the Mixtape' }, text: { en: 'Pick it up. The nearest hacking terminal gets a marker.' } },
            { title: { en: 'Upload it' }, text: { en: 'Start the hack at that terminal (a snake-style minigame). Win or lose, your Coda is born. A win can also give a Potency mod, while a loss calls in Techrot enemies.' } },
            { title: { en: 'Meet your band' }, text: { en: 'Back at base, your Coda introduces itself. Its profile opens from the pause menu, the main menu banner or the Malware Warning on the Pom-2.' } },
          ] },
          { type: 'callout', kind: 'warn', title: { en: 'Run it solo' }, text: { en: 'The Coda goes to the player who uploads the Mixtape and starts the hack. The wiki doesn’t say whether a squadmate can pick up the Mixtape you were going for, and squadmates who already have an adversary don’t even see Mixtapes. Play these missions in **Solo mode** and there is no doubt about whose Coda it is.' } },
          { type: 'figure', img: 'https://wiki.warframe.com/images/TechnocyteCodaLineup.png', alt: { en: 'The five On-lyne members in front of their monstrous Techrot copies' }, caption: { en: 'On-lyne and the Techrot copies a Coda is built from.' } },
        ] },
      ],
    },

    // wiki: https://wiki.warframe.com/w/Technocyte_Coda (Creation: "exempt from the Progenitor Warframe system") , https://wiki.warframe.com/w/Adversary_System#Progenitor_Warframe , https://wiki.warframe.com/w/Coda_Weapons (Elemental Bonus, shop rotation) , https://wiki.warframe.com/w/Live_Heartcell , https://wiki.warframe.com/w/Elemental_Vice
    {
      id: 'coda-progenitor',
      part: { en: 'Technocyte Coda' },
      title: { en: 'No Progenitor: Coda weapons' },
      lede: { en: 'Why your Warframe doesn’t matter here, and where these weapons come from instead.' },
      blocks: [
        { type: 'spoiler', quest: { en: 'The Hex' }, blocks: [
          { type: 'p', text: { en: 'The {{tutorial:adversary-hunting#kuva-lich-progenitor|Progenitor table from the Kuva Lich part}} does **not** apply here. The wiki is clear: Codas are exempt from the Progenitor system, so the Warframe you use to start the hack changes nothing about your Coda.' } },
          { type: 'p', text: { en: 'A Coda doesn’t carry a weapon for you to win either. Vanquishing it gives **10 to 15 Live Heartcells**, which you spend at Eleanor in the Höllvania Central Mall. She sells the 14 Coda weapons for **10 Heartcells** each (Mastery Rank 17 needed), in two batches that rotate every 4 days at 00:00 UTC.' } },
          { type: 'list', items: [
            { en: 'Each offer comes with a **random** bonus element (one of the same seven: Impact, Heat, Cold, Electricity, Toxin, Magnetic or Radiation) and a random percentage between 25% and 60%. You choose the offer, not the element.' },
            { en: 'You can buy only one of each weapon per rotation. Wait for an element you like, or buy another copy later for Valence Fusion.' },
            { en: 'At rank 40, an Elemental Vice lets you switch the element whenever you like (see the last part).' },
          ] },
          { type: 'figure', img: 'https://wiki.warframe.com/images/TechnocyteCodeMenuScreen.png', alt: { en: 'A new Technocyte Coda profile at 0% Malware Disinfection showing its rewards and Antivirus attempts' }, caption: { en: 'A Coda profile lists resistances, rewards and Antivirus attempts, but no Progenitor.' } },
        ] },
      ],
    },

    // wiki: https://wiki.warframe.com/w/Technocyte_Coda (Disinfection Meter, Spawn Probability, Duets, Antivirus & Potency Mods, Tips & Notes, Bugs) , https://wiki.warframe.com/w/Antivirus_Mods , https://wiki.warframe.com/w/Potency_Mods , https://wiki.warframe.com/w/Adversary_System (no Disinfection from squadmates' Duets)
    {
      id: 'coda-duets',
      part: { en: 'Technocyte Coda' },
      title: { en: 'Duets and Antivirus mods' },
      lede: { en: 'The Coda version of Thralls, Murmurs and Requiems: one right mod, and no order to guess.' },
      blocks: [
        { type: 'spoiler', quest: { en: 'The Hex' }, blocks: [
          { type: 'p', text: { en: 'Instead of Requiem mods you use **Antivirus mods**, rewards from the Höllvania Central Mall bounties. Your Coda is weak to just 1 of the 8, and order doesn’t matter, so with 3 slots on your Parazon you need at most three tries.' } },
          { type: 'list', items: [
            { en: 'Your Coda controls some Höllvania nodes. On each mission there it has a 25% chance to show up as a **Duet** (two band members). The chance grows by 25% each time it doesn’t show, so it is guaranteed by the fourth mission.' },
            { en: 'Down both and Mercy one to test your Antivirus mods. The right one adds 5% to the **Disinfection** meter. A squadmate’s Duet Mercy doesn’t count for yours.' },
            { en: '**Potency mods** (dropped by Techrot) in the other two slots add 10% or 15% each, up to 35% per Mercy. They only work next to the right Antivirus.' },
            { en: 'Finishing a mission on its nodes adds 5%, but only up to 95%. The last part always needs a Duet Mercy.' },
            { en: 'No tax, no rage meter and no levels. Instead, a purely cosmetic Technocyte Cyst grows on your Warframes’ necks until you win.' },
          ] },
          { type: 'callout', kind: 'tip', text: { en: 'A Duet Mercy with the right Antivirus gives its Disinfection at once, so you can abort the mission afterwards if you don’t need the rewards. If a Duet never shows up (a known bug, for example after a host migration), some players report that playing solo helps.' } },
          { type: 'figure', img: 'https://wiki.warframe.com/images/Example_Technocyte_Coda_Profile.jpg?f7234', alt: { en: 'A Technocyte Coda profile at 80% Malware Disinfection with its Antivirus mod found' }, caption: { en: 'The Coda profile tracks Disinfection and the Antivirus you have confirmed.' } },
        ] },
      ],
    },

    // wiki: https://wiki.warframe.com/w/Technocyte_Coda (Disinfection Meter, Antivirus charges) , https://wiki.warframe.com/w/Adversary_System (U38.5 notes: Technocyte Coda Concert, Vanquish or Convert, rewards) , https://wiki.warframe.com/w/Live_Heartcell
    {
      id: 'coda-finishing',
      part: { en: 'Technocyte Coda' },
      title: { en: 'Finishing a Coda' },
      lede: { en: 'The final show, and what each choice gives you.' },
      blocks: [
        { type: 'spoiler', quest: { en: 'The Hex' }, blocks: [
          { type: 'p', text: { en: 'At 100% Disinfection your Antivirus mod loses a charge and the Coda flees to **Earth Proxima** for a concert boss fight that you reach with your Railjack. Beat the backing band, then the frontman, and use Purge Technocyte Coda. In a squad you fight everyone’s Codas one after another: an Encore prompt brings out the next one.' } },
          { type: 'cards', items: [
            { title: { en: 'Vanquish' }, tags: [{ en: 'Live Heartcells' }], text: { en: '10 to 15 Live Heartcells, enough for at least one Coda weapon, plus the rewards listed on its profile.' } },
            { title: { en: 'Convert' }, tags: [{ en: 'Gain an ally' }], text: { en: 'The frontman becomes an ally like a converted Lich: he can join your crew, help after you are revived, and be traded once.' } },
          ] },
          { type: 'p', text: { en: 'In a squad concert, each Coda defeated after the first also gives 1 extra Heartcell, whichever you pick (up to 3 in a full squad).' } },
        ] },
      ],
    },

    // ===== Part: After the hunt =====
    // wiki: https://wiki.warframe.com/w/Kuva_Weapons , https://wiki.warframe.com/w/Tenet_Weapons , https://wiki.warframe.com/w/Adversary_System#Adversary_Weapons , https://wiki.warframe.com/w/Kuva_Lich/Rewards , https://wiki.warframe.com/w/Sisters_of_Parvos/Rewards , https://wiki.warframe.com/w/Hound_(Companion) , https://wiki.warframe.com/w/Requiem_Mods , https://wiki.warframe.com/w/Valence_Fusion , https://wiki.warframe.com/w/Elemental_Vice
    {
      id: 'rewards',
      part: { en: 'After the hunt' },
      title: { en: 'Rewards and what to do with them' },
      lede: { en: 'What you walk away with, and how to get the most out of it.' },
      hero: {
        img: 'https://wiki.warframe.com/images/thumb/Eph_Lich.png/1024px-Eph_Lich.png?9f6a0',
        alt: { en: 'Two Kuva Liches, the one on the left surrounded by a green Vengeful Toxin Ephemera' },
        caption: { en: 'The Lich on the left wears a Vengeful Toxin Ephemera. If yours has one, you get it either way.' },
      },
      blocks: [
        { type: 'p', text: { en: 'Adversary weapons are where the long hunt pays off. They rank up to [[40]] instead of 30: reach rank 30, then each of 5 Forma adds 2 more ranks. Every extra rank gives 100 Mastery, so a maxed one is worth 4,000 Mastery points, and its mod capacity reaches 80 with an Orokin Catalyst.' } },
        { type: 'cards', items: [
          { img: 'https://wiki.warframe.com/images/KuvaBramma.png?e3603', title: { en: 'Kuva weapons' }, tags: [{ en: '21 weapons' }], text: { en: 'Grineer weapons with better stats, from a Vanquished Lich. A few, like the Kuva Bramma bow, exist only as Kuva weapons.' } },
          { img: 'https://wiki.warframe.com/images/TenetEnvoy.png?9f00a', title: { en: 'Tenet weapons' }, tags: [{ en: '16 weapons' }], text: { en: '11 come from Sisters. The other 5 (melee and the Ferrox) are sold by Ergo Glast in any Relay for 40 Corrupted Holokeys.' } },
          { img: 'https://wiki.warframe.com/images/Hounds.PNG?6e2e9', title: { en: 'Hound companions' }, tags: [{ en: 'Sisters only' }], text: { en: 'A Vanquished Sister gives you her Hound, fully built. Everyone in the squad also gets a random Hound part blueprint.' } },
          { img: 'https://wiki.warframe.com/images/VengefulChargeEphemera.png?906e2', title: { en: 'Ephemeras' }, tags: [{ en: '20% chance' }], text: { en: 'A cosmetic aura that matches the Progenitor element. Each Lich or Sister has a 20% chance to carry one, and you keep it whether you Vanquish or Convert.' } },
        ] },
        { type: 'h3', text: { en: 'Valence Fusion' } },
        { type: 'p', text: { en: 'Got a second copy of the same weapon? Valence Fusion (Actions, in the weapon’s upgrade screen) merges them: the higher bonus is multiplied by 1.1, up to 60%, and a result of 58% or more rounds up to 60%. Start from the copy you want to keep, because the one you sacrifice takes its Forma and Catalyst with it.' } },
        { type: 'spoiler', quest: { en: 'The Hex' }, blocks: [
          { type: 'callout', kind: 'note', title: { en: 'Elemental Vice' }, text: { en: 'Once a Kuva, Tenet or Coda weapon reaches rank 40, an Elemental Vice lets you switch its bonus element whenever you like (the percentage stays the same). Buy it from Eleanor at rank 5 of The Hex or in the Market for 20 Platinum.' } },
        ] },
        { type: 'h3', text: { en: 'Leftovers' } },
        { type: 'list', items: [
          { en: 'Requiem mods with charges left: keep them for your next hunt, or trade them to other players.' },
          { en: 'Defiled Requiems (no charges left): transmute 4 into a fresh random one, sell them for 25,000 Credits or dissolve them for 500 Endo each.' },
          { en: 'Oull and a spare Requiem Ultimatum make your next hunt much shorter, so hold on to them.' },
        ] },
      ],
    },

    // wiki: https://wiki.warframe.com/w/Riven_Mods (variants share Rivens) , https://wiki.warframe.com/w/Adversary_System
    {
      id: 'what-next',
      part: { en: 'After the hunt' },
      title: { en: 'What next' },
      lede: { en: 'Where to look up the details and how to push your new weapon further.' },
      blocks: [
        { type: 'p', text: { en: 'You now know the whole loop: spawn a nemesis on your own, hunt its minions, work out its weakness, then Vanquish or Convert. Your first hunt will take a while, since you are learning the system and collecting Requiem mods at the same time. Each one after that gets faster, thanks to spare Requiems, an Oull or two and the odd Requiem Ultimatum.' } },
        { type: 'p', text: { en: 'For a compact overview and the full adversary weapon list with icons, open the {{glossary:liches-sisters|Liches & Sisters glossary}}. Kuva and Tenet weapons also take the same Riven mods as their base weapon (a Sobek Riven fits the Kuva Sobek), so check any Riven you find in the {{tab:rivens|Rivens tab}}.' } },
        { type: 'chips', items: [
          { text: { en: 'Kuva' }, glossary: 'kuva' },
          { text: { en: 'Relics' }, glossary: 'relics' },
          { text: { en: 'Forma' }, glossary: 'forma' },
          { text: { en: 'Rivens' }, glossary: 'rivens' },
          { text: { en: 'Status effects' }, glossary: 'status-effects' },
          { text: { en: 'Steel Path' }, glossary: 'steel-path' },
        ] },
        { type: 'cta', text: { en: 'Open the Liches & Sisters glossary' }, glossary: 'liches-sisters' },
        { type: 'cta', text: { en: 'Evaluate a Riven in the Rivens tab' }, tab: 'rivens' },
      ],
    },
  ],
});
