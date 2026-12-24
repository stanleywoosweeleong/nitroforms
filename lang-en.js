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
    nav: 'Explore topics', tab1s: 'Cycle', tab2s: 'Fertiliser', tab3s: 'Calendar', tab4s: 'Soil lab', tab1: 'Nitrogen cycle', tab2: 'Fertilizer forms', tab3: 'Durian N calendar', tab4: 'Soil lab',
    noteTitle: 'Right source. Right rate. Right time. Right place.',
    noteText: 'Feed the leaf flushes after harvest, hold straight nitrogen before flowering, and lean on potassium while fruit grows.',
    noteTag: 'THE 4R PRINCIPLE', footer: 'A little chemistry. A better understanding of growth.', sourcesBtn: 'Sources & field notes →', close: 'Close dialog', toTop: 'Back to top', newVersion: 'A new version of this app is ready.', refresh: 'Refresh', later: 'Later',
    size: 'Text size', share: 'Share', shareTitle: 'Share this app', shareHint: 'Scan this code with a phone camera to open the app.', moreApps: 'More apps:', wa: 'Share on WhatsApp', copy: 'Copy link',more: 'More…', copied: 'Link copied.', copyFail: 'Could not copy. Press and hold the link above to copy it.', shareMsg: 'Nitroforms: see how nitrogen fertiliser changes in the soil and what roots do about it. Free, works offline:',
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
    {id:'organic',formula:'Organic N',name:'The living reserve',label:'MICROBE-DEPENDENT RELEASE',text:'Nitrogen in compost, leaf litter, crop residues and soil organic matter is mostly bound in organic molecules. Microbes mineralize part of it into ammonium. Release varies with temperature, moisture and material quality.',good:'Builds a reserve of N and adds organic matter that holds ammonium.',risk:'Release may miss crop demand. High-carbon residues can temporarily immobilize mineral N; it is too slow to push a leaf flush on its own.'},
    {id:'urea',formula:'CO(NH₂)₂',name:'Urea',label:'CONCENTRATED · 46% N',text:'Urea dissolves in water. Urease catalyzes hydrolysis, producing ammonia that largely becomes ammonium in soil. The local pH rises during hydrolysis, increasing ammonia-loss risk near the surface.',good:'A concentrated, widely available N source. Incorporation or sufficient timely rain or irrigation reduces surface losses.',risk:'Surface application on warm, moist, high-pH soil or residue can lose N as ammonia. A heap against the trunk or roots can burn them.'},
    {id:'ammonium',formula:'NH₄⁺',name:'Ammonium',label:'PLANT-AVAILABLE · POSITIVE CHARGE',text:'Roots can take up ammonium directly. Its positive charge helps it bind to clay and organic matter. In aerated soil, microbes oxidize it through nitrite to nitrate.',good:'Less prone to leaching than nitrate in most soils. Important in flooded rice systems, where nitrification is limited in oxygen-poor soil.',risk:'Excess ammonium can be toxic and compete with uptake of other cations. Nitrification acidifies soil; surface losses as NH₃ increase with high pH.'},
    {id:'nitrate',formula:'NO₃⁻',name:'Nitrate',label:'PLANT-AVAILABLE · MOBILE IN WATER',text:'Nitrate is a major N source for most crops. Its negative charge means it is weakly retained by most soil particles and moves with soil water. Plants reduce it before building amino acids.',good:'Readily available when roots are active. Split applications can better align supply with crop demand.',risk:'Can leach below roots or be denitrified in saturated soil. In fruit trees, excess N drives leaf growth and delays flowering.'}
  ],
  processes: [
    ['Hydrolysis','Urea → NH₄⁺','Urease breaks down urea; ammonia forms and equilibrates with ammonium. Moisture enables this reaction. Warm conditions generally accelerate it.','Incorporate urea or use suitable irrigation/rainfall timing. A urease inhibitor can delay hydrolysis; it does not eliminate all losses.'],
    ['Mineralization','Organic N → NH₄⁺','Microbes release ammonium as they decompose organic matter. Warm, moist, aerated soil generally encourages release. Cold or dry soil slows it.','Count compost, legume cover crops and the soil’s own N. Organic fertilizer does not mean immediately available fertilizer.'],
    ['Nitrification','NH₄⁺ → NO₂⁻ → NO₃⁻','Microbes oxidize ammonium to nitrite, then nitrate. Oxygen is needed, and acidity is produced. Nitrite is normally a short-lived intermediate and can be toxic if it accumulates.','Nitrification inhibitors delay this conversion. Their value depends on conditions and the timing of nitrate-loss risk.'],
    ['Uptake','NH₄⁺ / NO₃⁻ → Plant N','Roots absorb both mineral forms. Nitrogen is assimilated into amino acids, proteins, nucleic acids and chlorophyll. Photosynthesis and growth depend on adequate N.','Root health, water, temperature and other nutrients all affect uptake; simply adding more N cannot fix every growth limitation.'],
    ['Immobilization','Mineral N → Microbial N','Microbes take up ammonium and nitrate while decomposing carbon-rich material. Nitrogen temporarily moves out of the pool available to crop roots.','High-carbon residues can cause short-term competition for N. This N may return through later mineralization.'],
    ['Volatilization','NH₄⁺ ⇌ NH₃ ↑','Ammonia can escape to the atmosphere, especially from urea left on the surface. High pH, warmth and exposed placement increase risk.','Timely incorporation and appropriate placement reduce exposure. A light wetting may trigger hydrolysis without moving urea safely into soil.'],
    ['Leaching','NO₃⁻ ↓ Below roots','Drainage transports nitrate below the root zone. Sandy soils and heavy rain or excessive irrigation make losses more likely. Dissolved urea can also move before hydrolysis.','Split N applications, manage irrigation and use cover crops to capture residual N where suitable.'],
    ['Denitrification','NO₃⁻ → NO₂⁻ → NO → N₂O → N₂ ↑','In oxygen-limited wet soils, microbes can use nitrate instead of oxygen. Gaseous N is lost; nitrous oxide is a potent greenhouse gas. N₂O can also arise during nitrification.','Avoid large nitrate pools before saturation. Drainage management and timing matter; waterlogged roots also struggle to take up nutrients.'],
    ['Fixation','N₂ → Ammonia → Organic N','Specialized microbes convert atmospheric N₂ into biologically usable N. Legume root-nodule bacteria exchange fixed N for plant carbon. Industrial fixation supplies ammonia used to manufacture fertilizers.','Most crops cannot use N₂ gas directly. Effective legume fixation requires suitable rhizobia and growing conditions; excessive mineral N can suppress nodulation.']
  ],
  formsTab: {placeH: 'Where and when to spread it', place: ['Under the canopy, out to the drip line, at least 45 cm from the trunk.', 'Not in a heap against the trunk.', 'Not on dry soil. Water first or wait for rain.', 'Not on waterlogged soil. Drain it first.'], more: 'How it works and what to watch', h: 'What the shop sells, and when to use it.', sub: 'Common nitrogen fertilisers in Malaysian shops, with when each one fits a durian orchard.', tag: 'FERTILISER LIBRARY', filter: 'Filter fertilisers',
    behaves: 'HOW IT BEHAVES', choose: 'CHOOSE THIS WHEN', speedL: 'How fast the nitrogen is ready', speeds: { fast: 'Fast', mid: 'Medium', slow: 'Slow' },
    note: 'Grades are % N – P₂O₅ – K₂O by weight; the first number is the nitrogen. Always check the bag label. The kg per tree in the Thai programme are for bearing trees.' },
  types: { All:'All', Straight:'Nitrogen only', Compound:'Compound NPK', Slow:'Slow-release', Organic:'Organic' },
  // [name, grade, type key (do not translate), N content, how it behaves, choose this when, watch for, speed key, icon key] (keys stay in English)
  fertilizers: [
    ['Urea','46-0-0','Straight','46% N','Turns into ammonium within about 2 to 4 days in moist soil, then into nitrate.','You want to push the leaf flushes after harvest, the soil is moist and rain is coming. It is the cheapest nitrogen per kg.','Left on the surface it loses ammonia: a global estimate is 15–20% of broadcast urea nitrogen, 5–15% when worked into the soil. Not during flowering.','fast','urea'],
    ['Ammonium sulphate','21-0-0 + 24 S','Straight','21% N, 23–24% S','Ammonium is held by the soil, then turned into nitrate. It acidifies soil much more than urea.','The soil is not acid and the trees also need sulphur.','Strongly acidifying over time. Avoid it on acid soil (pH below 5.5).','fast','as'],
    ['Calcium ammonium nitrate (CAN)','21–27 N','Straight','21–27% N','About half ammonium, half nitrate, so part of it works at once. It does not acidify the soil.','You need quick nitrogen for a flush on acid soil.','The nitrate half washes out in heavy rain. Not during flowering.','fast','can'],
    ['Balanced compound','15-15-15 / 16-16-16','Compound','15–16% N','Each granule carries the same percentage of N, P₂O₅ and K₂O. Labels count phosphorus and potassium as oxides, so 15% P₂O₅ is about 6.5% P and 15% K₂O about 12.5% K. The nitrogen is ready soon after it dissolves.','Right after harvest and for the first two leaf flushes. Thai programme: 1–2 kg per tree after harvest, 2–3 kg per tree for flushes 1 and 2.','It still carries a lot of nitrogen, so stop it once the flushes are done and you want flowers.','fast','npk'],
    ['Low-N, high-P/K compound','8-24-24 / 12-24-12','Compound','8–12% N','Little nitrogen, more phosphorus and potassium.','The last flush is hardening and you want flowers. Thai programme: 8-24-24 at 2–3 kg per tree on sandy soil, 12-24-12 at 1–2 kg on fine soil.','Do not add urea or other nitrogen on top at this stage.','fast','npkb'],
    ['Bearing-tree compound','12-12-17-2 (+TE)','Compound','12% N','More potassium than nitrogen, plus magnesium (the 2) and trace elements.','Trees are bearing and fruit is growing. Sarawak DOA uses it for durian from year 3.','Keep doses moderate around flowering; it still has nitrogen.','fast','npkc'],
    ['High-potassium compound','13-13-21 / 12-3-36','Compound','12–13% N','Potassium-rich, for filling fruit.','Fruit is 8 to 11 weeks after bloom. Thai programme: 12-3-36 at 1.5–2 kg per tree, or 13-13-21 at 1–2 kg.','The Thai programme lists no fertiliser in the ripening weeks before harvest.','fast','npkk'],
    ['Slow-release or coated urea','Label varies','Slow','Varies (check label)','A sulphur or polymer coat lets nitrogen out over weeks, depending on warmth and moisture.','Sandy soil with frequent heavy rain, or young trees, to cut losses.','Costs much more. It can keep releasing nitrogen when you want flowers, so time it after harvest only.','slow','coat'],
    ['Compost','Label varies','Organic','Low, varies','Releases nitrogen slowly as microbes break it down, and adds organic matter that holds ammonium.','Every year after harvest, under the canopy, to build the soil.','Too slow and too low in nitrogen to push a flush on its own.','slow','compost']
  ],
  clash: {
    h: 'What nitrogen clashes with',
    sub: 'Two different problems. In the soil, ammonium and nitrate change how roots take up other nutrients. In the bag or spray tank, some products react with each other. Tap a fertiliser to see both, and what is fine with it.',
    alt: 'Left: at a root, ammonium crowds out potassium, calcium and magnesium. Right: in a spray tank, calcium and sulphate settle as a white sludge that blocks the nozzle.',
    tap: 'Tap a fertiliser:',
    soilH: 'IN THE SOIL AND ROOTS', tankH: 'IN THE BAG OR SPRAY TANK', fineH: 'FINE TOGETHER',
    sev: { safety: 'Safety', ruin: 'Ruins the mix', mild: 'Take care' },
    ev: { est: 'Well established', crops: 'Shown in other crops', none: 'No source found' },
    noTank: 'No clash with common fertilisers was found in the sources.',
    noSoil: 'No source describes a clash in the soil.',
    jar: 'Before you mix anything new in one tank, mix a little at spray strength in a clear jar and wait 12 to 24 hours. If it turns cloudy or leaves a layer at the bottom, do not use it.',
    durian: 'No study tests these clashes on durian. The root and soil effects come from vegetables, grains and apple; the tank reactions are chemistry and happen with any crop.',
    forms: [
      ['Urea', '46-0-0',
        [['gas', '46-0-0', 'CaCO₃', 'est', 'Urea turns into ammonia gas and escapes when it lands on lime, freshly limed soil or a mulch layer and then dries. The higher the soil pH, the bigger the loss.', 'Keep urea and lime weeks apart. Spread on moist soil and water it in, or cover it with a thin layer of soil.'],
         ['root', 'NH₄⁺', 'K⁺', 'crops', 'In moist soil urea becomes ammonium within days, so a large single dose brings the ammonium clash with potassium, calcium and magnesium (see ammonium sulphate).', 'Split the dose and keep potassium up.'],
         ['acid', '46-0-0', 'pH', 'est', 'Slowly makes the soil more acidic, though less than ammonium sulphate.', 'Watch soil pH where urea is your main nitrogen.']],
        [['bag', '46-0-0', 'CAN', 'ruin', 'Blended with ammonium nitrate or CAN, urea pulls water from the air and turns into a wet paste.', 'Never blend them. Use one or the other.'],
         ['bag', '46-0-0', '0-46-0', 'ruin', 'Mixed with superphosphate it can turn soggy and sticky, worse when the mix is bagged and stored.', 'Mix just before spreading, or spread them separately.']],
        [['46-0-0', '0-0-60', 'Urea and potash do not react. Pick granules of a similar size so the blend does not separate.']]],
      ['Ammonium sulphate', '21-0-0',
        [['root', 'NH₄⁺', 'K⁺', 'crops', 'Ammonium and potassium compete to enter the root, and too much ammonium lowers calcium and magnesium in the plant. Shown in barley, wheat, pepper and tomato.', 'Split doses, keep potassium up, and do not rely on ammonium alone while the fruit is building calcium.'],
         ['acid', '21-0-0', 'pH', 'est', 'The most acid-forming nitrogen fertiliser: per kg of nitrogen it acidifies nearly three times as much as urea.', 'Watch soil pH where it is your main nitrogen.'],
         ['gas', '21-0-0', 'CaCO₃', 'est', 'On limed or alkaline soil part of it escapes as ammonia gas. Trials in Australia lost up to a third.', 'Keep it weeks apart from lime.']],
        [['tank', '21-0-0', 'Ca(NO₃)₂', 'ruin', 'With calcium nitrate in one tank it forms a white gypsum sludge that blocks nozzles and drippers.', 'Use separate tanks or spray on different days.'],
         ['warn', '21-0-0', 'NH₄NO₃', 'safety', 'Industry safety guidance says not to mix it with ammonium nitrate.', 'Do not mix or store them together.']],
        [['21-0-0', '0-0-60', 'Fine with potash. Its sulphur also helps the tree use nitrogen.']]],
      ['Calcium ammonium nitrate (CAN)', 'CAN',
        [['help', 'NH₄⁺', 'NO₃⁻', 'crops', 'Half ammonium, half nitrate. Roots fed both forms take up potassium, calcium and magnesium in better balance than roots fed ammonium alone.', 'A good choice when you want part of the nitrogen to work at once.']],
        [['bag', 'CAN', '46-0-0', 'ruin', 'Blended with urea it soaks up moisture and turns to slurry.', 'Never blend it with urea.'],
         ['warn', 'CAN', 'NH₄NO₃', 'safety', 'Products with ammonium nitrate must be stored away from fuel, oil, sawdust and other things that burn, and away from urea.', 'Store it alone and dry, and buy only what you will spread.'],
         ['tank', 'CAN', 'PO₄³⁻', 'ruin', 'Dissolved with phosphate or sulphate fertilisers it forms deposits that block lines.', 'Use a separate tank.']],
        []],
      ['Calcium nitrate', 'Ca(NO₃)₂',
        [['help', 'NO₃⁻', 'Ca²⁺', 'crops', 'Does not acidify the soil. Nitrate helps roots take up potassium, calcium and magnesium, and extra calcium eases ammonium harm.', 'Useful where ammonium or urea has been the main nitrogen.'],
         ['root', 'Ca(NO₃)₂', 'N', 'crops', 'It is nitrogen as well as calcium. In apple, too much nitrogen makes big fruit that holds less calcium.', 'In the calendar’s stages that stop nitrogen, count it as nitrogen too.']],
        [['tank', 'Ca(NO₃)₂', 'SO₄²⁻', 'ruin', 'With any sulphate (Epsom salt, ammonium sulphate, zinc, copper or manganese sulphate) it forms gypsum sludge. Mixing it with Epsom salt is the most common mistake.', 'Use separate tanks or separate days.'],
         ['tank', 'Ca(NO₃)₂', 'PO₄³⁻', 'ruin', 'With phosphate (MAP, DAP, compounds that carry P, phosphoric acid) it forms calcium phosphate that blocks drippers.', 'Use separate tanks or separate days.'],
         ['warn', 'Ca(NO₃)₂', '!', 'safety', 'Store it away from fuel, oil, sawdust and other things that burn, and away from acids.', 'Keep it dry and on its own.']],
        [['Ca(NO₃)₂', 'KNO₃', 'Calcium nitrate and potassium nitrate can share one tank.']]],
      ['Potassium nitrate', 'KNO₃',
        [['help', 'NO₃⁻', 'K⁺', 'crops', 'Brings nitrate and potassium together, the two that ease ammonium harm. It does not acidify the soil.', 'Count its nitrogen within the calendar’s amounts.']],
        [],
        [['KNO₃', 'Ca(NO₃)₂', 'Shares a tank with calcium nitrate.']]],
      ['Compound (NPK)', '15-15-15',
        [['root', 'NH₄⁺', 'K⁺', 'crops', 'Its nitrogen is mostly ammonium or urea, so a big single dose brings the ammonium clash. The potassium in the same granule softens it.', 'Split doses as the calendar shows.']],
        [['tank', '15-15-15', 'Ca(NO₃)₂', 'ruin', 'Dissolved for drip or spraying, its phosphate and sulphate react with calcium nitrate and form deposits.', 'Never put calcium nitrate in the same tank as a dissolved compound.']],
        [['N', 'K', 'Nitrogen pays off only when the tree has enough potassium; more nitrogen needs more potassium.']]],
      ['Slow-release or coated urea', '46-0-0',
        [['gas', '46-0-0', 'CaCO₃', 'est', 'Once it leaves its coat it behaves like urea, so the urea cautions apply, spread over weeks.', 'Keep it apart from lime, as for urea.']],
        [['crack', '46-0-0', '!', 'mild', 'Rough handling or long blending cracks the coat, and cracked granules act like plain urea that cost more.', 'Handle the bags gently and do not crush the granules.']],
        []],
      ['Compost', 'C:N',
        [['tie', 'C:N', 'N', 'est', 'Woody material with little nitrogen lets soil microbes hold nitrogen for a while (see Wood chips and yellow leaves above). No source describes finished compost clashing with other fertilisers.', 'If leaves yellow after fresh woody mulch, give the calendar’s nitrogen on time.']],
        [],
        []],
      ['Amino acids and FAA', 'NH₂',
        [],
        [['tank', 'NH₂', 'Cu', 'mild', 'No source has tested amino acids or fish amino acid mixed with copper sprays. Copper burns leaves more when the spray is acidic, and no source gives how acidic fish amino acid is.', 'Spray copper on its own, and jar-test any other mix.']],
        []]
    ]
  },
  growthTab: { h: 'Durian nitrogen calendar.', sub: 'Feed the flushes, hold nitrogen before flowering, then lean on potassium while fruit grows.', tag: 'HARVEST → HARVEST',
    legendN: 'Green: nitrogen in one dose', legendK: 'Orange: potassium in one dose',
    when: 'WHEN', tree: 'THE TREE', doL: 'DO THIS', example: 'THAI DEPT. OF AGRICULTURE PROGRAMME, PER BEARING TREE', little: 'TOO LITTLE NITROGEN', much: 'TOO MUCH NITROGEN',
    annualH: 'More nitrogen does not mean more fruit.',
    annualP: 'In a Surat Thani trial with Monthong, about 1.15 kg N per tree per year gave the same yield as the farmers’ 1.48 kg, with more of the nitrogen ending up in fruit. A Philippine study found applied N up to 3.9 kg per tree per year did not change yield.',
    plannerP: 'For a full year’s product plan, see your', plannerLink: 'Fertilizer Planner',
    leafH: 'Read the leaves', leafSub: 'Leaves give a first clue, not proof: waterlogging, damaged roots and other nutrient shortages can look the same. Look at older leaves and new shoots, rule out those causes, and compare with healthy trees nearby before you change the fertiliser.',
    leaves: [
      ['Looks like enough nitrogen', 'Mature leaves dark green and slightly glossy, ready for flowering.'],
      ['Looks like too little nitrogen', 'Whole leaf turns yellow, starting at the tip, on older lower leaves first. If drainage and roots are fine, feed after harvest.'],
      ['Looks like too much nitrogen', 'Unusually deep green, soft lush shoots, more sucking insects and mites, late flowering. If you have been giving extra nitrogen, stop straight nitrogen.']
    ] },
  // [stage, short label, when, the tree, do this, Thai DOA programme per bearing tree, too little N, too much N]
  stages: [
    ['After harvest','Recover','Right after the last fruit is picked. The first leaf flush comes about 21–28 days after fertilising.','The tree is tired from fruiting and needs to grow new leaves.','Prune branches that will not bear. Spread compost, then a balanced compound under the canopy and cover it lightly with soil.','15-15-15 or 16-16-16: 1–2 kg per tree.','Few, weak flushes and pale older leaves.','Rarely a problem now, but heaps of urea burn roots and lose ammonia.'],
    ['Leaf flushes','Flush','The tree needs 2 to 3 whole-tree flushes. Each leaf expands in about two weeks.','New leaves build the food reserve that flowers and fruit will use.','Feed for flushes 1 and 2 when the soil is moist. Stop nitrogen once the second flush has turned dark green.','16-16-16: 2–3 kg per tree for flushes 1 and 2.','Small flushes, so too little reserve for flowers.','Flushing keeps going and flowering is delayed.'],
    ['Before flowering','Hold N','Last flush hardening. A dry spell of about 10–14 days triggers flowering; buds show about 40–60 days later.','The tree switches from leaves to flowers.','No urea, ammonium sulphate or CAN now. Give low-N, high-P/K compound and let the soil dry.','8-24-24: 2–3 kg per tree on sandy soil; 12-24-12: 1–2 kg on fine soil.','Weak flowering if the leaves were starved earlier.','Nitrogen now sends the tree back to leaf growth and flowers come late or not at all.'],
    ['Flowering & fruit set','Flower','In Musang King, buds take about 49 days to open, and fruit sets about 7 days after bloom.','Flowers and tiny fruit compete with new leaves for food.','Only one moderate balanced dose. No urea, ammonium sulphate or CAN.','16-16-16: 1.5 kg per tree at flowering.','Less food for flowers and young fruit.','A new leaf flush starts and takes food from young fruit.'],
    ['Fruit growth','Fill','Musang King: about 90 days from fruit set to harvest; other varieties 85–155 days from bloom.','Fruit fills; potassium matters most now.','Give potassium-rich compound with little nitrogen. No fertiliser in the ripening weeks.','Weeks 4–5 after bloom: 12-11-18 or 12-12-24, 1.5 kg + 15-15-15, 0.5 kg. Weeks 5–8: 12-11-18, 1.5–2 kg. Weeks 8–10: 12-3-36 or 15-15-15, 1.5–2 kg. Weeks 10–11: 13-13-21, 1–2 kg. Ripening weeks: none.','Older leaves turn yellow from the tip (see the leaf pictures below).','Leaf flush competes with fruit; in mango, excess N also worsens internal fruit breakdown.']
  ],
  lab: {
    doH: 'DO THIS NOW', doSat: 'Drain the water first. Do not fertilise until the soil has drained.', doDrain: 'Wait until the heavy rain has passed, then give a smaller dose.', doDry: 'Water first or wait for rain before you fertilise.', doAcid: 'Correct the pH first with ground limestone or dolomite at a locally recommended rate, and choose CAN over ammonium sulphate.', doUreaHigh: 'Water it in with about 6 mm or work it into the soil; do not leave urea on top.', doUrea: 'Good time: spread urea under the canopy when rain is likely, and keep it off the trunk.', doAmm: 'Good time: spread it evenly under the canopy; roots can use it now.', doNitrate: 'Good time, but give small doses so heavy rain cannot wash a big one away.', doOrganic: 'Spread compost under the canopy every year, but do not count on it for a quick flush.',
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
    none: 'Even favorable conditions do not guarantee efficient uptake. Match supply to crop demand.',
    note: 'Illustrative categories, not measured rates or loss percentages. Soil texture, weather, crop, carbon supply, placement and inhibitors also matter. Saturation affects different processes differently.'
  },
  chain: {
    h: 'From nitrogen to protein, and back', sub: 'Nitrogen, amino acids, peptides and protein are one chain, from the smallest piece to the largest.',
    alt: 'Top: a nitrogen atom, one amino acid, a short peptide chain and a long folded protein. Bottom, in the soil: microbes break protein into peptides and amino acids, then into ammonium and nitrate, which the root takes up.',
    back: 'In the soil the chain runs backwards: microbes break protein into peptides and amino acids, then into NH₄⁺, and other microbes turn that into NO₃⁻ (mineralization and nitrification above). Roots can take in some amino acids directly, but in farm soil microbes take up most of them within hours and release NH₄⁺. Roots still get most of their nitrogen as NH₄⁺ and NO₃⁻.',
    tap: 'Tap one to see it up close:', farmH: 'ON THE FARM',
    parts: [
      ['THE ELEMENT', 'Nitrogen (N)', 'One atom: the N in urea, NH₄⁺, NO₃⁻ and every amino acid. About 78% of the air is nitrogen gas (N₂), but most plants cannot use it; legumes can, through their root nodules.', 'Roots take up nitrogen as ammonium (NH₄⁺) or nitrate (NO₃⁻). On a fertiliser bag, the first number is the nitrogen percentage.', 'Read the first number on the bag. Urea 46-0-0 holds 46 kg of nitrogen in every 100 kg; 15-15-15 holds 15 kg.'],
      ['BUILDING BLOCK', 'Amino acid', 'A small molecule with a central carbon holding an amino group (NH₂, where the nitrogen sits), an acid group (COOH), a hydrogen and a side chain. About 20 kinds build all proteins.', 'Shops sell amino acid products made by breaking down plant or animal protein, fish included. Studies treat them as biostimulants: EU rules define a biostimulant as a product that helps the plant use nutrients or cope with stress, apart from the nutrients it carries. In the soil, microbes take up most free amino acids within hours.', 'Use them as a small extra at the label rate, not in place of the nitrogen fertiliser in the calendar. Spray in the cool of the day; too much on the leaves can upset the leaf’s own amino acid balance.'],
      ['SHORT CHAIN', 'Peptide', 'Two or more amino acids joined by peptide bonds into a short chain. Cutting protein with acid, heat or enzymes gives a mix of peptides and free amino acids.', 'Products sold as peptide or protein hydrolysate fertilisers are this mix. Some small peptides act as signals in the plant: a review describes one that makes roots grow more root hairs. Only a few have been studied, and products vary with their source and how they are made.', 'Treat it like an amino acid product: a small extra at the label rate, not a replacement for the fertiliser in the calendar.'],
      ['LONG CHAIN', 'Protein', 'Long chains of amino acids folded into shape. Protein is about 16% nitrogen, which is why labs multiply nitrogen by 6.25 to estimate protein.', 'Leaves, prunings, fish and seeds all hold protein. When they rot, soil microbes break the protein down and release ammonium slowly (mineralization).', 'Spread compost under the canopy after harvest, as in the calendar, so microbes feed the tree slowly.'],
      ['FARM BREW', 'Fish amino acid (FAA)', 'A farm brew, not one substance: fish and brown sugar, about 1 to 1 by weight, fermented for 2 to 6 months. The fish protein breaks down into peptides and free amino acids.', 'Batches differ a lot. A Thai study found fermented fish fertiliser salty: a strong mix (1:100) raised sodium in lettuce and in the soil, while 1:500 or weaker did not raise sodium in the plants.', 'Use FAA as a small extra: about 1 mL in 1 L of water (1:1,000), sprayed in the cool of morning or evening, and not while the tree is flowering or carrying fruit. Keep giving the compound fertiliser from the calendar, because FAA does not replace it.']
    ]
  },
  nh4: {
    h: 'When ammonium hurts the root',
    sub: 'Roots need ammonium, but too much in one place harms them. Watch both pictures.',
    alt1: 'Animation in a block of soil. Left: a root among ammonium, nitrate, potassium, calcium and magnesium takes them in and its tip keeps growing. Right: a root among much more ammonium releases acid, the potassium, calcium and magnesium bounce away, and the root stays short.',
    cap1: 'Left: with mixed nitrogen the root keeps growing and takes in potassium, calcium and magnesium. Right: with too much ammonium the root gives off acid, takes in less of those nutrients and stops growing.',
    alt2: 'Animation: a urea granule dissolves on the soil, a zone of high pH spreads around it, ammonia gas escapes and a young root tip inside the zone dies. The zone then fades as the ammonia turns into ammonium. Right: urea spread thin and watered in, beside a healthy root.',
    cap2: 'Where a urea granule dissolves, the soil turns alkaline for a few hours and gives off free ammonia (NH₃), which can kill young roots in that small zone. It fades as the ammonia turns into ammonium. Spread thin and washed in, urea is much safer.',
    pause: 'Pause', play: 'Play',
    points: [
      'Too much ammonium at once: the root tip and side roots stop lengthening, the root takes in less potassium, calcium and magnesium, and later the leaves can turn yellow.',
      'Near a dissolving urea granule: free ammonia (NH₃) burns young roots for a few hours. This is a different harm, and it happens where urea lies in a heap or a band close to roots.',
      'Durian: we found no study of ammonium harm in durian. Everything here comes from other plants, mostly lab studies on Arabidopsis, rice and barley.'
    ],
    todo: [
      ['To avoid it:', 'spread urea and ammonium fertiliser thinly and evenly over the ring under the edge of the canopy, never in a heap or against the trunk. Spread on moist soil before rain, or water it in; about 6 mm of water is enough. Give the year’s nitrogen in the separate doses of the calendar, not all at once.'],
      ['To recognise it:', 'where fertiliser lay in a heap, the feeder roots stay short and stubby with few side roots, and later the leaves may turn yellow. Yellow leaves alone prove nothing: nitrogen shortage, waterlogging and root disease look alike.'],
      ['If it has happened:', 'rake any heap out thin over the whole ring. Give that tree no more urea or ammonium fertiliser until its next dose in the calendar. Keep the soil moist but not waterlogged, so new roots can grow.']
    ],
    moreH: 'For experts: what is known and what is still debated',
    more: [
      'Agreed: high ammonium first slows the growth of the main root and side roots, lowers the root-to-shoot ratio and can yellow the leaves (Esteban et al. 2016; Xie et al. 2025). Some species are far more sensitive than others.',
      'Well supported: less uptake of potassium, calcium and magnesium, which Esteban et al. call a major cause; and acid around the root, because the root releases H⁺ as it takes up and uses ammonium. Xie et al. call the acid “only a contributing factor”.',
      'Debated: the main cause. Both reviews say there is no agreement. Candidates include the nutrient imbalance, the acid, oxidative stress, hormone changes and a carbon–nitrogen imbalance. An older idea, that the root wastes energy pumping ammonium in and out, was shown to be wrong: ammonium crosses the root’s membranes mostly as NH₃ (Esteban et al. 2016).',
      'pH cuts both ways. In lab tests, acid around the root makes ammonium harm worse: raising the pH from 5.7 to 7 eased it in Arabidopsis. But at high pH, as around a dissolving urea granule, more ammonium turns into ammonia gas, which injures roots directly (UMN). So the safe step is not to change the pH but to keep ammonium spread thin.',
      'In lab tests a little nitrate, even at low levels, and more potassium eased the harm (Esteban et al. 2016; Xie et al. 2025). The compound fertilisers in the calendar all carry potassium.',
      'Limits: lab studies used 1 to 80 mM ammonium in nutrient solution. Soil is different, and no limit for durian has been published, so this app gives none.'
    ]
  },
  mulch: {
    h: 'Wood chips and yellow leaves',
    alt: 'Three panels. A young tree with fresh wood chips: microbes in the chips draw nitrogen up from the topsoil and the lower leaves turn yellow. Wrong: urea spread on top of the chips loses ammonia gas, and chips dug into the soil. Right: chips raked back, urea spread thin on the soil, chips put back with a gap at the trunk, and water.',
    text: [
      'Why: wood is mostly carbon with little nitrogen. The microbes that rot fresh chips take nitrogen from the soil beneath them, mostly the top 8 to 15 cm (OSU EC 1629). Most durian roots are in the top 45 cm (Brown 1997). As the wood rots, that nitrogen is slowly given back.',
      'Who suffers: young trees and new plantings. Big established trees usually are not affected, because their roots go deeper and they store nitrogen (OSU).',
      'Check the leaves first: nitrogen shortage yellows the older leaves first (UC IPM). If the youngest leaves yellow first, look for another cause.'
    ],
    todo: 'Leave chips on top. Don’t dig them in: chips worked into the soil tie up more nitrogen (UVM). Keep them a hand’s width off the trunk and no deeper than about 10 cm (OSU). If a young tree’s older leaves turn yellow, rake the chips back, spread that stage’s dose from the calendar thinly on the soil, put the chips back and water it in. Don’t spread urea on top of the chips: on plant residue more of it escapes as ammonia (UW–Madison).',
    note: 'These studies were on temperate shrubs, vegetables and other crops, not durian.'
  },
  freeAA: {
    h: 'Free or total amino acids on the label?',
    alt: 'A bottle label with two lines. The first matches the loose single amino acids, circled in orange. The second matches everything in the bottle, inside a dashed line: loose amino acids, short peptide chains and long protein.',
    text: [
      'A free amino acid is a single amino acid, not joined to anything. A peptide is two or more joined in a chain. They are opposites, not two names for one thing.',
      '“Total amino acids” counts every amino acid in the bottle, including those still joined in peptides and protein. “Free amino acids” counts only the loose ones. A lab study of 22 products found free amino acids from under 1% to about 20%, and how a product was made mattered more than what it was made from (Cavani et al. 2017).'
    ],
    todo: 'When you compare bottles, look for the free amino acid figure, not only the total. If only the total is printed, ask the seller for the free figure, and compare the price per litre on the same figure.'
  },
  calcium: {
    h: 'Why mix calcium with amino acids?',
    alt: 'A tree seen from the side. Water carries calcium up from the roots, mostly to the big old leaf that gives off the most water; the fruit and the young leaf get little. A sprayer puts calcium held by amino acids straight onto the fruit, again and again.',
    text: [
      'Calcium moves only upward, with the water the leaves give off, and it does not move back out of old leaves into young leaves or fruit (University of Delaware). Fruit and young shoots give off little water, so they get little calcium.',
      'Makers bind calcium to amino acids so that it stays dissolved in the tank and enters the leaf more easily, and they say it burns leaves less. We found no study that measured these claims.',
      'What trials show: in apples, sprays of calcium chloride, calcium nitrate, an amino acid calcium product and other chelates all raised fruit calcium after 10 sprays, none did after 2 or 6, and another chelate did best (Kuzin et al. 2021). In olives, an amino-acid-type chelate gave higher yields than calcium chloride, but fruit calcium was not measured (El-Hady et al. 2020). UMass finds calcium chloride, calcium nitrate and a branded product equally effective at the same amount of calcium. No trial on durian.'
    ],
    todo: 'Compare bottles by how much calcium you get for each ringgit: labels give it as Ca or as CaO, and 10% CaO is about 7% Ca. Spray the young leaves and small fruit themselves, more than once; in trials one or two sprays rarely raised fruit calcium. Calcium from the soil reaches the fruit only with a steady flow of water, so keep the soil moist. Read the label before mixing with other products.',
    note: 'Trials were on apple, olive and cranberry, not durian.'
  },
  sources: {
    h: 'Sources', intro: 'This guide uses Malaysian, Thai and Indonesian government sources, tropical university studies and FAO. Amounts per tree are examples from the Thai Department of Agriculture for bearing durian trees; always check the bag label.',
    nH: 'Durian nitrogen and fertilisers',
    links: [
      'FAO · Plant nutrition for food security, ch. 3: Sources of plant nutrients (N content of each fertiliser)',
      'FAO/IFA · Global estimates of gaseous emissions of NH₃, NO and N₂O (urea ammonia loss)',
      'Thai Department of Agriculture, OARD 8 · Durian production in the lower south (programme by stage, leaf signs; Thai)',
      'Indonesian Ministry of Agriculture · Nuraini et al. 2023, managing durian flowering and fruiting (Indonesian)',
      'Duong et al. 2025, Open Agriculture · Musang King fruit development (days per stage)',
      'Love, Gasik & Paull 2019, University of Hawaiʻi CTAHR · Durian for Hawaiʻi (drought for flowering, bloom to maturity)',
      'Kasetsart University e-book · Durian fertiliser by soil analysis, upper south Thailand (1.15 vs 1.48 kg N; Thai)',
      'Pinduma & Angeles 2009, Philippine Journal of Crop Science · Leaf N and durian yield',
      'Ogawa et al. 1995, Journal of Plant Research · Durian leaf expansion (abstract)',
      'Department of Agriculture Sarawak · Durian fertiliser schedule (12-12-17-2)',
      'UC IPM · Nitrogen deficiency (older leaves yellow first)',
      'UC IPM · Nitrogen excess (deep green, soft growth, sucking pests)',
      'UF/IFAS · Mango growing in the Florida home landscape (excess N and internal breakdown)',
      'Brown 1997, IPGRI · Durio: a bibliographic review (durian roots: 72–87% in top 45 cm)',
      'University of Minnesota Extension · Understanding nitrogen in soils'
    ],
    chainH: 'Amino acids, peptides and fish amino acid',
    chainLinks: [
      'LibreTexts Microbiology · Amino acids (NH₂, COOH, side chain; about 20 kinds; peptide bonds)',
      'Weinert et al. 2014, University of Hawaiʻi CTAHR · Natural Farming: Fish Amino Acid (1:1 fish and brown sugar, 2–6 months, 1:1,000)',
      'Gauthankar et al. 2021, Scientific Reports · Amino acids in fish silage',
      'Colla et al. 2017, Frontiers in Plant Science · Protein hydrolysates (peptides and free amino acids, from fish by-products too)',
      'Sukitprapanon 2026, Waste · Fermented fish fertiliser on tropical sandy soil, Thailand (salt at strong mixes)',
      'Näsholm, Kielland & Ganeteg 2009, New Phytologist · Uptake of organic nitrogen by plants',
      'Jones et al. 2013, New Phytologist · Wheat roots and soil bacteria competing for amino acid nitrogen',
      'FAO 2003 · Food energy: methods of analysis, ch. 2 (protein is about 16% nitrogen; factor 6.25)',
      'Regulation (EU) 2019/1009, Annex I, PFC 6 · Definition of a plant biostimulant',
      'NASA · Earth fact sheet (air is 78.08% N₂)'
    ],
    nh4H: 'Ammonium and the root',
    nh4Links: [
      'Esteban et al. 2016, Plant Science · Mechanisms of ammonium toxicity and the quest for tolerance',
      'Xie et al. 2025, Int. J. Mol. Sci. · Phenotypes and putative mechanisms of ammonium toxicity',
      'University of Minnesota Extension · Fertilizer urea (high-pH zone and free ammonia near the granule)'
    ],
    mulchH: 'Wood-chip mulch',
    mulchLinks: [
      'Bell, Sullivan & Cook 2009, Oregon State University EC 1629 · Mulching woody ornamentals',
      'Caldwell, University of Vermont · Wood chips in vegetable production',
      'Rayne & Bandura, UW–Madison Extension · Ammonia loss from urea fertilisers',
      'UC IPM · Nitrogen deficiency (older leaves yellow first)'
    ],
    labelH: 'Amino acid labels and calcium sprays',
    clashH: 'What nitrogen clashes with',
    clashLinks: [
      'ten Hoopen et al. 2010, Journal of Experimental Botany · Ammonium and potassium compete at the root',
      'Hernández-Gómez et al. 2015, AoB Plants · Extra calcium eases ammonium harm (pepper)',
      'Bonomelli et al. 2021, Agronomy · Too much ammonium limits calcium (tomato)',
      'University of Kentucky · Blossom-end rot: ammonium, potassium and calcium uptake',
      'Ontario OMAFRA · Bitter pit in apples: nitrogen, potassium and fruit calcium',
      'University of Hawaiʻi CTAHR · Soil acidity and nitrogen fertilisers',
      'NSW DPI · How nitrogen fertilisers acidify soil',
      'UW–Madison Extension · Ammonia loss from urea fertilisers',
      'GRDC GroundCover · Lime and ammonium sulphate',
      'Penn State Extension · Sulphur and nitrogen use',
      'Potash Development Association (industry) · Potassium and nitrogen interactions',
      'UC ANR · Fertiliser reactions that block drip lines',
      'Purdue Vegetable Crops Hotline · Fertiliser compatibility in the tank',
      'University of Kentucky · Jar test for fertiliser solubility and compatibility',
      'Penn State Extension · Two-tank nutrient solutions (calcium nitrate and potassium nitrate)',
      'TVA 1983 (IFDC) · Handling urea and urea blends',
      'Fertilizers Europe (industry) · Compatibility of fertiliser blending materials',
      'US EPA, OSHA and ATF 2015 · Safe storage of ammonium nitrate',
      'Ohio State University · Granule size and spreading blends',
      'University of Minnesota Extension · Polymer-coated urea',
      'Cornell, McGrath 2022 · Copper sprays and leaf injury'
    ],
    labelLinks: [
      'Cavani et al. 2017, AIMS Agriculture and Food · Protein hydrolysate biostimulants (free and total amino acids)',
      'Johnson & Ernest 2022, University of Delaware · Calcium disorders in vegetables and fruits',
      'Autio & Bramlage, UMass Extension F-119R · Foliar calcium sprays for apples',
      'Kuzin et al. 2021, Acta Horticulturae · Calcium products and fruit calcium in apple',
      'El-Hady et al. 2020, Bulletin of the National Research Centre · Calcium sprays on olive',
      'Rojas-Barros et al. 2025, J. Soil Sci. Plant Nutr. · Foliar calcium in cranberry'
    ],
    soilH: 'Under one tree, all at once',
    readH: 'Read the field, not just the leaf.', readP: 'Yellowing is not a diagnosis on its own. Waterlogging, root damage, pests and natural leaf ageing can look like nitrogen shortage. Check drainage and roots before adding more nitrogen.',
    installH: 'Install on your device', installP: 'When your browser offers installation, an Install app button appears in the Share box. On iPhone or iPad, use Safari’s Share menu → Add to Home Screen. Open an installed copy from your device’s app list.',
    aboutH: 'About this app', aboutP: 'All learning modules work offline after the first successful load. External reference sites require a connection. No accounts, tracking or field data collection.'
  },
  soil: {
    h: 'Under one tree, all at once.', sub: 'In real soil these nine changes happen at the same time, side by side. Tap a number to read what it means.', tag: 'SOIL & ROOTS',
    caption: 'Drawing, not to scale.', allSteps: 'All 9 explanations', step: 'Step {n}', do: 'Do:',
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
