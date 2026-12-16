const STATUS_EFFECTS = {
  // ---- Physical (preto e branco) ----
  impact: {
    type: 'physical',
    name: { en: 'Impact', 'pt-BR': 'Colisivo' },
    color: '#78b3b4',
    description: {
      en: 'Physical damage from blunt force. Effective at [[staggering enemies]] and softening them up for [[finishers]].',
      'pt-BR': 'Dano físico de força bruta. Eficaz em [[desestabilizar inimigos]] e prepará-los para [[execuções]].',
    },
    proc: {
      en: '[[Knockback]]: the target flinches/staggers for 1 second. Each stack also raises the [[Parazon Mercy threshold]] by [[+8%]] (up to 5 stacks, [[+40%]]).',
      'pt-BR': '[[Empurrão]]: o alvo cambaleia por 1 segundo. Cada acúmulo também aumenta o [[limiar de Misericórdia do Parazon]] em [[+8%]] (até 5 acúmulos, [[+40%]]).',
    },
    // wiki: https://wiki.warframe.com/w/Sump_Dazannah (U45: Sump Dazannah take x1.5 Impact)
    vulnerable: ['grineer', 'anarchs', 'scaldra', 'sump_dazannah'],
    resistant: [],
  },
  puncture: {
    type: 'physical',
    name: { en: 'Puncture', 'pt-BR': 'Penetração' },
    color: '#c6b098',
    description: {
      en: 'Physical damage from piercing strikes. [[Weakens enemy output]] and tags them as [[fragile]].',
      'pt-BR': 'Dano físico de golpes perfurantes. [[Enfraquece o dano dos inimigos]] e os marca como [[frágeis]].',
    },
    proc: {
      en: '[[Weakened]]: reduces the target\'s damage output by [[40%]] for 10s and grants the attacker [[+5% critical chance]] against them. Stacks up to 5 times (max [[−80% damage]] / [[+25% crit chance]]). Since Update 45, some Puncture mods (such as [[Piercing Caliber]]) add [[+1 max stack]].',
      'pt-BR': '[[Enfraquecido]]: reduz o dano causado pelo alvo em [[40%]] por 10s e concede [[+5% de chance de crítico]] ao atacante. Acumula até 5 vezes (máx [[−80% dano]] / [[+25% chance de crítico]]). Desde a Atualização 45, alguns mods de Penetração (como o [[Piercing Caliber]]) dão [[+1 acúmulo máximo]].',
    },
    // wiki: https://wiki.warframe.com/w/Piercing_Caliber (U45: +1 max Puncture stacks)
    vulnerable: ['corpus', 'orokin'],
    resistant: [],
  },
  slash: {
    type: 'physical',
    name: { en: 'Slash', 'pt-BR': 'Corte' },
    color: '#e69ca0',
    description: {
      en: 'Physical damage from cutting strikes. Famous for its [[bleed]] that [[bypasses Armor entirely]].',
      'pt-BR': 'Dano físico de golpes cortantes. Famoso pelo [[sangramento]] que [[ignora Armadura por completo]].',
    },
    proc: {
      en: '[[Bleed]]: deals [[35% of base damage per second]] as [[True damage]] over 6s, [[bypassing Armor]]. Multiple procs stack independently.',
      'pt-BR': '[[Sangramento]]: causa [[35% do dano-base por segundo]] como [[dano Verdadeiro]] durante 6s, [[ignorando Armadura]]. Vários procs se acumulam de forma independente.',
    },
    vulnerable: ['infested', 'narmer'],
    resistant: [],
  },

  // ---- Elemental base ----
  heat: {
    type: 'elemental',
    name: { en: 'Heat', 'pt-BR': 'Ígneo' },
    color: '#e3702f',
    description: {
      en: 'Elemental damage from fire and intense heat. Causes [[ongoing burns]] and gradually [[strips armor]].',
      'pt-BR': 'Dano elemental de fogo e calor intenso. Causa [[queimaduras contínuas]] e [[remove armadura]] aos poucos.',
    },
    proc: {
      en: '[[Ignite]]: deals [[50% base damage per second]] as Heat over 6s and [[panics the target]] for 4s. Stacking procs gradually [[strip up to 50% of the target\'s Armor]].',
      'pt-BR': '[[Incendiar]]: causa [[50% do dano-base por segundo]] como Calor durante 6s e deixa o alvo em [[pânico]] por 4s. Acúmulos sucessivos [[removem até 50% da Armadura]] do alvo.',
    },
    vulnerable: ['infested'],
    resistant: [],
  },
  cold: {
    type: 'elemental',
    name: { en: 'Cold', 'pt-BR': 'Glacial' },
    color: '#2f92e3',
    description: {
      en: 'Elemental damage from extreme cold. [[Slows targets]] and rewards the attacker with [[bonus critical damage]].',
      'pt-BR': 'Dano elemental de frio extremo. [[Lenta os alvos]] e recompensa o atacante com [[bônus de dano crítico]].',
    },
    proc: {
      en: '[[Freeze]]: slows movement, fire rate and attack speed by [[50%]] for 6s (up to [[90%]] at 9 stacks) and grants the attacker [[+0.1 critical DAMAGE multiplier]] (up to [[+0.5]]). The 10th stack [[freezes the target solid]] for 3s with [[+1.0 critical DAMAGE multiplier]].',
      'pt-BR': '[[Congelar]]: lenta movimento, cadência e velocidade de ataque em [[50%]] por 6s (até [[90%]] em 9 acúmulos) e concede ao atacante [[+0,1 de multiplicador de DANO crítico]] (até [[+0,5]]). O 10º acúmulo [[congela o alvo por completo]] por 3s com [[+1,0 de multiplicador de DANO crítico]].',
    },
    // wiki: https://wiki.warframe.com/w/Fornax_Drowners (U45: Drowners take x1.5 Cold)
    vulnerable: ['sentient', 'fornax_drowners'],
    resistant: ['techrot'],
  },
  electricity: {
    type: 'elemental',
    name: { en: 'Electricity', 'pt-BR': 'Elétrico' },
    color: '#b62fe3',
    description: {
      en: 'Elemental damage from arcing current. [[Chains between nearby enemies]] and [[stuns the original target]].',
      'pt-BR': 'Dano elemental de corrente elétrica. [[Salta entre inimigos próximos]] e [[atordoa o alvo original]].',
    },
    proc: {
      en: '[[Tesla Chain]]: deals [[50% base damage per second]] as Electricity over 6s to enemies within [[3m]] of the target, and [[stuns the main target]] for 3s.',
      'pt-BR': '[[Cadeia Tesla]]: causa [[50% do dano-base por segundo]] como Eletricidade durante 6s em inimigos a até [[3m]] do alvo, e [[atordoa o alvo principal]] por 3s.',
    },
    // wiki: https://wiki.warframe.com/w/Fornax_Drowners (U45: Drowners take x1.5 Electricity)
    vulnerable: ['murmur', 'anarchs', 'fornax_drowners'],
    resistant: [],
  },
  toxin: {
    type: 'elemental',
    name: { en: 'Toxin', 'pt-BR': 'Tóxico' },
    color: '#2fe33a',
    description: {
      en: 'Elemental damage from corrosive venom. [[Eats through Shields]] and continues [[poisoning the target]].',
      'pt-BR': 'Dano elemental de veneno corrosivo. [[Atravessa Escudos]] e continua [[envenenando o alvo]].',
    },
    proc: {
      en: '[[Poison]]: deals [[50% base damage per second]] as Toxin over 6s, [[bypassing Shields entirely]]. Multiple procs stack independently.',
      'pt-BR': '[[Veneno]]: causa [[50% do dano-base por segundo]] como Toxina durante 6s, [[ignorando Escudos por completo]]. Vários procs se acumulam de forma independente.',
    },
    // wiki: https://wiki.warframe.com/w/Fornax_Drowners (U45: Drowners resist Toxin, x0.5)
    vulnerable: ['narmer'],
    resistant: ['fornax_drowners'],
  },

  // ---- Elemental combinations ----
  blast: {
    type: 'combination',
    name: { en: 'Blast', 'pt-BR': 'Explosivo' },
    color: '#9c4144',
    components: ['heat', 'cold'],
    description: {
      en: 'Heat + Cold. [[Stores energy]] that [[detonates]] when the stack peaks or the enemy dies, hitting everyone nearby.',
      'pt-BR': 'Calor + Frio. [[Armazena energia]] que [[detona]] quando os acúmulos atingem o pico ou o inimigo morre, atingindo todos por perto.',
    },
    proc: {
      en: '[[Detonate]]: deals [[30% base damage]] after 1.5s. Stacks up to 10 times; on death or when the stack cap is reached, detonates and hits enemies within [[5m]] for [[300% base damage per stack]] ([[AoE only]]: the original target is not hit by the blast).',
      'pt-BR': '[[Detonar]]: causa [[30% do dano-base]] após 1,5s. Acumula até 10 vezes; ao morrer ou atingir o teto de acúmulos, detona e atinge inimigos a até [[5m]] por [[300% do dano-base por acúmulo]] ([[apenas em área]]: o alvo original não é atingido pela explosão).',
    },
    vulnerable: [],
    resistant: [],
  },
  radiation: {
    type: 'combination',
    name: { en: 'Radiation', 'pt-BR': 'Radioativo' },
    color: '#f4e925',
    components: ['heat', 'electricity'],
    description: {
      en: 'Heat + Electricity. Turns the target into a [[confused minion]] that [[mauls its own faction]].',
      'pt-BR': 'Calor + Eletricidade. Transforma o alvo em um [[lacaio confuso]] que [[ataca a própria facção]].',
    },
    proc: {
      en: '[[Confusion]]: the target attacks the nearest enemy and deals [[+100% damage to allies]] for 12s. Stacks up to 10 (max [[+550% bonus damage to allies]]).',
      'pt-BR': '[[Confusão]]: o alvo ataca o inimigo mais próximo e causa [[+100% de dano em aliados]] por 12s. Acumula até 10 (máx [[+550% de dano bônus em aliados]]).',
    },
    // wiki: https://wiki.warframe.com/w/Sump_Dazannah (U45: Sump Dazannah resist Radiation, x0.5)
    vulnerable: ['sentient', 'murmur'],
    resistant: ['orokin', 'anarchs', 'sump_dazannah'],
  },
  gas: {
    type: 'combination',
    name: { en: 'Gas', 'pt-BR': 'Gasoso' },
    color: '#2fe3aa',
    components: ['heat', 'toxin'],
    description: {
      en: 'Heat + Toxin. Creates an [[expanding toxic cloud]] around the target.',
      'pt-BR': 'Calor + Toxina. Cria uma [[nuvem tóxica que se expande]] ao redor do alvo.',
    },
    proc: {
      en: '[[Gas Cloud]]: deals [[50% base damage per second]] as Gas over 6s within a [[3m radius]] around the target. Stacks up to 10, growing the radius by 0.3m per stack (max [[6m]]).',
      'pt-BR': '[[Nuvem de Gás]]: causa [[50% do dano-base por segundo]] como Gás durante 6s em um [[raio de 3m]] ao redor do alvo. Acumula até 10, aumentando o raio em 0,3m por acúmulo (máx [[6m]]).',
    },
    vulnerable: ['techrot'],
    resistant: ['scaldra'],
  },
  magnetic: {
    type: 'combination',
    name: { en: 'Magnetic', 'pt-BR': 'Magnético' },
    color: '#acacac',
    components: ['cold', 'electricity'],
    description: {
      en: 'Cold + Electricity. The [[Shield-killer]]: [[cripples shield regen]] and [[amplifies all damage taken to Shields and Overguard]].',
      'pt-BR': 'Frio + Eletricidade. O [[matador de Escudos]]: [[prejudica a regeneração]] e [[amplifica todo dano em Escudos e Overguard]].',
    },
    proc: {
      en: '[[Disrupt]]: amplifies damage to Shields and Overguard by [[+100%]] (up to [[+325%]] at 10 stacks) and [[nullifies shield regeneration]] for 6s. When shields or overguard are removed, it triggers an Electricity proc dealing [[3% of max shields per stack]] (capped at [[30%]]).',
      'pt-BR': '[[Interromper]]: amplifica o dano em Escudos e Overguard em [[+100%]] (até [[+325%]] em 10 acúmulos) e [[anula a regeneração de escudos]] por 6s. Quando escudos ou overguard são removidos, dispara um proc Elétrico causando [[3% do escudo máximo por acúmulo]] (limitado a [[30%]]).',
    },
    vulnerable: ['corpus', 'techrot'],
    resistant: ['narmer'],
  },
  viral: {
    type: 'combination',
    name: { en: 'Viral', 'pt-BR': 'Viral' },
    color: '#f47ced',
    components: ['cold', 'toxin'],
    description: {
      en: 'Cold + Toxin. The [[Health-killer]]: massively [[amplifies all damage taken to Health]].',
      'pt-BR': 'Frio + Toxina. O [[matador de Vida]]: amplifica drasticamente [[todo dano causado em Vida]].',
    },
    proc: {
      en: '[[Virus]]: amplifies damage dealt to Health by [[+100%]] for 6s. Stacks up to 10 (max [[+325% bonus damage to Health]]).',
      'pt-BR': '[[Vírus]]: amplifica o dano causado em Vida em [[+100%]] por 6s. Acumula até 10 (máx [[+325% de dano bônus em Vida]]).',
    },
    vulnerable: ['orokin'],
    resistant: ['murmur'],
  },
  corrosive: {
    type: 'combination',
    name: { en: 'Corrosive', 'pt-BR': 'Corrosivo' },
    color: '#b7c91f',
    components: ['electricity', 'toxin'],
    description: {
      en: 'Electricity + Toxin. The [[Armor-killer]]: [[strips a meaningful chunk of enemy Armor]] on every stack.',
      'pt-BR': 'Eletricidade + Toxina. O [[matador de Armadura]]: [[remove uma parcela considerável de Armadura inimiga]] a cada acúmulo.',
    },
    proc: {
      en: '[[Corrosion]]: reduces the target\'s Armor by [[26%]] for 8s. Stacks up to 10 (+6% per stack, max [[−80% Armor]]).',
      'pt-BR': '[[Corrosão]]: reduz a Armadura do alvo em [[26%]] por 8s. Acumula até 10 (+6% por acúmulo, máx [[−80% de Armadura]]).',
    },
    vulnerable: ['grineer', 'scaldra'],
    resistant: ['sentient'],
  },

  // ---- Tau combinations (secondary physical, Update 45) ----
  // Tau combines only with Impact, Puncture or Slash, never with elements. Per the
  // wiki the weapon needs that IPS type in its base damage, plus an IPS mod and a
  // Tau mod (the patch notes say the base type doesn't matter; wiki wins).
  // Durations and Bind's max stacks are not on the wiki yet, so they're left out.
  // wiki: https://wiki.warframe.com/w/Bind_Damage (U45)
  bind: {
    type: 'combination',
    name: { en: 'Bind', 'pt-BR': 'Vinculante' },
    color: '#a99be6',
    components: ['impact', 'tau'],
    description: {
      en: 'Impact + Tau. A secondary physical type that [[drags enemies together]] when an afflicted target dies, great for grouping a crowd. The weapon needs [[Impact in its base damage]], plus an Impact mod and a Tau mod (such as the [[Sensate]] mods).',
      'pt-BR': 'Colisivo + Tau. Um tipo físico secundário que [[puxa os inimigos para um ponto]] quando um alvo afetado morre, ótimo para agrupar a multidão. A arma precisa ter [[Colisivo no dano-base]], mais um mod de Colisivo e um mod de Tau (como os mods [[Sensate]]).',
    },
    proc: {
      en: '[[Bind]]: when an afflicted enemy dies, every enemy within [[5m]] is [[pulled to its body]]. Each extra stack adds [[+1m]] of range. Only [[direct hits]] apply it; area damage applies Tau instead.',
      'pt-BR': '[[Puxão]]: quando um inimigo afetado morre, todos os inimigos a até [[5m]] são [[puxados até o corpo]]. Cada acúmulo extra soma [[+1m]] de alcance. Só [[acertos diretos]] aplicam o efeito; dano em área aplica Tau no lugar.',
    },
    vulnerable: [],
    resistant: [],
  },
  // wiki: https://wiki.warframe.com/w/Marrow_Damage (U45)
  marrow: {
    type: 'combination',
    name: { en: 'Marrow', 'pt-BR': 'Medular' },
    color: '#c75b86',
    components: ['puncture', 'tau'],
    description: {
      en: 'Puncture + Tau. A secondary physical type that makes afflicted enemies [[take part of the damage you receive]]. The weapon needs [[Puncture in its base damage]], plus a Puncture mod and a Tau mod.',
      'pt-BR': 'Penetração + Tau. Um tipo físico secundário que faz os inimigos afetados [[receberem parte do dano que você sofre]]. A arma precisa ter [[Penetração no dano-base]], mais um mod de Penetração e um mod de Tau.',
    },
    proc: {
      en: '[[Marrow]]: [[15%]] of the damage you take is redirected to the afflicted enemy, [[+5% per extra stack]] (up to [[50%]] at 8 stacks on one enemy). Redirection is capped at [[80%]] in total across all afflicted enemies.',
      'pt-BR': '[[Redirecionamento]]: [[15%]] do dano que você recebe é desviado para o inimigo afetado, [[+5% por acúmulo extra]] (até [[50%]] com 8 acúmulos num mesmo inimigo). O desvio total é limitado a [[80%]], somando todos os inimigos afetados.',
    },
    vulnerable: [],
    resistant: [],
  },
  // wiki: https://wiki.warframe.com/w/Rend_Damage (U45)
  rend: {
    type: 'combination',
    name: { en: 'Rend', 'pt-BR': 'Dilacerante' },
    color: '#4fb3e6',
    components: ['slash', 'tau'],
    description: {
      en: 'Slash + Tau. A secondary physical type that turns kills into [[Health and Energy Orbs]]. The weapon needs [[Slash in its base damage]], plus a Slash mod and a Tau mod.',
      'pt-BR': 'Corte + Tau. Um tipo físico secundário que transforma abates em [[Orbes de Vida e de Energia]]. A arma precisa ter [[Corte no dano-base]], mais um mod de Corte e um mod de Tau.',
    },
    proc: {
      en: '[[Rend]]: an enemy killed while afflicted has a [[20% chance per stack]] to drop a [[Health Orb]] and [[5% per stack]] to drop an [[Energy Orb]]. Stacks up to 10 times ([[200%]] Health, so 2 guaranteed orbs, and [[50%]] Energy).',
      'pt-BR': '[[Colheita]]: um inimigo abatido enquanto afetado tem [[20% de chance por acúmulo]] de soltar um [[Orbe de Vida]] e [[5% por acúmulo]] de soltar um [[Orbe de Energia]]. Acumula até 10 vezes ([[200%]] de Vida, ou seja, 2 orbes garantidos, e [[50%]] de Energia).',
    },
    vulnerable: [],
    resistant: [],
  },

  // ---- Special (no faction matchups by default) ----
  void: {
    type: 'special',
    name: { en: 'Void', 'pt-BR': 'Vazio' },
    color: '#17c4a8',
    description: {
      en: 'A unique damage type carried by [[Operators, their Amps and Xaku]]. [[Neither physical nor elemental]], neutral against most factions but tagged for [[Zariman manifestations]] and able to [[reset Sentient adaptation]].',
      'pt-BR': 'Um tipo de dano único dos [[Operadores, seus Amps e Xaku]]. [[Nem físico nem elemental]], neutro contra a maioria das facções, mas marcado contra [[manifestações Zariman]] e capaz de [[resetar a adaptação Sentiente]].',
    },
    proc: {
      en: '[[Bullet Attractor]]: creates a [[2.5m field]] at the impact point for [[3s]] that pulls in bullets and projectiles toward the target, and [[redirects shots fired by affected enemies]] away from the player.',
      'pt-BR': '[[Atrator de Projéteis]]: cria um [[campo de 2,5m]] no ponto de impacto por [[3s]] que atrai balas e projéteis em direção ao alvo, e [[desvia tiros do alvo afetado]] para longe do jogador.',
    },
    vulnerable: ['zariman'],
    resistant: [],
  },
  // wiki: https://wiki.warframe.com/w/Tau_Damage (U45: Sensate mods, Tau + IPS combinations, Sump Dazannah weakness)
  tau: {
    type: 'special',
    name: { en: 'Tau', 'pt-BR': 'Tau' },
    color: '#e36566',
    description: {
      en: 'A special damage type tied to [[Sentients and Caliban]]. Since [[Update 45]], the [[Sensate]] mods let any weapon deal it. It is [[not an element]]: it only combines with Impact, Puncture or Slash, into [[Bind, Marrow and Rend]]. [[Sump Dazannah]] take extra Tau damage; Warframes can only resist it through the [[Umbral set, Adaptation or Caliban\'s passive]].',
      'pt-BR': 'Um tipo de dano especial ligado aos [[Sentientes e ao Caliban]]. Desde a [[Atualização 45]], os mods [[Sensate]] permitem que qualquer arma cause esse dano. [[Não é um elemento]]: só se combina com Colisivo, Penetração ou Corte, formando [[Vinculante, Medular e Dilacerante]]. Os [[Sump Dazannah]] recebem dano extra de Tau; Warframes só podem resisti-lo com o [[conjunto Umbral, Adaptation ou a passiva do Caliban]].',
    },
    proc: {
      en: '[[Status Chance Vulnerability]]: attacks on the target get [[+10% Status Chance per stack]], multiplied with the weapon\'s own (5 stacks turn 210% into [[315%]]). Stacks up to 10 times (max [[+100%]]), each lasting [[8s]] on its own timer; stacks past the 10th replace the oldest. [[Forced procs do not benefit]] from the vulnerability.',
      'pt-BR': '[[Vulnerabilidade a Status]]: ataques contra o alvo ganham [[+10% de Chance de Status por acúmulo]], multiplicado pela chance da própria arma (5 acúmulos levam 210% a [[315%]]). Acumula até 10 vezes (máx [[+100%]]), cada acúmulo durando [[8s]] com seu próprio cronômetro; acúmulos além do 10º substituem o mais antigo. [[Procs forçados não se beneficiam]] da vulnerabilidade.',
    },
    vulnerable: ['sump_dazannah'],
    resistant: [],
  },
  true: {
    type: 'special',
    name: { en: 'True', 'pt-BR': 'Verdadeiro' },
    color: '#dd9646',
    description: {
      en: 'A hidden damage type carried by [[Finishers, the Basmu and several Warframe abilities]]. [[Ignores Armor entirely]] and [[cannot be adapted to by Sentients]], but is [[not boosted]] by physical or elemental damage modifiers.',
      'pt-BR': 'Um tipo de dano oculto presente em [[Execuções, na Basmu e em diversas habilidades de Warframes]]. [[Ignora Armadura por completo]] e [[não pode ser adaptado por Sentientes]], mas [[não é amplificado]] por bônus de dano físico ou elemental.',
    },
    proc: {
      en: '[[None]]: True damage does not apply any status proc of its own.',
      'pt-BR': '[[Nenhum]]: dano Verdadeiro não aplica nenhum efeito de status próprio.',
    },
    vulnerable: [],
    resistant: [],
  },
};

