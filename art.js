// Drawn pictures for the calendar, leaf signs and fertiliser library. No words inside the
// drawings except stage numbers, so they work in every language.

// Bar heights = kg of N (green) and K2O (orange) in one dose of the Thai DOA programme
// (mid-point of each range, 110 px per kg): after harvest 15-15-15 x 1.5 kg; flush 16-16-16 x 2.5 kg;
// before flowering 8-24-24 x 2.5 kg; flowering 16-16-16 x 1.5 kg; fruit growth average of its four doses.
const STAGE_BARS = [[25, 25], [44, 44], [22, 66], [26, 26], [24, 44]];

function stageIcon(i, x) {
  const trunk = `<path d="M${x - 5} 128 L${x - 4} 96 L${x + 4} 96 L${x + 5} 128 Z" fill="#6b4f35"/>`;
  const crown = (fill) => `<ellipse cx="${x}" cy="76" rx="34" ry="28" fill="${fill}"/>`;
  const durian = (cx, cy) => `<g><ellipse cx="${cx}" cy="${cy}" rx="8" ry="10" fill="#9bb040" stroke="#5f7a22" stroke-width="2" stroke-dasharray="2 2"/><path d="M${cx} ${cy - 10} v-6" stroke="#6b4f35" stroke-width="2"/></g>`;
  if (i === 0) return trunk + crown('#5f8a45') + `<path d="M${x - 18} 70 l10 8 M${x + 6} 64 l10 10" stroke="#3e5f2e" stroke-width="3"/>` + `<g transform="translate(${x + 20} 120)"><circle r="7" fill="#9bb040" stroke="#5f7a22" stroke-width="2"/></g><g transform="translate(${x + 32} 124)"><circle r="6" fill="#9bb040" stroke="#5f7a22" stroke-width="2"/></g>`;
  if (i === 1) return trunk + crown('#4f7a3c') + [[-18, 58], [4, 50], [20, 66], [-4, 72]].map(([dx, dy]) => `<ellipse cx="${x + dx}" cy="${dy}" rx="10" ry="5" fill="#c58a4a" transform="rotate(-25 ${x + dx} ${dy})"/>`).join('');
  if (i === 2) return trunk + crown('#2f5f34') + `<circle cx="${x + 30}" cy="34" r="12" fill="#e1b23a"/><g stroke="#e1b23a" stroke-width="3">${[0, 60, 120, 180, 240, 300].map(a => { const r = a * Math.PI / 180; return `<path d="M${x + 30 + 16 * Math.cos(r)} ${34 + 16 * Math.sin(r)} l${6 * Math.cos(r)} ${6 * Math.sin(r)}"/>`; }).join('')}</g><path d="M${x - 30} 134 l8 -6 l6 6 l8 -6" stroke="#a9845a" stroke-width="2" fill="none"/>`;
  if (i === 3) return trunk + crown('#3e6b3a') + [[-20, 92], [-6, 100], [12, 96], [24, 90]].map(([dx, dy]) => `<g><path d="M${x + dx} ${dy - 8} v8" stroke="#6b4f35" stroke-width="2"/><circle cx="${x + dx}" cy="${dy + 2}" r="5" fill="#fffef8" stroke="#d8cfa0" stroke-width="2"/></g>`).join('');
  return trunk + crown('#3e6b3a') + durian(x - 16, 104) + durian(x + 14, 108);
}
function calendarArt(active) {
  const cols = [0, 1, 2, 3, 4];
  return `<svg class="cal-art" viewBox="0 0 500 236" role="img" aria-hidden="true">
<path d="M18 186 H482" stroke="#a9845a" stroke-width="2"/>
${cols.map(i => {
    const x = 50 + i * 100, [n, k] = STAGE_BARS[i], on = i === active;
    return `<g class="cal-col${on ? ' on' : ''}" data-stage="${i}" role="button" tabindex="-1">
<rect x="${x - 48}" y="4" width="96" height="228" rx="10" fill="${on ? '#fbf1e6' : 'transparent'}" stroke="${on ? '#c27642' : 'transparent'}" stroke-width="3"/>
${stageIcon(i, x)}
<rect x="${x - 22}" y="${186 - n}" width="18" height="${n}" rx="3" fill="#4f8a3c"/>
<rect x="${x + 4}" y="${186 - k}" width="18" height="${k}" rx="3" fill="#d08a3e"/>
<circle cx="${x}" cy="210" r="17" fill="${on ? '#c27642' : '#183f33'}"/><text x="${x}" y="218" text-anchor="middle" fill="#fffef8" font-size="22" font-weight="800">${i + 1}</text>
${i < 4 ? `<path d="M${x + 40} 210 h18" stroke="#8a9c72" stroke-width="3" marker-end="url(#calArrow)"/>` : ''}
</g>`;
  }).join('')}
<defs><marker id="calArrow" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="M0 0 L10 5 L0 10 Z" fill="#8a9c72"/></marker></defs>
</svg>`;
}

