/* Firibgarni top: o'yin mantiqi. Serversiz, hech narsa yuborilmaydi. (c) Hakimov B.M. */
(function () {
  'use strict';
  var FT = window.FT, G = FT.G, ic = G.ic, D = document, R = D.documentElement, app = D.getElementById('app');
  var KEY = 'eduhakimov.firibgarni-top', JAMI = 16000, TEZ = 75, OILA = 8, TURLAR = ['havola', 'kod', 'shosh', 'pul', 'shaxs', 'vada', 'fayl', 'ishonch'];
  var ID = {}; FT.V.forEach(function (v) { ID[v.id] = v; });
  /* h: hikoya javoblari, k: ko'nikmalar [to'g'ri, jami], r: tezkor rekord */
  var X = { h: {}, k: {}, r: 0, ovoz: 1 };
  try { var eski = JSON.parse(localStorage.getItem(KEY)) || {}; for (var a in X) if (eski[a] != null && typeof eski[a] === typeof X[a]) X[a] = eski[a]; } catch (e) { /* saqlanmagan */ }
  function saqla() { try { localStorage.setItem(KEY, JSON.stringify(X)); } catch (e) { /* maxfiy rejim */ } }
  var S = FT.S = { k: 'bosh' }, L, til = 'uz', soat = 0, toastT = 0, kutT = 0;
  var kam = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)');

  /* ---------- yordamchilar ---------- */
  function $(q) { return app.querySelector(q); }
  function $$(q) { return [].slice.call(app.querySelectorAll(q)); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function u(k, o) { var s = L.u[k]; if (o) for (var n in o) s = s.replace('{' + n + '}', o[n]); return s; }
  function son(n) { return String(n).replace(/\B(?=(\d{3})+$)/g, '\u00a0'); }
  function toza(s) { return s.replace(/\{[123]:([^}]+)\}/g, '$1'); }
  function aralash(m) { m = m.slice(); for (var i = m.length; i > 1;) { var j = Math.floor(Math.random() * i--), t = m[i]; m[i] = m[j]; m[j] = t; } return m; }
  function V() { return S.r[S.i]; }
  function VT() { return L.v[V().id]; }
  function tor() { return innerWidth < 1000; }
  function siljit(el) { if (el) el.scrollIntoView({ block: 'start', behavior: kam && kam.matches ? 'auto' : 'smooth' }); }

  /* ---------- ovoz ---------- */
  var AC;
  function ton(m) {
    if (!X.ovoz) return;
    try {
      AC = AC || new (window.AudioContext || window.webkitAudioContext)(); if (AC.state === 'suspended') AC.resume();
      m.forEach(function (n) {
        var o = AC.createOscillator(), g = AC.createGain(), t = AC.currentTime + n[1];
        o.type = n[3] || 'sine'; o.frequency.value = n[0]; g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.09, t + 0.015); g.gain.exponentialRampToValueAtTime(0.0001, t + n[2]);
        o.connect(g); g.connect(AC.destination); o.start(t); o.stop(t + n[2] + 0.03);
      });
    } catch (e) { /* ovoz yo'q */ }
  }
  var OV = { keldi: [[880, 0, .12], [1175, .1, .2]], qong: [[660, 0, .18], [550, .2, .18], [660, .55, .18], [550, .75, .18]], ha: [[523, 0, .14], [659, .1, .14], [784, .2, .28]], yoq: [[220, 0, .2, 'triangle'], [165, .16, .34, 'triangle']], topdi: [[988, 0, .09], [1318, .07, .16]], bos: [[420, 0, .05]] };

  /* ---------- matnni bosiladigan bo'laklarga ajratish ---------- */
  function b(m, n) { return '<span class="b"' + (n ? ' data-n="' + n + '"' : '') + '>' + m + '</span>'; }
  function bol(s) {
    return s.split(/(\{[123]:[^}]+\})/).map(function (q) {
      var m = /^\{([123]):([^}]+)\}$/.exec(q); if (m) return b(esc(m[2]), m[1]);
      return (q.match(/.+?(?:[.!?](?=\s)|[。！？]|$)\s*/g) || []).map(function (g) { var t = g.trim(); return t ? (/^\s/.test(g) ? ' ' : '') + b(esc(t)) + (/\s$/.test(g) ? ' ' : '') : g; }).join('');
    }).join('');
  }
  function raqam(s) { var m = /\{([123]):/.exec(s); return m ? m[1] : 0; }

  /* ---------- telefon ekranlari ---------- */
  function avatar(nom) { return '<i class="ava" aria-hidden="true">' + esc(toza(nom).trim().charAt(0).toUpperCase()) + '</i>'; }
  function bolak(k, s, j, tur) {
    var st = ' style="--j:' + j + '"', B = bol(s);
    if (tur === 'call') return '<p class="gap ' + (k === 'o' ? 'men' : 'u') + '"' + st + '>' + B + '</p>';
    if (tur === 'mail' || tur === 'page' || tur === 'push' || tur === 'kamera') {
      if (k === 's') return '<h3' + st + '>' + B + '</h3>';
      if (k === 'f') return '<div class="fayl"' + st + '>' + ic('fayl') + B + '</div>';
      if (k === 'i') return '<div class="maydon"' + st + '>' + B + '<i></i></div>';
      if (k === 'b') return '<button type="button" class="stug" data-a="soxta"' + st + '>' + esc(s) + '</button>';
      return '<p' + st + '>' + B + '</p>';
    }
    if (k === 'l') return '<div class="xb u hav" data-a="havola"' + st + '>' + ic('havola') + B + '</div>';
    if (k === 'f') return '<div class="xb u fl"' + st + '>' + ic('fayl') + B + '</div>';
    if (k === 'd') return '<div class="xb qd"' + st + '>' + ic('video') + B + '</div>';
    if (k === 'v') { var w = ''; for (var i = 0; i < 26; i++) w += '<i style="height:' + (5 + (i * 37 % 17)) + 'px"></i>'; return '<div class="xb u ovz"' + st + '><div class="tolq" aria-hidden="true">' + ic('ong') + w + '</div>' + B + '</div>'; }
    return '<div class="xb ' + (k === 'o' ? 'men' : 'u') + '"' + st + '>' + B + '</div>';
  }
  function ekran() {
    var v = V(), n = S.e, tur = v.e[n][0], kin = v.e[n][1], s = VT().s[n], ich = '';
    for (var j = 0; j < kin.length; j++) if (kin[j] !== 'q') ich += bolak(kin[j], s[j + 2], j, tur);
    var bosh = '<div class="tb">' + avatar(s[0]) + '<div><b>' + bol(s[0]) + '</b><small>' + bol(s[1]) + '</small></div></div>';
    if (tur === 'sms' || tur === 'chat') return bosh + '<div class="suh ' + tur + '">' + ich + '</div>';
    if (tur === 'mail') return bosh + '<div class="xat">' + ich + '</div>';
    if (tur === 'call') return '<div class="qong"><div class="tb k">' + avatar(s[0]) + '<b>' + bol(s[0]) + '</b><small>' + bol(s[1]) + '</small><span class="puls" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span></div><div class="gaplar">' + ich + '</div></div>';
    if (tur === 'push') return '<div class="bild"><div class="bk1">' + ic('qulf') + '<b>' + bol(s[0]) + '</b><small>' + bol(s[1]) + '</small></div>' + ich + '</div>';
    if (tur === 'kamera') return '<div class="kam"><div class="taxta"><b class="tp" aria-hidden="true">P</b><h3>' + bol(s[0]) + '</h3><p>' + bol(s[1]) + '</p><div class="man">' + ich + '</div><div class="yop" data-a="havola"><span class="b" data-n="' + raqam(s[3]) + '" aria-label="' + esc(toza(s[3])) + '">' + G.qr() + '</span></div></div><span class="ram" aria-hidden="true"></span></div>';
    return '<div class="url">' + ic('havola') + '<span>' + bol(s[0]) + '</span></div><div class="sah t-' + v.id + '"><h3>' + bol(s[1]) + '</h3>' + ich + '</div>';
  }
  function qulf() {
    var v = V(), s = VT().s[0], tur = v.e[0][0];
    if (tur === 'call') return '<div class="ql jir"><div class="tb k"><span class="halqa" aria-hidden="true"></span>' + avatar(s[0]) + '<b>' + esc(toza(s[0])) + '</b><small>' + esc(toza(s[1])) + '</small></div><p>' + u('qong') + '</p><button type="button" class="kot" data-a="och" aria-label="' + u('kot') + '">' + ic('tel') + '</button></div>';
    return '<div class="ql"><time>' + v.t + '</time><button type="button" class="xabarcha" data-a="och"><span class="xi">' + ic(tur === 'mail' ? 'xat' : tur === 'push' ? 'qong' : 'chat') + '</span><span><b>' + esc(toza(s[0])) + '</b><span>' + (tur === 'mail' ? esc(toza(s[2])) : u('yangi')) + '</span></span></button></div>';
  }
  function telefon(jonli) {
    var t = $('.tel'), e = $('.ekr'), v = V(), q = S.b === 'qulf';
    t.className = 'tel tk' + v.kim + (jonli ? ' jonli' : '') + ' b-' + S.b;
    e.innerHTML = q ? qulf() : ekran(); e.scrollTop = 0; $('.tel-v').textContent = v.t;
    var tb = $('.tablar'), kop = v.e.length > 1 && !q && S.m !== 'tez'; tb.hidden = !kop;
    if (kop) tb.innerHTML = v.e.map(function (_, i) { return '<button type="button" data-a="ekran" data-i="' + i + '" aria-pressed="' + (i === S.e) + '">' + u('ekr')[i] + '</button>'; }).join('');
    belgila();
  }
  function belgila() {
    var ov = S.b === 'ov', x = S.b === 'xulosa', al = V().a;
    $$('.ekr .b').forEach(function (e) {
      var n = +e.getAttribute('data-n'); e.classList.remove('top', 'qol', 'yash', 'ish');
      if (ov) { e.setAttribute('role', 'button'); e.tabIndex = 0; } else { e.removeAttribute('role'); e.removeAttribute('tabindex'); }
      if (!n) return;
      if (S.t[n]) e.classList.add(!al ? 'yash' : S.t[n] === 1 ? 'top' : 'qol'); else if (x) e.classList.add('qol');
      if (ov && S.ish === n && !S.t[n]) e.classList.add('ish');
    });
  }

  /* ---------- sahna ---------- */
  function sahna() {
    var v = V();
    if (S.m === 'oila') app.setAttribute('data-katta', ''); else app.removeAttribute('data-katta');
    app.innerHTML = '<section class="sahna r-' + S.m + '">' + G.manzara(v.kim) + '<h1 class="yk">' + u('nom') + '</h1>' +
      '<aside class="chapu"></aside><div class="orta"><div class="tel"><div class="tel-t"><span class="tel-v"></span><i></i><span class="sig" aria-hidden="true"><i></i><i></i><i></i></span></div><div class="ekr" tabindex="0" role="region" aria-label="' + esc(u('telefoni', { n: L.u.kim[v.kim] })) + '"></div><div class="muhr" hidden></div></div><div class="tablar" hidden></div></div>' +
      '<div class="ongu" tabindex="-1"></div><div class="amal"></div></section><div class="toast" role="status" aria-live="polite"></div>';
    chapu(); telefon(false); panel(); if (S.m === 'tez') sur();
  }
  function chapu() {
    var v = V(), t = VT(), kes = '';
    if (S.m !== 'tez') for (var i = 0; i < S.r.length; i++) kes += '<i class="' + (S.n[i] ? (S.n[i].ok ? 'ha' : 'yo') : i === S.i ? 'hoz' : '') + '"></i>';
    $('.chapu').innerHTML = '<div class="kimc">' + G.portret(v.kim) + '<div><b>' + u('telefoni', { n: L.u.kim[v.kim] }) + '</b><small>' + L.u.kimT[v.kim] + '</small></div></div><p class="hol">' + t.c + '</p>' +
      (S.m === 'tez' ? '' : '<div class="yol"><span>' + u('vaz', { i: S.i + 1, n: S.r.length }) + '</span><div class="kes" aria-hidden="true">' + kes + '</div></div>') +
      (S.m === 'hik' ? '<div class="jam"><span>' + u('jam') + '</span><b>' + son(jamg()) + '</b><small>' + u('som') + '</small><div class="jb" aria-hidden="true"><i style="width:' + jamg() / JAMI * 100 + '%"></i></div></div>' : S.m === 'tez' ? '' : '<div class="jam"><span>' + u('ochko') + '</span><b>' + S.o + '</b></div>');
  }
  function jamg() { var j = JAMI; for (var k in X.h) if (ID[k] && ID[k].a && !X.h[k]) j -= ID[k].z; return j; }
  function hukmTug() { return '<button type="button" class="tug ald" data-a="hukm" data-v="1">' + ic('x') + u('ald') + '</button><button type="button" class="tug haq" data-a="hukm" data-v="0">' + ic('ok') + u('haq') + '</button>'; }
  function xulosaNomi() { return u(V().a ? (S.jav ? 'ad1' : 'ad0') : (S.jav ? 'ha1' : 'ha0')); }
  function panel() {
    var p = $('.ongu'), v = V(), t = VT(), h, am, yor = '<p class="yor ' + (S.jav ? 'ha' : 'yo') + '">' + u(S.jav ? 'togri' : 'xato') + '</p>';
    p.className = 'ongu p-' + S.b;
    var keyT = '<button type="button" class="tug asos" data-a="keyin">' + u(S.i + 1 < S.r.length && !(S.m === 'tez' && S.qol <= 0) ? 'keyin' : 'tugat') + ic('ong') + '</button>';
    if (S.m === 'tez') {
      h = '<div class="tz"><div class="hal"><svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="52"/><circle class="yur" cx="60" cy="60" r="52" pathLength="100"/></svg><b id="sek"></b></div><dl><div><dt>' + u('ochko') + '</dt><dd>' + S.o + '</dd></div><div><dt>' + u('ket') + '</dt><dd>' + S.ket + '</dd></div></dl></div>' +
        (S.b === 'xulosa' ? '<div class="fik ' + (S.jav ? 'ha' : 'yo') + '"><b>' + xulosaNomi() + '</b><p>' + t.y + '</p></div>' : '<p class="surt">' + u('surT') + '</p>');
      am = S.b === 'xulosa' ? keyT : hukmTug();
    } else if (S.b === 'qulf') {
      var call = v.e[0][0] === 'call';
      h = '<h2>' + u(call ? 'qong' : 'yangi') + '</h2>' + (S.m === 'oila' ? uch() : '<p class="iz">' + u('savT') + '</p>');
      am = '<button type="button" class="tug asos" data-a="och">' + ic(call ? 'tel' : 'chat') + u(call ? 'kot' : 'och') + '</button>';
    } else if (S.b === 'kor') {
      h = '<h2>' + u('sav') + '</h2>' + (S.m === 'oila' ? uch() : '<p class="iz">' + u('savT') + '</p>'); am = hukmTug();
    } else if (S.b === 'ov') {
      h = yor + '<h2>' + u('ov') + '</h2><p class="iz">' + u('ovT') + '</p><p class="san">' + u('top', { i: topilgan(), n: 3 }) + '</p>' + belgilar(false);
      am = '<button type="button" class="tug" data-a="ishora">' + ic('chiroq') + u('maslahat') + '</button><button type="button" class="tug" data-a="hammasi">' + u('korsat') + '</button>';
    } else {
      h = yor + '<h2>' + xulosaNomi() + '</h2><p class="mohi">' + t.y + '</p><h3>' + u(v.a ? 'belA' : 'belH') + '</h3>' + belgilar(true) + '<div class="nima"><h3>' + u('nima') + '</h3><p>' + t.q + '</p></div>'; am = keyT;
    }
    p.innerHTML = h; $('.amal').innerHTML = am; soatYoz();
  }
  function uch() { return '<div class="uch"><h3>' + u('uchS') + '</h3>' + L.u.uch.map(function (s, i) { return '<label><input type="checkbox" data-u="' + i + '"' + (S.uch[i] ? ' checked' : '') + '><span>' + s + '</span></label>'; }).join('') + '</div>'; }
  function topilgan() { return [1, 2, 3].filter(function (n) { return S.t[n]; }).length; }
  function belgilar(ham) {
    var v = V(), t = VT();
    return '<ol class="blg">' + [1, 2, 3].map(function (n) {
      if (!ham && !S.t[n]) return '<li class="bosh"><i>' + n + '</i><span></span></li>';
      return '<li class="' + (!v.a ? 'yash' : S.t[n] === 1 ? 'top' : 'qol') + '" data-bn="' + n + '"><i>' + n + '</i><div>' + (v.a ? '<b>' + L.k[v.b[n - 1]][0] + '</b>' : '') + '<p>' + t.x[n - 1] + '</p></div></li>';
    }).join('') + '</ol>';
  }
  function toast(s, cls) { var t = $('.toast'); if (!t) return; t.textContent = s; t.className = 'toast on ' + (cls || ''); clearTimeout(toastT); toastT = setTimeout(function () { t.className = 'toast'; }, 2600 + s.length * 28); }
  function muhr() { var m = $('.muhr'), v = V(); m.hidden = false; m.className = 'muhr ' + (v.a ? 'yo' : 'ha'); m.innerHTML = (v.a ? G.qarmoq : '') + '<b>' + u(v.a ? 'ald' : 'haq') + '</b>'; clearTimeout(kutT); kutT = setTimeout(function () { m.hidden = true; }, 1500); }

  /* ---------- yurish ---------- */
  function yangi() {
    var tur = V().e[0][0]; S.t = {}; S.e = 0; S.ish = 0; S.jav = null; S.uch = {};
    S.b = S.m === 'tez' || tur === 'page' || tur === 'kamera' ? 'kor' : 'qulf';
    sahna(); telefon(true); scrollTo(0, 0); ton(tur === 'call' && S.b === 'qulf' ? OV.qong : OV.keldi);
  }
  function boshla(m, kim) {
    clearInterval(soat); clearTimeout(kutT);
    S = FT.S = { k: 'oyin', m: m, kim: kim, i: 0, o: 0, ket: 0, n: [], kn: {}, qol: TEZ };
    if (m === 'hik') S.r = FT.V.filter(function (v) { return v.kim === kim; });
    else if (m === 'oila') { var A = aralash(FT.V); S.r = aralash(A.filter(function (v) { return v.a; }).slice(0, OILA / 2).concat(A.filter(function (v) { return !v.a; }).slice(0, OILA / 2))); }
    else S.r = aralash(FT.V);
    kir(); yangi(); ustki();
    /* vaqt faqat qaror kutilayotganda yuradi: izohni o'qishga shoshiltirmaydi */
    if (m === 'tez') { var o = performance.now(); soat = setInterval(function () { var h = performance.now(), d = (h - o) / 1000; o = h; if (S.b !== 'kor' || D.hidden || d > 1.5) return; S.qol -= d; if (S.qol <= 0) { S.qol = 0; yakunla(); } else soatYoz(); }, 100); }
  }
  function soatYoz() { var s = $('#sek'); if (!s) return; s.textContent = Math.ceil(S.qol); $('.yur').style.strokeDashoffset = 100 - S.qol / TEZ * 100; $('.hal').classList.toggle('oz', S.qol < 15); }
  function kon(t, ok) { [S.kn, X.k].forEach(function (o) { var q = o[t] || (o[t] = [0, 0]); q[0] += ok ? 1 : 0; q[1]++; }); }
  function hukm(a) {
    if (S.b !== 'kor') return; var v = V(), ok = a === v.a; S.jav = ok; ton(ok ? OV.ha : OV.yoq);
    S.n[S.i] = { id: v.id, ok: ok };
    if (S.m === 'tez') {
      if (ok) { S.ket++; S.o += 10 * Math.min(S.ket, 5); } else { S.ket = 0; S.qol = Math.max(0, S.qol - 5); }
      if (v.a) v.b.forEach(function (t) { kon(t, ok); }); else kon('ishonch', ok);
      S.t = { 1: 1, 2: 1, 3: 1 }; S.b = 'xulosa';
    } else {
      if (ok) S.o += 100;
      if (S.m === 'hik') X.h[v.id] = ok ? 1 : 0;
      if (v.a) S.b = 'ov'; else { kon('ishonch', ok); S.t = { 1: 1, 2: 1, 3: 1 }; S.b = 'xulosa'; }
    }
    saqla(); chapu(); telefon(false); panel(); muhr(); $('.ongu').focus({ preventScroll: true });
    if (S.b === 'xulosa' && S.m !== 'tez') oqit(900); else if (S.b === 'ov' && tor() && $('.tel').getBoundingClientRect().top < 60) siljit($('.orta'));
  }
  function oqit(ms) { var b0 = S.i; if (tor()) setTimeout(function () { if (S.k === 'oyin' && S.b === 'xulosa' && S.i === b0) siljit($('.ongu')); }, ms); }
  function bosdi(e) {
    var n = +e.getAttribute('data-n');
    if (!n) { S.o = Math.max(0, S.o - 5); ton(OV.bos); toast(u('yoq')); e.classList.remove('silk'); void e.offsetWidth; e.classList.add('silk'); return; }
    if (S.t[n]) return; S.t[n] = 1; S.o += 20; S.ish = 0; ton(OV.topdi);
    if (topilgan() === 3) { ovTugat(); return; }
    belgila(); chapu(); panel(); if (tor()) toast(VT().x[n - 1], 'top');
  }
  function ovTugat() {
    if (S.b !== 'ov') return;
    for (var n = 1; n < 4; n++) { kon(V().b[n - 1], S.jav && S.t[n] === 1); if (!S.t[n]) S.t[n] = 2; }
    S.b = 'xulosa'; $('.toast').className = 'toast'; saqla(); chapu(); telefon(false); panel(); $('.ongu').focus({ preventScroll: true }); oqit(500);
  }
  function ishora() {
    var n = [1, 2, 3].filter(function (x) { return !S.t[x]; })[0], s = VT().s, i = 0; if (!n) return;
    for (; i < s.length - 1; i++) if (JSON.stringify(s[i]).indexOf('{' + n + ':') >= 0) break;
    S.ish = n; if (i !== S.e) { S.e = i; telefon(false); } else belgila();
    var e = $('.ekr .b[data-n="' + n + '"]'); if (e) { e.scrollIntoView({ block: 'center' }); e.focus({ preventScroll: true }); }
  }
  function keyin() { if (S.b !== 'xulosa') return; clearTimeout(kutT); if (S.i + 1 < S.r.length && !(S.m === 'tez' && S.qol <= 0)) { S.i++; yangi(); } else yakunla(); }
  function yakunla() { clearInterval(soat); if (S.m === 'tez' && S.o > X.r) X.r = S.o; saqla(); S.k = 'yakun'; chiz(); scrollTo(0, 0); }

  /* tezkor rejimda telefonni surish */
  function sur() {
    var t = $('.tel'), x0 = 0, y0 = 0, on = 0, dx = 0;
    t.addEventListener('pointerdown', function (e) { if (S.b !== 'kor') return; on = 1; x0 = e.clientX; y0 = e.clientY; dx = 0; });
    t.addEventListener('pointermove', function (e) {
      if (!on) return; dx = e.clientX - x0;
      if (on === 1) { if (Math.abs(e.clientY - y0) > 12 && Math.abs(e.clientY - y0) > Math.abs(dx)) { on = 0; return; } if (Math.abs(dx) < 8) return; on = 2; try { t.setPointerCapture(e.pointerId); } catch (q) { /* */ } }
      t.style.transition = 'none'; t.style.transform = 'translateX(' + dx + 'px) rotate(' + dx / 28 + 'deg)'; t.setAttribute('data-sur', dx < -40 ? 'a' : dx > 40 ? 'h' : '');
    });
    function qoy(e) { if (!on) return; var h = on === 2 && e.type === 'pointerup' && Math.abs(dx) > 90; on = 0; t.style.transition = ''; t.style.transform = ''; t.removeAttribute('data-sur'); if (h) hukm(dx < 0 ? 1 : 0); }
    t.addEventListener('pointerup', qoy); t.addEventListener('pointercancel', qoy);
  }

  /* ---------- bosh ekran ---------- */
  function bobHol(k) { return FT.V.filter(function (v) { return v.kim === k; }).map(function (v) { return v.id in X.h ? (X.h[v.id] ? 'ha' : 'yo') : ''; }); }
  function bosh() {
    app.removeAttribute('data-katta');
    var boblar = [0, 1, 2, 3].map(function (k) {
      var h = bobHol(k), n = h.filter(Boolean).length;
      return '<button type="button" class="odam" data-a="bob" data-k="' + k + '">' + G.portret(k) + '<span class="on"><b>' + L.u.kim[k] + '</b><small>' + L.u.kimT[k] + '</small></span><span class="nuq" role="img" aria-label="' + u('bob', { n: n }) + '">' + h.map(function (c) { return '<i class="' + c + '"></i>'; }).join('') + '</span></button>';
    }).join('');
    var bor = Object.keys(X.h).length, xb = function (id, i) { return esc(toza(L.v[id].s[0][i])); };
    app.innerHTML = '<section class="hero">' + G.manzara(3) + '<div class="ht"><h1>' + u('sar') + '</h1><p>' + u('kir') + '</p><div class="hb"><button type="button" class="tug asos" data-a="davom">' + u(bor && bor < FT.V.length ? 'davom' : 'boshla') + ic('ong') + '</button><button type="button" class="tug" data-a="royxat">' + ic('royxat') + u('royxat') + '</button></div></div>' +
      '<div class="hs" aria-hidden="true"><div class="ilm">' + G.qarmoq + '<div class="xb u">' + xb('j-yutuq', 2) + '</div></div><div class="hx a">' + G.portret(0) + '<div class="xb men">' + xb('s-qizi', 3) + '</div></div><div class="hx c">' + G.portret(2) + '<div class="xb u">' + xb('s-qizi', 4) + '</div></div></div></section>' +
      '<section class="rej"><h2>' + u('rejim') + '</h2><div class="hik"><div class="hikt"><h3>' + ic('kitob') + u('hik') + '</h3><p>' + u('hikT') + '</p></div><div class="odamlar">' + boblar + '</div></div><div class="ikki">' +
      '<button type="button" class="rj tez" data-a="tez"><span class="ri">' + ic('soat') + '</span><span><b>' + u('tez') + '</b><span>' + u('tezT') + '</span>' + (X.r ? '<em>' + u('rekord', { n: X.r }) + '</em>' : '') + '</span></button>' +
      '<button type="button" class="rj oil" data-a="oila"><span class="ri">' + ic('oila') + '</span><span><b>' + u('oila') + '</b><span>' + u('oilaT') + '</span></span></button></div></section>' +
      '<section class="yetti"><div class="yb"><h2>' + u('beS') + '</h2><p>' + u('beT') + '</p></div><ul>' + TURLAR.slice(0, 7).map(function (t) { return '<li>' + ic(t) + '<div><b>' + L.k[t][0] + '</b><p>' + L.k[t][1] + '</p></div></li>'; }).join('') + '</ul></section>' + aloqa() + '<p class="hech">' + u('hech') + '</p>';
  }
  var RQ = ['102', '1102', '18-00'];
  function aloqa() {
    return '<section class="alo"><div class="alb"><h2>' + u('bos') + '</h2><ol>' + L.u.bosQ.map(function (s) { return '<li>' + s + '</li>'; }).join('') + '</ol></div><div class="alq"><h2>' + u('qay') + '</h2><dl>' + RQ.map(function (n, i) { return '<div><dt>' + n + '</dt><dd>' + L.u.qayQ[i] + '</dd></div>'; }).join('') + '</dl><p>' + u('man') + ' <a href="https://gov.uz/oz/iiv/pages/ishonch-telefoni-reglamenti">' + L.u.manB[0] + '</a>, <a href="https://cbu.uz/uz/press_center/releases/4911201/">' + L.u.manB[1] + '</a>.</p></div></section>';
  }
  function zaiflar(o) { return TURLAR.filter(function (t) { return o[t] && o[t][1] && o[t][0] / o[t][1] < 0.75; }).sort(function (p, q) { return o[p][0] / o[p][1] - o[q][0] / o[q][1]; }); }
  function qogoz() {
    var z = zaiflar(S.k === 'yakun' ? S.kn : X.k);
    return '<section class="qogoz"><h2>' + u('qog') + '</h2><p>' + u('qogT') + '</p><ul>' + L.r.map(function (r) { var y = z.indexOf(r[0]) >= 0; return '<li' + (y ? ' class="yul"' : '') + '><i></i><span>' + r[1] + '</span>' + (y ? ic('yulduz') : '') + '</li>'; }).join('') + '<li><i></i><span>' + u('soz') + '</span></li></ul><p class="chiz">' + u('bankR') + '<u></u></p><h3>' + u('bos') + '</h3><ol>' + L.u.bosQ.map(function (s) { return '<li>' + s + '</li>'; }).join('') + '</ol><div class="tl">' + RQ.map(function (n, i) { return '<p><b>' + n + '</b> ' + L.u.qayQ[i] + '</p>'; }).join('') + '</div><p class="mn">' + u('man') + ' eduhakimov.github.io/firibgarni-top</p></section>';
  }
  function chopTug() { return '<button type="button" class="tug asos" data-a="chop">' + ic('chop') + u('chop') + '</button>'; }
  function royxat() { app.removeAttribute('data-katta'); app.innerHTML = '<div class="tor"><h1 class="yk">' + u('royxat') + '</h1>' + qogoz() + '<div class="hb orta1">' + chopTug() + '<button type="button" class="tug" data-a="uy">' + u('yopish') + '</button></div></div>'; }
  function yakun() {
    var j = S.n.filter(Boolean), n = j.length, i = j.filter(function (x) { return x.ok; }).length, f = n ? i / n : 0, z = zaiflar(S.kn);
    var bor = TURLAR.filter(function (t) { return S.kn[t]; }), keyB = S.m === 'hik' && S.kim < 3;
    app.innerHTML = '<div class="tor yak"><section class="nat">' + (S.m === 'hik' ? G.portret(S.kim) : '<span class="ri">' + ic(S.m === 'tez' ? 'soat' : 'oila') + '</span>') + '<div><h1>' + L.u.yakB[f >= 0.85 ? 2 : f >= 0.6 ? 1 : 0] + '</h1><p>' + u('yakT', { n: n, i: i }) + (S.m === 'hik' ? ' ' + u('qoldi', { i: son(jamg()), n: son(JAMI) }) : '') + '</p><p class="ball">' + u('ochko') + ' <b>' + S.o + '</b>' + (S.m === 'tez' ? ' <span>' + u('rekord', { n: X.r }) + '</span>' : '') + '</p></div></section>' +
      '<div class="hb">' + (keyB ? '<button type="button" class="tug asos" data-a="bob" data-k="' + (S.kim + 1) + '">' + L.u.kim[S.kim + 1] + ic('ong') + '</button>' : '') + '<button type="button" class="tug" data-a="qayta">' + u('qayta') + '</button><button type="button" class="tug" data-a="uy">' + u('yopish') + '</button></div>' +
      (n ? '<section class="kons"><div><h2>' + u('kons') + '</h2><ul>' + bor.map(function (t) { var q = S.kn[t]; return '<li class="' + (z.indexOf(t) >= 0 ? 'yo' : 'ha') + '">' + ic(t) + '<span>' + L.k[t][0] + '</span><b>' + q[0] + ' / ' + q[1] + '</b><div class="us" aria-hidden="true"><i style="width:' + Math.max(4, q[0] / q[1] * 100) + '%"></i></div></li>'; }).join('') + '</ul></div>' +
      '<div class="zf"><h2>' + u('zaif') + '</h2>' + (z.length ? '<ul>' + z.slice(0, 3).map(function (t) { return '<li>' + ic(t) + '<div><b>' + L.k[t][0] + '</b><p>' + L.k[t][1] + '</p></div></li>'; }).join('') + '</ul>' : '<p>' + u('zaifY') + '</p>') + '</div></section>' : '') + qogoz() + '<div class="hb orta1">' + chopTug() + '</div></div>';
  }

  /* ---------- umumiy ---------- */
  function ustki() {
    var o = D.getElementById('ovoz'), c = D.getElementById('chiq'), d = D.querySelector('meta[name=description]');
    o.innerHTML = ic(X.ovoz ? 'ovoz' : 'jim'); o.title = u(X.ovoz ? 'ov1' : 'ov0'); o.setAttribute('aria-label', o.title);
    c.hidden = S.k === 'bosh'; c.innerHTML = ic('chap'); c.title = u(S.k === 'oyin' ? 'chiq' : 'yopish'); c.setAttribute('aria-label', c.title);
    D.getElementById('nom').textContent = u('nom'); D.title = u('nom') + ' | Eduhakimov'; if (d) d.content = u('tavsif');
    R.classList.toggle('ft-oyin', S.k === 'oyin');
  }
  function chiz() { if (!L) return; if (S.k === 'bosh') bosh(); else if (S.k === 'oyin') sahna(); else if (S.k === 'yakun') yakun(); else royxat(); ustki(); }
  function kir() { try { if (!history.state || !history.state.ft) history.pushState({ ft: 1 }, ''); } catch (e) { /* */ } }
  function uyga() { clearInterval(soat); clearTimeout(kutT); S = FT.S = { k: 'bosh' }; chiz(); scrollTo(0, 0); }
  window.addEventListener('popstate', function () { if (S.k !== 'bosh') uyga(); });
  function uy() { try { if (history.state && history.state.ft) { history.back(); return; } } catch (e) { /* */ } uyga(); }
  D.getElementById('chiq').addEventListener('click', uy);
  D.getElementById('ovoz').addEventListener('click', function () { if (!L) return; X.ovoz = X.ovoz ? 0 : 1; saqla(); ustki(); ton(OV.topdi); });
  var AMAL = {
    davom: function () { for (var k = 0; k < 4; k++) if (bobHol(k).indexOf('') >= 0) { boshla('hik', k); return; } X.h = {}; saqla(); boshla('hik', 0); },
    bob: function (e) { boshla('hik', +e.getAttribute('data-k')); }, tez: function () { boshla('tez'); }, oila: function () { boshla('oila'); },
    qayta: function () { boshla(S.m, S.kim); }, uy: uy, royxat: function () { S = FT.S = { k: 'royxat' }; kir(); chiz(); scrollTo(0, 0); },
    och: function () { if (S.b !== 'qulf') return; S.b = 'kor'; ton(OV.bos); telefon(true); panel(); },
    hukm: function (e) { hukm(+e.getAttribute('data-v')); }, keyin: keyin, ishora: ishora, hammasi: ovTugat,
    ekran: function (e) { S.e = +e.getAttribute('data-i'); telefon(false); var q = $('.tablar [aria-pressed=true]'); if (q) q.focus(); },
    havola: function () { if (S.b !== 'kor') return; if (S.m !== 'tez' && V().e.length > S.e + 1) { S.e++; telefon(true); } else toast(u('oynT')); },
    soxta: function () { if (S.b === 'kor') toast(u('oynT')); }, chop: function () { window.print(); }
  };
  app.addEventListener('click', function (e) {
    var g = e.target.closest('.b'); if (g && S.b === 'ov') { bosdi(g); return; }
    var t = e.target.closest('[data-a]'); if (t) AMAL[t.getAttribute('data-a')](t);
  });
  app.addEventListener('change', function (e) { var n = e.target.getAttribute('data-u'); if (n) S.uch[n] = e.target.checked; });
  app.addEventListener('pointerover', function (e) { var l = e.target.closest && e.target.closest('[data-bn]'); $$('.b.fok').forEach(function (x) { x.classList.remove('fok'); }); if (l) $$('.ekr .b[data-n="' + l.getAttribute('data-bn') + '"]').forEach(function (x) { x.classList.add('fok'); }); });
  D.addEventListener('keydown', function (e) {
    if (S.k !== 'oyin' || e.ctrlKey || e.metaKey || e.altKey) return; var T = e.target.closest ? e.target : D.body, g = T.closest('.b[role=button]');
    if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); bosdi(g); }
    else if (S.b === 'kor' && e.key === 'ArrowLeft') { e.preventDefault(); hukm(1); } else if (S.b === 'kor' && e.key === 'ArrowRight') { e.preventDefault(); hukm(0); }
    else if (e.key === 'Enter' && !e.repeat && !T.closest('button,a,input')) { if (S.b === 'xulosa') { e.preventDefault(); keyin(); } else if (S.b === 'qulf') { e.preventDefault(); AMAL.och(); } }
  });

  /* til fayli faqat kerak bo'lganda yuklanadi */
  function tilga(l) {
    til = l; if (FT.TIL[l]) { L = FT.TIL[l]; chiz(); return; }
    var s = D.createElement('script'); s.src = 'til/' + l + '.js?v=1'; s.onload = function () { if (til === l && FT.TIL[l]) { L = FT.TIL[l]; chiz(); } };
    s.onerror = function () { s.remove(); if (L) toast(u('yukX')); else if (l !== 'uz') tilga('uz'); else app.innerHTML = '<p class="hech">Matn yuklanmadi. Internetni tekshiring va sahifani yangilang.</p>'; };
    D.head.appendChild(s);
  }
  tilga(window.I18N ? window.I18N.lang() : 'uz'); if (window.I18N) window.I18N.on(tilga);
})();
