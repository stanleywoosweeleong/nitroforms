const $ = s => document.querySelector(s);
// ---- Language: picked on first launch, remembered, changed with the header button ----
const LANGS = { zh: 'zh-Hans', en: 'en', ms: 'ms' };
const LANG_KEY = 'nitroforms-lang';
const store = {
  mem: {},
  get(k) { try { return localStorage.getItem(k); } catch { return this.mem[k] || null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch { this.mem[k] = v; } }
};
let LANG = store.get(LANG_KEY);
const FIRST_LAUNCH = !LANGS[LANG];
if (FIRST_LAUNCH) LANG = 'zh';
const T = () => I18N[LANG];
let currentTab = 'tree';

function applyStatic() {
  const t = T(), u = t.ui;
  document.documentElement.lang = LANGS[LANG];
  document.title = t.title;
  document.querySelector('meta[name="description"]').setAttribute('content', t.desc);
  document.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = u[el.dataset.i18n]; });
  document.querySelectorAll('[data-i18n-html]').forEach(el => { el.innerHTML = u[el.dataset.i18nHtml]; });
  document.querySelectorAll('[data-i18n-label]').forEach(el => { el.setAttribute('aria-label', u[el.dataset.i18nLabel]); });
  $('#sizeBtn').setAttribute('aria-label', u.size);
  $('#shareBtn').setAttribute('aria-label', u.share);
  $('#lang').textContent = t.btn;
  $('#lang').setAttribute('aria-label', `${u.langBtn} (${t.btn})`);
}
function setLang(l) {
  if (!LANGS[l]) return false;
  LANG = l;
  store.set(LANG_KEY, l);            // saved even when it equals the default
  const st = snapState();
  applyStatic();
  renderTab(currentTab);
  restoreState(st);
  connectivity();
  if ($('#info').open) $('#info').close();
  if ($('#shareDlg').open) $('#shareDlg').close();
  return true;
}
function showLangPick(on) {
  $('#langpick').hidden = !on;
  document.body.classList.toggle('picking', on);
  ['header', 'main'].forEach(sel => { $(sel).inert = on; });
  if (on) $('#langpick').focus();
}
$('#langpick').addEventListener('click', e => {
  const b = e.target.closest('[data-lang]');
  if (b && setLang(b.dataset.lang)) showLangPick(false);
});
$('#lang').onclick = () => showLangPick(true);

