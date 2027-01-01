// Guarda la app para abrirla sin conexión. Responde con la copia guardada y la renueva por detrás.
const CACHE = 'mybodyfit-7';
const SHELL = ['./', 'app.js', 'alimentos.js', 'escaner.js', 'vendor/zxing-ean.js', 'manifest.webmanifest', 'vendor/figtree.woff2', 'icons/v2-192.png', ...['m', 'h'].flatMap(s => [1, 2, 3, 4, 5].map(i => `figuras/${s}${i}.webp`))];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL.map(u => new Request(u, {cache: 'reload'})))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('mybodyfit-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  const key = r.mode === 'navigate' ? './' : r;
  e.respondWith(caches.open(CACHE).then(async c => {
    const hit = await c.match(key), net = fetch(r, {cache: 'no-cache'}).then(x => { if (x.ok) c.put(key, x.clone()); return x; });
    if (hit) { e.waitUntil(net.catch(() => {})); return hit; }
    return net;
  }));
});