// One durian-like leaf (long, narrow, pointed tip), drawn in three states.
function leafArt(kind) {
  const shape = 'M60 12 C84 40 90 110 74 168 C70 182 64 192 60 200 C56 192 50 182 46 168 C30 110 36 40 60 12 Z';
  const id = 'lf' + kind;
  const fills = {
    ok: `<path d="${shape}" fill="#2f6b3a"/><path d="M52 60 C48 90 48 120 52 150" stroke="#9fc48a" stroke-width="5" opacity=".45" fill="none"/>`,
    low: `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e2cf55"/><stop offset=".55" stop-color="#d6c85a"/><stop offset="1" stop-color="#9cb64e"/></linearGradient></defs><path d="${shape}" fill="url(#${id})"/>`,
    high: `<path d="M56 10 C92 40 98 112 80 166 C74 182 64 194 56 202 C48 194 38 182 32 166 C16 112 22 40 56 10 Z" fill="#163d24"/><path d="M56 202 C56 150 56 70 56 14" stroke="#0b2414" stroke-width="2.5" fill="none"/><path d="M96 206 C88 170 92 140 112 118 C118 150 112 186 96 206 Z" fill="#a8d46e"/><path d="M96 206 C100 176 104 150 112 118" stroke="#6f9f3e" stroke-width="2" fill="none"/><g fill="#b4462e">${[[40, 70], [46, 92], [68, 84], [38, 118], [70, 132]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.6"/>`).join('')}</g>`
  };
  const rib = kind === 'high' ? '<path d="M60 200 C62 150 70 80 84 22" stroke="#0d2a18" stroke-width="2.5" fill="none" transform="rotate(0)"/>' : '<path d="M60 200 C60 150 60 70 60 14" stroke="#1d4a2a" stroke-width="2.5" fill="none" opacity=".6"/>';
  return `<svg class="leaf-art" viewBox="0 0 120 210" aria-hidden="true">${fills[kind]}${kind === 'high' ? '' : rib}</svg>`;
}

// Small fertiliser pictures: granules of each kind.
function fertIcon(key) {
  const g = (pts, fill, stroke = '#8b8b80', r = 6) => pts.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="1.5"/>`).join('');
  const pile = [[16, 44], [28, 44], [40, 44], [52, 44], [22, 33], [34, 33], [46, 33], [28, 22], [40, 22], [34, 12]];
  const icons = {
    urea: g(pile, '#fffef8'),
    as: pile.map(([x, y]) => `<rect x="${x - 5}" y="${y - 5}" width="10" height="10" fill="#f4f1e8" stroke="#8b8b80" stroke-width="1.5" transform="rotate(20 ${x} ${y})"/>`).join(''),
    can: g(pile, '#c9c3b5', '#7a7468'),
    npk: pile.map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="6" fill="${['#d6b04a', '#c9705a', '#6f9fc2'][i % 3]}" stroke="#7a7468" stroke-width="1.5"/>`).join(''),
    npkb: pile.map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="6" fill="${['#c9705a', '#c9705a', '#d6b04a'][i % 3]}" stroke="#7a7468" stroke-width="1.5"/>`).join(''),
    npkc: g(pile, '#5f8fc0', '#3e5f80'),
    npkk: g(pile, '#d08a3e', '#8a5a22'),
    coat: pile.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6.5" fill="#e8d9a0" stroke="#b08a2a" stroke-width="2.5"/><circle cx="${x}" cy="${y}" r="2.5" fill="#fffef8"/>`).join(''),
    compost: `<path d="M6 50 Q34 6 62 50 Z" fill="#5c4632"/>` + g([[20, 42], [34, 30], [46, 40], [30, 46]], '#8c6a45', '#3e2f22', 3)
  };
  return `<svg class="fert-icon" viewBox="0 0 68 56" aria-hidden="true">${icons[key] || ''}</svg>`;
}
function speedMeter(key) {
  const n = { fast: 3, mid: 2, slow: 1 }[key] || 1;
  return `<svg class="speed" viewBox="0 0 66 18" aria-hidden="true">${[0, 1, 2].map(i => `<rect x="${i * 22}" y="2" width="18" height="14" rx="3" fill="${i < n ? '#183f33' : '#dce0d2'}"/>`).join('')}</svg>`;
}
