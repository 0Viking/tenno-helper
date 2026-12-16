/* =========================================================
   Tutorials tab (v2, 2026-12-16): data-driven renderer.

   Data: data/tutorials.js declares `const TUTORIALS = []`; every file in data/tutorials/
   pushes one tutorial object (loaded before this file):
     { slug, order, level: 1|2|3, tags: [text], cover: { img, position? },
       title, summary, intro, minutes, requires: null | { quest: text, note?: text },
       sections: [ { id, title, lede, part?: text, hero?: { img, alt, caption?, position? }, blocks: [Block] } ] }
   (cover.position / hero.position = CSS object-position for the fixed-ratio crop.)
   section.part (optional): consecutive sections with the same part name are grouped under
   it in the contents rail and get a part divider before the first one. No part = as before.
   text = { en: '...', 'pt-BR'?: '...' } (falls back to en).
   Blocks: p, h3, list, callout, steps, cards, table, chips, figure, cta, spoiler.
   Inline markup: **bold**, [[highlight]], {{glossary:id|label}}, {{tab:x|label}},
   {{frame:slug|label}}, {{tutorial:slug|label}} or {{tutorial:slug#section-id|label}}.
   cta blocks take one of tutorial | tab | glossary | frame (chips: glossary | tab | tutorial).
   Everything from the data is escaped; only the markup built here becomes HTML.

   Globals (used by js/app.js setLocale() and by the prod router that
   scripts/_sync_to_main.py injects): renderTutorials(), openTutorial(slug, sectionId?),
   showTutorialIndex(), currentTutorialSlug().

   In-page navigation is JS only (scrollIntoView). Never use href="#...": with
   <base href="/"> a hash link is a navigation to "/#..." and reloads the site in prod.
   ========================================================= */
