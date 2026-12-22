const CACHE = 'openpass-cv-v2';
const ASSETS = [
  './', './index.html', './manifest.webmanifest',
  './styles/app.css', './styles/cv-templates.css',
  './assets/openpass-mark.svg', './assets/openpass-logo.svg',
  './assets/foliocv-mark.svg', './assets/foliocv-logo.svg',
  './assets/fonts/InterVariable.woff2', './assets/fonts/InterVariable-Italic.woff2',
  './assets/fonts/OpenSans-Regular.ttf', './assets/fonts/OpenSans-Italic.ttf',
  './assets/fonts/OpenSans-SemiBold.ttf', './assets/fonts/OpenSans-Bold.ttf',
  './assets/fonts/OpenSans-ExtraBold.ttf',
  './js/app.js', './js/model.js', './js/i18n.js', './js/store.js',
  './js/cv-renderer.js', './js/editor.js', './js/pdf.js',
  './js/vendor/html2canvas.min.js', './js/vendor/jspdf.umd.min.js'
];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => (key.startsWith('foliocv-') || key.startsWith('openpass-cv-')) && key !== CACHE).map(key => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== self.location.origin) return;
  if (request.mode === 'navigate') {
    event.respondWith(fetch(request).catch(() => caches.match('./index.html')));
    return;
  }
  event.respondWith(caches.match(request).then(cached => cached || fetch(request).then(response => {
    if (response.ok) caches.open(CACHE).then(cache => cache.put(request, response.clone()));
    return response;
  })));
});