const STATUS_PHYSICAL_KEYS = ['impact', 'puncture', 'slash'];
const STATUS_ELEMENTAL_KEYS = ['heat', 'cold', 'electricity', 'toxin'];
const STATUS_SPECIAL_KEYS = ['void', 'tau', 'true'];
// Tau sits at the centre of the physical "Y" diagram; Void and True keep the
// small "Special" pill row under the diagrams.
const STATUS_SPECIAL_ROW_KEYS = ['void', 'true'];

// Sorted component pair -> combination slug, for both families:
// elemental ("cold+heat" -> blast) and Tau ("impact+tau" -> bind).
const STATUS_COMBINATIONS = {};
Object.entries(STATUS_EFFECTS).forEach(([slug, eff]) => {
  if (eff.type !== 'combination') return;
  const key = [...eff.components].sort().join('+');
  STATUS_COMBINATIONS[key] = slug;
});

// ============== Rivens ==============
// Tier weights and negative-stat modifiers are defined in PLAN.md §14.

const RIVEN_TIER_WEIGHTS = { S: 10, A: 7, B: 5, C: 3, D: 1 };
const RIVEN_NEG_MODS = { beneficial: 2, neutral: 0, mild: -2, harmful: -5 };

// Riven Disposition was retired in Hotfix 44.1.3 (2026-10-22). Every Riven now
// rolls with the same multiplier, the old 1.2 (●●●●○), so WEAPONS entries no
// longer carry a per-weapon `disposition` (it used to range 0.5-1.55).
// wiki: https://wiki.warframe.com/w/Riven_Disposition (44.1.3)
const RIVEN_DISPOSITION = 1.2;
const RIVEN_DISPOSITION_DOTS = '●●●●○';

