importScripts('./config.js');
const CACHE = 'german-g1-v23';
const ASSETS = ['./', './index.html', './i18n.js', './config.js', './track.js', './manifest.webmanifest', './hero.webp', './icon-192.png', './icon-512.png', './icon-maskable-512.png', './img/l3-hero.webp', './img/l3-morgen.png', './img/l3-tag.png', './img/l3-abend.png', './img/l3-nacht.png', './img/l3-hallo.png', './img/l3-tschuss.png', './img/l1-girl.png', './img/l1-boy.png', './img/l4-hero.webp', './img/l4-nametag.png', './img/l4-question.png', './img/l4-friends.png', './img/l4-girl2.png', './img/l4-boy2.png', './img/l5-hero.webp', './img/l5-clock.png', './img/l5-balloons.png', './img/l5-books.png', './img/l5-trees.png', './img/w-auto.png', './img/w-berg.png', './img/w-clown.png', './img/w-drachen.png', './img/w-elefant.png', './img/w-fisch.png', './img/w-giraffe.png', './img/w-haus.png', './img/w-igel.png', './img/w-junge.png', './img/w-katze.png', './img/w-loewe.png', './img/w-meer.png', './img/w-note.png', './img/w-oma.png', './img/w-papagei.png', './img/w-qualle.png', './img/w-regenbogen.png', './img/w-sonne.png', './img/w-tiger.png', './img/w-uhu.png', './img/w-vogel.png', './img/w-wolke.png', './img/w-xylophon.png', './img/w-yak.png', './img/w-zoo.png', './img/tile-abc.webp', './img/w-apfel.svg', './img/w-apfel-pl.svg', './img/w-oel.svg', './games/t1/index.html', './games/t1/greetings.html', './games/t1/abc.html', './games/t1/das-bin-ich.html', './games/t1/mukhtalif.html'];
// Term 2 files are only cached once the term is unlocked (config.js)
if (self.TERM2_OPEN === true) ASSETS.push('./games/t2/index.html', './games/t2/zahlen.html', './games/t2/mukhtalif.html');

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
  if (/goatcounter\.com|zgo\.at/.test(new URL(event.request.url).hostname)) return;
  if (event.request.mode === 'navigate') {
    event.respondWith(
      fetch(event.request).then((response) => {
        const copy = response.clone();
        caches.open(CACHE).then((cache) => cache.put('./index.html', copy));
        return response;
      }).catch(() => caches.match('./index.html'))
    );
    return;
  }
  event.respondWith(
    caches.match(event.request).then((cached) => cached || fetch(event.request).then((response) => {
      const copy = response.clone();
      caches.open(CACHE).then((cache) => cache.put(event.request, copy));
      return response;
    }).catch(() => caches.match('./index.html')))
  );
});
