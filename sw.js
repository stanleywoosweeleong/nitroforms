const CACHE = 'nitroforms-v29';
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
    // Refresh pages still displaying an older cached stylesheet after upgrading.
    if (previous.length) {
      const windows = await self.clients.matchAll({ type: 'window' });
      // Do not await navigation: its fetch must wait for activation to finish.
      for (const client of windows.filter(client => client.url.startsWith(self.registration.scope))) {
        void client.navigate(client.url).catch(() => {});
      }
    }
  })());
});
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET' || new URL(event.request.url).origin !== self.location.origin || !event.request.url.startsWith(self.registration.scope)) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 4000);
    try {
      const response = await fetch(event.request, { cache: 'no-cache', signal: controller.signal });
      if (!response.ok) throw new Error('Network response unavailable');
      await cache.put(event.request, response.clone());
      return response;
    } catch {
      return await cache.match(event.request) || (event.request.mode === 'navigate' ? await cache.match('./index.html') : null) || Response.error();
    } finally {
      clearTimeout(timeout);
    }
  })());
});
