/* Yangi yil bo'limi: jonli baza qatlami (Firebase Realtime Database).
   Saytning asosiy kirishiga tegmaslik uchun alohida nomli ilova ishlatiladi: mehmon ismi bilan kiradi, hisob ochmaydi. */
window.Bayram = (function () {
  'use strict';
  var CFG = { apiKey: 'AIzaSyBmRa4x8RlKfgkxCEF96f3ryeZOHPeInRU', authDomain: 'tez-yozish.firebaseapp.com', projectId: 'tez-yozish', appId: '1:561448053482:web:6c62a90c57a264aa984593',
    databaseURL: 'https://tez-yozish-default-rtdb.europe-west1.firebasedatabase.app' };
  var CDN = 'https://www.gstatic.com/firebasejs/11.0.2/', D, db, uid = null, farq = 0, va = null, uzgar = [];
  var sinov = /^(localhost|127\.0\.0\.1)$/.test(location.hostname);
  function ulan() {
    return va || (va = (async function () {
      var m = await Promise.all(['app', 'auth', 'database'].map(function (n) { return import(CDN + 'firebase-' + n + '.js'); }));
      var A = m[1], ap = m[0].initializeApp(sinov ? Object.assign({}, CFG, { databaseURL: 'http://127.0.0.1:9000/?ns=tez-yozish-default-rtdb' }) : CFG, 'bayram');
      D = m[2]; db = D.getDatabase(ap);
      var au = A.initializeAuth(ap, { persistence: [A.indexedDBLocalPersistence, A.browserLocalPersistence, A.inMemoryPersistence] });
      if (sinov) { A.connectAuthEmulator(au, 'http://127.0.0.1:9099', { disableWarnings: true }); D.connectDatabaseEmulator(db, '127.0.0.1', 9000); }
      await au.authStateReady();
      if (!au.currentUser) await A.signInAnonymously(au);
      uid = au.currentUser.uid;
      D.onValue(D.ref(db, '.info/serverTimeOffset'), function (s) { farq = s.val() || 0; });
      var birinchi = true;
      D.onValue(D.ref(db, '.info/connected'), function (s) { var b = !!s.val(); if (birinchi && !b) { birinchi = false; return; } birinchi = false; uzgar.forEach(function (f) { f(b); }); });
      return uid;
    })().catch(function (e) { va = null; throw e; }));
  }
  var r = function (p) { return D.ref(db, p); };
  return {
    ulan: ulan, sinov: sinov, uid: function () { return uid; }, vaqt: function () { return Date.now() + farq; }, get ST() { return D.serverTimestamp(); },
    qoy: function (p, v) { return D.set(r(p), v); },
    yangila: function (o) { return D.update(D.ref(db), o); },
    ol: function (p) { return D.get(r(p)).then(function (s) { return s.val(); }); },
    och: function (p, f, x) { return D.onValue(r(p), function (s) { f(s.val()); }, x || function (e) { console.warn(p, e.code || e.message); }); },
    /* bola: har bola tugun bo'yicha: f(tur, kalit, qiymat), tur: 'q' qo'shildi, 'u' yangilandi, 'o' o'chdi */
    bola: function (p, f) { var q = r(p), e = function (x) { console.warn(p, x.code); };
      var a = [D.onChildAdded(q, function (s) { f('q', s.key, s.val()); }, e), D.onChildChanged(q, function (s) { f('u', s.key, s.val()); }, e), D.onChildRemoved(q, function (s) { f('o', s.key, s.val()); }, e)];
      return function () { a.forEach(function (x) { x(); }); }; },
    uzilsa: function (p, v) { return v === null ? D.onDisconnect(r(p)).remove() : D.onDisconnect(r(p)).set(v); },
    aloqa: function (f) { uzgar.push(f); },
    kalit: function (n, harf) { var A = harf || 'abcdefghjkmnpqrstuvwxyz23456789', b = crypto.getRandomValues(new Uint32Array(n)), s = ''; for (var i = 0; i < n; i++) s += A[b[i] % A.length]; return s; },
    toza: function (s, n) { return String(s == null ? '' : s).replace(/[\u0000-\u001f\u200b-\u200f\u202a-\u202e]+/g, ' ').trim().slice(0, n || 60); },
    esc: function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return '&#' + c.charCodeAt(0) + ';'; }); },
    /* Rasmni qurilmaning o'zida kichraytiradi: bazaga faqat kichik nusxa tushadi */
    rasm: function (fayl, tomon, chek, kvadrat) { return new Promise(function (ok, yoq) {
      var u = URL.createObjectURL(fayl), i = new Image();
      i.onerror = function () { URL.revokeObjectURL(u); yoq(new Error('Bu faylni rasm sifatida ochib bo\'lmadi.')); };
      i.onload = function () { var w = i.naturalWidth, h = i.naturalHeight, m = Math.min(w, h), k = Math.min(1, tomon / (kvadrat ? m : Math.max(w, h))), c = document.createElement('canvas');
        c.width = Math.round((kvadrat ? m : w) * k); c.height = Math.round((kvadrat ? m : h) * k);
        var x = c.getContext('2d'); if (kvadrat) x.drawImage(i, (w - m) / 2, (h - m) / 2, m, m, 0, 0, c.width, c.height); else x.drawImage(i, 0, 0, c.width, c.height);
        URL.revokeObjectURL(u); var q = .86, d; do { d = c.toDataURL('image/webp', q); if (d.indexOf('data:image/webp') && !kvadrat) { d = c.toDataURL('image/png'); if (d.length > chek) d = c.toDataURL('image/jpeg', q); } q -= .14; } while (d.length > chek && q > .2);
        d.length > chek ? yoq(new Error('Rasm juda katta, kichikrog\'ini tanlang.')) : ok({ d: d, w: c.width, h: c.height }); };
      i.src = u; }); }
  };
})();
