// English text. Keep the same keys and array order in lang-zh.js and lang-ms.js.
window.I18N = window.I18N || {};
I18N.en = {
  btn: 'EN',
  title: 'Nitroforms — The life of nitrogen',
  desc: 'Explore nitrogen fertilizer forms, the soil nitrogen cycle, and plant nutrition from seed to harvest.',
  ui: {
    skip: 'Skip to content', brandNote: 'A FIELD GUIDE TO NITROGEN', install: 'Install app →', langBtn: 'Change language',
    eyebrow: 'SMALL ELEMENT. EXTRAORDINARY IMPACT.',
    h1: 'One element.<br>Many <em>possibilities.</em>',
    heroP: 'From the air above us to the roots below.<br>Discover how nitrogen changes form—and how every<br class="desktop"> change shapes the way plants grow.',
    explore: 'Explore the nitrogen cycle', atomicNo: 'ATOMIC NUMBER', atomicMass: 'ATOMIC MASS', macro: 'ESSENTIAL MACRONUTRIENT',
    heroArt: 'Illustration of nitrogen supporting a growing plant', plantArt: 'Leaves, stem, and branching roots', artCaption: 'THE FOUNDATION OF EVERY GREEN LEAF',
    nav: 'Explore topics', tab1: 'Nitrogen cycle', tab2: 'Fertilizer forms', tab3: 'Growth stages', tab4: 'Soil lab',
    noteTitle: 'Right source. Right rate. Right time. Right place.',
    noteText: 'Nitrogen works best when supply meets crop demand. Start with soil testing, account for all N sources, and follow local crop recommendations.',
    noteTag: 'THE 4R PRINCIPLE', footer: 'A little chemistry. A better understanding of growth.', sourcesBtn: 'Sources & field notes →', close: 'Close dialog',
    size: 'Text size', share: 'Share', shareTitle: 'Share this app', shareHint: 'Scan this code with a phone camera to open the app.', moreApps: 'More apps:', wa: 'Share on WhatsApp', copy: 'Copy link', more: 'More…', copied: 'Link copied.', copyFail: 'Could not copy. Press and hold the link above to copy it.', shareMsg: 'Nitroforms: see how nitrogen fertiliser changes in the soil and what roots do about it. Free, works offline:',
    ready: 'Ready to explore', online: '● Online', offline: '● Offline mode', offlineReady: '● Offline ready', offlineNo: 'Online · offline setup unavailable',
    upside: 'THE UPSIDE', watch: 'WATCH FOR', transformation: 'TRANSFORMATION', inField: 'IN THE FIELD', inTheField: 'In the field:'
  },
  cycle: {
    h: 'A journey through the soil.', sub: 'Select a form or transformation to follow nitrogen’s next move.', tag: 'FOLLOW THE ELEMENT',
    top1: 'THE NITROGEN PATHWAY', top2: 'AIR → SOIL → PLANT', organic: 'Organic N', mineral: 'Mineralization →', hydro: 'Hydrolysis →',
    note1: 'Two entry routes: organic N → NH₄⁺ by mineralization; urea → NH₄⁺ by hydrolysis. Nitrification connects ammonium to nitrate via nitrite (NO₂⁻).',
    exploreH: 'EXPLORE A TRANSFORMATION',
    note2: 'Roots take up NH₄⁺ and NO₃⁻. Nitrogen can also return to microbes, move below roots, or escape to the air.'
  },
  forms: [
    {id:'organic',formula:'Organic N',name:'The living reserve',label:'MICROBE-DEPENDENT RELEASE',text:'Nitrogen in manure, compost, crop residues and soil organic matter is mostly bound in organic molecules. Microbes mineralize part of it into ammonium. Release varies with temperature, moisture and material quality.',good:'Builds a reserve of N and can contribute organic matter. Manure also contains immediately available mineral N.',risk:'Release may miss crop demand. High-carbon residues can temporarily immobilize mineral N; manure still carries leaching, ammonia and runoff risks.'},
    {id:'urea',formula:'CO(NH₂)₂',name:'Urea',label:'CONCENTRATED · 46% N',text:'Urea dissolves in water. Urease catalyzes hydrolysis, producing ammonia that largely becomes ammonium in soil. The local pH rises during hydrolysis, increasing ammonia-loss risk near the surface.',good:'A concentrated, widely available N source. Incorporation or sufficient timely rain or irrigation reduces surface losses.',risk:'Surface application on warm, moist, high-pH soil or residue can lose N as ammonia. Placement too close to seed may injure germination.'},
    {id:'ammonium',formula:'NH₄⁺',name:'Ammonium',label:'PLANT-AVAILABLE · POSITIVE CHARGE',text:'Roots can take up ammonium directly. Its positive charge helps it bind to clay and organic matter. In aerated soil, microbes oxidize it through nitrite to nitrate.',good:'Less prone to leaching than nitrate in most soils. Important in flooded rice systems, where nitrification is limited in oxygen-poor soil.',risk:'Excess ammonium can be toxic and compete with uptake of other cations. Nitrification acidifies soil; surface losses as NH₃ increase with high pH.'},
    {id:'nitrate',formula:'NO₃⁻',name:'Nitrate',label:'PLANT-AVAILABLE · MOBILE IN WATER',text:'Nitrate is a major N source for most crops. Its negative charge means it is weakly retained by most soil particles and moves with soil water. Plants reduce it before building amino acids.',good:'Readily available when roots are active. Split applications can better align supply with crop demand.',risk:'Can leach below roots or be denitrified in saturated soil. Excess N can drive lush growth, lodging, delayed maturity and nitrate accumulation in some crops.'}
  ],
  processes: [
    ['Hydrolysis','Urea → NH₄⁺','Urease breaks down urea; ammonia forms and equilibrates with ammonium. Moisture enables this reaction. Warm conditions generally accelerate it.','Incorporate urea or use suitable irrigation/rainfall timing. A urease inhibitor can delay hydrolysis; it does not eliminate all losses.'],
    ['Mineralization','Organic N → NH₄⁺','Microbes release ammonium as they decompose organic matter. Warm, moist, aerated soil generally encourages release. Cold or dry soil slows it.','Credit manure, legumes and soil N supply. Organic fertilizer does not mean immediately available fertilizer.'],
    ['Nitrification','NH₄⁺ → NO₂⁻ → NO₃⁻','Microbes oxidize ammonium to nitrite, then nitrate. Oxygen is needed, and acidity is produced. Nitrite is normally a short-lived intermediate and can be toxic if it accumulates.','Nitrification inhibitors delay this conversion. Their value depends on conditions and the timing of nitrate-loss risk.'],
    ['Uptake','NH₄⁺ / NO₃⁻ → Plant N','Roots absorb both mineral forms. Nitrogen is assimilated into amino acids, proteins, nucleic acids and chlorophyll. Photosynthesis and growth depend on adequate N.','Root health, water, temperature and other nutrients all affect uptake; simply adding more N cannot fix every growth limitation.'],
    ['Immobilization','Mineral N → Microbial N','Microbes take up ammonium and nitrate while decomposing carbon-rich material. Nitrogen temporarily moves out of the pool available to crop roots.','High-carbon residues can cause short-term competition for N. This N may return through later mineralization.'],
    ['Volatilization','NH₄⁺ ⇌ NH₃ ↑','Ammonia can escape to the atmosphere, especially near surface-applied urea or manure. High pH, warmth and exposed placement increase risk.','Timely incorporation and appropriate placement reduce exposure. A light wetting may trigger hydrolysis without moving urea safely into soil.'],
    ['Leaching','NO₃⁻ ↓ Below roots','Drainage transports nitrate below the root zone. Sandy soils and heavy rain or excessive irrigation make losses more likely. Dissolved urea can also move before hydrolysis.','Split N applications, manage irrigation and use cover crops to capture residual N where suitable.'],
    ['Denitrification','NO₃⁻ → NO₂⁻ → NO → N₂O → N₂ ↑','In oxygen-limited wet soils, microbes can use nitrate instead of oxygen. Gaseous N is lost; nitrous oxide is a potent greenhouse gas. N₂O can also arise during nitrification.','Avoid large nitrate pools before saturation. Drainage management and timing matter; waterlogged roots also struggle to take up nutrients.'],
    ['Fixation','N₂ → Ammonia → Organic N','Specialized microbes convert atmospheric N₂ into biologically usable N. Legume root-nodule bacteria exchange fixed N for plant carbon. Industrial fixation supplies ammonia used to manufacture fertilizers.','Most crops cannot use N₂ gas directly. Effective legume fixation requires suitable rhizobia and growing conditions; excessive mineral N can suppress nodulation.']
  ],
  formsTab: { h: 'Different forms. Different futures.', sub: 'Compare common nitrogen sources before they enter the soil.', tag: 'FERTILIZER LIBRARY', filter: 'Filter fertilizer forms', bestAs: 'BEST UNDERSTOOD AS',
    note: 'Grades are typical, not universal. Fertilizer grade lists % N–P₂O₅–K₂O by mass. Check the actual product label. Stabilized fertilizers delay transformations; coated fertilizers control release.' },
  types: { All:'All', Amide:'Amide', Ammonium:'Ammonium', Nitrate:'Nitrate', Mixed:'Mixed', Organic:'Organic', Ammonia:'Ammonia' },
  // [name, grade, type key (do not translate), N content, how it behaves, best understood as, watch for]
  fertilizers: [
    ['Urea','46-0-0','Amide','46% N','Converts to ammonium, then nitrate in aerated soil.','High concentration; suitable for many application systems.','Surface ammonia losses and seed-placement injury.'],
    ['Ammonium sulfate','21-0-0 + S','Ammonium','21% N','Supplies ammonium and sulfur; nitrification generates acidity.','Useful when sulfur is also required.','Strong acidifying effect over time; monitor soil pH.'],
    ['Calcium nitrate','Typical 15.5-0-0','Nitrate','≈15.5% N','Mostly nitrate, often with a small ammonium fraction; also supplies calcium.','Fast availability; common in fertigation.','Mobile nitrate can leach. Verify compatibility before mixing concentrates.'],
    ['Ammonium nitrate','Typical 34-0-0','Mixed','≈34% N','About half nitrate-N and half ammonium-N.','Combines immediate nitrate with retained ammonium.','Nitrate loss risk; storage and availability are locally regulated.'],
    ['UAN solution','28 / 30 / 32-0-0','Mixed','28–32% N','N is typically 50% urea, 25% ammonium, 25% nitrate.','Flexible liquid application and sidedressing.','Leaf scorch on contact; both volatilization and nitrate-loss risks.'],
    ['Anhydrous ammonia','82-0-0','Ammonia','82% N','Injected NH₃ reacts with water and is retained mainly as NH₄⁺.','Highly concentrated agricultural N source.','Requires trained handling and specialist equipment; poor sealing causes loss and injury.'],
    ['MAP / DAP','11-52-0 / 18-46-0','Ammonium','11% / 18% N','Phosphate fertilizers also supply ammonium-N.','Supply phosphorus and part of the crop’s N requirement.','Count this N in the budget; seed safety depends on product, placement and soil.'],
    ['Manure & compost','Variable analysis','Organic','Test the material','Mix of organic N and mineral N; availability varies widely.','N recycling plus other nutrients and organic matter.','Total N is not first-season available N; excess application can over-supply phosphorus.'],
    ['Controlled-release urea','Product-dependent','Amide','Check label','Coatings govern release; released urea then follows the normal cycle.','Can spread N supply over time when release matches demand.','Temperature and moisture affect release; higher cost and possible timing mismatch.']
  ],
  growthTab: { h: 'The right nitrogen, at the right moment.', sub: 'Follow the changing balance between plant demand, benefit and risk.', tag: 'SEED → HARVEST',
    enough: 'ENOUGH NITROGEN', enoughH: 'Supporting growth', little: 'TOO LITTLE', littleH: 'Recognize the signals', much: 'TOO MUCH', muchH: 'More is not always better' },
  stages: [
    ['Establishment','Seedling','Small roots, small demand. A safe start matters more than a large N supply.','Adequate N supports early leaf area, chlorophyll and root-system development.','Deficiency can cause slow growth and older-leaf yellowing, but cold, wet soil or root disease can look similar.','High salt or ammonia concentrations near seed can reduce emergence. Avoid excessive early N that roots cannot capture.','Use local starter-placement guidance and account for residual soil N. Both NH₄⁺ and NO₃⁻ can support growth; there is no universal best ratio.'],
    ['Vegetative growth','Vegetative','Demand often accelerates as the canopy expands. Match supply to active growth.','Adequate N builds photosynthetic leaf area, proteins and yield potential.','Deficiency commonly starts as pale older leaves because N is mobile within the plant; cereals may show V-shaped yellowing from the leaf tip.','Excess can produce soft, dense growth, increase lodging and disease susceptibility, and leave more N vulnerable to loss.','Consider split or sidedress applications using crop, soil and tissue information. Water stress can limit uptake even when soil N is present.'],
    ['Flowering & fruit set','Flowering','Balance continued nutrition with the transition to reproductive growth.','Adequate N maintains leaf function and supports flower, fruit or grain formation.','Shortage can reduce canopy function, seed number or fruit set, depending on crop and timing.','Too much N can prolong vegetative growth and delay flowering or maturity in some crops. The response varies by crop.','Use crop-specific recommendations. Fruiting vegetables, cereals and legumes differ greatly; do not automatically stop all N at flowering.'],
    ['Filling & maturity','Maturity','Stored nitrogen moves from leaves and stems into harvested organs.','N remobilization and continued uptake can support grain protein, filling and crop quality.','Premature N shortage can shorten green-leaf duration and reduce filling. Normal senescence also yellows leaves.','Unneeded late N may delay maturity, reduce quality or increase residual nitrate and loss after harvest.','Late applications need a crop-specific yield or quality rationale. Capture residual N with an appropriate cover crop and include residues in next season’s budget.']
  ],
  lab: {
    h: 'Change the soil. Change the story.', sub: 'Explore how soil conditions influence nitrogen—not a field-rate calculator.', tag: 'INTERACTIVE SOIL LAB',
    source: 'Nitrogen source', sources: { urea:'Surface-applied urea', ammonium:'Ammonium in the soil', nitrate:'Nitrate in the soil', organic:'Organic residues' },
    moisture: 'Soil moisture', moistures: { balanced:'Moist & aerated', dry:'Dry', draining:'Heavy rain & drainage', saturated:'Saturated & oxygen-limited' },
    temp: 'Soil temperature:', ph: 'Soil pH:', scenario: 'QUALITATIVE SCENARIO', activity: 'Biological activity:',
    speeds: { Slow:'slow', 'Oxygen-limited':'oxygen-limited', Active:'active', Moderate:'moderate' }, watchH: 'WHAT TO WATCH',
    ureaHydro: 'Urea must hydrolyze before most of its N becomes available as ammonium. Surface hydrolysis creates an alkaline microsite, even when bulk soil pH is lower.',
    ureaRiskHigh: 'Elevated ammonia volatilization risk at the surface.', ureaRisk: 'Surface ammonia loss is still possible; placement and rainfall timing matter.',
    ureaDry: 'Dryness slows hydrolysis. Rewetting can restart it.',
    ammSat: 'Low oxygen limits nitrification, so more N may remain as ammonium.', amm: 'Ammonium can bind to soil exchange sites and convert to nitrate where oxygen is available.',
    nitrate: 'Nitrate is already available for uptake, but root activity and water supply still control access.',
    organic: 'Mineralization releases ammonium, while high-carbon residues can instead drive temporary immobilization. Total N alone cannot predict release.',
    drainNitrate: 'High nitrate-leaching risk when drainage carries it below roots.', drain: 'Drainage can carry away any nitrate present or formed; dissolved urea can also move.',
    sat: 'Denitrification risk rises if nitrate and available carbon are present. Root oxygen stress also limits uptake.',
    dry: 'Dry soil restricts nutrient movement and root uptake.', acid: 'Acid conditions can slow many nitrifiers and restrict crop growth; assess crop-specific liming needs.',
    cold: 'Cold soil generally slows microbial transformations and root uptake.', none: 'Even favorable conditions do not guarantee efficient uptake. Match supply to crop demand.',
    note: 'Illustrative categories, not measured rates or loss percentages. Soil texture, weather, crop, carbon supply, placement and inhibitors also matter. Saturation affects different processes differently.'
  },
  sources: {
    h: 'Rooted in soil science.', intro: 'This guide summarizes established nitrogen-cycle and crop-nutrition principles. It is educational: fertilizer rates, timing and placement require crop-specific local recommendations, soil tests and field history.',
    links: ['University of Minnesota Extension · Understanding nitrogen in soils', 'University of Minnesota Extension · Fertilizer urea', 'University of Minnesota Extension · Nitrogen management', 'Nutrient Stewardship · The 4Rs'],
    soilH: 'Under one tree, all at once',
    readH: 'Read the field, not just the leaf.', readP: 'Yellowing is not a diagnosis on its own. Waterlogging, sulfur deficiency, root damage, pests and natural senescence can resemble N deficiency. Confirm before treating.',
    installH: 'Install on your device', installP: 'When your browser offers installation, an Install app button appears. On iPhone or iPad, use Safari’s Share menu → Add to Home Screen. Open an installed copy from your device’s app list.',
    aboutH: 'About this app', aboutP: 'All learning modules work offline after the first successful load. External reference sites require a connection. No accounts, tracking or field data collection.'
  },
  soil: {
    h: 'Under one tree, all at once.', sub: 'In real soil these nine changes happen at the same time, side by side. Tap a number to read what it means.', tag: 'SOIL & ROOTS',
    caption: 'Drawing, not to scale.', step: 'Step {n}', do: 'Do:',
    svgTitle: 'Cross-section of soil under a tree, showing nine nitrogen processes at once: urea turning into ammonium, ammonia escaping, ammonium held on clay, nitrification, root uptake, roots growing into a nitrogen patch, nitrate leaching, denitrification in waterlogged soil and surface runoff.',
    urea: 'Urea → NH₄⁺', ground: 'Groundwater', wet: 'Waterlogged', sand: 'Sandy subsoil', patch: 'Nitrogen-rich patch',
    condH: 'When the soil changes, the roots and the tree change too.', cSoil: 'Soil', cRoots: 'Roots', cTree: 'The tree shows',
    note: 'Yellow leaves have many causes. Check drainage, soil moisture and roots before adding more nitrogen. Figures come from the sources listed under Sources & field notes; rates differ by soil, weather and crop.',
    steps: [
      ['Urea turns into ammonium', 'Urea → NH₄⁺', 'Urease, an enzyme on soil and plant residue, splits urea. In moist soil this takes about 2 to 4 days, faster on high-pH soil. It does not start in completely dry soil.', 'Spread urea when the soil is moist and rain or irrigation is likely, so it is washed into the soil.'],
      ['Ammonia escapes to the air', 'NH₃ ↑', 'Urea left on the surface releases ammonia gas. Loss rises with heat and high pH: in one test, about 18% of the N was lost in 4 days at pH 7.0, but about 1% at pH 5.0.', 'About 6 mm of rain (0.25 inch) is enough to move urea into the soil. Do not leave it lying on the surface for days.'],
      ['Ammonium is held by soil', 'NH₄⁺ + clay / humus', 'Ammonium has a positive charge, so negatively charged clay and organic matter hold it. Held ammonium does not wash down easily.', 'Keep and build organic matter (mulch, compost) so the soil can hold more ammonium for the roots.'],
      ['Microbes turn ammonium into nitrate', 'NH₄⁺ → NO₃⁻', 'Soil microbes need air to do this. It runs fast in warm, moist, airy soil and makes the soil more acid each time.', 'Good drainage keeps this working. Ammonium fertilisers acidify soil over time, so check soil pH regularly.'],
      ['Roots take up ammonium and nitrate', 'NH₄⁺ + NO₃⁻ → root', 'Roots take up both forms. Most nitrate reaches the root carried in the water the tree pulls in, so uptake needs moist soil and working leaves.', 'Healthy feeder roots and moist soil matter as much as the fertiliser itself.'],
      ['Roots grow toward the nitrogen', 'Root cluster', 'Where a patch of soil is rich in nitrogen, especially nitrate, side roots branch and multiply into it. Roots stay sparse where nutrients are scarce.', 'Spread fertiliser evenly under the canopy out to the drip line, at least 45 cm from the trunk, where feeder roots can find it.'],
      ['Nitrate washes below the roots', 'NO₃⁻ ↓', 'Nitrate has a negative charge, so soil does not hold it. Heavy rain carries it down, past the roots, toward groundwater. Sandy soil loses it most easily.', 'Give smaller doses more often instead of one big dose, and avoid applying just before heavy rain.'],
      ['Waterlogged soil turns nitrate into gas', 'NO₃⁻ → N₂O, N₂ ↑', 'When soil stays saturated for 2 to 3 days in warm weather, microbes without air use nitrate instead and release it as gas. N₂O is a strong greenhouse gas.', 'Open drains so water does not stand for days. Do not fertilise waterlogged soil.'],
      ['Rain carries fertiliser away on top', 'Runoff →', 'Fertiliser still lying on the surface can be washed away when heavy rain comes within a few days of spreading.', 'Check the forecast. Avoid spreading when heavy rain is expected in the next few days, and split the dose.']
    ],
    // [title, icon key (do not translate), soil, roots, tree shows, do this]
    conds: [
      ['Moist, airy and warm', 'good', 'Urea becomes ammonium within days and microbes turn it into nitrate quickly.', 'Feeder roots are active and take up both forms.', 'Even green leaves and a steady new flush.', 'This is the best time to fertilise: soil moist, roots active, rain likely to wash it in.'],
      ['Dry spell', 'dry', 'Urea barely changes and microbes slow down. Nitrate stays where it is because little water moves.', 'Nitrate rides to the root in the water the tree takes up. With little water, uptake drops.', 'Pale or yellowing leaves and wilting, even though fertiliser was applied.', 'Do not fertilise dry soil. Water first, or wait for rain. More fertiliser will not fix drought.'],
      ['Heavy rain on sandy soil', 'rain', 'Water drains straight through and carries nitrate below the roots. Sandy soil holds little water.', 'Nitrate moves out of reach, and ammonium held by clay and humus is all that stays.', 'Small, pale new leaves if the loss is large.', 'Split the dose into smaller rounds and add organic matter so the soil holds more.'],
      ['Waterlogged for days', 'flood', 'Air leaves the soil. Nitrification stops and nitrate is lost as gas after 2 to 3 saturated days.', 'Feeder roots die and slough off. Water and nitrogen uptake fall. Root rot (Phytophthora) spreads in wet, poorly drained soil.', 'Sudden wilting while the soil is wet, leaf drop, then small, pale new growth.', 'Drain the water first. Hold fertiliser until the soil has drained, because roots cannot use it now.'],
      ['Acid soil (pH below 5.5)', 'acid', 'Aluminium dissolves below about pH 5.5, and about 1,000 times more at pH 4.5. Ammonium fertilisers make soil more acid over time.', 'Aluminium damages roots so they stop growing, and they take up less water and nutrients.', 'Stunted growth and deficiency signs that fertiliser does not cure.', 'Test soil pH. Correct it with ground limestone or dolomite at a locally recommended rate.'],
      ['Fertiliser in one heap', 'heap', 'All the nitrogen sits in one spot. A heap of urea on the surface can lose ammonia, and next to the trunk few feeder roots reach it.', 'Roots branch into the rich patch, but most of the root system gets nothing.', 'Uneven growth; roots touching a heap of fertiliser can be damaged.', 'Spread evenly under the canopy to the drip line, at least 45 cm from the trunk.']
    ],
    // Titles for the soil sources, in the same order as SOIL_SOURCE_URLS in soil.js.
    src: [
      'University of Minnesota Extension · Fertilizer urea (hydrolysis 2–4 days; 0.25 inch rain; ammonia loss by pH)',
      'University of Minnesota Extension · Understanding nitrogen in soils (ammonium held by soil; nitrification; leaching; denitrification after 2–3 saturated days)',
      'Cornell NRCCA · Basic concepts of soil fertility (nitrate reaches roots by mass flow)',
      'Hutchings & John 2004, Annals of Botany 94:1–8 · Root growth in patchy soil (roots multiply in nitrate-rich patches)',
      'University of Florida IFAS Citrus REC · Flooding injury (3+ saturated days; root death; pale new growth; Phytophthora)',
      'Oklahoma State University Extension · Causes and effects of soil acidity (aluminium below pH 5.5; root pruning; ammonium acidifies)',
      'Virginia Cooperative Extension SPES-39 · N leaching potential (surface N runs off with heavy rain; split applications)',
      'University of New Hampshire Extension · Fertilizing fruit trees (spread under the drip line, 18 inches from the trunk)'
    ]
  }
};
