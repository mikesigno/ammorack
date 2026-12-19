// Ammorack app: keeps the page files on the device, so the app opens at once (also with no signal).
// Every open uses the stored files and gets the new ones in the background. When a new version is published,
// this file changes, the phone installs it and the open page reloads itself to the new version (page 1.32).
var CACHE = 'ammo-1.34-20261219040500';
var FILES = ['./', 'index.html', 'app.js', 'api.js', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'icon-maskable-512.png', 'icon-96.png'];
self.addEventListener('install', function (e) {
  // cache: 'reload' = straight from GitHub, never an old copy from the browser's own cache (before 1.32 a new
  // version could store old files and the phone kept running the old page)
  e.waitUntil(caches.open(CACHE).then(function (c) {
    return Promise.all(FILES.map(function (f) { return fetch(new Request(f, { cache: 'reload' })).then(function (r) { if (!r.ok) throw new Error(f + ' ' + r.status); return c.put(f, r); }); }));
  }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (e) {
  var u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;   // the data calls to Google go straight out
  e.respondWith(caches.open(CACHE).then(function (c) {
    return c.match(e.request, { ignoreSearch: true }).then(function (hit) {
      var net = fetch(e.request, { cache: 'no-cache' }).then(function (r) { if (r && r.ok) c.put(e.request, r.clone()); return r; }).catch(function () { return hit; });
      return hit || net;
    });
  }));
});
