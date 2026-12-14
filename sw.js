/* Prisão Eterna — service worker.
   Ao publicar uma versão nova, suba o número aqui E no APP_VER do index.html
   (os dois juntos), senão o aviso de atualização não aparece. */
const CACHE = 'prisao-eterna-v11';
const ASSETS = ['./', 'index.html', 'manifest.webmanifest', 'icon.svg'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)).catch(() => {}));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('message', (e) => {
  if (e.data && e.data.type === 'SKIP_WAITING') self.skipWaiting();
});

self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== self.location.origin) return;
  // a checagem de atualização precisa ver o sw.js real do servidor, sem cache
  if (url.pathname.endsWith('/sw.js')) return;
  const isPage = e.request.mode === 'navigate' || url.pathname.endsWith('/') || url.pathname.endsWith('/index.html');
  if (isPage) {
    // página: rede primeiro (versão nova chega), cache só se estiver offline
    e.respondWith(
      fetch(e.request)
        .then((r) => {
          const copy = r.clone();
          caches.open(CACHE).then((c) => c.put('index.html', copy)).catch(() => {});
          return r;
        })
        .catch(() => caches.match('index.html'))
    );
    return;
  }
  // resto: cache primeiro, rede como reserva
  e.respondWith(
    caches.match(e.request).then((hit) => hit || fetch(e.request).then((r) => {
      const copy = r.clone();
      caches.open(CACHE).then((c) => c.put(e.request, copy)).catch(() => {});
      return r;
    }))
  );
});
