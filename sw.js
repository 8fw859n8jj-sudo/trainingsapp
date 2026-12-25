// Macht die App offline nutzbar: erst Netz (für Updates), sonst Cache.
const CACHE = 'training-v1';
const FILES = ['./', 'index.html', 'manifest.json', 'icon.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)));
});

self.addEventListener('fetch', e => {
  e.respondWith(
    fetch(e.request)
      .then(res => {
        if (res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then(c => c.put(e.request, copy));
          return res;
        }
        // Fehlerseite (z. B. 404): lieber die gespeicherte Version nehmen
        return caches.match(e.request).then(hit => hit || res);
      })
      .catch(() => caches.match(e.request))
  );
});