// Riven base values per weapon class (Rank 8, before disposition), from the wiki.
// Roll = base × [0.9-1.1] × RIVEN_DISPOSITION × configFactor. The MagnitudeFactor
// in scoreRiven() compares a typed value against the top of that range. U45 made
// Impact/Puncture/Slash 1.5× (120% -> 180%). Robotic (companion) weapons follow
// their own class on the wiki; here they use 'rifle' as an approximation.
// wiki: https://wiki.warframe.com/w/Riven_Mods#Base_Values (U45)
const RIVEN_BASE_SPLICED_GUN = { viral: 90, corrosive: 90, radiation: 90, magnetic: 90, blast: 90, gas: 90, status_damage: 90, weak_point_crit: 247.5, weak_point_damage: 225, ammo_efficiency: 45, reload_holstered: 90 };
const RIVEN_BASE_VALUES = {
  rifle:   { damage: 165,   multishot: 90,    critical_chance: 150,  critical_damage: 120,  status_chance: 90,   status_duration: 100, fire_rate: 60, toxin: 90, heat: 90, cold: 90, electricity: 90, impact: 180, puncture: 180, slash: 180, ...RIVEN_BASE_SPLICED_GUN },
  shotgun: { damage: 164.7, multishot: 119.7, critical_chance: 90,   critical_damage: 90,   status_chance: 90,   status_duration: 100, fire_rate: 90, toxin: 90, heat: 90, cold: 90, electricity: 90, impact: 180, puncture: 180, slash: 180, ...RIVEN_BASE_SPLICED_GUN },
  pistol:  { damage: 219.6, multishot: 119.7, critical_chance: 150,  critical_damage: 90,   status_chance: 90,   status_duration: 100, fire_rate: 74.7, toxin: 90, heat: 90, cold: 90, electricity: 90, impact: 180, puncture: 180, slash: 180, ...RIVEN_BASE_SPLICED_GUN },
  archgun: { damage: 99.9,  multishot: 60.3,  critical_chance: 99.9, critical_damage: 80.1, status_chance: 60.3, status_duration: 100, fire_rate: 60, toxin: 119.7, heat: 119.7, cold: 119.7, electricity: 119.7, impact: 180, puncture: 180, slash: 180, ...RIVEN_BASE_SPLICED_GUN, reload_holstered: undefined },
  melee:   { damage: 164.7, critical_chance: 180, critical_damage: 90, status_chance: 90, status_duration: 100, attack_speed: 54.9, range: 1.9422, combo_count_chance: 58.77, toxin: 90, heat: 90, cold: 90, electricity: 90, impact: 180, puncture: 180, slash: 180,
             viral: 90, corrosive: 90, radiation: 90, magnetic: 90, blast: 90, gas: 90, status_damage: 90, heavy_attack_damage: 119.7, heavy_attack_windup: 119.7, slam_damage: 119.7, parry_angle: 81 },
};
function rivenBaseClass(weapon) {
  const cat = weapon && weapon.category;
  if (cat === 'secondary' || cat === 'kitgun') return 'pistol';
  if (cat === 'melee' || cat === 'zaw') return 'melee';
  if (cat === 'archgun') return 'archgun';
  if (cat === 'primary' && /shotgun/i.test(weapon.type || '')) return 'shotgun';
  return 'rifle'; // other primaries, companion (approximation)
}
// Fator de quantidade de stats (wiki): 2pos / 2pos1neg / 3pos / 3pos1neg.
function rivenConfigFactor(p, n) {
  if (p === 2 && n === 0) return 0.99;
  if (p === 2 && n === 1) return 1.2375;
  if (p === 3 && n === 0) return 0.75;
  if (p === 3 && n === 1) return 0.9375;
  return 1.0;
}

