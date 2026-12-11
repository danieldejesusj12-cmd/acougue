// Service worker: com internet busca sempre a versão mais nova; sem internet usa a última guardada.
const VERSAO = 'acougue-v3';
const BASICOS = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png', './apple-touch-icon.png', './favicon-32.png', './favicon-64.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSAO).then(c => c.addAll(BASICOS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSAO).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;
  e.respondWith(
    fetch(req).then(res => {
      if (res && res.ok && res.type === 'basic') {
        const copia = res.clone();
        caches.open(VERSAO).then(c => c.put(req.mode === 'navigate' ? './index.html' : req, copia));
      }
      return res;
    }).catch(() =>
      req.mode === 'navigate'
        ? caches.match('./index.html')
        : caches.match(req, { ignoreSearch: true }).then(m => m || caches.match('./index.html'))
    )
  );
});
