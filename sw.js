/* Xizmat ishchisi: sayt sekin yoki uzilgan internetda ham ochiladi. (c) 2026 Hakimov B.M.
   - Sahifa, uslub va skript: avval tarmoqdan olinadi (yangi versiya darrov ko'rinadi), aloqa yo'q bo'lsa saqlangan nusxa chiqadi.
   - Shrift va belgi: keshdan (ular o'zgarmaydi).
   - Hech qachon ochilmagan sahifa: offline.html (unda saqlangan sahifalar ro'yxati bor).
   Audio, video, PDF va katta ma'lumot fayllari saqlanmaydi. O'z sw.js i bor bo'limlar (tez-yozish, lingvix) bunga kirmaydi.
   Kesh nomini o'zgartirsangiz, eskisi o'chadi. Boshqa bo'limlarning keshiga tegilmaydi (nomi "hb-" bilan boshlanmaydi). */
var V = "hb-offline-v7", SAHIFA = "hb-sahifa-v2", FAYL = "hb-fayl-v2", PDFJS = "hb-pdfjs-4.10.38", BIZ = [V, SAHIFA, FAYL, PDFJS];
var ASOS = ["/offline.html", "/kochish.js", "/fonts/fonts.css", "/fonts/manrope-latin.woff2"];
var SAHIFA_SONI = 80, FAYL_SONI = 400, KUT = 8000;

function asosiyni() {
  return caches.open(V).then(function (c) {
    return Promise.all(ASOS.map(function (u) { return c.match(u).then(function (r) { return r || c.add(u); }); }));
  });
}
function qisqart(nom, son) {
  return caches.open(nom).then(function (c) {
    return c.keys().then(function (k) { return Promise.all(k.slice(0, Math.max(0, k.length - son)).map(function (r) { return c.delete(r); })); });
  });
}
// sahifa manzili ?manba=…, ?top=… kabi qo'shimchalarsiz saqlanadi: bitta sahifa bir marta turadi
function kalit(u) { var x = new URL(u), l = x.searchParams.get("lang"); return x.origin + x.pathname + (l ? "?lang=" + l : ""); }
function saqla(nom, k, r, son) {
  return caches.open(nom).then(function (c) { return c.delete(k).then(function () { return c.put(k, r); }); }).then(function () { return qisqart(nom, son); }).catch(function () { /* joy qolmagan */ });
}
function topSahifa(k) {
  return caches.open(SAHIFA).then(function (c) { return c.match(k).then(function (r) { return r || c.match(k, { ignoreSearch: true }); }); });
}

self.addEventListener("install", function (e) { e.waitUntil(asosiyni().then(function () { return self.skipWaiting(); })); });
self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k.indexOf("hb-") === 0 && BIZ.indexOf(k) < 0; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

/* Sayt yangi domenga o'tgan bo'lsa, GitHub eski manzilning hamma sahifasini yo'naltiradi. Shunda yo'naltirish o'rniga kochish.js ishlaydi:
   brauzerdagi natijalarni yangi manzilga olib o'tadi. Oddiy yo'naltirish (/kurs -> /kurs/) bundan sinov so'rovi bilan ajratiladi. */
function kochganmi(r) {
  if (r.type !== "opaqueredirect" || location.hostname !== "eduhakimov.github.io") { return r; }
  return fetch("/offline.html", { redirect: "manual", cache: "no-store" }).then(function (x) {
    if (x.type !== "opaqueredirect") { return r; }
    return caches.match("/kochish.js").then(function (k) { return k ? k.text() : ""; }).then(function (k) {
      return k ? new Response('<!DOCTYPE html><meta charset="utf-8"><meta name="viewport" content="width=device-width"><meta name="referrer" content="strict-origin-when-cross-origin"><title>Eduhakimov</title><body style="background:#0d0e12"><script>' + k + "</" + "script>", { headers: { "content-type": "text/html; charset=utf-8" } }) : r;
    });
  }).catch(function () { return r; });
}

function sahifa(e) {
  var k = kalit(e.request.url);
  // no-cache: brauzerning o'z keshi (GitHub 10 daqiqa beradi) chetlab o'tiladi, o'zgarmagan sahifaga 304 keladi
  var tarmoq = fetch(e.request, { cache: "no-cache" }).then(function (r) {
    if (r.ok && r.type === "basic" && k.indexOf("/offline.html") < 0 && !r.redirected && /text\/html/.test(r.headers.get("content-type") || "")) {
      e.waitUntil(Promise.all([saqla(SAHIFA, k, r.clone(), SAHIFA_SONI), asosiyni().catch(function () { })]));
    }
    return kochganmi(r);
  });
  // aloqa juda sekin bo'lsa va nusxa bor bo'lsa, 8 soniyadan keyin nusxa ko'rsatiladi
  var sekin = new Promise(function (ok) { setTimeout(function () { topSahifa(k).then(function (r) { if (r) { ok(r); } }); }, KUT); });
  e.waitUntil(tarmoq.catch(function () { }));
  return Promise.race([tarmoq, sekin]).catch(function () {
    return topSahifa(k).then(function (r) { return r || caches.match("/offline.html"); }).then(function (r) { return r || Response.error(); });
  });
}
function fayl(e, ozgarmas) {
  var k = e.request.url;
  function tarmoq() {
    return fetch(e.request).then(function (r) { if (r.status === 200 && r.type === "basic") { e.waitUntil(saqla(FAYL, k, r.clone(), FAYL_SONI)); } return r; });
  }
  if (ozgarmas) { return caches.match(e.request).then(function (r) { return r || tarmoq(); }); }
  return tarmoq().catch(function () { return caches.open(FAYL).then(function (c) { return c.match(k); }).then(function (r) { return r || Response.error(); }); });
}

/* O'qish zali kitobni pdf.js bilan chizadi: manzilida versiyasi bor, o'zgarmaydi. Bir marta olingani saqlanadi, kitob internetsiz ham ochiladi */
function pdfjs(e) {
  return caches.open(PDFJS).then(function (c) {
    return c.match(e.request.url).then(function (r) {
      return r || fetch(e.request).then(function (r) { if (r.status === 200 && r.type === "cors") { e.waitUntil(c.put(e.request.url, r.clone()).catch(function () { /* joy qolmagan */ })); } return r; });
    });
  });
}

self.addEventListener("fetch", function (e) {
  var r = e.request, u = new URL(r.url);
  if (r.method === "GET" && r.url.indexOf("https://cdn.jsdelivr.net/npm/pdfjs-dist@4.10.38/") === 0 && !r.headers.get("range")) { e.respondWith(pdfjs(e)); return; }
  if (r.method !== "GET" || u.origin !== location.origin || r.headers.get("range")) { return; }
  if (u.pathname.indexOf("/__/") === 0) { return; }   // Google kirish oynasi: keshlanmaydi
  if (r.mode === "navigate") { e.respondWith(sahifa(e)); return; }
  if (/^\/fonts\/.*\.woff2$/.test(u.pathname)) { e.respondWith(fayl(e, true)); return; }
  if (/^\/lingvix-listening\/daraja\//.test(u.pathname)) { e.respondWith(fayl(e, true)); return; }   // manzilida ?v= bor: yangilansa, manzili ham yangilanadi
  if (/\.(css|js|webmanifest|svg|png|jpe?g|webp|woff2|ico)$/i.test(u.pathname) && !/\/sw\.js$/.test(u.pathname)) { e.respondWith(fayl(e, false)); }
});
