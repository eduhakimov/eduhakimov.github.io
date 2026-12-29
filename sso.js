/* eduhakimov.uz — YAGONA KIRISH (SSO) va progress sinxronizatsiyasi.
   Barcha saytlar bitta origin (https://eduhakimov.uz) da, shuning uchun Firebase Auth sessiyasi hammasida umumiy:
   bir marta Google bilan kirsangiz, har bir saytda tanilasiz.

   Ulash (har bir sayt):  <script src="https://eduhakimov.uz/sso.js" async></script>

   API:
     SSO.user                     joriy foydalanuvchi ({uid,name,email,photo}) yoki null
     SSO.siteId                   shu sahifaning sayt identifikatori (masalan 'indesign')
     SSO.onAuth(fn)               fn(user) kirish/chiqishda chaqiriladi; qaytaradi: obuna bekor qilish funksiyasi
     SSO.signIn() / SSO.signOut() Google bilan kirish / chiqish
     SSO.save(siteId, data)       ixtiyoriy JSON ma'lumotni users/{uid}/sites/{siteId}.data ga saqlaydi (kirmagan bo'lsa — qurilmada)
     SSO.load(siteId)             Promise: shu ma'lumot (bulutdan, bo'lmasa qurilmadan)
     SSO.sync()                   hozir sinxronlash
     SSO.token()                  Promise: Firebase ID token yoki null (kuzatuv.js va /statistika/ uchun)
     SSO.rol(yangi)               Promise: 'admin' (muallif), 'ustoz' (o'qituvchi) yoki '' (menyu uchun; haqiqiy ruxsat Firestore qoidasida)
     SSO.baza(yol, govda, usul)   Promise: Firestore REST so'rovi shu foydalanuvchi nomidan (xatoda e.kod = HTTP holati)

   Ma'lumot saqlash: Firestore users/{uid}/sites/{siteId} = { ls:{kalit:{v,t}}, data, last:{u,n,t}, updated }.
   localStorage doim asosiy manba: kirmagan foydalanuvchi ham to'liq ishlaydi; kirgach bulut bilan BIRLASHTIRILADI
   (hech narsa o'chirilmaydi: sonlar — kattasi, ro'yxatlar — birlashma, boshqasi — yangisi; yutqazgan qiymat sso:bak da saqlanadi). */
