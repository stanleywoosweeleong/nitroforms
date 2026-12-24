// More teaching pictures, built on the helpers in scenes.js (C, uid, ion, arrowDef, arr, prills,
// microbes, raindrops, wisps, leaf, badge, svg, ground, bead, chainOf).
// 1. Two animated scenes on ammonium harm to roots (CSS keyframes, paused off screen, a still
//    picture under prefers-reduced-motion). 2. Wood-chip mulch and nitrogen. 3. Free versus total
//    amino acids on a label. 4. Why calcium is sprayed, held by amino acids.
// No words inside the drawings: only formulas, symbols and ✓/✗. Each picture shows only what a
// sourced line in lang-*.js says.

const CA = '#7b5aa6', HPLUS = '#b8452e';
// A tiny repeatable "random" so the dots land in the same places on every load.
function rng(seed) { let s = seed; return () => (s = (s * 16807) % 2147483647) / 2147483647; }
// One moving dot. kind: in (moves to the root and fades), bounce (goes towards the root and back),
// out (leaves the root). z: 0 far … 2 near, for depth.
function dot(x, y, dx, dy, col, z, kind, dur, del) {
  const r = (2.6 + z * 1.5).toFixed(1), fo = (.45 + z * .27).toFixed(2);
  return `<circle class="mv ${kind}" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${col}" fill-opacity="${fo}" stroke="#fffef8" stroke-width="${z > 1 ? 1.2 : 0}" style="--dx:${dx.toFixed(1)}px;--dy:${dy.toFixed(1)}px;--d:${dur.toFixed(2)}s;--del:-${del.toFixed(2)}s"/>`;
}
const rootPath = (d, w, col = C.root, cls = '') => `<path${cls ? ` class="${cls}"` : ''} d="${d}" stroke="${col}" stroke-width="${w}" fill="none" stroke-linecap="round"/>`;

// ---- Ammonium at the root: healthy root (left) beside a root given too much NH₄⁺ (right) ----
// Esteban et al. 2016; Xie et al. 2025: high NH₄⁺ stops primary and lateral root elongation,
// lowers K⁺/Ca²⁺/Mg²⁺ uptake and acidifies the root zone (H⁺ release).
function nh4RootArt(label) {
  const W = 360, H = 236, top = 58, a = uid('nr'), st = uid('ns'), gTop = uid('ng');
  const rnd = rng(7);
  let s = `<defs>${arrowDef(a, C.ink)}${arrowDef(st, HPLUS)}<linearGradient id="${gTop}" x1="0" x2="1"><stop offset="0" stop-color="#e9dcc2"/><stop offset="1" stop-color="#d8c39c"/></linearGradient></defs>`;
  // Legend strip.
  s += `<rect width="${W}" height="${top - 14}" fill="${C.sky}"/>${ion(32, 21, 'NH₄⁺', C.nh4, 15)}${ion(90, 21, 'NO₃⁻', C.no3, 15)}${ion(140, 21, 'H⁺', HPLUS, 15)}${ion(232, 21, 'K⁺ Ca²⁺ Mg²⁺', CA, 15)}`;
  // A block of soil drawn with a top and a side face, for depth.
  const d = uid('np');
  s += `<defs><pattern id="${d}" width="16" height="16" patternUnits="userSpaceOnUse"><rect width="16" height="16" fill="${C.soil}"/><circle cx="4" cy="5" r="1.7" fill="${C.dot}"/><circle cx="12" cy="12" r="1.4" fill="${C.dot2}"/></pattern></defs>`;
  s += `<path d="M8 ${top} L28 ${top - 14} H352 L332 ${top} Z" fill="url(#${gTop})" stroke="${C.dot2}" stroke-width="1.5"/>`;
  s += `<rect x="8" y="${top}" width="324" height="${H - top - 6}" fill="url(#${d})" stroke="${C.dot2}" stroke-width="1.5"/>`;
  s += `<path d="M332 ${top} L352 ${top - 14} V${H - 20} L332 ${H - 6} Z" fill="#b8956a" stroke="${C.dot2}" stroke-width="1.5"/>`;
  s += `<g stroke="#6f9a4f" stroke-width="2.4" stroke-linecap="round">${[40, 70, 120, 150, 200, 232, 280, 312].map(x => `<path d="M${x} ${top - 3} l-3 -8 M${x + 4} ${top - 3} l2 -9"/>`).join('')}</g>`;
  s += `<path d="M170 ${top + 6} V${H - 10}" stroke="#fffef8" stroke-width="3" stroke-dasharray="6 6" opacity=".8"/>`;
  // Faint far roots behind, for depth.
  s += `<g opacity=".25">${rootPath(`M128 ${top} C130 110 124 150 128 190`, 5)}${rootPath(`M300 ${top} C302 84 298 96 300 104`, 5)}</g>`;
  // Left: healthy root, main root reaches deep, side roots long, tip keeps growing.
  s += rootPath(`M88 ${top} C90 100 84 150 88 196`, 9);
  s += rootPath('M88 100 Q60 112 38 140', 5) + rootPath('M88 126 Q118 140 140 166', 5) + rootPath('M88 160 Q64 172 48 200', 5);
  s += `<path class="grow" d="M88 194 L89 222" stroke="${C.root}" stroke-width="7" fill="none" stroke-linecap="round" stroke-dasharray="30"/>`;
  s += `<g stroke="${C.root}" stroke-width="1.3" opacity=".7">${[110, 130, 150, 170, 186].map(y => `<path d="M88 ${y} l-6 3 M88 ${y + 6} l6 3"/>`).join('')}</g>`;
  // Right: too much NH₄⁺, short main root, stubby side roots.
  s += rootPath(`M258 ${top} C260 88 256 110 258 128`, 10) + rootPath('M258 88 Q246 93 240 102', 6) + rootPath('M258 106 Q271 111 276 119', 6);
  s += `<circle cx="258" cy="129" r="6" fill="#5e4329"/>`;
  // Moving dots, left: a mix of NH₄⁺, NO₃⁻ and K⁺/Ca²⁺/Mg²⁺ all taken in.
  const target = (x, y, rx, ymax) => [rx + (x < rx ? -6 : 6) - x, Math.min(y, ymax) - y + (y > ymax ? 0 : 0)];
  let dots = '';
  const mix = [[C.nh4, 5], [C.no3, 5], [CA, 4]];
  mix.forEach(([col, n]) => { for (let k = 0; k < n; k++) { const x = 22 + rnd() * 136, y = top + 14 + rnd() * 150, z = Math.floor(rnd() * 3); const [dx, dy] = target(x, y, 88, 210); dots += dot(x, y, dx, dy * .3, col, z, 'in', 2.6 + (2 - z) * .7, rnd() * 3); } });
  // Right: many NH₄⁺ pour in, K⁺/Ca²⁺/Mg²⁺ bounce off, H⁺ leaves the root.
  for (let k = 0; k < 22; k++) { const x = 186 + rnd() * 140, y = top + 12 + rnd() * 150, z = Math.floor(rnd() * 3); const ty = Math.min(y, 126); dots += dot(x, y, (x < 258 ? 252 : 264) - x, (ty - y) * .8, C.nh4, z, 'in', 2.2 + (2 - z) * .6, rnd() * 3); }
  for (let k = 0; k < 4; k++) { const x = 196 + rnd() * 120, y = top + 20 + rnd() * 120, z = 1 + Math.floor(rnd() * 2); const ty = Math.min(y, 126); dots += dot(x, y, ((x < 258 ? 248 : 268) - x) * .7, (ty - y) * .5, CA, z, 'bounce', 3, rnd() * 3); }
  for (let k = 0; k < 7; k++) { const y = top + 10 + rnd() * 64, side = k % 2 ? 1 : -1, z = Math.floor(rnd() * 3); dots += dot(258 + side * 7, y, side * (26 + rnd() * 30), (rnd() - .5) * 20, HPLUS, z, 'out', 2.4, rnd() * 2.4); }
  s += `<g class="dots">${dots}</g>`;
  // Arrows only shown in the still picture (reduced motion), to say what the dots would do.
  s += `<g class="still-only">${arr('M34 116 H74', C.ink, a, 2.6)}${arr('M146 118 H104', C.ink, a, 2.6)}${arr('M206 100 H242', C.ink, a, 3)}${arr('M312 112 H276', C.ink, a, 3)}${arr('M266 76 H300', HPLUS, st, 2.6)}${arr('M250 70 H216', HPLUS, st, 2.6)}<path d="M206 162 H236 M236 152 V172" stroke="${CA}" stroke-width="3" stroke-linecap="round" fill="none"/></g>`;
  s += badge(30, H - 22, true) + badge(316, H - 24, false);
  return svg('sc-art anim-art', `0 0 ${W} ${H}`, s, label);
}

