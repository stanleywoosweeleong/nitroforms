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
let currentTab = 'cycle';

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
  applyStatic();
  renderTab(currentTab);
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
  if (b && setLang(b.dataset.lang)) { showLangPick(false); window.scrollTo(0, 0); }
});
$('#lang').onclick = () => showLangPick(true);

// ---- Rendering ----
function heading(title, sub, tag) { return `<div class="section-head"><div><h2>${title}</h2><p>${sub}</p></div><span class="tag">${tag}</span></div>`; }
function detail(f) { const u = T().ui; return `<span class="label">${f.label}</span><h3>${f.name}</h3><div class="formula">${f.formula}</div><p>${f.text}</p><div class="benefit"><h4>${u.upside}</h4><p>${f.good}</p></div><div class="risk"><h4>${u.watch}</h4><p>${f.risk}</p></div>`; }
function cycle() {
  const t = T(), c = t.cycle, forms = t.forms;
  $('#panel').innerHTML = heading(c.h, c.sub, c.tag) + `<div class="cycle-layout"><div class="cycle-map"><div class="map-top"><span>${c.top1}</span><span>${c.top2}</span></div><div class="flow"><div class="entry-nodes">${forms.slice(0, 2).map(f => `<button class="node" data-form="${f.id}" aria-pressed="false"><strong>${f.id === 'organic' ? c.organic : f.formula}</strong><small>${f.id === 'organic' ? c.mineral : c.hydro}</small></button>`).join('')}</div><span class="arrow" aria-hidden="true">→</span>${forms.slice(2).map((f, i) => `${i ? '<span class="arrow" aria-hidden="true">→</span>' : ''}<button class="node ${i === 0 ? 'selected' : ''}" data-form="${f.id}" aria-pressed="${i === 0}"><strong>${f.formula}</strong><small>${f.name}</small></button>`).join('')}</div><p class="map-note">${c.note1}</p><h4>${c.exploreH}</h4><div class="processes">${t.processes.map((p, i) => `<button data-process="${i}" aria-pressed="false">${p[0]} →</button>`).join('')}</div><p class="map-note">${c.note2}</p></div><article class="detail" id="detail" aria-live="polite">${detail(forms[2])}</article></div>` + soilScene();
}
const TYPE_KEYS = ['All', 'Amide', 'Ammonium', 'Nitrate', 'Mixed', 'Organic', 'Ammonia'];
function renderForms(filter = 'All') {
  const t = T(), f = t.formsTab;
  $('#panel').innerHTML = heading(f.h, f.sub, f.tag) + `<div class="chips" aria-label="${f.filter}">${TYPE_KEYS.map(k => `<button data-filter="${k}" aria-pressed="${k === filter}" class="${k === filter ? 'active' : ''}">${t.types[k]}</button>`).join('')}</div><div class="cards">${t.fertilizers.filter(x => filter === 'All' || x[2] === filter).map(x => `<article class="card"><div class="card-top"><span class="formula">${x[3]}</span><span class="tag">${t.types[x[2]]}</span></div><h3>${x[0]}</h3><span class="label">${x[1]}</span><p>${x[4]}</p><div class="benefit"><h4>${f.bestAs}</h4><p>${x[5]}</p></div><div class="risk"><h4>${t.ui.watch}</h4><p>${x[6]}</p></div></article>`).join('')}</div><p class="map-note">${f.note}</p>`;
}
function growth(n = 0) {
  const t = T(), g = t.growthTab, s = t.stages[n];
  $('#panel').innerHTML = heading(g.h, g.sub, g.tag) + `<div class="stage-buttons">${t.stages.map((x, i) => `<button data-stage="${i}" class="${i === n ? 'active' : ''}" aria-pressed="${i === n}">0${i + 1} · ${x[1]}</button>`).join('')}</div><div class="stage-content" aria-live="polite"><div class="stage-intro"><h3>${s[0]}</h3><p>${s[2]}</p></div><article class="card"><span class="label">${g.enough}</span><h3>${g.enoughH}</h3><p>${s[3]}</p></article><article class="card"><span class="label">${g.little}</span><h3>${g.littleH}</h3><p>${s[4]}</p></article><article class="card"><span class="label">${g.much}</span><h3>${g.muchH}</h3><p>${s[5]}</p></article></div><p class="map-note"><strong>${t.ui.inTheField}</strong> ${s[6]}</p>`;
}
// Soil lab choices are tappable button groups (no dropdowns); the current picks live here.
const labPick = { source: 'urea', moisture: 'balanced' };
function lab() {
  const L = T().lab;
  const group = (key, label, o) => `<div class="pick-group" role="group" aria-label="${label}"><span class="pick-label">${label}</span><div class="pick-row">${Object.entries(o).map(([k, v]) => `<button type="button" class="pick" data-lab="${key}" data-val="${k}" aria-pressed="${labPick[key] === k}">${v}</button>`).join('')}</div></div>`;
  $('#panel').innerHTML = heading(L.h, L.sub, L.tag) + `<div class="lab"><div class="controls">${group('source', L.source, L.sources)}${group('moisture', L.moisture, L.moistures)}<label>${L.temp} <output id="temp-out">20</output> °C<input id="temp" type="range" min="5" max="35" value="20"></label><label>${L.ph} <output id="ph-out">6.5</output><input id="ph" type="range" min="4.5" max="8.5" step="0.1" value="6.5"></label></div><article class="lab-result" id="lab-result" aria-live="polite"></article></div>`;
  updateLab();
}
function updateLab() {
  const L = T().lab, source = labPick.source, m = labPick.moisture, t = +$('#temp').value, p = +$('#ph').value;
  $('#temp-out').value = t; $('#ph-out').value = p.toFixed(1);
  const speed = m === 'dry' || t < 10 ? 'Slow' : m === 'saturated' ? 'Oxygen-limited' : t >= 20 ? 'Active' : 'Moderate';
  const risk = [], notes = [];
  if (source === 'urea') { notes.push(L.ureaHydro); risk.push(p >= 7.5 && t >= 20 ? L.ureaRiskHigh : L.ureaRisk); if (m === 'dry') notes.push(L.ureaDry); }
  if (source === 'ammonium') notes.push(m === 'saturated' ? L.ammSat : L.amm);
  if (source === 'nitrate') notes.push(L.nitrate);
  if (source === 'organic') notes.push(L.organic);
  if (m === 'draining') risk.push(source === 'nitrate' ? L.drainNitrate : L.drain);
  if (m === 'saturated') risk.push(L.sat);
  if (m === 'dry') risk.push(L.dry);
  if (p < 5.5) risk.push(L.acid);
  if (t < 10) notes.push(L.cold);
  if (!risk.length) risk.push(L.none);
  $('#lab-result').innerHTML = `<span class="tag">${L.scenario}</span><h3>${L.activity} ${L.speeds[speed]}</h3><div class="meter" aria-hidden="true"><div style="width:${speed === 'Active' ? 85 : speed === 'Moderate' ? 55 : 25}%"></div></div>${notes.map(n => `<p>${n}</p>`).join('')}<div class="risk"><h4>${L.watchH}</h4>${risk.map(n => `<p>${n}</p>`).join('')}</div><p class="map-note">${L.note}</p>`;
}
function renderTab(tab) {
  currentTab = tab;
  document.querySelectorAll('[data-tab]').forEach(x => { const on = x.dataset.tab === tab; x.classList.toggle('active', on); x.setAttribute('aria-pressed', on); });
  ({ cycle, forms: renderForms, growth, lab })[tab]();
}
function showDialog(html) { $('#dialog-content').innerHTML = html; $('#info').showModal(); }
document.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  const t = T();
  if (b.dataset.tab) renderTab(b.dataset.tab);
  if (b.dataset.form) {
    document.querySelectorAll('[data-form]').forEach(x => { x.classList.toggle('selected', x === b); x.setAttribute('aria-pressed', x === b); });
    document.querySelectorAll('[data-process]').forEach(x => { x.classList.remove('active'); x.setAttribute('aria-pressed', false); });
    $('#detail').innerHTML = detail(t.forms.find(x => x.id === b.dataset.form));
  }
  if (b.dataset.process !== undefined) {
    const p = t.processes[+b.dataset.process];
    document.querySelectorAll('[data-process]').forEach(x => { x.classList.toggle('active', x === b); x.setAttribute('aria-pressed', x === b); });
    document.querySelectorAll('[data-form]').forEach(x => { x.classList.remove('selected'); x.setAttribute('aria-pressed', false); });
    $('#detail').innerHTML = `<span class="label">${t.ui.transformation}</span><h3>${p[0]}</h3><div class="formula" style="font-size:24px">${p[1]}</div><p>${p[2]}</p><div class="benefit"><h4>${t.ui.inField}</h4><p>${p[3]}</p></div>`;
  }
  if (b.dataset.filter) { renderForms(b.dataset.filter); document.querySelector(`[data-filter="${b.dataset.filter}"]`).focus(); }
  if (b.dataset.lab) {
    labPick[b.dataset.lab] = b.dataset.val;
    document.querySelectorAll(`[data-lab="${b.dataset.lab}"]`).forEach(x => x.setAttribute('aria-pressed', x === b));
    updateLab();
  }
  if (b.dataset.stage !== undefined) { growth(+b.dataset.stage); document.querySelector(`[data-stage="${b.dataset.stage}"]`).focus(); }
});
$('#panel').addEventListener('input', e => { if (e.target.matches('input')) updateLab(); });
$('#close-dialog').onclick = () => $('#info').close();
$('#info').addEventListener('click', e => { if (e.target === $('#info')) $('#info').close(); });
const SOURCE_URLS = ['https://extension.umn.edu/nitrogen/understanding-nitrogen-soils', 'https://extension.umn.edu/nitrogen/fertilizer-urea', 'https://extension.umn.edu/nitrogen', 'https://nutrientstewardship.org/'];
const link = (u, t) => `<a class="source-link" href="${u}" target="_blank" rel="noopener">${t} →</a>`;
$('#sources').onclick = () => {
  const s = T().sources;
  showDialog(`<h2>${s.h}</h2><p>${s.intro}</p>${SOURCE_URLS.map((u, i) => link(u, s.links[i])).join('')}<h3>${s.soilH}</h3>${SOIL_SOURCE_URLS.map((u, i) => link(u, T().soil.src[i])).join('')}<h3>${s.readH}</h3><p>${s.readP}</p><h3>${s.installH}</h3><p>${s.installP}</p><h3>${s.aboutH}</h3><p>${s.aboutP}</p>`);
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
  $('#shareDlg').showModal();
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
  if (!navigator.onLine) el.textContent = u.offline;
  else el.textContent = el.dataset.state === 'ready' ? u.offlineReady : el.dataset.state === 'no' ? u.offlineNo : u.online;
}
window.addEventListener('online', connectivity); window.addEventListener('offline', connectivity);
applyStatic();
renderTab('cycle');
connectivity();
if (FIRST_LAUNCH) showLangPick(true);
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' }).then(() => navigator.serviceWorker.ready)
    .then(() => { $('#connection').dataset.state = 'ready'; connectivity(); })
    .catch(() => { $('#connection').dataset.state = 'no'; connectivity(); });
}