// ---- Rendering ----
function heading(title, sub, tag) { return `<div class="section-head"><div><h2>${title.replace(/[。.]$/, '')}</h2><p>${sub}</p></div><span class="tag">${tag}</span></div>`; }
function detail(f) { const u = T().ui; return `<span class="label">${f.label}</span><h3>${f.name}</h3>${formArt(f.id)}<div class="formula">${f.formula}</div><p>${f.text}</p><div class="benefit"><h4>${u.upside}</h4><p>${f.good}</p></div><div class="risk"><h4>${u.watch}</h4><p>${f.risk}</p></div>`; }
const NARROW = () => !!(window.matchMedia && window.matchMedia('(max-width: 768px)').matches);
function cycle() {
  const t = T(), c = t.cycle, forms = t.forms;
  const flow = `<div class="flow"><div class="entry-nodes">${forms.slice(0, 2).map(f => `<button class="node" data-form="${f.id}" aria-pressed="false"><strong>${f.id === 'organic' ? c.organic : f.formula}</strong><small>${f.id === 'organic' ? c.mineral : c.hydro}</small></button>`).join('')}</div><span class="arrow" data-arrow="down" aria-hidden="true">→</span>${forms.slice(2).map((f, i) => `${i ? '<span class="arrow" data-arrow="nitrify" aria-hidden="true">→</span>' : ''}<button class="node ${i === 0 ? 'selected' : ''}" data-form="${f.id}" aria-pressed="${i === 0}"><strong>${f.formula}</strong><small>${f.name}</small></button>`).join('')}</div>`;
  const chips = `<h4>${c.exploreH}</h4><div class="processes">${t.processes.map((p, i) => `<button data-process="${i}" aria-pressed="false">${p[0]} →</button>`).join('')}</div>`;
  const card = `<article class="detail" id="detail" aria-live="polite">${detail(forms[2])}</article>`;
  // Phones: the explanation sits right under the boxes and buttons that change it, so a tap shows its result where the eye already is.
  const map = NARROW()
    ? `<div class="cycle-map"><div class="map-top"><span>${c.top1}</span><span>${c.top2}</span></div>${flow}${chips}${card}<p class="map-note">${c.note1}</p><p class="map-note">${c.note2}</p></div>`
    : `<div class="cycle-map"><div class="map-top"><span>${c.top1}</span><span>${c.top2}</span></div>${flow}<p class="map-note">${c.note1}</p>${chips}<p class="map-note">${c.note2}</p></div>${card}`;
  $('#panel').innerHTML = heading(c.h, c.sub, c.tag) + `<div class="cycle-layout">${map}</div>` + chainSection() + nh4Section() + soilScene();
  pathLight(['ammonium', 'nitrate'], ['nitrify']);
  watchAnim();
}
// Nitrogen → amino acid → peptide → protein, how the soil runs it backwards, and where fish amino acid fits.
function chainCard(i) {
  const c = T().chain, [tag, name, what, farm, todo] = c.parts[i];
  return `<span class="label">${tag}</span><h3>${name}</h3>${CHAIN_ART[i]()}<p>${what}</p><div class="benefit"><h4>${c.farmH}</h4><p>${farm}</p></div><p class="soil-do"><strong>${T().soil.do}</strong> ${todo}</p>`;
}
function chainSection() {
  const c = T().chain;
  const chips = `<h4 class="chain-tap">${c.tap}</h4><div class="processes chain-chips">${c.parts.map((p, i) => `<button type="button" data-chain="${i}" aria-pressed="${i === 0}" class="${i === 0 ? 'active' : ''}">${p[1]}</button>`).join('')}</div>`;
  return `<section class="chain" aria-labelledby="chain-h"><h2 id="chain-h" class="cond-h">${c.h}</h2><p class="map-note">${c.sub}</p><div class="chain-layout"><figure class="chain-fig">${chainArt(c.alt).replace('data-part="0"', 'data-part="0" class="hl"')}</figure><div class="chain-side">${chips}<article class="detail chain-card" id="chain-card" aria-live="polite">${chainCard(0)}</article></div><p class="chain-back">${c.back}</p></div><div class="chain-folds">${foldCard(T().freeAA.h, labelArt(T().freeAA.alt), T().freeAA.text, T().freeAA.todo)}${foldCard(T().calcium.h, caArt(T().calcium.alt), T().calcium.text, T().calcium.todo, T().calcium.note)}</div></section>`;
}
// A card that folds open in place, with a picture, a few paragraphs, a Do line and a note on where the evidence comes from.
function foldCard(title, art, paras, todo, note, cls = '') {
  return `<details class="fold-card${cls ? ' ' + cls : ''}"><summary>${title}</summary><div class="fold-body">${art}${paras.map(p => `<p>${p}</p>`).join('')}${todo ? `<p class="soil-do"><strong>${T().soil.do}</strong> ${todo}</p>` : ''}${note ? `<p class="fold-note">${note}</p>` : ''}</div></details>`;
}
// Ammonium harm to roots: two animated scenes, plain points, what to do, and an expert fold.
function nh4Section() {
  const n = T().nh4;
  return `<section class="nh4" aria-labelledby="nh4-h"><h2 id="nh4-h" class="cond-h">${n.h}</h2><p class="map-note">${n.sub}</p><div class="nh4-grid"><figure class="nh4-fig">${nh4RootArt(n.alt1)}<figcaption>${n.cap1}</figcaption></figure><figure class="nh4-fig">${ureaBurnArt(n.alt2)}<figcaption>${n.cap2}</figcaption></figure></div><button type="button" class="anim-toggle" aria-pressed="false"><span aria-hidden="true">❚❚</span> <span>${n.pause}</span></button><ul class="nh4-points">${n.points.map(p => `<li>${p}</li>`).join('')}</ul><div class="nh4-do">${n.todo.map(([h, x]) => `<p class="soil-do"><strong>${h}</strong> ${x}</p>`).join('')}</div><details class="fold-card"><summary>${n.moreH}</summary><div class="fold-body">${n.more.map(p => `<p>${p}</p>`).join('')}</div></details></section>`;
}
// Animations run only while on screen, and stop for good when the reader presses Pause.
let animWatch = null;
function watchAnim() {
  if (animWatch) animWatch.disconnect();
  const sec = $('.nh4');
  if (!sec || !('IntersectionObserver' in window)) return;
  animWatch = new IntersectionObserver(es => es.forEach(e => sec.classList.toggle('off', !e.isIntersecting)));
  animWatch.observe(sec);
}
// Light up the boxes and arrows a choice involves, so the diagram itself shows what changed.
const FORM_PATH = { organic: [['organic', 'ammonium'], ['down']], urea: [['urea', 'ammonium'], ['down']], ammonium: [['ammonium', 'nitrate'], ['nitrify']], nitrate: [['nitrate'], []] };
const PROCESS_PATH = [[['urea', 'ammonium'], ['down']], [['organic', 'ammonium'], ['down']], [['ammonium', 'nitrate'], ['nitrify']], [['ammonium', 'nitrate'], []], [['ammonium', 'nitrate', 'organic'], []], [['urea', 'ammonium'], []], [['nitrate'], []], [['nitrate'], []], [['ammonium'], []]];
function pathLight(nodes, arrows) {
  document.querySelectorAll('.flow .node').forEach(n => n.classList.toggle('hl', nodes.includes(n.dataset.form)));
  document.querySelectorAll('.flow .arrow').forEach(a => a.classList.toggle('hl', arrows.includes(a.dataset.arrow)));
}
let RESTORING = false;
function showDetail(html, d = $('#detail')) {
  if (!d) return;
  d.innerHTML = html;
  if (RESTORING) return;
  d.classList.remove('flash'); void d.offsetWidth; d.classList.add('flash');
  const r = d.getBoundingClientRect(), nav = $('#explore'), top = nav ? nav.getBoundingClientRect().bottom : 0;
  if (r.top < top || r.top > window.innerHeight - 120) d.scrollIntoView({ behavior: 'smooth', block: 'start' });
}
let lastNarrow = NARROW();
// Redrawing a tab (language change, width change, a filter or stage tap, coming back to a tab) must not
// lose what the reader chose: selected buttons, the open soil number, open fold cards, a paused animation,
// and the page stays where it was (the language button sits at the top, so no jump is needed there).
const KEEP_KEYS = ['chain', 'clash', 'quality', 'fruit', 'fix', 'ground'];
const tabState = {};
function foldKey(d, i) { const c = d.closest('.fert-card'); return c ? 'fert:' + c.dataset.fert : 'd' + i; }
function snapState() {
  const q = s => document.querySelector(s), st = { sel: {} };
  st.form = q('[data-form].selected')?.dataset.form; st.proc = q('[data-process].active')?.dataset.process;
  KEEP_KEYS.forEach(k => { const b = q(`[data-${k}].active`); if (b) st.sel[k] = b.dataset[k]; });
  st.soil = typeof soilOpen !== 'undefined' ? soilOpen : null; st.paused = !!q('.nh4.paused');
  st.open = {}; let n = 0; document.querySelectorAll('#panel details').forEach(d => { const k = foldKey(d, d.closest('.fert-card') ? 0 : n++); st.open[k] = d.open; });
  return st;
}
function restoreState(st) {
  if (!st) return;
  const q = s => document.querySelector(s);
  RESTORING = true;
  try {
    const tap = s => { const e = q(s); if (e && !e.classList.contains('active')) e.dispatchEvent(new MouseEvent('click', { bubbles: true })); };
    if (st.proc !== undefined) tap(`[data-process="${st.proc}"]`); else if (st.form && !q(`[data-form="${st.form}"].selected`)) q(`[data-form="${st.form}"]`)?.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    KEEP_KEYS.forEach(k => { if (st.sel[k] !== undefined) tap(`[data-${k}="${st.sel[k]}"]`); });
    if (st.soil && typeof soilShow === 'function') soilShow(st.soil);
    let n = 0; document.querySelectorAll('#panel details').forEach(d => { const k = foldKey(d, d.closest('.fert-card') ? 0 : n++); if (k in st.open) d.open = st.open[k]; });
    if (st.paused && !q('.nh4.paused')) q('.anim-toggle')?.dispatchEvent(new MouseEvent('click', { bubbles: true }));
  } finally { RESTORING = false; }
}
function keepState(redraw) { const st = snapState(); redraw(); restoreState(st); }
window.addEventListener('resize', () => { const n = NARROW(); if (n !== lastNarrow) { lastNarrow = n; if (currentTab === 'cycle') keepState(cycle); if (currentTab === 'lab') lab(); } });
const TYPE_KEYS = ['All', 'Straight', 'Compound', 'Slow', 'Organic'];
function clashCard(i) {
  const c = T().clash, [name, pill, soil, tank, fine] = c.forms[i];
  const item = (x, tag, cls) => `<li class="clash-item ${cls}">${pairArt(x[0], x[1], x[2])}<div><span class="clash-tag ${cls}">${tag}</span><p>${x[4]}</p><p class="soil-do"><strong>${T().soil.do}</strong> ${x[5]}</p></div></li>`;
  const soilL = soil.length ? `<ul class="clash-list">${soil.map(x => item(x, c.ev[x[3]], 'ev-' + x[3])).join('')}</ul>` : `<p class="clash-none">${c.noSoil}</p>`;
  const tankL = tank.length ? `<ul class="clash-list">${tank.map(x => item(x, c.sev[x[3]], 'sev-' + x[3])).join('')}</ul>` : `<p class="clash-none">${c.noTank}</p>`;
  const fineL = fine.length ? `<h4>${c.fineH}</h4><ul class="clash-list">${fine.map(x => `<li class="clash-item fine">${pairArt('ok', x[0], x[1])}<div><p>${x[2]}</p></div></li>`).join('')}</ul>` : '';
  return `<span class="label">${pill}</span><h3>${name}</h3><h4>${c.soilH}</h4>${soilL}<h4>${c.tankH}</h4>${tankL}${fineL}`;
}
function clashSection() {
  const c = T().clash;
  return `<section class="clash" aria-labelledby="clash-h"><h2 id="clash-h" class="cond-h">${c.h}</h2><p class="map-note">${c.sub}</p><figure class="clash-fig">${clashArt(c.alt)}</figure><h4 class="chain-tap">${c.tap}</h4><div class="processes clash-chips">${c.forms.map((f, i) => `<button type="button" data-clash="${i}" aria-pressed="${i === 0}" class="${i === 0 ? 'active' : ''}">${f[0]}</button>`).join('')}</div><article class="detail clash-card" id="clash-card" aria-live="polite">${clashCard(0)}</article><p class="clash-jar"><strong>${T().soil.do}</strong> ${c.jar}</p><p class="map-note">${c.durian}</p></section>`;
}
let lastFilter = 'All', lastStage = 0;
function renderForms(filter = lastFilter) {
  lastFilter = filter;
  const t = T(), f = t.formsTab;
  $('#panel').innerHTML = heading(f.h, f.sub, f.tag) + `<figure class="place-fig"><figcaption class="place-h">${f.placeH}</figcaption><div class="place-grid">${['ring', 'heap', 'dry', 'flood'].map((k, i) => `<div class="place-item">${placeArt(k)}<p>${f.place[i]}</p></div>`).join('')}</div></figure>${foldCard(T().mulch.h, mulchArt(T().mulch.alt), T().mulch.text, T().mulch.todo, T().mulch.note)}<div class="chips" aria-label="${f.filter}">${TYPE_KEYS.map(k => `<button data-filter="${k}" aria-pressed="${k === filter}" class="${k === filter ? 'active' : ''}">${t.types[k]}</button>`).join('')}</div><div class="cards">${t.fertilizers.filter(x => filter === 'All' || x[2] === filter).map(x => `<article class="card fert-card" data-fert="${t.fertilizers.indexOf(x)}"><div class="card-top">${fertIcon(x[8])}<div><span class="formula">${x[1]}</span><span class="tag">${t.types[x[2]]}</span></div></div><h3>${x[0]}</h3><span class="label">${x[3]}</span><div class="speed-row">${speedMeter(x[7])}<span>${f.speedL}: <b>${f.speeds[x[7]]}</b></span></div><div class="benefit"><h4>${f.choose}</h4><p>${x[5]}</p></div><details class="more"${WIDE() ? ' open' : ''}><summary>${f.more}</summary><p>${x[4]}</p><div class="risk"><h4>${t.ui.watch}</h4><p>${x[6]}</p></div></details></article>`).join('')}</div><p class="map-note">${f.note}</p>${clashSection()}`;
}

