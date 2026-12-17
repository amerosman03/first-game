const prefix = 'tap-attack-' + self.registration.scope;
const version = prefix + 'v1';
const files = [
  './', './index.html', './game.js', './style.css', './arcade.ttf',
  './hills.png', './manifest.webmanifest', './icon-180.png',
  './icon-192.png', './icon-512.png'
];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(version).then(cache => cache.addAll(files)));
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    for (const name of await caches.keys()) {
      if (name.startsWith(prefix) && name !== version) await caches.delete(name);
    }
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || !request.url.startsWith(self.registration.scope)) return;
  event.respondWith((async () => {
    const cache = await caches.open(version);
    return await cache.match(request, { ignoreSearch: true }) || fetch(request);
  })());
});
