// Keeps the whole app on the phone. A new build has a new name, so it replaces the old one.
const V = 'nmat-8b9a5c53c9', FILES = ["./","app.js","bank.js","bank2.js","bank3.js","bank4.js","core.js","gen.js","icon-180.png","icon-192.png","icon-512.png","index.html","learn.js","lessons.js","lessons2.js","lessons3.js","manifest.webmanifest","notes3.js","notes4.js","noto.woff2","style.css"];
addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => skipWaiting())));
addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('nmat-') && x !== V).map(x => caches.delete(x)))).then(() => clients.claim())));
addEventListener('fetch', e => { if (e.request.method === 'GET') e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(r => r || fetch(e.request))); });