// ---- Free ammonia (NH₃) near a dissolving urea granule (UMN Extension, Fertilizer urea):
// a high-pH zone for a few hours that can kill young roots; it fades as NH₃ becomes NH₄⁺. ----
function ureaBurnArt(label) {
  const W = 360, H = 200, G = 64, cx = 116, a = uid('ub'), cl = uid('uc'), hg = uid('uh');
  const rnd = rng(11);
  let s = `<defs>${arrowDef(a, C.ink)}<clipPath id="${cl}"><rect x="0" y="${G}" width="238" height="${H - G}"/></clipPath><radialGradient id="${hg}"><stop offset="0" stop-color="#b9a7e6" stop-opacity=".95"/><stop offset=".7" stop-color="#cfc2ef" stop-opacity=".75"/><stop offset="1" stop-color="#dcd2f4" stop-opacity="0"/></radialGradient></defs>`;
  s += ground(W, H, G);
  s += `<rect x="240" y="0" width="6" height="${H}" fill="#fffef8"/>`;
  // Clock: the zone lasts hours, not days.
  s += `<g transform="translate(26 26)"><circle r="14" fill="${C.paper}" stroke="#5a5040" stroke-width="2.4"/><path class="hand" d="M0 0 V-9" stroke="#5a5040" stroke-width="2.6" stroke-linecap="round"/><path d="M0 0 L6 3" stroke="#5a5040" stroke-width="2.6" stroke-linecap="round"/></g>`;
  // The high-pH zone.
  s += `<g clip-path="url(#${cl})"><circle class="halo" cx="${cx}" cy="${G}" r="66" fill="url(#${hg})"/></g>`;
  s += `<g class="halo-t">${ion(32, G + 42, 'pH ↑', '#6a55a8', 15)}</g>`;
  // A root kept away from the zone (stays healthy) and a young root tip that reaches into it.
  s += rootPath(`M236 ${H - 16} Q140 ${H - 26} 24 ${H - 14}`, 6);
  s += rootPath(`M238 ${G + 58} Q206 ${G + 54} 182 ${G + 46}`, 5);
  // The tip inside the zone: drawn alive, then a dark dead tip fades in over it (an opacity change, which every browser animates).
  s += rootPath(`M184 ${G + 46} Q166 ${G + 40} 150 ${G + 34}`, 5) + `<path class="die" d="M184 ${G + 46} Q166 ${G + 40} 150 ${G + 34}" stroke="#2f2d29" stroke-width="7" fill="none" stroke-linecap="round"/>`;
  // Granule dissolving on the surface.
  s += `<circle class="dissolve" cx="${cx}" cy="${G - 6}" r="9" fill="${C.prill}" stroke="${C.prillLine}" stroke-width="1.8"/>`;
  // NH₃ spreading out, then NH₄⁺ further out once it turns over.
  let gas = '', nh4 = '';
  for (let k = 0; k < 12; k++) {
    const ang = Math.PI * (.08 + .84 * k / 11), r0 = 6, r1 = 28 + rnd() * 18, z = Math.floor(rnd() * 3);
    // Drawn where it ends up (so the still picture shows the spread); the animation starts it at the granule.
    const x = cx + Math.cos(ang) * r1, y = G + Math.sin(ang) * r1 + 4;
    gas += dot(x, y, -Math.cos(ang) * (r1 - r0), -Math.sin(ang) * (r1 - r0), C.gas, z, 'gas', 6, 0);
    const r2 = 52 + rnd() * 10;
    nh4 += `<circle class="late" cx="${(cx + Math.cos(ang) * r2).toFixed(1)}" cy="${(G + Math.sin(ang) * r2).toFixed(1)}" r="${(2.6 + z * 1.4).toFixed(1)}" fill="${C.nh4}"/>`;
  }
  s += `<g>${gas}</g><g>${nh4}</g>`;
  s += `<g class="rise">${wisps([cx - 18, cx, cx + 18], G - 12, 22)}</g>${ion(176, 28, 'NH₃', C.gas, 16)}${ion(204, G + 24, 'NH₄⁺', C.nh4, 15)}`;
  s += badge(222, 24, false);
  // Right: urea spread thin and watered in, no zone, healthy root.
  s += raindrops([[262, 8], [282, 14], [302, 6], [322, 12], [342, 6]]) + prills([[264, G + 6, 4], [290, G + 10, 4], [316, G + 5, 4], [340, G + 9, 4]]);
  s += rootPath(`M356 ${G + 70} Q310 ${G + 62} 270 ${G + 52}`, 5) + badge(334, 40, true);
  return svg('sc-art anim-art', `0 0 ${W} ${H}`, s, label);
}

