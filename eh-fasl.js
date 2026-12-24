/* eduhakimov.github.io: to'rt fasl fon animatsiyasi.
   Mavjud fon (to'r va yog'du) ustiga shaffof canvas qo'yiladi: qishda qor, bahorda gul barglari,
   yozda yaltiroq zarralar, kuzda xazon. Pastki chapdagi tugma orqali (hamma saytda bir xil joyda) o'chirib-yoqiladi, fasl va zichlik
   tanlanadi. Tanlov localStorage'da (eduhakimov.fasl) saqlanadi va hamma saytga amal qiladi. eh-uy.js yuklaydi. */
(function () {
  'use strict';
  if (window.__ehFasl) { return; } window.__ehFasl = 1;

  var KEY = 'eduhakimov.fasl', root = document.documentElement;
  var FASLLAR = ['qish', 'bahor', 'yoz', 'kuz'];
  var kam = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var S = { on: !kam, fasl: 'avto', kuch: 2 };
  function oqi() {
    try {
      var o = JSON.parse(localStorage.getItem(KEY) || 'null');
      if (o && typeof o === 'object') {
        if (typeof o.on === 'boolean') { S.on = o.on; }
        if (o.fasl === 'avto' || FASLLAR.indexOf(o.fasl) >= 0) { S.fasl = o.fasl; }
        if (o.kuch === 1 || o.kuch === 2 || o.kuch === 3) { S.kuch = o.kuch; }
      }
    } catch (e) { /* saqlanmagan */ }
  }
  oqi();
  function saqla() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* */ } }

  function avto() { var m = new Date().getMonth(); return m < 2 || m === 11 ? 'qish' : m < 5 ? 'bahor' : m < 8 ? 'yoz' : 'kuz'; }
  function joriy() { return S.fasl === 'avto' ? avto() : S.fasl; }
  function qorongi() {   // sahifa fonining haqiqiy rangidan aniqlanadi: saytlarning mavzu nomlari har xil
    var els = [document.body, root];
    for (var i = 0; i < els.length; i++) {
      if (!els[i]) { continue; }
      var m = /rgba?\(([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)(?:[,\s\/]+([\d.]+))?/.exec(getComputedStyle(els[i]).backgroundColor || '');
      if (m && (m[4] === undefined || +m[4] > 0.5)) { return (0.299 * m[1] + 0.587 * m[2] + 0.114 * m[3]) < 140; }
    }
    var a = root.getAttribute('data-eh-ilova') || root.getAttribute('data-theme');
    if (a === 'dark' || a === 'light') { return a === 'dark'; }
    return !!(window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches);
  }

  /* ---------- matnlar ---------- */
  var TX = {
    uz: { t: 'Fasl animatsiyasi', on: 'Animatsiya', f: 'Fasl', k: 'Zichlik', avto: 'Avto', qish: 'Qish', bahor: 'Bahor', yoz: 'Yoz', kuz: 'Kuz', k1: 'Kam', k2: "O'rta", k3: "Ko'p", n: 'Avto: hozirgi oyga qarab tanlanadi' },
    en: { t: 'Season animation', on: 'Animation', f: 'Season', k: 'Density', avto: 'Auto', qish: 'Winter', bahor: 'Spring', yoz: 'Summer', kuz: 'Autumn', k1: 'Light', k2: 'Medium', k3: 'Heavy', n: 'Auto follows the current month' },
    ru: { t: 'Анимация сезона', on: 'Анимация', f: 'Сезон', k: 'Плотность', avto: 'Авто', qish: 'Зима', bahor: 'Весна', yoz: 'Лето', kuz: 'Осень', k1: 'Мало', k2: 'Средне', k3: 'Много', n: 'Авто: по текущему месяцу' },
    zh: { t: '季节动画', on: '动画', f: '季节', k: '密度', avto: '自动', qish: '冬', bahor: '春', yoz: '夏', kuz: '秋', k1: '少', k2: '中', k3: '多', n: '自动：按当前月份选择' }
  };
  function til() {
    if (window.I18N && window.I18N.lang) { return window.I18N.lang(); }
    var l = (root.getAttribute('lang') || '').slice(0, 2).toLowerCase();
    if (!TX[l]) { try { l = localStorage.getItem('eduhakimov.lang') || ''; } catch (e) { /* */ } }
    return TX[l] ? l : 'uz';
  }
  function tx(k) { return TX[til()][k]; }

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
  /* Yuk: telefonda soniyasiga 30 kadr va 1x aniqlik yetadi (zarralar yumshoq). Chizish baribir og'ir kelsa,
     zarralar soni o'zi kamayadi (ulush); telefon qizimaydi va batareya tejaladi. */
  var tel = !!(window.matchMedia && matchMedia('(pointer: coarse)').matches), ulush = 1, sarf = 0, kadr = 0;
  var zaif = (navigator.deviceMemory && navigator.deviceMemory <= 2) || (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 2) || (navigator.connection && navigator.connection.saveData);
  if (zaif) { ulush = 0.5; }
  var ORA = tel || zaif ? 31 : 0;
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
    return Math.max(6, Math.round(Math.min(n, chek * [0, 0.5, 1, 1.6][S.kuch]) * ulush));
  }
  function toldir() {
    var n = soni();
    while (Z.length > n) { Z.pop(); }
    while (Z.length < n) { Z.push(yangi({}, false)); }
  }
  function olcham() {
    if (!cv) { return; }
    var w = window.innerWidth, h = window.innerHeight;
    // telefonda manzil qatori yashirinsa, faqat balandlik ozgina o'zgaradi: tuval qayta ochilmaydi (miltillash va ortiqcha ish bo'lmaydi)
    if (fasl && Z.length && w === W && h <= H && H - h < 160) { return; }
    D = tel || zaif ? 1 : Math.min(window.devicePixelRatio || 1, 1.5); W = w; H = h;
    cv.width = Math.round(W * D); cv.height = Math.round(H * D);
    cx.setTransform(D, 0, 0, D, 0, 0);
    if (fasl) { toldir(); }
  }
  function chiz(hozir) {
    raf = requestAnimationFrame(chiz);
    if (ORA && hozir - oldin < ORA) { return; }
    var dt = Math.min(Math.max(hozir - oldin, 0) / 1000, 0.05), bosh = performance.now(); oldin = hozir; vaqt += dt;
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
    sarf += performance.now() - bosh;
    if (++kadr === 60) { if (sarf / 60 > 4 && ulush > 0.3) { ulush *= 0.6; toldir(); } sarf = kadr = 0; }
  }
  function toxta() { if (raf) { cancelAnimationFrame(raf); raf = 0; } }
  function yur() { if (!raf && S.on && !document.hidden) { oldin = performance.now(); raf = requestAnimationFrame(chiz); } }
  function shaffof(e) { var m = /rgba?\(([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)(?:[,\s\/]+([\d.]+))?/.exec(getComputedStyle(e).backgroundColor || ''); return !m || (m[4] !== undefined && +m[4] === 0); }
  // html ham, body ham o'z foniga ega bo'lsa (o'yin va 3D ilovalar), orqa qatlam body foni ostida qoladi: u yerda animatsiya ham, tugma ham chiqmaydi
  function yopiq() { return !shaffof(root) && !shaffof(document.body); }
  function qur() {
    if (yopiq()) { toxta(); if (cv) { cv.style.display = 'none'; } return; }
    if (!S.on) { toxta(); if (cv) { cx.clearRect(0, 0, W, H); cv.style.display = 'none'; } return; }
    if (!cv) {
      cv = document.createElement('canvas'); cv.className = 'fasl-cv'; cv.setAttribute('aria-hidden', 'true');
      cx = cv.getContext('2d'); document.body.insertBefore(cv, document.body.firstChild);
      rasmlar();
    }
    cv.style.display = '';
    var f = joriy(); if (f !== fasl) { fasl = f; Z = []; W = 0; }
    olcham(); yur();
  }

  /* ---------- boshqaruv: hamma saytda bir xil joyda, "Ko'rinish" va "Bosh sahifa" tugmalari ustida ---------- */
  var AK = 'var(--acc,var(--accent,var(--primary,#ff8a4c)))', CHZ = 'var(--line2,var(--line,var(--rule,var(--border,rgba(127,127,127,.4)))))';
  var CSS = '.fasl-cv{position:fixed;inset:0;width:100%;height:100%;z-index:-1;pointer-events:none}' +
    '#eh-fasl{position:fixed;left:var(--eh-sol,14px);z-index:2147483000;display:grid;place-items:center;width:40px;height:40px;margin:0;padding:0;border-radius:999px;border:1px solid rgba(255,255,255,.28);background:rgba(20,22,26,.78);color:#fff;cursor:pointer;box-shadow:0 4px 16px rgba(0,0,0,.28);-webkit-tap-highlight-color:transparent}' +
    '#eh-fasl:hover,#eh-fasl:focus-visible,#eh-fasl[aria-expanded=true]{border-color:' + AK + ';outline:none}#eh-fasl svg{width:19px;height:19px}#eh-fasl[data-on="0"] svg{opacity:.45}' +
    '#eh-fasl[hidden],#eh-fp[hidden]{display:none}' +
    '#eh-fp{position:fixed;left:var(--eh-sol,14px);z-index:2147483002;width:min(300px,calc(100vw - 28px));overflow:auto;box-sizing:border-box;padding:14px;border-radius:16px;border:1px solid rgba(255,255,255,.18);background:#16181d;color:#f2f3f5;font:13px/1.4 system-ui,-apple-system,"Segoe UI",sans-serif;box-shadow:0 12px 40px rgba(0,0,0,.45);text-align:left}' +
    '#eh-fp.eh-ss,#eh-fasl.eh-ss{background:var(--card,var(--bg-2,var(--card-bg,#16181d)));color:var(--fg,var(--ink,var(--text,#f2f3f5)));border-color:' + CHZ + '}' +
    '#eh-fasl.eh-ss:hover,#eh-fasl.eh-ss[aria-expanded=true]{border-color:' + AK + '}' +
    '#eh-fp .fq{display:flex;align-items:center;justify-content:space-between;gap:12px;margin:0 0 4px;font-weight:700;font-size:14px}' +
    '#eh-fp .fsw{position:relative;flex:none;width:44px;height:26px;margin:0;padding:0;border:0;border-radius:99px;cursor:pointer;background:rgba(127,127,127,.45);transition:background .2s}' +
    '#eh-fp .fsw::after{content:"";position:absolute;left:3px;top:3px;width:20px;height:20px;border-radius:50%;background:#fff;box-shadow:0 1px 4px rgba(0,0,0,.3);transition:transform .2s}' +
    '#eh-fp .fsw[aria-checked=true]{background:' + AK + '}#eh-fp .fsw[aria-checked=true]::after{transform:translateX(18px)}' +
    '#eh-fp .fy{display:block;margin:12px 0 5px;font-size:11px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;opacity:.8}' +
    '#eh-fp .fg{display:grid;gap:5px}#eh-fp .fg.f5{grid-template-columns:repeat(5,1fr)}#eh-fp .fg.f3{grid-template-columns:repeat(3,1fr)}' +
    '#eh-fp .fg button{display:grid;justify-items:center;gap:4px;margin:0;padding:7px 2px;border-radius:8px;border:1px solid rgba(255,255,255,.18);background:transparent;color:inherit;font:inherit;font-size:11.5px;line-height:1.1;cursor:pointer}' +
    '#eh-fp.eh-ss .fg button{border-color:' + CHZ + '}#eh-fp .fg button svg{width:17px;height:17px}' +
    '#eh-fp .fg button[aria-pressed=true]{border-color:' + AK + ';background:color-mix(in srgb,' + AK + ' 20%,transparent)}' +
    '#eh-fp .fn{margin:10px 0 0;font-size:12px;opacity:.7}' +
    '#eh-fp[data-on="0"] .fy,#eh-fp[data-on="0"] .fg,#eh-fp[data-on="0"] .fn{opacity:.4;pointer-events:none}' +
    '#eh-fp button:focus-visible{outline:2px solid currentColor;outline-offset:2px}' +
    '@media print{#eh-fasl,#eh-fp,.fasl-cv{display:none!important}}';

  var tugma, panel;
  function boshqaruv() {
    if (document.getElementById('eh-fasl')) { return; }
    var st = document.createElement('style'); st.id = 'eh-fasl-css'; st.textContent = CSS; document.head.appendChild(st);
    tugma = document.createElement('button'); tugma.type = 'button'; tugma.id = 'eh-fasl'; tugma.setAttribute('aria-haspopup', 'dialog'); tugma.setAttribute('aria-expanded', 'false');
    panel = document.createElement('div'); panel.id = 'eh-fp'; panel.hidden = true; panel.setAttribute('role', 'dialog');
    panel.innerHTML = '<div class="fq"><span data-k="t"></span><button type="button" class="fsw" role="switch"></button></div>' +
      '<b class="fy" data-k="f"></b><div class="fg f5" data-g="fasl"></div>' +
      '<b class="fy" data-k="k"></b><div class="fg f3" data-g="kuch"></div><p class="fn" data-k="n"></p>';
    var sw = panel.querySelector('.fsw'), gf = panel.querySelector('[data-g="fasl"]'), gk = panel.querySelector('[data-g="kuch"]');
    ['avto'].concat(FASLLAR).forEach(function (f) {
      var k = document.createElement('button'); k.type = 'button'; k.setAttribute('data-v', f);
      k.addEventListener('click', function () { S.fasl = f; saqla(); qur(); yangila(); }); gf.appendChild(k);
    });
    [1, 2, 3].forEach(function (n) {
      var k = document.createElement('button'); k.type = 'button'; k.setAttribute('data-v', n);
      k.addEventListener('click', function () { S.kuch = n; saqla(); qur(); yangila(); }); gk.appendChild(k);
    });
    sw.addEventListener('click', function () { S.on = !S.on; saqla(); qur(); yangila(); });
    function yop(o) { panel.hidden = !o; tugma.setAttribute('aria-expanded', o ? 'true' : 'false'); if (o) { yangila(); joy(); } }
    tugma.addEventListener('click', function () { yop(panel.hidden); });
    // boshqa joy bosilsa yopiladi; ushlash bosqichida, chunki ayrim tugmalar hodisani to'xtatadi
    document.addEventListener('click', function (e) { if (!panel.hidden && e.target !== tugma && !tugma.contains(e.target) && !panel.contains(e.target)) { yop(false); } }, true);
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !panel.hidden) { yop(false); tugma.focus(); } });
    document.body.appendChild(tugma); document.body.appendChild(panel);
    yangila(); joy();
    window.addEventListener('resize', joy); window.addEventListener('eh-uy-joy', function () { setTimeout(joy, 0); });
    [300, 800, 1300, 2600].forEach(function (ms) { setTimeout(joy, ms); });
    document.addEventListener('click', function () { setTimeout(joy, 560); }, true);
    new MutationObserver(yangila).observe(root, { attributes: true, attributeFilter: ['lang'] });
    if (window.I18N && window.I18N.on) { window.I18N.on(yangila); }
  }
  function yangila() {
    if (!panel) { return; }
    var f = joriy(), sw = panel.querySelector('.fsw');
    tugma.innerHTML = ikon(f); tugma.setAttribute('data-on', S.on ? '1' : '0');
    tugma.setAttribute('aria-label', tx('t')); tugma.title = tx('t');
    panel.setAttribute('aria-label', tx('t')); panel.setAttribute('data-on', S.on ? '1' : '0');
    sw.setAttribute('aria-checked', S.on ? 'true' : 'false'); sw.setAttribute('aria-label', tx('on'));
    [].forEach.call(panel.querySelectorAll('[data-k]'), function (e) { e.textContent = tx(e.getAttribute('data-k')); });
    [].forEach.call(panel.querySelectorAll('[data-g="fasl"] button'), function (k) {
      var v = k.getAttribute('data-v');
      k.innerHTML = ikon(v === 'avto' ? avto() : v) + '<span>' + tx(v) + '</span>';
      k.setAttribute('aria-pressed', v === S.fasl ? 'true' : 'false');
    });
    [].forEach.call(panel.querySelectorAll('[data-g="kuch"] button'), function (k) {
      var v = +k.getAttribute('data-v'); k.textContent = tx('k' + v);
      k.setAttribute('aria-pressed', v === S.kuch ? 'true' : 'false');
    });
  }
  function korinadi(e) { return !!e && !e.hidden && getComputedStyle(e).display !== 'none'; }
  function joy() {   // "Ko'rinish" tugmasining, u bo'lmasa "Bosh sahifa" tugmasining ustida turadi
    if (!tugma) { return; }
    var kor = document.getElementById('eh-kor'), uy = document.getElementById('eh-uy'), ost = korinadi(kor) ? kor : korinadi(uy) ? uy : null, p = 14;
    // boshqa ikki tugma sahifa tomonidan yashirilgan bo'lsa (masalan, oyna ochiq), bu ham yashirinadi
    var yashir = yopiq() || ((kor || uy) && !ost && [kor, uy].some(function (e) { return e && !e.hidden; }));
    tugma.hidden = !!yashir; if (yashir) { panel.hidden = true; tugma.setAttribute('aria-expanded', 'false'); return; }
    if (ost) { p = Math.round(window.innerHeight - ost.getBoundingClientRect().top) + 8; }
    tugma.style.bottom = p + 'px'; panel.style.bottom = (p + 48) + 'px'; panel.style.maxHeight = 'calc(100vh - ' + (p + 62) + 'px)';
    var ss = !!(kor && kor.classList.contains('eh-ss'));
    tugma.classList.toggle('eh-ss', ss); panel.classList.toggle('eh-ss', ss);
  }

  // sahifa yuklanib, birinchi ko'rinish chizilgandan keyin boshlanadi: qor darsning ochilishini sekinlashtirmaydi
  function kech(fn) {
    function n() { setTimeout(function () { if (window.requestIdleCallback) { requestIdleCallback(fn, { timeout: 2500 }); } else { fn(); } }, 400); }
    if (document.readyState === 'complete') { n(); } else { window.addEventListener('load', n); }
  }
  function ishga() {
    boshqaruv(); kech(qur);
    window.addEventListener('resize', olcham);
    document.addEventListener('visibilitychange', function () { if (document.hidden) { toxta(); } else { yur(); } });
    // boshqa varaqda o'zgartirilsa, bu yerda ham yangilanadi
    window.addEventListener('storage', function (e) { if (e.key === KEY || e.key === null) { oqi(); qur(); yangila(); } });
    // sahifa foni yorug' yoki qorong'iga almashsa, zarralar rangi ham almashadi
    var qora = qorongi();
    setInterval(function () { var q = qorongi(); if (q !== qora) { qora = q; if (cv) { rasmlar(); } } }, 1500);
  }
  if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', ishga); } else { ishga(); }
})();