// posTier  = quality when stat appears as a positive (S/A/B/C/D)
// negTier  = harm bucket when stat appears as a negative (beneficial/neutral/mild/harmful)
// cats     = which weapon categories this stat can appear on
// spliced  = only exists as a spliced trait (Riven Splicer, U44.1). Always positive.
// linkedTo = when the weapon wastes that stat, this one is wasted too
// noCats   = categories removed after deriveRivenStatCats() runs
// U45: Impact/Puncture/Slash Riven bonuses are 1.5× bigger; Slash moved C -> B.
// Tau can't be a Riven trait (U45), so there is no Tau stat.
const RIVEN_STATS = {
  damage:               { name: { en: 'Damage',                  'pt-BR': 'Dano' },                       posTier: 'C', negTier: 'harmful',    cats: ['primary', 'secondary', 'melee'] },
  multishot:            { name: { en: 'Multishot',               'pt-BR': 'Disparo Múltiplo' },           posTier: 'S', negTier: 'harmful',    cats: ['primary', 'secondary'] },
  critical_chance:      { name: { en: 'Critical Chance',         'pt-BR': 'Chance de Crítico' },          posTier: 'S', negTier: 'harmful',    cats: ['primary', 'secondary', 'melee'] },
  critical_damage:      { name: { en: 'Critical Damage',         'pt-BR': 'Dano Crítico' },               posTier: 'S', negTier: 'harmful',    cats: ['primary', 'secondary', 'melee'] },
  status_chance:        { name: { en: 'Status Chance',           'pt-BR': 'Chance de Status' },           posTier: 'A', negTier: 'harmful',    cats: ['primary', 'secondary', 'melee'] },
  status_duration:      { name: { en: 'Status Duration',         'pt-BR': 'Duração de Status' },          posTier: 'D', negTier: 'neutral',       cats: ['primary', 'secondary', 'melee'], typicalMax: 100 },
  toxin:                { name: { en: 'Toxin Damage',            'pt-BR': 'Dano Tóxico' },                posTier: 'A', negTier: 'mild',       cats: ['primary', 'secondary', 'melee'] },
  heat:                 { name: { en: 'Heat Damage',             'pt-BR': 'Dano Ígneo' },                 posTier: 'A', negTier: 'mild',       cats: ['primary', 'secondary', 'melee'] },
  cold:                 { name: { en: 'Cold Damage',             'pt-BR': 'Dano Glacial' },               posTier: 'B', negTier: 'mild',       cats: ['primary', 'secondary', 'melee'] },
  electricity:          { name: { en: 'Electricity Damage',      'pt-BR': 'Dano Elétrico' },              posTier: 'A', negTier: 'mild',       cats: ['primary', 'secondary', 'melee'] },
  impact:               { name: { en: 'Impact Damage',           'pt-BR': 'Dano Colisivo' },              posTier: 'D', negTier: 'beneficial', cats: ['primary', 'secondary', 'melee'] },
  puncture:             { name: { en: 'Puncture Damage',         'pt-BR': 'Dano de Penetração' },         posTier: 'D', negTier: 'beneficial', cats: ['primary', 'secondary', 'melee'] },
  slash:                { name: { en: 'Slash Damage',            'pt-BR': 'Dano de Corte' },              posTier: 'B', negTier: 'mild',       cats: ['primary', 'secondary', 'melee'] },
  fire_rate:            { name: { en: 'Fire Rate',               'pt-BR': 'Cadência de Tiro' },           posTier: 'B', negTier: 'mild',    cats: ['primary', 'secondary'], typicalMax: 100 },
  reload_speed:         { name: { en: 'Reload Speed',            'pt-BR': 'Velocidade de Recarga' },      posTier: 'C', negTier: 'mild',       cats: ['primary', 'secondary'], typicalMax: 100 },
  magazine_capacity:    { name: { en: 'Magazine Capacity',       'pt-BR': 'Capacidade do Carregador' },   posTier: 'C', negTier: 'neutral',       cats: ['primary', 'secondary'] },
  ammo_max:             { name: { en: 'Ammo Maximum',            'pt-BR': 'Munição Máxima' },             posTier: 'D', negTier: 'beneficial', cats: ['primary', 'secondary'] },
  punch_through:        { name: { en: 'Punch Through',           'pt-BR': 'Penetração' },                 posTier: 'B', negTier: 'neutral',    cats: ['primary', 'secondary'], unit: 'm', minVal: 0.1, maxVal: 10 },
  projectile_speed:     { name: { en: 'Projectile Speed',        'pt-BR': 'Velocidade do Projétil' },     posTier: 'C', negTier: 'neutral',       cats: ['primary', 'secondary'] },
  recoil:               { name: { en: 'Recoil',                  'pt-BR': 'Recuo' },                      posTier: 'D', negTier: 'beneficial', cats: ['primary', 'secondary'], typicalMax: 100, inverse: true },
  zoom:                 { name: { en: 'Zoom',                    'pt-BR': 'Zoom' },                       posTier: 'D', negTier: 'beneficial', cats: ['primary', 'secondary'], typicalMax: 100 },
  faction_grineer:      { name: { en: 'Damage to Grineer',       'pt-BR': 'Dano em Grineer' },            posTier: 'C', negTier: 'neutral',    cats: ['primary', 'secondary', 'melee'], unit: 'x', multiplier: true, minVal: 0.1, maxVal: 100 },
  faction_corpus:       { name: { en: 'Damage to Corpus',        'pt-BR': 'Dano em Corpus' },             posTier: 'C', negTier: 'neutral',    cats: ['primary', 'secondary', 'melee'], unit: 'x', multiplier: true, minVal: 0.1, maxVal: 100 },
  faction_infested:     { name: { en: 'Damage to Infested',      'pt-BR': 'Dano em Infestados' },         posTier: 'C', negTier: 'neutral',    cats: ['primary', 'secondary', 'melee'], unit: 'x', multiplier: true, minVal: 0.1, maxVal: 100 },
  combo_duration:       { name: { en: 'Combo Duration',          'pt-BR': 'Duração do Combo' },           posTier: 'C', negTier: 'mild',    cats: ['melee'], minVal: 1, maxVal: 30, unit: 's' },
  combo_count_chance:   { name: { en: 'Combo Count Chance',      'pt-BR': 'Chance de Acúmulo de Combo' }, posTier: 'A', negTier: 'mild',       cats: ['melee'] },
  initial_combo:        { name: { en: 'Initial Combo',           'pt-BR': 'Combo Inicial' },              posTier: 'A', negTier: 'neutral',    cats: ['melee'], minVal: 1, maxVal: 50, unit: 'x' },
  attack_speed:         { name: { en: 'Attack Speed',            'pt-BR': 'Velocidade de Ataque' },       posTier: 'A', negTier: 'mild',    cats: ['melee'] },
  range:                { name: { en: 'Range',                   'pt-BR': 'Alcance' },                    posTier: 'A', negTier: 'harmful',    cats: ['melee'], minVal: 0.05, maxVal: 2.5, unit: 'm' },
  heavy_attack_eff:     { name: { en: 'Heavy Attack Efficiency', 'pt-BR': 'Eficiência de Ataque Pesado' }, posTier: 'B', negTier: 'mild',      cats: ['melee'] },
  heavy_attack_windup:  { name: { en: 'Heavy Attack Wind-Up',    'pt-BR': 'Carregamento de Ataque Pesado' }, posTier: 'C', negTier: 'mild',    cats: ['melee'], spliced: true },
  finisher_damage:      { name: { en: 'Finisher Damage',         'pt-BR': 'Dano de Execução' },           posTier: 'C', negTier: 'neutral',    cats: ['melee'] },
  // Spliced traits (Riven Splicer, U44.1). They are always positive; negTier only
  // covers a value typed with a minus sign by mistake.
  // wiki: https://wiki.warframe.com/w/Riven_Mods#Spliced_Traits (44.1)
  viral:                { name: { en: 'Viral Damage',            'pt-BR': 'Dano Viral' },                 posTier: 'A', negTier: 'neutral', cats: ['primary', 'secondary', 'melee'], spliced: true },
  corrosive:            { name: { en: 'Corrosive Damage',        'pt-BR': 'Dano Corrosivo' },             posTier: 'A', negTier: 'neutral', cats: ['primary', 'secondary', 'melee'], spliced: true },
  radiation:            { name: { en: 'Radiation Damage',        'pt-BR': 'Dano Radioativo' },            posTier: 'A', negTier: 'neutral', cats: ['primary', 'secondary', 'melee'], spliced: true },
  magnetic:             { name: { en: 'Magnetic Damage',         'pt-BR': 'Dano Magnético' },             posTier: 'B', negTier: 'neutral', cats: ['primary', 'secondary', 'melee'], spliced: true },
  blast:                { name: { en: 'Blast Damage',            'pt-BR': 'Dano Explosivo' },             posTier: 'B', negTier: 'neutral', cats: ['primary', 'secondary', 'melee'], spliced: true },
  gas:                  { name: { en: 'Gas Damage',              'pt-BR': 'Dano Gasoso' },                posTier: 'B', negTier: 'neutral', cats: ['primary', 'secondary', 'melee'], spliced: true },
  status_damage:        { name: { en: 'Status Damage',           'pt-BR': 'Dano de Status' },             posTier: 'B', negTier: 'neutral', cats: ['primary', 'secondary', 'melee'], spliced: true },
  faction_orokin:       { name: { en: 'Damage to Orokin',        'pt-BR': 'Dano em Orokin' },             posTier: 'C', negTier: 'neutral', cats: ['primary', 'secondary', 'melee'], unit: 'x', multiplier: true, minVal: 0.1, maxVal: 100, spliced: true },
  faction_techrot:      { name: { en: 'Damage to Techrot',       'pt-BR': 'Dano em Techrot' },            posTier: 'C', negTier: 'neutral', cats: ['primary', 'secondary', 'melee'], unit: 'x', multiplier: true, minVal: 0.1, maxVal: 100, spliced: true },
  faction_scaldra:      { name: { en: 'Damage to Scaldra',       'pt-BR': 'Dano em Scaldra' },            posTier: 'C', negTier: 'neutral', cats: ['primary', 'secondary', 'melee'], unit: 'x', multiplier: true, minVal: 0.1, maxVal: 100, spliced: true },
  weak_point_crit:      { name: { en: 'Weak Point Critical Chance', 'pt-BR': 'Chance de Crítico em Ponto Fraco' }, posTier: 'A', negTier: 'neutral', cats: ['primary', 'secondary'], spliced: true, linkedTo: 'critical_chance' },
  weak_point_damage:    { name: { en: 'Weak Point Damage',       'pt-BR': 'Dano em Ponto Fraco' },        posTier: 'B', negTier: 'neutral', cats: ['primary', 'secondary'], spliced: true },
  ammo_efficiency:      { name: { en: 'Ammo Efficiency',         'pt-BR': 'Eficiência de Munição' },      posTier: 'C', negTier: 'neutral', cats: ['primary', 'secondary'], spliced: true, typicalMax: 100 },
  reload_holstered:     { name: { en: 'Reload While Holstered',  'pt-BR': 'Recarga com a Arma Guardada' }, posTier: 'D', negTier: 'neutral', cats: ['primary', 'secondary'], spliced: true, noCats: ['archgun'] },
  heavy_attack_damage:  { name: { en: 'Heavy Attack Damage',     'pt-BR': 'Dano de Ataque Pesado' },      posTier: 'B', negTier: 'neutral', cats: ['melee'], spliced: true },
  slam_damage:          { name: { en: 'Slam Attack Damage',      'pt-BR': 'Dano de Ataque Slam' },        posTier: 'C', negTier: 'neutral', cats: ['melee'], spliced: true },
  parry_angle:          { name: { en: 'Parry Angle',             'pt-BR': 'Ângulo de Aparo' },            posTier: 'D', negTier: 'neutral', cats: ['melee'], spliced: true },
};

