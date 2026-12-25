/* Muallifning yopiq to'plami. Bu faylda hech qanday nom yoki ro'yxat yo'q: hammasi bazadan keladi, ruxsatni Firestore qoidasi tekshiradi (quti: faqat muallif).
   Bir marta ochilgani shu qurilmada (IndexedDB) turadi va internetsiz ochiladi; hisobdan chiqilganda sso.js ham, shu fayl ham uni o'chiradi. (c) Hakimov B.M. */
(function () {
  'use strict';
  var NOM = 'eduhakimov-quti', D = document, db = null, chiq = [];
  function belgi() { try { return !!localStorage.getItem('sso:hint'); } catch (e) { return false; } }   // shu qurilmada kimdir kirgan
  /* --- qurilmadagi nusxa --- */
  function baza() {
    return db || (db = new Promise(function (ok, yoq) {
      var r = indexedDB.open(NOM, 1); r.onupgradeneeded = function () { r.result.createObjectStore('q'); }; r.onerror = function () { db = null; yoq(r.error); };
      r.onsuccess = function () { var d = r.result; d.onversionchange = d.onclose = function () { d.close(); db = null; }; ok(d); };
    }));
  }
  function ish(m, f) { return baza().then(function (d) { return new Promise(function (ok, yoq) { var t = d.transaction('q', m), q = f(t.objectStore('q')); t.oncomplete = function () { ok(q.result); }; t.onerror = t.onabort = function () { yoq(t.error); }; }); }); }
  function ol(k) { return ish('readonly', function (s) { return s.get(k); }).catch(function () { return null; }); }
  function qoy(k, v) { return ish('readwrite', function (s) { return s.put(v, k); }).catch(function () { /* joy yo'q yoki maxfiy rejim: internetdan o'qiladi */ }); }
  function ochir() { var p = db; db = null; (p || Promise.resolve()).then(function (d) { if (d) d.close(); }, function () { }).then(function () { try { indexedDB.deleteDatabase(NOM); } catch (e) { /* taqiqlangan */ } }); }
  /* --- hisob --- */
  var hal, kim = new Promise(function (ok) {   // true: muallif; false: kirmagan yoki boshqa hisob; null: aniqlab bo'lmadi (internet yo'q)
    function hukm(v) { if (hal === undefined) { hal = v; ok(v); return true; } return false; }
    if (!belgi()) hukm(false);
    else if (!window.SSO) { var s = D.createElement('script'); s.src = '/sso.js'; s.async = true; D.head.appendChild(s); }
    var n = 0, t = setInterval(function () {
      if (!window.SSO) { if (++n > 80) { clearInterval(t); hukm(null); } return; }
      clearInterval(t); SSO.onAuth(qara); if (SSO.user) qara(SSO.user); else setTimeout(function () { hukm(null); }, 15000);
    }, 200);
    function qara(u) {
      if (!u && belgi()) { if (navigator.onLine === false) hukm(null); return; }   // Google hali javob bermadi, hisobdan chiqilgani emas
      (u ? SSO.rol() : Promise.resolve('')).then(function (r) {
        var m = r === 'admin'; if (hukm(m) || hal === m) return;
        hal = m; if (!m) ochir(); chiq.forEach(function (f) { f(m); });
      }, function () { hukm(null); });
    }
  });
  /* --- o'qish --- */
  function bayt(s) { var b = atob(s), a = new Uint8Array(b.length); for (var i = 0; i < b.length; i++) a[i] = b.charCodeAt(i); return a; }
  function yech(b) { return new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).json(); }
  function hujjat(i, maska) { return SSO.baza('/quti/' + i + (maska ? '?mask.fieldPaths=t' : '')).then(function (d) { return d.fields; }); }
  function saqlangan() { return belgi() ? ol('r') : Promise.resolve(null); }
  function yangi(e) {   // avval faqat vaqti so'raladi: o'zgarmagan bo'lsa ro'yxat qayta yuklanmaydi
    return hujjat('royxat', true).then(function (f) {
      var t = f.t.integerValue; if (e && e.t === t) return e;
      return hujjat('royxat').then(function (f) { return yech(bayt(f.b.bytesValue)).then(function (j) { var r = { t: f.t.integerValue, j: j }; return qoy('r', r).then(function () { return r; }); }); });
    });
  }
  /* cb(ro'yxat): qurilmadagisi darrov, yangisi kelsa yana bir marta; ruxsat bo'lmasa cb(null) */
  function royxat(cb) {
    return saqlangan().then(function (e) {
      if (e) cb(e.j);
      return kim.then(function (m) { if (m === false) { ochir(); if (e) cb(null); return; } if (m) return yangi(e).then(function (r) { if (r !== e) cb(r.j); }); }).catch(function () { /* internet yo'q yoki qoida hali yo'q: bori ko'rinadi */ });
    });
  }
  function ochil(m, t) {   // to'plamni fayllarga ajratish
    var n = new DataView(t.buffer, t.byteOffset).getUint32(0), h = JSON.parse(new TextDecoder().decode(t.subarray(4, 4 + n))), o = 4 + n, F = {}, U = {};
    h.forEach(function (x) { F[x[0]] = t.subarray(o, o += x[1]); });
    return yech(F.d).then(function (d) { return { m: m, d: d, rasm: function (k) { return U[k] || (U[k] = F[k] ? URL.createObjectURL(new Blob([F[k]], { type: 'image/jpeg' })) : ''); } }; });
  }
  /* Promise: {m: ma'lumoti, d: matni, rasm(nom)} yoki null (bunday narsa yo'q yoki ruxsat yo'q). bor(n, jami): yuklanish holati */
  function kitob(id, bor) {
    function top(r) { return r && r.j.k.filter(function (x) { return x.id === id; })[0]; }
    return saqlangan().then(function (e) {
      return Promise.resolve(top(e) && ol('k:' + id)).then(function (k) {
        if (k && k.h === top(e).h) { kim.then(function (m) { if (m) yangi(e).catch(function () { }); }); return ochil(top(e), k.t); }
        return kim.then(function (m) {
          if (m === false) { ochir(); return null; } if (m === null) throw new Error('aloqa');
          return yangi(e).then(function (r) {
            var x = top(r), n = 0; if (!x) return null; if (bor && x.q.length > 1) bor(0, x.q.length);
            return Promise.all(x.q.map(function (i) { return hujjat(i).then(function (f) { n++; if (bor && x.q.length > 1) bor(n, x.q.length); return bayt(f.b.bytesValue); }); })).then(function (B) {
              var t = new Uint8Array(x.u), o = 0; B.forEach(function (b) { t.set(b, o); o += b.length; }); if (o !== x.u) throw new Error('hajm');
              if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(function () { });
              return qoy('k:' + id, { h: x.h, t: t }).then(function () { return ochil(x, t); });
            });
          });
        });
      });
    });
  }
  window.QUTI = { royxat: royxat, kitob: kitob, ozgardi: function (f) { chiq.push(f); } };

  /* --- o'qish zalidagi javon --- */
  var oldi = D.querySelector('.kz-k'); if (!oldi) return;
  var quti = null, bori = null;
  function el(t, c, m) { var e = D.createElement(t); if (c) e.className = c; if (m != null) e.textContent = m; return e; }
  function chiz(j) {
    bori = j; if (quti) quti.remove(); quti = null; if (!j) return;
    var l = (D.documentElement.lang || 'uz').slice(0, 2), T = function (o) { return o[l] || o.uz; }, s = el('section', 'kz-k kz-q'), g = el('div', 'kz-shelf'); g.style.marginTop = '24px';
    s.appendChild(el('h2', '', T(j.s))); s.appendChild(el('p', 'kz-qi', T(j.i)));
    j.k.forEach(function (k) {
      var a = el('a', 'kz-kb'), i = el('img'); a.href = 'kitob/#' + k.id; i.alt = ''; i.width = 600; i.height = 800; i.decoding = 'async'; i.style.background = /^#[0-9a-f]{6}$/.test(k.r) ? k.r : ''; i.src = 'data:image/webp;base64,' + k.w;
      a.appendChild(i); a.appendChild(el('b', '', k.n)); a.appendChild(el('small', '', k.m)); a.appendChild(el('small', '', k.c + ' ' + T(j.l))); g.appendChild(a);
    });
    s.appendChild(g); oldi.after(s); quti = s;
  }
  royxat(chiz); QUTI.ozgardi(function (m) { if (m) yangi(null).then(function (r) { chiz(r.j); }, function () { }); else chiz(null); });
  new MutationObserver(function () { if (bori) chiz(bori); }).observe(D.documentElement, { attributes: true, attributeFilter: ['lang'] });
})();
