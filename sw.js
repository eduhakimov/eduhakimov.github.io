/* Xizmat ishchisi: faqat internet uzilganda ochilgan sahifa o'rniga "Internet yo'q" sahifasini ko'rsatadi.
   Boshqa hech narsa keshlanmaydi (yangilanishlar doim yangi yuklanadi). Versiyani o'zgartirsangiz eski kesh o'chadi. */
var V = "hb-offline-v1";
self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(V).then(function (c) { return c.add("/offline.html"); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k.indexOf("hb-offline-") === 0 && k !== V; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener("fetch", function (e) {
  var r = e.request;
  if (r.mode !== "navigate") { return; }
  e.respondWith(fetch(r).catch(function () { return caches.match("/offline.html"); }));
});