(function () {
  'use strict';

  const ROOT_ID = 'tutorials-root';
  const REVEAL_STORE = 'tutorials.revealed';   // localStorage: JSON array of reveal keys
  const MOBILE_MQ = '(max-width: 899.98px)';   // keep in sync with css/tutorials.css
  const SAFE_ID = /^[a-z0-9-]+$/;

  // Current view. slug === null means the landing page.
  const view = { slug: null, query: '', active: null, indexScroll: 0, pin: null, pinUntil: 0 };
  let spy = null;              // IntersectionObserver of the open tutorial
  let rafPending = false;
  let windowBound = false;

  // ---------- Icons (drawn, stroke = currentColor) ----------
  const svg = (paths, cls) =>
    `<svg class="tut-ico${cls ? ' ' + cls : ''}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${paths}</svg>`;
  const ICON = {
    lock: c => svg('<rect x="5" y="11" width="14" height="9.5" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/><path d="M12 15v2"/>', c),
    eye: c => svg('<path d="M2.5 12s3.5-6.5 9.5-6.5S21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="2.8"/>', c),
    note: c => svg('<circle cx="12" cy="12" r="9"/><path d="M12 11v5.5"/><path d="M12 7.6v.01"/>', c),
    tip: c => svg('<path d="M9.5 18h5"/><path d="M10.5 21h3"/><path d="M12 3a6 6 0 0 0-3.6 10.8c.7.5 1.1 1.3 1.1 2.2h5c0-.9.4-1.7 1.1-2.2A6 6 0 0 0 12 3z"/>', c),
    warn: c => svg('<path d="M10.3 4.2 2.6 17.5A2 2 0 0 0 4.3 20.5h15.4a2 2 0 0 0 1.7-3L13.7 4.2a2 2 0 0 0-3.4 0z"/><path d="M12 9.5v4.5"/><path d="M12 17.2v.01"/>', c),
    search: c => svg('<circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.2-4.2"/>', c),
    x: c => svg('<path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/>', c),
    left: c => svg('<path d="M19 12H5"/><path d="M11 6l-6 6 6 6"/>', c),
    right: c => svg('<path d="M5 12h14"/><path d="M13 6l6 6-6 6"/>', c),
    chevron: c => svg('<path d="m6 9 6 6 6-6"/>', c),
    clock: c => svg('<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>', c),
    sections: c => svg('<path d="M9 6.5h11M9 12h11M9 17.5h11"/><path d="M4.5 6.5h.01M4.5 12h.01M4.5 17.5h.01"/>', c),
    zoom: c => svg('<path d="M15 4h5v5"/><path d="M9 20H4v-5"/><path d="M20 4l-6 6"/><path d="M4 20l6-6"/>', c),
  };

  // ---------- Small helpers ----------
  const $root = () => document.getElementById(ROOT_ID);
  const arr = v => (Array.isArray(v) ? v : []);
  const pad = n => String(n).padStart(2, '0');
  const isMobile = () => window.matchMedia(MOBILE_MQ).matches;
  const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function all() {
    const src = (typeof TUTORIALS !== 'undefined' && Array.isArray(TUTORIALS)) ? TUTORIALS : [];
    return src
      .filter(x => x && typeof x.slug === 'string' && SAFE_ID.test(x.slug))
      .slice()
      .sort((a, b) => (typeof a.order === 'number' ? a.order : 99) - (typeof b.order === 'number' ? b.order : 99));
  }
  const find = slug => all().find(x => x.slug === slug) || null;
  const hasContent = tut => !!tut && arr(tut.sections).length > 0;
  const levelOf = tut => ([1, 2, 3].includes(tut.level) ? tut.level : 1);
  const secId = (s, i) => (s && typeof s.id === 'string' && SAFE_ID.test(s.id) ? s.id : 's' + (i + 1));
  const domId = (slug, id) => `tut-${slug}-${id}`;
  // Optional part of a section, compared on its English name ('' = no part).
  const partKey = s => (s && s.part ? norm(plain(s.part.en || tx(s.part))).trim() : '');
  const startsPart = (secs, i) => !!partKey(secs[i]) && (i === 0 || partKey(secs[i - 1]) !== partKey(secs[i]));

  function locale() {
    return (typeof state !== 'undefined' && state && state.locale) || 'en';
  }
  // Localized text from a { en, 'pt-BR' } object (falls back to English).
  function tx(v) {
    if (v == null) return '';
    if (typeof v === 'string') return v;
    return v[locale()] || v.en || '';
  }
  // Text used for search: the current language plus English.
  function txSearch(v) {
    if (v == null) return '';
    if (typeof v === 'string') return v;
    const a = tx(v), b = v.en || '';
    return a === b ? a : a + ' ' + b;
  }
  // UI string from data/i18n.js; {name} placeholders filled from `vars` (plain text).
  function ui(key, vars) {
    let s = (typeof t === 'function') ? t(key) : key;
    if (vars) s = s.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? String(vars[k]) : m));
    return s;
  }
  // Same, but escaped, with placeholders filled from already-safe HTML.
  function uiHtml(key, varsHtml) {
    return esc(ui(key)).replace(/\{(\w+)\}/g, (m, k) => (k in varsHtml ? varsHtml[k] : m));
  }
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  // [[x]] highlights for i18n strings (same helper the rest of the site uses).
  function hlText(s) {
    return (typeof formatHighlights === 'function') ? formatHighlights(s) : esc(s);
  }
  // Only wiki hot-links and local assets may become an <img src>.
  function safeImg(url) {
    if (typeof url !== 'string') return '';
    return (/^https:\/\/wiki\.warframe\.com\//.test(url) || /^assets\/[\w./-]+$/.test(url)) ? url : '';
  }
  function safePos(p) {
    return (typeof p === 'string' && /^[a-z0-9 .%-]+$/i.test(p)) ? p : '';
  }

  // ---------- Images ----------
  // The wiki serves MediaWiki thumbnails at /images/thumb/<File>/<W>px-<File> (checked
  // 2026-12-16; some originals are 2-3 MB). Data URLs may be originals or thumb paths.
  const WIKI_IMG = /^https:\/\/wiki\.warframe\.com\/images\/(?:thumb\/)?([^/?#]+\.(?:png|jpe?g|webp|gif))(?:\/\d+px-[^/?#]+)?(?:\?[^#]*)?$/i;
  function thumb(url, w) {
    const m = WIKI_IMG.exec(url);
    return m ? `https://wiki.warframe.com/images/thumb/${m[1]}/${w}px-${m[1]}` : '';
  }
  // Lazy <img> with a thumbnail srcset when possible; data-full keeps the original for
  // the lightbox and as the fallback if a thumbnail fails (see onImgError).
  function imgTag(url, o) {
    const src = safeImg(url);
    if (!src) return '';
    o = o || {};
    const widths = o.widths || [];
    const first = widths.length ? thumb(src, widths[0]) : '';
    const set = first ? widths.map(w => `${thumb(src, w)} ${w}w`).join(', ') : '';
    return `<img src="${esc(first || src)}"${set ? ` srcset="${esc(set)}" sizes="${esc(o.sizes || '100vw')}"` : ''} data-full="${esc(src)}" alt="${esc(o.alt || '')}" loading="lazy" decoding="async"${o.cls ? ` class="${o.cls}"` : ''}${o.pos ? ` style="object-position:${esc(o.pos)}"` : ''}>`;
  }
  const IMG = {
    card: { widths: [480, 800], sizes: '(max-width: 700px) calc(100vw - 40px), 360px' },
    head: { widths: [960, 1400], sizes: '(max-width: 1100px) 100vw, 1060px' },
    body: { widths: [800, 1280], sizes: '(max-width: 900px) calc(100vw - 40px), 760px' },
    mini: { widths: [400, 640], sizes: '(max-width: 600px) 96px, 260px' },
  };

  // Is a link target live in this build? (prod can strip tabs / glossary sections)
  // tutorial targets are "<slug>" or "<slug>#<section-id>" and need a tutorial with sections.
  const TUT_TARGET = /^([a-z0-9-]+)(?:#([a-z0-9-]+))?$/;
  function linkOk(kind, target) {
    if (kind === 'tutorial') {
      const m = typeof target === 'string' && TUT_TARGET.exec(target);
      return !!m && hasContent(find(m[1]));
    }
    if (typeof target !== 'string' || !SAFE_ID.test(target)) return false;
    if (kind === 'glossary') return !!document.querySelector(`.glossary-section[data-id="${target}"]`);
    if (kind === 'tab') return target !== 'tutorials' && !!document.getElementById('tab-' + target);
    if (kind === 'frame') return typeof WARFRAMES_DETAILS === 'undefined' || !!WARFRAMES_DETAILS[target];
    return false;
  }

  // Real site path for a link (prod router paths). Only used as href so the links wrap
  // like text and open in a new tab; a plain click is handled in JS (onClick).
  function hrefFor(kind, target) {
    if (kind === 'glossary') return '/glossary';
    if (kind === 'tab') return '/' + target;
    if (kind === 'frame') return '/archetypes/' + target;
    if (kind === 'tutorial') { const m = TUT_TARGET.exec(target); return '/tutorials/' + m[1] + (m[2] ? '/' + m[2] : ''); }
    return '/';
  }

  // Inline markup -> HTML. Escapes first, so data can never inject tags.
  function inline(raw) {
    let s = esc(raw);
    s = s.replace(/\{\{(glossary|tab|frame|tutorial):([a-z0-9-]+(?:#[a-z0-9-]+)?)\|([^}]+)\}\}/g, (m, kind, target, label) =>
      linkOk(kind, target)
        ? `<a class="tut-link" href="${hrefFor(kind, target)}" data-link="${kind}" data-target="${target}">${label}</a>`
        : `<span class="tut-link-off">${label}</span>`);
    s = s.replace(/\[\[([^\]]+)\]\]/g, '<span class="hl">$1</span>');
    s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    return s;
  }
  // Inline markup stripped to plain text (cards, buttons, TOC, search).
  function plain(raw) {
    return String(raw == null ? '' : raw)
      .replace(/\{\{\w+:[^|}]+\|([^}]+)\}\}/g, '$1')
      .replace(/\[\[([^\]]+)\]\]/g, '$1')
      .replace(/\*\*([^*]+)\*\*/g, '$1');
  }

  // ---------- Accent-insensitive search + highlight ----------
  function norm(s) {
    return String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  }
  // Escaped `text` with every folded match of `q` wrapped in <mark>. Folds char by char
  // so offsets map back to the original even when accents change the length.
  function mark(text, q) {
    text = String(text == null ? '' : text);
    if (!q) return esc(text);
    let folded = '';
    const map = [];
    for (let i = 0; i < text.length; i++) {
      const f = norm(text[i]);
      for (let k = 0; k < f.length; k++) { folded += f[k]; map.push(i); }
    }
    let out = '', last = 0, from = 0, idx;
    while ((idx = folded.indexOf(q, from)) !== -1) {
      const s = map[idx], e = map[idx + q.length - 1] + 1;
      if (s >= last) {
        out += esc(text.slice(last, s)) + '<mark class="tut-hl">' + esc(text.slice(s, e)) + '</mark>';
        last = e;
      }
      from = idx + q.length;
    }
    return out + esc(text.slice(last));
  }

  // ---------- Spoiler reveals (remembered in localStorage) ----------
  const revealed = (() => {
    try {
      const v = JSON.parse(localStorage.getItem(REVEAL_STORE) || '[]');
      return new Set(Array.isArray(v) ? v : []);
    } catch (e) { return new Set(); }
  })();
  const isRevealed = key => revealed.has(key);
  function remember(key) {
    revealed.add(key);
    try { localStorage.setItem(REVEAL_STORE, JSON.stringify([...revealed])); } catch (e) { /* private mode: session only */ }
  }
  const tutKey = tut => 'tut:' + tut.slug;
  // A spoiler block is keyed by tutorial + quest, so revealing one block for a quest
  // opens the other blocks of the same quest in that tutorial.
  const blockKey = (slug, quest) => 'q:' + slug + ':' + norm(plain((quest && quest.en) || tx(quest))).trim();
  const isVeiled = tut => !!(tut && tut.requires) && !isRevealed(tutKey(tut));

  // ---------- Shared bits ----------
  function levelChip(level) {
    const bars = [1, 2, 3].map(i => `<i class="${i <= level ? 'on' : ''}"></i>`).join('');
    return `<span class="tut-chip-level" data-level="${level}"><span class="tut-bars" aria-hidden="true">${bars}</span>${esc(ui('tut_level_' + level))}</span>`;
  }
  const minutesText = n => ui('tut_min_read', { n });
  const sectionsText = n => (n === 1 ? ui('tut_sections_one') : ui('tut_sections', { n }));
  const countText = n => (n === 1 ? ui('tut_count_one') : ui('tut_count', { n }));

  function metaHTML(tut, soon) {
    const parts = [];
    if (typeof tut.minutes === 'number' && tut.minutes > 0) parts.push(`<span>${ICON.clock()}${esc(minutesText(tut.minutes))}</span>`);
    if (!soon) parts.push(`<span>${ICON.sections()}${esc(sectionsText(arr(tut.sections).length))}</span>`);
    return parts.join('');
  }

  function veilHTML(questText, noteText, key, extraClass) {
    return `<div class="tut-veil${extraClass ? ' ' + extraClass : ''}">
      ${ICON.lock('tut-veil-ico')}
      <p class="tut-veil-title">${uiHtml('tut_spoiler_for', { quest: '<strong>' + esc(questText) + '</strong>' })}</p>
      ${noteText ? `<p class="tut-veil-note">${esc(noteText)}</p>` : ''}
      <button type="button" class="tut-reveal" data-reveal="${esc(key)}">${ICON.eye()}<span>${esc(ui('tut_reveal'))}</span></button>
    </div>`;
  }

  // ---------- Landing ----------
  function renderIndex(root) {
    root.innerHTML = `
      <div class="tut-index" id="tut-view-index">
        <section class="page-intro">
          <h2 class="page-intro-title">${esc(ui('tutorials_title'))}</h2>
          <p class="page-intro-text">${hlText(ui('tutorials_intro'))}</p>
        </section>
        <div class="tut-search" role="search">
          ${ICON.search('tut-search-ico')}
          <input type="search" id="tut-search-input" class="tut-search-input" autocomplete="off" spellcheck="false"
            placeholder="${esc(ui('tut_search_placeholder'))}" aria-label="${esc(ui('tut_search_label'))}" value="${esc(view.query)}">
          <button type="button" class="tut-search-clear hidden" id="tut-search-clear" data-clear aria-label="${esc(ui('tut_search_clear'))}">${ICON.x()}</button>
        </div>
        <p class="tut-search-empty hidden" id="tut-search-empty" role="status"></p>
        <div class="tut-groups" id="tut-groups"></div>
      </div>`;
    renderGroups();
  }

  // Which part of a tutorial matches the query (null = no match).
  function matchInfo(tut, q, veiled) {
    if (norm(plain(txSearch(tut.title))).includes(q)) return {};
    if (norm(ui('tut_level_' + levelOf(tut))).includes(q)) return {};
    if (veiled) return null;   // a veiled tutorial only answers to its title and level
    if (norm(plain(txSearch(tut.summary))).includes(q)) return {};
    if (arr(tut.tags).some(g => norm(txSearch(g)).includes(q))) return {};
    const i = arr(tut.sections).findIndex(s => norm(plain(txSearch(s && s.title))).includes(q));
    if (i !== -1) return { section: tut.sections[i], sectionId: secId(tut.sections[i], i) };
    return null;
  }

  function cardHTML(tut, q) {
    const soon = !hasContent(tut);
    const veiled = isVeiled(tut);
    const hit = q ? matchInfo(tut, q, veiled) : {};
    if (!hit) return '';
    const level = levelOf(tut);
    const cover = tut.cover ? imgTag(tut.cover.img, Object.assign({ pos: safePos(tut.cover.position) }, IMG.card)) : '';
    const tags = veiled ? '' : arr(tut.tags).slice(0, 2).map(g => `<span class="tut-tag">${mark(plain(tx(g)), q)}</span>`).join('');
    const quest = veiled ? plain(tx(tut.requires.quest)) : '';
    const desc = veiled
      ? `<p class="tut-card-desc is-veiled">${tut.requires.note ? esc(plain(tx(tut.requires.note))) : '<span class="tut-skel"></span><span class="tut-skel short"></span>'}</p>`
      : `<p class="tut-card-desc">${mark(plain(tx(tut.summary)), q)}</p>`;
    const sectionHit = hit.section
      ? `<p class="tut-card-hit">${ICON.sections()}<span>${esc(ui('tut_search_in_section'))}: ${mark(plain(tx(hit.section.title)), q)}</span></p>`
      : '';
    const openAttrs = soon
      ? ' disabled aria-disabled="true"'
      : ` data-open="${tut.slug}"${hit.sectionId ? ` data-section="${hit.sectionId}"` : ''}`;
    return `
      <article class="tut-card${soon ? ' is-soon' : ''}${veiled ? ' is-veiled' : ''}" data-slug="${tut.slug}">
        <div class="tut-card-cover">
          ${cover}
          <div class="tut-card-chips">${levelChip(level)}${tags}</div>
          ${soon ? `<span class="tut-badge">${ICON.lock()}${esc(ui('tut_coming_soon'))}</span>` : ''}
          ${veiled ? veilHTML(quest, '', tutKey(tut), 'is-card') : ''}
        </div>
        <div class="tut-card-body">
          <h3 class="tut-card-title"><button type="button" class="tut-card-open"${openAttrs}>${mark(plain(tx(tut.title)), q)}${soon ? `<span class="tut-sr"> (${esc(ui('tut_coming_soon'))})</span>` : ''}</button></h3>
          ${desc}
          ${sectionHit}
          <div class="tut-card-meta">${metaHTML(tut, soon)}</div>
        </div>
      </article>`;
  }

  function renderGroups() {
    const box = document.getElementById('tut-groups');
    if (!box) return;
    const raw = view.query.trim();
    const q = norm(raw);
    const tuts = all();
    let shown = 0, html = '';
    [1, 2, 3].forEach(level => {
      const cards = tuts.filter(x => levelOf(x) === level).map(x => cardHTML(x, q)).filter(Boolean);
      if (!cards.length) return;
      shown += cards.length;
      html += `
        <section class="tut-level" aria-labelledby="tut-level-${level}">
          <div class="tut-level-head">
            <h3 class="tut-level-title" id="tut-level-${level}">${esc(ui('tut_level_' + level))}</h3>
            <span class="tut-level-count">${esc(countText(cards.length))}</span>
          </div>
          <div class="tut-index-grid">${cards.join('')}</div>
        </section>`;
    });
    box.innerHTML = html;
    const empty = document.getElementById('tut-search-empty');
    if (empty) {
      empty.classList.toggle('hidden', !raw || shown > 0);
      empty.textContent = raw && !shown ? ui('tut_search_empty', { q: raw }) : '';
    }
    document.getElementById('tut-search-clear')?.classList.toggle('hidden', !raw);
  }

  // ---------- Blocks ----------
  function blocksHTML(blocks, ctx) {
    return arr(blocks).map(b => blockHTML(b, ctx)).join('');
  }

  function blockHTML(b, ctx) {
    if (!b || typeof b !== 'object') return '';
    switch (b.type) {
      case 'p':
        return `<p>${inline(tx(b.text))}</p>`;
      case 'h3':
        return `<h3 class="tut-h3">${inline(tx(b.text))}</h3>`;
      case 'list': {
        const tag = b.ordered ? 'ol' : 'ul';
        return `<${tag} class="tut-list">${arr(b.items).map(i => `<li>${inline(tx(i))}</li>`).join('')}</${tag}>`;
      }
      case 'callout': {
        const kind = ['note', 'tip', 'warn'].includes(b.kind) ? b.kind : 'note';
        const title = tx(b.title) || ui('tut_callout_' + kind);
        return `<aside class="tut-callout is-${kind}">${ICON[kind]('tut-callout-ico')}<div class="tut-callout-main"><p class="tut-callout-title">${inline(title)}</p><p class="tut-callout-text">${inline(tx(b.text))}</p></div></aside>`;
      }
      case 'steps':
        return `<ol class="tut-steps">${arr(b.items).map((s, i) => `
          <li class="tut-step"><span class="tut-step-num" aria-hidden="true">${i + 1}</span><div class="tut-step-body"><p class="tut-step-title">${inline(tx(s && s.title))}</p><p class="tut-step-text">${inline(tx(s && s.text))}</p></div></li>`).join('')}</ol>`;
      case 'cards': {
        const items = arr(b.items);
        const cols = (items.length % 3 === 0 || items.length >= 5) ? 3 : 2;
        return `<div class="tut-cards cols-${cols}">${items.map(c => cardBlockHTML(c || {})).join('')}</div>`;
      }
      case 'table': {
        const head = arr(b.head), rows = arr(b.rows);
        return `<div class="tut-table-wrap"><table class="tut-table">
          ${b.caption ? `<caption>${inline(tx(b.caption))}</caption>` : ''}
          <thead><tr>${head.map(h => `<th scope="col">${inline(tx(h))}</th>`).join('')}</tr></thead>
          <tbody>${rows.map(r => `<tr>${arr(r).map((c, i) => (i === 0 ? `<th scope="row">${inline(tx(c))}</th>` : `<td>${inline(tx(c))}</td>`)).join('')}</tr>`).join('')}</tbody>
        </table></div>`;
      }
      case 'chips':
        return `<div class="tut-chips">${arr(b.items).map(c => {
          const label = esc(plain(tx(c && c.text)));
          if (c && c.glossary && linkOk('glossary', c.glossary)) return `<button type="button" class="tut-chip" data-link="glossary" data-target="${c.glossary}">${label}</button>`;
          if (c && c.tab && linkOk('tab', c.tab)) return `<button type="button" class="tut-chip" data-link="tab" data-target="${c.tab}">${label}</button>`;
          if (c && c.tutorial && linkOk('tutorial', c.tutorial)) return `<button type="button" class="tut-chip" data-link="tutorial" data-target="${c.tutorial}">${label}</button>`;
          return `<span class="tut-chip is-static">${label}</span>`;
        }).join('')}</div>`;
      case 'figure': {
        const img = zoomImg(b.img, plain(tx(b.alt)));
        if (!img) return '';
        return `<figure class="tut-figure">${img}${b.caption ? `<figcaption>${inline(tx(b.caption))}</figcaption>` : ''}</figure>`;
      }
      case 'cta': {
        const kind = ['tutorial', 'tab', 'glossary', 'frame'].find(k => b[k]);
        if (!kind || !linkOk(kind, b[kind])) return '';
        return `<p class="tut-cta-row"><button type="button" class="tut-cta" data-link="${kind}" data-target="${b[kind]}"><span>${esc(plain(tx(b.text)))}</span>${ICON.right()}</button></p>`;
      }
      case 'spoiler': {
        const quest = plain(tx(b.quest)) || '?';
        const key = blockKey(ctx.slug, b.quest);
        const open = isRevealed(key);
        return `<div class="tut-spoiler${open ? ' is-revealed' : ''}" data-spoiler="${esc(key)}">
          <p class="tut-spoiler-tag">${ICON.eye()}<span>${uiHtml('tut_spoiler_for', { quest: esc(quest) })}</span></p>
          <div class="tut-spoiler-content"${open ? '' : ' inert aria-hidden="true"'}>${blocksHTML(b.blocks, ctx)}</div>
          ${open ? '' : veilHTML(quest, ui('tut_spoiler_hint'), key, 'is-block')}
        </div>`;
      }
      default:
        return '';
    }
  }

  // Image that opens the site lightbox (full-size original) when clicked.
  function zoomImg(url, alt, pos) {
    const img = imgTag(url, Object.assign({ alt, pos: safePos(pos) }, IMG.body));
    if (!img || typeof openLightbox !== 'function') return img;
    return `<button type="button" class="tut-zoom" data-zoom aria-label="${esc(ui('tut_enlarge'))}${alt ? ': ' + esc(alt) : ''}">${img}<span class="tut-zoom-ico">${ICON.zoom()}</span></button>`;
  }

  function cardBlockHTML(c) {
    const frame = typeof c.frame === 'string' && SAFE_ID.test(c.frame) ? c.frame : null;
    const title = plain(tx(c.title));
    const link = frame && linkOk('frame', frame);
    const img = frame
      ? `<img src="assets/icons/base/${frame}.png" alt="" loading="lazy" decoding="async">`
      : imgTag(c.img, IMG.mini);
    const media = img ? `<div class="tut-mcard-media${frame ? ' is-frame' : ''}">${img}</div>` : '';
    const titleHTML = link
      ? `<button type="button" class="tut-mcard-link" data-link="frame" data-target="${frame}" title="${esc(ui('tut_open_frame'))}">${esc(title)}${ICON.right('tut-mcard-arrow')}</button>`
      : esc(title);
    const tags = arr(c.tags).length ? `<div class="tut-tags">${arr(c.tags).map(g => `<span class="tut-tag">${esc(plain(tx(g)))}</span>`).join('')}</div>` : '';
    return `<article class="tut-mcard${link ? ' is-link' : ''}">${media}<div class="tut-mcard-body"><h4 class="tut-mcard-title">${titleHTML}</h4>${tags}<p class="tut-mcard-text">${inline(tx(c.text))}</p></div></article>`;
  }

  // ---------- Detail page ----------
  function nextTutorial(tut) {
    const list = all();
    const i = list.findIndex(x => x.slug === tut.slug);
    return list.slice(i + 1).find(hasContent) || null;
  }

  function sectionNavHTML(tut, secs, i) {
    const prev = secs[i - 1], next = secs[i + 1];
    let html = '';
    if (prev) {
      html += `<button type="button" class="tut-pn is-prev" data-goto="${secId(prev, i - 1)}">${ICON.left()}<span>${esc(ui('tut_prev'))}: ${esc(plain(tx(prev.title)))}</span></button>`;
    }
    if (next) {
      html += `<button type="button" class="tut-pn is-next" data-goto="${secId(next, i + 1)}"><span>${esc(ui('tut_next'))}: ${esc(plain(tx(next.title)))}</span>${ICON.right()}</button>`;
    } else {
      const nt = nextTutorial(tut);
      html += nt
        ? `<button type="button" class="tut-pn is-next is-next-tut" data-open="${nt.slug}"><span>${esc(ui('tut_next_tutorial'))}: ${esc(plain(tx(nt.title)))}</span>${ICON.right()}</button>`
        : `<button type="button" class="tut-pn is-next" data-back><span>${esc(ui('tut_back_all'))}</span>${ICON.right()}</button>`;
    }
    return `<nav class="tut-section-nav" aria-label="${esc(ui('tut_section_nav'))}">${html}</nav>`;
  }

  function sectionHTML(tut, secs, s, i) {
    const id = secId(s, i);
    const dom = domId(tut.slug, id);
    const heroImg = s.hero ? zoomImg(s.hero.img, plain(tx(s.hero.alt)), s.hero.position) : '';
    const hero = heroImg
      ? `<figure class="tut-hero">${heroImg}${s.hero.caption ? `<figcaption>${inline(tx(s.hero.caption))}</figcaption>` : ''}</figure>`
      : '';
    // Part divider inside the first section of a part, so jumping to that section shows it.
    const part = startsPart(secs, i)
      ? `<div class="tut-part"><h2 class="tut-part-title">${esc(plain(tx(s.part)))}</h2></div>`
      : '';
    return `
      <section class="tut-section${part ? ' has-part' : ''}" id="${dom}" data-sec="${id}" aria-labelledby="${dom}-title">
        ${part}
        <header class="tut-section-head">
          <div class="tut-section-num" aria-hidden="true">${pad(i + 1)}</div>
          <div class="tut-section-title-wrap">
            <h2 class="tut-section-title" id="${dom}-title" tabindex="-1">${inline(tx(s.title))}</h2>
            ${s.lede ? `<p class="tut-section-lede">${inline(tx(s.lede))}</p>` : ''}
          </div>
        </header>
        ${hero}
        <div class="tut-body">${blocksHTML(s.blocks, { slug: tut.slug })}</div>
        ${sectionNavHTML(tut, secs, i)}
      </section>`;
  }

  function renderDetail(root, tut) {
    teardownSpy();
    view.active = null;
    view.pin = null;
    const veiled = isVeiled(tut);
    const secs = arr(tut.sections);
    const level = levelOf(tut);
    const cover = tut.cover ? imgTag(tut.cover.img, Object.assign({ cls: 'tut-page-head-img', pos: safePos(tut.cover.position) }, IMG.head)) : '';
    const tags = veiled ? '' : arr(tut.tags).slice(0, 2).map(g => `<span class="tut-tag">${esc(plain(tx(g)))}</span>`).join('');

    const tocItem = (s, i) => `
      <li><button type="button" class="tut-toc-item" data-goto="${secId(s, i)}"><span class="tut-toc-num">${pad(i + 1)}</span><span class="tut-toc-text">${esc(plain(tx(s.title)))}</span></button></li>`;
    // Sections sharing a part are wrapped in a group with the part name as a small heading.
    let toc = '';
    for (let i = 0; i < secs.length;) {
      if (!startsPart(secs, i)) { toc += tocItem(secs[i], i); i++; continue; }
      const name = esc(plain(tx(secs[i].part)));
      let items = '', j = i;
      do { items += tocItem(secs[j], j); j++; } while (j < secs.length && partKey(secs[j]) === partKey(secs[i]));
      toc += `
      <li class="tut-toc-group"><p class="tut-toc-part" aria-hidden="true">${name}</p><ol class="tut-toc-sub" aria-label="${name}">${items}</ol></li>`;
      i = j;
    }
    const first = secs[0] ? `${pad(1)} · ${plain(tx(secs[0].title))}` : '';

    const body = veiled
      ? `<div class="tut-page-veil">${veilHTML(plain(tx(tut.requires.quest)), plain(tx(tut.requires.note)) || ui('tut_locked_hint', { quest: plain(tx(tut.requires.quest)) }), tutKey(tut), 'is-page')}</div>`
      : `
        <div class="tut-shell">
          <nav class="tut-toc" id="tut-toc" aria-label="${esc(ui('tut_contents'))}">
            <button type="button" class="tut-toc-toggle" data-toc-toggle aria-expanded="false" aria-controls="tut-toc-list">
              <span class="tut-toc-toggle-label">${esc(ui('tut_contents'))}</span>
              <span class="tut-toc-toggle-cur" id="tut-toc-cur">${esc(first)}</span>
              ${ICON.chevron('tut-toc-chev')}
            </button>
            <p class="tut-toc-label">${esc(ui('tut_contents'))}</p>
            <ol class="tut-toc-list" id="tut-toc-list">${toc}</ol>
            <div class="tut-progress">
              <div class="tut-progress-bar" role="progressbar" aria-label="${esc(ui('tut_progress_label'))}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><div class="tut-progress-fill" id="tut-progress-fill"></div></div>
              <div class="tut-progress-text"><span id="tut-progress-sec">${esc(ui('tut_progress', { n: 1, total: secs.length }))}</span><span id="tut-progress-pct">0%</span></div>
            </div>
          </nav>
          <article class="tut-content" id="tut-content">${secs.map((s, i) => sectionHTML(tut, secs, s, i)).join('')}</article>
        </div>`;

    root.innerHTML = `
      <div class="tut-detail${veiled ? ' is-veiled' : ''}" id="tut-view-detail" data-slug="${tut.slug}">
        <button type="button" class="tut-back" data-back>${ICON.left()}<span>${esc(ui('tut_all'))}</span></button>
        <header class="tut-page-head${cover ? ' has-cover' : ''}">
          ${cover}
          <div class="tut-page-chips">${levelChip(level)}${tags}</div>
          <h2 class="tut-page-title" tabindex="-1">${esc(plain(tx(tut.title)))}</h2>
          ${veiled || !tut.intro ? '' : `<p class="tut-page-intro">${inline(tx(tut.intro))}</p>`}
          <div class="tut-page-meta">${metaHTML(tut, false)}</div>
        </header>
        ${body}
      </div>`;

    // Site jargon gets the shared tooltips (buttons, links and [[hl]] are skipped by it).
    if (typeof applyTermTips === 'function') {
      root.querySelectorAll('.tut-body, .tut-page-intro').forEach(el => applyTermTips(el));
    }
    if (!veiled) setupSpy();
  }

  // ---------- Scroll-spy + reading progress ----------
  function headerH() {
    const h = document.querySelector('.site-header');
    return h ? Math.round(h.getBoundingClientRect().height) : 0;
  }
  function setHeaderVar() {
    const root = $root();
    if (root) root.style.setProperty('--tut-header-h', headerH() + 'px');
  }
  // Distance from the viewport top that sticky chrome covers.
  function scrollOffset() {
    const toc = document.getElementById('tut-toc');
    const bar = isMobile() && toc ? toc.getBoundingClientRect().height : 0;
    return headerH() + bar + 16;
  }

  function teardownSpy() {
    if (spy) { spy.disconnect(); spy = null; }
  }
  function setupSpy() {
    teardownSpy();
    const content = document.getElementById('tut-content');
    if (!content) return;
    if ('IntersectionObserver' in window) {
      // Fires whenever a section crosses the band under the sticky header (the top
      // ~40% of the viewport); updateSpy() then picks the active section.
      spy = new IntersectionObserver(scheduleUpdate, {
        rootMargin: `-${scrollOffset()}px 0px -60% 0px`,
        threshold: [0, 0.01, 1],
      });
      content.querySelectorAll(':scope > .tut-section').forEach(s => spy.observe(s));
    }
    scheduleUpdate();
  }
  function scheduleUpdate() {
    if (rafPending) return;
    rafPending = true;
    requestAnimationFrame(() => { rafPending = false; updateSpy(); });
  }
  function updateSpy() {
    const content = document.getElementById('tut-content');
    if (!content || !content.offsetParent) return;   // tab hidden or landing open
    const secs = content.querySelectorAll(':scope > .tut-section');
    if (!secs.length) return;
    const off = scrollOffset() + 24;
    const doc = document.documentElement;
    const atBottom = window.innerHeight + window.scrollY >= doc.scrollHeight - 4;
    const r = content.getBoundingClientRect();
    if (view.pin && performance.now() < view.pinUntil) {
      setActive(view.pin);   // smooth scroll to a clicked section still running
    } else {
      view.pin = null;
      let active = secs[0];
      secs.forEach(s => { if (s.getBoundingClientRect().top <= off) active = s; });
      // A short last section never reaches the header line: once the article end is on
      // screen, it counts as active if its heading is in the upper part of the viewport.
      const last = secs[secs.length - 1];
      if ((atBottom || r.bottom <= window.innerHeight + 2) && last.getBoundingClientRect().top < window.innerHeight * 0.6) active = last;
      setActive(active.dataset.sec);
    }

    // Reading progress: 0 when the article top reaches the sticky header, 1 when its
    // bottom reaches the viewport bottom (or the page cannot scroll further).
    const start = r.top + window.scrollY - off;
    const end = r.bottom + window.scrollY - window.innerHeight;
    let p = end > start ? (window.scrollY - start) / (end - start) : 1;
    p = atBottom ? 1 : Math.min(1, Math.max(0, p));
    const pct = Math.round(p * 100);
    const fill = document.getElementById('tut-progress-fill');
    if (fill) {
      fill.style.transform = `scaleX(${p.toFixed(4)})`;
      fill.parentElement.setAttribute('aria-valuenow', String(pct));
    }
    const pctEl = document.getElementById('tut-progress-pct');
    if (pctEl) pctEl.textContent = pct + '%';
  }

  function setActive(id) {
    if (!id || view.active === id) return;
    view.active = id;
    const items = [...document.querySelectorAll('#tut-toc-list .tut-toc-item')];
    const idx = Math.max(0, items.findIndex(it => it.dataset.goto === id));
    items.forEach((it, i) => {
      it.classList.toggle('is-active', i === idx);
      it.classList.toggle('is-done', i < idx);
      if (i === idx) it.setAttribute('aria-current', 'location'); else it.removeAttribute('aria-current');
    });
    const item = items[idx];
    const title = item ? item.querySelector('.tut-toc-text').textContent : '';
    const cur = document.getElementById('tut-toc-cur');
    if (cur) cur.textContent = `${pad(idx + 1)} · ${title}`;
    const sec = document.getElementById('tut-progress-sec');
    if (sec) sec.textContent = ui('tut_progress', { n: idx + 1, total: items.length });
    // Keep the active entry visible when the desktop rail itself scrolls.
    const rail = document.getElementById('tut-toc');
    if (item && rail && !isMobile() && rail.scrollHeight > rail.clientHeight) {
      const top = item.offsetTop - rail.offsetTop;
      if (top < rail.scrollTop + 40 || top > rail.scrollTop + rail.clientHeight - 80) {
        rail.scrollTop = Math.max(0, top - rail.clientHeight / 3);
      }
    }
  }

  function setTocOpen(open) {
    const toc = document.getElementById('tut-toc');
    if (!toc) return;
    toc.classList.toggle('is-open', open);
    toc.querySelector('.tut-toc-toggle')?.setAttribute('aria-expanded', open ? 'true' : 'false');
  }

  function goToSection(id, user) {
    const tut = find(view.slug);
    if (!tut) return;
    const el = document.getElementById(domId(tut.slug, id));
    if (!el) return;
    setTocOpen(false);
    el.style.scrollMarginTop = scrollOffset() + 'px';
    const smooth = user && !reduceMotion();
    // Keep the clicked entry highlighted while the smooth scroll passes other sections;
    // released on scrollend (or after 1.6 s where scrollend is not supported).
    view.pin = smooth ? id : null;
    view.pinUntil = performance.now() + 1600;
    el.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto', block: 'start' });
    setActive(id);
    if (user) el.querySelector('.tut-section-title')?.focus({ preventScroll: true });
  }

  // ---------- Router glue (prod only: pushPath/pathFromState come from the
  // router that scripts/_sync_to_main.py injects into js/app.js) ----------
  function syncPath() {
    if (typeof pushPath !== 'function' || typeof state === 'undefined' || state.tab !== 'tutorials') return;
    if (typeof pathFromState === 'function' && pathFromState() === window.location.pathname) return;
    pushPath();
  }
  function followLink(kind, target) {
    if (!linkOk(kind, target)) return;
    if (kind === 'tutorial') {
      // A tutorial with `requires` still opens on its spoiler veil.
      const m = TUT_TARGET.exec(target);
      if (m[1] === view.slug && m[2] && document.getElementById(domId(m[1], m[2]))) goToSection(m[2], true);
      else openTutorial(m[1], m[2] || null, { user: true });
    } else if (kind === 'glossary') {
      if (typeof goToGlossarySection === 'function') goToGlossarySection(target);
      if (typeof pushPath === 'function') pushPath();
    } else if (kind === 'tab') {
      if (typeof selectTab === 'function') selectTab(target);
      if (typeof pushPath === 'function') pushPath();
      window.scrollTo({ top: 0, behavior: 'auto' });
    } else if (kind === 'frame') {
      if (typeof state !== 'undefined' && state.warframe === target) {
        // selectWarframe() toggles, so an already-open frame just needs the tab.
        if (typeof selectTab === 'function') selectTab('archetypes');
        if (typeof pushPath === 'function') pushPath();
        requestAnimationFrame(() => document.getElementById('warframe-detail')?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
      } else if (typeof goToArchetype === 'function') {
        goToArchetype(target);   // pushes the path itself in prod
      }
    }
  }

  // ---------- Public entry points ----------
  function renderTutorials() {
    const root = $root();
    if (!root) return;
    bind(root);
    setHeaderVar();
    const tut = view.slug ? find(view.slug) : null;
    if (hasContent(tut)) {
      const visible = !!root.offsetParent;
      const y = window.scrollY;
      renderDetail(root, tut);
      if (visible) window.scrollTo(0, y);
    } else {
      view.slug = null;
      renderIndex(root);
    }
  }

  function openTutorial(slug, sectionId, opts) {
    const root = $root();
    if (!root) return false;
    const tut = find(slug);
    if (!hasContent(tut)) { showTutorialIndex(opts); return false; }
    bind(root);
    if (!view.slug) view.indexScroll = window.scrollY;
    view.slug = tut.slug;
    if (typeof state !== 'undefined' && state.tab !== 'tutorials' && typeof selectTab === 'function') selectTab('tutorials');
    setHeaderVar();
    renderDetail(root, tut);
    const target = typeof sectionId === 'string' && SAFE_ID.test(sectionId) && document.getElementById(domId(tut.slug, sectionId));
    if (target) requestAnimationFrame(() => goToSection(sectionId, false));
    else window.scrollTo({ top: 0, behavior: 'auto' });
    if (opts && opts.user) root.querySelector('.tut-page-title')?.focus({ preventScroll: true });
    syncPath();
    return true;
  }

  function showTutorialIndex(opts) {
    const root = $root();
    if (!root) return;
    bind(root);
    const from = view.slug;
    view.slug = null;
    view.active = null;
    teardownSpy();
    renderIndex(root);
    if (root.offsetParent) window.scrollTo({ top: from ? view.indexScroll : 0, behavior: 'auto' });
    if (opts && opts.user && from) root.querySelector(`.tut-card-open[data-open="${from}"]`)?.focus({ preventScroll: true });
    if (!(opts && opts.silent)) syncPath();
  }

  // ---------- Reveal ----------
  function reveal(key) {
    if (!key) return;
    remember(key);
    if (key.startsWith('tut:')) {
      // Whole-tutorial veil (card or page): re-render the current view.
      const y = window.scrollY;
      renderTutorials();
      window.scrollTo(0, y);
      const tut = view.slug && find(view.slug);
      if (tut) $root()?.querySelector('.tut-page-title')?.focus({ preventScroll: true });
      else $root()?.querySelector(`.tut-card-open[data-open="${key.slice(4)}"]`)?.focus({ preventScroll: true });
      return;
    }
    let firstContent = null;
    document.querySelectorAll('#' + ROOT_ID + ' .tut-spoiler').forEach(sp => {
      if (sp.dataset.spoiler !== key) return;
      sp.classList.add('is-revealed');
      sp.querySelector('.tut-veil')?.remove();
      const c = sp.querySelector('.tut-spoiler-content');
      if (c) {
        c.removeAttribute('inert');
        c.removeAttribute('aria-hidden');
        if (!firstContent) firstContent = c;
      }
    });
    if (firstContent) {
      firstContent.setAttribute('tabindex', '-1');
      firstContent.focus({ preventScroll: true });
    }
    scheduleUpdate();
  }

  // ---------- Events (delegated on the mount point, bound once) ----------
  function onClick(e) {
    const el = e.target.closest('[data-link],[data-open],[data-back],[data-goto],[data-reveal],[data-toc-toggle],[data-zoom],[data-clear]');
    const root = $root();
    if (!el || !root || !root.contains(el) || el.disabled) return;
    if (el.tagName === 'A') {
      // Modified clicks keep the browser's own behaviour (new tab / window).
      if (e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
    }
    if (el.hasAttribute('data-reveal')) reveal(el.dataset.reveal);
    else if (el.hasAttribute('data-link')) followLink(el.dataset.link, el.dataset.target);
    else if (el.hasAttribute('data-open')) openTutorial(el.dataset.open, el.dataset.section || null, { user: true });
    else if (el.hasAttribute('data-back')) showTutorialIndex({ user: true });
    else if (el.hasAttribute('data-goto')) goToSection(el.dataset.goto, true);
    else if (el.hasAttribute('data-toc-toggle')) setTocOpen(el.getAttribute('aria-expanded') !== 'true');
    else if (el.hasAttribute('data-zoom')) {
      const img = el.querySelector('img');
      if (img && typeof openLightbox === 'function') openLightbox(img.dataset.full || img.currentSrc || img.src, img.alt);
    } else if (el.hasAttribute('data-clear')) {
      view.query = '';
      const input = document.getElementById('tut-search-input');
      if (input) { input.value = ''; input.focus(); }
      renderGroups();
    }
  }
  function onInput(e) {
    if (e.target && e.target.id === 'tut-search-input') {
      view.query = e.target.value;
      renderGroups();
    }
  }
  function onKeydown(e) {
    if (e.key !== 'Escape') return;
    if (e.target && e.target.id === 'tut-search-input' && e.target.value) {
      e.preventDefault();
      view.query = '';
      e.target.value = '';
      renderGroups();
      return;
    }
    const toc = document.getElementById('tut-toc');
    if (toc && toc.classList.contains('is-open')) {
      setTocOpen(false);
      toc.querySelector('.tut-toc-toggle')?.focus();
    }
  }
  // A thumbnail that fails falls back to the original file once.
  function onImgError(e) {
    const img = e.target;
    if (!img || img.tagName !== 'IMG' || !img.dataset.full || img.dataset.fallback) return;
    if ((img.currentSrc || img.src) === img.dataset.full) return;
    img.dataset.fallback = '1';
    img.removeAttribute('srcset');
    img.removeAttribute('sizes');
    img.src = img.dataset.full;
  }

  function bind(root) {
    if (root.dataset.bound !== '1') {
      root.dataset.bound = '1';
      root.addEventListener('click', onClick);
      root.addEventListener('input', onInput);
      root.addEventListener('keydown', onKeydown);
      root.addEventListener('error', onImgError, true);   // error does not bubble: capture
    }
    if (windowBound) return;
    windowBound = true;
    window.addEventListener('scroll', () => { if (view.slug) scheduleUpdate(); }, { passive: true });
    window.addEventListener('scrollend', () => { if (view.pin) { view.pin = null; scheduleUpdate(); } });
    // The reader taking over the scroll releases the pinned entry at once.
    ['wheel', 'touchstart', 'keydown'].forEach(ev => window.addEventListener(ev, () => { view.pin = null; }, { passive: true }));
    window.addEventListener('resize', () => {
      setHeaderVar();
      if (view.slug) { if (!isMobile()) setTocOpen(false); setupSpy(); }
    });
    // The header "Tutorials" button always lands on All tutorials, like a section home.
    // Capture phase, so this runs before app.js's own listener (selectTab, plus pushPath in
    // prod): the reset is silent here and the router then pushes a single "/tutorials".
    document.getElementById('tutorials-btn')?.addEventListener('click', () => {
      if (view.slug) showTutorialIndex({ silent: true });
    }, { capture: true });
    // Close the phone contents bar when tapping outside it.
    document.addEventListener('click', e => {
      const toc = document.getElementById('tut-toc');
      if (toc && toc.classList.contains('is-open') && !toc.contains(e.target)) setTocOpen(false);
    });
    // selectTab() only toggles `.hidden`: refresh sticky offsets and progress when the
    // tab becomes visible again.
    const tab = document.getElementById('tab-tutorials');
    if (tab && 'MutationObserver' in window) {
      new MutationObserver(() => {
        if (!tab.classList.contains('hidden')) { setHeaderVar(); if (view.slug) setupSpy(); }
      }).observe(tab, { attributes: true, attributeFilter: ['class'] });
    }
  }

  window.renderTutorials = renderTutorials;
  window.openTutorial = (slug, sectionId) => openTutorial(slug, sectionId, null);
  window.showTutorialIndex = () => showTutorialIndex(null);
  window.currentTutorialSlug = () => view.slug;

  // app.js renders us from setLocale() during boot; this covers a build without that hook.
  function boot() {
    const root = $root();
    if (root && !root.firstElementChild) renderTutorials();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
