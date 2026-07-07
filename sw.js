const CACHE = 'joker-lens-v2';
const API_CACHE = 'joker-lens-api-v2';
const IMG_CACHE = 'joker-lens-img-v2';

// 安装：只缓存静态壳，图片由运行时填充
self.addEventListener('install', function(e) {
  self.skipWaiting();
});

// 激活：清理旧缓存
self.addEventListener('activate', function(e) {
  e.waitUntil(
    caches.keys().then(function(keys) {
      return Promise.all(
        keys.filter(function(k) { return k !== CACHE && k !== API_CACHE && k !== IMG_CACHE; })
            .map(function(k) { return caches.delete(k); })
      );
    })
  );
  return self.clients.claim();
});

self.addEventListener('fetch', function(e) {
  var url = new URL(e.request.url);

  // API 请求：网络优先
  if (url.pathname.startsWith('/api/')) {
    e.respondWith(
      fetch(e.request).then(function(r) {
        var clone = r.clone();
        caches.open(API_CACHE).then(function(c) { c.put(e.request, clone); });
        return r;
      }).catch(function() {
        return caches.match(e.request);
      })
    );
    return;
  }

  // 图片 / 缩略图 / 媒体：缓存优先
  if (/\.(jpg|jpeg|png|webp|gif|svg|ico|mp3|mp4|ogg)$/i.test(url.pathname)) {
    e.respondWith(
      caches.open(IMG_CACHE).then(function(c) {
        return caches.match(e.request).then(function(hit) {
          var fetchPromise = fetch(e.request).then(function(r) {
            if (r.ok) c.put(e.request, r.clone());
            return r;
          });
          return hit || fetchPromise;
        });
      })
    );
    return;
  }

  // HTML / JS / CSS / 其他：网络优先
  e.respondWith(
    fetch(e.request).then(function(r) {
      var clone = r.clone();
      caches.open(CACHE).then(function(c) { c.put(e.request, clone); });
      return r;
    }).catch(function() {
      return caches.match(e.request);
    })
  );
});
