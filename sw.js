const CACHE = 'aan_thai_hoa_58e30573aed7662f';
const CORE = ['index.html', 'assets/app.fde312434c0dbb95.js', 'assets/three.min.9274bbcec8d96168.js', 'assets/OrbitControls.02bb4ade710f3e60.js', 'assets/co_diem_anh_that_low.0e841ffecc136434.webp', 'assets/cot_rong_anh_that_low.1cae3a5cd670b0dc.webp', 'assets/cua_tron_anh_that_low.ff4cc8321d75e82c.webp', 'assets/lien_ba_anh_that_low.a2f76998582db7c1.webp', 'assets/stone_thanh_slate_diff_low.776c50633d9ec71b.webp', 'assets/stone_thanh_slate_nor_low.2298a9955e64a8bf.webp', 'assets/stone_thanh_slate_rough_low.2840cb935aaf40c3.webp', 'assets/tile_hoang_luu_ly_diff_low.d2a951d58724dc78.webp', 'assets/tile_hoang_luu_ly_nor_low.766ef96ce8a32ea9.webp', 'assets/tile_hoang_luu_ly_rough_low.a8afd703a9f93e05.webp'];

self.addEventListener('install', (event) => {
  self.skipWaiting();
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(CORE)));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('aan_thai_hoa_') && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (!url.pathname.startsWith(new URL(self.registration.scope).pathname)) return;

  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res.ok) {
            const copy = res.clone();
            caches.open(CACHE).then((c) => c.put('index.html', copy));
          }
          return res;
        })
        .catch(() => caches.match('index.html'))
    );
    return;
  }

  event.respondWith(
    caches.match(req).then((cached) => {
      if (cached) return cached;
      return fetch(req).then((res) => {
        if (res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(req, copy));
        }
        return res;
      });
    })
  );
});
