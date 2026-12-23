// Small teaching scenes: one picture for each nitrogen form and process, the soil-lab scene
// that follows the chosen conditions, where to put fertiliser around a tree, and the bag to buy
// at each calendar stage. No words inside the drawings, only chemical formulas, fertiliser grades
// and symbols, so they read the same in every language. Everything they show matches a sourced
// line already in the app (lang-*.js and the Sources list).

const C = { sky: '#eef3e4', soil: '#d6b68a', dot: '#a9845a', dot2: '#8c6a45', sand: '#ead9b0', sandDot: '#c7ad7a', water: '#a9cde2', wave: '#5d93b5', root: '#7a5a3a', ink: '#183f33', nh4: '#6f9a4f', no3: '#c27642', gas: '#7f8a84', n2o: '#5d93b5', paper: '#fffef8', prill: '#fffef8', prillLine: '#8b8b80', microbe: '#4f8a3c', bad: '#b8452e', good: '#3f7d3a' };
let scN = 0;
const uid = p => p + (++scN);
const narrowGlyph = ch => /[₀-₉⁰-⁹⁺⁻]/.test(ch);
function ionW(t, fs = 15) { return Math.round(16 + [...t].reduce((a, ch) => a + (narrowGlyph(ch) ? fs * .45 : ch === ' ' ? fs * .3 : fs * .62), 0)); }
function ion(x, y, t, c, fs = 15) {
  const w = ionW(t, fs), h = fs + 11;
  return `<g class="sc-ion"><rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" rx="${h / 2}" fill="${C.paper}" stroke="${c}" stroke-width="2.5"/><text x="${x}" y="${y + fs * .36}" text-anchor="middle" font-size="${fs}" font-weight="700" fill="#14261f">${t}</text></g>`;
}
const arrowDef = (id, col) => `<marker id="${id}" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 Z" fill="${col}"/></marker>`;
const arr = (d, col, id, w = 3, dash = '') => `<path d="${d}" stroke="${col}" stroke-width="${w}" fill="none" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''} marker-end="url(#${id})"/>`;
const prills = pts => pts.map(([x, y, r = 6]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${C.prill}" stroke="${C.prillLine}" stroke-width="1.6"/>`).join('');
const microbes = (pts, col = C.microbe) => pts.map(([x, y, a = 0]) => `<rect x="${x - 8}" y="${y - 3.5}" width="16" height="7" rx="3.5" fill="${col}" transform="rotate(${a} ${x} ${y})"/>`).join('');
const raindrops = (pts, len = 14) => `<g stroke="#4f86a8" stroke-width="3" stroke-linecap="round">${pts.map(([x, y]) => `<path d="M${x} ${y} l-3 ${len}"/>`).join('')}</g>`;
const sun = (x, y, r = 12) => `<g><circle cx="${x}" cy="${y}" r="${r}" fill="#e1b23a"/><g stroke="#e1b23a" stroke-width="3" stroke-linecap="round">${[0, 45, 90, 135, 180, 225, 270, 315].map(a => { const q = a * Math.PI / 180; return `<path d="M${(x + (r + 4) * Math.cos(q)).toFixed(1)} ${(y + (r + 4) * Math.sin(q)).toFixed(1)} l${(5 * Math.cos(q)).toFixed(1)} ${(5 * Math.sin(q)).toFixed(1)}"/>`; }).join('')}</g></g>`;
const wisps = (xs, y0, y1, col = C.gas) => xs.map(x => `<path d="M${x} ${y0} q-6 ${(y1 - y0) / 4} 0 ${(y1 - y0) / 2} t0 ${(y1 - y0) / 2}" stroke="${col}" stroke-width="2.6" fill="none" stroke-linecap="round"/>`).join('');
const leaf = (x, y, a, col = '#9a7a3a', s = 1) => `<ellipse cx="${x}" cy="${y}" rx="${11 * s}" ry="${4.5 * s}" fill="${col}" transform="rotate(${a} ${x} ${y})"/>`;
const badge = (x, y, ok) => `<g><circle cx="${x}" cy="${y}" r="13" fill="${ok ? C.good : C.bad}"/>${ok ? `<path d="M${x - 6} ${y} l4 5 l8 -10" stroke="#fff" stroke-width="3.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` : `<path d="M${x - 5} ${y - 5} l10 10 M${x + 5} ${y - 5} l-10 10" stroke="#fff" stroke-width="3.4" stroke-linecap="round"/>`}</g>`;
const svg = (cls, vb, body, label) => `<svg class="${cls}" viewBox="${vb}" ${label ? `role="img" aria-label="${label}"` : 'aria-hidden="true"'}>${body}</svg>`;

// Sky, topsoil and an optional lower band. Topsoil starts at y = g.
function ground(W, H, g, opt = {}) {
  const d = uid('sd'), s = uid('ss');
  const soilFill = opt.soil || C.soil;
  return `<defs><pattern id="${d}" width="16" height="16" patternUnits="userSpaceOnUse"><rect width="16" height="16" fill="${soilFill}"/><circle cx="4" cy="5" r="1.7" fill="${C.dot}"/><circle cx="12" cy="12" r="1.4" fill="${C.dot2}"/></pattern><pattern id="${s}" width="14" height="14" patternUnits="userSpaceOnUse"><rect width="14" height="14" fill="${C.sand}"/><circle cx="3" cy="4" r="1.3" fill="${C.sandDot}"/><circle cx="10" cy="10" r="1.1" fill="${C.sandDot}"/></pattern></defs>
<rect width="${W}" height="${g}" fill="${opt.sky || C.sky}"/><rect y="${g}" width="${W}" height="${H - g}" fill="url(#${opt.sand ? s : d})"/><path d="M0 ${g} H${W}" stroke="${C.dot2}" stroke-width="2"/>`;
}

// ---------- 1. Forms and processes (shown in the cycle tab's explanation card) ----------
const W1 = 320, H1 = 132, G1 = 52;
function formArt(id) {
  const a = uid('fa');
  const defs = `<defs>${arrowDef(a, C.wave)}</defs>`;
  const g = ground(W1, H1, G1);
  const scenes = {
    organic: g + `<path d="M40 ${G1} Q92 ${G1 - 34} 150 ${G1} Z" fill="#5c4632"/>${leaf(70, G1 - 8, -20, '#b08a3e')}${leaf(108, G1 - 14, 25, '#8c6a2e')}${leaf(130, G1 - 4, -8, '#c9a24a')}${leaf(195, G1 - 3, 10, '#a07a34')}${leaf(222, G1 - 4, -15, '#7f9a46')}
<g fill="#5c4632">${[[60, 70], [92, 80], [124, 74], [150, 92], [84, 104], [118, 112]].map(([x, y]) => `<rect x="${x}" y="${y}" width="9" height="6" rx="2" transform="rotate(25 ${x} ${y})"/>`).join('')}</g>${microbes([[106, 92, 20], [140, 108, -15], [70, 90, 60], [190, 100, 10], [236, 84, -25], [270, 108, 30]])}`,
    urea: g + `${raindrops([[220, 6], [244, 10], [268, 4], [292, 12]])}${prills([[60, G1 - 6], [74, G1 - 6], [88, G1 - 6], [102, G1 - 6], [67, G1 - 17], [81, G1 - 17], [95, G1 - 17], [74, G1 - 28], [88, G1 - 28], [81, G1 - 39]])}
<g><circle cx="150" cy="88" r="14" fill="${C.prill}" stroke="${C.prillLine}" stroke-width="1.6" stroke-dasharray="4 3"/><circle cx="150" cy="88" r="7" fill="${C.prill}" stroke="${C.prillLine}" stroke-width="1.6"/><g fill="#7fb1cf">${[[132, 76], [170, 80], [138, 104], [166, 102]].map(([x, y]) => `<path d="M${x} ${y - 5} q4 5 0 8 q-4 -3 0 -8 Z"/>`).join('')}</g></g>
${ion(214, 26, 'CO(NH₂)₂', C.prillLine)}`,
    ammonium: g + `${[[40, 84, 92], [150, 100, 86], [70, 116, 70]].map(([x, y, w]) => `<g><rect x="${x}" y="${y - 8}" width="${w}" height="16" rx="8" fill="#9c7a55"/><g fill="#fffef8" font-size="16" font-weight="800" text-anchor="middle">${[.2, .5, .8].map(f => `<text x="${x + w * f}" y="${y + 5}">−</text>`).join('')}</g></g>`).join('')}
${ion(86, 68, 'NH₄⁺', C.nh4)}${ion(194, 80, 'NH₄⁺', C.nh4)}${ion(260, 112, 'NH₄⁺', C.nh4)}`,
    nitrate: g + `<path d="M0 86 Q40 76 80 86 T160 86 T240 86 T320 86 L320 126 Q280 116 240 126 T160 126 T80 126 T0 126 Z" fill="${C.water}" opacity=".8"/>
${[[30, 84, 60], [210, 70, 70]].map(([x, y, w]) => `<g><rect x="${x}" y="${y - 7}" width="${w}" height="14" rx="7" fill="#9c7a55"/><g fill="#fffef8" font-size="15" font-weight="800" text-anchor="middle">${[.3, .7].map(f => `<text x="${x + w * f}" y="${y + 5}">−</text>`).join('')}</g></g>`).join('')}
${ion(120, 106, 'NO₃⁻', C.no3)}${ion(232, 108, 'NO₃⁻', C.no3)}${arr('M150 106 h40', C.wave, a, 3)}${arr('M262 108 h34', C.wave, a, 3)}`
  };
  return svg('sc-art', `0 0 ${W1} ${H1}`, defs + (scenes[id] || ''));
}

function processArt(i) {
  const a = uid('pa'), o = uid('po'), b = uid('pb'), gry = uid('pg');
  const defs = `<defs>${arrowDef(a, C.ink)}${arrowDef(o, C.no3)}${arrowDef(b, C.wave)}${arrowDef(gry, C.gas)}</defs>`;
  const g = ground(W1, H1, G1);
  const root = (d, w = 7) => `<path d="${d}" stroke="${C.root}" stroke-width="${w}" fill="none" stroke-linecap="round"/>`;
  const S = [
    // 0 hydrolysis: urea prills on moist soil + rain, dissolving, ammonium forms
    g + `${raindrops([[34, 6], [58, 12], [82, 4], [106, 10]])}${prills([[46, G1 - 6], [60, G1 - 6], [74, G1 - 6], [53, G1 - 17], [67, G1 - 17]])}
<circle cx="74" cy="92" r="14" fill="${C.prill}" stroke="${C.prillLine}" stroke-width="1.6" stroke-dasharray="4 3"/><circle cx="74" cy="92" r="6" fill="${C.prill}" stroke="${C.prillLine}" stroke-width="1.6"/>
<g fill="#7fb1cf">${[[54, 80], [94, 82], [58, 108], [92, 106]].map(([x, y]) => `<path d="M${x} ${y - 5} q4 5 0 8 q-4 -3 0 -8 Z"/>`).join('')}</g>
${ion(196, 26, 'CO(NH₂)₂', C.prillLine)}${arr('M102 92 H190', C.ink, a)}${ion(240, 92, 'NH₄⁺', C.nh4)}`,
    // 1 mineralization: leaf litter broken down by microbes into ammonium
    g + `${leaf(36, G1 - 4, -12, '#b08a3e')}${leaf(62, G1 - 6, 18, '#8c6a2e')}${leaf(90, G1 - 4, -6, '#c9a24a')}${leaf(52, G1 - 13, 30, '#a07a34')}${leaf(118, G1 - 3, 8, '#7f9a46')}
<g fill="#5c4632">${[[40, 66], [66, 74], [94, 68], [52, 88], [84, 96], [112, 84]].map(([x, y]) => `<rect x="${x}" y="${y}" width="9" height="6" rx="2" transform="rotate(25 ${x} ${y})"/>`).join('')}</g>
${microbes([[78, 84, 20], [104, 104, -15], [58, 106, 60], [126, 70, 10]])}${arr('M146 92 H196', C.ink, a)}${ion(244, 92, 'NH₄⁺', C.nh4)}`,
    // 2 nitrification: ammonium → nitrite → nitrate with microbes and air pores
    g + `${ion(42, 96, 'NH₄⁺', C.nh4)}${arr('M74 96 H110', C.ink, a)}${ion(148, 96, 'NO₂⁻', '#b5a04a')}${arr('M180 96 H216', C.ink, a)}${ion(256, 96, 'NO₃⁻', C.no3)}
${[[92, 70], [198, 70], [130, 124], [228, 124]].map(([x, y]) => `<g><circle cx="${x}" cy="${y}" r="10" fill="${C.paper}" stroke="#b9c5cc" stroke-width="1.5"/><text x="${x}" y="${y + 3.5}" text-anchor="middle" font-size="9" font-weight="700" fill="#4f86a8">O₂</text></g>`).join('')}
${microbes([[92, 114, 15], [198, 114, -20]])}${sun(290, 22, 10)}`,
    // 3 uptake: a root with root hairs taking in ammonium, nitrate and water
    g + `<path d="M0 0 L26 0 L30 ${G1} L0 ${G1} Z" fill="#6b4f35"/>${root(`M20 ${G1} Q90 ${G1 + 10} 200 ${G1 + 50} Q250 ${G1 + 66} 300 ${G1 + 70}`, 11)}
<g stroke="${C.root}" stroke-width="1.8" stroke-linecap="round">${[[120, 82, -14], [150, 90, 14], [180, 98, -12], [210, 104, 14], [240, 110, -10], [262, 114, 12], [100, 74, 12]].map(([x, y, d]) => `<path d="M${x} ${y} l${d / 3} ${d}"/><path d="M${x + 8} ${y + 2} l${-d / 3} ${-d}"/>`).join('')}</g>
${ion(104, 112, 'NH₄⁺', C.nh4)}${arr('M120 100 l10 -12', C.nh4, a)}${ion(228, 70, 'NO₃⁻', C.no3)}${arr('M222 82 l-4 14', C.no3, o)}
<g fill="#7fb1cf">${[[176, 72], [282, 96], [66, 104]].map(([x, y]) => `<path d="M${x} ${y - 6} q5 6 0 10 q-5 -4 0 -10 Z"/>`).join('')}</g>${sun(290, 22, 10)}`,
    // 4 immobilization: microbes crowd onto woody mulch and lock up ammonium
    g + `<g stroke="#c9a464" stroke-width="7" stroke-linecap="round">${[[16, G1 - 4, 120, G1 - 5], [30, G1 - 10, 146, G1 - 4], [50, G1 - 3, 136, G1 - 13]].map(([x1, y1, x2, y2]) => `<path d="M${x1} ${y1} L${x2} ${y2}"/>`).join('')}</g>
<g stroke="#a9844a" stroke-width="5" stroke-linecap="round">${[[40, 70, 100, 76], [70, 86, 130, 82]].map(([x1, y1, x2, y2]) => `<path d="M${x1} ${y1} L${x2} ${y2}"/>`).join('')}</g>
${microbes([[50, 64, 10], [74, 70, -20], [98, 66, 15], [62, 94, 40], [92, 92, -10], [116, 90, 30], [128, 72, -30], [40, 84, 70]])}
<g transform="translate(84 112)"><rect x="-9" y="-6" width="18" height="14" rx="3" fill="${C.ink}"/><path d="M-6 -6 v-5 a6 6 0 0 1 12 0 v5" stroke="${C.ink}" stroke-width="3" fill="none"/></g>
${ion(236, 86, 'NH₄⁺', C.nh4)}${arr('M206 86 H150', C.ink, a)}`,
    // 5 volatilization: urea on a hot, dry surface loses ammonia gas
    g + `${sun(282, 24, 13)}<g stroke="${C.dot2}" stroke-width="2" fill="none">${[[30, 60], [200, 58], [120, 64], [260, 62]].map(([x, y]) => `<path d="M${x} ${G1} l6 8 l-4 6 l7 9"/>`).join('')}</g>
${prills([[76, G1 - 6], [90, G1 - 6], [104, G1 - 6], [118, G1 - 6], [83, G1 - 17], [97, G1 - 17], [111, G1 - 17], [97, G1 - 28]])}
${wisps([82, 100, 118], G1 - 36, 6)}${ion(176, 22, 'NH₃ ↑', C.gas)}`,
    // 6 leaching: heavy rain on sandy soil carries nitrate below the roots
    ground(W1, H1, G1, { sand: true }) + `${raindrops([[40, 4], [80, 10], [120, 2], [160, 8], [200, 4], [240, 10], [280, 2]], 18)}
${root(`M70 ${G1} Q66 ${G1 + 20} 54 ${G1 + 34}`, 5)}${root(`M70 ${G1} Q84 ${G1 + 18} 100 ${G1 + 30}`, 5)}${root(`M200 ${G1} Q196 ${G1 + 22} 186 ${G1 + 32}`, 5)}
<path d="M0 ${G1 + 40} H${W1}" stroke="${C.root}" stroke-width="1.6" stroke-dasharray="6 5" opacity=".7"/>
${ion(140, 70, 'NO₃⁻', C.no3)}${arr(`M140 84 V${H1 - 10}`, C.no3, o, 3, '6 4')}${ion(260, 78, 'NO₃⁻', C.no3)}${arr(`M260 92 V${H1 - 8}`, C.no3, o, 3, '6 4')}`,
    // 7 denitrification: waterlogged soil turns nitrate into gases that bubble out
    g.replace(`fill="${C.sky}"`, `fill="${C.sky}"`) + `<rect y="${G1 - 18}" width="${W1}" height="18" fill="${C.water}"/><path d="M0 ${G1 - 18} q10 -4 20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0" stroke="${C.wave}" stroke-width="2" fill="none"/>
<rect y="${G1}" width="${W1}" height="${H1 - G1}" fill="${C.water}" opacity=".45"/>
${ion(70, 100, 'NO₃⁻', C.no3)}${arr('M104 100 H140', C.ink, a)}<g fill="${C.paper}" stroke="${C.wave}" stroke-width="1.8">${[[166, 104, 7], [180, 84, 6], [170, 64, 5], [186, 46, 5], [176, 30, 4]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g>
${ion(248, 24, 'N₂O, N₂ ↑', C.n2o)}${microbes([[150, 118, 10], [210, 110, -20]], '#55705a')}`,
    // 8 fixation: a legume cover crop with root nodules takes N₂ from the air
    g + `<g fill="#5f8a45">${[[40, G1 - 10], [86, G1 - 14], [134, G1 - 8], [178, G1 - 12]].map(([x, y]) => `<g><ellipse cx="${x - 9}" cy="${y}" rx="9" ry="5" transform="rotate(-25 ${x - 9} ${y})"/><ellipse cx="${x + 9}" cy="${y}" rx="9" ry="5" transform="rotate(25 ${x + 9} ${y})"/><ellipse cx="${x}" cy="${y - 8}" rx="5" ry="9"/></g>`).join('')}</g>
<path d="M20 ${G1 - 2} Q110 ${G1 - 8} 196 ${G1 - 2}" stroke="#4f7a3c" stroke-width="3" fill="none"/>
${root(`M86 ${G1} Q80 ${G1 + 30} 70 ${G1 + 62}`, 4)}${root(`M86 ${G1} Q100 ${G1 + 26} 120 ${G1 + 48}`, 4)}${root(`M178 ${G1} Q172 ${G1 + 30} 180 ${G1 + 58}`, 4)}
<g fill="#e7a3a0" stroke="#b9615c" stroke-width="1.5">${[[78, 78], [74, 100], [104, 86], [116, 98], [174, 80], [178, 102]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5.5"/>`).join('')}</g>
${ion(268, 22, 'N₂', '#6a8aa0')}${arr('M252 34 Q220 60 128 84', '#6a8aa0', b, 2.5, '6 4')}`
  ];
  return svg('sc-art', `0 0 ${W1} ${H1}`, defs + (S[i] || ''));
}

// ---------- 2. Soil lab: one scene that follows the four choices ----------
// It shows only what the lab's text says for the same choices (see updateLab in app.js).
function labScene(source, m, t, p) {
  const W = 340, H = 190, G = 74;
  const a = uid('la'), o = uid('lo'), b = uid('lb'), gry = uid('lg');
  const dry = m === 'dry', drain = m === 'draining', sat = m === 'saturated', acid = p < 5.5;
  const speed = dry ? 'slow' : sat ? 'ox' : t >= 25 ? 'active' : 'mod';
  let s = `<defs>${arrowDef(a, C.ink)}${arrowDef(o, C.no3)}${arrowDef(b, C.wave)}${arrowDef(gry, C.gas)}</defs>`;
  s += ground(W, H, G, { sand: drain, soil: dry ? '#e2c9a0' : sat ? '#b9a98c' : C.soil });
  // Thermometer: fill follows 20–40 °C.
  const f = Math.max(0, Math.min(1, (t - 20) / 20)), th = 44;
  s += `<g><rect x="14" y="8" width="12" height="${th}" rx="6" fill="#fffef8" stroke="#8a9c72" stroke-width="2"/><rect x="17" y="${8 + 3 + (th - 6) * (1 - f)}" width="6" height="${(th - 6) * f + 3}" rx="3" fill="${t >= 32 ? '#c2502e' : '#d08a3e'}"/><circle cx="20" cy="${8 + th + 4}" r="8" fill="${t >= 32 ? '#c2502e' : '#d08a3e'}" stroke="#8a9c72" stroke-width="2"/></g>`;
  if (dry || t >= 32) s += sun(W - 34, 26, 12 + (t >= 32 ? 3 : 0));
  if (drain) s += raindrops([[150, 6], [176, 12], [202, 4], [228, 10], [254, 2], [280, 8]], 18);
  if (sat) s += `<rect y="${G - 16}" width="${W}" height="16" fill="${C.water}"/><path d="M0 ${G - 16} q10 -4 20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0" stroke="${C.wave}" stroke-width="2" fill="none"/><rect y="${G}" width="${W}" height="${H - G}" fill="${C.water}" opacity=".4"/>`;
  if (dry) s += `<g stroke="${C.dot2}" stroke-width="2.2" fill="none">${[[150, 0], [214, 0], [276, 0], [100, 0]].map(([x]) => `<path d="M${x} ${G} l6 10 l-5 8 l8 12 l-4 9"/>`).join('')}</g>`;
  // Tree base and root. Acid soil: short, stubby root with dark tips. Waterlogged: dark, dying root.
  s += `<path d="M44 0 L70 0 L74 ${G} L40 ${G} Z" fill="#6b4f35"/>`;
  const rc = sat ? '#4a3a2c' : C.root;
  if (acid) {
    s += `<g stroke="${rc}" stroke-linecap="round" fill="none"><path d="M60 ${G} Q86 ${G + 22} 112 ${G + 34}" stroke-width="9"/><path d="M52 ${G} Q50 ${G + 24} 42 ${G + 42}" stroke-width="8"/></g><g fill="#2f2620">${[[114, G + 35], [42, G + 44], [92, G + 26]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5"/>`).join('')}</g>`;
  } else {
    s += `<g stroke="${rc}" stroke-linecap="round" fill="none"${sat ? ' stroke-dasharray="10 6"' : ''}><path d="M60 ${G} Q120 ${G + 30} 196 ${G + 62}" stroke-width="${dry ? 6 : 9}"/><path d="M52 ${G} Q46 ${G + 50} 40 ${H - 14}" stroke-width="${dry ? 5 : 8}"/></g>`;
    if (!sat) s += `<g stroke="${rc}" stroke-width="1.8" stroke-linecap="round">${[[110, G + 24, 12], [140, G + 38, -12], [170, G + 50, 12], [88, G + 14, -10]].map(([x, y, d]) => `<path d="M${x} ${y} l${d / 3} ${d}"/>`).join('')}</g>`;
  }
  // What sits on the surface.
  const surf = { urea: () => prills([[206, G - 6], [220, G - 6], [234, G - 6], [248, G - 6], [213, G - 17], [227, G - 17], [241, G - 17], [227, G - 28]]),
    ammonium: () => [[206, G - 6], [220, G - 6], [234, G - 6], [248, G - 6], [213, G - 17], [227, G - 17], [241, G - 17]].map(([x, y]) => `<rect x="${x - 5}" y="${y - 5}" width="10" height="10" fill="#f4f1e8" stroke="#8b8b80" stroke-width="1.5" transform="rotate(20 ${x} ${y})"/>`).join(''),
    nitrate: () => prills([[206, G - 6], [220, G - 6], [234, G - 6], [248, G - 6], [213, G - 17], [227, G - 17], [241, G - 17]]).replaceAll(C.prill, '#c9c3b5'),
    organic: () => `<path d="M196 ${G} Q228 ${G - 28} 262 ${G} Z" fill="#5c4632"/>${leaf(212, G - 8, -20, '#b08a3e', .8)}${leaf(240, G - 10, 25, '#8c6a2e', .8)}` };
  if (!sat) s += (surf[source] || surf.urea)();
  else s += `<g opacity=".75">${(surf[source] || surf.urea)().replaceAll(`${G - 6}`, `${G - 4}`)}</g>`;
  // Microbes: more when the lab says activity is higher.
  const nM = { active: 5, mod: 3, slow: 1, ox: 2 }[speed];
  s += microbes([[226, G + 30, 15], [262, G + 44, -20], [296, G + 30, 30], [244, G + 66, -10], [306, G + 70, 20]].slice(0, nM), speed === 'ox' ? '#55705a' : C.microbe);
  // Where the nitrogen goes.
  if (source === 'urea' && !sat) s += p >= 7.5 ? wisps([212, 228, 244], G - 34, 8) + ion(290, 20, 'NH₃ ↑', C.gas) : wisps([228], G - 34, 22).replace('stroke-width="2.6"', 'stroke-width="2" opacity=".55"');
  if (dry && source === 'urea') s += '';
  if (drain) s += ion(290, G + 30, 'NO₃⁻', C.no3) + arr(`M290 ${G + 44} V${H - 10}`, C.no3, o, 3, '6 4');
  if (sat) s += `<g fill="${C.paper}" stroke="${C.wave}" stroke-width="1.8">${[[280, G + 40, 6], [288, G + 20, 5], [282, G + 2, 5], [292, G - 12, 4]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g>${ion(282, 22, 'N₂O, N₂ ↑', C.n2o)}`;
  if (!dry && !sat && !acid && !drain) s += ion(150, H - 22, 'NH₄⁺', C.nh4) + arr(`M136 ${H - 34} L122 ${G + 46}`, C.nh4, a, 2.5) + ion(236, H - 18, 'NO₃⁻', C.no3) + arr(`M222 ${H - 30} L196 ${G + 66}`, C.no3, o, 2.5);
  return svg('sc-art lab-art', `0 0 ${W} ${H}`, s);
}

// ---------- 3. Where to put fertiliser around the tree ----------
// UNH Extension: spread under the drip line, 18 inches (45 cm) from the trunk; Brown 1997: most
// durian roots in the top 45 cm. Dry and waterlogged panels repeat the soil cards' "Do" lines.
function placeArt(k) {
  const W = 180, H = 130, G = 98, x0 = 90;
  let s = ground(W, H, G, { soil: k === 'dry' ? '#e2c9a0' : C.soil });
  const tree = `<path d="M${x0 - 7} ${G} L${x0 - 5} 48 L${x0 + 5} 48 L${x0 + 7} ${G} Z" fill="#6b4f35"/><ellipse cx="${x0}" cy="36" rx="72" ry="30" fill="#4f7a3c"/><ellipse cx="${x0 - 30}" cy="30" rx="26" ry="16" fill="#5f8a45"/><ellipse cx="${x0 + 26}" cy="26" rx="28" ry="15" fill="#5f8a45"/>`;
  const roots = `<g stroke="${C.root}" stroke-width="2" fill="none" stroke-linecap="round">${[[-1, 70], [1, 70], [-1, 40], [1, 40]].map(([d, r]) => `<path d="M${x0} ${G + 2} Q${x0 + d * r * .5} ${G + 10} ${x0 + d * r} ${G + 14}"/>`).join('')}</g>`;
  if (k === 'ring') {
    s += tree + roots + `<g stroke="${C.ink}" stroke-width="2" stroke-dasharray="5 4">${[x0 - 72, x0 + 72].map(x => `<path d="M${x} 40 V${G}"/>`).join('')}</g>`
      + prills([20, 30, 40, 50, 60, 120, 130, 140, 150, 160].map(x => [x, G - 4, 3.6]).concat([25, 45, 125, 145].map(x => [x, G - 10, 3.6])))
      + `<g fill="${C.ink}"><path d="M${x0 + 10} ${G - 14} H${x0 + 26}" stroke="${C.ink}" stroke-width="2"/><path d="M${x0 + 9} ${G - 14} l5 -4 v8 Z"/><path d="M${x0 + 27} ${G - 14} l-5 -4 v8 Z"/></g>` + badge(W - 18, 16, true);
  } else if (k === 'heap') {
    s += tree + roots + `<path d="M${x0 + 4} ${G} Q${x0 + 22} ${G - 30} ${x0 + 40} ${G} Z" fill="${C.prill}" stroke="${C.prillLine}" stroke-width="2"/>` + wisps([x0 + 16, x0 + 28], G - 30, G - 58) + badge(W - 18, 16, false);
  } else if (k === 'dry') {
    s += sun(26, 20, 11) + tree.replace(/#4f7a3c/, '#6f8a45') + `<g stroke="${C.dot2}" stroke-width="2" fill="none">${[24, 50, 128, 156].map(x => `<path d="M${x} ${G} l5 8 l-4 7 l6 10"/>`).join('')}</g>` + prills([[36, G - 4, 3.5], [48, G - 4, 3.5], [60, G - 4, 3.5], [120, G - 4, 3.5], [132, G - 4, 3.5], [144, G - 4, 3.5]]) + badge(W - 18, 16, false);
  } else {
    s += tree + `<rect y="${G - 12}" width="${W}" height="12" fill="${C.water}"/><path d="M0 ${G - 12} q8 -4 15 0 t15 0 t15 0 t15 0 t15 0 t15 0 t15 0 t15 0 t15 0 t15 0 t15 0 t15 0" stroke="${C.wave}" stroke-width="2" fill="none"/><rect y="${G}" width="${W}" height="${H - G}" fill="${C.water}" opacity=".4"/>` + `<g opacity=".8">${prills([[36, G - 5, 3.5], [48, G - 5, 3.5], [120, G - 5, 3.5], [132, G - 5, 3.5]])}</g>` + `<g stroke="#4a3a2c" stroke-width="2" fill="none" stroke-dasharray="4 3">${[[-1, 60], [1, 60]].map(([d, r]) => `<path d="M${x0} ${G + 2} Q${x0 + d * r * .5} ${G + 10} ${x0 + d * r} ${G + 14}"/>`).join('')}</g>` + badge(W - 18, 16, false);
  }
  return svg('sc-art place-art', `0 0 ${W} ${H}`, s);
}

// ---------- 4. The bag to buy at each calendar stage ----------
// Grades come from the Thai DOA programme shown in the same stage card; a crossed bag marks
// "no urea" where the stage says so.
const STAGE_BAGS = [[['15-15-15']], [['16-16-16']], [['8-24-24'], ['46-0-0', 1]], [['16-16-16'], ['46-0-0', 1]], [['12-12-24'], ['12-3-36']]];
function bagArt(n) {
  const bags = STAGE_BAGS[n] || [];
  const one = ([grade, no], i) => {
    const x = 10 + i * 120, [N, P, K] = grade.split('-').map(Number), sc = 1.5;
    const bar = (v, j, col) => `<rect x="${x + 22 + j * 26}" y="${118 - Math.max(2, v * sc)}" width="18" height="${Math.max(2, v * sc)}" rx="2" fill="${col}"/>`;
    return `<g${no ? ' class="bag-no"' : ''}><path d="M${x + 8} 12 Q${x + 54} 2 ${x + 100} 12 L${x + 104} 126 Q${x + 54} 134 ${x + 4} 126 Z" fill="#f4efe0" stroke="#8b8b80" stroke-width="2"/><path d="M${x + 10} 20 Q${x + 54} 12 ${x + 98} 20" stroke="#8b8b80" stroke-width="1.5" fill="none"/>
<text x="${x + 54}" y="44" text-anchor="middle" font-size="${grade.length > 7 ? 17 : 19}" font-weight="800" fill="#14261f">${grade}</text>
<path d="M${x + 16} 118 H${x + 92}" stroke="#b8b09a" stroke-width="1.5"/>${bar(N, 0, '#4f8a3c')}${bar(P, 1, '#5f8fc0')}${bar(K, 2, '#d08a3e')}
<g font-size="11" font-weight="800" text-anchor="middle" fill="#5a6150">${['N', 'P', 'K'].map((l, j) => `<text x="${x + 31 + j * 26}" y="131">${l}</text>`).join('')}</g>
</g>${badge(x + 98, 14, !no)}`;
  };
  return svg('sc-art bag-art', `0 0 ${bags.length * 120} 140`, bags.map(one).join('')).replace('<svg ', `<svg style="max-width:${bags.length * 132}px" `);
}

// ---------- 5. Soil-condition pictures for the six cards (replace the older flat icons) ----------
function condArt(k) {
  const W = 64, H = 48, G = 24, cl = uid('ca');
  const base = (soil, sand) => `<defs><clipPath id="${cl}"><rect width="${W}" height="${H}" rx="9"/></clipPath></defs><g clip-path="url(#${cl})"><rect width="${W}" height="${G}" fill="${C.sky}"/><rect y="${G}" width="${W}" height="${H - G}" fill="${sand ? C.sand : soil || C.soil}"/><path d="M0 ${G} H${W}" stroke="${C.dot2}" stroke-width="1.6"/>`;
  const root = (col = C.root, dash = '') => `<g stroke="${col}" stroke-width="3" fill="none" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}><path d="M16 ${G} Q24 ${G + 10} 40 ${G + 16}"/><path d="M14 ${G} Q12 ${G + 12} 8 ${G + 20}"/></g>`;
  const trunk = `<path d="M10 0 H20 L22 ${G} H8 Z" fill="#6b4f35"/>`;
  const tips = `<g fill="#fffef8">${[[40, G + 16], [8, G + 20]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.6"/>`).join('')}</g>`;
  const end = `</g><rect width="${W}" height="${H}" rx="9" fill="none" stroke="#cfd6c2" stroke-width="1.5"/>`;
  const art = {
    good: base() + trunk + root() + tips + sun(50, 11, 6) + `<g fill="#7fb1cf">${[[30, 38], [52, 34]].map(([x, y]) => `<path d="M${x} ${y - 4} q3 4 0 7 q-3 -3 0 -7 Z"/>`).join('')}</g>`,
    dry: base('#e2c9a0') + trunk + `<g stroke="${C.root}" stroke-width="2" fill="none" stroke-linecap="round"><path d="M16 ${G} Q24 ${G + 8} 36 ${G + 12}"/></g>` + sun(48, 11, 7) + `<g stroke="${C.dot2}" stroke-width="1.6" fill="none">${[40, 54].map(x => `<path d="M${x} ${G} l3 6 l-3 5 l4 7"/>`).join('')}</g>`,
    rain: base(0, 1) + `<path d="M30 12 Q30 3 40 4 Q50 0 54 8 Q62 8 60 14 Z" fill="#9aa7af"/>` + raindrops([[36, 14], [46, 14], [56, 14]], 7) + trunk + root() + `<path d="M50 ${G + 4} V${H - 4}" stroke="${C.no3}" stroke-width="2.4" stroke-dasharray="3 3"/><path d="M46 ${H - 7} l4 5 l4 -5" stroke="${C.no3}" stroke-width="2.4" fill="none"/>`,
    flood: base() + `<rect y="${G}" width="${W}" height="${H - G}" fill="${C.water}" opacity=".55"/><rect y="${G - 7}" width="${W}" height="7" fill="${C.water}"/><path d="M0 ${G - 7} q4 -2 8 0 t8 0 t8 0 t8 0 t8 0 t8 0 t8 0 t8 0" stroke="${C.wave}" stroke-width="1.6" fill="none"/>` + trunk + root('#3e3026', '4 3'),
    acid: base() + trunk + `<g stroke="${C.root}" stroke-width="3.4" fill="none" stroke-linecap="round"><path d="M16 ${G} Q20 ${G + 6} 26 ${G + 8}"/><path d="M14 ${G} Q13 ${G + 6} 10 ${G + 10}"/></g><g fill="#2f2620"><circle cx="27" cy="${G + 9}" r="2.8"/><circle cx="10" cy="${G + 11}" r="2.8"/></g><rect x="34" y="4" width="26" height="16" rx="4" fill="#f1d58a" stroke="${C.no3}" stroke-width="2"/><text x="47" y="17" text-anchor="middle" font-size="13" font-weight="800" fill="#14261f">pH</text><path d="M47 ${G + 4} v12" stroke="${C.no3}" stroke-width="2.4"/><path d="M43 ${G + 12} l4 5 l4 -5" stroke="${C.no3}" stroke-width="2.4" fill="none"/>`,
    heap: base() + trunk + root() + `<path d="M22 ${G} Q31 ${G - 18} 40 ${G} Z" fill="${C.prill}" stroke="${C.prillLine}" stroke-width="1.6"/>` + wisps([28, 35], G - 14, 2).replaceAll('stroke-width="2.6"', 'stroke-width="1.8"')
  };
  return `<svg class="cond-icon cond-art" viewBox="0 0 ${W} ${H}" aria-hidden="true">${(art[k] || '') + end}</svg>`;
}

// ---------- 6. Nitrogen → amino acid → peptide → protein, and back again in the soil ----------
// Top row: how living things build protein from nitrogen. Bottom row: microbes take it apart in
// the soil until roots get NH₄⁺ and NO₃⁻ (Näsholm et al. 2009; Jones et al. 2013).
const BEAD = ['#d6b04a', '#6f9fc2', '#c9705a', '#8fb36a', '#b58ac9'];
const nAtom = (x, y, r = 15) => `<g><circle cx="${x}" cy="${y}" r="${r}" fill="#1f3f7a"/><text x="${x}" y="${y + r * .42}" text-anchor="middle" font-size="${r * 1.2}" font-weight="800" fill="#fff">N</text></g>`;
const bead = (x, y, i, r = 9) => `<g><circle cx="${x}" cy="${y}" r="${r}" fill="${BEAD[i % 5]}" stroke="#5a5040" stroke-width="1.4"/><circle cx="${x - r * .35}" cy="${y - r * .35}" r="${r * .32}" fill="#1f3f7a"/></g>`;
const chainOf = pts => `<path d="M${pts.map(p => p.slice(0, 2).join(' ')).join(' L')}" stroke="#5a5040" stroke-width="2.4" fill="none"/>` + pts.map(([x, y], i) => bead(x, y, i, 7.5)).join('');
function chainArt(label) {
  const W = 340, H = 236, G = 118, a = uid('ch'), o = uid('cho'), g2 = uid('chg');
  let s = `<defs>${arrowDef(a, C.ink)}${arrowDef(o, C.no3)}${arrowDef(g2, C.nh4)}</defs>`;
  // Top row on a pale panel: build up.
  s += `<rect width="${W}" height="${G}" fill="#f4f6ec"/>`;
  const ring = (cx, cy, rx, ry) => `<ellipse class="ring" cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}"/>`;
  s += `<g data-part="0">${ring(26, 50, 22, 22)}${nAtom(26, 50)}</g>`;
  s += arr('M46 50 H64', C.ink, a, 2.6);
  s += `<g data-part="1">${ring(84, 50, 20, 20)}${bead(84, 50, 0, 13)}</g>`;
  s += arr('M102 50 H120', C.ink, a, 2.6);
  s += `<g data-part="2">${ring(166, 46, 42, 18)}${chainOf([[134, 50], [150, 42], [166, 50], [182, 42], [198, 50]])}</g>`;
  s += arr('M212 50 H228', C.ink, a, 2.6);
  // Protein: a long folded chain.
  const coilPts = (cx, cy, rx, ry, n, turns) => { const c = []; for (let k = 0; k < n; k++) { const t = k / (n - 1) * Math.PI * turns, f = 1 - k / (n * 2.2); c.push([Math.round(cx + rx * Math.cos(t) * f), Math.round(cy + ry * Math.sin(t) * f)]); } return c; };
  s += `<g data-part="3">${ring(286, 50, 50, 38)}${chainOf(coilPts(286, 50, 38, 26, 13, 2.6))}</g>`;
  // Small pictures of where protein is found: a leaf and a fish.
  s += `<ellipse cx="250" cy="98" rx="13" ry="6" fill="#5f8a45" transform="rotate(-20 250 98)"/><g transform="translate(300 98)"><ellipse rx="15" ry="7" fill="#8aa2b4"/><path d="M13 0 l10 -7 v14 Z" fill="#8aa2b4"/><circle cx="-8" cy="-2" r="1.8" fill="#183f33"/></g>`;
  // Bottom row in the soil: broken down again.
  s += ground(W, H, G).replace(/<rect width="340" height="118" fill="#eef3e4"\/>/, '');
  s += chainOf(coilPts(32, 150, 21, 16, 9, 2.4));
  s += microbes([[40, 184, 20], [96, 176, -15]]);
  s += arr('M66 150 H80', C.ink, a, 2.6);
  s += chainOf([[90, 150], [104, 143], [118, 150]]);
  s += arr('M128 150 H140', C.ink, a, 2.6);
  s += bead(152, 150, 2, 9);
  s += arr('M164 150 H172', C.ink, a, 2.6);
  s += ion(202, 150, 'NH₄⁺', C.nh4) + arr('M230 150 H244', C.ink, a, 2.6) + ion(276, 150, 'NO₃⁻', C.no3);
  // Root at the bottom right takes mostly NH₄⁺ and NO₃⁻; a thin dashed line for the few amino acids.
  s += `<path d="M206 ${H} Q236 206 336 196" stroke="${C.root}" stroke-width="10" fill="none" stroke-linecap="round"/><g stroke="${C.root}" stroke-width="1.8">${[[250, 205], [276, 201], [302, 198]].map(([x, y]) => `<path d="M${x} ${y} l-4 -10 M${x + 6} ${y} l4 9"/>`).join('')}</g>`;
  s += arr('M206 166 L228 204', C.nh4, g2, 3) + arr('M280 166 L286 192', C.no3, o, 3) + arr('M156 162 L210 214', '#9c9488', a, 1.6, '4 4');
  return svg('sc-art chain-art', `0 0 ${W} ${H}`, s, label);
}
// Fish amino acid: fish and brown sugar about 1:1 by weight, fermented 2–6 months, the liquid
// used at about 1:1,000 (Weinert et al. 2014, CTAHR SA-12). The liquid holds peptides and free amino acids.
function faaArt() {
  const W = 340, H = 130, a = uid('fa2');
  let s = `<defs>${arrowDef(a, C.ink)}</defs><rect width="${W}" height="${H}" fill="#f4f6ec"/>`;
  // Fish and sugar → jar.
  s += `<g transform="translate(34 40)"><ellipse rx="22" ry="10" fill="#8aa2b4"/><path d="M20 0 l13 -10 v20 Z" fill="#8aa2b4"/><circle cx="-12" cy="-3" r="2.2" fill="#183f33"/></g>`;
  s += `<path d="M14 96 Q34 70 54 96 Z" fill="#7a4a22"/><g fill="#9a6232">${[[24, 92], [34, 86], [44, 92]].map(([x, y]) => `<rect x="${x - 3}" y="${y - 3}" width="6" height="6" rx="1"/>`).join('')}</g>`;
  s += `<text x="34" y="122" text-anchor="middle" font-size="14" font-weight="800" fill="#14261f">1 : 1</text>`;
  s += arr('M70 66 H90', C.ink, a, 2.6);
  // Jar with liquid holding short chains and single beads.
  s += `<rect x="100" y="18" width="80" height="100" rx="12" fill="#fffef8" stroke="#8b8b80" stroke-width="2.4"/><rect x="104" y="46" width="72" height="68" rx="9" fill="#c9a85c" opacity=".55"/><rect x="108" y="10" width="64" height="12" rx="4" fill="#8b8b80"/>`;
  s += chainOf([[116, 66], [128, 60], [140, 66], [152, 60]]) + chainOf([[126, 96], [138, 90], [150, 96]]) + bead(162, 82, 3, 7) + bead(118, 84, 1, 7) + bead(160, 104, 4, 7);
  s += arr('M190 66 H210', C.ink, a, 2.6);
  // Sprayer and the mix: about 1 mL in 1 L.
  s += `<g transform="translate(222 22)"><rect x="0" y="18" width="34" height="66" rx="8" fill="#5f8fc0"/><path d="M8 18 v-10 h26 l14 -4" stroke="#3e5f80" stroke-width="4" fill="none" stroke-linecap="round"/><g fill="#7fb1cf">${[[58, 0], [64, 8], [58, 14]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.4"/>`).join('')}</g></g>`;
  s += `<text x="296" y="64" text-anchor="middle" font-size="15" font-weight="800" fill="#14261f">1 : 1000</text><text x="296" y="86" text-anchor="middle" font-size="13" font-weight="700" fill="#5a6150">1 mL / 1 L</text>`;
  return svg('sc-art faa-art', `0 0 ${W} ${H}`, s);
}

// ---------- 7. One picture for each link of the chain (opens under the chain picture) ----------
// Nitrogen: about 79% of air is N₂, which most plants cannot use but legumes can (UMN Extension);
// roots take N as NH₄⁺ or NO₃⁻; the first number on a bag is % N (FAO).
const n2 = (x, y) => `<g><circle cx="${x - 11}" cy="${y}" r="11" fill="#1f3f7a"/><circle cx="${x + 11}" cy="${y}" r="11" fill="#1f3f7a"/><text x="${x - 11}" y="${y + 5}" text-anchor="middle" font-size="14" font-weight="800" fill="#fff">N</text><text x="${x + 11}" y="${y + 5}" text-anchor="middle" font-size="14" font-weight="800" fill="#fff">N</text></g>`;
function nArt() {
  const W = 340, H = 150, G = 92, a = uid('na'), b = uid('nb');
  let s = `<defs>${arrowDef(a, C.ink)}${arrowDef(b, '#6a8aa0')}</defs>` + ground(W, H, G);
  s += [[38, 22], [96, 36], [152, 18], [206, 32]].map(([x, y]) => n2(x, y)).join('');
  // Legume with root nodules takes N₂ from the air.
  s += `<g fill="#5f8a45">${[[40, G - 10], [70, G - 13]].map(([x, y]) => `<g><ellipse cx="${x - 8}" cy="${y}" rx="8" ry="4.5" transform="rotate(-25 ${x - 8} ${y})"/><ellipse cx="${x + 8}" cy="${y}" rx="8" ry="4.5" transform="rotate(25 ${x + 8} ${y})"/><ellipse cx="${x}" cy="${y - 7}" rx="4.5" ry="8"/></g>`).join('')}</g><path d="M28 ${G - 2} Q55 ${G - 6} 84 ${G - 2}" stroke="#4f7a3c" stroke-width="3" fill="none"/>`;
  s += `<g stroke="${C.root}" stroke-width="3" fill="none" stroke-linecap="round"><path d="M56 ${G} Q52 ${G + 22} 44 ${G + 46}"/><path d="M56 ${G} Q66 ${G + 20} 78 ${G + 38}"/></g><g fill="#e7a3a0" stroke="#b9615c" stroke-width="1.4">${[[50, G + 20], [46, G + 36], [68, G + 22], [76, G + 34]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4.5"/>`).join('')}</g>`;
  s += arr(`M96 50 Q74 64 62 ${G + 14}`, '#6a8aa0', b, 2.2, '5 4');
  // Bag: the first number is the nitrogen.
  s += `<g transform="translate(234 20)"><path d="M4 6 Q40 0 78 6 L80 70 Q40 76 2 70 Z" fill="#f4efe0" stroke="#8b8b80" stroke-width="2"/><rect x="8" y="20" width="28" height="24" rx="4" fill="#1f3f7a"/><text x="22" y="38" text-anchor="middle" font-size="17" font-weight="800" fill="#fff">46</text><text x="58" y="38" text-anchor="middle" font-size="15" font-weight="800" fill="#14261f">-0-0</text></g>`;
  s += arr(`M262 98 L232 ${G + 24}`, C.ink, a, 2.4) + ion(204, G + 34, 'NH₄⁺', C.nh4) + ion(290, G + 34, 'NO₃⁻', C.no3) + arr(`M282 98 L288 ${G + 18}`, C.ink, a, 2.4);
  return svg('sc-art', `0 0 ${W} ${H}`, s);
}
// Amino acid: central carbon with NH₂, COOH, H and a side chain (LibreTexts); products are
// sprayed on leaves, and too much on leaves can upset their amino acid balance (Colla et al. 2017).
function aaArt() {
  const W = 340, H = 150, cx = 112, cy = 76;
  let s = `<rect width="${W}" height="${H}" fill="#f4f6ec"/>`;
  const arm = (x, y) => `<path d="M${cx} ${cy} L${x} ${y}" stroke="#5a5040" stroke-width="4"/>`;
  s += arm(cx, 26) + arm(cx + 70, cy) + arm(cx - 66, cy) + arm(cx, 126);
  s += `<circle cx="${cx}" cy="${cy}" r="18" fill="#5a5040"/><text x="${cx}" y="${cy + 6}" text-anchor="middle" font-size="17" font-weight="800" fill="#fff">C</text>`;
  s += `<g><rect x="${cx - 30}" y="8" width="60" height="34" rx="17" fill="#1f3f7a"/><text x="${cx}" y="31" text-anchor="middle" font-size="18" font-weight="800" fill="#fff">NH₂</text></g>`;
  s += `<g><rect x="${cx + 52}" y="${cy - 17}" width="72" height="34" rx="17" fill="${C.paper}" stroke="#c9705a" stroke-width="2.5"/><text x="${cx + 88}" y="${cy + 6}" text-anchor="middle" font-size="17" font-weight="800" fill="#14261f">COOH</text></g>`;
  s += `<g><circle cx="${cx - 72}" cy="${cy}" r="15" fill="${C.paper}" stroke="#8b8b80" stroke-width="2.5"/><text x="${cx - 72}" y="${cy + 6}" text-anchor="middle" font-size="16" font-weight="800" fill="#14261f">H</text></g>`;
  s += `<g><circle cx="${cx}" cy="128" r="15" fill="${BEAD[0]}" stroke="#5a5040" stroke-width="2"/><text x="${cx}" y="134" text-anchor="middle" font-size="16" font-weight="800" fill="#14261f">R</text></g>`;
  // A leaf being sprayed.
  s += `<g transform="translate(276 84) rotate(-30)"><path d="M-40 0 C-20 -22 22 -22 44 0 C22 22 -20 22 -40 0 Z" fill="#4f7a3c"/><path d="M-36 0 H40" stroke="#2f5f34" stroke-width="2"/></g><g fill="#7fb1cf">${[[250, 30], [266, 22], [284, 30], [300, 24], [258, 44], [292, 42]].map(([x, y]) => `<path d="M${x} ${y - 5} q4 5 0 8 q-4 -3 0 -8 Z"/>`).join('')}</g>`;
  return svg('sc-art', `0 0 ${W} ${H}`, s);
}
// Peptide: cutting protein with acid, heat or enzymes gives peptides and free amino acids
// (Colla et al. 2017).
function pepArt() {
  const W = 340, H = 150, a = uid('pp');
  let s = `<defs>${arrowDef(a, C.ink)}</defs><rect width="${W}" height="${H}" fill="#f4f6ec"/>`;
  const coil = []; for (let k = 0; k < 12; k++) { const t = k / 11 * Math.PI * 2.6, f = 1 - k / 26; coil.push([Math.round(62 + 40 * Math.cos(t) * f), Math.round(76 + 30 * Math.sin(t) * f)]); }
  s += chainOf(coil);
  s += arr('M114 76 H136', C.ink, a, 2.6);
  // Scissors.
  s += `<g transform="translate(160 76)" stroke="#5a5040" stroke-width="4" fill="none" stroke-linecap="round"><circle cx="-8" cy="-12" r="7"/><circle cx="-8" cy="12" r="7"/><path d="M-2 -8 L18 8 M-2 8 L18 -8"/></g>`;
  s += arr('M184 76 H204', C.ink, a, 2.6);
  s += `<ellipse cx="262" cy="42" rx="46" ry="18" fill="#fbf1e6" stroke="${C.no3}" stroke-width="2.5"/>` + chainOf([[230, 42], [246, 34], [262, 42], [278, 34], [294, 42]]);
  s += chainOf([[226, 92], [242, 84], [258, 92]]) + bead(290, 88, 3, 8) + bead(240, 124, 1, 8) + bead(278, 122, 4, 8) + bead(312, 108, 2, 8);
  return svg('sc-art', `0 0 ${W} ${H}`, s);
}
// Protein: about 16% nitrogen (FAO); in leaves, prunings, fish and seeds; microbes release it
// slowly as NH₄⁺ when these rot (mineralization).
function protArt() {
  const W = 340, H = 150, G = 70, a = uid('pr');
  let s = `<defs>${arrowDef(a, C.ink)}</defs>` + ground(W, H, G);
  s += `<ellipse cx="40" cy="40" rx="22" ry="9" fill="#5f8a45" transform="rotate(-20 40 40)"/><g transform="translate(96 40)"><ellipse rx="20" ry="9" fill="#8aa2b4"/><path d="M18 0 l12 -9 v18 Z" fill="#8aa2b4"/><circle cx="-10" cy="-2" r="2" fill="#183f33"/></g>`;
  s += `<g><rect x="132" y="22" width="76" height="30" rx="15" fill="#1f3f7a"/><text x="170" y="43" text-anchor="middle" font-size="16" font-weight="800" fill="#fff">16% N</text></g>`;
  s += leaf(40, G - 4, -12, '#b08a3e') + leaf(70, G - 5, 16, '#8c6a2e') + leaf(104, G - 3, -6, '#c9a24a');
  const coil = []; for (let k = 0; k < 9; k++) { const t = k / 8 * Math.PI * 2.4, f = 1 - k / 20; coil.push([Math.round(70 + 24 * Math.cos(t) * f), Math.round(106 + 18 * Math.sin(t) * f)]); }
  s += chainOf(coil) + microbes([[118, 96, 20], [124, 124, -20], [40, 132, 10]]);
  // Slow release: a clock beside the arrow.
  s += `<g transform="translate(176 106)"><circle r="13" fill="${C.paper}" stroke="#5a5040" stroke-width="2.4"/><path d="M0 0 V-8 M0 0 L6 4" stroke="#5a5040" stroke-width="2.4" stroke-linecap="round"/></g>`;
  s += arr('M140 106 H158', C.ink, a, 2.6) + arr('M194 106 H222', C.ink, a, 2.6, '5 4') + ion(258, 106, 'NH₄⁺', C.nh4);
  return svg('sc-art', `0 0 ${W} ${H}`, s);
}
const CHAIN_ART = [nArt, aaArt, pepArt, protArt, faaArt];
