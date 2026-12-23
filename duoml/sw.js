// DuoML — Smart Hybrid Service Worker
// - App Shell (HTML/CSS/JS/manifest): Network-First (auto-updates on every deploy without clearing cache!) -> Offline Cache Fallback
// - Immutable Assets (local KaTeX + math fonts + icons): Cache-First (instant offline speed)
// Progress in localStorage is NEVER touched by Service Worker updates.
const APP_CACHE = 'duoml-app-v23';
const VENDOR_CACHE = 'duoml-vendor-v2';

const APP_ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './css/style.css',
  './js/icons.js',
  './js/audio.js',
  './js/state.js',
  './js/mascot.js',
  './js/data-units-1.js',
  './js/data-units-2.js',
  './js/data-deepening.js',
  './js/data-anatomy.js',
  './js/data-variants.js',
  './js/data-slides-pack1.js',
  './js/data-slides-pack2.js',
  './js/data-theory.js',
  './js/plots.js',
  './js/data-exams.js',
  './js/exercises.js',
  './js/app.js'
];

const VENDOR_ASSETS = [
  './vendor/katex/katex.min.css',
  './vendor/katex/katex.min.js',
  './vendor/katex/auto-render.min.js',
  './vendor/katex/fonts/KaTeX_AMS-Regular.woff2',
  './vendor/katex/fonts/KaTeX_Caligraphic-Bold.woff2',
  './vendor/katex/fonts/KaTeX_Caligraphic-Regular.woff2',
  './vendor/katex/fonts/KaTeX_Fraktur-Bold.woff2',
  './vendor/katex/fonts/KaTeX_Fraktur-Regular.woff2',
  './vendor/katex/fonts/KaTeX_Main-Bold.woff2',
  './vendor/katex/fonts/KaTeX_Main-BoldItalic.woff2',
  './vendor/katex/fonts/KaTeX_Main-Italic.woff2',
  './vendor/katex/fonts/KaTeX_Main-Regular.woff2',
  './vendor/katex/fonts/KaTeX_Math-BoldItalic.woff2',
  './vendor/katex/fonts/KaTeX_Math-Italic.woff2',
  './vendor/katex/fonts/KaTeX_SansSerif-Bold.woff2',
  './vendor/katex/fonts/KaTeX_SansSerif-Italic.woff2',
  './vendor/katex/fonts/KaTeX_SansSerif-Regular.woff2',
  './vendor/katex/fonts/KaTeX_Script-Regular.woff2',
  './vendor/katex/fonts/KaTeX_Size1-Regular.woff2',
  './vendor/katex/fonts/KaTeX_Size2-Regular.woff2',
  './vendor/katex/fonts/KaTeX_Size3-Regular.woff2',
  './vendor/katex/fonts/KaTeX_Size4-Regular.woff2',
  './vendor/katex/fonts/KaTeX_Typewriter-Regular.woff2',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/apple-touch-icon.png'
];

self.addEventListener('install', event => {
  event.waitUntil(
    Promise.all([
      caches.open(APP_CACHE).then(c => c.addAll(APP_ASSETS)),
      caches.open(VENDOR_CACHE).then(c => c.addAll(VENDOR_ASSETS))
    ]).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  const keep = new Set([APP_CACHE, VENDOR_CACHE]);
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => !keep.has(k)).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);

  // Immutable vendor / icons / Google Fonts: Cache-First
  const isImmutable = url.pathname.includes('/vendor/') ||
    url.pathname.includes('/icons/') ||
    url.hostname.includes('fonts.gstatic.com') ||
    url.hostname.includes('fonts.googleapis.com');

  if (isImmutable) {
    event.respondWith(
      caches.match(event.request).then(cached => cached || fetch(event.request).then(res => {
        if (res && (res.status === 200 || res.type === 'opaque')) {
          const copy = res.clone();
          caches.open(VENDOR_CACHE).then(c => c.put(event.request, copy)).catch(() => {});
        }
        return res;
      }))
    );
    return;
  }

  // App Shell (HTML, CSS, JS, manifest): Network-First so deploys apply immediately!
  event.respondWith(
    fetch(event.request, { cache: 'no-cache' })
      .then(res => {
        if (res && res.status === 200) {
          const copy = res.clone();
          caches.open(APP_CACHE).then(c => c.put(event.request, copy)).catch(() => {});
        }
        return res;
      })
      .catch(() => caches.match(event.request).then(cached => cached || caches.match('./index.html')))
  );
});