// ---- My tree today: tap the tree's age, stage, ground and weather; get one answer ----
// Rules (each sourced line sits in lang-*.js tree): young-tree doses = Malaysian DOA durian package 2012,
// table 9, split into equal doses; bearing-tree doses = the calendar stages (Thai DOA OARD8 programme);
// no nitrogen from week 10 (corrected durian card); weather and ground only change when and how.
// Nothing is chosen at first, so no answer shows until every row is answered.
const treePick = {};
const TREE_SOURCE_URLS = [
  'https://www.doa.gov.my/doa/resources/aktiviti_sumber/sumber_awam/penerbitan/pakej_teknologi/buah/pt_durian_2012.pdf',
  'https://doa.go.th/oard8/wp-content/uploads/2020/09/%E0%B8%81%E0%B8%B2%E0%B8%A3%E0%B8%9C%E0%B8%A5%E0%B8%B4%E0%B8%95%E0%B8%97%E0%B8%B8%E0%B9%80%E0%B8%A3%E0%B8%B5%E0%B8%A2%E0%B8%99%E0%B8%A0%E0%B8%B2%E0%B8%84%E0%B9%83%E0%B8%95%E0%B9%89%E0%B8%95%E0%B8%AD%E0%B8%99%E0%B8%A5%E0%B9%88%E0%B8%B2%E0%B8%87n.pdf',
  'https://khuyennong.lamdong.gov.vn/UpLoaded/files/2025/STHDKT%20canh%20tac%20sau%20rieng.pdf',
  'https://coa.ctu.edu.vn/images/upload/Cacbomon/BVTV/hoithao/Ton-vn-ti-liu-Hi-tho-SU-RING-30-4-2024.pdf',
  'https://aarsb.com.my/fertilizer-management-nutrient-losses',
  'https://tot.mpob.gov.my/files/2020/02/TT-348.pdf',
  'https://libmast.utm.my/Record/upm.eprints-2907/Description',
  'https://doaj.org/article/f4e1eb80c3924802a92fbb9c216843a8',
  'https://rspo.org/wp-content/uploads/3-fertiliser-and-nutrient-management-for-peat.pdf',
  'https://ap.fftc.org.tw/node/3178',
  'https://agris.fao.org/search/en/records/65df0d9a63b8185d9caa7c42',
  'https://pmc.ncbi.nlm.nih.gov/articles/PMC11785592',
  'https://hortsense.cahnrs.wsu.edu/fact-sheet/common-cultural-fertilizer-burn/',
  'https://www.nue.okstate.edu/Ammonia_Loss/Management.pdf',
  'https://teagasc.ie/news--events/daily/lime-the-forgotten-fertiliser/',
  'https://ask.ifas.ufl.edu/MG216',
  'https://localcontent.library.uitm.edu.my/18175/',
  'http://www.itfnet.org/gfruit/Templates%20English/durian.harv.post.htm'
];
const YOUNG_AGES = ['y1', 'y2', 'y3', 'y4', 'y5', 'y6', 'y7', 'y8'];
// From year 5 the Malaysian DOA package (2012, table 9) gives 12:12:17:2 by age, 4 times a year.
const MY_AGES = ['y5', 'y6', 'y7', 'y8'];
// Which rows still need an answer, in order.
function treeMissing(p) {
  const need = ['age'];
  if (MY_AGES.includes(p.age)) { need.push('stage'); if (p.stage === 'two') need.push('keep'); }
  need.push('ground', 'weather');
  return need.filter(k => !p[k]);
}
// The rule table. Returns null until every needed row is answered.
// Bearing trees follow the Malaysian amounts by age at its four times (2 months before flowering,
// 1 month after bloom, 40–45 days before harvest, after harvest), with no nitrogen from week 10,
// plus one potassium-only step from the Thai guide (0-0-50 in weeks 10–11).
function decide(p) {
  if (treeMissing(p).length) return null;
  const r = T().tree, st = T().stages, why = [], notes = [], src = new Set();
  let v = 'feed', what, much;
  const i = YOUNG_AGES.indexOf(p.age);
  if (i < 4 || p.stage === 'young') {
    what = `${r.youngWhat.replace('{m}', i === 0 ? 2 : 3)} ${r.young[i][0]}.`; much = r.young[i][1]; why.push(r.youngWhy); src.add(0);
    if (i === 0) { notes.push(r.youngFirst); src.add(2); }
    if (i === 3) notes.push(r.youngNext);
    if (i >= 4) notes.push(r.notBearing);
  } else {
    // yearly kg in table 9 for year 5, 6, 7 and 8 on; 0-0-50 is the low end for the smaller trees.
    const dose = r.myMuch.replace('{d}', r.dose[i]), late = r.late.replace('{k}', r.kDose[i]), between = r.between.replace('{y}', [4, 5, 6, 9][i - 4]);
    src.add(0);
    if (p.stage === 'harvest') { what = r.myHarvest; much = dose; why.push(st[0][3]); notes.push(between); }
    if (p.stage === 'flush') { v = 'due'; what = r.myFlush; much = dose; why.push(st[1][3]); notes.push(between); }
    if (p.stage === 'pre') { v = 'none'; what = r.myPre; why.push(st[2][3]); notes.push(between); }
    if (p.stage === 'flower') { v = 'none'; what = r.myFlower; why.push(st[3][3]); notes.push(between); }
    if (p.stage === 'early') { v = 'due'; what = r.myEarly; much = dose; why.push(st[4][3]); notes.push(r.flushing, between); }
    if (p.stage === 'mid') { v = 'due'; what = r.myMid; much = dose; why.push(r.myMidWhy); notes.push(r.flushing, between); src.add(3); src.add(16); src.add(17); }
    if (p.stage === 'late') { v = 'stop'; what = r.lateWhat; much = late; why.push(r.lateWhy); notes.push(r.lowEnd); src.add(1); src.add(3); }
    if (p.stage === 'two' && p.keep === 'older') { v = 'stop'; what = r.olderWhat; much = late; why.push(r.olderWhy, r.lateWhy); notes.push(r.keepRule, r.lowEnd); src.add(2); src.add(1); }
    if (p.stage === 'two' && p.keep === 'younger') { v = 'due'; what = r.youngerWhat; much = r.youngerMuch.replace('{d}', r.dose[i]); why.push(r.youngerWhy); notes.push(r.youngerCost, between, r.keepRule); src.add(2); }
    if (p.stage === 'pre' && p.weather === 'dry') { v = 'wait'; what = r.preDry; notes.push(r.preDryNext); src.add(1); }
    notes.push(r.prog);
  }
  if (i === 7) notes.push(r.over20);
  if (v === 'feed' || v === 'due') {
    if (p.weather === 'heavy') { v = 'wait'; why.unshift(r.heavy); src.add(4); }
    else if (p.weather === 'soaked') { v = 'wait'; why.unshift(r.soaked); src.add(10); }
    else if (p.weather === 'dry') { v = 'water'; why.unshift(r.dry); src.add(6); src.add(13); }
  } else if (v === 'stop') {
    if (p.weather === 'heavy') notes.push(r.stopRain);
    if (p.weather === 'soaked') notes.push(r.stopSoaked);
    if (p.weather === 'dry') notes.push(r.stopDry);
  } else if (v === 'none') {
    // Nothing to feed, but the water still matters.
    if (p.weather === 'soaked') notes.unshift(r.noneSoaked);
    if (p.weather === 'dry' && p.stage === 'flower') { notes.unshift(r.flowerDry); src.add(1); }
  }
  // On sand the second half must not slip into the weeks when nitrogen is held back.
  if (p.ground === 'sand' && ['flush', 'early', 'mid', 'late', 'two'].includes(p.stage)) notes.push(r.sandFruit);
  else if (r.groundNotes[p.ground]) notes.push(r.groundNotes[p.ground]);
  if (p.ground === 'slope') { src.add(0); src.add(7); }
  if (p.ground === 'peat') src.add(8);
  if (p.ground === 'sand') src.add(9);
  if (p.ground === 'clay') src.add(10);
  const where = p.ground === 'slope' ? r.whereSlope : r.where; src.add(p.ground === 'slope' ? 0 : 2);
  // filter(Boolean): a line missing from an older language file is left out, not shown as 'undefined'.
  return { v, what, much, where, why: why.filter(Boolean), notes: notes.filter(Boolean), src: [...src].sort((x, y) => x - y) };
}
function treeInputs() {
  const r = T().tree, p = treePick;
  const row = (key, q, opts, hint = '') => `<div class="pick-group tree-row" role="group" aria-label="${q}"><span class="pick-label">${q}</span>${hint ? `<p class="tree-hint">${hint}</p>` : ''}<div class="pick-row">${Object.entries(opts).map(([k, lab]) => `<button type="button" class="pick" data-tp="${key}" data-val="${k}" aria-pressed="${p[key] === k}">${lab}</button>`).join('')}</div></div>`;
  return row('age', r.qAge, r.ages) + (MY_AGES.includes(p.age) ? row('stage', r.qStage, r.stages) : '') + (MY_AGES.includes(p.age) && p.stage === 'two' ? row('keep', r.qKeep, r.keeps, r.keepHint) : '') + row('ground', r.qGround, r.grounds) + row('weather', r.qWeather, r.weathers);
}
function treeAnswer() {
  const r = T().tree, d = decide(treePick);
  if (!d) return `<p class="tree-need">${r.need}</p>`;
  const li = a => a.map(x => `<li>${x}</li>`).join('');
  return `<div class="tree-verdict v-${d.v}">${verdictArt(d.v)}<h3>${r.verdicts[d.v]}</h3></div>
<dl class="tree-dl"><dt>${d.v === 'wait' && !(treePick.stage === 'pre' && treePick.weather === 'dry') ? r.thenL : r.whatL}</dt><dd>${d.what}</dd>${d.much ? `<dt>${r.muchL}</dt><dd>${d.much}</dd><dt>${r.whereL}</dt><dd>${d.where}</dd>` : ''}<dt>${r.whyL}</dt><dd><ul>${li(d.why)}</ul></dd>${d.notes.length ? `<dt>${r.notesL}</dt><dd><ul>${li(d.notes)}</ul></dd>` : ''}</dl>
<p class="tree-src"><strong>${r.srcL}:</strong> ${d.src.map(i => r.srcNames[i]).join('; ')}.</p>`;
}
function fixCard(i) {
  const r = T().tree, f = r.fixes[i];
  return `<h3>${f[0]}</h3>${fixArt(i)}<ol class="fix-steps">${f[1].map(x => `<li>${x}</li>`).join('')}</ol><div class="benefit"><h4>${r.whyL}</h4><p>${f[2]}</p></div><p class="tree-src"><strong>${r.srcL}:</strong> ${f[3].map(k => r.srcNames[k]).join('; ')}.</p>`;
}
function treeTab() {
  const r = T().tree;
  $('#panel').innerHTML = heading(r.h, r.sub, r.tag) + `<div class="tree-layout"><div class="tree-inputs" id="tree-inputs">${treeInputs()}</div><article class="detail tree-card" id="tree-answer" aria-live="polite">${treeAnswer()}</article></div>
<section class="fix" aria-labelledby="fix-h"><h2 id="fix-h" class="cond-h">${r.fixH}</h2><h4 class="chain-tap">${r.fixSub}</h4><div class="processes clash-chips">${r.fixes.map((f, i) => `<button type="button" data-fix="${i}" aria-pressed="${i === 0}" class="${i === 0 ? 'active' : ''}">${f[0]}</button>`).join('')}</div><article class="detail fix-card" id="fix-card" aria-live="polite">${fixCard(0)}</article></section>`;
}
// Young trees and two crops: two fold cards on the calendar tab.
function youngFold() {
  const y = T().young;
  const table = `<table class="young-table"><thead><tr>${y.head.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${y.rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  return foldCard(y.h, youngArt(y.alt) + table, y.text, y.todo, y.note, 'young-fold');
}
function seasonsFold() { const s = T().seasons; return foldCard(s.h, seasonArt(s.alt), s.text, s.todo, s.note); }
// Malaysian ground and rain: buttons and one card, on the soil lab tab.
function groundCard(i) {
  const g = T().ground, it = g.items[i];
  return `<h3>${it[0]}</h3>${groundArt(i)}<p><strong>${g.whatL}:</strong> ${it[1]}</p><div class="risk"><h4>${g.factL}</h4><p>${it[2]}</p></div><div class="benefit"><h4>${g.doL}</h4><p>${it[3]}</p></div><p class="tree-src"><strong>${g.srcL}:</strong> ${it[4]}</p>`;
}
function groundSection() {
  const g = T().ground;
  return `<section class="ground" aria-labelledby="ground-h"><h2 id="ground-h" class="cond-h">${g.h}</h2><p class="map-note">${g.sub}</p><h4 class="chain-tap">${g.tap}</h4><div class="processes clash-chips">${g.items.map((x, i) => `<button type="button" data-ground="${i}" aria-pressed="${i === 0}" class="${i === 0 ? 'active' : ''}">${x[0]}</button>`).join('')}</div><article class="detail ground-card" id="ground-card" aria-live="polite">${groundCard(0)}</article></section>`;
}
function growth(n = lastStage) {
  lastStage = n;
  const t = T(), g = t.growthTab, s = t.stages[n];
  $('#panel').innerHTML = heading(g.h, g.sub, g.tag) + `<p class="map-note one-prog">${g.oneProg}</p><div class="growth-layout"><div class="growth-side"><figure class="cal-figure">${calendarArt(n)}<figcaption class="cal-legend"><span class="key"><span class="key-n"></span>${g.legendN}</span><span class="key"><span class="key-k"></span>${g.legendK}</span></figcaption></figure>
<div class="stage-buttons">${t.stages.map((x, i) => `<button data-stage="${i}" class="${i === n ? 'active' : ''}" aria-pressed="${i === n}"><b>${i + 1}</b><span>${x[1]}</span></button>`).join('')}</div></div>
<div class="stage-content" aria-live="polite"><div class="stage-intro"><h3>${n + 1}. ${s[0]}</h3><p><strong>${g.when}:</strong> ${s[2]}</p><p><strong>${g.tree}:</strong> ${s[3]}</p></div>
<article class="card stage-do"><span class="label">${g.doL}</span><p class="do-big">${s[4]}</p>${bagArt(n)}<div class="benefit"><h4>${g.example}</h4><p>${s[5]}</p></div></article>
<article class="card"><span class="label">${g.little}</span><p>${s[6]}</p></article><article class="card"><span class="label">${g.much}</span><p>${s[7]}</p></article></div></div>
<div class="annual"><h3>${g.annualH}</h3><p>${g.annualP}</p></div>
<div class="growth-folds">${youngFold()}${seasonsFold()}</div>
<h2 class="cond-h">${g.leafH.replace(/[。.]$/, '')}</h2><p class="map-note">${g.leafSub}</p><div class="leaf-grid">${['ok', 'low', 'high'].map((k, i) => `<article class="leaf-card leaf-${k}">${leafArt(k)}<div><h3>${g.leaves[i][0]}</h3><p>${g.leaves[i][1]}</p></div></article>`).join('')}</div>${fruitSection()}`;
}
// Soil lab choices are tappable button groups (no dropdowns); the current picks live here.
const labPick = { source: 'urea', moisture: 'balanced', temp: 28, ph: 6.5 };
function qualityCard(i) {
  const f = T().fruitQ, [name, ev, what, todo] = f.quality[i];
  return `<h3>${name}</h3>${qualityArt(i)}<span class="clash-tag ev-${ev}">${f.ev[ev]}</span><p>${what}</p><p class="soil-do"><strong>${T().soil.do}</strong> ${todo}</p>`;
}
function fruitCard(i) {
  const f = T().fruitQ, [name, points, todo] = f.fruits[i];
  return `<div class="fruit-head">${fruitIcon(i)}<h3>${name}</h3></div><ul class="fruit-points">${points.map(p => `<li>${p}</li>`).join('')}</ul><p class="soil-do"><strong>${T().soil.do}</strong> ${todo}</p>`;
}
function fruitSection() {
  const f = T().fruitQ;
  const chips = (key, list) => `<div class="processes clash-chips">${list.map((x, i) => `<button type="button" data-${key}="${i}" aria-pressed="${i === 0}" class="${i === 0 ? 'active' : ''}">${x[0]}</button>`).join('')}</div>`;
  return `<section class="fruitq" aria-labelledby="fruitq-h"><h2 id="fruitq-h" class="cond-h">${f.h}</h2><p class="map-note">${f.sub}</p><figure class="clash-fig">${fqArt(f.alt)}</figure><div class="fq-rules"><h4>${f.rulesH}</h4><ol>${f.rules.map(r => `<li>${r}</li>`).join('')}</ol></div><h4 class="chain-tap">${f.qTap}</h4>${chips('quality', f.quality)}<article class="detail fq-card" id="quality-card" aria-live="polite">${qualityCard(0)}</article><h4 class="chain-tap">${f.fTap}</h4>${chips('fruit', f.fruits)}<article class="detail fq-card" id="fruit-card" aria-live="polite">${fruitCard(0)}</article><p class="map-note">${f.noSource}</p><p class="map-note">${f.note}</p></section>`;
}
function lab() {
  const L = T().lab;
  const group = (key, label, o) => `<div class="pick-group" role="group" aria-label="${label}"><span class="pick-label">${label}</span><div class="pick-row">${Object.entries(o).map(([k, v]) => `<button type="button" class="pick" data-lab="${key}" data-val="${k}" aria-pressed="${labPick[key] === k}">${v}</button>`).join('')}</div></div>`;
  $('#panel').innerHTML = heading(L.h, L.sub, L.tag) + (() => {
    // The picture changes with every choice, so it sits where the eye is: above the buttons on phones (and stays in view while they are used), above the result on wide screens.
    const fig = `<figure class="lab-scene" id="lab-scene" aria-hidden="true"></figure>`;
    const controls = `<div class="controls">${group('source', L.source, L.sources)}${group('moisture', L.moisture, L.moistures)}<label>${L.temp} <output id="temp-out">${labPick.temp}</output> °C<input id="temp" type="range" min="20" max="40" value="${labPick.temp}"></label><label>${L.ph} <output id="ph-out">${labPick.ph}</output><input id="ph" type="range" min="4.5" max="8.5" step="0.1" value="${labPick.ph}"></label></div>`;
    const result = `<article class="lab-result" id="lab-result" aria-live="polite"></article>`;
    return NARROW() ? `<div class="lab"><div class="lab-top">${fig}${controls}</div>${result}</div>` : `<div class="lab">${controls}<div class="lab-right">${fig}${result}</div></div>`;
  })();
  $('#panel').insertAdjacentHTML('beforeend', groundSection());
  updateLab();
}
function updateLab() {
  const L = T().lab, source = labPick.source, m = labPick.moisture, t = +$('#temp').value, p = +$('#ph').value;
  $('#temp-out').value = t; $('#ph-out').value = p.toFixed(1);
  const speed = m === 'dry' ? 'Slow' : m === 'saturated' ? 'Oxygen-limited' : t >= 25 ? 'Active' : 'Moderate';
  const risk = [], notes = [];
  if (source === 'urea') { notes.push(L.ureaHydro); risk.push(p >= 7 ? L.ureaRiskHigh : L.ureaRisk); if (m === 'dry') notes.push(L.ureaDry); }
  if (source === 'ammonium') notes.push(m === 'saturated' ? L.ammSat : L.amm);
  if (source === 'nitrate') notes.push(L.nitrate);
  if (source === 'organic') notes.push(L.organic);
  if (m === 'draining') risk.push(source === 'nitrate' ? L.drainNitrate : L.drain);
  if (m === 'saturated') risk.push(L.sat);
  if (m === 'dry') risk.push(L.dry);
  if (p < 5.5) risk.push(L.acid);
  if (!risk.length) risk.push(L.none);
  const doNow = m === 'saturated' ? L.doSat : m === 'draining' ? L.doDrain : m === 'dry' ? L.doDry : p < 5.5 ? L.doAcid
    : source === 'urea' ? (p >= 7 ? L.doUreaHigh : L.doUrea) : source === 'ammonium' ? (p >= 7 ? L.doAmmHigh : L.doAmm) : source === 'nitrate' ? L.doNitrate : L.doOrganic;
  const sc = $('#lab-scene'); if (sc) sc.innerHTML = labScene(source, m, t, p);
  $('#lab-result').innerHTML = `<span class="tag">${L.scenario}</span><h3>${L.activity} ${L.speeds[speed]}</h3><div class="meter" aria-hidden="true"><div style="width:${speed === 'Active' ? 85 : speed === 'Moderate' ? 55 : 25}%"></div></div>${notes.map(n => `<p>${n}</p>`).join('')}<div class="risk"><h4>${L.watchH}</h4>${risk.map(n => `<p>${n}</p>`).join('')}</div><div class="do-now"><h4>${L.doH}</h4><p>${doNow}</p></div><p class="map-note">${L.note}</p>`;
}
function renderTab(tab) {
  currentTab = tab;
  document.querySelectorAll('[data-tab]').forEach(x => { const on = x.dataset.tab === tab; x.classList.toggle('active', on); x.setAttribute('aria-pressed', on); });
  ({ cycle, forms: renderForms, growth, lab, tree: treeTab })[tab]();
  const nav = $('#explore'), btn = nav && nav.querySelector('.active');
  if (btn && nav.scrollWidth > nav.clientWidth) {
    const l = btn.offsetLeft - nav.offsetLeft, r = l + btn.offsetWidth;
    if (l < nav.scrollLeft) nav.scrollLeft = l - 12;
    else if (r > nav.scrollLeft + nav.clientWidth) nav.scrollLeft = r - nav.clientWidth + 28;
  }
  tabsEdge();
}
// Tapping the tab that is already open only scrolls: redrawing it would drop the reader's choices.
function openTab(tab) {
  if (tab === currentTab) return;
  tabState[currentTab] = snapState();
  renderTab(tab);
  restoreState(tabState[tab]);
}
// The big button at the top says "Explore the nitrogen cycle", so it opens that tab.
$('.hero a.primary').addEventListener('click', () => openTab('cycle'));
// The tab row fades at the right edge while more tabs are hidden there.
function tabsEdge() { const nav = $('#explore'); if (nav) nav.classList.toggle('at-end', nav.scrollLeft + nav.clientWidth >= nav.scrollWidth - 4); }
if ($('#explore')) $('#explore').addEventListener('scroll', tabsEdge, { passive: true });
window.addEventListener('resize', tabsEdge);
// After a tab is chosen far down the page, bring the start of the new content under the sticky tab bar.
function toPanelTop() {
  const nav = $('#explore'); if (!nav) return;
  if (nav.getBoundingClientRect().top <= 1) window.scrollTo({ top: $('#panel').getBoundingClientRect().top + window.scrollY - nav.offsetHeight, behavior: 'auto' });
}
// Back to top: a round ↑ button that shows once the reader is more than about a screen down the page.
// Inside the Sources box, a second one shows once its own list has scrolled.
const REDUCE = () => !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
function topBtn() { const b = $('#toTop'); if (b) b.hidden = window.scrollY < window.innerHeight * 1.2; }
let topTick = false;
window.addEventListener('scroll', () => { if (!topTick) { topTick = true; requestAnimationFrame(() => { topTick = false; topBtn(); }); } }, { passive: true });
window.addEventListener('resize', topBtn);
window.addEventListener('pageshow', topBtn);
$('#toTop').addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: REDUCE() ? 'auto' : 'smooth' });
  $('#main').setAttribute('tabindex', '-1'); $('#main').focus({ preventScroll: true });   // keyboard users start again at the top too
});
const dlgBody = $('#dialog-content'), dlgTop = $('#info .dlg-top');
dlgBody.addEventListener('scroll', () => { dlgTop.hidden = dlgBody.scrollTop < dlgBody.clientHeight * .8; }, { passive: true });
dlgTop.addEventListener('click', () => { dlgBody.scrollTo({ top: 0, behavior: REDUCE() ? 'auto' : 'smooth' }); $('#info').focus({ preventScroll: true }); });
// Open a dialog with focus on the box itself, so no focus ring sits on the close button.
function openDlg(d) { d.showModal(); d.focus({ preventScroll: true }); const b = d.querySelector('#dialog-content, .share-body'); if (b) b.scrollTop = 0; if (dlgTop) dlgTop.hidden = true; }
function showDialog(html) { $('#dialog-content').innerHTML = html; openDlg($('#info')); }
document.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  const t = T();
  if (b.dataset.tab) { openTab(b.dataset.tab); toPanelTop(); }
  if (b.dataset.form) {
    document.querySelectorAll('[data-form]').forEach(x => { x.classList.toggle('selected', x === b); x.setAttribute('aria-pressed', x === b); });
    document.querySelectorAll('[data-process]').forEach(x => { x.classList.remove('active'); x.setAttribute('aria-pressed', false); });
    const fp = FORM_PATH[b.dataset.form] || [[b.dataset.form], []]; pathLight(fp[0], fp[1]);
    showDetail(detail(t.forms.find(x => x.id === b.dataset.form)));
  }
  if (b.dataset.process !== undefined) {
    const p = t.processes[+b.dataset.process];
    document.querySelectorAll('[data-process]').forEach(x => { x.classList.toggle('active', x === b); x.setAttribute('aria-pressed', x === b); });
    document.querySelectorAll('[data-form]').forEach(x => { x.classList.remove('selected'); x.setAttribute('aria-pressed', false); });
    const pp = PROCESS_PATH[+b.dataset.process] || [[], []]; pathLight(pp[0], pp[1]);
    showDetail(`<span class="label">${t.ui.transformation}</span><h3>${p[0]}</h3>${processArt(+b.dataset.process)}<div class="formula" style="font-size:24px">${p[1]}</div><p>${p[2]}</p><div class="benefit"><h4>${t.ui.inField}</h4><p>${p[3]}</p></div>`);
  }
  for (const [key, card, el] of [['quality', qualityCard, '#quality-card'], ['fruit', fruitCard, '#fruit-card'], ['fix', fixCard, '#fix-card'], ['ground', groundCard, '#ground-card']]) {
    if (b.dataset[key] !== undefined) {
      document.querySelectorAll(`[data-${key}]`).forEach(x => { x.classList.toggle('active', x === b); x.setAttribute('aria-pressed', x === b); });
      showDetail(card(+b.dataset[key]), $(el));
    }
  }
  if (b.dataset.clash !== undefined) {
    document.querySelectorAll('[data-clash]').forEach(x => { x.classList.toggle('active', x === b); x.setAttribute('aria-pressed', x === b); });
    showDetail(clashCard(+b.dataset.clash), $('#clash-card'));
  }
  if (b.dataset.chain !== undefined) {
    const i = +b.dataset.chain;
    document.querySelectorAll('[data-chain]').forEach(x => { x.classList.toggle('active', x === b); x.setAttribute('aria-pressed', x === b); });
    document.querySelectorAll('.chain-art [data-part]').forEach(g => g.classList.toggle('hl', +g.dataset.part === i));
    showDetail(chainCard(i), $('#chain-card'));
  }
  if (b.classList.contains('anim-toggle')) {
    const sec = b.closest('.nh4'), paused = sec.classList.toggle('paused'), n = t.nh4;
    b.setAttribute('aria-pressed', paused);
    b.innerHTML = `<span aria-hidden="true">${paused ? '▶' : '❚❚'}</span> <span>${paused ? n.play : n.pause}</span>`;
  }
  if (b.dataset.filter) { keepState(() => renderForms(b.dataset.filter)); document.querySelector(`[data-filter="${b.dataset.filter}"]`).focus(); }
  if (b.dataset.tp) {
    const k = b.dataset.tp, was = !decide(treePick);
    treePick[k] = b.dataset.val;
    if (k === 'age' && !MY_AGES.includes(treePick.age)) { delete treePick.stage; delete treePick.keep; }
    if (k === 'stage' && treePick.stage !== 'two') delete treePick.keep;
    $('#tree-inputs').innerHTML = treeInputs();
    const ans = $('#tree-answer'); ans.innerHTML = treeAnswer();
    const btn = document.querySelector(`[data-tp="${k}"][data-val="${b.dataset.val}"]`); if (btn) btn.focus({ preventScroll: true });
    // When the last row is answered, bring the answer into view and flash it once.
    if (was && decide(treePick) && !RESTORING) showDetail(ans.innerHTML, ans);
  }
  if (b.dataset.lab) {
    labPick[b.dataset.lab] = b.dataset.val;
    document.querySelectorAll(`[data-lab="${b.dataset.lab}"]`).forEach(x => x.setAttribute('aria-pressed', x === b));
    updateLab();
  }
  if (b.dataset.stage !== undefined) { keepState(() => growth(+b.dataset.stage)); document.querySelector(`[data-stage="${b.dataset.stage}"]`).focus(); }
});
$('#panel').addEventListener('click', e => { const c = e.target.closest('.cal-col'); if (c) keepState(() => growth(+c.dataset.stage)); });
$('#panel').addEventListener('input', e => { if (e.target.matches('input')) { if (e.target.id === 'temp') labPick.temp = +e.target.value; if (e.target.id === 'ph') labPick.ph = +e.target.value; updateLab(); } });
$('#close-dialog').onclick = () => $('#info').close();
$('#info').addEventListener('click', e => { if (e.target === $('#info')) $('#info').close(); });
const SOURCE_URLS = [
  'https://www.fao.org/4/a0443e/a0443e03.pdf',
  'https://www.fao.org/4/y2780e/y2780e04.htm',
  'https://doa.go.th/oard8/wp-content/uploads/2020/09/%E0%B8%81%E0%B8%B2%E0%B8%A3%E0%B8%9C%E0%B8%A5%E0%B8%B4%E0%B8%95%E0%B8%97%E0%B8%B8%E0%B9%80%E0%B8%A3%E0%B8%B5%E0%B8%A2%E0%B8%99%E0%B8%A0%E0%B8%B2%E0%B8%84%E0%B9%83%E0%B8%95%E0%B9%89%E0%B8%95%E0%B8%AD%E0%B8%99%E0%B8%A5%E0%B9%88%E0%B8%B2%E0%B8%87n.pdf',
  'https://epublikasi.pertanian.go.id/pertanianpress/catalog/download/73/72/787?inline=1',
  'https://www.degruyterbrill.com/document/doi/10.1515/opag-2025-0422/html',
  'https://www3.ctahr.hawaii.edu/oc/freepubs/pdf/F_N-53.pdf',
  'https://ebook.lib.ku.ac.th/ebook27/ebook/20200042/files/basic-html/page165.html',
  'https://www.ukdr.uplb.edu.ph/journal-articles/4471/',
  'https://agris.fao.org/search/ar/records/6472266d77fd37171a72cbd6',
  'https://doa.sarawak.gov.my/web/subpage/webpage_view/127',
  'https://ipm.ucanr.edu/home-and-landscape/nitrogen-deficiency/',
  'https://ipm.ucanr.edu/home-and-landscape/nitrogen-excess/',
  'https://ask.ifas.ufl.edu/MG216',
  'https://cgspace.cgiar.org/server/api/core/bitstreams/386717c0-b971-43e3-8fe5-6648eb86a75b/content',
  'https://extension.umn.edu/nitrogen/understanding-nitrogen-soils'
];
const CHAIN_SOURCE_URLS = [
  'https://bio.libretexts.org/Bookshelves/Microbiology/Microbiology_(Boundless)/02:_Chemistry/2.05:_Organic_Compounds/2.5.04:_Amino_Acids',
  'https://www3.ctahr.hawaii.edu/oc/freepubs/pdf/sa-12.pdf',
  'https://pmc.ncbi.nlm.nih.gov/articles/PMC8316558/',
  'https://www.frontiersin.org/articles/10.3389/fpls.2017.02202/full',
  'https://www.mdpi.com/2813-0391/4/3/29',
  'https://pubmed.ncbi.nlm.nih.gov/19210725/',
  'https://research.bangor.ac.uk/portal/files/7451008/PDB612-00.pdf',
  'https://www.fao.org/4/y5022e/y5022e03.htm',
  'https://www.legislation.gov.uk/eur/2019/1009/annex/I/part/II/division/37',
  'https://nssdc.gsfc.nasa.gov/planetary/factsheet/earthfact.html'
];
const NH4_SOURCE_URLS = [
  'https://pubmed.ncbi.nlm.nih.gov/27181951/',
  'https://pmc.ncbi.nlm.nih.gov/articles/PMC11941816/',
  'https://extension.umn.edu/nitrogen/fertilizer-urea'
];
const MULCH_SOURCE_URLS = [
  'https://extension.oregonstate.edu/sites/extd8/files/documents/ec1629.pdf',
  'https://www.uvm.edu/vtvegandberry/Pubs/Wood%20Chips%20in%20Vegetable%20Production.pdf',
  'https://cropsandsoils.extension.wisc.edu/articles/ammonia-loss-from-urea-containing-fertilizers',
  'https://ipm.ucanr.edu/home-and-landscape/nitrogen-deficiency/'
];
const CLASH_SOURCE_URLS = [
  'https://pmc.ncbi.nlm.nih.gov/articles/PMC2877888',
  'https://pmc.ncbi.nlm.nih.gov/articles/PMC4597124',
  'https://www.alice.cnptia.embrapa.br/alice/bitstream/doc/1133054/1/Ammonium-Excess-Leads-to-Ca-Restrictions-2021.pdf',
  'https://ccd.uky.edu/sites/default/files/2024-12/ccd-fs-11_blossom_end_rot.pdf',
  'https://www.ontario.ca/page/bitter-pit-control-apples',
  'https://www3.ctahr.hawaii.edu/huen/hue_soilacidity.htm',
  'https://www.dpi.nsw.gov.au/agriculture/soils/guides/soil-acidity/n-acidify',
  'https://cropsandsoils.extension.wisc.edu/articles/ammonia-loss-from-urea-containing-fertilizers',
  'https://groundcover.grdc.com.au/agronomy/soil-and-nutrition/liming-a-risky-partner-for-sulfate-of-ammonia',
  'https://extension.psu.edu/sulfur-fertility-management-for-grain-and-forage-crops',
  'https://www.pda.org.uk/wp/wp-content/uploads/2021/12/potassium-and-nitrogen-interactions-pda-news-dec-21.pdf',
  'https://www.ucanr.edu/site/maintenance-microirrigation-systems/interactions-which-can-cause-precipitation',
  'https://vegcropshotline.org/article/fertilizer-compatibility/',
  'https://greenhousehort.mgcafe.uky.edu/sites/greenhousehort.ca.uky.edu/files/2022-03/Jar%20Test%20-%20Determining%20Fertilizer%20Solubility%20and%20Compatibility.pdf',
  'https://extension.psu.edu/hydroponics-systems-using-the-two-basic-equations-to-calculate-a-nutrient-solution-recipe',
  'https://api.hub.ifdc.org/server/api/core/bitstreams/904964fd-1b24-4238-81e5-624935734f75/content',
  'https://www.fertilizerseurope.com/wp-content/uploads/2019/08/Guidance_for_compatibility2.pdf',
  'https://www.rs.uky.edu/regulatory/fertilizer/handbook/EPA%20Chemical%20Advisory%20for%20AN%206-5-15.pdf',
  'https://ohioline.osu.edu/factsheet/fabe-5501',
  'https://blog-crop-news.extension.umn.edu/2020/10/should-corn-growers-consider-polymer.html',
  'https://bpb-us-e1.wpmucdn.com/blogs.cornell.edu/dist/1/7446/files/2022/08/Copper-Fungicides-Minimizing-Injury_McGrath-2022.pdf',
  'https://www.fertilizerseurope.com/wp-content/uploads/2007/08/Final-version-Storage-handling-and-transport-of-solid-fertilizers-18112015.pdf',
  'https://haifa-group.com/sites/default/files/partners_zone/Potassium-Nitrate-Technical-Grade-MSDS.pdf'
];
const FRUIT_SOURCE_URLS = [
  'https://agris.fao.org/search/en/records/647237ef53aa8c8963029cd3',
  'https://www.degruyterbrill.com/document/doi/10.1515/opag-2025-0422/html',
  'https://agris.fao.org/search/en/records/64723e4553aa8c8963031c08',
  'https://pmc.ncbi.nlm.nih.gov/articles/PMC12030457/',
  'https://mdpi.com/2073-4395/15/3/631',
  'https://agris.fao.org/search/en/records/6970dafbbd789e57df2d535b',
  'https://ishs.org/ishs-article/975_40/',
  'https://postharvest.ucdavis.edu/node/5256',
  'https://www.doa.go.th/share/attachment.php?aid=2968',
  'https://pmc.ncbi.nlm.nih.gov/articles/PMC11434751',
  'https://ishs.org/ishs-article/645_49/',
  'https://ask.ifas.ufl.edu/publication/MG216/pdf',
  'https://industry.mangoes.net.au/cmsb/uploads/amia-factsheet-template-nitrogen-v2.pdf',
  'https://daf.nt.gov.au/__data/assets/pdf_file/0009/692172/MPFN-Mango-Grower-Update-052019.pdf',
  'https://daf.nt.gov.au/__data/assets/pdf_file/0020/232913/715.pdf',
  'https://agris.fao.org/search/zh/records/64747390425ec3c088f34410',
  'https://agris.fao.org/search/en/records/64738d4ace9437aa76feda9a',
  'https://ishs.org/ishs-article/868_48/',
  'https://scielo.br/j/rbf/a/wWNLfjypzRVqMKCnBfVY9hg/?lang=en',
  'https://mail.growables.org/information/TropicalFruit/documents/PineappleCultivationHawaii.pdf',
  'https://scielo.br/j/rbcs/a/t7KFB3JKP96Hs4rTYcnMVSt/?lang=en',
  'https://revistas.usp.br/sa/en/article/view/21613',
  'https://www3.ctahr.hawaii.edu/oc/freepubs/pdf/F_N-34.pdf',
  'https://ask.ifas.ufl.edu/publication/SS426',
  'https://pmc.ncbi.nlm.nih.gov/articles/PMC6786551',
  'https://agris.fao.org/search/en/records/651198713326b8d82f6e78d7',
  'https://agris.fao.org/search/en/records/675abb270ce2cede71cf3172',
  'https://ishs.org/ishs-article/984_31/',
  'https://publish.csiro.au/AN/EA9940803',
  'https://www.alice.cnptia.embrapa.br/alice/bitstream/doc/542531/1/nitrogen.pdf',
  'https://pmc.ncbi.nlm.nih.gov/articles/PMC7937644',
  'https://crisosto.ucdavis.edu/sites/g/files/dgvnsk6166/files/inline-files/177-95-Excess-N-raises-nectarine-susceptibility.pdf',
  'https://content.ces.ncsu.edu/gray-mold-or-botrytis-rot-of-strawberry',
  'https://extension.umd.edu/resource/balancing-act-bitter-pit-management-apples',
  'https://binhdien.vn/dong-hanh-cung-nha-nong/chuong-trinh-canh-tac-thong-minh/hien-tuong-suongquot-com-trai-sau-rieng-nguyen-nhan-va-bien-phap-khac-phuc.html',
  'https://archive.lib.cmu.ac.th/full/T/2555/acc40955nh_ch2.pdf',
  'https://pmc.ncbi.nlm.nih.gov/articles/PMC13424451/',
  'https://iasvn.org/storage/uploads/files/anh-huong-cua-ty-le-phan-npk-bon-vao-thoi-ky-phat-trien-trai-den-hien-tuong-roi-loan-sinh-ly-tr-92-file.pdf',
  'https://khuyennong.lamdong.gov.vn/UpLoaded/files/2025/STHDKT%20canh%20tac%20sau%20rieng.pdf',
  'https://doa.go.th/oard8/wp-content/uploads/2020/09/%E0%B8%81%E0%B8%B2%E0%B8%A3%E0%B8%9C%E0%B8%A5%E0%B8%B4%E0%B8%95%E0%B8%97%E0%B8%B8%E0%B9%80%E0%B8%A3%E0%B8%B5%E0%B8%A2%E0%B8%99%E0%B8%A0%E0%B8%B2%E0%B8%84%E0%B9%83%E0%B8%95%E0%B9%89%E0%B8%95%E0%B8%AD%E0%B8%99%E0%B8%A5%E0%B9%88%E0%B8%B2%E0%B8%87n.pdf'
];
const LABEL_SOURCE_URLS = [
  'https://doi.org/10.3934/agrfood.2017.3.221',
  'https://sites.udel.edu/weeklycropupdate/?p=20474',
  'https://www.umass.edu/agriculture-food-environment/fruit/fact-sheets/f-119r-foliar-calcium-sprays-for-apples',
  'https://doi.org/10.17660/ActaHortic.2021.1327.25',
  'https://bnrc.springeropen.com/articles/10.1186/s42269-020-00452-3'
];
const link = (u, t) => `<a class="source-link" href="${u}" target="_blank" rel="noopener"><span>${t}</span><b aria-hidden="true">↗</b></a>`;
$('#sources').onclick = () => {
  const s = T().sources;
  showDialog(`<h2 id="dlgTitle">${s.h}</h2><p>${s.intro}</p><h3>${s.nH}</h3>${SOURCE_URLS.map((u, i) => link(u, s.links[i])).join('')}<h3>${s.chainH}</h3>${CHAIN_SOURCE_URLS.map((u, i) => link(u, s.chainLinks[i])).join('')}<h3>${s.clashH}</h3>${CLASH_SOURCE_URLS.map((u, i) => link(u, s.clashLinks[i])).join('')}<h3>${s.fruitH}</h3>${FRUIT_SOURCE_URLS.map((u, i) => link(u, s.fruitLinks[i])).join('')}<h3>${T().tree.srcH}</h3>${TREE_SOURCE_URLS.map((u, i) => link(u, T().tree.srcNames[i])).join('')}<h3>${s.labelH}</h3>${LABEL_SOURCE_URLS.map((u, i) => link(u, s.labelLinks[i])).join('')}<h3>${s.nh4H}</h3>${NH4_SOURCE_URLS.map((u, i) => link(u, s.nh4Links[i])).join('')}<h3>${s.mulchH}</h3>${MULCH_SOURCE_URLS.map((u, i) => link(u, s.mulchLinks[i])).join('')}<h3>${s.soilH}</h3>${SOIL_SOURCE_URLS.map((u, i) => link(u, T().soil.src[i])).join('')}<h3>${s.readH}</h3><p>${s.readP}</p><h3>${s.installH}</h3><p>${s.installP}</p><h3>${s.aboutH}</h3><p>${s.aboutP}</p>`);
};
// ---- Aa: three text sizes, remembered ----
const SIZE_KEY = 'nitroforms-textsize';
function applySize(n) {
  n = [0, 1, 2].includes(+n) ? +n : 0;
  document.documentElement.dataset.textsize = n;
  $('#sizeBtn').setAttribute('aria-pressed', n > 0);
  return n;
}
let textSize = applySize(store.get(SIZE_KEY));
$('#sizeBtn').onclick = () => { textSize = applySize((textSize + 1) % 3); store.set(SIZE_KEY, textSize); };

// ---- Share box (Woo Brothers standard): offline QR, WhatsApp, copy link ----
const APP_URL = 'https://stanleywoosweeleong.github.io/nitroforms/';
const shareSay = (m, err) => { const el = $('#shareStatus'); el.classList.toggle('err', !!err); el.textContent = m; };
$('#shareBtn').onclick = () => {
  const u = T().ui;
  $('#shareWa').href = 'https://wa.me/?text=' + encodeURIComponent(u.shareMsg + ' ' + APP_URL);
  let native = false; try { native = !!navigator.share && window.top === window; } catch { }
  $('#shareMore').hidden = !native; shareSay('');
  openDlg($('#shareDlg'));
};
$('#shareClose').onclick = () => $('#shareDlg').close();
$('#shareDlg').addEventListener('click', e => { if (e.target === $('#shareDlg')) $('#shareDlg').close(); });
$('#shareCopy').onclick = () => {
  const u = T().ui;
  const fallback = () => {
    const el = $('#shareUrl'); el.focus(); const r = document.createRange(); r.selectNodeContents(el); const sel = getSelection(); sel.removeAllRanges(); sel.addRange(r);
    try { if (document.execCommand('copy')) { shareSay(u.copied); return; } } catch { }
    shareSay(u.copyFail, true);
  };
  try { navigator.clipboard.writeText(APP_URL).then(() => shareSay(u.copied), fallback); } catch { fallback(); }
};
$('#shareMore').onclick = () => navigator.share({ title: document.title, text: T().ui.shareMsg, url: APP_URL }).catch(() => { });

// Only offer installation when the browser confirms it is available.
let installPrompt = null;
const standaloneMode = window.matchMedia('(display-mode: standalone)');
const fullscreenMode = window.matchMedia('(display-mode: fullscreen)');
function isInstalledWindow() {
  return standaloneMode.matches || fullscreenMode.matches || navigator.standalone === true;
}
function updateInstallButton() {
  $('#install').hidden = !installPrompt || isInstalledWindow();
}
window.addEventListener('beforeinstallprompt', event => {
  event.preventDefault();
  installPrompt = event;
  updateInstallButton();
});
window.addEventListener('appinstalled', () => {
  installPrompt = null;
  updateInstallButton();
});
standaloneMode.addEventListener('change', updateInstallButton);
fullscreenMode.addEventListener('change', updateInstallButton);
window.addEventListener('pageshow', updateInstallButton);
$('#install').onclick = async () => {
  if (!installPrompt || isInstalledWindow()) return;
  const prompt = installPrompt;
  installPrompt = null;
  updateInstallButton();
  try { await prompt.prompt(); } catch { /* The browser may withdraw eligibility. */ }
};
updateInstallButton();

function connectivity() {
  const u = T().ui, el = $('#connection');
  const text = !navigator.onLine ? u.offline : el.dataset.state === 'ready' ? u.offlineReady : el.dataset.state === 'no' ? u.offlineNo : u.online;
  // The ● in the words is drawn as a round mark of fixed size, so it sits on the same line as the text in every font.
  el.textContent = text.replace(/^●\s*/, '');
  if (/^●/.test(text)) { const d = document.createElement('span'); d.className = 'dot'; d.setAttribute('aria-hidden', 'true'); el.prepend(d); }
}
window.addEventListener('online', connectivity); window.addEventListener('offline', connectivity);
applyStatic();
renderTab(((location.hash.match(/^#tab=(cycle|forms|growth|lab|tree)$/) || [])[1]) || 'tree');
connectivity();
if (FIRST_LAUNCH) showLangPick(true);
// Must match CACHE in sw.js (tests/browser.cjs checks this).
const BUILD = 'nitroforms-v48';
function updateNote(on) {
  const n = $('#updateNote'); n.hidden = !on;
  document.body.classList.toggle('has-update', on);
  if (on) document.body.style.setProperty('--update-h', n.offsetHeight + 'px');
}
$('#updateGo').addEventListener('click', () => location.reload());
$('#updateX').addEventListener('click', () => updateNote(false));
if ('serviceWorker' in navigator) {
  // A new version finished installing. Pages already showing it need nothing; older pages get a Refresh button.
  navigator.serviceWorker.addEventListener('message', e => { if (e.data && e.data.type === 'updated' && e.data.version !== BUILD) updateNote(true); });
  navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' }).then(() => navigator.serviceWorker.ready)
    .then(() => { $('#connection').dataset.state = 'ready'; connectivity(); })
    .then(() => document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && navigator.onLine) navigator.serviceWorker.getRegistration().then(r => r && r.update()).catch(() => {}); }))
    .catch(() => { $('#connection').dataset.state = 'no'; connectivity(); });
}