// ---- Wood chips: why leaves can yellow, what goes wrong, what to do ----
// OSU EC 1629 (tie-up in the top 3–6 inches; small plants suffer; rake back or water through;
// keep off the trunk; ≤4 in deep), UVM (chips worked into soil tie up N), UW–Madison (urea on
// residue loses more NH₃), UC IPM (older leaves yellow first).
function mulchArt(label) {
  const W = 420, H = 176, G = 112, a = uid('ma'), gr = uid('mg');
  let s = `<defs>${arrowDef(a, C.ink)}${arrowDef(gr, C.nh4)}</defs>` + ground(W, H, G);
  s += `<rect x="136" y="0" width="6" height="${H}" fill="#fffef8"/><rect x="278" y="0" width="6" height="${H}" fill="#fffef8"/>`;
  const chips = (x0, x1, y = G, rows = 2, seed = 3) => { const r = rng(seed); let o = ''; for (let j = 0; j < rows; j++) for (let x = x0; x < x1; x += 9) o += `<rect x="${(x + r() * 4).toFixed(1)}" y="${(y - 6 - j * 6 + r() * 2).toFixed(1)}" width="9" height="4.5" rx="1.5" fill="${r() > .5 ? '#c99a5a' : '#b5824a'}" transform="rotate(${Math.round(r() * 40 - 20)} ${x + 4} ${y - 4 - j * 6})"/>`; return o; };
  const tree = (x, s1 = 1) => `<path d="M${x} ${G} V${G - 64 * s1}" stroke="#6b4a2e" stroke-width="${6 * s1}" stroke-linecap="round"/>`;
  // Panel 1: young tree, fresh chips, microbes pull N up from the topsoil, older (lower) leaves yellow.
  s += tree(30);
  s += [[30, 44, -30, '#4f7a3c'], [44, 50, 20, '#4f7a3c'], [18, 54, -10, '#5f8f3a'], [46, 66, 30, '#d9b93a'], [14, 70, -30, '#d9b93a'], [36, 76, 10, '#e1c24a']].map(([x, y, r, c]) => leaf(x, y, r, c, 1.15)).join('');
  s += chips(44, 130, G, 2, 5) + microbes([[66, G - 10, 10], [96, G - 12, -15], [122, G - 9, 20]]);
  s += rootPath(`M30 ${G} Q60 ${G + 16} 128 ${G + 20}`, 3.5) + rootPath(`M30 ${G + 4} Q50 ${G + 34} 110 ${G + 46}`, 3);
  s += [[60, 150], [88, 146], [116, 152]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="${C.nh4}"/>` + arr(`M${x} ${y - 8} V${G + 4}`, C.nh4, gr, 2.4)).join('');
  // Panel 2: wrong. Urea on top of the chips loses NH₃; chips dug into the soil.
  s += tree(156, .8) + leaf(160, 60, 20, '#5f8f3a') + leaf(150, 66, -20, '#5f8f3a');
  s += chips(168, 272, G, 2, 9) + prills([[188, G - 16, 4], [210, G - 17, 4], [232, G - 15, 4], [254, G - 17, 4]]);
  s += wisps([196, 222, 248], G - 24, 40) + ion(222, 22, 'NH₃', C.gas, 16);
  s += `<g opacity=".95">${chips(168, 272, G + 34, 1, 21)}${chips(176, 270, G + 54, 1, 22)}</g>`;
  s += badge(262, 70, false);
  // Panel 3: right. Gap at the trunk, chips raked back, urea spread thin on soil, chips back, water.
  s += tree(300, .8) + leaf(304, 60, 20, '#4f7a3c') + leaf(294, 66, -20, '#4f7a3c');
  s += `<path d="M304 ${G - 20} H318" stroke="${C.ink}" stroke-width="2" marker-start="url(#${a})" marker-end="url(#${a})"/>`;
  s += chips(320, 344, G, 1, 13) + chips(372, 414, G, 3, 14);
  s += prills([[350, G - 4, 3.6], [360, G - 4, 3.6], [370, G - 4, 3.6]]);
  s += `<path d="M396 ${G - 26} Q372 ${G - 52} 352 ${G - 22}" stroke="${C.ink}" stroke-width="2.6" fill="none" marker-end="url(#${a})"/>`;
  s += raindrops([[330, 14], [352, 20], [374, 12], [396, 18]]) + badge(404, 40, true);
  return svg('sc-art fold-art', `0 0 ${W} ${H}`, s, label);
}

// ---- Free versus total amino acids on a label (Cavani et al. 2017) ----
function labelArt(label) {
  const W = 330, H = 150, a = uid('la');
  let s = `<defs>${arrowDef(a, C.ink)}</defs><rect width="${W}" height="${H}" fill="#f4f6ec"/>`;
  // Bottle with a two-line label: a solid ring line (free) and a dashed box line (total).
  s += `<path d="M30 40 V28 H52 V40 Q72 50 72 72 V134 Q72 142 64 142 H18 Q10 142 10 134 V72 Q10 50 30 40 Z" fill="#7aa56a" stroke="#3f6a3a" stroke-width="2"/><rect x="26" y="20" width="30" height="10" rx="3" fill="#3f6a3a"/>`;
  s += `<rect x="16" y="76" width="50" height="50" rx="4" fill="#fffef8"/>`;
  s += `<circle cx="26" cy="90" r="6" fill="none" stroke="${C.no3}" stroke-width="2.6"/><rect x="36" y="87" width="14" height="6" rx="3" fill="${C.ink}"/>`;
  s += `<rect x="20" y="105" width="13" height="12" rx="2" fill="none" stroke="${C.ink}" stroke-width="2" stroke-dasharray="3 2"/><rect x="36" y="108" width="26" height="6" rx="3" fill="${C.ink}"/>`;
  s += arr('M78 100 H96', C.ink, a, 2.4);
  // Everything in the bottle, inside a dashed line: total.
  s += `<rect x="102" y="10" width="220" height="130" rx="14" fill="#fffef8" stroke="${C.ink}" stroke-width="2.4" stroke-dasharray="8 6"/>`;
  const coil = []; for (let k = 0; k < 11; k++) { const t = k / 10 * Math.PI * 2.4, f = 1 - k / 24; coil.push([Math.round(270 + 30 * Math.cos(t) * f), Math.round(96 + 24 * Math.sin(t) * f)]); }
  s += chainOf(coil) + chainOf([[208, 30], [222, 22], [236, 30], [250, 22], [264, 30]]) + chainOf([[198, 104], [212, 96], [226, 104]]);
  // Loose single amino acids, circled: free.
  s += `<ellipse cx="150" cy="76" rx="36" ry="50" fill="#fbf1e6" stroke="${C.no3}" stroke-width="3"/>` + bead(140, 44, 0, 9) + bead(162, 62, 1, 9) + bead(138, 84, 2, 9) + bead(160, 104, 3, 9) + bead(144, 118, 4, 8);
  return svg('sc-art fold-art', `0 0 ${W} ${H}`, s, label);
}

// ---- Calcium travels with the water the leaves give off and does not move back out of old
// leaves (University of Delaware); sprays put it on fruit and young leaves, more than once
// (Kuzin et al. 2021). ----
function caArt(label) {
  const W = 340, H = 200, G = 168, a = uid('ca'), w = uid('cw');
  let s = `<defs>${arrowDef(a, C.ink)}${arrowDef(w, C.wave)}</defs>` + ground(W, H, G);
  const caDot = (x, y, r = 5) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${CA}" stroke="#fffef8" stroke-width="1.4"/>`;
  // Tree.
  s += `<path d="M170 ${G} V54" stroke="#6b4a2e" stroke-width="12" stroke-linecap="round"/><path d="M170 96 Q206 78 238 72 M170 112 Q140 106 112 116 M170 70 Q166 50 164 36" stroke="#6b4a2e" stroke-width="6" fill="none" stroke-linecap="round"/>`;
  s += `<g stroke="#6b4a2e" stroke-width="4" stroke-linecap="round" fill="none"><path d="M170 ${G} q-30 10 -60 14"/><path d="M170 ${G} q30 12 64 14"/><path d="M170 ${G} v24"/></g>`;
  // Big old leaf (gives off most water) with much calcium; vapour leaving it.
  s += `<g transform="translate(270 66) rotate(-12)"><path d="M-40 0 C-18 -26 26 -26 52 0 C26 26 -18 26 -40 0 Z" fill="#3f6f34"/><path d="M-36 0 H48" stroke="#2c5226" stroke-width="2"/></g>`;
  s += caDot(254, 60) + caDot(268, 72) + caDot(282, 58) + caDot(292, 72) + caDot(276, 50, 4);
  s += wisps([262, 286, 308], 36, 6, C.wave);
  // Young leaf at the top: little calcium.
  s += `<g transform="translate(160 26) rotate(-30)"><path d="M-18 0 C-8 -11 12 -11 22 0 C12 11 -8 11 -18 0 Z" fill="#9cc26a"/></g>`;
  // Durian fruit on the left branch: little calcium.
  s += `<path d="M112 116 V126" stroke="#6b4a2e" stroke-width="3"/><ellipse cx="112" cy="146" rx="18" ry="22" fill="#8fa648" stroke="#5f7a2e" stroke-width="2"/><g fill="#5f7a2e">${[[100, 132], [112, 128], [124, 132], [98, 146], [112, 144], [126, 146], [102, 160], [114, 162], [124, 158]].map(([x, y]) => `<path d="M${x} ${y - 3} l3 5 h-6 Z"/>`).join('')}</g>` + caDot(118, 138, 4);
  // Water flow up the trunk to the big leaf.
  s += arr(`M178 ${G - 6} V108 Q200 84 236 74`, C.wave, w, 3.4) + caDot(184, 146, 4.5) + caDot(184, 122, 4.5) + caDot(206, 88, 4.5);
  // Sprayer on the left: calcium held by amino acids, onto the fruit and young leaf, again and again.
  s += `<g transform="translate(26 54)"><rect x="-10" y="-8" width="26" height="16" rx="4" fill="#5a6b72"/><path d="M16 0 H26" stroke="#5a6b72" stroke-width="5" stroke-linecap="round"/></g>`;
  s += `<g fill="#7fb1cf">${[[62, 66], [74, 82], [86, 98], [92, 116], [70, 98], [82, 56], [104, 46], [124, 38]].map(([x, y]) => `<path d="M${x} ${y - 5} q4 5 0 8 q-4 -3 0 -8 Z"/>`).join('')}</g>`;
  // Legend chip: Ca²⁺ held between two amino acids.
  s += `<g transform="translate(46 22)">${bead(-16, 0, 0, 7)}${bead(16, 0, 3, 7)}${caDot(0, 0, 7)}</g>`;
  // "Again and again": two curved arrows in a circle.
  s += `<g transform="translate(26 92)"><path d="M-10 -2 A11 11 0 0 1 10 -4" stroke="${C.ink}" stroke-width="2.6" fill="none" marker-end="url(#${a})"/><path d="M10 4 A11 11 0 0 1 -10 6" stroke="${C.ink}" stroke-width="2.6" fill="none" marker-end="url(#${a})"/></g>`;
  s += ion(296, 182, 'Ca²⁺', CA, 16) + badge(76, 150, true);
  return svg('sc-art fold-art', `0 0 ${W} ${H}`, s, label);
}

// 5. What nitrogen clashes with. Overview: at a root, ammonium crowds out K⁺, Ca²⁺ and Mg²⁺; in a
//    spray tank, Ca²⁺ meets SO₄²⁻ and settles as a white sludge that blocks the nozzle.
function clashArt(label) {
  const W = 360, H = 196, a = uid('xa'), g = uid('xg'), r = uid('xr');
  let s = `<defs>${arrowDef(a, C.ink)}${arrowDef(g, C.nh4)}${arrowDef(r, C.bad)}</defs>`;
  s += `<rect x="0" y="0" width="172" height="${H}" fill="${C.soil}"/>` + [[20, 40], [58, 150], [140, 30], [150, 170], [30, 120], [96, 182]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.4" fill="${C.dot}"/>`).join('');
  s += `<path d="M86 0 C84 60 90 120 86 ${H}" stroke="${C.root}" stroke-width="22" fill="none" stroke-linecap="round"/><path d="M86 0 C84 60 90 120 86 ${H}" stroke="#a98058" stroke-width="10" fill="none" opacity=".55"/>`;
  s += ion(36, 34, 'NH₄⁺', C.nh4, 16) + ion(138, 70, 'NH₄⁺', C.nh4, 16) + ion(36, 104, 'NH₄⁺', C.nh4, 16);
  s += arr('M58 38 L74 44', C.nh4, g, 3) + arr('M114 72 L100 74', C.nh4, g, 3) + arr('M58 104 L74 104', C.nh4, g, 3);
  s += ion(134, 128, 'K⁺', C.wave, 16) + ion(36, 150, 'Ca²⁺', CA, 16) + ion(132, 172, 'Mg²⁺', '#5c7a8a', 16);
  s += badge(112, 116, false) + badge(66, 168, false) + badge(156, 152, false);
  s += `<rect x="172" y="0" width="16" height="${H}" fill="#fffef8"/>`;
  const tx = 206, ty = 28, tw = 116, th = 132;
  s += `<rect x="${tx}" y="${ty}" width="${tw}" height="${th}" rx="10" fill="#eef3e4" stroke="${C.ink}" stroke-width="3"/><rect x="${tx + 3}" y="${ty + 30}" width="${tw - 6}" height="${th - 33}" rx="7" fill="${C.water}" opacity=".7"/>`;
  s += `<path d="M${tx + 4} ${ty + th - 22} q14 -8 27 0 t27 0 t27 0 t27 0 v18 h-108 z" fill="#fffef8" stroke="#c9c4b4" stroke-width="1.5"/>` + [12, 30, 50, 70, 90].map(x => `<circle cx="${tx + x}" cy="${ty + th - 12}" r="2.2" fill="#d9d3c1"/>`).join('');
  s += ion(tx + 32, ty + 52, 'Ca²⁺', CA, 16) + ion(tx + 84, ty + 52, 'SO₄²⁻', '#b08a2e', 16);
  s += arr(`M${tx + 36} ${ty + 68} L${tx + 50} ${ty + th - 30}`, C.ink, a, 2.5) + arr(`M${tx + 80} ${ty + 68} L${tx + 66} ${ty + th - 30}`, C.ink, a, 2.5);
  s += `<path d="M${tx + tw} ${ty + th - 14} h22 v14" stroke="${C.ink}" stroke-width="5" fill="none" stroke-linejoin="round"/><path d="M${tx + tw + 14} ${ty + th} h16 l-4 8 h-8 z" fill="${C.ink}"/>`;
  s += badge(tx + tw + 22, ty + th + 22, false);
  return svg('sc-art clash-art', `0 0 ${W} ${H}`, s, label);
}
// One clash or match as a small picture: two products or ions, what happens, and ✗ or ✓.
function pairArt(kind, x, y) {
  const W = 204, H = 84, a = uid('pa'), ok = kind === 'help' || kind === 'ok';
  let s = `<defs>${arrowDef(a, C.ink)}</defs>`;
  const wx = ionW(x, 15), wy = ionW(y, 15);
  s += ion(92 - wx / 2, 18, x, C.ink, 15) + ion(112 + wy / 2, 18, y, C.no3, 15) + `<text x="102" y="24" text-anchor="middle" font-size="18" font-weight="700" fill="${C.ink}">+</text>`;
  const cx = 102, cy = 58;
  const g = {
    tank: `<rect x="${cx - 20}" y="${cy - 20}" width="40" height="40" rx="6" fill="${C.water}" stroke="${C.ink}" stroke-width="2.5"/><path d="M${cx - 18} ${cy + 8} q9 -5 18 0 t18 0 v10 h-36 z" fill="#fffef8" stroke="#c9c4b4"/><path d="M${cx + 20} ${cy + 12} h10 v8" stroke="${C.ink}" stroke-width="3.5" fill="none"/>`,
    bag: `<path d="M${cx - 16} ${cy - 18} h32 l4 36 h-40 z" fill="#efe6cf" stroke="${C.ink}" stroke-width="2.5"/><path d="M${cx - 12} ${cy + 18} q4 6 8 0 q4 6 8 0 q4 6 8 0" stroke="${C.wave}" stroke-width="2.5" fill="none"/><path d="M${cx + 22} ${cy + 4} q3 6 0 9 q-3 -3 0 -9" fill="${C.wave}"/>`,
    gas: `<rect x="${cx - 26}" y="${cy + 8}" width="52" height="12" rx="3" fill="${C.soil}"/>` + [-12, 0, 12].map(d => arr(`M${cx + d} ${cy + 6} q-5 -8 0 -14 q5 -6 0 -12`, C.gas, a, 2.5)).join(''),
    acid: `<text x="${cx - 6}" y="${cy + 8}" text-anchor="middle" font-size="18" font-weight="700" fill="${C.ink}">pH</text>` + arr(`M${cx + 18} ${cy - 10} L${cx + 18} ${cy + 12}`, C.bad, a, 3.5),
    root: `<path d="M${cx} ${cy - 22} C${cx - 2} ${cy - 4} ${cx + 2} ${cy + 6} ${cx} ${cy + 22}" stroke="${C.root}" stroke-width="12" stroke-linecap="round" fill="none"/>` + arr(`M${cx - 30} ${cy} L${cx - 10} ${cy}`, C.nh4, a, 3) + `<path d="M${cx + 30} ${cy} L${cx + 12} ${cy}" stroke="${C.wave}" stroke-width="3" stroke-dasharray="4 4"/>`,
    help: `<path d="M${cx} ${cy - 22} C${cx - 2} ${cy - 4} ${cx + 2} ${cy + 6} ${cx} ${cy + 22}" stroke="${C.root}" stroke-width="12" stroke-linecap="round" fill="none"/>` + arr(`M${cx - 30} ${cy - 6} L${cx - 10} ${cy - 2}`, C.no3, a, 3) + arr(`M${cx + 30} ${cy + 6} L${cx + 10} ${cy + 2}`, C.wave, a, 3),
    warn: `<path d="M${cx} ${cy - 22} L${cx + 22} ${cy + 18} H${cx - 22} Z" fill="#f1b44c" stroke="${C.ink}" stroke-width="2.5" stroke-linejoin="round"/><path d="M${cx} ${cy - 8} V${cy + 6}" stroke="${C.ink}" stroke-width="3.5" stroke-linecap="round"/><circle cx="${cx}" cy="${cy + 12}" r="2.2" fill="${C.ink}"/>`,
    crack: `<circle cx="${cx}" cy="${cy}" r="18" fill="#fffef8" stroke="#8b8b80" stroke-width="3"/><circle cx="${cx}" cy="${cy}" r="12" fill="#e9eee0"/><path d="M${cx - 4} ${cy - 20} l6 10 l-6 8 l7 9" stroke="${C.bad}" stroke-width="2.5" fill="none"/>`,
    tie: `<rect x="${cx - 26}" y="${cy + 6}" width="52" height="14" rx="3" fill="${C.soil}"/>` + [-18, -6, 6].map(d => `<rect x="${cx + d}" y="${cy - 2}" width="14" height="6" rx="2" fill="#b5824a"/>`).join('') + `<circle cx="${cx + 22}" cy="${cy - 14}" r="5" fill="${C.microbe}"/>`,
    ok: `<circle cx="${cx}" cy="${cy}" r="16" fill="#e9eee0" stroke="${C.good}" stroke-width="2.5"/>`,
  }[kind] || '';
  s += g + badge(166, 62, ok);
  return svg('pair-art', `0 0 ${W} ${H}`, s);
}

// 6. Nitrogen and fruit quality. Overview: after harvest, nitrogen feeds new leaves (✓); the fruit
//    then grows slowly, swells fast and fills (days after flowering from the Monthong study);
//    a new leaf flush during the swell pulls Ca²⁺ away from the fruit (✗); nitrogen near harvest (✗).
function fqArt(label) {
  const W = 400, H = 210, a = uid('fa'), r = uid('fr');
  let s = `<defs>${arrowDef(a, C.ink)}${arrowDef(r, C.bad)}</defs><rect x="0" y="0" width="${W}" height="${H}" fill="${C.sky}"/>`;
  // after harvest: new leaves + nitrogen ✓
  s += `<path d="M34 150 V96" stroke="${C.root}" stroke-width="5"/>` + leaf(26, 100, -35, '#5f9a3a', 1.6) + leaf(42, 110, 35, '#5f9a3a', 1.5) + leaf(34, 92, 80, '#7fb04a', 1.3);
  s += ion(36, 178, '46-0-0', C.nh4, 14) + badge(68, 150, true);
  s += `<rect x="86" y="0" width="5" height="${H}" fill="#fffef8"/>`;
  // growth curve
  const X = d => 104 + d * 2.05, Y = v => 168 - v * 120; // d days 0..125, v 0..1
  s += `<path d="M${X(0)} 168 H${X(128)}" stroke="${C.ink}" stroke-width="2.5"/>` + [0, 57, 90, 125].map(d => `<path d="M${X(d)} 168 v6" stroke="${C.ink}" stroke-width="2"/><text x="${X(d)}" y="${192}" text-anchor="middle" font-size="15" font-weight="700" fill="#14261f">${d}</text>`).join('');
  s += `<rect x="${X(57)}" y="40" width="${X(90) - X(57)}" height="128" fill="#d9eea3" opacity=".55"/>`;
  s += `<path d="M${X(0)} ${Y(.03)} C${X(40)} ${Y(.08)} ${X(52)} ${Y(.15)} ${X(62)} ${Y(.3)} S${X(85)} ${Y(.85)} ${X(98)} ${Y(.93)} S${X(118)} ${Y(1)} ${X(125)} ${Y(1)}" fill="none" stroke="${C.ink}" stroke-width="3.5"/>`;
  const fruit = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})"><ellipse cx="0" cy="0" rx="12" ry="14" fill="#9bb24a" stroke="#5f7a2c" stroke-width="2"/>${[-8, 0, 8].map(dx => `<path d="M${dx - 3} -4 l3 -5 l3 5 M${dx - 3} 6 l3 -5 l3 5" stroke="#5f7a2c" stroke-width="1.4" fill="none"/>`).join('')}</g>`;
  s += fruit(X(20), Y(.06) - 16, .55) + fruit(X(74), Y(.62) - 10, .85) + fruit(X(118), Y(1) - 22, 1.2);
  // leaf flush pulling calcium during the swell
  s += `<path d="M${X(66)} 28 v-14" stroke="${C.root}" stroke-width="3"/>` + leaf(X(66) - 9, 16, -40, '#7fb04a', 1.3) + leaf(X(66) + 9, 14, 40, '#7fb04a', 1.3);
  s += ion(X(66) + 46, 22, 'Ca²⁺', CA, 14) + arr(`M${X(74) + 6} ${Y(.62) - 26} Q${X(80)} 60 ${X(66) + 10} 34`, C.bad, r, 2.5) + badge(X(66) - 26, 30, false);
  // nitrogen close to harvest ✗
  s += ion(X(108), 124, '46-0-0', C.nh4, 14) + badge(X(108) + 44, 124, false);
  return svg('sc-art fq-art', `0 0 ${W} ${H}`, s, label);
}
// One small picture for each fruit quality: swelling, sweetness, sourness, firmness, keeping, colour.
function qualityArt(k) {
  const W = 200, H = 96, a = uid('qa');
  const f = (x, y, rx, ry, fill = '#e0a53a', st = '#9a6a1e') => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}" stroke="${st}" stroke-width="2.5"/>`;
  let s = `<defs>${arrowDef(a, C.ink)}</defs>`;
  s += [
    f(40, 58, 14, 16) + arr('M66 58 H112', C.ink, a, 3) + f(150, 52, 30, 34),
    f(60, 52, 30, 34) + `<text x="140" y="46" text-anchor="middle" font-size="22" font-weight="700" fill="${C.ink}">°Bx</text><path d="M118 62 h44" stroke="${C.ink}" stroke-width="2"/><text x="140" y="84" text-anchor="middle" font-size="18" font-weight="700" fill="${C.ink}">?</text>`,
    `<circle cx="60" cy="50" r="32" fill="#f4e27a" stroke="#b39a1e" stroke-width="2.5"/>` + [0, 60, 120, 180, 240, 300].map(d => `<path d="M60 50 l${(26 * Math.cos(d * Math.PI / 180)).toFixed(1)} ${(26 * Math.sin(d * Math.PI / 180)).toFixed(1)}" stroke="#b39a1e" stroke-width="2"/>`).join('') + `<text x="140" y="58" text-anchor="middle" font-size="22" font-weight="700" fill="${C.ink}">pH ?</text>`,
    f(60, 56, 30, 32) + `<path d="M34 46 q-6 14 0 22" stroke="#9a6a1e" stroke-width="3" fill="none"/>` + `<path d="M150 56 c-16 0 -24 -10 -30 -18 c10 2 18 6 30 8 z" fill="#e8c9a8" stroke="${C.ink}" stroke-width="2"/>` + arr('M118 48 L94 52', C.ink, a, 3),
    `<rect x="24" y="44" width="110" height="44" rx="4" fill="#d8b98a" stroke="#8a6a3a" stroke-width="2.5"/>` + f(56, 40, 20, 18) + f(102, 40, 20, 18) + `<circle cx="110" cy="34" r="6" fill="#6b4a2a"/><circle cx="96" cy="44" r="4" fill="#6b4a2a"/>` + badge(166, 50, false),
    `<path d="M60 18 a32 34 0 0 0 0 68 z" fill="#5f9a3a" stroke="#3e6a24" stroke-width="2.5"/><path d="M60 18 a32 34 0 0 1 0 68 z" fill="#e3893a" stroke="#a5561e" stroke-width="2.5"/>` + ion(150, 52, '46-0-0', C.nh4, 14),
  ][k] || '';
  return svg('pair-art q-art', `0 0 ${W} ${H}`, s);
}
// Small fruit drawings for the fruit buttons' cards (same order as fruitQ.fruits).
function fruitIcon(i) {
  const g = [
    `<ellipse cx="32" cy="34" rx="22" ry="24" fill="#9bb24a" stroke="#5f7a2c" stroke-width="2.5"/>${[14, 24, 34, 44].map(y => [18, 28, 38, 48].map(x => `<path d="M${x - 3} ${y + 3} l3 -6 l3 6" stroke="#5f7a2c" stroke-width="1.6" fill="none"/>`).join('')).join('')}<path d="M32 10 v-6" stroke="#6b4a2a" stroke-width="3"/>`,
    `<path d="M14 36 C10 16 36 6 50 20 C60 32 46 58 30 56 C20 55 16 46 14 36 Z" fill="#f2b33a" stroke="#b37a1e" stroke-width="2.5"/><path d="M40 12 l6 -6" stroke="#3e6a24" stroke-width="3"/>`,
    `<circle cx="32" cy="34" r="18" fill="#c8302e" stroke="#8a1e1c" stroke-width="2.5"/>${Array.from({ length: 16 }, (_, k) => { const t = k * Math.PI / 8; return `<path d="M${(32 + 18 * Math.cos(t)).toFixed(1)} ${(34 + 18 * Math.sin(t)).toFixed(1)} q${(6 * Math.cos(t + .6)).toFixed(1)} ${(6 * Math.sin(t + .6)).toFixed(1)} ${(8 * Math.cos(t)).toFixed(1)} ${(8 * Math.sin(t)).toFixed(1)}" stroke="#5f9a3a" stroke-width="2" fill="none"/>`; }).join('')}`,
    `<circle cx="32" cy="36" r="20" fill="#5b2a4e" stroke="#3a1530" stroke-width="2.5"/><path d="M20 20 q12 -10 24 0 q-6 6 -12 2 q-6 4 -12 -2 z" fill="#5f9a3a" stroke="#3e6a24" stroke-width="2"/>`,
    `<ellipse cx="32" cy="40" rx="15" ry="18" fill="#e0a53a" stroke="#9a6a1e" stroke-width="2.5"/>${[30, 38, 46].map(y => `<path d="M20 ${y} l24 -6 M20 ${y - 6} l24 6" stroke="#9a6a1e" stroke-width="1.3"/>`).join('')}<path d="M32 22 l-8 -14 M32 22 l0 -18 M32 22 l8 -14" stroke="#3e6a24" stroke-width="3.5" stroke-linecap="round"/>`,
    `<path d="M14 18 C14 44 30 56 52 50 C34 46 24 34 22 16 Z" fill="#f2d23a" stroke="#a5901e" stroke-width="2.5"/><path d="M14 18 l-2 -6" stroke="#6b4a2a" stroke-width="3"/>`,
    `<path d="M20 14 C10 26 12 50 32 56 C52 50 54 26 44 14 C40 8 24 8 20 14 Z" fill="#f2a03a" stroke="#a5661e" stroke-width="2.5"/><path d="M32 12 v-6" stroke="#3e6a24" stroke-width="3"/>`,
    `<circle cx="32" cy="34" r="21" fill="#f28c1e" stroke="#b3601e" stroke-width="2.5"/><circle cx="27" cy="28" r="2" fill="#fff2" /><path d="M32 13 l6 -6" stroke="#3e6a24" stroke-width="3"/>`,
    `<circle cx="32" cy="34" r="20" fill="#a8c95a" stroke="#6a8a2e" stroke-width="2.5"/><circle cx="32" cy="14" r="2.5" fill="#6b4a2a"/>`,
    `<ellipse cx="32" cy="36" rx="17" ry="21" fill="#d83a7a" stroke="#9a1e52" stroke-width="2.5"/>${[[16, 26, -40], [48, 26, 40], [18, 46, -30], [46, 46, 30], [32, 16, 0]].map(([x, y, rot]) => `<path d="M${x} ${y} l${rot < 0 ? -8 : rot > 0 ? 8 : 0} -6" stroke="#5f9a3a" stroke-width="3.5" stroke-linecap="round"/>`).join('')}`,
    `${[[24, 30], [40, 28], [32, 44], [20, 46], [44, 46]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="10" fill="#c9a46a" stroke="#8a6a3a" stroke-width="2"/>`).join('')}<path d="M32 18 v-10" stroke="#6b4a2a" stroke-width="2.5"/>`,
  ][i] || '';
  return `<svg class="fruit-ico" viewBox="0 0 64 64" aria-hidden="true">${g}</svg>`;
}

// ---- My tree today, young trees, two crops, ground and fixes ----
// Pictures for the answer tool and its sections. Only shapes, grades and ✓/✗, no words.
const durianFruit = (x, y, r = 12) => `<g><ellipse cx="${x}" cy="${y}" rx="${r * .85}" ry="${r}" fill="#9bb24a" stroke="#5f7a2c" stroke-width="2"/>${[-.45, 0, .45].map(dx => `<path d="M${(x + dx * r).toFixed(1)} ${(y - r * .55).toFixed(1)} v${(r * 1.1).toFixed(1)}" stroke="#5f7a2c" stroke-width="1.4" stroke-dasharray="2 3"/>`).join('')}<path d="M${x} ${y - r} v-6" stroke="#6b4a2a" stroke-width="2.2"/></g>`;
const flowerDot = (x, y) => `<g><circle cx="${x}" cy="${y}" r="5" fill="#f5efd6" stroke="#b9a66a" stroke-width="1.6"/><circle cx="${x}" cy="${y}" r="1.8" fill="#c9a43a"/></g>`;
// A durian tree: trunk and a round canopy. s scales it; cx, gy = base of trunk.
function durianTree(cx, gy, s = 1, canopy = '#4f8a3c') {
  const h = 70 * s, r = 42 * s;
  return `<path d="M${cx - 5 * s} ${gy} L${cx - 4 * s} ${gy - h + r * .4} L${cx + 4 * s} ${gy - h + r * .4} L${cx + 5 * s} ${gy} Z" fill="${C.root}"/><ellipse cx="${cx}" cy="${gy - h}" rx="${r}" ry="${r * .78}" fill="${canopy}" stroke="#2f5f2a" stroke-width="2"/>`;
}
const granules = (pts) => pts.map(([x, y]) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3" fill="${C.prill}" stroke="${C.prillLine}" stroke-width="1.2"/>`).join('');
const bagShape = (x, y, t, col = C.nh4) => `<g><path d="M${x - 24} ${y - 26} h48 l5 52 h-58 z" fill="#f3ecd8" stroke="#8a7a5a" stroke-width="2"/>${ion(x, y, t, col, 13)}</g>`;
const cloud = (x, y, s = 1) => `<path d="M${x - 30 * s} ${y + 10 * s} a14 14 0 0 1 4 -27 a19 19 0 0 1 36 -6 a14 14 0 0 1 20 33 z" fill="#c9d3d8" stroke="#7f8a84" stroke-width="2"/>`;
const sprayer = (x, y) => `<g><rect x="${x - 9}" y="${y - 4}" width="18" height="30" rx="4" fill="#6fa0c4" stroke="#3f6f94" stroke-width="2"/><path d="M${x - 4} ${y - 4} v-8 h14" stroke="#3f6f94" stroke-width="3" fill="none"/>${[[18, -16], [24, -10], [22, -22]].map(([dx, dy]) => `<circle cx="${x + dx}" cy="${y + dy}" r="2" fill="#6fa0c4"/>`).join('')}</g>`;

