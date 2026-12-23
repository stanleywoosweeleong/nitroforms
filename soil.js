// Below-ground scene: several nitrogen processes happening at once around one tree's roots,
// then how roots and the tree respond as soil conditions change.
// Figures quoted here come from the sources listed in soilSources (also shown in the Sources dialog).
const soilSteps = [
  ['Urea turns into ammonium', 'Urea → NH₄⁺', 'Urease, an enzyme on soil and plant residue, splits urea. In moist soil this takes about 2 to 4 days, faster on high-pH soil. It does not start in completely dry soil.', 'Spread urea when the soil is moist and rain or irrigation is likely, so it is washed into the soil.'],
  ['Ammonia escapes to the air', 'NH₃ ↑', 'Urea left on the surface releases ammonia gas. Loss rises with heat and high pH: in one test, about 18% of the N was lost in 4 days at pH 7.0, but about 1% at pH 5.0.', 'About 6 mm of rain (0.25 inch) is enough to move urea into the soil. Do not leave it lying on the surface for days.'],
  ['Ammonium is held by soil', 'NH₄⁺ + clay / humus', 'Ammonium has a positive charge, so negatively charged clay and organic matter hold it. Held ammonium does not wash down easily.', 'Keep and build organic matter (mulch, compost) so the soil can hold more ammonium for the roots.'],
  ['Microbes turn ammonium into nitrate', 'NH₄⁺ → NO₃⁻', 'Soil microbes need air to do this. It runs fast in warm, moist, airy soil and makes the soil more acid each time.', 'Good drainage keeps this working. Ammonium fertilisers acidify soil over time, so check soil pH regularly.'],
  ['Roots take up ammonium and nitrate', 'NH₄⁺ + NO₃⁻ → root', 'Roots take up both forms. Most nitrate reaches the root carried in the water the tree pulls in, so uptake needs moist soil and working leaves.', 'Healthy feeder roots and moist soil matter as much as the fertiliser itself.'],
  ['Roots grow toward the nitrogen', 'Root cluster', 'Where a patch of soil is rich in nitrogen, especially nitrate, side roots branch and multiply into it. Roots stay sparse where nutrients are scarce.', 'Spread fertiliser evenly under the canopy out to the drip line, at least 45 cm from the trunk, where feeder roots can find it.'],
  ['Nitrate washes below the roots', 'NO₃⁻ ↓', 'Nitrate has a negative charge, so soil does not hold it. Heavy rain carries it down, past the roots, toward groundwater. Sandy soil loses it most easily.', 'Give smaller doses more often instead of one big dose, and avoid applying just before heavy rain.'],
  ['Waterlogged soil turns nitrate into gas', 'NO₃⁻ → N₂O, N₂ ↑', 'When soil stays saturated for 2 to 3 days in warm weather, microbes without air use nitrate instead and release it as gas. N₂O is a strong greenhouse gas.', 'Open drains so water does not stand for days. Do not fertilise waterlogged soil.'],
  ['Rain carries fertiliser away on top', 'Runoff →', 'Fertiliser still lying on the surface can be washed away when heavy rain comes within a few days of spreading.', 'Check the forecast. Avoid spreading when heavy rain is expected in the next few days, and split the dose.']
];
// [title, icon key, soil, roots, tree shows, do this]
const soilConditions = [
  ['Moist, airy and warm', 'good', 'Urea becomes ammonium within days and microbes turn it into nitrate quickly.', 'Feeder roots are active and take up both forms.', 'Even green leaves and a steady new flush.', 'This is the best time to fertilise: soil moist, roots active, rain likely to wash it in.'],
  ['Dry spell', 'dry', 'Urea barely changes and microbes slow down. Nitrate stays where it is because little water moves.', 'Nitrate rides to the root in the water the tree takes up. With little water, uptake drops.', 'Pale or yellowing leaves and wilting, even though fertiliser was applied.', 'Do not fertilise dry soil. Water first, or wait for rain. More fertiliser will not fix drought.'],
  ['Heavy rain on sandy soil', 'rain', 'Water drains straight through and carries nitrate below the roots. Sandy soil holds little water.', 'Nitrate moves out of reach, and ammonium held by clay and humus is all that stays.', 'Small, pale new leaves if the loss is large.', 'Split the dose into smaller rounds and add organic matter so the soil holds more.'],
  ['Waterlogged for days', 'flood', 'Air leaves the soil. Nitrification stops and nitrate is lost as gas after 2 to 3 saturated days.', 'Feeder roots die and slough off. Water and nitrogen uptake fall. Root rot (Phytophthora) spreads in wet, poorly drained soil.', 'Sudden wilting while the soil is wet, leaf drop, then small, pale new growth.', 'Drain the water first. Hold fertiliser until the soil has drained, because roots cannot use it now.'],
  ['Acid soil (pH below 5.5)', 'acid', 'Aluminium dissolves below about pH 5.5, and about 1,000 times more at pH 4.5. Ammonium fertilisers make soil more acid over time.', 'Aluminium damages roots so they stop growing, and they take up less water and nutrients.', 'Stunted growth and deficiency signs that fertiliser does not cure.', 'Test soil pH. Correct it with ground limestone or dolomite at a locally recommended rate.'],
  ['Fertiliser in one heap', 'heap', 'All the nitrogen sits in one spot. A heap of urea on the surface can lose ammonia, and next to the trunk few feeder roots reach it.', 'Roots branch into the rich patch, but most of the root system gets nothing.', 'Uneven growth; roots touching a heap of fertiliser can be damaged.', 'Spread evenly under the canopy to the drip line, at least 45 cm from the trunk.']
];
const soilSources = [
  ['University of Minnesota Extension · Fertilizer urea (hydrolysis 2–4 days; 0.25 inch rain; ammonia loss by pH)', 'https://extension.umn.edu/nitrogen/fertilizer-urea'],
  ['University of Minnesota Extension · Understanding nitrogen in soils (ammonium held by soil; nitrification; leaching; denitrification after 2–3 saturated days)', 'https://extension.umn.edu/nitrogen/understanding-nitrogen-soils'],
  ['Cornell NRCCA · Basic concepts of soil fertility (nitrate reaches roots by mass flow)', 'https://nrcca.cals.cornell.edu/nutrient/CA2/CA0209.php'],
  ['Hutchings & John 2004, Annals of Botany 94:1–8 · Root growth in patchy soil (roots multiply in nitrate-rich patches)', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4242367'],
  ['University of Florida IFAS Citrus REC · Flooding injury (3+ saturated days; root death; pale new growth; Phytophthora)', 'https://crec.ifas.ufl.edu/media/crecifasufledu/extension/extension-publications/2023/2023_august_flood.pdf'],
  ['Oklahoma State University Extension · Causes and effects of soil acidity (aluminium below pH 5.5; root pruning; ammonium acidifies)', 'https://extension.okstate.edu/fact-sheets/cause-and-effects-of-soil-acidity.html'],
  ['Virginia Cooperative Extension SPES-39 · N leaching potential (surface N runs off with heavy rain; split applications)', 'https://www.pubs.ext.vt.edu/content/pubs_ext_vt_edu/en/SPES/SPES-39/SPES-39-html.html'],
  ['University of New Hampshire Extension · Fertilizing fruit trees (spread under the drip line, 18 inches from the trunk)', 'https://extension.unh.edu/resource/fertilizing-fruit-trees']
];

// Small helpers for the drawing.
const pill = (x, y, t, c = '#183f33', w) => {
  const width = w || Math.max(58, t.length * 13 + 22);
  return `<g class="ion"><rect x="${x - width / 2}" y="${y - 19}" width="${width}" height="36" rx="18" fill="#fffef8" stroke="${c}" stroke-width="3"/><text x="${x}" y="${y + 7}" text-anchor="middle" fill="#14261f">${t}</text></g>`;
};
const mark = (n, x, y) => `<g class="soil-mark" data-mark="${n}" tabindex="0" role="button" aria-label="Step ${n}: ${soilSteps[n - 1][0]}"><circle cx="${x}" cy="${y}" r="21" fill="#183f33" stroke="#fffef8" stroke-width="4"/><text x="${x}" y="${y + 9}" text-anchor="middle" fill="#fffef8" font-size="26" font-weight="800">${n}</text></g>`;

function soilArt() {
  const fine = (pts) => pts.map(([a, b, c, d]) => `<path d="M${a} ${b} L${c} ${d}"/>`).join('');
  return `<svg class="soil-art" viewBox="0 0 600 760" role="img" aria-labelledby="soil-art-title">
<title id="soil-art-title">Cross-section of soil under a tree, showing nine nitrogen processes at once: urea turning into ammonium, ammonia escaping, ammonium held on clay, nitrification, root uptake, roots growing into a nitrogen patch, nitrate leaching, denitrification in waterlogged soil and surface runoff.</title>
<defs>
<pattern id="sand" width="18" height="18" patternUnits="userSpaceOnUse"><rect width="18" height="18" fill="#ead9b0"/><circle cx="4" cy="5" r="1.6" fill="#c7ad7a"/><circle cx="13" cy="12" r="1.3" fill="#c7ad7a"/></pattern>
<pattern id="top" width="24" height="24" patternUnits="userSpaceOnUse"><rect width="24" height="24" fill="#d6b68a"/><circle cx="6" cy="7" r="2.2" fill="#a9845a"/><circle cx="18" cy="17" r="1.8" fill="#8c6a45"/></pattern>
<marker id="ahG" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 Z" fill="#7f8a84"/></marker><marker id="ahB" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 Z" fill="#4f86a8"/></marker><marker id="ahD" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 Z" fill="#183f33"/></marker><marker id="ahO" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 Z" fill="#c27642"/></marker>
</defs>
<rect width="600" height="172" fill="#eef3e4"/>
<!-- rain cloud -->
<g><path d="M470 62 Q462 34 492 32 Q505 10 532 24 Q560 14 570 40 Q594 44 586 64 Z" fill="#c9d3d9"/>
<g stroke="#4f86a8" stroke-width="4" stroke-linecap="round"><path d="M486 78 L480 100"/><path d="M512 78 L506 100"/><path d="M538 78 L532 100"/><path d="M564 78 L558 100"/><path d="M498 112 L492 134"/><path d="M526 112 L520 134"/><path d="M552 112 L546 134"/></g></g>
<!-- tree: trunk, branch and leaves; one older leaf yellowing -->
<path d="M150 0 L153 132 Q144 160 112 173 L250 173 Q218 160 209 132 L212 0 Z" fill="#6b4f35"/>
<path d="M154 62 Q110 40 70 30" stroke="#6b4f35" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M208 40 Q260 28 318 6" stroke="#6b4f35" stroke-width="12" fill="none" stroke-linecap="round"/>
<g fill="#4f7a3c"><ellipse cx="262" cy="22" rx="26" ry="11" transform="rotate(-25 262 22)"/><ellipse cx="300" cy="34" rx="26" ry="11" transform="rotate(20 300 34)"/><ellipse cx="96" cy="26" rx="28" ry="11" transform="rotate(15 96 26)"/></g>
<ellipse cx="236" cy="56" rx="24" ry="10" transform="rotate(35 236 56)" fill="#d9c24a"/>
<!-- soil layers -->
<path d="M0 172 L470 172 Q530 174 600 200 L600 432 L0 432 Z" fill="url(#top)"/>
<rect y="432" width="600" height="272" fill="url(#sand)"/>
<path d="M0 432 Q150 424 300 434 T600 430" stroke="#a9845a" stroke-width="2" fill="none"/>
<path d="M0 516 Q120 500 238 540 Q290 610 226 704 L0 704 Z" fill="#a9cde2"/>
<g stroke="#5d93b5" stroke-width="2" fill="none"><path d="M18 560 q12 -6 24 0 t24 0 t24 0"/><path d="M60 620 q12 -6 24 0 t24 0 t24 0"/><path d="M20 670 q12 -6 24 0 t24 0 t24 0"/></g>
<rect y="704" width="600" height="56" fill="#9cc4dc"/>
<!-- roots -->
<g stroke="#7a5a3a" stroke-linecap="round" fill="none">
<path d="M180 176 Q250 222 372 300" stroke-width="9"/>
<path d="M176 178 Q128 258 122 392" stroke-width="9"/>
<path d="M186 180 Q232 290 246 368" stroke-width="7"/>
<path d="M170 176 Q92 198 8 228" stroke-width="7"/>
<path d="M192 178 Q300 190 456 218" stroke-width="6"/>
</g>
<g stroke="#7a5a3a" stroke-width="2.5" stroke-linecap="round" fill="none">${fine([[60,210,50,240],[100,198,96,226],[330,205,340,236],[410,210,420,240],[240,330,222,352],[150,300,170,320],[126,340,104,360],[290,245,280,270]])}</g>
<!-- nitrogen-rich patch with a cluster of fine roots -->
<ellipse cx="392" cy="312" rx="62" ry="42" fill="#e3edc2" opacity=".85"/>
<g stroke="#7a5a3a" stroke-width="2.5" stroke-linecap="round" fill="none">${fine([[372,300,350,282],[372,300,356,326],[372,300,392,282],[372,300,400,316],[384,306,410,296],[384,306,420,326],[364,296,346,302],[392,290,414,276],[396,318,430,312],[380,318,372,344],[400,312,404,342],[410,300,438,300]])}</g>
<!-- dying roots in waterlogged soil -->
<path d="M122 392 Q118 470 98 600" stroke="#3e3a35" stroke-width="7" stroke-dasharray="14 9" fill="none" stroke-linecap="round"/>
<g stroke="#3e3a35" stroke-width="2.5" stroke-dasharray="5 5" fill="none"><path d="M112 520 L80 548"/><path d="M106 560 L134 590"/></g>
<!-- urea granules on the surface and ammonia rising -->
<g fill="#fffef8" stroke="#8b8b80" stroke-width="2"><circle cx="276" cy="165" r="7"/><circle cx="294" cy="163" r="7"/><circle cx="312" cy="166" r="7"/><circle cx="330" cy="163" r="7"/><circle cx="348" cy="166" r="7"/></g>
<g stroke="#7f8a84" stroke-width="3" fill="none" stroke-linecap="round"><path d="M290 150 q-10 -16 0 -30 t0 -30"/><path d="M322 150 q-10 -16 0 -30 t0 -30" marker-end="url(#ahG)"/><path d="M350 150 q-10 -16 0 -30 t0 -30"/></g>
${pill(330, 62, 'NH₃ ↑', '#7f8a84')}
${pill(346, 214, 'Urea → NH₄⁺', '#6f9a4f', 150)}
<!-- runoff on the slope -->
<path d="M482 166 Q526 168 566 182" stroke="#4f86a8" stroke-width="5" fill="none" marker-end="url(#ahB)"/>
<g fill="#fffef8" stroke="#8b8b80" stroke-width="2"><circle cx="512" cy="161" r="6"/><circle cx="548" cy="167" r="6"/></g>
<!-- clay and humus holding ammonium -->
<g><rect x="222" y="262" width="90" height="24" rx="10" fill="#8d6b48" transform="rotate(-8 267 274)"/><rect x="236" y="296" width="80" height="22" rx="10" fill="#8d6b48" transform="rotate(6 276 307)"/>
<g fill="#fffef8" font-size="22" font-weight="800" text-anchor="middle"><text x="248" y="282">−</text><text x="272" y="279">−</text><text x="296" y="276">−</text><text x="258" y="314">−</text><text x="284" y="316">−</text></g></g>
${pill(282, 250, 'NH₄⁺', '#6f9a4f')}
${pill(306, 340, 'NH₄⁺', '#6f9a4f')}
<!-- nitrification: air pores, microbes -->
<g fill="#fffef8" stroke="#a9845a" stroke-width="2"><circle cx="476" cy="262" r="14"/><circle cx="560" cy="278" r="11"/><circle cx="566" cy="392" r="12"/></g>
<g fill="#183f33" font-size="13" font-weight="700" text-anchor="middle"><text x="476" y="267">O₂</text><text x="560" y="283">O₂</text><text x="566" y="397">O₂</text></g>
<g fill="#5f8f3e"><rect x="496" y="294" width="26" height="11" rx="5.5" transform="rotate(-20 509 299)"/><rect x="530" y="304" width="26" height="11" rx="5.5" transform="rotate(25 543 309)"/><rect x="470" y="300" width="22" height="10" rx="5" transform="rotate(10 481 305)"/></g>
${pill(506, 344, 'NH₄⁺ → NO₃⁻', '#c27642', 172)}
<!-- root uptake at a root tip -->
<g stroke="#183f33" stroke-width="3" fill="none"><path d="M196 396 L232 372" marker-end="url(#ahD)"/><path d="M300 400 L258 376" marker-end="url(#ahD)"/></g>
${pill(176, 410, 'NH₄⁺', '#6f9a4f')}
${pill(316, 412, 'NO₃⁻', '#c27642')}
<!-- leaching down to groundwater -->
<g stroke="#c27642" stroke-width="4" fill="none" stroke-dasharray="10 7"><path d="M470 400 L470 470" marker-end="url(#ahO)"/><path d="M470 520 L470 600" marker-end="url(#ahO)"/><path d="M470 640 L470 696" marker-end="url(#ahO)"/></g>
${pill(470, 496, 'NO₃⁻', '#c27642')}
${pill(470, 622, 'NO₃⁻', '#c27642')}
<!-- denitrification bubbles -->
<g fill="#fffef8" stroke="#5d93b5" stroke-width="2"><circle cx="176" cy="590" r="7"/><circle cx="190" cy="566" r="5"/><circle cx="172" cy="546" r="8"/></g>
${pill(196, 506, 'N₂O, N₂ ↑', '#5d93b5', 132)}
${pill(54, 636, 'NO₃⁻', '#c27642')}
<g fill="#14261f" font-size="22" font-weight="700"><text x="16" y="742">Groundwater</text><text x="14" y="692">Waterlogged</text><text x="296" y="470">Sandy subsoil</text><text x="330" y="376">Nitrogen-rich patch</text></g>
${mark(1, 246, 214)}${mark(2, 384, 92)}${mark(3, 212, 300)}${mark(4, 520, 244)}${mark(5, 246, 438)}${mark(6, 438, 270)}${mark(7, 528, 560)}${mark(8, 226, 600)}${mark(9, 584, 226)}
</svg>`;
}
function soilIcon(k) {
  const icons = {
    good: '<circle cx="24" cy="24" r="11" fill="#e1b23a"/><path d="M8 40 Q24 32 40 40" stroke="#6f9a4f" stroke-width="5" fill="none"/>',
    dry: '<circle cx="24" cy="16" r="9" fill="#e1b23a"/><path d="M6 32 L42 32 M10 38 L18 44 M24 38 L22 46 M34 38 L40 44" stroke="#8d6b48" stroke-width="4" fill="none" stroke-linecap="round"/>',
    rain: '<path d="M10 20 Q10 8 24 9 Q38 8 38 20 Z" fill="#9aa7af"/><path d="M14 26 L11 36 M24 26 L21 40 M34 26 L31 36" stroke="#4f86a8" stroke-width="4" stroke-linecap="round"/>',
    flood: '<path d="M4 20 q5 -5 10 0 t10 0 t10 0 t10 0 M4 32 q5 -5 10 0 t10 0 t10 0 t10 0" stroke="#4f86a8" stroke-width="4" fill="none"/><circle cx="24" cy="42" r="4" fill="#4f86a8"/>',
    acid: '<rect x="8" y="8" width="32" height="32" rx="6" fill="#f1d58a" stroke="#c27642" stroke-width="3"/><text x="24" y="31" text-anchor="middle" font-size="16" font-weight="800" fill="#14261f">pH</text>',
    heap: '<path d="M6 40 Q24 8 42 40 Z" fill="#fffef8" stroke="#8b8b80" stroke-width="3"/><path d="M4 42 L44 42" stroke="#8d6b48" stroke-width="4"/>'
  };
  return `<svg class="cond-icon" viewBox="0 0 48 48" aria-hidden="true">${icons[k]}</svg>`;
}
function soilScene() {
  return `<section class="soil-section" aria-labelledby="soil-h"><div class="section-head"><div><h2 id="soil-h">Under one tree, all at once.</h2><p>In real soil these nine changes happen at the same time, side by side. Tap a number to read what it means.</p></div><span class="tag">SOIL &amp; ROOTS</span></div>
<div class="soil-layout"><figure class="soil-figure">${soilArt()}<figcaption>Drawing, not to scale.</figcaption></figure>
<ol class="soil-steps">${soilSteps.map((s, i) => `<li id="soil-step-${i + 1}" data-step="${i + 1}"><span class="soil-num" aria-hidden="true">${i + 1}</span><div><h3>${s[0]}</h3><div class="soil-formula">${s[1]}</div><p>${s[2]}</p><p class="soil-do"><strong>Do:</strong> ${s[3]}</p></div></li>`).join('')}</ol></div>
<h2 class="cond-h">When the soil changes, the roots and the tree change too.</h2>
<div class="cond-grid">${soilConditions.map(c => `<article class="cond"><div class="cond-top">${soilIcon(c[1])}<h3>${c[0]}</h3></div><dl><dt>Soil</dt><dd>${c[2]}</dd><dt>Roots</dt><dd>${c[3]}</dd><dt>The tree shows</dt><dd>${c[4]}</dd></dl><p class="soil-do"><strong>Do:</strong> ${c[5]}</p></article>`).join('')}</div>
<p class="map-note">Yellow leaves have many causes. Check drainage, soil moisture and roots before adding more nitrogen. Figures come from the sources listed under Sources &amp; field notes; rates differ by soil, weather and crop.</p></section>`;
}
function soilHighlight(n, scroll) {
  document.querySelectorAll('.soil-mark').forEach(m => m.classList.toggle('on', m.dataset.mark === String(n)));
  document.querySelectorAll('.soil-steps li').forEach(li => li.classList.toggle('on', li.dataset.step === String(n)));
  const li = document.getElementById(`soil-step-${n}`);
  if (scroll && li) li.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}
document.addEventListener('click', e => {
  const m = e.target.closest('.soil-mark');
  if (m) soilHighlight(m.dataset.mark, true);
  const li = e.target.closest('.soil-steps li');
  if (li) soilHighlight(li.dataset.step, false);
});
document.addEventListener('keydown', e => {
  const m = e.target.closest && e.target.closest('.soil-mark');
  if (m && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); soilHighlight(m.dataset.mark, true); }
});
