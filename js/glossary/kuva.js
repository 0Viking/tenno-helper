// Glossário: Kuva. Recurso pra rerollar Rivens (+ fusão de armas de Lich). Dados da wiki.
// wiki: https://wiki.warframe.com/w/Kuva_(Resource) (U45: Siphon 1,100-1,400, Flood 2,000-2,800, Survival capsule 500; U44 vendor trades; U44.1 Icebind chests)
const KUVA_SOURCES = [
  { ic: 'KuvaSiphon.png?aae56', t: { en: 'Kuva Siphon', 'pt-BR': 'Kuva Siphon' }, d: { en: 'lvl 25–35, 1,100–1,400 Kuva (doubled in Update 45). Appears on the planets nearest the roaming Kuva Fortress.', 'pt-BR': 'nível 25–35, 1.100–1.400 de Kuva (dobrou no Update 45). Aparece nos planetas mais próximos da Fortaleza Kuva que circula pelo sistema.' } },
  { ic: 'KuvaSiphon.png?aae56', t: { en: 'Kuva Flood', 'pt-BR': 'Kuva Flood' }, d: { en: 'lvl 80–100, 2,000–2,800 Kuva. Same effort, harder fight.', 'pt-BR': 'nível 80–100, 2.000–2.800 de Kuva. Mesmo esforço, luta mais difícil.' } },
  { ic: 'KuvaSiphon.png?aae56', t: { en: 'Kuva Survival', 'pt-BR': 'Sobrevivência Kuva' }, d: { en: 'on the Kuva Fortress, convert Life Support into a Kuva Harvester and defend it for 500 Kuva each.', 'pt-BR': 'na Fortaleza Kuva, converta o Suporte de Vida num Coletor de Kuva e defenda, 500 de Kuva cada.' } },
  { ic: 'Kuva.png?0db18', t: { en: 'Sorties & Archon Hunts', 'pt-BR': 'Sorties & Caçada aos Archons' }, d: { en: 'big one-off rewards (Sortie ~6,000 · Archon ~12,000).', 'pt-BR': 'recompensas grandes de uma vez (Sortie ~6.000 · Archon ~12.000).' } },
  { ic: 'EntropicKuva.png?e0944', t: { en: 'Vendor trades', 'pt-BR': 'Trocas em vendedores' }, d: { en: 'weekly-limited trades for resources, e.g. Cephalon Melica sells 10,500 Kuva for 150 Entropic Kuva (4 a week, Update 44); Acrithis, Flare, Nightcap and Hunhow give 14,000–17,000 (3 a week each).', 'pt-BR': 'trocas com limite semanal por recursos, ex.: a Cephalon Melica vende 10.500 de Kuva por 150 Entropic Kuva (4 por semana, Update 44); Acrithis, Flare, Nightcap e Hunhow dão 14.000–17.000 (3 por semana cada).' } },
  { ic: 'Kuva.png?0db18', t: { en: 'The Icebind', 'pt-BR': 'The Icebind' }, d: { en: 'endgame mode from Update 44.1. Every completion chest gives 7,500–100,000 Kuva.', 'pt-BR': 'modo endgame do Update 44.1. Cada baú de conclusão dá 7.500–100.000 de Kuva.' } },
];

