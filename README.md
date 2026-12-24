# Nitroforms

An installable, offline-capable nitrogen field guide for Malaysian tropical orchards (durian first), in 中文, English and Malay.

On first launch the app asks for a language (中文 / English / Malay) and remembers it; the header button shows the current language (中文 / EN / BM) and reopens the picker. All words live in `lang-zh.js`, `lang-en.js` and `lang-ms.js` with identical keys and array order.

The header row also holds Aa (three text sizes, remembered) and Share. The share box follows the Woo Brothers standard: offline QR code (made with `python3 tools/make_qr.py https://stanleywoosweeleong.github.io/nitroforms/ index.html qr.svg`, needs `pip install segno`), WhatsApp text in the current language, Copy link, and "More apps: Woo Brothers · woobrothers.my". The WhatsApp link preview uses `icons/nitroforms-og-image.png`. The install button sits in the share box when the browser offers installation.

Live: https://stanleywoosweeleong.github.io/nitroforms/

## Explore
- My tree today, the opening tab: tap the tree's age, stage, ground and weather for one answer (feed, wait, water it in, or no nitrogen), plus what to do when something goes wrong.
- Four major soil N pools, nine transformations, environmental losses and uptake.
- A soil-and-root drawing with nine nitrogen processes happening at once, plus how roots and the tree respond to moist, dry, rainy, waterlogged, acid and heaped-fertiliser conditions.
- Fertilisers sold in Malaysian shops (urea, ammonium sulphate, CAN, 15-15-15, flowering and fruiting compounds, 12-12-17-2+TE, slow-release, compost), each with a drawn granule icon, a speed meter and a "choose this when" line.
- A durian nitrogen calendar: five stages (after harvest, leaf flushes, before flowering, flowering and fruit set, fruit growth) drawn as one timeline, each with what to do and the Thai Department of Agriculture example programme for bearing trees. Bar heights come from that programme's doses.
- Drawn leaf signs for enough, too little and too much nitrogen.
- A soil lab with tappable choices for source, moisture, temperature (20 to 40 °C) and pH, ending in a "do this now" line.
- Linked sources: FAO, Thai DOA, Indonesian and Vietnamese durian studies, CTAHR, Kasetsart, DOA Sarawak, UC IPM, UF/IFAS, Bioversity and UMN.

Amounts appear only where a source gives them. My tree today gives 12:12:17:2 by tree age from the Malaysian DOA durian package (2012, table 9: years 1–20; older trees keep the year 20 amount) at its four times for mature trees, with no nitrogen from week 10 after bloom and one potassium-only step (0-0-50) from the Thai DOA guide; the calendar tab shows the Thai programme as a separate choice. Not found online, so left out: durian-specific signs of excess nitrogen (general fruit-tree signs are used), and how many days a durian flush takes to harden. Manure amounts are left out on purpose.

## Run
No build step or production dependencies. From the parent directory run `python -m http.server 3000 --bind 0.0.0.0`, then open `/nitroforms/`. HTTPS or localhost is required for service workers.

GitHub Pages can serve the repository root on `main`. All assets are local and relative to the project path. The dedicated manifest identity is `/nitroforms/`. Includes 192px and 512px icons, a maskable icon, SVG favicon and Apple touch icon.

The service worker precaches the complete application; external sources need internet. Bump the cache version in `sw.js` when changing application assets, set `BUILD` in `app.js` to the same name (the browser test checks they match), and list any new file in its `ASSETS`. The app always runs from the saved files of one version, so it opens at once on a weak signal and never mixes two versions. Without a new cache name, phones keep the old version. Old app caches are removed on activation, and app windows that are still showing an older version get a small note with a Refresh button; nothing reloads by itself. No analytics or user data collection.

Content is educational, not a fertilizer prescription. Source links appear in the app; actual product labels and local agronomic recommendations take precedence. Soil lab categories are illustrative, not quantitative predictions.

## Browser verification
With Playwright available and a local server running, run `node tests/browser.cjs`. Set `CHROMIUM_PATH` to an existing Chromium executable if needed, and `APP_URL` to override `http://localhost:3000/nitroforms/`. The check covers transformations, fertilizer filtering, growth stages, soil scenarios, dialogs, offline navigation, manifest and mobile overflow.