// Splicing recipes: two traits on the Riven -> one spliced trait. A recipe only
// applies when the spliced trait exists for the weapon's category (cats above).
// wiki: https://wiki.warframe.com/w/Riven_Splicer (44.1)
const RIVEN_SPLICE_RECIPES = [
  ['damage', 'zoom', 'weak_point_damage'], ['damage', 'multishot', 'weak_point_damage'],
  ['critical_chance', 'zoom', 'weak_point_crit'], ['critical_chance', 'multishot', 'weak_point_crit'],
  ['magazine_capacity', 'reload_speed', 'ammo_efficiency'], ['recoil', 'ammo_max', 'ammo_efficiency'],
  ['ammo_max', 'reload_speed', 'reload_holstered'], ['ammo_max', 'magazine_capacity', 'reload_holstered'],
  ['damage', 'status_chance', 'status_damage'],
  ['heavy_attack_eff', 'combo_count_chance', 'heavy_attack_damage'], ['heavy_attack_eff', 'combo_duration', 'heavy_attack_windup'],
  ['attack_speed', 'range', 'parry_angle'], ['damage', 'attack_speed', 'slam_damage'],
  ['toxin', 'heat', 'gas'], ['toxin', 'electricity', 'corrosive'], ['toxin', 'cold', 'viral'],
  ['heat', 'electricity', 'radiation'], ['heat', 'cold', 'blast'], ['electricity', 'cold', 'magnetic'],
  ['faction_corpus', 'faction_grineer', 'faction_orokin'], ['faction_corpus', 'faction_infested', 'faction_techrot'],
  ['faction_infested', 'faction_grineer', 'faction_scaldra'],
].map(([a, b, out]) => ({ a, b, out }));

