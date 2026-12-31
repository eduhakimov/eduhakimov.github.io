/* Dublyaj studiyasi: ovoz tanlovi va sahna yozish. (c) Hakimov B.M.
   Bo'sh asbob: loyiha (nomi, rollari, gaplari) paketdan keladi: loyihalar/*.json yoki odam ochgan fayl (.zip: loyiha.json + video).
   turi 'sinov': videosiz sinov gaplari; turi 'sahna': video ustiga yozish. Hammasi shu qurilmada (IndexedDB) turadi, hech narsa yuborilmaydi.
   Natija bitta ZIP: *.wav (48 kHz, mono, 16 bit) + royxat.json + rozilik.json. */
(function () {
  'use strict';
  var U = window.DB_, sl = U.sl, s1 = U.s1, el = U.el, ikon = U.ikon, kut = U.kut, crc = U.crc, zip = U.zip, wav = U.wav, HIS = U.HIS, RANG = U.RANG, BELGI = U.BELGI, QUTI = U.QUTI, HZ = U.HZ;
  var $ = function (i) { return document.getElementById(i); }, AC = window.AudioContext || window.webkitAudioContext;
  var OLD = 0.6, KEYIN = 1.2, SAN = 0.7, ENGUZUN = 25;           // gapdan oldin va keyin yoziladigan joy, bitta sanoq, sinov gapining eng uzuni (s)
  var RK = null, S = null, H = null, G = [], n = 0, D = {}, band = false, rejim = '', soz = { mik: '', shov: false, avto: false, quloq: false, chiq: false, kech: 0 }, LOYIHA = null;
  var VE = $('v'), V = VE, V0 = $('v0'), url = null, aslChiz = null, fonB = null, tayyor = null;
  /* sinovda video yo'q: o'rnida shu soat yuradi, qolgan kod farqini bilmaydi */
  var VS = (function () { var b = 0, t0 = 0, y = false; return { duration: 1e9, readyState: 4, ended: false, get currentTime() { return y ? b + (performance.now() - t0) / 1000 : b; }, set currentTime(t) { b = t; t0 = performance.now(); }, get paused() { return !y; }, play: function () { if (!y) { t0 = performance.now(); y = true; } }, pause: function () { if (y) { b = this.currentTime; y = false; } } }; })();
  function sinov() { return !!S && S.turi === 'sinov'; }

  /* ================= xotira ================= */
  var B = U.baza('dublyaj', ['sahna', 'dubl', 'wav', 'holat']), TAY = B.tay;

  /* ================= sahna faylini ochish ================= */
  var chala = {};                                                // video va json alohida kelsa, ikkinchisini kutamiz
  var VID = /\.(mp4|webm|mov|m4v|ogv|mkv)$/i, OVZ = /\.(m4a|mp3|ogg|opus|wav|aac|flac)$/i;
  var TURI = { mp4: 'video/mp4', m4v: 'video/mp4', mov: 'video/mp4', webm: 'video/webm', ogv: 'video/ogg', mkv: 'video/x-matroska' };
  function Xato(m) { this.message = m; this.oz = 1; }
  function tekshir(j) {
    var o = Array.isArray(j) ? { gaplar: j } : j, m = function (x, u) { return String(x == null ? '' : x).slice(0, u || 400); };
    if (!o || typeof o !== 'object') throw new Xato("Gaplar fayli tushunarsiz. Do'stingizdan faylni qayta so'rang.");
    var r = {}; (Array.isArray(o.rollar) ? o.rollar : []).forEach(function (x) { if (x && x.nom) r[x.nom] = { tavsif: m(x.tavsif), ohang: m(x.ohang), belgi: m(x.belgi, 20) }; });
    var s = { turi: o.turi === 'sinov' ? 'sinov' : 'sahna', loyiha: m(o.loyiha, 80), nom: m(o.nom, 120), qism: m(o.qism, 20), bosh: +o.bosh || 0, manba: m(o.manba), izoh: m(o.izoh, 900), eslatma: m(o.eslatma, 400), rolm: r, faqat: Array.isArray(o.faqat) && o.faqat.length ? o.faqat.map(String) : null, cho: typeof o.cho === 'string' ? o.cho : '' };
    if (s.turi === 'sinov') {
      s.gaplar = []; o.rollar.forEach(function (x) { (x.gaplar || []).forEach(function (g, i) { if (g && g.uz) s.gaplar.push({ b: 0, o: Math.max(1.5, m(g.uz).length / 13 + .5), kim: m(x.nom, 80), uz: m(g.uz), his: m(g.his, 20), zh: '', izoh: m(g.izoh), n: 0, tn: i + 1 }); }); });
    } else {
      if (!Array.isArray(o.gaplar)) throw new Xato("Gaplar fayli tushunarsiz. Do'stingizdan sahna faylini qayta so'rang.");
      s.gaplar = o.gaplar.filter(function (x) { return x && isFinite(x.b) && isFinite(x.o) && +x.o > +x.b && x.b >= 0 && x.kim && x.uz; }).map(function (x) { return { b: +x.b, o: +x.o, kim: String(x.kim), uz: String(x.uz), zh: String(x.zh || x.asl || ''), his: String(x.his || ''), n: 0, izoh: String(x.izoh || ''), qb: isFinite(x.qb) ? +x.qb : null, qn: x.qn ? +x.qn : 0 }; }).sort(function (x, y) { return x.b - y.b; });
    }
    if (!s.gaplar.length) throw new Xato("Bu faylda gaplar yo'q.");
    s.gaplar.forEach(function (x, i) { x.n = i + 1; }); return s;
  }
  function yigish(f) {                                           // f: {json:Uint8Array, video:Blob, fon:ArrayBuffer, nom}
    var j; try { j = U.json(f.json); } catch (e) { throw new Xato("Gaplar fayli buzilgan. Do'stingizdan qayta so'rang."); }
    var s = tekshir(j); s.nom = s.nom || f.nom || 'Sahna'; s.vaqt = Date.now();
    if (s.turi === 'sinov') { s.id = 'sinov-' + sl(s.loyiha || s.nom); return s; }
    s.video = f.video; s.fon = f.fon || null; if (!s.video) return s;
    s.id = sl(s.nom).slice(0, 40) + '-' + crc(new TextEncoder().encode(JSON.stringify(s.gaplar.map(function (g) { return [g.b, g.o, g.kim]; })))).toString(16) + '-' + f.video.size.toString(36); return s;
  }
  function fayllar(L) {
    L = Array.prototype.slice.call(L); if (!L.length) return;
    xabarK("Fayl ochilyapti…", 1);
    var ish = Promise.resolve();
    L.forEach(function (f) {
      ish = ish.then(function () {
        if (/\.zip$/i.test(f.name) || /zip/.test(f.type)) return U.unzip(f).catch(function () { throw new Xato("ZIP ochilmadi: fayl chala yuklangan bo'lishi mumkin. Telegram'dan qayta yuklab oling."); }).then(function (z) {
          var js = z.filter(function (x) { return /\.json$/i.test(x.nom); }), vd = z.filter(function (x) { return VID.test(x.nom); })[0], fn = z.filter(function (x) { return OVZ.test(x.nom); })[0];
          if (js.some(function (x) { return /royxat\.json$/.test(x.nom); })) throw new Xato("Bu yozib bo'lingan ovozlar fayli. Bu yerga sahna fayli kerak.");
          js = js.filter(function (x) { return /(loyiha|sahna)\.json$/i.test(x.nom); })[0] || js[0];
          if (!js) throw new Xato("Bu ZIP ichida sahna topilmadi: video va gaplar fayli bo'lishi kerak.");
          return Promise.all([js.ol(), vd ? vd.bolak(TURI[vd.nom.split('.').pop().toLowerCase()]) : null, fn && vd ? fn.ol() : null]).then(function (r) {
            chala = { json: r[0], video: r[1], fon: r[2] ? r[2].slice().buffer : null, nom: f.name.replace(/\.zip$/i, ''), zip: 1 };
          });
        });
        if (/\.json$/i.test(f.name)) return f.arrayBuffer().then(function (b) { chala.json = new Uint8Array(b); chala.nom = chala.nom || f.name.replace(/\.json$/i, ''); });
        if (VID.test(f.name) || /^video\//.test(f.type)) { chala.video = f; chala.nom = f.name.replace(/\.[^.]+$/, ''); return; }
        throw new Xato("«" + f.name + "» sahna fayli emas. .zip yoki video bilan .json kerak.");
      });
    });
    return ish.then(function () {
      if (chala.json && !chala.video) { var q = yigish(chala); if (q.turi === 'sinov') { chala = {}; return kirit(q); } if (chala.zip) throw new Xato("Bu ZIP ichida video yo'q. Do'stingizdan sahna faylini qayta so'rang."); xabarK("Gaplar fayli ochildi. Endi videoni ham tanlang.", 1); return; }
      if (chala.video && !chala.json) { xabarK("Video ochildi. Endi gaplar faylini (.json) ham tanlang.", 1); return; }
      var s = yigish(chala); chala = {}; return kirit(s);
    }).catch(function (e) { chala = {}; xabarK(e.oz ? e.message : e.message === 'siqilgan' ? "Bu brauzer siqilgan ZIP'ni ocholmaydi. Chrome'da oching." : "Fayl ochilmadi. Boshqa brauzerda yoki qayta yuklab ko'ring."); });
  }
  function xabarK(m, yax) { $('kx').textContent = m || ''; $('kx').className = 'db-x' + (yax ? ' yax' : ''); }
  function kirit(s) {
    if (s.turi === 'sinov') return TAY.then(function () { return ochSahna(s); });
    return TAY.then(function () { return B.qoy('sahna', s); }).catch(function () {                 // joy yetmasa ham ishlash davom etadi
      B.uz(); B.qoy('sahna', s); joyYoq = true;
    }).then(function () { if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(function () { }); return ochSahna(s); });
  }
  var joyYoq = false;
  function ochSahna(s) {
    S = s; D = {}; tayyor = null; aslChiz = null; fonB = null; if (url) URL.revokeObjectURL(url); url = s.video ? URL.createObjectURL(s.video) : null; V.pause(); V = s.video ? VE : VS;
    document.body.classList.toggle('sinov', sinov()); $('tin').querySelector('span').textContent = sinov() ? 'Tinglash' : "Ko'rish";
    return Promise.all([B.ol('holat', s.id), B.hamma('dubl')]).then(function (r) {
      H = r[0] || { id: s.id, tanlov: {}, rollar: [], ism: soz.ism || '', joy: 0 };
      r[1].filter(function (x) { return x.sahna === s.id; }).sort(function (x, y) { return x.vaqt - y.vaqt; }).forEach(function (x) { var g = s.gaplar[x.n - 1]; if (!g || (x.uz && x.uz !== g.uz)) { if (H.tanlov[x.n] === x.id) delete H.tanlov[x.n]; return; } (D[x.n] = D[x.n] || []).push(x); });
      if (sinov()) return;
      return new Promise(function (h, x) {
        V0.onloadedmetadata = function () { h(); }; V0.onerror = function () { x(new Xato("Video bu brauzerda ochilmadi. Chrome yoki Safari'ning yangi nusxasida oching.")); }; V0.src = url; V0.load(); setTimeout(h, 6000);
      });
    }).then(function () {
      if (sinov()) { V0.removeAttribute('src'); VE.removeAttribute('src'); xabarK(''); rolChiz(); sahifa('rol'); return; }
      if (V0.duration && S.gaplar[0].b >= V0.duration) throw new Xato("Gaplar vaqti videoga mos kelmadi: gaplar butun qism uchun, video esa parcha. Do'stingizdan tayyor sahna faylini (.zip) so'rang.");
      if (V0.videoWidth) document.querySelectorAll('.db-video').forEach(function (q) { q.style.setProperty('--nis', V0.videoWidth + '/' + V0.videoHeight); });
      V.src = url; V.load(); xabarK(''); rolChiz(); sahifa('rol');
    }).catch(function (e) { S = null; B.och('sahna', s.id); sahifa('kirish'); xabarK(e.oz ? e.message : "Sahna ochilmadi. Qayta urinib ko'ring."); });
  }

  /* ================= sahifalar ================= */
  function sahifa(i) {
    toxtat(); V0.pause(); ['kirish', 'rol', 'studiya', 'yakun'].forEach(function (s) { $(s).hidden = s !== i; }); if (i === 'studiya') uyg(); else uxla();
    $('uyga').hidden = i === 'kirish'; document.body.classList.toggle('st', i === 'studiya'); if (i !== 'studiya') mikYop();
    if (i === 'kirish') { saqChiz(); loyihaChiz(); } scrollTo({ top: 0, behavior: 'instant' }); if (i === 'studiya') korinsin(1);
  }
  /* yozish va ijro paytida video sarlavha ostida to'liq ko'rinib tursin */
  function korinsin(tez) {
    var q = document.querySelector('.top'), h = q ? q.offsetHeight : 64, y = $('ekran').getBoundingClientRect().top - h - 12;
    if (tez || y < -2 || y > 24) scrollBy({ top: y, behavior: tez || matchMedia('(prefers-reduced-motion:reduce)').matches ? 'instant' : 'smooth' });
  }
  function saqChiz() {
    return TAY.then(function () { return Promise.all([B.hamma('sahna'), B.hamma('dubl')]); }).then(function (r) {
      var q = $('saq'); q.textContent = ''; $('saqqut').hidden = !r[0].length;
      r[0].sort(function (x, y) { return y.vaqt - x.vaqt; }).forEach(function (s) {
        var k = {}; r[1].forEach(function (d) { if (d.sahna === s.id) k[d.n] = 1; });
        var w = el('div'), b = el('button'), o = el('button', null, 'och'), son = Object.keys(k).length; b.type = o.type = 'button';
        b.append(el('b', s.nom), el('span', son ? son + ' ta gap yozilgan' : 'Hali yozilmagan'));
        b.onclick = function () { ochSahna(s); }; o.setAttribute('aria-label', s.nom + " sahnasini o'chirish"); o.appendChild(ikon(QUTI)); o.onclick = function () { ochir(s); };
        w.append(b, o); q.appendChild(w);
      });
    }).catch(function () { });
  }
  function ochir(s) {
    if (!confirm("«" + s.nom + "» va undagi barcha yozuvlaringiz shu qurilmadan o'chiriladi. Davom etasizmi?")) return;
    B.hamma('dubl').then(function (r) { return Promise.all(r.filter(function (d) { return d.sahna === s.id; }).reduce(function (q, d) { return q.concat(B.och('dubl', d.id), B.och('wav', d.id)); }, [B.och('sahna', s.id), B.och('holat', s.id)])); }).then(function () { S = null; sahifa('kirish'); });
  }
  function rollar() {
    var r = [], k = {}; S.gaplar.forEach(function (g) { if (!k[g.kim]) { k[g.kim] = { nom: g.kim, son: 0, s: 0, rang: RANG[r.length % RANG.length], m: S.rolm && S.rolm[g.kim] || {} }; r.push(k[g.kim]); } k[g.kim].son++; k[g.kim].s += g.o - g.b; }); r.k = k; return (RK = r);
  }
  function saqH() { return B.qoy('holat', H).catch(function () { }); }
  function belgi(r) { var i = el('i'), d = U.SHAKL[r.m.belgi]; if (d) i.appendChild(ikon(d)); else i.textContent = r.nom[0].toUpperCase(); i.style.setProperty('--r', r.rang); return i; }
  function rolChiz() {
    var R = rollar(), jami = R.length, q = $('rollar'), sv = sinov(); if (S.faqat) { var k0 = R.k; R = R.filter(function (r) { return S.faqat.indexOf(r.nom) >= 0; }); R.k = k0; if (!H.rollar.length) H.rollar = R.map(function (r) { return r.nom; }); } q.textContent = ''; $('rn').textContent = sv ? 'Rol tanlang' : S.nom; $('rx').textContent = '';
    $('ri').textContent = sv ? "Bittasini yoki bir nechtasini tanlang. Har rolda " + R[0].son + " ta qisqa gap bor." : (S.qism ? S.qism + '-qism, ' : '') + (S.faqat ? S.gaplar.filter(function (g) { return S.faqat.indexOf(g.kim) >= 0; }).length + ' ta gapingiz bor' : S.gaplar.length + ' ta gap, ' + jami + ' ta rol') + '. Avval sahnani bir marta ko\'rib oling.';
    $('v0q').hidden = sv; $(sv ? 'rolchap' : 'rolong').appendChild($('rolq')); $('rolh').hidden = sv; $('rolh').textContent = S.faqat ? 'Rolingiz' : 'Kimni ovozlaysiz?'; $('litsen').textContent = S.manba;
    var Z = H.rozilik || soz.rozilik || {}; $('ism').value = H.ism || Z.ism || ''; $('boglan').value = Z.boglanish || ''; $('yosh1').checked = Z.yosh === 'katta'; $('yosh2').checked = Z.yosh === 'kichik'; $('ota').value = (Z.otaona || {}).ism || ''; $('otar').checked = !!(H.rozilik && H.rozilik.otaona); $('roz').checked = !!H.rozilik; yoshQoy();
    if (!sv) { V0.currentTime = Math.min(1, (V0.duration || 2) / 2); $('v0m').textContent = ''; }
    H.rollar = H.rollar.filter(function (x) { return R.k[x]; }); if (!H.rollar.length && R.length === 1) H.rollar = [R[0].nom];
    R.forEach(function (r) {
      var b = el('button'), m = el('div'), e = el('em'), yo = S.gaplar.filter(function (g) { return g.kim === r.nom && H.tanlov[g.n]; }).length; b.type = 'button'; b.style.setProperty('--r', r.rang); b.setAttribute('aria-pressed', H.rollar.indexOf(r.nom) >= 0);
      m.append(el('b', r.nom)); if (r.m.tavsif) m.append(el('p', r.m.tavsif)); if (r.m.ohang) m.append(el('p', 'Ovozi: ' + r.m.ohang[0].toLowerCase() + r.m.ohang.slice(1), 'oh'));
      if (yo || !sv) m.append(el('span', yo ? yo + ' / ' + r.son + ' ta gap yozildi' : r.son + ' ta gap, ' + Math.max(1, Math.round(r.s)) + ' soniya')); e.appendChild(ikon(BELGI));
      b.append(belgi(r), m, e);
      b.onclick = function () { var i = H.rollar.indexOf(r.nom); if (i < 0) H.rollar.push(r.nom); else H.rollar.splice(i, 1); b.setAttribute('aria-pressed', i < 0); $('rx').textContent = ''; saqH(); };
      q.appendChild(b);
    });
  }
  function yoshQoy() { $('otaq').hidden = !$('yosh2').checked; }
  function rozilikOl() {                                         // rozilikni tekshiradi → xato matni yoki ''
    var ism = $('ism').value.trim(), k = $('yosh2').checked, x = function (i, m) { $(i).focus(); return m; };
    if (!H.rollar.length) return 'Kamida bitta rolni tanlang.';
    if (!ism) return x('ism', "Ismingiz yoki taxallusingizni yozing.");
    if (!k && !$('yosh1').checked) return x('yosh1', "Yoshingizni belgilang.");
    if (k && $('ota').value.trim().length < 2) return x('ota', "Ota-onangiz yoki vasiyingiz ismini yozing.");
    if (k && !$('otar').checked) return x('otar', "18 yoshga to'lmaganlarga ota-ona roziligi kerak.");
    if (!$('roz').checked) return x('roz', "Yozish uchun rozilik belgisini qo'ying.");
    var matn = $('rozm').textContent.replace(/\s+/g, ' ').trim(), e = H.rozilik, y = { shakl: 1, loyiha: S.loyiha || S.nom, matn: matn, rozi: true, ism: ism, boglanish: $('boglan').value.trim(), yosh: k ? 'kichik' : 'katta', otaona: k ? { ism: $('ota').value.trim(), rozi: true, matn: $('otam').textContent.replace(/\s+/g, ' ').trim() } : null, vaqt: new Date().toISOString() };
    if (e && e.matn === y.matn && e.ism === y.ism && e.yosh === y.yosh && JSON.stringify(e.otaona) === JSON.stringify(y.otaona)) y.vaqt = e.vaqt;   // birinchi rozilik sanasi saqlanadi
    H.rozilik = y; H.ism = ism; soz.ism = ism; soz.rozilik = { ism: ism, boglanish: y.boglanish, yosh: y.yosh, otaona: y.otaona ? { ism: y.otaona.ism } : null }; tayyor = null; return '';
  }
  function studiyaga() {
    var x = rozilikOl(); $('rx').textContent = x; if (x) return;
    saqSoz(); G = S.gaplar.filter(function (g) { return H.rollar.indexOf(g.kim) >= 0; });
    var i = G.findIndex(function (g) { return !H.tanlov[g.n]; }); n = i < 0 ? 0 : i; saqH(); pctx(); sahifa('studiya'); royxat(); ot(n);
    if (!sinov() && !aslChiz) chizTayyorla(S);
    if (joyYoq || !B.db) holat("Bu brauzer yozuvni saqlab qolmaydi: ZIP faylni olmaguncha sahifani yopmang.", 'yom');
  }
  /* loyiha sahifasi: matni loyihalar/<nom>.json dan */
  function loyihaChiz() {
    if (!LOYIHA) return Promise.resolve(); $('h1').textContent = LOYIHA.loyiha || LOYIHA.nom; $('h1p').textContent = LOYIHA.izoh; $('esl').textContent = LOYIHA.eslatma; document.title = (LOYIHA.loyiha || LOYIHA.nom) + ' | Eduhakimov';
    var q = $('saf'); q.textContent = ''; S = LOYIHA; rollar().forEach(function (r) { q.appendChild(belgi(r)); }); S = null;
    return TAY.then(function () { return Promise.all([B.hamma('dubl'), B.ol('holat', LOYIHA.id)]); }).then(function (r) { var k = r[1] ? Object.keys(r[1].tanlov).length : 0; $('ochl').textContent = k ? 'Davom etish (' + k + ' ta gap yozilgan)' : 'Rol tanlash'; }).catch(function () { });
  }
  function loyihaOl() {
    var k = new URLSearchParams(location.search).get('loyiha') || document.body.dataset.loyiha || ''; if (!/^[a-z0-9-]{1,40}$/.test(k)) return;
    fetch('loyihalar/' + k + '.json?v=1').then(function (r) { if (!r.ok) throw 0; return r.arrayBuffer(); }).then(function (b) { LOYIHA = yigish({ json: new Uint8Array(b) }); $('ochl').disabled = false; return loyihaChiz(); }).catch(function () { $('h1p').textContent = "Loyiha yuklanmadi. Internetni tekshirib, sahifani yangilang."; $('ochl').textContent = 'Yangilash'; $('ochl').disabled = false; $('ochl').onclick = function () { location.reload(); }; });
  }

  /* ================= ijro ================= */
  var P = null, vg, fg, ish = null;
  function pctx() {
    if (!P) { P = new AC(); vg = P.createGain(); fg = P.createGain(); fg.gain.value = 0; vg.connect(P.destination); fg.connect(P.destination); P.createMediaElementSource(VE).connect(vg); }
    if (P.state !== 'running') P.resume();
    if (!sinov() && V.paused && !V.dataset.ochiq) { V.dataset.ochiq = 1; var q = V.play(); if (q) q.then(function () { if (!ish) V.pause(); }).catch(function () { }); }   // iPhone: birinchi bosishda ruxsat olinadi
  }
  function chizTayyorla(s) {                                     // asl ovozning to'lqini va toza fon
    if (s.fon && s.fon.byteLength < 8e6) P.decodeAudioData(s.fon.slice(0)).then(function (b) { if (S === s) fonB = b; }).catch(function () { });
    if (s.cho) { try { var q = atob(s.cho), o = new Float32Array(q.length), m = 0; for (var i = 0; i < q.length; i++) m = Math.max(m, o[i] = q.charCodeAt(i) / 255); o.eng = m; aslChiz = o; chiz(); return; } catch (e) { /* video ovozidan olamiz */ } }
    if (s.video.size > 25e6) return;
    s.video.arrayBuffer().then(function (b) { return P.decodeAudioData(b); }).then(function (b) { if (S === s) { aslChiz = cho(b.getChannelData(0), b.sampleRate); chiz(); } }).catch(function () { });
  }
  function cho(x, hz) { var q = Math.floor(hz / 200), o = new Float32Array(Math.ceil(x.length / q)), m = 0; for (var i = 0; i < o.length; i++) { var e = 0; for (var j = i * q, k = Math.min(x.length, j + q); j < k; j += 2) e = Math.max(e, Math.abs(x[j])); o[i] = e; m = Math.max(m, e); } o.eng = m; return o; }
  function yumshoq(g, q) { g.gain.setTargetAtTime(q, P.currentTime, .018); }
  function toxtat() {
    if (!ish) return; var i = ish; ish = null; cancelAnimationFrame(i.raf); V.pause(); i.src.forEach(function (s) { try { s.stop(); } catch (e) { /* tugagan */ } }); if (i.fon) try { i.fon.stop(); } catch (e) { /* tugagan */ }
    $('aslb').classList.remove('on'); $('tin').classList.remove('on'); $('sanoq').textContent = ''; $('hammasi').textContent = hamNom(); karaoke(null); bosh_ = null; if (i.yop) i.yop(); rejim = ''; chiz();
  }
  function hamNom() { return sinov() ? 'Hammasini tinglash' : "Sahnani ovozim bilan ko'rish"; }
  function borish(t) {
    if (V === VS) { V.currentTime = t; return Promise.resolve(); }
    return new Promise(function (h) { if (Math.abs(V.currentTime - t) < .01 && V.readyState > 1) return h(); var q = 0, f = function () { if (q) return; q = 1; V.removeEventListener('seeked', f); h(); }; V.addEventListener('seeked', f); V.currentTime = t; setTimeout(f, 2500); });
  }
  /* o: {a, z, asl(t) → 0..1, dubl: [{b, buf, a, z, t0}], qotgan: boshida qotib turadigan soniya, har(t, yuryapti), oxir()} */
  function ijro(o) { korinsin();
    toxtat(); pctx(); var i = ish = { src: [], fon: null, raf: 0, yop: o.yop }, t0, yur = false, d = (o.dubl || []).slice();
    V.pause(); vg.gain.cancelScheduledValues(0); vg.gain.value = 0; fg.gain.cancelScheduledValues(0); fg.gain.value = 0;
    return borish(o.a).then(function () {
      if (ish !== i) return; t0 = performance.now();
      function boshla() { korinsin(); yur = true; var q = V.play(); if (q) q.catch(function () { if (ish === i) { toxtat(); holat("Video ochilmadi, tugmani yana bir marta bosing.", 'yom'); } }); }
      if (!o.qotgan) boshla();
      (function qadam() {
        if (ish !== i) return; i.raf = requestAnimationFrame(qadam);
        var o1 = (performance.now() - t0) / 1000, t = yur ? V.currentTime : o.a - o.qotgan + o1;
        if (!yur && t >= o.a) { boshla(); t = o.a; }
        var y = yur && !V.paused && V.currentTime > o.a, m = o.asl ? o.asl(t) : 1; yumshoq(vg, m); yumshoq(fg, m > 0 || o.fonsiz ? 0 : 1);
        if (y && fonB && !o.fonsiz) {
          if (i.fon && Math.abs(P.currentTime - i.ft - t) > .1) { try { i.fon.stop(); } catch (e) { /* - */ } i.fon = null; }
          if (!i.fon && t < fonB.duration) { i.fon = P.createBufferSource(); i.fon.buffer = fonB; i.fon.connect(fg); i.fon.start(0, t); i.ft = P.currentTime - t; }
        }
        if (y) d = d.filter(function (x) {
          var s = x.b + x.a; if (t < s - .12) return true; var kec = Math.max(0, t - s), uz = x.z - x.a - kec; if (uz <= 0) return false;
          var q = P.createBufferSource(); q.buffer = x.buf; q.connect(P.destination); q.start(P.currentTime + Math.max(0, s - t), Math.max(0, x.a - x.t0 + kec), uz); i.src.push(q); return false;
        });
        bosh_ = t; o.har(t, y); if (t >= o.z || V.ended) { var f = o.oxir; toxtat(); if (f) f(); }
      })();
    });
  }
  var bosh_ = null;

  /* ================= mikrofon ================= */
  var R = null, oqim = null, manba, tugun, yozma = null, uyqu, eng = 0, engT = 0;
  function mikYop() { clearTimeout(uyqu); if (oqim) oqim.getTracks().forEach(function (t) { t.stop(); }); if (R) R.close().catch(function () { }); oqim = R = null; $('sath').style.transform = 'scaleY(1)'; $('chuq').style.opacity = 0; }
  function mikrofon() {
    clearTimeout(uyqu);
    if (oqim && R && oqim.getAudioTracks()[0].readyState === 'live') return R.resume();
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || !AC) return Promise.reject({ name: 'eski' });
    var q = { echoCancellation: false, noiseSuppression: soz.shov, autoGainControl: soz.avto, channelCount: 1 }; if (soz.mik) q.deviceId = { ideal: soz.mik };
    return navigator.mediaDevices.getUserMedia({ audio: q }).then(function (s) {
      oqim = s; try { R = new AC({ sampleRate: HZ, latencyHint: 'interactive' }); manba = R.createMediaStreamSource(s); } catch (e) { if (R) R.close(); R = new AC(); manba = R.createMediaStreamSource(s); }   // Firefox: boshqa chastotani qabul qilmaydi
      s.getAudioTracks()[0].onended = function () { qutqar("Mikrofon uzildi"); mikYop(); }; s.getAudioTracks()[0].onmute = function () { var t = this; setTimeout(function () { if (t.muted) qutqar("Mikrofonni boshqa dastur oldi"); }, 700); };   // qo'ng'iroq
      return R.audioWorklet && window.AudioWorkletNode ? R.audioWorklet.addModule('yozgich.js?v=1').then(function () { return 1; }, function () { return 0; }) : 0;
    }).then(function (w) {
      var jim = R.createGain(); jim.gain.value = 0;
      if (w) { tugun = new AudioWorkletNode(R, 'yozgich', { numberOfInputs: 1, numberOfOutputs: 1 }); tugun.port.onmessage = function (e) { keldi(e.data.x, e.data.t); }; }
      else { tugun = R.createScriptProcessor(2048, 1, 1); tugun.onaudioprocess = function (e) { keldi(new Float32Array(e.inputBuffer.getChannelData(0)), R.currentTime - 2048 / R.sampleRate); }; }   // eski iPhone
      manba.connect(tugun); tugun.connect(jim); jim.connect(R.destination); mikRoyxat(); return R.resume();
    });
  }
  function keldi(x, t) { var m = 0; for (var i = 0; i < x.length; i += 2) { var q = Math.abs(x[i]); if (q > m) m = q; } sath(m); if (yozma) { yozma.b.push(x); if (yozma.t == null) yozma.t = t; yozma.s += x.length; } }
  /* qo'ng'iroq, boshqa ilova yoki ekran o'chishi: shu paytgacha yozilgani saqlanadi */
  function qutqar(sabab) {
    if (rejim !== 'yoz' || !yozma) return false; var bor = yozma.t0 != null && V.currentTime > yozma.g.b + .4, y = yozma; toxtat(); yozma = bor ? y : null; $('rek').hidden = true; tugma();
    if (!bor) { holat(sabab + '. Bu gapni qayta yozing.', 'yom'); return false; }
    yakunla().then(function () { if (document.hidden) mikYop(); holat(sabab + ". Shu paytgacha yozilgani saqlandi: eshitib ko'ring.", 'yom'); }); return true;
  }
  /* ekran o'chmasin */
  var uygoq = null;
  function uyg() { if (uygoq || !navigator.wakeLock) return; navigator.wakeLock.request('screen').then(function (w) { if ($('studiya').hidden) { w.release(); return; } uygoq = w; w.addEventListener('release', function () { uygoq = null; }); }).catch(function () { }); }
  function uxla() { if (uygoq) uygoq.release().catch(function () { }); uygoq = null; }
  function sath(m) {
    var p = Math.max(0, Math.min(1, (20 * Math.log10(m + 1e-6) + 54) / 54)), h = performance.now(); $('sath').style.transform = 'scaleY(' + (1 - p).toFixed(3) + ')'; $('yoz').style.setProperty('--d', yozma ? p.toFixed(2) : 0);
    if (p >= eng || h - engT > 1400) { eng = p; engT = h; $('chuq').style.bottom = 'calc(' + (p * 100).toFixed(1) + '% - 2px)'; $('chuq').style.opacity = p > .05 ? .9 : 0; }
    if (m > .985) { $('kes').classList.add('on'); clearTimeout(sath.k); sath.k = setTimeout(function () { $('kes').classList.remove('on'); }, 1200); }
  }
  function mikRoyxat() {
    navigator.mediaDevices.enumerateDevices().then(function (r) {
      var q = $('mik'); q.textContent = ''; q.appendChild(new Option('Asosiy mikrofon', '')); r.forEach(function (x) { if (x.kind === 'audioinput' && x.deviceId && x.deviceId !== 'default' && x.deviceId !== 'communications') q.appendChild(new Option(x.label || 'Mikrofon ' + q.length, x.deviceId)); }); q.value = soz.mik; if (q.selectedIndex < 0) q.value = '';
    }).catch(function () { });
  }
  var UA = navigator.userAgent, IOS = /iPhone|iPad|iPod/.test(UA) || (/Macintosh/.test(UA) && navigator.maxTouchPoints > 1), AND = /Android/.test(UA);
  var ICHKI = /; wv\)|Instagram|FBA[NV]|FB_IAB|Telegram|Line\//.test(UA) || !!window.TelegramWebviewProxy || !!window.TelegramWebview || (/iPhone|iPad/.test(UA) && !/Safari\//.test(UA));
  function mikXato(e) {
    mikYop(); var k = e && e.name, rad = k === 'NotAllowedError' || k === 'SecurityError', ich = ICHKI || k === 'eski', L;
    if (k === 'NotFoundError') { holat('Mikrofon topilmadi. Ulanganini tekshiring.', 'xat'); return; }
    if (!rad && !ich) { holat("Mikrofon ochilmadi. Uni ishlatayotgan boshqa dasturni yopib, qayta bosing.", 'xat'); return; }
    L = ich ? ["Pastdagi tugma bilan havolani nusxalang.", IOS ? "Safari'ni oching va havolani manzil satriga qo'ying." : "Chrome'ni oching va havolani manzil satriga qo'ying.", "Yozishni o'sha yerda boshlang."]
      : IOS ? ["Manzil satri yonidagi sahifa belgisini («aA») bosing.", "«Website Settings» (sayt sozlamalari) ni oching.", "Microphone: «Allow» ni tanlang va sahifani yangilang.", "Chiqmasa: telefon Sozlamalari, Safari, Microphone, «Allow»."]
      : AND ? ["Manzil satrining chap tomonidagi belgini bosing.", "«Permissions» (Ruxsatlar) ni oching va Microphone'ni yoqing.", "Yozish tugmasini qayta bosing.", "Chiqmasa: telefon Sozlamalari, Ilovalar, Chrome, Ruxsatlar, Mikrofon."]
      : ["Manzil satrining chap tomonidagi belgini bosing.", "Mikrofonni yoqing.", "Yozish tugmasini qayta bosing."];
    $('ruxh').textContent = ich ? 'Bu oynada mikrofon ishlamaydi' : 'Mikrofonga ruxsat kerak'; var q = $('ruxl'); q.textContent = ''; L.forEach(function (x) { q.appendChild(el('li', x)); }); $('ruxn').hidden = !ich; $('ruxq').textContent = ich ? 'Yopish' : 'Tushunarli';
    holat(ich ? "Sahifani Chrome yoki Safari'da oching." : 'Mikrofonga ruxsat berilmadi.', 'xat'); var w = $('rux'); if (w.showModal) w.showModal(); else w.setAttribute('open', '');
  }
  function nusxa(b) { var h = location.href.split('#')[0]; function ok() { b.textContent = 'Nusxalandi'; setTimeout(function () { b.textContent = 'Havolani nusxalash'; }, 2500); } (navigator.clipboard ? navigator.clipboard.writeText(h) : Promise.reject()).then(ok, function () { prompt('Havolani nusxalang', h); }); }

  /* ================= yozish ================= */
  function boshla() {
    if (band) return; toxtat(); pctx(); band = true; holat('Mikrofon ochilyapti…');
    var g = G[n], C = 3 * SAN, a = Math.max(0, g.b - C), oxir = sinov() ? ENGUZUN : Math.min(g.o + KEYIN, (V.duration || 1e9) - .02), M = [], san = 0;
    mikrofon().then(function () {
      band = false; rejim = 'yoz'; tugma(); holat('Tayyorlaning'); yozma = { b: [], s: 0, t: null, g: g };
      return ijro({ a: a, z: oxir, qotgan: C - (g.b - a), fonsiz: true, asl: function () { return soz.quloq ? .5 : 0; }, yop: function () { rejim = ''; tugma(); },
        har: function (t, y) {
          var q = g.b - t; if (y) M.push(R.currentTime - t);
          var k = q > 0 ? Math.ceil(q / SAN - .02) : 0; if (k !== san) { san = k; $('sanoq').textContent = ''; if (k > 0 && k < 4) { $('sanoq').appendChild(el('span', k)); if (soz.chiq) chiq(k); } if (!k) holat(sinov() ? "Gapiring! Tugatgach, «Bo'ldi» ni bosing." : 'Gapiring!'); }
          $('rek').hidden = t < g.b; if (t >= g.b) $('rekv').textContent = s1(t - g.b) + (sinov() ? ' s' : ' / ' + s1(g.o - g.b) + ' s');
          karaoke(t); jonli(t, M); chiz();
        }, oxir: yakunla });
    }).catch(function (e) { band = false; yozma = null; rejim = ''; tugma(); mikXato(e); });
  }
  function chiq(k) { var o = P.createOscillator(), q = P.createGain(); o.frequency.value = k === 1 ? 1320 : 880; q.gain.setValueAtTime(.18, P.currentTime); q.gain.exponentialRampToValueAtTime(.001, P.currentTime + .09); o.connect(q); q.connect(P.destination); o.start(); o.stop(P.currentTime + .1); }
  function urta(m) { m = m.slice().sort(function (x, y) { return x - y; }); return m[m.length >> 1]; }
  function jonli(t, M) { if (yozma && yozma.t != null && M.length > 3) { yozma.t0 = yozma.t - urta(M.slice(-60)) - yozma.g.b; } }
  function yakunla() {
    var y = yozma; yozma = null; $('rek').hidden = true; clearTimeout(uyqu); uyqu = setTimeout(function () { if (!yozma && !band) mikYop(); }, 120000);
    if (!y || !y.s || y.t0 == null) { holat("Yozilmadi. Yana bir marta bosing.", 'yom'); return Promise.resolve(); }
    band = true; var hz = R.sampleRate, x = new Float32Array(y.s), o = 0, L = (oqim.getAudioTracks()[0].getSettings().latency || 0); y.b.forEach(function (b) { x.set(b, o); o += b.length; });
    var t0 = y.t0 - L - soz.kech / 1000, kes = Math.max(0, Math.round((-OLD - t0) * hz)); x = x.slice(Math.min(kes, x.length)); t0 += kes / hz;
    return sakkiz(x, hz).then(function (x) {
      var o = olcha(x), q = qirq(x), g = y.g;
      if (o.nutq < -50 || !q) { holat("Ovoz eshitilmadi. Mikrofonni tekshirib, yana yozing.", 'xat'); return; }
      var d = { id: S.id + '|' + g.n + '|' + Date.now(), sahna: S.id, n: g.n, kim: g.kim, uz: g.uz, vaqt: Date.now(), t0: t0, a: t0 + q[0], z: t0 + q[1], uzun: x.length / HZ, nutq: o.nutq, shovqin: o.shovqin, kesik: o.kesik };
      return B.qoy('wav', { id: d.id, wav: wav(x) }).then(function () { return B.qoy('dubl', d); }).then(function () {
        (D[g.n] = D[g.n] || []).push(d); H.tanlov[g.n] = d.id; tayyor = null; keshla(d.id, x); return saqH();
      }).then(function () { if (G[n] === g) { ot(n, true); bahola(d, g); } royxat(); });
    }).catch(function () { holat("Saqlanmadi: qurilmada joy yetmagan bo'lishi mumkin. Joy bo'shatib, qayta yozing.", 'xat'); }).then(function () { band = false; tugma(); });
  }
  function sakkiz(x, hz) {
    if (hz === HZ) return Promise.resolve(x);
    var o = new OfflineAudioContext(1, Math.ceil(x.length * HZ / hz), HZ), b = o.createBuffer(1, x.length, hz), s = o.createBufferSource(); b.copyToChannel(x, 0); s.buffer = b; s.connect(o.destination); s.start(); return o.startRendering().then(function (r) { return r.getChannelData(0); });
  }
  function kuch(x, ms) { var q = Math.round(HZ * ms / 1000), e = []; for (var i = 0; i + q <= x.length; i += q) { var s = 0; for (var j = i; j < i + q; j++) s += x[j] * x[j]; e.push(Math.sqrt(s / q)); } return e; }
  function olcha(x) {
    var e = kuch(x, 20).sort(function (a, b) { return a - b; }), k = 0; for (var i = 0; i < x.length; i++) if (Math.abs(x[i]) > .985) k++;
    var f = function (p) { return Math.round(20 * Math.log10((e[Math.min(e.length - 1, Math.floor(e.length * p))] || 0) + 1e-6)); }; return { nutq: f(.9), shovqin: f(.08), kesik: k };
  }
  function qirq(x) {                                             // jimlikni ikki chetdan topadi → [bosh, oxir] soniyada
    var e = kuch(x, 10), s = e.slice().sort(function (a, b) { return a - b; }), ch = Math.max(s[Math.floor(s.length * .08)] * 2.5, s[Math.floor(s.length * .95)] * .07, .0012), a = -1, z = -1;
    for (var i = 0; i < e.length - 2; i++) if (e[i] > ch && e[i + 1] > ch && e[i + 2] > ch) { if (a < 0) a = i; z = i + 3; }
    return a < 0 ? null : [Math.max(0, a * .01 - .08), Math.min(x.length / HZ, z * .01 + .14)];
  }
  var K = {}, KT = [];                                           // yaqinda ishlatilgan dubllar: {x, buf, cho}
  function keshla(id, x) { var b = P.createBuffer(1, x.length, HZ); b.copyToChannel(x, 0); K[id] = { x: x, buf: b, cho: cho(x, HZ) }; KT.push(id); if (KT.length > 60) delete K[KT.shift()]; return K[id]; }
  function dublOl(id) {
    if (K[id]) return Promise.resolve(K[id]);
    return B.ol('wav', id).then(function (r) { var q = new Int16Array(r.wav, 44), x = new Float32Array(q.length); for (var i = 0; i < q.length; i++) x[i] = q[i] / 32768; return K[id] || keshla(id, x); });
  }
  function tan(g) { return (D[g.n] || []).filter(function (d) { return d.id === H.tanlov[g.n]; })[0] || null; }
  function sig(d, g) {                                           // vaqtga sig'ish: [matn, tur]
    if (sinov()) return d.z - d.a < .5 ? ['Juda qisqa chiqdi, qayta yozing.', 'yom'] : ["Yozildi. Eshitib ko'ring, yoqmasa qayta yozing.", 'yax'];
    var w = g.o - g.b, i = S.gaplar.indexOf(g), k = S.gaplar[i + 1], joy = k ? Math.max(w, k.b - g.b) : w + KEYIN, u = d.z - d.a, ort = d.z - Math.max(w + .25, Math.min(joy, w + .8));
    if (ort > .05) return [s1(d.z - w) + ' s oshib ketdi, biroz tezroq ayting.', 'yom'];
    if (d.a > .5) return [s1(d.a) + ' s kech boshlandi.', 'yom'];
    if (w - u > .7 && u < w * .6) return [s1(w - u) + " s bo'sh qoldi, sekinroq ayting.", 'yom'];
    return ["Vaqtga sig'di.", 'yax'];
  }
  function bahola(d, g) {
    var s = sig(d, g), x = d.kesik > 20 ? "Haddan oshdi: mikrofondan biroz uzoqlashing." : d.nutq < -40 ? "Ovoz past: mikrofonga yaqinroq gapiring." : d.nutq - d.shovqin < 14 ? "Orqada shovqin bor. Tinchroq joyda yozing." : '';
    holat(x ? x + (s[1] === 'yom' ? ' ' + s[0] : '') : s[0], x ? 'yom' : s[1]);
  }

  /* ================= studiya ko'rinishi ================= */
  function holat(m, t) { $('holat').textContent = m || ''; $('holat').className = 'db-holat ' + (t || ''); }
  function tugma() {
    var y = rejim === 'yoz', d = G[n] && tan(G[n]); $('yoz').classList.toggle('on', y); $('yoz').querySelector('span').textContent = y ? "Bo'ldi" : d ? 'Qayta' : 'Yozish'; $('rek').hidden = !y || $('rek').hidden; if (!y) $('yoz').style.setProperty('--d', 0);
    $('old').disabled = y || n === 0; $('key').disabled = y || n >= G.length - 1; $('aslb').disabled = y; $('tin').disabled = y || !d; $('hammasi').disabled = y || !G.some(tan); $('tugat').disabled = y || !G.some(tan);
    $('ta').hidden = $('tz').hidden = y || !d;
  }
  function ot(i, jim) {
    if (rejim === 'yoz' || (band && !jim)) return; toxtat(); n = Math.max(0, Math.min(G.length - 1, i)); var g = G[n], R_ = rollar().k[g.kim], h = HIS[g.his] || (g.his ? [g.his, '#aaa2bd'] : null);
    $('studiya').style.setProperty('--r', R_.rang); $('kim').textContent = g.kim; $('his').textContent = h ? h[0] : ''; if (h) $('his').style.setProperty('--h', h[1]); $('vaq').textContent = s1(g.o - g.b) + ' soniya';
    rolk(R_); var m = $('matn'); m.textContent = ''; g.uz.split(/\s+/).forEach(function (w, i) { if (i) m.append(' '); m.append(el('span', w)); }); $('asl').textContent = g.zh; $('asl').lang = /[\u4e00-\u9fff]/.test(g.zh) ? 'zh' : ''; $('vaq').hidden = sinov();
    if (!ish) borish(Math.min(g.b + .05, (V.duration || 1e9) - .1)); var d = tan(g); if (!jim) { if (d) bahola(d, g); else holat(g.izoh || (sinov() ? 'Yozish tugmasini bosing va sanoqdan keyin gapiring.' : "Aslini eshiting, keyin yozing.")); } H.joy = n;
    dublChiz(); tugma(); aktiv(); chiz(); if (d) dublOl(d.id).then(function () { if (G[n] === g) chiz(); });
  }
  function rolk(r) { var q = $('rolk'); if (!sinov() || q.dataset.r === r.nom) return; q.dataset.r = r.nom; q.textContent = ''; var m = el('div'); m.append(el('b', r.nom), el('p', r.m.tavsif), el('p', r.m.ohang, 'oh')); q.append(belgi(r), m); }
  function dublChiz() {
    var q = $('dubl'), g = G[n], L = D[g.n] || []; q.textContent = ''; if (!L.length) return;
    L.forEach(function (d, i) { var b = el('button', (i + 1) + '-dubl'); b.type = 'button'; b.setAttribute('aria-pressed', H.tanlov[g.n] === d.id); b.onclick = function () { if (rejim === 'yoz') return; H.tanlov[g.n] = d.id; tayyor = null; saqH(); ot(n); royxat(); tingla(); }; q.appendChild(b); });
    var o = el('button', "Dublni o'chirish", 'och'); o.type = 'button'; o.onclick = function () {
      var d = tan(g); if (!d || rejim === 'yoz' || !confirm("Tanlangan dubl o'chirilsinmi?")) return; D[g.n] = L.filter(function (x) { return x !== d; }); var ox = D[g.n][D[g.n].length - 1]; if (ox) H.tanlov[g.n] = ox.id; else delete H.tanlov[g.n]; tayyor = null; B.och('dubl', d.id); B.och('wav', d.id); saqH(); ot(n); royxat();
    }; q.appendChild(o);
  }
  function royxat() {
    var q = $('royxat'), y = 0; q.textContent = '';
    G.forEach(function (g, i) { var l = el('li'), b = el('button'), d = tan(g); b.type = 'button'; b.append(el('span', raq(g, i)), el('div', g.uz)); if (d) { y++; b.appendChild(ikon(BELGI)); if (sig(d, g)[1] === 'yom' || d.kesik > 20) b.className = 'yom'; } b.onclick = function () { ot(i); korinsin(); }; l.appendChild(b); q.appendChild(l); });
    $('son').textContent = y + ' / ' + G.length + ' yozildi'; $('hammasi').textContent = hamNom(); $('chiz').style.width = 100 * y / G.length + '%'; aktiv();
  }
  function raq(g, i) { return sinov() || S.faqat ? i + 1 : g.n; }
  function aktiv() { var q = $('royxat'); Array.prototype.forEach.call(q.children, function (l, i) { var b = l.firstChild; if (i === n) { b.setAttribute('aria-current', 'true'); if (l.offsetTop - q.offsetTop < q.scrollTop || l.offsetTop - q.offsetTop + l.offsetHeight > q.scrollTop + q.clientHeight) q.scrollTop = l.offsetTop - q.offsetTop - q.clientHeight / 3; } else b.removeAttribute('aria-current'); }); }
  function karaoke(t) {
    var g = G[n], s = $('matn').children, J_ = 0, o = 0, i; if (!g) return; if (sinov()) t = null; for (i = 0; i < s.length; i++) J_ += s[i].textContent.length + 1; var p = t == null ? -1 : (t - g.b) / (g.o - g.b) * J_;
    for (i = 0; i < s.length; i++) { var u = s[i].textContent.length + 1; s[i].style.setProperty('--p', Math.max(0, Math.min(1, (p - o) / u)) * 100 + '%'); o += u; }
  }
  var cv = $('cv'), cx = cv.getContext('2d');
  function oraliq() { var g = G[n], z = g.o - g.b + KEYIN, d; if (sinov()) { d = tan(g); z = rejim === 'yoz' ? Math.max(3, V.currentTime + .4) : d && rejim !== 'yoz' ? Math.max(1.5, d.t0 + d.uzun) : 4; } return { a: -OLD, z: z }; }
  function chiz() {
    if (!S || !G[n] || $('studiya').hidden) return; var w = cv.clientWidth, h = cv.clientHeight, k = Math.min(2, devicePixelRatio || 1); if (!w) return; if (cv.width !== Math.round(w * k)) { cv.width = Math.round(w * k); cv.height = Math.round(h * k); }
    cx.setTransform(k, 0, 0, k, 0, 0); cx.clearRect(0, 0, w, h); var g = G[n], o = oraliq(), X_ = function (t) { return (t - o.a) / (o.z - o.a) * w; }, W = g.o - g.b, r = $('studiya').style.getPropertyValue('--r') || '#ff9a5a', gr = cx.createLinearGradient(X_(0), 0, X_(W), 0);
    if (!sinov()) { gr.addColorStop(0, 'rgba(255,77,109,.2)'); gr.addColorStop(1, 'rgba(255,154,90,.16)'); cx.fillStyle = gr; cx.fillRect(X_(0), 0, X_(W) - X_(0), h); cx.fillStyle = 'rgba(255,154,90,.75)'; cx.fillRect(X_(0), 0, 1.5, h); cx.fillRect(X_(W) - 1.5, 0, 1.5, h); }
    function tol(c, t0, y, b, rang, a, z) {                       // t0: birinchi nuqtaning gapga nisbatan vaqti
      var q = Math.max(.08, c.eng || 1); for (var x = 0; x < w; x += 3) { var t = o.a + x / w * (o.z - o.a), i = Math.floor((t - t0) * 200), m = 0; if (i < 0 || i >= c.length) continue; for (var j = 0; j < Math.max(1, Math.ceil(600 * (o.z - o.a) / w)) && i + j < c.length; j++) m = Math.max(m, c[i + j]); m = Math.max(1, Math.min(1, m / q) * b); cx.fillStyle = a != null && (t < a || t > z) ? 'rgba(170,162,189,.3)' : rang; cx.fillRect(x, y - m, 2, m * 2); }
    }
    if (aslChiz) tol(aslChiz, -g.b, h * .24, h * .19, 'rgba(170,162,189,.6)');
    if (!sinov()) S.gaplar.forEach(function (x) { if (x !== g && x.o > g.b + o.a && x.b < g.b + o.z) { cx.fillStyle = RK && RK.k[x.kim] ? RK.k[x.kim].rang : '#aaa2bd'; cx.globalAlpha = .7; cx.fillRect(X_(x.b - g.b) + 1, 0, X_(x.o - g.b) - X_(x.b - g.b) - 2, 3); cx.globalAlpha = 1; } });
    var sv = sinov(), d = tan(g), y = h * (sv ? .5 : .73), b = h * (sv ? .42 : .23); cx.fillStyle = 'rgba(214,196,255,.1)'; cx.fillRect(0, h * (sv ? .5 : .47), w, 1);
    if (rejim === 'yoz' && yozma && yozma.t0 != null) { var c = [], i; yozma.b.forEach(function (q) { var s = 0; for (i = 0; i < q.length; i++) { s = Math.max(s, Math.abs(q[i])); if (i % 240 === 239) { c.push(s); s = 0; } } }); c.eng = Math.max.apply(null, c.concat(.2)); tol(c, yozma.t0, y, b, r); }
    else if (d && rejim !== 'yoz') { if (K[d.id]) tol(K[d.id].cho, d.t0, y, b, r, d.a, d.z); $('ta').style.left = Math.max(0, X_(d.a)) + 'px'; $('tz').style.left = Math.min(w, X_(d.z)) + 'px'; [['ta', d.a], ['tz', d.z]].forEach(function (q) { $(q[0]).setAttribute('aria-valuenow', q[1].toFixed(2)); $(q[0]).setAttribute('aria-valuetext', s1(q[1]) + ' soniya'); $(q[0]).setAttribute('aria-valuemin', o.a.toFixed(2)); $(q[0]).setAttribute('aria-valuemax', o.z.toFixed(2)); }); }
    if (bosh_ != null) { cx.fillStyle = '#fff'; cx.fillRect(X_(bosh_ - g.b) - 1, 0, 2, h); }
  }
  /* kesish tutqichlari */
  ['ta', 'tz'].forEach(function (k) {
    var e = $(k), ush = false; function qoy(t) { var d = tan(G[n]); if (!d) return; if (k === 'ta') d.a = Math.max(d.t0, Math.min(d.z - .1, t)); else d.z = Math.min(d.t0 + d.uzun, Math.max(d.a + .1, t)); chiz(); }
    function saq() { var d = tan(G[n]); if (!d) return; tayyor = null; B.qoy('dubl', d).catch(function () { }); bahola(d, G[n]); royxat(); }
    e.addEventListener('pointerdown', function (v) { toxtat(); ush = true; e.setPointerCapture(v.pointerId); v.preventDefault(); e.focus(); });
    e.addEventListener('pointermove', function (v) { if (!ush) return; var r = cv.getBoundingClientRect(), o = oraliq(); qoy(o.a + (v.clientX - r.left) / r.width * (o.z - o.a)); });
    ['pointerup', 'pointercancel'].forEach(function (x) { e.addEventListener(x, function () { if (ush) { ush = false; saq(); } }); });
    e.addEventListener('keydown', function (v) { var s = v.key === 'ArrowLeft' ? -.02 : v.key === 'ArrowRight' ? .02 : 0; if (!s) return; v.preventDefault(); v.stopPropagation(); var d = tan(G[n]); if (d) { qoy((k === 'ta' ? d.a : d.z) + s); saq(); } });
  });

  function asli() {
    if (sinov()) return; if (rejim === 'asl') { toxtat(); return; } var g = G[n]; pctx();
    ijro({ a: Math.max(0, g.b - .4), z: Math.min(g.o + .25, (V.duration || 1e9) - .02), fonsiz: true, asl: function () { return 1; }, har: function (t) { karaoke(t); chiz(); }, oxir: function () { borish(g.b + .05); } }); rejim = 'asl'; $('aslb').classList.add('on');
  }
  function jim(L) { return function (t) { for (var i = 0; i < L.length; i++) if (t > L[i].b - .04 && t < L[i].o + .04) return 0; return 1; }; }
  function tingla() {
    if (rejim === 'tin') { toxtat(); return; } var g = G[n], d = tan(g); if (!d) return; pctx();
    dublOl(d.id).then(function (k) {
      if (G[n] !== g || rejim === 'yoz') return;
      if (sinov()) { ijro({ a: d.a - .1, z: d.z + .15, fonsiz: true, asl: function () { return 0; }, dubl: [{ b: 0, buf: k.buf, a: d.a, z: d.z, t0: d.t0 }], har: function () { chiz(); }, oxir: null }); rejim = 'tin'; $('tin').classList.add('on'); return; }
      ijro({ a: Math.max(0, g.b - .8), z: Math.min(Math.max(g.o, g.b + d.z) + .3, (V.duration || 1e9) - .02), asl: jim([g]), dubl: [{ b: g.b, buf: k.buf, a: d.a, z: d.z, t0: d.t0 }], har: function (t) { karaoke(t); chiz(); }, oxir: function () { borish(g.b + .05); } }); rejim = 'tin'; $('tin').classList.add('on');
    });
  }
  function hammasi() {
    if (rejim === 'ham') { toxtat(); ot(n); return; } var L = G.filter(tan); if (!L.length) return; pctx(); holat('Tayyorlanyapti…');
    Promise.all(L.map(function (g) { var d = tan(g); return dublOl(d.id).then(function (k) { return { b: g.b, buf: k.buf, a: d.a, z: d.z, t0: d.t0 }; }); })).then(function (q) {
      var bu = -1;
      if (sinov()) {
        var t0 = .2, J_ = L.map(function (g, i) { var x = q[i]; x.b = t0 - x.a; var r = { i: G.indexOf(g), a: t0, z: t0 + x.z - x.a }; t0 = r.z + .6; return r; });
        ijro({ a: 0, z: t0, fonsiz: true, asl: function () { return 0; }, dubl: q, har: function (t) { var y = J_.filter(function (r) { return t >= r.a - .3 && t < r.z + .3; })[0]; if (y && y.i !== bu) { bu = y.i; korsat(bu); } chiz(); bosh_ = null; }, oxir: function () { ot(n); } });
        rejim = 'ham'; $('hammasi').textContent = "To'xtatish"; holat('Yozganlaringiz ketma-ket.'); return;
      }
      ijro({ a: 0, z: (V.duration || 1e9) - .03, asl: jim(L), dubl: q, har: function (t) { var i = -1; G.forEach(function (g, k) { if (t >= g.b - .1 && t < g.o) i = k; }); if (i >= 0 && i !== bu) { bu = i; korsat(i); } karaoke(t); chiz(); }, oxir: function () { ot(n); } });
      rejim = 'ham'; $('hammasi').textContent = "To'xtatish"; holat('Asl ovoz faqat sizning gaplaringizda almashdi.');
    });
  }
  function korsat(i) { n = i; var g = G[n]; rolk(rollar().k[g.kim]); $('studiya').style.setProperty('--r', rollar().k[g.kim].rang); $('kim').textContent = g.kim; $('vaq').textContent = s1(g.o - g.b) + ' soniya'; var h = HIS[g.his]; $('his').textContent = h ? h[0] : g.his; if (h) $('his').style.setProperty('--h', h[1]); var m = $('matn'); m.textContent = ''; g.uz.split(/\s+/).forEach(function (w, i) { if (i) m.append(' '); m.append(el('span', w)); }); $('asl').textContent = g.zh; dublChiz(); tugma(); aktiv(); }

  /* ================= yig'ish ================= */
  function yakun() {
    var y = G.filter(tan).length, q = G.length - y; tayyor = null; $('zip').textContent = 'ZIP faylni tayyorlash'; $('zx').textContent = '';
    $('yh').textContent = q ? y + ' ta gap tayyor' : 'Hamma gap yozildi!'; $('yp').textContent = q ? 'Yana ' + q + " ta gap qoldi. Shu holatda ham yuborsa bo'ladi, qolganini keyin yozasiz." : "Endi yozuvlaringizni bitta fayl qilib oling va sizga havolani bergan odamga yuboring.";
    $('yetmas').textContent = q ? 'Yozilmagan gaplar: ' + G.map(function (g, i) { return tan(g) ? 0 : raq(g, i); }).filter(Boolean).join(', ') : ''; sahifa('yakun');
  }
  function faylNom(g) { if (sinov()) return sl(g.kim) + '-' + g.tn + '-' + sl(g.his || 'gap') + '.wav'; if (g.qn) return String(g.qn).padStart(4, '0') + '-' + sl(g.kim) + '.wav'; var u = Math.max(2, String(S.gaplar.length).length); return String(g.n).padStart(u, '0') + '-' + sl(g.kim) + '.wav'; }
  function yasa() {
    var L = G.filter(tan), f = [], m = [], ket = Promise.resolve();
    L.forEach(function (g) { ket = ket.then(function () { var d = tan(g); return dublOl(d.id).then(function (k) {
      var i = Math.max(0, Math.round((d.a - d.t0) * HZ)), j = Math.min(k.x.length, Math.round((d.z - d.t0) * HZ)), x = k.x.slice(i, j), y = Math.min(240, x.length >> 1); for (var q = 0; q < y; q++) { x[q] *= q / y; x[x.length - 1 - q] *= q / y; }   // 5 ms: chetida chiq etmasin
      f.push({ nom: faylNom(g), tana: new Uint8Array(wav(x)) }); var r3 = function (v) { return Math.round(v * 1000) / 1000; };
      var qb = g.qb != null ? g.qb : S.bosh + g.b, y_ = { fayl: faylNom(g), n: g.n, kim: g.kim, uz: g.uz, his: g.his }; if (!sinov()) Object.assign(y_, { raqam: g.qn || 0, b: g.b, o: g.o, joy: r3(g.b + d.a), qismda: r3(qb + d.a), qb: r3(qb), qo: r3(qb + g.o - g.b) });
      m.push(Object.assign(y_, { uzun: r3(x.length / HZ), dubl: D[g.n].indexOf(d) + 1, dubllar: D[g.n].length, nutq: d.nutq, shovqin: d.shovqin, kesik: d.kesik }));
    }); }); });
    return ket.then(function () {
      f.push({ nom: 'royxat.json', tana: new TextEncoder().encode(JSON.stringify({ shakl: 2, turi: S.turi, loyiha: S.loyiha, sahna: S.nom, qism: S.qism, bosh: S.bosh, ism: H.ism, rollar: H.rollar, hz: HZ, izoh: "joy: yozuv sahna videosining nechanchi soniyasida boshlanadi; qismda: butun qismda", sozlama: { shovqin: soz.shov, balandlik: soz.avto, kechikish: soz.kech }, qurilma: navigator.userAgent, yozuvlar: m }, null, 1)) });
      f.push({ nom: 'rozilik.json', tana: new TextEncoder().encode(JSON.stringify(Object.assign({}, H.rozilik, { rollar: H.rollar, turi: S.turi, sahna: S.nom }), null, 1)) });
      return new File([zip(f)], (sinov() ? 'ovoz-sinovi-' + sl(H.ism) + '-' + H.rollar.map(sl).join('-').slice(0, 48) : 'dublyaj-' + sl(S.nom).slice(0, 48) + '-' + sl(H.ism)) + '.zip', { type: 'application/zip' });
    });
  }
  function zipBos() {
    var b = $('zip');
    if (!tayyor) { b.disabled = true; b.textContent = 'Tayyorlanyapti…'; return yasa().then(function (f) { tayyor = f; b.textContent = 'Saqlash yoki yuborish (' + s1(Math.max(.1, f.size / 1048576)) + ' MB)'; }).catch(function () { b.textContent = 'Chiqmadi, qayta bosing'; }).then(function () { b.disabled = false; }); }
    if ((IOS || AND) && !ulashmas && navigator.canShare && navigator.canShare({ files: [tayyor] })) navigator.share({ files: [tayyor] }).catch(function (e) { if (e.name !== 'AbortError') { ulashmas = true; saqla(); } }); else saqla();
  }
  var ulashmas = false;
  function saqla() { U.saqla(tayyor); $('zx').textContent = '«' + tayyor.name + (IOS || AND ? "» telefonga yuklandi. Telegram'da qisqich belgisini bosing, «Fayl» ni tanlang va shu faylni yuboring." : "» yuklanmalar papkasiga saqlandi. Endi uni Telegram'da fayl qilib yuboring."); }

  /* ================= ulash ================= */
  function saqSoz() { return TAY.then(function () { return B.qoy('holat', { id: '_soz', soz: soz }); }).catch(function () { }); }
  $('fayl').onchange = function () { fayllar(this.files); this.value = ''; };
  ['dragover', 'dragenter'].forEach(function (x) { addEventListener(x, function (e) { if ($('kirish').hidden) return; e.preventDefault(); $('tashla').classList.add('ust'); }); });
  addEventListener('dragleave', function (e) { if (!e.relatedTarget) $('tashla').classList.remove('ust'); });
  addEventListener('drop', function (e) { e.preventDefault(); $('tashla').classList.remove('ust'); if (!$('kirish').hidden && e.dataTransfer.files.length) fayllar(e.dataTransfer.files); });
  $('ochl').onclick = function () { if (LOYIHA) kirit(LOYIHA); }; $('yosh1').onchange = $('yosh2').onchange = yoshQoy; $('ruxq').onclick = function () { $('rux').close(); };
  $('uyga').onclick = function () { if (rejim === 'yoz' || band) return; if (!$('studiya').hidden || !$('yakun').hidden) { rolChiz(); sahifa('rol'); } else sahifa('kirish'); };
  V0.ontimeupdate = function () { if (!S) return; var t = V0.currentTime, g = V0.paused ? null : S.gaplar.filter(function (x) { return t >= x.b && t <= x.o; })[0], m = $('v0m'); m.textContent = ''; if (g) { m.style.setProperty('--r', rollar().k[g.kim].rang); m.append(el('b', g.kim + ': '), g.uz); } };
  $('v0b').onclick = function () { if (V0.paused) { if (V0.currentTime < 1.2 || V0.ended) V0.currentTime = 0; V0.play(); } else V0.pause(); };
  V0.onplay = function () { $('v0b').classList.add('yur'); $('v0b').setAttribute('aria-label', "To'xtatish"); }; V0.onpause = V0.onended = function () { $('v0b').classList.remove('yur'); $('v0b').setAttribute('aria-label', "Sahnani ko'rish"); };
  $('ism').oninput = function () { $('rx').textContent = ''; }; $('bosh').onclick = studiyaga;
  $('yoz').onclick = function () { if (rejim === 'yoz') { var t = V.currentTime, g = G[n]; if (t < g.b + .15 || !yozma || yozma.t0 == null) { yozma = null; toxtat(); $('rek').hidden = true; holat('Bekor qilindi.'); tugma(); } else { toxtat(); yakunla(); } } else boshla(); };
  $('aslb').onclick = asli; $('tin').onclick = tingla; $('hammasi').onclick = hammasi; $('old').onclick = function () { ot(n - 1); }; $('key').onclick = function () { ot(n + 1); };
  $('tugat').onclick = yakun; $('zip').onclick = zipBos; $('qayt').onclick = function () { sahifa('studiya'); royxat(); ot(n); }; $('ochir').onclick = function () { ochir(S); };
  $('soz').onclick = function () { var q = $('sozq'); q.hidden = !q.hidden; this.setAttribute('aria-expanded', !q.hidden); };
  function sozQoy() { ['shov', 'avto', 'quloq', 'chiq'].forEach(function (k) { $(k).checked = soz[k]; }); $('kech').value = soz.kech; $('kecho').textContent = soz.kech + ' ms'; }
  ['shov', 'avto', 'quloq', 'chiq'].forEach(function (k) { $(k).onchange = function () { soz[k] = this.checked; saqSoz(); if ((k === 'shov' || k === 'avto') && rejim !== 'yoz') mikYop(); }; });
  $('mik').onchange = function () { soz.mik = this.value; saqSoz(); if (rejim !== 'yoz') mikYop(); }; $('kech').oninput = function () { soz.kech = +this.value; $('kecho').textContent = soz.kech + ' ms'; }; $('kech').onchange = saqSoz;
  addEventListener('keydown', function (e) {
    if ($('studiya').hidden || e.ctrlKey || e.metaKey || e.altKey || /^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName)) return; var k = e.key;
    if (k === ' ') { if (e.target.closest && e.target.closest('button,[role=slider]')) return; e.preventDefault(); $('yoz').click(); }
    else if (k === 'ArrowLeft') $('old').click(); else if (k === 'ArrowRight') $('key').click(); else if (/^a$/i.test(k)) $('aslb').click(); else if (/^k$/i.test(k)) $('tin').click(); else if (k === 'Escape' && rejim) $(rejim === 'yoz' ? 'yoz' : rejim === 'asl' ? 'aslb' : rejim === 'ham' ? 'hammasi' : 'tin').click();
  });
  addEventListener('resize', chiz);
  document.addEventListener('visibilitychange', function () { if (!document.hidden) { if (!$('studiya').hidden) uyg(); return; } V0.pause(); if (rejim === 'yoz') qutqar('Sahifadan chiqib ketdingiz'); else toxtat(); if (!band) mikYop(); });
  addEventListener('beforeunload', function (e) { if (rejim === 'yoz' || ((joyYoq || !B.db) && Object.keys(D).length)) e.preventDefault(); });
  $('ichki').hidden = !ICHKI; $('nus').onclick = $('ruxn').onclick = function () { nusxa(this); };
  (function () { var q = $('toqin'); for (var i = 0; i < 26; i++) { var e = document.createElement('i'), x = i / 25; e.style.setProperty('--b', (.16 + .8 * Math.abs(Math.sin(x * 9.3) * Math.sin(x * 3.1 + .2))).toFixed(2)); e.style.setProperty('--k', ((i * 7 % 11) / 11).toFixed(2)); e.style.animationDelay = -(i * 13 % 17) / 5 + 's'; q.appendChild(e); } })();
  TAY.then(function () { return B.ol('holat', '_soz'); }).then(function (r) { if (r && r.soz) Object.assign(soz, r.soz); }).catch(function () { }).then(function () { sozQoy(); loyihaOl(); return saqChiz(); });
  window.DUBLYAJ = { yasa: yasa, qutqar: qutqar, V: function () { return V; }, holat: function () { return { rejim: rejim, n: n, D: D, H: H, S: S, G: G, band: band }; } };
})();
