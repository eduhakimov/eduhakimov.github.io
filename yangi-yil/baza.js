/* Yangi yil bo'limi: jonli baza qatlami (Firebase Realtime Database).
   Google bilan kirish majburiy: dasturxon, rasmlar va maqsadlar odamning o'z hisobida qoladi, boshqa qurilmada ham ochiladi.
   Kirish saytniki bilan bitta: saytga kirgan odam bu yerda qayta kirmaydi. */
window.Bayram = (function () {
  'use strict';
  var CFG = { apiKey: 'AIzaSyBmRa4x8RlKfgkxCEF96f3ryeZOHPeInRU', authDomain: (typeof location !== 'undefined' && location.hostname === 'eduhakimov.uz' && !(window.chrome && window.chrome.webview)) ? 'eduhakimov.uz' : 'tez-yozish.firebaseapp.com', projectId: 'tez-yozish', appId: '1:561448053482:web:6c62a90c57a264aa984593',
    databaseURL: 'https://tez-yozish-default-rtdb.europe-west1.firebasedatabase.app' };
  var CDN = 'https://www.gstatic.com/firebasejs/11.0.2/', D, db, uid = null, farq = 0, va = null, uzgar = [];
  var sinov = /^(localhost|127\.0\.0\.1)$/.test(location.hostname);
  var ismi = '', surat = '';
  /* ---------- Google eshigi ---------- */
  function eshik(A, au) {
    return new Promise(function (ok) {
      var e = document.createElement('div'), ua = navigator.userAgent, ich = /Telegram|Instagram|FBAN|FBAV|; wv\)/i.test(ua) || (/iPhone|iPad/.test(ua) && !/Safari\//.test(ua)) || !!window.TelegramWebviewProxy, and = /Android/.test(ua), url = location.href; e.id = 'eshik'; e.setAttribute('role', 'dialog'); e.setAttribute('aria-label', 'Google bilan kirish');
      e.innerHTML = '<div><h1>Google bilan kiring</h1><p>Shunda dasturxoningiz, suratlaringiz va maqsadlaringiz o\'z hisobingizda qoladi: ertaga yoki boshqa telefonda ham ochasiz. Davradagilar pochtangizni ko\'rmaydi, faqat o\'zingiz yozgan ismni ko\'radi.</p>' + (ich ? '<p class="og">Bu oyna Telegram yoki boshqa ilova ichida ochilgan, Google bu yerda kiritmaydi. Havolani Chrome yoki Safari\'da oching.</p>' + (and ? '<a class="tg a" href="intent://' + url.replace(/^https?:\/\//, '').replace(/"/g, '%22') + '#Intent;scheme=https;package=com.android.chrome;end">Chrome\'da ochish</a>' : '') + '<button type="button" class="tg ' + (and ? 'k' : 'a') + '" data-nx>Havolani nusxalash</button>' : '<button type="button" class="tg gg" data-g><svg viewBox="0 0 48 48" width="22" height="22" aria-hidden="true"><path fill="#4285F4" d="M46 24.500c0-1.600-.1-3.100-.4-4.500H24v8.500h12.400a10.600 10.600 0 0 1-4.600 7v5.800h7.400C43.500 37.300 46 31.400 46 24.500z"/><path fill="#34A853" d="M24 47c6.200 0 11.400-2.100 15.200-5.600l-7.400-5.800a13.800 13.800 0 0 1-20.600-7.300H3.500v6A23 23 0 0 0 24 47z"/><path fill="#FBBC05" d="M11.200 28.300a13.900 13.900 0 0 1 0-8.700v-6H3.500a23 23 0 0 0 0 20.700z"/><path fill="#EA4335" d="M24 10.100c3.400 0 6.400 1.200 8.800 3.400l6.500-6.500A22.900 22.900 0 0 0 3.500 13.600l7.700 6A13.700 13.700 0 0 1 24 10.100z"/></svg>Google bilan kirish</button>') + '<small>Kirish bepul. <a href="/maxfiylik/">Qanday ma\'lumot saqlanadi?</a></small></div>';
      document.body.appendChild(e); if (window.Til) e.appendChild(Til.tugma()); var b = e.querySelector('[data-g]'), nx = e.querySelector('[data-nx]'), x = e.querySelector('small');
      if (nx) nx.onclick = function () { navigator.clipboard.writeText(url).then(function () { nx.textContent = 'Nusxalandi, endi brauzerda oching'; }, function () { prompt('Havolani nusxalang:', url); }); };
      if (b) { b.focus(); b.onclick = function () { b.disabled = true; var P = new A.GoogleAuthProvider(); P.setCustomParameters({ prompt: 'select_account' });
        (sinov ? A.signInWithCredential(au, A.GoogleAuthProvider.credential('{"sub":"s' + (window.__sub || Math.random().toString(36).slice(2)) + '","email":"' + Math.random().toString(36).slice(2) + '@example.com","email_verified":true}')) : A.signInWithPopup(au, P)).then(function () { e.remove(); ok(); }, function (q) { b.disabled = false; console.warn(q); x.className = 'xt'; x.textContent = /popup-blocked/.test(q.code) ? 'Brauzer Google oynasini to\'sib qo\'ydi. Manzil satri yonidagi belgidan ruxsat berib, qayta bosing.' : /closed-by-user|cancelled/.test(q.code) ? 'Kirish oynasi yopildi. Davom etish uchun qayta bosing.' : /network/.test(q.code) ? 'Internet uzildi. Qayta urinib ko\'ring.' : 'Kirib bo\'lmadi. Birozdan keyin qayta urinib ko\'ring.'; }); }; }
    });
  }
  /* avval ismsiz yozilgan dasturxonlar yangi hisobga o'tadi */
  async function kochir(m, yangi) {
    var L = []; try { L = JSON.parse(localStorage.getItem('bayram.xonalar') || '[]').filter(function (z) { return /^[a-z0-9]{10,16}$/.test(z.x); }); } catch (e) { } if (!L.length || localStorage.getItem('bayram.kochdi')) return;
    var A = m[1], ap = m[0].initializeApp(CFG, 'bayram'), au = A.initializeAuth(ap, { persistence: [A.indexedDBLocalPersistence, A.browserLocalPersistence] }); if (sinov) A.connectAuthEmulator(au, 'http://127.0.0.1:9099', { disableWarnings: true }); await au.authStateReady(); var es = au.currentUser && au.currentUser.isAnonymous ? au.currentUser.uid : null;
    if (es) { var b2 = D.getDatabase(ap, sinov ? 'http://127.0.0.1:9000/?ns=tez-yozish-default-rtdb' : CFG.databaseURL); if (sinov) D.connectDatabaseEmulator(b2, '127.0.0.1', 9000);
      for (var i = 0; i < L.length; i++) try {
        var P = 'xona/' + L[i].x, z = (await D.get(D.ref(db, P))).val(); if (!z || !z.info) continue; if (z.info.egasi === es) await D.set(D.ref(b2, P + '/info/egasi'), yangi);
        var y = {}, o = {}; ['mehmon', 'foto', 'narsa', 'tilak'].forEach(function (n) { var v = (z[n] || {})[es]; if (!v) return; if (!(z[n] || {})[yangi]) y[n] = v; o[P + '/' + n + '/' + es] = null; });
        if (y.mehmon) await D.set(D.ref(db, P + '/mehmon/' + yangi), y.mehmon); for (var n of ['foto', 'narsa', 'tilak']) if (y[n]) for (var k of Object.keys(y[n])) await D.set(D.ref(db, P + '/' + n + '/' + yangi + '/' + k), y[n][k]).catch(function (e) { console.warn(n, k, e.code); delete o[P + '/' + n + '/' + es]; }); for (var q of Object.keys(o)) await D.remove(D.ref(db, q)).catch(function () { return D.remove(D.ref(b2, q)).catch(function () { }); });
      } catch (e) { console.warn(L[i].x, e.code || e.message); } D.goOffline(b2); }
    localStorage.setItem('bayram.kochdi', '1'); await m[0].deleteApp(ap).catch(function () { });
  }
  function ulan() {
    return va || (va = (async function () {
      var m = await Promise.all(['app', 'auth', 'database'].map(function (n) { return import(CDN + 'firebase-' + n + '.js'); }));
      var A = m[1], ap = m[0].initializeApp(sinov ? Object.assign({}, CFG, { databaseURL: 'http://127.0.0.1:9000/?ns=tez-yozish-default-rtdb' }) : CFG);
      D = m[2]; db = D.getDatabase(ap);
      var au = A.initializeAuth(ap, { persistence: [A.indexedDBLocalPersistence, A.browserLocalPersistence, A.inMemoryPersistence], popupRedirectResolver: A.browserPopupRedirectResolver });
      if (sinov) { A.connectAuthEmulator(au, 'http://127.0.0.1:9099', { disableWarnings: true }); D.connectDatabaseEmulator(db, '127.0.0.1', 9000); }
      await au.authStateReady();
      if (!au.currentUser || au.currentUser.isAnonymous) await eshik(A, au);
      uid = au.currentUser.uid; ismi = au.currentUser.displayName || ''; surat = au.currentUser.photoURL || '';
      await kochir(m, uid).catch(function (e) { console.warn(e); });
      D.onValue(D.ref(db, '.info/serverTimeOffset'), function (s) { farq = s.val() || 0; });
      var birinchi = true;
      D.onValue(D.ref(db, '.info/connected'), function (s) { var b = !!s.val(); if (birinchi && !b) { birinchi = false; return; } birinchi = false; uzgar.forEach(function (f) { f(b); }); });
      /* ulanishlar soni cheklangan: orqa fonda qolib ketgan sahifa joy band qilib turmaydi */
      var dt; document.addEventListener('visibilitychange', function () { clearTimeout(dt); if (document.hidden) dt = setTimeout(function () { if (!window.Bayram.band || !window.Bayram.band()) D.goOffline(db); }, 90000); else D.goOnline(db); });
      return uid;
    })().catch(function (e) { va = null; throw e; }));
  }
  var r = function (p) { return D.ref(db, p); };
  return {
    ulan: ulan, sinov: sinov, ismi: function () { return ismi; },
    /* Google hisobidagi surat: faqat odam o'zi bosganda olinadi */
    surat: function () { return /^https:\/\/[a-z0-9]+\.googleusercontent\.com\//.test(surat) ? surat.replace(/=s\d+(-c)?$/, '=s320-c') : ''; }, uid: function () { return uid; }, vaqt: function () { return Date.now() + farq; }, get ST() { return D.serverTimestamp(); },
    qoy: function (p, v) { return D.set(r(p), v); },
    /* bir vaqtda bir necha kishi o'zgartirsa ham hech kimniki yo'qolmaydi */
    almash: function (p, f) { return D.runTransaction(r(p), f, { applyLocally: false }).then(function (z) { return z.committed; }); },
    yangila: function (o) { return D.update(D.ref(db), o); },
    ol: function (p) { return D.get(r(p)).then(function (s) { return s.val(); }); },
    och: function (p, f, x) { return D.onValue(r(p), function (s) { f(s.val()); }, x || function (e) { console.warn(p, e.code || e.message); }); },
    oxirgi: function (p, n, f) { return D.onValue(D.query(r(p), D.limitToLast(n)), function (s) { f(s.val()); }, function (e) { console.warn(p, e.code); }); },
    navbatKalit: function () { return D.push(r('x')).key; },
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
        URL.revokeObjectURL(u); var q = .86, d; do { d = c.toDataURL('image/webp', q); if (d.indexOf('data:image/webp') && !kvadrat) { d = c.toDataURL('image/png'); if (d.length > chek) d = c.toDataURL('image/jpeg', q); } q -= .14; if (d.length > chek && q <= .3 && c.width > 160) { /* mayda detalli surat (qor, o't) sig'masa, o'lchami ham kichrayadi */ var c2 = document.createElement('canvas'); c2.width = Math.round(c.width * .8); c2.height = Math.round(c.height * .8); c2.getContext('2d').drawImage(c, 0, 0, c2.width, c2.height); c = c2; q = .72; } } while (d.length > chek && q > .2);
        d.length > chek ? yoq(new Error('Rasm juda katta, kichikrog\'ini tanlang.')) : ok({ d: d, w: c.width, h: c.height }); };
      i.src = u; }); }
  };
})();