// Derive the stat pools for the modular/extra Riven categories from the base
// pools instead of hand-tagging every entry:
//   • archgun & kitgun share the gun (primary/secondary) pool
//   • companion (robotic) = gun pool minus self-aim / ammo stats
//     (Sentinels auto-aim and regenerate ammo)
//   • zaw = the melee pool
(function deriveRivenStatCats() {
  const COMPANION_EXCLUDE = new Set(['zoom', 'recoil', 'ammo_max', 'ammo_efficiency', 'reload_holstered']);
  for (const [slug, def] of Object.entries(RIVEN_STATS)) {
    const isGun = def.cats.includes('primary') || def.cats.includes('secondary');
    const isMelee = def.cats.includes('melee');
    const add = c => { if (!def.cats.includes(c)) def.cats.push(c); };
    if (isGun) {
      add('archgun');
      add('kitgun');
      if (!COMPANION_EXCLUDE.has(slug)) add('companion');
    }
    if (isMelee) add('zaw');
    if (def.noCats) def.cats = def.cats.filter(c => !def.noCats.includes(c));
  }
})();

const RIVEN_CATEGORIES = ['primary', 'secondary', 'melee', 'archgun', 'kitgun', 'zaw', 'companion'];

// ---------------------------------------------------------------------------
// Weapon picker data (WEAPONS in data/weapons.js).
// Overrides per weapon:
//   preferred_positive: { slug: 'S'|'A'|'B'|'C'|'D' }: bumps tier for that stat
//   wasted_positive:    { slug: 'C'|'D' }: knocks tier down (saturated/redundant)
//   preferred_negative: { slug: 'beneficial'|'neutral'|'mild'|'harmful' }: overrides the negative bucket
// There is no per-weapon disposition any more: see RIVEN_DISPOSITION above.
// ---------------------------------------------------------------------------

