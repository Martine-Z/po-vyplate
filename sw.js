// Drží v telefóne kópiu programu, aby sa otvoril aj bez internetu. K údajom nemá prístup nikto iný.
const V = 'po-vyplate-aafbe5033029', S = ['./', 'manifest.webmanifest', 'ikona-180.png', 'ikona-512.png']
addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(S.map(u => new Request(u, { cache: 'reload' })))).then(() => skipWaiting())))
addEventListener('activate', e => e.waitUntil(caches.keys().then(l => Promise.all(l.filter(k => k.startsWith('po-vyplate-') && k !== V).map(k => caches.delete(k)))).then(() => clients.claim())))
addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin || !u.href.startsWith(registration.scope)) return
  e.respondWith(caches.open(V).then(c => c.match(e.request.mode === 'navigate' ? './' : e.request)).then(r => r || fetch(e.request)))
})