// The verdict on the answer card: feed (bag to soil), wait (rain cloud and a pause), stop (no N, only K),
// water (bag plus watering can).
function verdictArt(v) {
  const a = uid('va');
  let s = `<defs>${arrowDef(a, C.ink)}</defs><rect y="70" width="200" height="26" fill="${C.soil}"/>`;
  if (v === 'feed' || v === 'due') s += bagShape(52, 40, 'N P K') + arr('M86 46 Q112 40 128 64', C.ink, a, 3) + durianTree(160, 72, .62) + granules([[124, 76], [134, 79], [146, 76], [176, 78], [188, 76]]);
  else if (v === 'none') s += durianTree(66, 72, .62) + `<g><circle cx="140" cy="40" r="22" fill="#fffef8" stroke="${C.ink}" stroke-width="3"/><rect x="131" y="29" width="6" height="22" fill="${C.ink}"/><rect x="143" y="29" width="6" height="22" fill="${C.ink}"/></g>`;
  else if (v === 'wait') s += cloud(70, 28) + raindrops([[52, 46], [66, 50], [80, 46], [94, 50]], 12) + `<g><circle cx="160" cy="40" r="22" fill="#fffef8" stroke="${C.ink}" stroke-width="3"/><rect x="151" y="29" width="6" height="22" fill="${C.ink}"/><rect x="163" y="29" width="6" height="22" fill="${C.ink}"/></g>`;
  else if (v === 'stop') s += bagShape(52, 40, '46-0-0', C.nh4) + badge(80, 18, false) + bagShape(146, 40, '0-0-50', C.no3) + badge(174, 18, true);
  else s += bagShape(52, 40, 'N P K') + `<g><path d="M122 34 h38 v30 h-38 z" fill="#6fa0c4" stroke="#3f6f94" stroke-width="2"/><path d="M160 40 l24 -12" stroke="#3f6f94" stroke-width="4" stroke-linecap="round"/><path d="M128 34 q14 -18 26 0" stroke="#3f6f94" stroke-width="3" fill="none"/></g>` + raindrops([[184, 34], [190, 42]], 10);
  return svg('pair-art verdict-art', '0 0 200 96', s);
}

