/* Qisqa ovozlar pleyeri. Ovoz avval to'liq yuklanadi, keyin chalinadi: sekin internetda o'rtada qotmaydi. */
window.Ijro = (function () {
  'use strict';
  var Q = {};
  function bir(src, n) {
    var c = window.AbortController ? new AbortController() : null, t = setTimeout(function () { if (c) c.abort(); }, 20000);
    return fetch(src, c ? { signal: c.signal } : {}).then(function (r) { if (!r.ok) throw 0; return r.blob(); }).then(function (b) { clearTimeout(t); return URL.createObjectURL(new Blob([b], { type: 'audio/mpeg' })); }, function (e) {
      clearTimeout(t); if (n < 2) return new Promise(function (h) { setTimeout(h, 900); }).then(function () { return bir(src, n + 1); }); throw e;
    });
  }
  function yukla(src) { if (!Q[src]) { Q[src] = bir(src, 0); Q[src].catch(function () { delete Q[src]; }); } return Q[src]; }
  /* s: {holat(nom), vaqt(0..1), eshitildi(), boshlandi()}; nom: yuk, tayyor, chalyapti, turibdi, xato */
  function yangi() {
    var a = new Audio(), o = { n: 0, bor: false, tugadi: false }, s = {}, belgi = 0, src, asl = false, bosh = 0;
    a.preload = 'auto';
    function ber(n) { if (s.holat) s.holat(n); }
    function tamom() { if (!o.tugadi) { o.tugadi = true; if (s.eshitildi) s.eshitildi(); } }
    function ulash(u) { o.bor = true; a.src = u; a.load(); ber('tayyor'); }
    function ol() {
      var b = belgi; o.bor = false; asl = false; ber('yuk');
      yukla(src).then(function (u) { if (b === belgi) ulash(u); }, function () { if (b === belgi) ber('xato'); });
    }
    o.qoy = function (yo, q) { belgi++; a.pause(); s = q; src = yo; o.n = 0; o.tugadi = false; bosh = 0; ol(); };
    o.toxta = function () { a.pause(); };
    o.chal = function () {
      if (!o.bor) { if (!Q[src]) ol(); ber('yuk'); return; }
      if (!a.paused && !a.ended) { a.pause(); return; }
      var d = a.duration; if (a.ended || (d && isFinite(d) && a.currentTime >= d - 0.1)) { try { a.currentTime = 0; } catch (e) { } }
      if (a.currentTime < 0.05) o.n++;
      if (!bosh) bosh = Date.now();
      if (s.boshlandi) s.boshlandi();
      var p = a.play(), b = belgi; if (p && p.catch) p.catch(function (e) { if (b === belgi && e.name !== 'AbortError') xato(); });
    };
    function xato() { if (!o.bor) return; if (!asl) { asl = true; ulash(src); } else ber('xato'); }      /* blob ochilmasa, to'g'ridan-to'g'ri havola */
    o.qayta = ol;
    a.onplay = function () { ber('chalyapti'); };
    a.onpause = function () { ber('turibdi'); };
    a.onended = function () { ber('turibdi'); if (s.vaqt) s.vaqt(1); tamom(); };
    a.onerror = xato;
    a.ontimeupdate = function () {
      var d = a.duration; if (d && isFinite(d)) { if (s.vaqt) s.vaqt(Math.min(1, a.currentTime / d)); if (a.currentTime >= d - 0.25) tamom(); }
      else if (bosh && Date.now() - bosh > 25000) tamom();        /* uzunligini aytmaydigan eski brauzer */
    };
    return o;
  }
  return { yangi: yangi, yukla: function (s) { yukla(s).catch(function () { }); } };
})();