(function () {
  'use strict';
  if (window.SSO) return;

  var CFG = { apiKey: 'AIzaSyBmRa4x8RlKfgkxCEF96f3ryeZOHPeInRU', authDomain: (typeof location !== 'undefined' && location.hostname === 'eduhakimov.uz' && !(window.chrome && window.chrome.webview)) ? 'eduhakimov.uz' : 'tez-yozish.firebaseapp.com', projectId: 'tez-yozish', appId: '1:561448053482:web:6c62a90c57a264aa984593' };
  var V = '11.0.2', CDN = 'https://www.gstatic.com/firebasejs/' + V + '/';
  var LS = window.localStorage;
  var rawSet = Storage.prototype.setItem, rawGet = Storage.prototype.getItem;
  var DEBOUNCE = 2500, MAX_VAL = 20000, MAX_DOC = 850000;

  /* ---------- sayt identifikatori ---------- */
  var ALIAS = { 'lingvix-vocabulary': 'lingvix', 'lingvix-listening': 'lingvix', 'lingvix-reading': 'lingvix', 'test-master': 'lingvix' };
  function siteOf(path) {
    var seg = (path.split('/')[1] || '');
    if (!seg || /\.[a-z0-9]+$/i.test(seg)) return 'bosh';
    return ALIAS[seg] || seg;
  }
  var SITE = siteOf(location.pathname);

  /* ---------- kalit -> sayt (prefiks jadvali) ---------- */
  var NS = {
    idn26: 'indesign', al26: 'algoritmlar', mx326: '3ds-max', mx3: '3ds-max', ka26: 'animatsiya', atl26: 'at-loyihalash',
    bj26: 'biznes-jarayonlari', bt26: 'bulutli-texnologiyalar', cm26: 'cms-tizimlari', da26: 'dasturlash', dm26: 'data-mining',
    fgm26: 'figma', fg: 'figma', kg26: 'grafika', il26: 'innovatsiya-loyiha', ia26: 'iqtisodiyotda-akt', ke26: 'kompyuter-tashkil-etish',
    mb26: 'malumotlar-bazasi', ml26: 'mashinali-oqitish', mk26: 'mikrokontroller', ot26: 'operatsion-tizimlar', oy26: 'oyd',
    ph26: 'parallel-hisoblash', rt26: 'raqamli-texnologiyalar', si26: 'sunniy-intellekt', tb26: 'tarmoq-boshqaruvi', kt26: 'tarmoqlar',
    tt26: 'texnik-tizimlarda-at', ttat26: 'texnik-tizimlarda-at', tv26: 'texnik-vositalar', tx26: 'texnik-xizmat', ktx26: 'texnik-xizmat',
    ue26: 'unreal-engine', vb26: 'veb-dasturlash', vi26: 'veb-ilovalar', testmaster: 'lingvix'
  };
  var EXACT = {
    'testlar.best.v1': 'testlar', 'lvxr-1': 'lingvix', 'reading-arxiv-v2': 'lingvix', 'eduhakimov.ekitob': 'bosh',
    'kompyuter-ustasi-v1': 'kompyuter-ustasi-3d', 'ss-best': 'savodxonlik', 'ss-conv': 'savodxonlik'
  };
  /* sinxronlanmaydigan kalitlar: ko'rinish sozlamalari, til, mavzu, ichki va uchinchi tomon kalitlari */
  var EXCL = /(^|[:.])(theme|tema|mavzu|lang|til|fasl|rang|korinish|oz)$|^(ks-|sso:|firebase|goatcounter|tezyozish|tez\.|lxT$|lx:gfs$|__|debug)/i;

  var learned = {};
  try { learned = JSON.parse(rawGet.call(LS, 'sso:own') || '{}') || {}; } catch (e) { }
  function ownerOf(k) {
    if (EXCL.test(k)) return null;
    if (k.indexOf('da26:veb:') === 0) return 'veb-dasturlash';
    if (EXACT[k]) return EXACT[k];
    var ns = k.split(':')[0];
    if (NS[ns]) return NS[ns];
    return learned[k] || null;
  }
  function learn(k) { /* noma'lum kalit: shu sahifada yozilgan bo'lsa — shu saytniki */
    if (EXCL.test(k) || ownerOf(k) || SITE === 'bosh') return;
    learned[k] = SITE;
    try { rawSet.call(LS, 'sso:own', JSON.stringify(learned)); } catch (e) { }
  }

  /* ---------- vaqt belgilari va zaxira ---------- */
  var tmap = {};
  try { tmap = JSON.parse(rawGet.call(LS, 'sso:t') || '{}') || {}; } catch (e) { }
  var tdirty = false;
  function saveT() { if (!tdirty) return; tdirty = false; try { rawSet.call(LS, 'sso:t', JSON.stringify(tmap)); } catch (e) { } }
  function backup(k, v) {
    try {
      var b = JSON.parse(rawGet.call(LS, 'sso:bak') || '{}') || {}; b[k] = { v: v, t: Date.now() };
      var ks = Object.keys(b); if (ks.length > 40) { ks.sort(function (x, y) { return b[x].t - b[y].t; }); for (var i = 0; i < ks.length - 40; i++) delete b[ks[i]]; }
      rawSet.call(LS, 'sso:bak', JSON.stringify(b));
    } catch (e) { }
  }

  /* ---------- localStorage kuzatuvchi ---------- */
  var dirty = {}, pushT = 0, active = false;
  Storage.prototype.setItem = function (k, v) {
    rawSet.call(this, k, v);
    if (this === LS && typeof k === 'string' && k.indexOf('sso:') !== 0) {
      learn(k);
      if (ownerOf(k) === SITE) { tmap[k] = Date.now(); tdirty = true; dirty[k] = 1; schedule(); }
    }
  };

  /* ---------- birlashtirish ---------- */
  function parse(s) { try { return JSON.parse(s); } catch (e) { return undefined; } }
  function prim(x) { return x === null || typeof x !== 'object'; }
  /* progressni kamaytirmaydigan birlashtirish; null — vaqt bo'yicha hal qilinadi */
  function smart(a, b, localNewer) {
    var x = parse(a), y = parse(b);
    if (x === undefined || y === undefined) return null;
    if (typeof x === 'number' && typeof y === 'number') return String(Math.max(x, y));
    if (typeof x === 'boolean' && typeof y === 'boolean') return String(x || y);
    if (Array.isArray(x) && Array.isArray(y) && x.every(prim) && y.every(prim)) {
      var out = x.slice(); y.forEach(function (e) { if (out.indexOf(e) < 0) out.push(e); }); return JSON.stringify(out);
    }
    if (x && y && typeof x === 'object' && typeof y === 'object' && !Array.isArray(x) && !Array.isArray(y)) {
      var r = {}, ks = Object.keys(x).concat(Object.keys(y).filter(function (q) { return !(q in x); }));
      ks.forEach(function (q) {
        if (!(q in y)) r[q] = x[q]; else if (!(q in x)) r[q] = y[q];
        else {
          var p = x[q], o = y[q];
          if (typeof p === 'number' && typeof o === 'number') r[q] = Math.max(p, o);
          else if (typeof p === 'boolean' && typeof o === 'boolean') r[q] = p || o;
          else if (JSON.stringify(p) === JSON.stringify(o)) r[q] = p;
          else { var m = smart(JSON.stringify(p), JSON.stringify(o), localNewer); r[q] = m !== null ? JSON.parse(m) : (localNewer ? p : o); }
        }
      });
      return JSON.stringify(r);
    }
    return null;
  }

  function localKeys() {
    var out = {};
    for (var i = 0; i < LS.length; i++) {
      var k = LS.key(i);
      if (k && ownerOf(k) === SITE) { var v = rawGet.call(LS, k); if (v !== null && v.length <= MAX_VAL) out[k] = v; }
    }
    return out;
  }

  /* ---------- Firebase ---------- */
  var fbP = null, user = null, status = 'off', subs = [], lastSync = 0, lastErr = '';
  function loadFb() {
    if (fbP) return fbP;
    fbP = Promise.all([import(CDN + 'firebase-app.js'), import(CDN + 'firebase-auth.js'), import(CDN + 'firebase-firestore.js')]).then(function (a) {
      var app = a[0], auth = a[1], fs = a[2];
      var ap = app.getApps().length ? app.getApp() : app.initializeApp(CFG);
      return { app: app, auth: auth, fs: fs, au: auth.getAuth(ap), db: fs.getFirestore(ap) };
    });
    fbP.catch(function () { fbP = null; });
    return fbP;
  }
  function mkUser(u) { return u ? { uid: u.uid, name: u.displayName || (u.email || '').split('@')[0], email: u.email || '', photo: u.photoURL || '' } : null; }
  function emit() { subs.forEach(function (f) { try { f(user); } catch (e) { } }); ui.render(); }
  function siteDoc(f, id) { return f.fs.doc(f.db, 'users', user.uid, 'sites', id || SITE); }

  var started = false, readyRes, ready = new Promise(function (r) { readyRes = r; });
  function start() {
    if (started) return ready; started = true;
    loadFb().then(function (f) {
      f.auth.onAuthStateChanged(f.au, function (u) {
        user = mkUser(u); active = !!u; if (!u || rolUid !== u.uid) { rol = ''; rolP = null; }
        try { if (u) rawSet.call(LS, 'sso:hint', '1'); else { LS.removeItem('sso:hint'); LS.removeItem('sso:rol'); } } catch (e) { }
        try { if (u && (u.email || '').toLowerCase() !== MUALLIF) rawSet.call(LS, 'sso:quti-y', '1'); else LS.removeItem('sso:quti-y'); } catch (e) { }   // qurilmadagi yopiq to'plam boshqa hisobga ko'rinmaydi (kutubxona/quti.js)
        status = u ? 'sync' : 'off'; emit(); readyRes(user);
        if (u) rolOl().then(function (r) { if (r) ui.render(); }, function () { });
        if (u) sync().catch(function (e) { status = 'err'; lastErr = String(e && e.code || e); emit(); });
      });
    }).catch(function (e) { status = 'err'; lastErr = String(e); emit(); readyRes(null); });
    return ready;
  }

  /* ---------- sinxronlash ---------- */
  var applied = 0, syncing = null;
  function sync() {
    if (!user) return Promise.resolve();
    if (syncing) return syncing;
    syncing = (function () {
      return loadFb().then(function (f) {
        status = 'sync'; ui.render();
        return f.fs.getDoc(siteDoc(f)).then(function (snap) {
          var d = snap.exists() ? snap.data() : {}, remote = d.ls || {}, loc = localKeys(), up = {}, nApplied = 0, chg = [], k;
          for (k in remote) {
            var rv = remote[k] && remote[k].v, rt = (remote[k] && remote[k].t) || 0;
            if (typeof rv !== 'string' || EXCL.test(k)) continue;
            if (!(k in loc)) { rawSet.call(LS, k, rv); chg.push([k, null, rv]); tmap[k] = rt; tdirty = true; nApplied++; if (!ownerOf(k)) learned[k] = SITE; continue; }
            if (loc[k] === rv) { if (!tmap[k]) { tmap[k] = rt; tdirty = true; } continue; }
            var lt = tmap[k] || 0, localNewer = lt > rt, m = smart(loc[k], rv, localNewer), win;
            if (m !== null) win = m; else win = localNewer ? loc[k] : (lt === rt ? loc[k] : rv);
            if (win !== loc[k]) { backup(k, loc[k]); rawSet.call(LS, k, win); chg.push([k, loc[k], win]); nApplied++; }
            tmap[k] = Math.max(lt, rt, Date.now()); tdirty = true;
            if (win !== rv) up[k] = { v: win, t: tmap[k] };
          }
          for (k in loc) { if (!(k in remote)) { if (!tmap[k]) { tmap[k] = Date.now(); tdirty = true; } up[k] = { v: loc[k], t: tmap[k] }; } }
          for (k in dirty) { if (loc[k] !== undefined && !up[k] && (!remote[k] || remote[k].v !== loc[k])) up[k] = { v: loc[k], t: tmap[k] || Date.now() }; }
          dirty = {};
          try { rawSet.call(LS, 'sso:own', JSON.stringify(learned)); } catch (e) { }
          saveT();
          applied += nApplied;
          return writeSite(f, up, d).then(function () { afterSync(nApplied, d, chg); });
        });
      });
    })();
    syncing.then(function () { syncing = null; }, function () { syncing = null; });
    return syncing;
  }

  function writeSite(f, up, d) {
    var n = Object.keys(up).length, now = Date.now(), body = { updated: now, name: siteName(SITE) };
    var size = 0, k;
    for (k in up) { size += k.length + up[k].v.length; }
    if (size > MAX_DOC) { for (k in up) { if (size < MAX_DOC) break; size -= k.length + up[k].v.length; delete up[k]; } }
    if (n) body.ls = up;
    if (!isRootPage()) {
      var keep = d && d.last && d.last.u === location.pathname + location.search && !interacted && (window.scrollY || 0) < 50;
      body.last = { u: location.pathname + location.search, n: (document.title || '').slice(0, 90), t: now, p: keep ? (d.last.p || 0) : scrollFrac() };
    }
    return f.fs.setDoc(siteDoc(f), body, { merge: true });
  }
  function scrollFrac() { var h = document.documentElement.scrollHeight - innerHeight; return h > 200 ? Math.round((window.scrollY || 0) / h * 1000) / 1000 : 0; }
  /* sayt bosh sahifasi: "oxirgi joy" ustiga yozilmaydi (aks holda davom ettirish yo'qoladi) */
  function isRootPage() { var p = location.pathname; return /^\/[^/]*\/?(index\.html)?$/.test(p) && siteOf(p) === SITE; }

  /* Bulutdan kelgan o'zgarish FONDA, bilintirmasdan qo'llanadi: sahifa qayta yuklanmaydi, hech qayerga o'tkazilmaydi.
     Sahifa (agar eshitsa) 'storage' hodisasi orqali yangilanadi; eshitmasa, keyingi ochilishda yangi ma'lumotni o'qiydi. */
  function afterSync(nApplied, d, chg) {
    status = 'ok'; lastSync = Date.now(); lastErr = ''; ui.render();
    if (chg && chg.length) {
      chg.forEach(function (c) {
        try { window.dispatchEvent(new StorageEvent('storage', { key: c[0], oldValue: c[1], newValue: c[2], storageArea: LS, url: location.href })); } catch (e) { }
      });
      try { window.dispatchEvent(new CustomEvent('sso:applied', { detail: { keys: chg.map(function (c) { return c[0]; }) } })); } catch (e) { }
    }
    maybeResume(d); restoreScroll(d);
  }
  /* boshqa qurilmada shu sahifaga kelganda to'xtagan joyiga (scroll) qaytarish */
  function restoreScroll(d) {
    var l = d && d.last; if (!l || !l.p || l.p < 0.02 || interacted || (window.scrollY || 0) > 50) return;
    if (l.u !== location.pathname + location.search) return;
    var h = document.documentElement.scrollHeight - innerHeight; if (h > 200) window.scrollTo({ top: Math.round(l.p * h), behavior: 'smooth' });
  }
  /* sayt bosh sahifasida: oxirgi to'xtagan joydan davom ettirish */
  function maybeResume(d) {
    var l = d && d.last; if (!l || !l.u) return;
    var p = location.pathname;
    if (!isRootPage() || l.u === p || l.u.split('?')[0] === p || l.u.charAt(0) !== '/') return;
    try { if (sessionStorage.getItem('sso:res:' + SITE)) return; sessionStorage.setItem('sso:res:' + SITE, '1'); } catch (e) { }
    /* "Davom ettiring" xabari o'chirilgan (hech narsa bilintirmasin): oxirgi joy faqat saqlanadi, ko'rsatilmaydi */
  }

  function schedule() { if (!active) return; clearTimeout(pushT); pushT = setTimeout(function () { saveT(); sync().catch(function (e) { status = 'err'; lastErr = String(e && e.code || e); ui.render(); }); }, DEBOUNCE); }
  var interacted = false;
  ['pointerdown', 'keydown', 'touchstart'].forEach(function (ev) { addEventListener(ev, function () { interacted = true; }, { passive: true, capture: true, once: true }); });
  /* Oxirgi ochilgan dars shu qurilmada ham eslab qolinadi (bosh sahifadagi "Davom eting" uchun). '__' bilan boshlangan kalit bulutga yuborilmaydi */
  function saveLocalLast() {
    try {
      if (isRootPage() || SITE === 'bosh') return;
      var m = JSON.parse(rawGet.call(LS, '__ehlast') || '{}') || {};
      m[SITE] = { u: location.pathname + location.search, n: (document.title || '').slice(0, 90), t: Date.now() };
      var ks = Object.keys(m).sort(function (x, y) { return m[y].t - m[x].t; });
      for (var i = 8; i < ks.length; i++) delete m[ks[i]];
      rawSet.call(LS, '__ehlast', JSON.stringify(m));
    } catch (e) { }
  }
  function saveLast() {
    saveLocalLast();
    if (!active || isRootPage() || !user) return;
    loadFb().then(function (f) { return f.fs.setDoc(siteDoc(f), { last: { u: location.pathname + location.search, n: (document.title || '').slice(0, 90), t: Date.now(), p: scrollFrac() }, updated: Date.now() }, { merge: true }); }).catch(function () { });
  }
  addEventListener('pagehide', function () { saveT(); saveLast(); if (active && Object.keys(dirty).length) sync(); });
  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'hidden') { saveT(); saveLast(); if (active && Object.keys(dirty).length) sync(); }
    else if (active && Date.now() - lastSync > 45000) sync().catch(function () { }); /* boshqa qurilmadagi o'zgarishni olish */
  });
  setInterval(function () { /* zaxira: wrapper'dan o'tmagan yozuvlar (boshqa tab) */
    if (!active || document.hidden) return;
    var loc = localKeys(), k, ch = false;
    for (k in loc) { if (tmap[k] === undefined) { tmap[k] = Date.now(); tdirty = true; dirty[k] = 1; ch = true; } }
    if (ch) schedule();
  }, 20000);

  /* ---------- aniq ma'lumot API: save / load ---------- */
  function dkey(id) { return 'sso:data:' + id; }
  function readLocalData(id) { var o = parse(rawGet.call(LS, dkey(id)) || ''); return o && typeof o === 'object' ? o : null; }
  function save(id, data) {
    id = id || SITE; var rec = { d: data, t: Date.now() };
    try { rawSet.call(LS, dkey(id), JSON.stringify(rec)); } catch (e) { }
    if (!user) return Promise.resolve(false);
    return loadFb().then(function (f) { return f.fs.setDoc(siteDoc(f, id), { data: data, dataT: rec.t, updated: rec.t }, { merge: true }); }).then(function () { return true; });
  }
  function load(id) {
    id = id || SITE; var loc = readLocalData(id);
    return ready.then(function () {
      if (!user) return loc ? loc.d : null;
      return loadFb().then(function (f) { return f.fs.getDoc(siteDoc(f, id)); }).then(function (snap) {
        var d = snap.exists() ? snap.data() : {};
        if (d.data !== undefined && (!loc || (d.dataT || 0) >= loc.t)) { try { rawSet.call(LS, dkey(id), JSON.stringify({ d: d.data, t: d.dataT || 0 })); } catch (e) { } return d.data; }
        if (loc) { save(id, loc.d); return loc.d; }
        return null;
      });
    });
  }

  function signIn() {
    return start().then(loadFb).then(function (f) {
      return f.auth.signInWithPopup(f.au, new f.auth.GoogleAuthProvider()).catch(function (e) {
        if (e && (e.code === 'auth/popup-blocked' || e.code === 'auth/operation-not-supported-in-this-environment')) return f.auth.signInWithRedirect(f.au, new f.auth.GoogleAuthProvider());
        if (e && (e.code === 'auth/popup-closed-by-user' || e.code === 'auth/cancelled-popup-request')) return;
        throw e;
      });
    });
  }
  function signOut() { return loadFb().then(function (f) { return f.auth.signOut(f.au); }); }

  /* ---------- rol: muallif va o'qituvchi ----------
     Bu faqat menyuda nima ko'rinishini hal qiladi. Ruxsatni Firestore qoidasi tekshiradi: bu yerni aldagan odam ham ma'lumot ololmaydi. */
  var MUALLIF = 'eduhakimov@gmail.com', DOCS = 'projects/' + CFG.projectId + '/databases/(default)/documents', API = 'https://firestore.googleapis.com/v1/';
  if (/^(localhost|127\.0\.0\.1)$/.test(location.hostname)) { try { var sinov = rawGet.call(LS, '__ehk:sinov'); if (sinov) API = sinov.split('projects/')[0]; } catch (e) { } }
  var rol = '', rolP = null, rolUid = '';
  function token() { return user ? loadFb().then(function (f) { return f.au.currentUser ? f.au.currentUser.getIdToken() : null; }) : Promise.resolve(null); }
  function baza(yol, govda, usul) {
    return token().then(function (tk) {
      return fetch(API + DOCS + yol, { method: usul || (govda ? 'POST' : 'GET'), headers: tk ? { Authorization: 'Bearer ' + tk } : {}, body: govda ? JSON.stringify(govda) : undefined });
    }).then(function (r) { if (!r.ok) { var e = new Error('http ' + r.status); e.kod = r.status; throw e; } return r.json(); });
  }
  function rolOl(yangi) {
    if (!user) return Promise.resolve('');
    var u = user.uid, em = (user.email || '').toLowerCase();
    if (em === MUALLIF) { rol = 'admin'; rolUid = u; return Promise.resolve(rol); }
    if (rolP && rolUid === u && !yangi) return rolP;
    rolUid = u;
    var k = null; try { k = JSON.parse(rawGet.call(LS, 'sso:rol') || 'null'); } catch (e) { }
    if (!yangi && k && k.u === u && Date.now() - k.t < (k.r ? 43200000 : 900000)) { rol = k.r; return (rolP = Promise.resolve(rol)); }
    rolP = (em ? baza(':batchGet', { documents: [DOCS + '/rollar/' + em] }) : Promise.resolve([])).then(function (a) {
      var f = a[0] && a[0].found && a[0].found.fields, r = f && f.r && f.r.stringValue === 'ustoz' ? 'ustoz' : '';
      if (user && user.uid === u) { rol = r; try { rawSet.call(LS, 'sso:rol', JSON.stringify({ u: u, r: r, t: Date.now() })); } catch (e) { } }
      return r;
    });
    rolP.catch(function () { rolP = null; });
    return rolP;
  }

  /* ---------- matnlar (uz / ru / en) ---------- */
  var DICT = {
    uz: { in: 'Kirish', out: 'Chiqish', ok: 'Saqlandi', sync: 'Sinxronlanmoqda…', err: 'Xato', off: 'Kirilmagan', upd: 'Bulutdagi progress yuklandi', refresh: 'Yangilash', resume: 'Davom ettiring', go: 'Ochish', my: 'Mening progressim', now: 'Hozir sinxronlash', none: 'Hali saqlangan progress yo\'q', hint: 'Google bilan bir marta kiring — barcha saytlarda progress saqlanadi', last: 'oxirgi', xat: 'Xato xabarlari', bsh: 'Boshqaruv', stat: 'Statistika', ust: "O'qituvchi bo'limi" },
    ru: { in: 'Войти', out: 'Выйти', ok: 'Сохранено', sync: 'Синхронизация…', err: 'Ошибка', off: 'Не выполнен вход', upd: 'Прогресс из облака загружен', refresh: 'Обновить', resume: 'Продолжить', go: 'Открыть', my: 'Мой прогресс', now: 'Синхронизировать', none: 'Прогресс ещё не сохранён', hint: 'Войдите через Google один раз — прогресс сохранится на всех сайтах', last: 'последний', xat: 'Сообщения об ошибках', bsh: 'Управление', stat: 'Статистика', ust: 'Раздел учителя' },
    en: { in: 'Sign in', out: 'Sign out', ok: 'Saved', sync: 'Syncing…', err: 'Error', off: 'Signed out', upd: 'Cloud progress loaded', refresh: 'Refresh', resume: 'Continue', go: 'Open', my: 'My progress', now: 'Sync now', none: 'No saved progress yet', hint: 'Sign in with Google once — your progress is saved across all sites', last: 'last', xat: 'Mistake reports', bsh: 'Admin panel', stat: 'Statistics', ust: 'Teacher section' }
  };
  var LANG = (function () { var p = location.pathname, h = (document.documentElement.lang || '').toLowerCase(); if (/\/ru\//.test(p) || h.indexOf('ru') === 0) return 'ru'; if (/\/(en|zh)\//.test(p) || h.indexOf('en') === 0 || h.indexOf('zh') === 0) return 'en'; return 'uz'; })();
  function T(k) { return (DICT[LANG] || DICT.uz)[k] || DICT.uz[k] || k; }
  var NAMES = { 'indesign': 'InDesign', 'figma': 'Figma', '3ds-max': '3ds Max', 'lingvix': 'Lingvix Vocabulary', 'bosh': 'Bosh sahifa', 'grammatika-metro': 'Grammatika metro', 'oyd': 'OYD', 'savodxonlik': 'Kompyuter savodxonligi', 'tez-yozish': 'Tez yozish', 'testlar': 'Testlar', 'unreal-engine': 'Unreal Engine' };
  function siteName(id) { return NAMES[id] || (id.charAt(0).toUpperCase() + id.slice(1).replace(/-/g, ' ')); }

  /* ---------- interfeys (Shadow DOM — saytning uslubi bilan aralashmaydi) ---------- */
  var ui = (function () {
    var host, root, chip, pop, toastEl, tt, open = false, sitesCache = null;
    /* Asosiy sayt dizayn tizimiga (dizayn.css) moslashadi: yorug'/qorong'i rejim va rang (data-rang) avtomatik */
    var CSS = ':host{all:initial}*{box-sizing:border-box;font-family:var(--fb)}' +
      '.w{position:fixed;left:var(--eh-sol,14px);bottom:14px;z-index:2147483000;color:var(--fg);font-size:13px;line-height:1.35}' +
      '.chip{display:inline-flex;align-items:center;gap:9px;height:38px;padding:0 16px 0 5px;border-radius:999px;cursor:pointer;border:1px solid var(--line2);background:var(--card);color:var(--fg);' +
      'font:700 13px/1 var(--fb);box-shadow:var(--shadow);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);transition:.25s}' +
      '.chip:hover{border-color:var(--acc);color:var(--acct);transform:translateY(-1px)}.chip:focus-visible{outline:2px solid var(--acc);outline-offset:3px}' +
      '.chip.in{background:linear-gradient(135deg,var(--acc),var(--acc2));color:#fff;border-color:transparent;box-shadow:0 12px 30px -10px var(--acc)}' +
      '.chip.in:hover{color:#fff;box-shadow:0 18px 40px -12px var(--acc)}' +
      '.ic{width:28px;height:28px;border-radius:50%;background:#fff;display:grid;place-items:center;flex:none}.ic svg{width:15px;height:15px}' +
      '.av{width:28px;height:28px;border-radius:50%;flex:none;object-fit:cover;background:linear-gradient(135deg,var(--acc),var(--acc2));border:2px solid var(--card);box-shadow:0 0 0 1.5px var(--acc)}' +
      '.dot{width:8px;height:8px;border-radius:50%;background:var(--mut);flex:none}.dot.ok{background:#22c55e;box-shadow:0 0 0 3px color-mix(in srgb,#22c55e 25%,transparent)}.dot.sync{background:var(--acc2);animation:p 1s infinite}.dot.err{background:#ef4444}' +
      '@keyframes p{50%{opacity:.35}}.nm{max-width:110px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}' +
      '.pop{position:absolute;left:0;bottom:48px;width:290px;max-width:calc(100vw - 28px);padding:16px;border-radius:var(--r);border:1px solid var(--line2);background:var(--card);box-shadow:var(--shadow),0 24px 60px -20px var(--glow);display:none}' +
      '.pop.on{display:block}.who{display:flex;gap:11px;align-items:center;margin-bottom:12px}.who b{display:block;font:700 14px/1.2 var(--fb)}.who span{color:var(--mut);font-size:12px;word-break:break-all}' +
      '.st{display:flex;align-items:center;gap:8px;color:var(--mut);font-size:12px;margin-bottom:12px;padding:8px 10px;border-radius:var(--r2);background:var(--card2)}' +
      '.hd{font:700 11px/1 var(--fb);text-transform:uppercase;letter-spacing:.1em;color:var(--mut);margin:4px 0 8px}' +
      '.ls{max-height:170px;overflow:auto;display:flex;flex-direction:column;gap:2px;margin-bottom:12px}' +
      '.ls a{display:flex;justify-content:space-between;gap:8px;padding:8px 10px;border-radius:10px;color:var(--fg);text-decoration:none;font:600 12.5px/1.2 var(--fb);transition:.2s}.ls a:hover{background:var(--bg2);color:var(--acct)}.ls a i{font-style:normal;color:var(--mut);font-weight:500;font-size:11px;flex:none}' +
      '.em{color:var(--mut);font-size:12px;padding:4px 2px}' +
      '.rl{margin-bottom:12px;border-radius:var(--r2);overflow:hidden;background:linear-gradient(120deg,color-mix(in srgb,var(--acc) 24%,var(--card2)),var(--card2) 80%)}.rl a{display:flex;align-items:center;justify-content:space-between;min-height:44px;padding:0 12px;color:var(--fg);text-decoration:none;font:700 14px/1.2 var(--fb)}.rl a+a{border-top:1px solid var(--line2)}.rl a:hover{color:var(--acct)}.rl a:focus-visible{outline:2px solid var(--acc);outline-offset:-2px}.rl svg{width:16px;height:16px;color:var(--mut)}' +
      '.bt{display:flex;gap:8px}.b{flex:1;height:38px;border-radius:999px;border:1px solid var(--line2);background:var(--card);color:var(--fg);font:700 13px/1 var(--fb);cursor:pointer;transition:.25s}.b:hover{border-color:var(--acc);color:var(--acct)}' +
      '.b.p{border-color:transparent;background:linear-gradient(135deg,var(--acc),var(--acc2));color:#fff;box-shadow:0 12px 30px -10px var(--acc)}.b.p:hover{color:#fff;transform:translateY(-1px);box-shadow:0 18px 40px -12px var(--acc)}' +
      '.hint{color:var(--mut);font-size:13px;margin-bottom:12px}' +
      '.ts{position:fixed;left:50%;bottom:68px;transform:translateX(-50%);display:none;align-items:center;gap:12px;padding:9px 9px 9px 18px;border-radius:999px;border:1px solid var(--line2);' +
      'background:var(--card);color:var(--fg);box-shadow:var(--shadow),0 24px 60px -20px var(--glow);max-width:calc(100vw - 24px);z-index:2147483001}' +
      '.ts.on{display:flex}.ts button{height:34px;padding:0 18px;border:0;border-radius:999px;background:linear-gradient(135deg,var(--acc),var(--acc2));color:#fff;font:700 13px/1 var(--fb);cursor:pointer;flex:none}.ts span{font:600 13px/1.3 var(--fb)}' +
      '@media print{.w,.ts{display:none}}' +
      /* Bitta yumaloq tugma: boshqa uch tugma (Bosh sahifa, Ko'rinish, Fasl) bilan bir ustunda, bir xil uslubda */
      '.chip,.chip.in{width:40px;height:40px;padding:0;gap:0;justify-content:center;position:relative;border:1px solid rgba(255,255,255,.28);background:rgba(20,22,26,.78);color:#fff;box-shadow:0 4px 16px rgba(0,0,0,.28)}' +
      '.chip:hover,.chip.in:hover{border-color:var(--acc);transform:none;color:#fff;box-shadow:0 4px 16px rgba(0,0,0,.28)}' +
      '.chip .ic{width:28px;height:28px}.chip .av{width:30px;height:30px;border:0;box-shadow:none}' +
      '.chip .dot{position:absolute;right:0;bottom:0;width:11px;height:11px;border:2px solid #16181d}';
    /* dizayn tokenlari: asosiy saytniki (dizayn.css) bilan bir xil */
    var RANG = { kok: ['#2563eb', '#3b82f6', '#1d4ed8', '#3b82f6', '#60a5fa', '#93c5fd'], yashil: ['#059669', '#10b981', '#047857', '#10b981', '#34d399', '#6ee7b7'],
      binafsha: ['#7c3aed', '#8b5cf6', '#6d28d9', '#8b5cf6', '#a78bfa', '#c4b5fd'], qizil: ['#dc2626', '#ef4444', '#b91c1c', '#ef4444', '#f87171', '#fca5a5'],
      oltin: ['#d97706', '#f59e0b', '#b45309', '#f59e0b', '#fbbf24', '#fcd34d'], pushti: ['#db2777', '#ec4899', '#be185d', '#ec4899', '#f472b6', '#f9a8d4'] };
    function isDark() {
      var t = document.documentElement.getAttribute('data-theme');
      if (t === 'dark') return true; if (t === 'light') return false;
      return !!(window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches);
    }
    function tokens() {
      var d = isDark(), r = document.documentElement.getAttribute('data-rang'); if (!r) { try { r = rawGet.call(LS, 'eduhakimov.rang'); } catch (e) { } }
      var p = RANG[r], a = d ? ['#ff6a2b', '#ff9a4d', '#ff8a4c'] : ['#ff5b1f', '#ff8b3d', '#c2410c'];
      if (p) a = d ? p.slice(3, 6) : p.slice(0, 3);
      var base = d ? { bg2: '#111114', card: '#141418', card2: '#18181d', fg: '#f3f1ed', mut: '#9d998f', line2: 'rgba(255,255,255,.14)', shadow: '0 1px 0 rgba(255,255,255,.04) inset,0 20px 40px -20px rgba(0,0,0,.6)', glow: 'color-mix(in srgb,' + a[0] + ' 26%,transparent)' }
        : { bg2: '#ebe8e2', card: '#ffffff', card2: '#faf9f6', fg: '#131313', mut: '#5d5a55', line2: 'rgba(19,19,19,.16)', shadow: '0 1px 2px rgba(0,0,0,.04),0 12px 32px -12px rgba(0,0,0,.12)', glow: 'color-mix(in srgb,' + a[0] + ' 16%,transparent)' };
      return '--acc:' + a[0] + ';--acc2:' + a[1] + ';--acct:' + a[2] + ';--bg2:' + base.bg2 + ';--card:' + base.card + ';--card2:' + base.card2 + ';--fg:' + base.fg + ';--mut:' + base.mut +
        ';--line2:' + base.line2 + ';--shadow:' + base.shadow + ';--glow:' + base.glow + ';--r:20px;--r2:14px;--fb:"Manrope",system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;color-scheme:' + (d ? 'dark' : 'light');
    }
    function retheme() { if (host) host.style.cssText = 'all:initial;' + tokens(); }
    var G = '<svg viewBox="0 0 48 48"><path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.5 5.4 2.6 13.2l7.9 6.1C12.4 13.6 17.7 9.5 24 9.5z"/><path fill="#4285F4" d="M46.1 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.4c-.5 2.9-2.1 5.3-4.5 7l7.1 5.5c4.2-3.9 7.1-9.6 7.1-17z"/><path fill="#FBBC05" d="M10.5 28.7a14.5 14.5 0 0 1 0-9.4l-7.9-6.1a24 24 0 0 0 0 21.6l7.9-6.1z"/><path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.1-5.5c-2 1.4-4.6 2.3-8.8 2.3-6.3 0-11.6-4.1-13.5-9.8l-7.9 6.1C6.5 42.6 14.6 48 24 48z"/></svg>';
    function el(t, c, h) { var e = document.createElement(t); if (c) e.className = c; if (h != null) e.innerHTML = h; return e; }
    function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
    function mount() {
      if (host || window.SSO_NO_UI || window.top !== window || !document.body) return;
      host = el('div'); host.id = 'eh-sso-ui'; retheme();
      try { new MutationObserver(retheme).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme', 'data-rang'] }); } catch (e) { }
      try { matchMedia('(prefers-color-scheme: dark)').addEventListener('change', retheme); } catch (e) { }
      root = host.attachShadow({ mode: 'open' });
      var st = el('style'); st.textContent = CSS; root.appendChild(st);
      var w = el('div', 'w'); chip = el('button', 'chip'); chip.type = 'button'; pop = el('div', 'pop'); w.appendChild(pop); w.appendChild(chip);
      toastEl = el('div', 'ts'); root.appendChild(w); root.appendChild(toastEl);
      chip.addEventListener('click', function (e) { e.stopPropagation(); toggle(); });
      document.addEventListener('click', function (e) { if (open && e.composedPath().indexOf(host) < 0) toggle(false); });
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && open) toggle(false); });
      document.body.appendChild(host); render();
      /* Chap pastki burchakda Bosh sahifa / Ko'rinish / Fasl tugmalari turadi: kirish tugmasi hammasining ustiga chiqadi */
      var wEl = w;
      function joy() {
        var top = 0;
        ['eh-uy', 'eh-kor', 'eh-fasl'].forEach(function (id) {
          var e = document.getElementById(id);
          if (!e || e.hidden || getComputedStyle(e).display === 'none') return;
          var r = e.getBoundingClientRect();
          if (r.width && r.left < 120) top = Math.max(top, window.innerHeight - r.top);
        });
        wEl.style.bottom = (top ? top + 8 : 14) + 'px';
      }
      window.addEventListener('resize', joy); window.addEventListener('eh-uy-joy', joy);
      document.addEventListener('click', function () { setTimeout(joy, 500); }, true);
      [300, 800, 1500, 2600, 4500].forEach(function (ms) { setTimeout(joy, ms); });
      joy();
    }
    function toggle(v) { open = v === undefined ? !open : v; pop.classList.toggle('on', open); if (open) { render(); if (user) loadSites(); } }
    function fmt(t) { try { var d = new Date(t); return d.toLocaleDateString(undefined, { day: '2-digit', month: '2-digit' }); } catch (e) { return ''; } }
    function loadSites() {
      loadFb().then(function (f) { return f.fs.getDocs(f.fs.collection(f.db, 'users', user.uid, 'sites')); }).then(function (s) {
        sitesCache = s.docs.map(function (d) { var x = d.data(); return { id: d.id, name: x.name || siteName(d.id), n: x.ls ? Object.keys(x.ls).length : 0, u: x.last && x.last.u, t: x.updated || 0 }; })
          .filter(function (x) { return x.n || x.u; }).sort(function (a, b) { return b.t - a.t; });
        render();
      }).catch(function () { });
    }
    function render() {
      if (!host) { if (document.body) mount(); if (!host) return; }
      if (!user) {
        chip.className = 'chip in'; chip.innerHTML = '<span class="ic">' + G + '</span>'; chip.title = T('in'); chip.setAttribute('aria-label', T('in'));
        pop.innerHTML = '<div class="hint">' + T('hint') + '</div><div class="bt"><button class="b p" data-a="in">' + T('in') + '</button></div>';
      } else {
        chip.className = 'chip'; var first = (user.name || '').split(' ')[0];
        chip.innerHTML = (user.photo ? '<img class="av" referrerpolicy="no-referrer" alt="" src="' + esc(user.photo) + '">' : '<span class="av"></span>') +
          '<span class="dot ' + status + '"></span>'; chip.title = user.name || user.email; chip.setAttribute('aria-label', user.name || user.email);
        var stT = status === 'ok' ? T('ok') + (lastSync ? ' · ' + new Date(lastSync).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '') : status === 'sync' ? T('sync') : status === 'err' ? T('err') + (lastErr ? ' (' + esc(lastErr.slice(0, 40)) + ')' : '') : T('off');
        var list = sitesCache === null ? '' : sitesCache.length ? sitesCache.map(function (x) {
          var h = x.u && x.u.charAt(0) === '/' && x.u.charAt(1) !== '/' ? x.u : '/' + (x.id === 'bosh' ? '' : x.id + '/');
          return '<a href="' + esc(h) + '"><span>' + esc(x.name) + '</span><i>' + (x.t ? fmt(x.t) : '') + '</i></a>';
        }).join('') : '<div class="em">' + T('none') + '</div>';
        pop.innerHTML = '<div class="who">' + (user.photo ? '<img class="av" referrerpolicy="no-referrer" alt="" src="' + esc(user.photo) + '">' : '<span class="av"></span>') +
          '<div><b>' + esc(user.name) + '</b><span>' + esc(user.email) + '</span></div></div>' +
          rolMenyu() +
          '<div class="st"><span class="dot ' + status + '"></span>' + stT + '</div>' +
          '<div class="hd">' + T('my') + '</div><div class="ls">' + list + '</div>' +
          '<div class="bt"><button class="b" data-a="out">' + T('out') + '</button></div>';
      }
      pop.querySelectorAll('[data-a]').forEach(function (b) {
        b.addEventListener('click', function () {
          var a = b.getAttribute('data-a');
          if (a === 'in') { signIn().catch(function (e) { status = 'err'; lastErr = String(e && e.code || e); render(); }); }
          else if (a === 'out') { signOut().then(function () { sitesCache = null; toggle(false); }); }
          else if (a === 'sync') { sync().catch(function (e) { status = 'err'; lastErr = String(e && e.code || e); render(); }); }
        });
      });
    }
    function rolMenyu() {
      var l = rol === 'admin' ? [['/boshqaruv/', 'bsh'], ['/boshqaruv/xatolar/', 'xat'], ['/statistika/', 'stat'], ['/lingvix-listening/oqituvchi/', 'ust']] : rol === 'ustoz' ? [['/lingvix-listening/oqituvchi/', 'ust']] : [];
      return l.length ? '<nav class="rl">' + l.map(function (x) { return '<a href="' + x[0] + '">' + esc(T(x[1])) + '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg></a>'; }).join('') + '</nav>' : '';
    }
    function toast(msg, btn, fn, ms) {
      if (!host) mount(); if (!toastEl) return;
      toastEl.innerHTML = '<span>' + esc(msg) + '</span>'; var b = el('button', '', esc(btn)); b.addEventListener('click', function () { toastEl.classList.remove('on'); fn(); }); toastEl.appendChild(b);
      toastEl.classList.add('on'); clearTimeout(tt); tt = setTimeout(function () { toastEl.classList.remove('on'); }, ms || 14000);
    }
    return { mount: mount, render: render, toast: toast };
  })();

  /* ---------- ochiq API ---------- */
  window.SSO = {
    get user() { return user; },
    siteId: SITE,
    ready: ready,
    onAuth: function (fn) { subs.push(fn); return function () { subs = subs.filter(function (f) { return f !== fn; }); }; },
    signIn: signIn, signOut: signOut, save: save, load: load, sync: sync,
    token: token, rol: rolOl, baza: baza,
    get status() { return status; }
  };

  function boot() {
    ui.mount();
    var hint = false; try { hint = !!rawGet.call(LS, 'sso:hint'); } catch (e) { }
    if (hint) start(); /* oldin kirgan bo'lsa SDK yuklanadi; aks holda faqat tugma — og'irlik yo'q */
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
