// Hors connexion : on répond tout de suite depuis le cache, et on le met à jour en arrière-plan.
// Une nouvelle version publiée apparaît donc à l'ouverture suivante, sans numéro de version à gérer.
const CACHE = 'collage';
const FILES = ['./', 'manifest.webmanifest', 'img/icon-180.png', 'img/icon-192.png', 'img/icon-512.png', 'img/icon-maskable-512.png'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE)
    .then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'no-cache' }))))
    .then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));

self.addEventListener('fetch', (e) => {
  const { request } = e;
  if (request.method !== 'GET' || !request.url.startsWith(self.registration.scope)) return;
  const key = request.mode === 'navigate' ? self.registration.scope : request.url; // une seule page

  const update = caches.open(CACHE).then(async (cache) => {
    const fresh = await fetch(key, { cache: 'no-cache' });
    if (fresh.ok) await cache.put(key, fresh.clone());
    return fresh;
  });
  e.waitUntil(update.catch(() => {}));
  e.respondWith(caches.match(key).then((cached) => cached || update));
});