function renderKuvaSection() {
  const el = document.getElementById('kuva-gloss');
  if (!el) return;
  const loc = state.locale === 'pt-BR' ? 'pt-BR' : 'en';
  const L = o => (o && (o[loc] || o.en)) || '';
  const esc = relicEsc;
  const W = 'https://wiki.warframe.com/images/';
  const kuvaIco = `<img class="gloss-ico" src="${W}Kuva.png?0db18" alt="" onerror="this.style.display='none'">`;
  const rivenIco = `<img class="gloss-ico" src="${W}RifleRivenMod.png?c488c" alt="" onerror="this.style.display='none'">`;

  const T = {
    what: { en: 'What it is', 'pt-BR': 'O que é' },
    intro: { en: 'Kuva is a rare red Void fluid the Grineer Queens crave. Its main use is re-rolling Riven Mods; it also fuses Kuva/Tenet Lich weapons and crafts a few items. It’s untradeable, and you unlock it after The War Within (Siphons need MR 5).', 'pt-BR': 'Kuva é um fluido Void vermelho e raro que as Rainhas Grineer cobiçam. Seu uso principal é rerollar Mods Riven; também funde armas de Lich (Kuva/Tenet) e crafta alguns itens. É introcável, e você desbloqueia depois de The War Within (Siphons pedem MR 5).' },
    reroll: { en: 'Re-rolling Rivens', 'pt-BR': 'Rerollar Rivens' },
    // wiki: https://wiki.warframe.com/w/Riven_Mods#Trait_Locking (U44)
    rerollText: { en: 'Each re-roll of the same Riven costs more: it starts at 900 Kuva and climbs with each roll (1,000, 1,200, 1,400…), capping at 3,500 from the 10th roll on. If a Riven keeps rolling badly, an unrolled one starts cheap again at 900. New in Update 44: locking a trait while cycling doubles each roll’s cost (up to 7,000).', 'pt-BR': 'Cada reroll do mesmo Riven custa mais: começa em 900 de Kuva e sobe a cada roll (1.000, 1.200, 1.400…), travando em 3.500 a partir do 10º roll. Se um Riven só sai ruim, um sem rolls começa barato de novo, em 900. Novo no Update 44: travar um atributo durante o reroll dobra o custo de cada roll (até 7.000).' },
    siphon: { en: 'The Siphon mechanic', 'pt-BR': 'A mecânica do Siphon' },
    siphonText: { en: 'A Siphon pulls in a red Kuva cloud with 4 Braids. Switch to your Operator and Void Dash/shoot the active Braid to destroy it; repeat for all 4. If the Siphon swallows 8 clouds first, it flees with a reduced reward, so bring your Operator/Amp.', 'pt-BR': 'O Siphon atrai uma nuvem vermelha de Kuva com 4 Tranças. Troque pro Operador e dê Void Dash/atire na Trança ativa pra destruí-la; repita nas 4. Se o Siphon engolir 8 nuvens antes, ele foge com recompensa reduzida, então leve seu Operador/Amp.' },
    get: { en: 'Where to farm it', 'pt-BR': 'Onde farmar' },
    booster: { en: 'A Resource Booster doubles Siphon/Flood Kuva. Run one before a farming session.', 'pt-BR': 'Um Resource Booster dobra o Kuva de Siphon/Flood. Use um antes de farmar.' },
    cta: { en: 'See how Rivens work and grade yours →', 'pt-BR': 'Veja como Rivens funcionam e avalie o seu →' },
  };

  const sources = KUVA_SOURCES.map(s =>
    `<div class="gloss-rew"><img class="gloss-rew-ico" src="${W}${s.ic}" alt="" loading="lazy" onerror="this.style.display='none'">`
    + `<span class="gloss-rew-name"><b>${esc(L(s.t))}</b>: ${esc(L(s.d))}</span></div>`).join('');

  el.innerHTML =
    `<h4 class="sc-h">${esc(L(T.what))}</h4>`
    + `<div class="gloss-callout"><span class="gloss-callout-ico" aria-hidden="true">${kuvaIco}</span><span class="gloss-callout-text">${esc(L(T.intro))}</span></div>`
    + `<h4 class="sc-h">${esc(L(T.reroll))}</h4>`
    + `<div class="gloss-callout"><span class="gloss-callout-ico" aria-hidden="true">${rivenIco}</span><span class="gloss-callout-text">${esc(L(T.rerollText))}</span></div>`
    + `<h4 class="sc-h">${esc(L(T.get))}</h4>`
    + `<ul class="gloss-rew-list">${sources}</ul>`
    + `<div class="gloss-callout"><span class="gloss-callout-ico" aria-hidden="true">⚡</span><span class="gloss-callout-text">${esc(L(T.booster))}</span></div>`
    + `<h4 class="sc-h">${esc(L(T.siphon))}</h4>`
    + `<div class="gloss-callout"><span class="gloss-callout-ico" aria-hidden="true">🌫️</span><span class="gloss-callout-text">${esc(L(T.siphonText))}</span></div>`
    + `<button type="button" class="sc-cta" onclick="goToGlossarySection('rivens')">${esc(L(T.cta))}</button>`;
}
