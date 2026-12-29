/* Eski manzildan (eduhakimov.github.io) yangisiga o'tish: kirmagan o'quvchining brauzerdagi natijalari ham birga ko'chadi. (c) Hakimov B.M.
   GitHub eski manzilni to'liq yo'naltirgandan keyin u yerda sahifa ochilmaydi, natijalar esa eski manzilda qoladi. Shuning uchun bu faylni
   sw.js oldindan saqlab qo'yadi va yo'naltirishni sezganda ishga tushiradi. Qabul qiluvchi tomon: /kochish/index.html.
   Kirish kalitlari (firebase:, sso:) ko'chirilmaydi: yangi manzilda Google bilan qayta kiriladi. */
(function () {
  "use strict";
  var ESKI = "eduhakimov.github.io", YANGI = "https://eduhakimov.uz";
  if (location.hostname !== ESKI || window.__ehKoch || (window.chrome && window.chrome.webview)) { return; }   // Windows ilovasi eski manzilni ichida ushlab turadi: u yerda ko'chirilmaydi
  window.__ehKoch = 1;
  var LS = null, CHEK = 1400000, yol = location.pathname + location.search + location.hash;
  try { LS = window.localStorage; } catch (e) { }
  function oddiy() { location.replace(YANGI + yol); }
  if (!LS || !LS.length || +LS.getItem("__ehkoch") >= 2 || !window.CompressionStream) { oddiy(); return; }
  var q = [], hajm = 0;
  for (var i = 0; i < LS.length; i++) { var k = LS.key(i); if (!/^(firebase:|sso:|__ehkoch)/.test(k)) { q.push([k, LS.getItem(k)]); } }
  if (!q.length) { oddiy(); return; }
  q.sort(function (a, b) { return a[1].length - b[1].length; });   // juda katta yozuv sig'masa, faqat o'sha qoladi
  q = q.filter(function (x) { hajm += x[0].length + x[1].length; return hajm < 4000000; });
  function yukla(d) {
    return new Response(new Blob([JSON.stringify(d)]).stream().pipeThrough(new CompressionStream("gzip"))).arrayBuffer().then(function (b) {
      var u = new Uint8Array(b), s = ""; for (var i = 0; i < u.length; i += 8192) { s += String.fromCharCode.apply(null, u.subarray(i, i + 8192)); }
      s = btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
      return s.length > CHEK && d.length > 1 ? yukla(d.slice(0, Math.floor(d.length * .8))) : s;
    });
  }
  yukla(q).then(function (s) {
    try { LS.setItem("__ehkoch", String((+LS.getItem("__ehkoch") || 0) + 1)); } catch (e) { }
    location.replace(YANGI + "/kochish/#y=" + encodeURIComponent(yol) + "&d=" + s);
  }).catch(oddiy);
})();
