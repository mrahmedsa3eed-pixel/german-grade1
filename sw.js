const CACHE = 'german-g1-v6';
const ASSETS = ['./', './index.html', './manifest.webmanifest', './hero.png', './icon-192.png', './icon-512.png', './icon-maskable-512.png', './img/l3-hero.png', './img/l3-morgen.png', './img/l3-tag.png', './img/l3-abend.png', './img/l3-nacht.png', './img/l3-hallo.png', './img/l3-tschuss.png', './img/l1-girl.png', './img/l1-boy.png', './img/l4-hero.png', './img/l4-nametag.png', './img/l4-question.png', './img/l4-friends.png', './img/l4-girl2.png', './img/l4-boy2.png', './img/l5-hero.png', './img/l5-clock.png', './img/l5-balloons.png', './img/l5-books.png', './img/l5-trees.png'];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    caches.match(event.request).then((cached) => cached || fetch(event.request).then((response) => {
      const copy = response.clone();
      caches.open(CACHE).then((cache) => cache.put(event.request, copy));
      return response;
    }).catch(() => caches.match('./index.html')))
  );
});
