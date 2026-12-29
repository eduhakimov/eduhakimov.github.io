/* Muallifning yopiq to'plami. Bu faylda hech qanday nom yoki ro'yxat yo'q: hammasi bazadan keladi, ruxsatni Firestore qoidasi tekshiradi (quti: faqat muallif).
   Bir marta ochilgani shu qurilmada (IndexedDB) turadi, internetsiz ham, hisobdan chiqilgach ham ochiladi. Boshqa hisob kirsa ko'rinmaydi (sso:quti-y belgisini sso.js qo'yadi).
   Butunlay o'chirish: javondagi tugma. (c) Hakimov B.M. */
(function () {
  'use strict';
  var NOM = 'eduhakimov-quti', D = document, db = null, chiq = [];
  function belgi() { try { return !!localStorage.getItem('sso:hint'); } catch (e) { return false; } }   // shu qurilmada kimdir kirgan
  function bel(k, v) { try { if (v === undefined) return localStorage.getItem('sso:quti-' + k); if (v) localStorage.setItem('sso:quti-' + k, v); else localStorage.removeItem('sso:quti-' + k); } catch (e) { /* xotira yopiq */ } return null; }   // sso: bilan boshlangani qurilmalar orasida ko'chirilmaydi
  /* --- qurilmadagi nusxa --- */
  function baza() {
    return db || (db = new Promise(function (ok, yoq) {
      var r = indexedDB.open(NOM, 1); r.onupgradeneeded = function () { r.result.createObjectStore('q'); }; r.onerror = function () { db = null; yoq(r.error); };
      r.onsuccess = function () { var d = r.result; d.onversionchange = d.onclose = function () { d.close(); db = null; }; ok(d); };
    }));
  }
  function ish(m, f) { return baza().then(function (d) { return new Promise(function (ok, yoq) { var t = d.transaction('q', m), q = f(t.objectStore('q')); t.oncomplete = function () { ok(q.result); }; t.onerror = t.onabort = function () { yoq(t.error); }; }); }); }
  function ol(k) { return ish('readonly', function (s) { return s.get(k); }).catch(function () { return null; }); }
  function qoy(k, v) { return ish('readwrite', function (s) { return s.put(v, k); }).then(function () { bel('bor', '1'); }).catch(function () { /* joy yo'q yoki maxfiy rejim: internetdan o'qiladi */ }); }
  function ochir() { if (window.KZ_AUDIO) KZ_AUDIO.tozala().catch(function () { }); return ish('readwrite', function (s) { return s.clear(); }).then(function () { bel('bor', ''); }); }
  /* --- hisob --- */
  var hal, kim = new Promise(function (ok) {   // true: muallif; false: kirmagan yoki boshqa hisob; null: aniqlab bo'lmadi (internet yo'q)
    function hukm(v) { if (hal === undefined) { hal = v; ok(v === null ? null : v === 2); return true; } return false; }   // 2: muallif, 1: boshqa hisob, 0: kirmagan
    if (!belgi()) hukm(0);
    else if (!window.SSO) { var s = D.createElement('script'); s.src = '/sso.js'; s.async = true; D.head.appendChild(s); }
    var n = 0, t = setInterval(function () {
      if (!window.SSO) { if (++n > 80) { clearInterval(t); hukm(null); } return; }
      clearInterval(t); SSO.onAuth(qara); if (SSO.user) qara(SSO.user); else setTimeout(function () { hukm(null); }, 15000);
    }, 200);
    function qara(u) {
      if (!u && belgi()) { if (navigator.onLine === false) hukm(null); return; }   // Google hali javob bermadi, hisobdan chiqilgani emas
      (u ? SSO.rol() : Promise.resolve('')).then(function (r) {
        var m = r === 'admin' ? 2 : u ? 1 : 0; if (hukm(m) || hal === m) return;
        hal = m; chiq.forEach(function (f) { f(m === 2); });
      }, function () { hukm(null); });
    }
  });
  /* --- o'qish --- */
  function bayt(s) { var b = atob(s), a = new Uint8Array(b.length); for (var i = 0; i < b.length; i++) a[i] = b.charCodeAt(i); return a; }
  function yech(b) { return new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).json(); }
  function hujjat(i, maska) { return SSO.baza('/quti/' + i + (maska ? '?mask.fieldPaths=t' : '')).then(function (d) { return d.fields; }); }
  function saqlangan() { return !bel('y') && (belgi() || bel('bor')) ? ol('r').then(function (r) { if (r) bel('bor', '1'); return r; }) : Promise.resolve(null); }
  function korin(j) {   // hisobsiz: faqat shu qurilmada to'liq turgan kitoblar ko'rsatiladi
    if (belgi()) return Promise.resolve(j);
    return ish('readonly', function (s) { return s.getAllKeys(); }).then(function (K) { var k = j.k.filter(function (x) { return K.indexOf('k:' + x.id) >= 0; }), n = {}; for (var i in j) n[i] = j[i]; n.k = k; return k.length ? n : null; }, function () { return null; });
  }
  function yangi(e) {   // avval faqat vaqti so'raladi: o'zgarmagan bo'lsa ro'yxat qayta yuklanmaydi
    return hujjat('royxat', true).then(function (f) {
      var t = f.t.integerValue; if (e && e.t === t) return e;
      return hujjat('royxat').then(function (f) { return yech(bayt(f.b.bytesValue)).then(function (j) { var r = { t: f.t.integerValue, j: j }; return qoy('r', r).then(function () { return tozala(j); }).then(function () { return r; }); }); });
    });
  }
  /* cb(ro'yxat): qurilmadagisi darrov, yangisi kelsa yana bir marta; ruxsat bo'lmasa cb(null) */
  function royxat(cb) {
    return saqlangan().then(function (e) {
      return (e ? korin(e.j).then(cb) : Promise.resolve()).then(function () { return kim; }).then(function (m) { if (m === false) { if (!e) return; return bel('y') ? cb(null) : korin(e.j).then(cb); } if (m) return yangi(e).then(function (r) { if (r !== e) cb(r.j); }); }).catch(function () { /* internet yo'q yoki qoida hali yo'q: bori ko'rinadi */ });
    });
  }
  function ajrat(t) {   // to'plamni fayllarga ajratish
    var n = new DataView(t.buffer, t.byteOffset).getUint32(0), h = JSON.parse(new TextDecoder().decode(t.subarray(4, 4 + n))), o = 4 + n, F = {};
    h.forEach(function (x) { F[x[0]] = t.subarray(o, o += x[1]); }); return F;
  }
  function ochil(m, t) {
    var F = ajrat(t), U = {};
    return yech(F.d).then(function (d) { return { m: m, d: d, rasm: function (k) { return U[k] || (U[k] = F[k] ? URL.createObjectURL(new Blob([F[k]], { type: 'image/jpeg' })) : ''); } }; });
  }
  /* Promise: {m: ma'lumoti, d: matni, rasm(nom)} yoki null (bunday narsa yo'q yoki ruxsat yo'q). bor(n, jami): yuklanish holati */
  function kitob(id, bor) {
    function top(r) { return r && r.j.k.filter(function (x) { return x.id === id; })[0]; }
    return saqlangan().then(function (e) {
      return Promise.resolve(top(e) && ol('k:' + id)).then(function (k) {
        if (k && k.h === top(e).h) { kim.then(function (m) { if (m) yangi(e).catch(function () { }); }); return ochil(top(e), k.t); }
        return kim.then(function (m) {
          if (m === false) return null; if (m === null) throw new Error('aloqa');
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
  /* katta kitobning bir bo'lagi (bir necha bet): kerak bo'lganda yuklanadi va qurilmada qoladi */
  function bolak(n) {
    return ol('b:' + n).then(function (t) {
      if (t) return ajrat(t);
      return kim.then(function (m) { if (!m) throw new Error('aloqa'); return hujjat(n); }).then(function (f) { var t = bayt(f.b.bytesValue); return qoy('b:' + n, t).then(function () { return ajrat(t); }); });
    });
  }
  function tozala(j) {   // yangi nashrda kerak bo'lmay qolgan bo'laklar
    var N = {}; j.k.forEach(function (k) { (k.b || []).forEach(function (b) { N['b:' + b[0]] = 1; }); });
    return ish('readonly', function (s) { return s.getAllKeys(); }).then(function (K) { K = K.filter(function (k) { return String(k).slice(0, 2) === 'b:' && !N[k]; }); return K.length ? ish('readwrite', function (s) { var q; K.forEach(function (k) { q = s.delete(k); }); return q; }) : null; }).catch(function () { });
  }
  /* --- asl betlar (PDF): ro'yxati quti/asl da, bo'laklari umumiy shifrlangan bazada. Bosilgandagina yuklanadi, qurilmada qoladi --- */
  var KL, ASL = null, HX = function (b) { return Array.prototype.map.call(new Uint8Array(b), function (x) { return ('0' + x.toString(16)).slice(-2); }).join(''); }, TE = function (s) { return new TextEncoder().encode(s); };
  function hk(b) { return crypto.subtle.importKey('raw', b, { name: 'HMAC', hash: 'SHA-256' }, false, ['sign', 'verify']); }
  function kalit() {
    return KL || (KL = SSO.baza('/toliq/bosh').then(function (d) {
      var h = JSON.parse(d.fields.b.stringValue).k, r = new Uint8Array(h.match(/../g).map(function (x) { return parseInt(x, 16); }));
      return hk(r).then(function (i) {
        var s = function (x) { return crypto.subtle.sign('HMAC', i, TE(x)); };
        return Promise.all([s('shifr').then(function (b) { return crypto.subtle.importKey('raw', b, 'AES-CBC', false, ['decrypt']); }), s('muhr').then(hk)]).then(function (k) { return { s: k[0], m: k[1], id: function (n) { return s('yol:' + n).then(HX); } }; });
      });
    }).catch(function (e) { KL = null; throw e; }));
  }
  function parcha(sha, i) {   // bitta shifrlangan bo'lak: muhri tekshiriladi, keyin ochiladi
    return kalit().then(function (k) {
      return k.id(sha + ':' + i).then(function (id) {
        return SSO.baza('/nusxa/' + id).then(function (d) {
          var t = bayt(d.fields.b.bytesValue), n = t.length - 32, g = TE(id), x = new Uint8Array(g.length + n); x.set(g); x.set(t.subarray(0, n), g.length);
          return crypto.subtle.verify('HMAC', k.m, t.subarray(n), x).then(function (h) { if (!h) throw new Error('muhr'); return crypto.subtle.decrypt({ name: 'AES-CBC', iv: t.subarray(0, 16) }, k.s, t.subarray(16, n)); }).then(function (b) { return new Uint8Array(b); });
        });
      });
    });
  }
  function fayl(p, tur, bor, tox) {   // p: [sha256, hajm]. Uzilsa, tayyor bo'laklari qurilmada qoladi va o'sha joyidan davom etadi
    var sha = p[0], n = Math.ceil(p[1] / 880000), B = [], q = 0, o = 0;
    return ol('f:' + sha).then(function (f) {
      if (f) return f;
      function yur() {
        if (tox && tox.t) return Promise.reject(new Error('toxta')); if (q >= n) return Promise.resolve(); var i = q++, k = 'p:' + sha + ':' + i;
        return ol(k).then(function (b) { return b || parcha(sha, i).then(function (b) { return n > 1 ? qoy(k, b).then(function () { return b; }) : b; }); }).then(function (b) { B[i] = b; o += b.length; if (bor) bor(o, p[1]); return yur(); });
      }
      return Promise.all([yur(), yur(), yur(), yur()]).then(function () { f = new Blob(B, { type: tur }); B = []; return f.arrayBuffer(); }).then(function (a) { return crypto.subtle.digest('SHA-256', a); }).then(function (h) {
        var T = []; for (var i = 0; n > 1 && i < n; i++) T.push('p:' + sha + ':' + i);
        var yoq = function () { return T.length ? ish('readwrite', function (s) { var r; T.forEach(function (k) { r = s.delete(k); }); return r; }).catch(function () { }) : null; };
        if (HX(h) !== sha) return Promise.resolve(yoq()).then(function () { throw new Error('xesh'); });
        if (n > 1 && navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(function () { });
        return Promise.resolve(yoq()).then(function () { return qoy('f:' + sha, f); }).then(function () { return f; });
      });
    });
  }
  /* faqat muallif kirib turganda; internet bo'lmasa qurilmadagi ro'yxat. Boshqa hisobda va kirmaganda null */
  function asl() {
    return kim.then(function () {
      if (bel('y') || !belgi() || hal === 0 || hal === 1) return null;
      return ol('asl').then(function (e) {
        if (hal !== 2) return e && e.j;
        return hujjat('asl', true).then(function (f) {
          if (e && e.t === f.t.integerValue) return e.j;
          return hujjat('asl').then(function (f) { return yech(bayt(f.b.bytesValue)).then(function (j) { return qoy('asl', { t: f.t.integerValue, j: j }).then(function () { return eski(j); }).then(function () { return j; }); }); });
        }).catch(function () { return e && e.j; });
      });
    });
  }
  function eski(j) {   // ro'yxatdan chiqqan fayllar
    var N = {}; j.k.forEach(function (k) { N[k.p[0]] = N[k.w[0]] = 1; }); for (var i in j.a) { N[j.a[i].p[0]] = 1; (j.a[i].f || []).forEach(function (f) { N[f[0]] = 1; }); }
    return ish('readonly', function (s) { return s.getAllKeys(); }).then(function (K) { K = K.filter(function (k) { return /^[fp]:/.test(k) && !N[String(k).split(':')[1]]; }); return K.length ? ish('readwrite', function (s) { var q; K.forEach(function (k) { q = s.delete(k); }); return q; }) : null; }).catch(function () { });
  }
  window.QUTI = { royxat: royxat, kitob: kitob, bolak: bolak, asl: asl, ozgardi: function (f) { chiq.push(f); } };

  /* --- o'qish zalidagi javon --- */
  var oldi = D.querySelector('.kz-k'); if (!oldi) return;
  var quti = null, bori = null;
  var OCH = { uz: "Shu qurilmadagi nusxani o'chirish", en: 'Remove the copy from this device', ru: 'Удалить копию с этого устройства', zh: '删除本设备上的副本' }, HA = { uz: "Ha, o'chirilsin", en: 'Yes, remove it', ru: 'Да, удалить', zh: '确认删除' }, OLDI = { uz: "Nusxa o'chirildi", en: 'Copy removed', ru: 'Копия удалена', zh: '副本已删除' };
  function el(t, c, m) { var e = D.createElement(t); if (c) e.className = c; if (m != null) e.textContent = m; return e; }
  /* --- asl betli kitoblar shu javonda --- */
  var MT = { uz: { bet: 'bet', y: 'Kitob yuklanmoqda', d: 'Bir marta yuklanadi, keyin shu qurilmadan ochiladi.', b: 'Bekor qilish', x: "Kitob yuklanmadi. Internetni tekshirib, qayta urining. Yuklangan qismi saqlangan.", q: 'Qayta urinish' }, en: { bet: 'pages', y: 'Downloading the book', d: 'It downloads once, then opens from this device.', b: 'Cancel', x: 'The book did not download. Check your connection and try again. The part you have is kept.', q: 'Try again' }, ru: { bet: 'стр.', y: 'Книга загружается', d: 'Загружается один раз, потом открывается с этого устройства.', b: 'Отмена', x: 'Книга не загрузилась. Проверьте интернет и повторите. Загруженная часть сохранена.', q: 'Повторить' }, zh: { bet: '页', y: '正在下载', d: '只需下载一次，之后从本设备打开。', b: '取消', x: '下载失败，请检查网络后重试。已下载的部分会保留。', q: '重试' } };
  function mt() { return MT[(D.documentElement.lang || 'uz').slice(0, 2)] || MT.uz; }
  function mb(n) { return n > 1e7 ? Math.round(n / 1048576) : (n / 1048576).toFixed(1); }
  /* har kitobda bor ko'rinishlarigina: elektron (matni terilgan) va asl (PDF) */
  var KO = { uz: ['Elektron kitob', 'Asl kitob'], en: ['E-book', 'Original book'], ru: ['Электронная', 'Оригинал'], zh: ['电子版', '原版'] }, IK = ['M4 5h16v11H4zM9 20h6M12 16v4', 'M6 4h9l4 4v12H6zM14 4v5h5'];
  function tugma(l, n, f) {
    var b = el(f.call ? 'button' : 'a', n ? '' : 'e'), s = D.createElementNS('http://www.w3.org/2000/svg', 'svg'), p = D.createElementNS('http://www.w3.org/2000/svg', 'path'); s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('aria-hidden', 'true'); p.setAttribute('d', IK[n]); s.appendChild(p); b.appendChild(s);
    b.appendChild(el('span', '', (KO[l] || KO.uz)[n])); if (f.call) { b.type = 'button'; b.onclick = f; } else b.href = f; return b;
  }
  function top(id) {   // xx-12: ko'p faylli to'plamning 12-fayli
    if (!ASL) return null; var x = ASL.j.k.filter(function (k) { return k.id === id; })[0], m = /^([a-z0-9]+)-(\d+)$/.exec(id), a = ASL.j.a[id], u = 'kitob/#' + id + '/'; if (x) return { n: x.n, p: x.p, jav: x.j, au: x.au };
    if (a) return { n: a.n, p: a.p, jav: a.j, el: { u: u, k: id, b: a.b } }; a = m && ASL.j.a[m[1]]; return a && a.f && a.f[m[2] - 1] ? { n: a.n + ' ' + m[2], p: a.f[m[2] - 1], el: { u: 'kitob/#' + m[1] + '/', k: m[1], b: [], s: +m[2] } } : null;
  }
  function kartalar(g, l) {
    if (!ASL) return; var L = mt();
    ASL.j.k.forEach(function (k) {
      var d = el('div', 'kz-kb'), a = el('a', 'kz-iv'), i = el('img'), t = el('div', 'kz-tg'), o = function (e) { e.preventDefault(); och(k.id); }; a.href = '#asl=' + k.id; d.dataset.g = k.g; i.alt = ''; i.width = 600; i.height = 800; i.decoding = 'async'; if (ASL.w[k.id]) i.src = ASL.w[k.id];
      a.appendChild(i); a.appendChild(el('b', '', k.n)); if (k.m) a.appendChild(el('small', '', k.m)); a.appendChild(el('small', '', k.c + ' ' + L.bet + (ASL.f[k.p[0]] ? '' : ', ' + mb(k.p[1]) + ' MB'))); a.onclick = o; d.appendChild(a); t.appendChild(tugma(l, 1, o)); d.appendChild(t); g.appendChild(d);
    });
  }
  function och(id, bet, qayt) {
    var x = top(id), L = mt(), tox = {}; if (!x || D.querySelector('.kz-yk')) return;
    var d = el('dialog', 'kz-yk'), h = el('h2', '', L.y), n = el('p', 'kn', x.n), b = el('div', 'ch'), i = el('i'), s = el('p', 'hs'), z = el('p', 'iz', L.d), t = el('button', 'kz-btn', L.b); b.setAttribute('role', 'progressbar'); b.appendChild(i); t.type = 'button'; [h, n, b, s, z, t].forEach(function (e) { d.appendChild(e); }); D.body.appendChild(d);
    var yop = function (k) { tox.t = 1; d.remove(); if (k && qayt) location.replace(qayt); }, bor = function (o, j) { if (!d.open) d.showModal(); var f = Math.floor(o / j * 100); i.style.width = f + '%'; b.setAttribute('aria-valuenow', f); s.textContent = f + '%, ' + mb(o) + ' / ' + mb(j) + ' MB'; };
    t.onclick = function () { yop(1); }; d.oncancel = function (e) { e.preventDefault(); yop(1); };
    if (!ASL.f[x.p[0]]) bor(0, x.p[1]);
    fayl(x.p, 'application/pdf', bor, tox).then(function (f) {
      if (tox.t) return; if (hal === 0 || hal === 1) return yop();
      return zal().then(function (Z) { return Z.och({ id: id, n: x.n, f: f, bet: bet, qayt: qayt, jav: x.jav, el: x.el, au: x.au, ok: function () { yop(); bormi(); } }); });
    }).catch(function (e) { if (tox.t) return; tox.t = 1; console.error(e.message); if (!d.open) d.showModal(); h.textContent = L.x; b.hidden = s.hidden = z.hidden = true; t.textContent = L.q; t.onclick = function () { d.remove(); och(id, bet, qayt); }; d.oncancel = function () { d.remove(); if (qayt) location.replace(qayt); }; });
  }
  function zal() { return new Promise(function (ok, yoq) { var n = 0; (function k() { if (window.__kz && __kz.och) ok(__kz); else if (++n > 150) yoq(new Error('zal')); else setTimeout(k, 100); })(); }); }
  function bormi() { return ish('readonly', function (s) { return s.getAllKeys(); }).then(function (K) { if (!ASL) return; ASL.f = {}; K.forEach(function (k) { if (/^f:/.test(k)) ASL.f[k.slice(2)] = 1; }); if (bori) chiz(bori); }).catch(function () { }); }
  function aslOl() {
    return asl().then(function (j) {
      if (!j) { ASL = null; return; } ASL = { j: j, w: {}, f: {} };
      var h = /^#asl=([a-z0-9-]{1,20})(?:\/(\d+))?$/.exec(location.hash); if (h) { history.replaceState(null, '', location.pathname); var el1 = h[1].split('-')[0]; och(h[1], +h[2] || 0, j.a[h[1]] || j.a[el1] ? 'kitob/#' + (j.a[h[1]] ? h[1] : el1) : ''); }
      return bormi().then(function () { var A = ASL; return Promise.all(j.k.map(function (k) { return fayl(k.w, 'image/webp').then(function (b) { A.w[k.id] = URL.createObjectURL(b); }).catch(function () { }); })).then(function () { if (A === ASL && bori) chiz(bori); }); });
    }).catch(function () { });
  }
  /* --- guruhlar: kitob ko'payganda topish oson bo'lsin. Qaysi kitob qaysi guruhda ekani yopiq ro'yxatda --- */
  var GN = { sb: { uz: "Student's Book va Coursebook", en: "Student's Books and Coursebooks", ru: 'Учебники (Student’s Book)', zh: '学生用书' }, wb: { uz: 'Workbook', en: 'Workbooks', ru: 'Рабочие тетради (Workbook)', zh: '练习册' }, gr: { uz: 'Grammatika', en: 'Grammar', ru: 'Грамматика', zh: '语法' }, lu: { uz: "Lug'at", en: 'Vocabulary', ru: 'Лексика', zh: '词汇' }, rd: { uz: "O'qish", en: 'Reading', ru: 'Чтение', zh: '阅读' }, ls: { uz: 'Tinglash', en: 'Listening', ru: 'Аудирование', zh: '听力' }, oq: { uz: "O'qish va tinglash", en: 'Reading and listening', ru: 'Чтение и аудирование', zh: '阅读与听力' }, da: { uz: 'Darsliklar', en: 'Coursebooks', ru: 'Учебники', zh: '教材' }, bo: { uz: 'Boshqa', en: 'Other', ru: 'Другое', zh: '其他' } }, HM = { uz: 'Hammasi', en: 'All', ru: 'Все', zh: '全部' }, tan = '';
  function guruhla(s, g, l) {
    if (!ASL || !ASL.j.g) return; var q = el('div', 'kz-gt'), S = {}, B = {}, n = 0;
    Array.prototype.slice.call(g.children).forEach(function (a) { var k = a.dataset.g; k = GN[k] ? k : 'bo'; (S[k] = S[k] || []).push(a); n++; });
    function tanla(k) { tan = k; for (var i in B) B[i].setAttribute('aria-pressed', i === (k || '*')); for (i in S) S[i].h.hidden = S[i].d.hidden = !!k && k !== i; }
    function tug(k, m, c) { var b = B[k] = el('button', '', m); b.type = 'button'; b.appendChild(el('i', '', c)); b.onclick = function () { tanla(k === '*' ? '' : k); }; q.appendChild(b); }
    tug('*', HM[l] || HM.uz, n); s.insertBefore(q, g); g.remove();
    for (var k in GN) if (S[k]) { var m = GN[k][l] || GN[k].uz, h = el('h3', '', m), d = el('div', 'kz-shelf'), x = S[k]; x.forEach(function (a) { d.appendChild(a); }); tug(k, m, x.length); s.insertBefore(h, s.lastChild); s.insertBefore(d, s.lastChild); S[k] = { h: h, d: d }; }
    tanla(S[tan] ? tan : '');
  }
  function chiz(j) {
    bori = j; if (quti) quti.remove(); quti = null; if (!j) return;
    var l = (D.documentElement.lang || 'uz').slice(0, 2), T = function (o) { return o[l] || o.uz; }, s = el('section', 'kz-k kz-q'), g = el('div', 'kz-shelf'); g.style.marginTop = '24px';
    s.appendChild(el('h2', '', T(j.s))); s.appendChild(el('p', 'kz-qi', T(j.i)));
    j.k.forEach(function (k) {
      var c = el('div', 'kz-kb'), a = el('a', 'kz-iv'), i = el('img'), t = el('div', 'kz-tg'); if (ASL && ASL.j.g) c.dataset.g = ASL.j.g[k.id] || ''; a.href = (k.f === 'l' ? 'lugat/#' : 'kitob/#') + k.id; i.alt = ''; i.width = 600; i.height = 800; i.decoding = 'async'; i.style.background = /^#[0-9a-f]{6}$/.test(k.r) ? k.r : ''; i.src = 'data:image/webp;base64,' + k.w;
      a.appendChild(i); a.appendChild(el('b', '', k.n)); a.appendChild(el('small', '', k.m)); a.appendChild(el('small', '', k.c + ' ' + T(k.l || j.l))); c.appendChild(a); t.appendChild(tugma(l, 0, a.href)); if (ASL && ASL.j.a[k.id]) t.appendChild(tugma(l, 1, function () { och(k.id); })); c.appendChild(t); g.appendChild(c);
    });
    kartalar(g, l);
    var o = el('button', 'kz-qo', OCH[l] || OCH.uz), kut; o.type = 'button';
    o.onclick = function () { if (!kut) { o.textContent = HA[l] || HA.uz; kut = setTimeout(function () { kut = 0; o.textContent = OCH[l] || OCH.uz; }, 5000); return; } clearTimeout(kut); kut = 0; ochir().then(function () { if (hal === 2) { if (ASL) { ASL.f = {}; chiz(bori); } var t = quti.querySelector('.kz-qo'); t.textContent = OLDI[l] || OLDI.uz; } else chiz(null); }, function () { o.textContent = OCH[l] || OCH.uz; }); };
    s.appendChild(g); s.appendChild(o); guruhla(s, g, l); oldi.after(s); quti = s;
  }
  royxat(chiz); aslOl(); QUTI.ozgardi(function (m) { if (!m) { ASL = null; KL = null; var d = D.querySelector('.kz-yk'); if (d) d.querySelector('button').click(); if (window.__kz && __kz.yop) __kz.yop(); } else aslOl(); if (m) yangi(null).then(function (r) { chiz(r.j); }, function () { }); else { chiz(null); royxat(chiz); } });
  new MutationObserver(function () { if (bori) chiz(bori); }).observe(D.documentElement, { attributes: true, attributeFilter: ['lang'] });
})();