// Young trees: fertiliser in a ring under the canopy edge on flat ground (left); on a slope, four covered
// holes at the canopy edge (right). Malaysian DOA durian package (2012), p. 25.
function youngArt(label) {
  const a = uid('ya');
  let s = `<defs>${arrowDef(a, C.ink)}</defs><rect width="360" height="170" fill="${C.sky}"/>`;
  s += `<rect y="128" width="170" height="42" fill="${C.soil}"/>` + durianTree(85, 130, .78);
  const ring = []; for (let i = 0; i < 9; i++) ring.push([40 + i * 3.6, 134 + (i % 2) * 4], [118 + i * 3.6, 134 + ((i + 1) % 2) * 4]);
  s += granules(ring) + arr('M52 150 H118', C.ink, a, 2.5) + arr('M118 150 H52', C.ink, a, 2.5) + `<path d="M85 120 v40" stroke="${C.bad}" stroke-width="2.5" stroke-dasharray="4 3"/>` + badge(85, 156, false);
  s += `<path d="M190 170 L190 150 L360 92 L360 170 Z" fill="${C.soil}"/>` + durianTree(275, 121, .7);
  [[244, 132], [258, 127], [294, 115], [308, 110]].forEach(([x, y]) => { s += `<path d="M${x - 6} ${y} q6 10 12 0" fill="#8c6a45" stroke="#6b4a2a" stroke-width="1.5"/>` + granules([[x - 2, y + 3], [x + 3, y + 3]]); });
  s += raindrops([[212, 20], [226, 26], [240, 20]], 12) + arr('M206 150 L196 160', '#4f86a8', a, 3);
  return svg('young-art', '0 0 360 170', s, label);
}

