const CACHE = 'village-guide-56c11fbd1c9b8904-footer-746e12ffbc-footer-41df5a5680-footer-e453aa7399-footer-2f51632ba351-arcade-6d0959f43e-footer-1d28468dc356';
const PAGES = new Set(["/","/every-last-grain/","/about/","/privacy/","/contact/","/terms/"]);
const ASSETS = new Set(["/footer-games-scroll-1d28468dc356.css","/footer-games-scroll-1d28468dc356.js","/arcade/arcade.js?v=bbfd5bf232d9","/arcade/arcade.css?v=bbfd5bf232d9","/footer-games-scroll-2f51632ba351.css","/footer-games-scroll-2f51632ba351.js","/footer-games-scroll-e453aa7399.css","/footer-games-scroll-e453aa7399.js","/footer-games-scroll-41df5a5680.css","/footer-games-scroll-41df5a5680.js","/footer-games-scroll-746e12ffbc.css","/footer-games-scroll-746e12ffbc.js","/dig-out-the-village-digging.webp","/dig-out-the-village-homes.webp","/dig-out-the-village-icon-192.png","/dig-out-the-village-icon-512.png","/dig-out-the-village-logo.svg","/dig-out-the-village-logo.webp","/dig-out-the-village-snow-layers.webp","/dig-out-the-village-village.webp","/dig-out-the-village-workshop.webp","/digoutthevillage-every-last-grain-cover.webp","/digoutthevillage-every-last-grain-lot.webp","/digoutthevillage-every-last-grain-settings.webp","/digoutthevillage-every-last-grain-spoon.webp","/every-last-grain-ui.js","/every-last-grain.css","/manifest.webmanifest","/site.css?v=3fb1533c48e75bce","/site.js?v=3e9f7cfc333b203a"]);
const OFFLINE = '/offline/';

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll([...PAGES, ...ASSETS, OFFLINE])));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(caches.keys().then((keys) => Promise.all(
    keys.filter((key) => key.startsWith('village-guide-') && key !== CACHE).map((key) => caches.delete(key))
  )));
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== self.location.origin) return;

  if (request.mode === 'navigate') {
    if (url.search) return;
    event.respondWith((async () => {
      try {
        return await fetch(request);
      } catch {
        const cache = await caches.open(CACHE);
        const page = PAGES.has(url.pathname) && await cache.match(url.pathname);
        return page || await cache.match(OFFLINE) || Response.error();
      }
    })());
  } else if (ASSETS.has(url.pathname + url.search)) {
    event.respondWith(caches.open(CACHE).then(async (cache) => await cache.match(request) || fetch(request)));
  }
});
