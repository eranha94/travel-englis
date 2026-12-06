// Offline app shell. Never serve HTML in place of scripts or JSON.
const CACHE = 'travel-english-v18';
const PREFIX = 'travel-english-';
const SHELL = ['index.html', 'journal.css', 'mission.css', 'airport-mission.js', 'app.js', 'data.js', 'illustrations.js', 'config.js', 'cloud.js', 'progress.js', 'manifest.webmanifest', 'icon.svg'];
const SHELL_URLS = new Set(SHELL.map(file => new URL(file, self.registration.scope).href));
const FIREBASE_CONFIG = '/__/firebase/init.json';

self.addEventListener('install', e => {
  // A release becomes active only once its full shell is available.
  e.waitUntil(caches.open(CACHE).then(async cache => {
    await cache.addAll(SHELL.map(file => new Request(new URL(file, self.registration.scope), { cache: 'reload' })));
    // Best effort only: local previews and some network conditions have no
    // Firebase config. Learning content still installs without it.
    const optional = [
      new URL(FIREBASE_CONFIG, self.registration.scope),
      ...['app', 'auth', 'firestore'].map(name => new URL('https://www.gstatic.com/firebasejs/11.0.2/firebase-' + name + '.js'))
    ];
    await Promise.allSettled(optional.map(url => cache.add(new Request(url, typeof AbortSignal.timeout === 'function' ? { signal: AbortSignal.timeout(5000) } : {}))));
  }));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith(PREFIX) && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const { request } = e;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.pathname.startsWith('/api/')) return;
  if (url.origin === location.origin && request.mode === 'navigate') {
    // Serve the matching app shell for the active release, not a mixture of
    // old and new JavaScript when the hosting site is updated.
    e.respondWith(caches.open(CACHE).then(async cache => {
      const cached = await cache.match('index.html');
      return cached || fetch(request);
    }));
    return;
  }
  const isShell = SHELL_URLS.has(url.href);
  const isFirebase = url.origin === location.origin && url.pathname === FIREBASE_CONFIG;
  const isSdk = url.hostname === 'www.gstatic.com' && /^\/firebasejs\//.test(url.pathname);
  if (!isShell && !isFirebase && !isSdk) return;
  e.respondWith(caches.open(CACHE).then(async cache => {
    const cached = await cache.match(request);
    if (cached && !isFirebase) return cached;
    try {
      const response = await fetch(request);
      if (response.ok && response.type !== 'opaque') {
        try { await cache.put(request, response.clone()); } catch (e) {}
      }
      return response;
    } catch (error) {
      if (cached) return cached;
      return new Response('', { status: 503, statusText: 'Offline' });
    }
  }));
});