// Two crops on one tree: large fruit kept, new flowers removed.
function seasonArt(label) {
  let s = `<rect width="300" height="160" fill="${C.sky}"/><rect y="138" width="300" height="22" fill="${C.soil}"/>` + durianTree(150, 140, 1.1);
  s += durianFruit(118, 98, 14) + durianFruit(178, 96, 14) + badge(150, 104, true);
  s += [[112, 44], [124, 38], [178, 42], [190, 50]].map(([x, y]) => flowerDot(x, y)).join('') + badge(206, 34, false);
  return svg('season-art', '0 0 300 160', s, label);
}

// One picture per kind of ground, in the order of ground.items: slope, peat, sand, clay, heavy rain.
function groundArt(k) {
  const a = uid('ga'), b = uid('gb');
  let s = `<defs>${arrowDef(a, '#4f86a8')}${arrowDef(b, C.ink)}</defs><rect width="200" height="96" fill="${C.sky}"/>`;
  if (k === 0) s += `<path d="M0 96 V70 L200 20 V96 Z" fill="${C.soil}"/>` + raindrops([[30, 8], [50, 14], [70, 8]], 12) + granules([[120, 44], [130, 42], [140, 39]]) + arr('M110 52 Q70 66 26 78', '#4f86a8', a, 3) + granules([[40, 74], [52, 71]]);
  else if (k === 1) s += `<rect y="40" width="200" height="56" fill="#4e3a2a"/><rect y="52" width="200" height="44" fill="${C.water}" fill-opacity=".55"/><path d="M0 52 h200" stroke="${C.wave}" stroke-width="2.5" stroke-dasharray="8 5"/>` + `<path d="M100 40 v-22" stroke="${C.root}" stroke-width="5"/><ellipse cx="100" cy="16" rx="26" ry="14" fill="#b6c76a" stroke="#7a8a3a" stroke-width="2"/>`;
  else if (k === 2) s += `<rect y="36" width="200" height="60" fill="${C.sand}"/>` + Array.from({ length: 30 }, (_, i) => `<circle cx="${(i * 37) % 200}" cy="${42 + (i * 13) % 50}" r="1.6" fill="${C.sandDot}"/>`).join('') + raindrops([[60, 6], [80, 12], [100, 6]], 12) + granules([[70, 40], [84, 40], [98, 40]]) + arr('M84 48 V88', '#4f86a8', a, 3) + ion(150, 78, 'NO₃⁻', C.no3, 13);
  else if (k === 3) s += `<rect y="40" width="200" height="56" fill="#b9a58a"/><path d="M30 44 q40 -10 80 0 q30 8 60 0 v8 h-140 z" fill="${C.water}" stroke="${C.wave}" stroke-width="2"/>` + wisps([70, 110, 150], 36, 6) + ion(110, 76, 'NO₃⁻', C.no3, 13);
  else s += cloud(60, 26) + raindrops([[40, 44], [54, 50], [68, 44], [82, 50]], 12) + `<rect y="70" width="200" height="26" fill="${C.soil}"/>` + granules([[120, 72], [132, 72], [144, 72]]) + arr('M150 80 H194', '#4f86a8', a, 3) + sun(170, 26, 10) + wisps([126, 138], 64, 44);
  return svg('pair-art ground-art', '0 0 200 96', s);
}

