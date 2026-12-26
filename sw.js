const CACHE = 'nitroforms-v49';
const ASSETS = ['./', './index.html', './style.css', './lang-en.js', './lang-zh.js', './lang-ms.js', './soil.js', './art.js', './scenes.js', './scenes-more.js', './app.js', './manifest.webmanifest', './icons/icon.svg', './icons/icon-192.png', './icons/icon-512.png', './icons/maskable-512.png', './icons/apple-touch-icon.png'];
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE)
    .then(cache => cache.addAll(ASSETS.map(url => new Request(url, { cache: 'reload' }))))
    .then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    const previous = keys.filter(key => key.startsWith('nitroforms-') && key !== CACHE);
    await Promise.all(previous.map(key => caches.delete(key)));
    await self.clients.claim();
    // Tell open pages a new version is in place; each page offers a Refresh button instead of reloading by itself.
    if (previous.length) {
      const windows = await self.clients.matchAll({ type: 'window' });
      for (const client of windows) client.postMessage({ type: 'updated', version: CACHE });
    }
  })());
});
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET' || new URL(event.request.url).origin !== self.location.origin || !event.request.url.startsWith(self.registration.scope)) return;
  // The saved files of this version are used first, and always together. Mixing files from two versions
  // (one arrives, one does not, on a weak signal) can leave the app blank. A new version comes through
  // this file: all of its files are fetched at install, then open pages offer a Refresh button.
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const saved = await cache.match(event.request, { ignoreSearch: true });
    if (saved) return saved;
    try {
      return await fetch(event.request);
    } catch {
      return (event.request.mode === 'navigate' ? await cache.match('./index.html') : null) || Response.error();
    }
  })());
});
