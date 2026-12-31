/**
 * LayerZero3D Service Worker
 * Strategy: Network-First with Cache Fallback (Offline-Ready)
 */

const CACHE_NAME = 'layerzero3d-v0.8.5';
const CORE_ASSETS = [
  './',
  './index.html',
  './styles.css?v=0.8.5',
  './app.js?v=0.8.5',
  './profiles.js?v=0.8.5',
  './manifest.json',
  './icon-192.png',
  './icon-512.png',
  './assets/bundles/Anycubic_Kobra_X_0.4_nozzle_CLEAN.anycubic_printer',
  './assets/img/kobra-x-hero.png',
  './assets/img/cold-plate.jpg',
  './assets/img/profili-install.jpg',
  './assets/img/warping.jpg?v=0.7.2',
  './assets/img/rippling.jpeg',
  './assets/img/supporti.jpg',
  './assets/img/tesa.jpg?v=0.7.3',
  './assets/img/tolleranze.jpg',
  './assets/img/testina.jpg?v=0.8.0'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;

  const url = new URL(event.request.url);
  // Never intercept or cache version.json so update checks always hit the network
  if (url.pathname.endsWith('/version.json')) return;

  const isNavigate = event.request.mode === 'navigate';
  const fetchRequest = isNavigate
    ? new Request(event.request, { cache: 'no-store' })
    : event.request;

  event.respondWith(
    fetch(fetchRequest)
      .then((response) => {
        if (response && response.status === 200 && response.type === 'basic') {
          const clone = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
        }
        return response;
      })
      .catch(() => caches.match(event.request).then((cached) => cached || caches.match('./index.html')))
  );
});
