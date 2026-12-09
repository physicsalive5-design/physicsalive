const CACHE_NAME = 'physics-alive-offline-v3';
const CORE_ASSETS = [
  '/',
  '/index.html',
  '/style.css',
  '/app.js',
  '/chat-studio.js',
  '/cloud-auth.js',
  '/enhancements.js',
  '/live-chat-mock.js',
  '/master-polish.js',
  '/pa-ai-tutor.js',
  '/pa-mock-test.js',
    '/mistake-vault.js',
  '/pro-upgrade.js',
  '/pyq-arena.js',
  '/manifest.json',
  '/favicon.png',
  '/banner.png',
  '/founder.png',
  '/physics-wave-purple.svg'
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
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  if (req.url.includes('supabase.co') || req.url.includes('emailjs.com')) {
    event.respondWith(
      fetch(req).catch(() => new Response(JSON.stringify({ offline: true }), {
        headers: { 'Content-Type': 'application/json' }
      }))
    );
    return;
  }

  event.respondWith(
    caches.match(req).then((cached) => {
      const networkFetch = fetch(req).then((res) => {
        if (res && res.status === 200 && res.type === 'basic') {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
        }
        return res;
      }).catch(() => cached || caches.match('/index.html'));

      return cached || networkFetch;
    })
  );
});