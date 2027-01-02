// WEAVE WORLD 離線快取（wyw-formal-public-v23）
// 策略：頁面與 public-data.json 都是 network-first——有網路抓最新並更新快取，
// 離線用上次快取。更新程式後重新整理就能拿到新版，不被舊快取卡住。
// GitHub API 等跨網域請求不攔截、不快取。
var CACHE = 'wyw-formal-public-v23';
self.addEventListener('install', function (event) {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE).then(function (cache) {
      return Promise.all(['./index.html', './manifest.webmanifest', './icon.svg', './icon-maskable.svg'].map(function (u) {
        // 帶快取名查詢參數抓預快取：避開 GitHub Pages CDN 還沒更新的舊檔，
        // 不把舊 index 寫進新版快取（舊版沒帶參數，CDN 舊檔會毒化新快取）
        return fetch(u + '?__wyw_sw=' + CACHE, { cache: 'no-store' }).then(function (res) {
          if (res && res.ok && res.status === 200) return cache.put(u, res);
        }).catch(function () {});
      }));
    })
  );
});
self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (k) { return k !== CACHE; })
        .map(function (k) { return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
});
function networkFirst(event, cacheKey) {
  // 用網址字串抓、不複製導覽請求：fetch(event.request,{cache:'no-store'})
  // 複製 mode=navigate 的請求在部分瀏覽器會出問題，F5 可能因此拿不到
  // 最新 index。網址保留 __wyw_v 版本參數，CDN 快取未更新時也能繞過；
  // no-store 繞過瀏覽器 HTTP 快取。只把完整 200 回應寫進快取，
  // 版本檢查的 Range 部分回應（206）不寫，避免毒化／報錯。
  return fetch(event.request.url, { cache: 'no-store', credentials: 'same-origin' }).then(function (res) {
    if (res && res.ok && res.status === 200) {
      var clone = res.clone();
      caches.open(CACHE).then(function (cache) { cache.put(cacheKey, clone); }).catch(function () {});
    }
    return res;
  }).catch(function () {
    return caches.match(cacheKey).then(function (cached) {
      if (cached) return cached;
      return new Response('目前沒有網路，且尚未快取這個網站。請連上網路打開一次，之後離線也能使用。',
        { status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
    });
  });
}
self.addEventListener('fetch', function (event) {
  var req = event.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);
  if (url.origin !== self.location.origin) return; // GitHub API 等不攔截
  if (req.mode === 'navigate' || req.destination === 'document' ||
      url.pathname.endsWith('/') || url.pathname.endsWith('/index.html')) {
    event.respondWith(networkFirst(event, './index.html'));
    return;
  }
  if (url.pathname.endsWith('/public-data.json')) {
    event.respondWith(networkFirst(event, '../public-data.json'));
    return;
  }
  event.respondWith(networkFirst(event, req.url));
});