// Fixes: flush while fruit grows (new leaves + spray), fertiliser against the trunk (rake it out),
// heavy rain right after feeding (washed away).
function fixArt(k) {
  const a = uid('fa');
  let s = `<defs>${arrowDef(a, C.ink)}</defs><rect width="200" height="96" fill="${C.sky}"/><rect y="78" width="200" height="18" fill="${C.soil}"/>`;
  if (k === 0) s += `<path d="M60 78 V30" stroke="${C.root}" stroke-width="6"/>` + durianFruit(60, 58, 13) + [[44, 30, -30], [52, 22, -60], [70, 22, 60], [78, 30, 30]].map(([x, y, r]) => leaf(x, y, r, '#c98a5a', 1.1)).join('') + sprayer(140, 44) + arr('M128 34 L92 28', C.ink, a, 2.5);
  else if (k === 1) s += `<path d="M70 78 V24" stroke="${C.root}" stroke-width="9"/>` + granules([[60, 76], [64, 72], [76, 74], [80, 76], [70, 70]]) + badge(92, 54, false) + arr('M96 82 H160', C.ink, a, 3) + granules([[150, 80], [164, 80], [178, 80]]) + badge(170, 54, true);
  else s += cloud(70, 26) + raindrops([[50, 44], [64, 50], [78, 44], [92, 50]], 12) + bagShape(150, 34, 'N P K') + granules([[120, 80], [134, 80]]) + arr('M140 86 H196', '#4f86a8', a, 3);
  return svg('pair-art fix-art', '0 0 200 96', s);
}
