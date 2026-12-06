// Service worker: שומר את האפליקציה במטמון כדי שתעבוד גם בלי אינטרנט (למשל בטיסה).
const CACHE = 'travel-english-v12';
const FILES = ['./', 'index.html', 'app.js', 'data.js', 'illustrations.js', 'config.js', 'cloud.js', 'manifest.webmanifest', 'icon.svg'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.pathname.startsWith('/api/')) return;
  // מטמון רק לקבצי האתר ולספריות Firebase (כדי שהאפליקציה תיפתח גם בלי אינטרנט)
  const cacheable = url.origin === location.origin || url.hostname === 'www.gstatic.com';
  if (!cacheable) return;
  // רשת קודם, ובלי חיבור — מהמטמון
  e.respondWith(
    fetch(e.request).then(r => {
      if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
      return r;
    }).catch(() => caches.match(e.request).then(r => r || caches.match('index.html')))
  );
});
