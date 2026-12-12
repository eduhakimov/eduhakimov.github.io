/* eduhakimov.github.io: to'rt fasl fon animatsiyasi.
   Mavjud fon (to'r va yog'du) ustiga shaffof canvas qo'yiladi: qishda qor, bahorda gul barglari,
   yozda yaltiroq zarralar, kuzda xazon. Sarlavhadagi tugma orqali o'chirib-yoqiladi, fasl va
   zichlik tanlanadi. Tanlov localStorage'da (eduhakimov.fasl) saqlanadi. mavzu.js yuklaydi. */
(function () {
  'use strict';
  if (window.__ehFasl) { return; } window.__ehFasl = 1;

  var KEY = 'eduhakimov.fasl', root = document.documentElement;
  var FASLLAR = ['qish', 'bahor', 'yoz', 'kuz'];
  var kam = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var S = { on: !kam, fasl: 'avto', kuch: 2 };
  try {
    var o = JSON.parse(localStorage.getItem(KEY) || 'null');
    if (o && typeof o === 'object') {
      if (typeof o.on === 'boolean') { S.on = o.on; }
      if (o.fasl === 'avto' || FASLLAR.indexOf(o.fasl) >= 0) { S.fasl = o.fasl; }
      if (o.kuch === 1 || o.kuch === 2 || o.kuch === 3) { S.kuch = o.kuch; }
    }
  } catch (e) { /* saqlanmagan */ }
  function saqla() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* */ } }

  function avto() { var m = new Date().getMonth(); return m < 2 || m === 11 ? 'qish' : m < 5 ? 'bahor' : m < 8 ? 'yoz' : 'kuz'; }
  function joriy() { return S.fasl === 'avto' ? avto() : S.fasl; }
  function qorongi() {
    var a = root.getAttribute('data-theme');
    if (a) { return a === 'dark'; }
    return !!(window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches);
  }

  /* ---------- matnlar ---------- */
  var TX = {
    uz: { t: 'Fasl animatsiyasi', on: 'Animatsiya', f: 'Fasl', k: 'Zichlik', avto: 'Avto', qish: 'Qish', bahor: 'Bahor', yoz: 'Yoz', kuz: 'Kuz', k1: 'Kam', k2: "O'rta", k3: "Ko'p", n: 'Avto: hozirgi oyga qarab tanlanadi' },
    en: { t: 'Season animation', on: 'Animation', f: 'Season', k: 'Density', avto: 'Auto', qish: 'Winter', bahor: 'Spring', yoz: 'Summer', kuz: 'Autumn', k1: 'Light', k2: 'Medium', k3: 'Heavy', n: 'Auto follows the current month' },
    ru: { t: 'Анимация сезона', on: 'Анимация', f: 'Сезон', k: 'Плотность', avto: 'Авто', qish: 'Зима', bahor: 'Весна', yoz: 'Лето', kuz: 'Осень', k1: 'Мало', k2: 'Средне', k3: 'Много', n: 'Авто: по текущему месяцу' },
    zh: { t: '季节动画', on: '动画', f: '季节', k: '密度', avto: '自动', qish: '冬', bahor: '春', yoz: '夏', kuz: '秋', k1: '少', k2: '中', k3: '多', n: '自动：按当前月份选择' }
  };
  function tx(k) { var l = (window.I18N && window.I18N.lang) ? window.I18N.lang() : 'uz'; return (TX[l] || TX.uz)[k]; }

  var IK = {
    qish: '<path d="M12 2v20M3.3 7l17.4 10M20.7 7 3.3 17"/><path d="m9.5 4 2.5 2.5L14.5 4M9.5 20l2.5-2.5 2.5 2.5"/>',
    bahor: '<circle cx="12" cy="12" r="2.2"/><circle cx="12" cy="6.6" r="3"/><circle cx="17.1" cy="10.3" r="3"/><circle cx="15.2" cy="16.4" r="3"/><circle cx="8.8" cy="16.4" r="3"/><circle cx="6.9" cy="10.3" r="3"/>',
    yoz: '<path d="m11 3 2 5.6L18.5 11 13 13.1 11 19l-2-5.9L3.5 11 9 8.6z"/><path d="M19 15v5M16.5 17.5h5"/>',
    kuz: '<path d="M5 19C5 11 10 5 20 5c0 10-6 15-14 15"/><path d="m5 19 8-8"/>'
  };
  function ikon(f) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + IK[f] + '</svg>'; }

  /* ---------- zarra rasmlari (bir marta chiziladi, keyin faqat ko'chiriladi) ---------- */
  function tuval(w, h) { var c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
  function nuqta(ranglar, o) {
    var c = tuval(o, o), x = c.getContext('2d'), g = x.createRadialGradient(o / 2, o / 2, 0, o / 2, o / 2, o / 2);
    for (var i = 0; i < ranglar.length; i++) { g.addColorStop(ranglar[i][0], ranglar[i][1]); }
    x.fillStyle = g; x.fillRect(0, 0, o, o); return c;
  }
  function qorgul(rang) {
    var o = 64, c = tuval(o, o), x = c.getContext('2d'); x.translate(o / 2, o / 2);
    x.strokeStyle = rang; x.lineWidth = 2.4; x.lineCap = 'round';
    for (var i = 0; i < 6; i++) {
      x.rotate(Math.PI / 3); x.beginPath(); x.moveTo(0, 0); x.lineTo(0, -27);
      x.moveTo(0, -13); x.lineTo(-6, -19); x.moveTo(0, -13); x.lineTo(6, -19);
      x.moveTo(0, -21); x.lineTo(-4, -25); x.moveTo(0, -21); x.lineTo(4, -25); x.stroke();
    }
    return c;
  }
  function gulbarg(a, b) {
    var o = 64, r = 26, c = tuval(o, o), x = c.getContext('2d'); x.translate(o / 2, o / 2);
    var g = x.createLinearGradient(0, -r, 0, r); g.addColorStop(0, a); g.addColorStop(1, b);
    x.fillStyle = g; x.beginPath(); x.moveTo(0, -r);
    x.bezierCurveTo(r * 0.95, -r * 0.65, r * 0.75, r * 0.7, 0, r);
    x.bezierCurveTo(-r * 0.75, r * 0.7, -r * 0.95, -r * 0.65, 0, -r); x.fill();
    return c;
  }
  function yaproq(a, b, tomir) {
    var o = 72, r = 30, c = tuval(o, o), x = c.getContext('2d'); x.translate(o / 2, o / 2);
    var g = x.createLinearGradient(-r, -r, r, r); g.addColorStop(0, a); g.addColorStop(1, b);
    x.fillStyle = g; x.beginPath(); x.moveTo(0, -r);
    x.bezierCurveTo(r * 0.9, -r * 0.45, r * 0.75, r * 0.45, 0, r * 0.82);
    x.bezierCurveTo(-r * 0.75, r * 0.45, -r * 0.9, -r * 0.45, 0, -r); x.fill();
    x.strokeStyle = tomir; x.lineWidth = 1.6; x.lineCap = 'round';
    x.beginPath(); x.moveTo(0, -r * 0.8); x.lineTo(0, r * 1.08);
    for (var i = -1; i < 2; i++) { var y = i * r * 0.32; x.moveTo(0, y); x.lineTo(r * 0.42, y - r * 0.24); x.moveTo(0, y); x.lineTo(-r * 0.42, y - r * 0.24); }
    x.stroke(); return c;
  }
  var RASM = {};
  function rasmlar() {
    var q = qorongi();
    RASM = {
      qish: q ? [nuqta([[0, 'rgba(255,255,255,1)'], [0.45, 'rgba(255,255,255,.75)'], [1, 'rgba(255,255,255,0)']], 48), qorgul('rgba(235,244,255,.95)')]
              : [nuqta([[0, 'rgba(120,160,205,1)'], [0.5, 'rgba(140,178,220,.7)'], [1, 'rgba(140,178,220,0)']], 48), qorgul('rgba(98,142,194,.95)')],
      bahor: q ? [gulbarg('#ffe3ec', '#ff9ebb'), gulbarg('#fff4f7', '#ffc2d4'), gulbarg('#ffd0de', '#f77fa5')]
               : [gulbarg('#ffc4d6', '#f0709c'), gulbarg('#ffd9e4', '#f58fb0'), gulbarg('#fbb1c8', '#e45a8b')],
      yoz: q ? [nuqta([[0, 'rgba(255,252,214,1)'], [0.18, 'rgba(255,221,102,.95)'], [0.5, 'rgba(255,190,60,.28)'], [1, 'rgba(255,190,60,0)']], 64)]
             : [nuqta([[0, 'rgba(240,150,10,1)'], [0.25, 'rgba(245,170,30,.8)'], [0.6, 'rgba(250,190,60,.22)'], [1, 'rgba(250,190,60,0)']], 64)],
      kuz: [yaproq('#ffb347', '#e8590c', 'rgba(120,45,5,.55)'), yaproq('#f6c445', '#d98a0b', 'rgba(110,70,5,.5)'),
            yaproq('#e5533c', '#a61e1e', 'rgba(80,10,10,.5)'), yaproq('#c98a4b', '#8a5a2b', 'rgba(60,35,10,.5)')]
    };
  }

  /* ---------- sahna ---------- */
  var cv, cx, W = 0, H = 0, D = 1, Z = [], raf = 0, oldin = 0, vaqt = 0, fasl = '';
  function rnd(a, b) { return a + Math.random() * (b - a); }
  function yangi(z, tepadan) {
    z.d = rnd(0.35, 1); z.x = rnd(-20, W + 20); z.y = tepadan ? rnd(-60, -10) : rnd(0, H);
    z.ph = rnd(0, 6.28); z.a = rnd(0, 6.28); z.fl = rnd(0, 6.28); z.i = 0;
    if (fasl === 'qish') {
      z.i = Math.random() < 0.14 ? 1 : 0; z.s = z.i ? rnd(9, 16) * z.d : rnd(3, 9) * z.d;
      z.vy = rnd(22, 60) * z.d; z.sw = rnd(8, 26); z.va = rnd(-0.5, 0.5); z.op = rnd(0.45, 0.95) * (0.5 + z.d / 2);
    } else if (fasl === 'bahor') {
      z.i = (Math.random() * RASM.bahor.length) | 0; z.s = rnd(9, 17) * z.d;
      z.vy = rnd(20, 46) * z.d; z.sw = rnd(22, 55); z.va = rnd(-1.1, 1.1); z.vf = rnd(0.8, 2.2); z.op = rnd(0.5, 0.9);
    } else if (fasl === 'kuz') {
      z.i = (Math.random() * RASM.kuz.length) | 0; z.s = rnd(13, 24) * z.d;
      z.vy = rnd(30, 72) * z.d; z.sw = rnd(28, 70); z.va = rnd(-1.6, 1.6); z.vf = rnd(0.9, 2.6); z.op = rnd(0.55, 0.92);
    } else {
      z.s = rnd(10, 26) * z.d; z.y = rnd(0, H); z.yo = rnd(0, 6.28); z.tz = rnd(8, 22) * z.d; z.vp = rnd(0.6, 1.8); z.op = rnd(0.5, 1);
    }
    return z;
  }
  function soni() {
    var zich = { qish: 10500, bahor: 40000, yoz: 34000, kuz: 46000 }[fasl], chek = { qish: 190, bahor: 60, yoz: 64, kuz: 46 }[fasl];
    var n = (W * H / zich) * [0, 0.5, 1, 1.8][S.kuch];
    return Math.max(6, Math.min(Math.round(n), Math.round(chek * [0, 0.5, 1, 1.6][S.kuch])));
  }
  function toldir() {
    var n = soni();
    while (Z.length > n) { Z.pop(); }
    while (Z.length < n) { Z.push(yangi({}, false)); }
  }
  function olcham() {
    if (!cv) { return; }
    D = Math.min(window.devicePixelRatio || 1, 2); W = window.innerWidth; H = window.innerHeight;
    cv.width = Math.round(W * D); cv.height = Math.round(H * D);
    cx.setTransform(D, 0, 0, D, 0, 0);
    if (fasl) { toldir(); }
  }
  function chiz(hozir) {
    raf = requestAnimationFrame(chiz);
    var dt = Math.min((hozir - oldin) / 1000, 0.05); oldin = hozir; vaqt += dt;
    cx.clearRect(0, 0, W, H);
    var shamol = Math.sin(vaqt * 0.23) * 14 + Math.sin(vaqt * 0.071) * 9, rs = RASM[fasl];
    for (var k = 0; k < Z.length; k++) {
      var z = Z[k], im = rs[z.i] || rs[0], sx = 1, al = z.op;
      if (fasl === 'yoz') {
        z.yo += rnd(-1.4, 1.4) * dt; z.x += Math.cos(z.yo) * z.tz * dt; z.y += (Math.sin(z.yo) * z.tz - 4) * dt;
        al = z.op * (0.35 + 0.65 * (0.5 + 0.5 * Math.sin(vaqt * z.vp + z.ph)));
        if (z.x < -40) { z.x = W + 30; } else if (z.x > W + 40) { z.x = -30; }
        if (z.y < -40) { z.y = H + 30; } else if (z.y > H + 40) { z.y = -30; }
      } else {
        z.y += z.vy * dt; z.x += (Math.sin(vaqt * 0.9 + z.ph) * z.sw + shamol * z.d) * dt; z.a += z.va * dt;
        if (z.vf) { z.fl += z.vf * dt; sx = Math.cos(z.fl); }
        if (z.y > H + 40) { yangi(z, true); continue; }
        if (z.x < -60) { z.x = W + 40; } else if (z.x > W + 60) { z.x = -40; }
      }
      cx.globalAlpha = al;
      if (fasl === 'yoz' || (fasl === 'qish' && !z.i)) { cx.drawImage(im, z.x - z.s, z.y - z.s, z.s * 2, z.s * 2); continue; }
      cx.save(); cx.translate(z.x, z.y); cx.rotate(z.a); cx.scale(sx, 1);
      cx.drawImage(im, -z.s, -z.s, z.s * 2, z.s * 2); cx.restore();
    }
    cx.globalAlpha = 1;
  }
  function toxta() { if (raf) { cancelAnimationFrame(raf); raf = 0; } }
  function yur() { if (!raf && S.on && !document.hidden) { oldin = performance.now(); raf = requestAnimationFrame(chiz); } }
  function qur() {
    if (!S.on) { toxta(); if (cv) { cx.clearRect(0, 0, W, H); cv.style.display = 'none'; } return; }
    if (!cv) {
      cv = document.createElement('canvas'); cv.className = 'fasl-cv'; cv.setAttribute('aria-hidden', 'true');
      cx = cv.getContext('2d'); document.body.insertBefore(cv, document.body.firstChild);
      rasmlar();
    }
    cv.style.display = '';
    var f = joriy(); if (f !== fasl) { fasl = f; Z = []; }
    olcham(); yur();
  }

  /* ---------- boshqaruv ---------- */
  var CSS = '.fasl-cv{position:fixed;inset:0;width:100%;height:100%;z-index:-1;pointer-events:none}' +
    '.fasl{position:relative}' +
    '.fasl-b{display:grid;place-items:center;width:38px;height:38px;border-radius:50%;border:1px solid var(--line2,rgba(128,128,128,.35));background:var(--card,#17171b);color:var(--fg,#f2f2f2);cursor:pointer;padding:0;transition:.2s}' +
    '.fasl-b:hover,.fasl.ochiq .fasl-b{border-color:var(--acc,#ff6a2b);color:var(--acc,#ff6a2b)}.fasl-b svg{width:18px;height:18px}' +
    '.fasl-b[data-on="0"] svg{opacity:.45}' +
    '.fasl-p{position:absolute;right:0;top:calc(100% + 10px);z-index:60;display:none;width:286px;padding:16px;border-radius:18px;border:1px solid var(--line2,rgba(128,128,128,.35));background:var(--card,#17171b);color:var(--fg,#f2f2f2);box-shadow:var(--shadow,0 20px 50px rgba(0,0,0,.35));font:500 13px/1.3 var(--fb,system-ui,sans-serif);text-align:left}' +
    '.fasl.ochiq .fasl-p{display:block}' +
    '.fasl-q{display:flex;align-items:center;justify-content:space-between;gap:12px;font:700 14px/1.2 var(--fd,var(--fb,system-ui,sans-serif))}' +
    '.fasl-sw{position:relative;flex:none;width:44px;height:26px;border-radius:99px;border:0;padding:0;cursor:pointer;background:var(--line2,rgba(128,128,128,.4));transition:background .2s}' +
    '.fasl-sw::after{content:"";position:absolute;left:3px;top:3px;width:20px;height:20px;border-radius:50%;background:#fff;box-shadow:0 1px 4px rgba(0,0,0,.3);transition:transform .2s}' +
    '.fasl-sw[aria-checked="true"]{background:linear-gradient(135deg,var(--acc,#ff6a2b),var(--acc2,#ff9a4d))}.fasl-sw[aria-checked="true"]::after{transform:translateX(18px)}' +
    '.fasl-y{margin:14px 0 7px;font:600 11px/1 var(--fb,system-ui,sans-serif);color:var(--mut,#8a8a93)}' +
    '.fasl-g{display:grid;gap:6px}.fasl-g.f5{grid-template-columns:repeat(5,1fr)}.fasl-g.f3{grid-template-columns:repeat(3,1fr)}' +
    '.fasl-g button{display:grid;justify-items:center;gap:5px;padding:8px 2px;border-radius:11px;border:1px solid var(--line,rgba(128,128,128,.22));background:transparent;color:var(--mut,#8a8a93);font:600 11px/1 var(--fb,system-ui,sans-serif);cursor:pointer;transition:.15s}' +
    '.fasl-g button svg{width:17px;height:17px}.fasl-g button:hover{color:var(--fg,#f2f2f2);border-color:var(--line2,rgba(128,128,128,.4))}' +
    '.fasl-g button[aria-pressed="true"]{color:var(--acc,#ff6a2b);border-color:var(--acc,#ff6a2b);background:color-mix(in srgb,var(--acc,#ff6a2b) 12%,transparent)}' +
    '.fasl-n{margin:11px 0 0;font:400 11px/1.4 var(--fb,system-ui,sans-serif);color:var(--mut,#8a8a93)}' +
    '.fasl-p[data-on="0"] .fasl-y,.fasl-p[data-on="0"] .fasl-g,.fasl-p[data-on="0"] .fasl-n{opacity:.4;pointer-events:none}' +
    '.fasl-b:focus-visible,.fasl-sw:focus-visible,.fasl-g button:focus-visible{outline:2px solid var(--acc,#ff6a2b);outline-offset:2px}' +
    '.fasl.suzuvchi{position:fixed;left:14px;bottom:14px;z-index:70}.fasl.suzuvchi .fasl-p{right:auto;left:0;top:auto;bottom:calc(100% + 10px)}' +
    '@media (max-width:720px){.top .tr .fasl-b{width:34px;height:34px}.top .fasl-p{position:fixed;left:12px;right:12px;top:calc(100% + 8px);width:auto}}' +
    '@media print{.fasl,.fasl-cv{display:none!important}}';

  function boshqaruv() {
    if (document.querySelector('.fasl')) { return; }
    var st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
    var w = document.createElement('div'); w.className = 'fasl';
    var b = document.createElement('button'); b.type = 'button'; b.className = 'fasl-b'; b.setAttribute('aria-haspopup', 'dialog'); b.setAttribute('aria-expanded', 'false');
    var p = document.createElement('div'); p.className = 'fasl-p'; p.setAttribute('role', 'dialog');
    p.innerHTML = '<div class="fasl-q"><span data-k="t"></span><button type="button" class="fasl-sw" role="switch"></button></div>' +
      '<div class="fasl-y" data-k="f"></div><div class="fasl-g f5" data-g="fasl"></div>' +
      '<div class="fasl-y" data-k="k"></div><div class="fasl-g f3" data-g="kuch"></div><p class="fasl-n" data-k="n"></p>';
    var sw = p.querySelector('.fasl-sw'), gf = p.querySelector('[data-g="fasl"]'), gk = p.querySelector('[data-g="kuch"]');
    ['avto'].concat(FASLLAR).forEach(function (f) {
      var k = document.createElement('button'); k.type = 'button'; k.setAttribute('data-v', f);
      k.addEventListener('click', function () { S.fasl = f; saqla(); qur(); yangila(); }); gf.appendChild(k);
    });
    [1, 2, 3].forEach(function (n) {
      var k = document.createElement('button'); k.type = 'button'; k.setAttribute('data-v', n);
      k.addEventListener('click', function () { S.kuch = n; saqla(); qur(); yangila(); }); gk.appendChild(k);
    });
    sw.addEventListener('click', function () { S.on = !S.on; saqla(); qur(); yangila(); });
    function yangila() {
      var f = joriy();
      b.innerHTML = ikon(f); b.setAttribute('data-on', S.on ? '1' : '0');
      b.setAttribute('aria-label', tx('t')); b.title = tx('t');
      p.setAttribute('aria-label', tx('t')); p.setAttribute('data-on', S.on ? '1' : '0');
      sw.setAttribute('aria-checked', S.on ? 'true' : 'false'); sw.setAttribute('aria-label', tx('on'));
      [].forEach.call(p.querySelectorAll('[data-k]'), function (e) { e.textContent = tx(e.getAttribute('data-k')); });
      [].forEach.call(gf.children, function (k) {
        var v = k.getAttribute('data-v');
        k.innerHTML = ikon(v === 'avto' ? avto() : v) + '<span>' + tx(v) + '</span>';
        k.setAttribute('aria-pressed', v === S.fasl ? 'true' : 'false');
      });
      [].forEach.call(gk.children, function (k) {
        var v = +k.getAttribute('data-v'); k.textContent = tx('k' + v);
        k.setAttribute('aria-pressed', v === S.kuch ? 'true' : 'false');
      });
    }
    function yop() { w.classList.remove('ochiq'); b.setAttribute('aria-expanded', 'false'); }
    b.addEventListener('click', function (e) {
      e.stopPropagation(); var o = w.classList.toggle('ochiq'); b.setAttribute('aria-expanded', o ? 'true' : 'false');
      var r = document.querySelector('.rang.ochiq'); if (r) { r.classList.remove('ochiq'); }
    });
    document.addEventListener('click', function (e) { if (!w.contains(e.target)) { yop(); } });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && w.classList.contains('ochiq')) { yop(); b.focus(); } });
    w.appendChild(b); w.appendChild(p);
    var tr = document.querySelector('.top .tr');
    if (tr) { tr.insertBefore(w, tr.querySelector('.rang') || tr.querySelector('[data-tema]') || null); }
    else { w.classList.add('suzuvchi'); document.body.appendChild(w); }
    yangila();
    if (window.I18N && window.I18N.on) { window.I18N.on(yangila); }
  }

  function ishga() {
    boshqaruv(); qur();
    window.addEventListener('resize', olcham);
    document.addEventListener('visibilitychange', function () { if (document.hidden) { toxta(); } else { yur(); } });
    new MutationObserver(function () { if (cv) { rasmlar(); } }).observe(root, { attributes: true, attributeFilter: ['data-theme'] });
    if (window.matchMedia) {
      var mq = matchMedia('(prefers-color-scheme: dark)'), fn = function () { if (cv) { rasmlar(); } };
      if (mq.addEventListener) { mq.addEventListener('change', fn); } else if (mq.addListener) { mq.addListener(fn); }
    }
  }
  if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', ishga); } else { ishga(); }
})();
