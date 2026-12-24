/* Varaq tekshirgich: sahifa mantig'i. Ma'lumot IndexedDB da, faqat shu qurilmada. (c) Hakimov B.M. */
(function () {
  'use strict';
  var V = '1', HARF = Maket.HARF, asos = document.getElementById('vt'), REJIM = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)');
  function t(k, v) { return window.I18N ? I18N.t('vt.' + k, v) : k; }
  function son(x, x2) { return (Math.round(x * Math.pow(10, x2 || 0)) / Math.pow(10, x2 || 0)).toString().replace('.', (document.documentElement.lang || 'uz').slice(0, 2) === 'en' || (document.documentElement.lang || '').slice(0, 2) === 'zh' ? '.' : ','); }
  function h(teg, at) {
    var e = document.createElement(teg), i, k; at = at || {};
    for (k in at) { var v = at[k]; if (v == null || v === false) continue; if (k === 'on') for (i in v) e.addEventListener(i, v[i]); else if (k === 'cls') e.className = v; else if (k === 'html') e.innerHTML = v; else if (k in e && k !== 'list' && typeof v !== 'string') e[k] = v; else e.setAttribute(k, v === true ? '' : v); }
    for (i = 2; i < arguments.length; i++) qosh(e, arguments[i]); return e;
  }
  function qosh(e, b) { if (b == null || b === false) return; if (Array.isArray(b)) b.forEach(function (x) { qosh(e, x); }); else e.appendChild(typeof b === 'object' ? b : document.createTextNode(b)); }
  var IK = {
    plus: 'M12 5v14M5 12h14', olov: 'M5 4v16l14-8z', orqa: 'M14.5 5.5 8 12l6.5 6.5', pdf: 'M12 4v11M7 11l5 5 5-5M5 20h14', chop: 'M7 9V4h10v5M7 17H4v-7h16v7h-3M7 14h10v6H7z', kam: 'M4 8h3l2-3h6l2 3h3v11H4zM12 17a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z', rasm: 'M4 5h16v14H4zM4 16l5-5 4 4 3-3 4 4M15.5 9.5h.01', och: 'M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13', yop: 'M6 6l12 12M18 6 6 18', nur: 'M9 2h6v5l-2 3v11h-2V10L9 7z', jad: 'M4 5h16v14H4zM4 10h16M4 14.5h16M10 5v14', zax: 'M5 4h11l3 3v13H5zM8 4v5h7V4M8 20v-6h8v6', bel: 'M5 12.5l4.5 4.5L19 7.5', ogoh: 'M12 4 2.8 20h18.4zM12 10v4.5M12 17.4v.1', nus: 'M8 8h11v12H8zM5 16V4h11', matn: 'M5 6h14M5 11h14M5 16h9', qulf: 'M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3'
  };
  function ik(n) { return h('span', { cls: 'vt-ik', 'aria-hidden': 'true', html: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="' + IK[n] + '"/></svg>' }); }
  function tug(m, i, f, c, at) { return h('button', Object.assign({ type: 'button', cls: 'vt-t ' + (c || ''), on: { click: f } }, at || {}), i && ik(i), h('span', {}, m)); }
  var xT; function xabar(s, tur) { var x = document.getElementById('xabar'); x.textContent = s; x.className = 'vt-xabar on ' + (tur || ''); clearTimeout(xT); xT = setTimeout(function () { x.className = 'vt-xabar'; }, 4200); }
  function yukla(f) { return yukla[f] || (yukla[f] = new Promise(function (ok, no) { var s = document.createElement('script'); s.src = f + '?v=' + V; s.onload = ok; s.onerror = function () { yukla[f] = null; no(new Error(f)); }; document.head.appendChild(s); })); }
  function faylBer(bayt, nom, tur) { var u = URL.createObjectURL(new Blob([bayt], { type: tur })), a = h('a', { href: u, download: nom }); document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(u); }, 60000); }
  function faylNom(s) { return (s || 'test').replace(/[\\\/:*?"<>|\u0000-\u001f]+/g, ' ').replace(/[\s_]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60) || 'test'; }

  /* ---------- saqlash ---------- */
  var db = null, xotira = { test: {}, rasm: {} };
  function ochDb() { return new Promise(function (ok) { try { var r = indexedDB.open('varaq-tekshirgich', 1); r.onupgradeneeded = function () { r.result.createObjectStore('test'); r.result.createObjectStore('rasm'); }; r.onsuccess = function () { db = r.result; ok(); }; r.onerror = r.onblocked = function () { ok(); }; } catch (e) { ok(); } }); }
  function amal(j, f, yoz) { return new Promise(function (ok, no) { try { var x = db.transaction(j, yoz ? 'readwrite' : 'readonly'), r = f(x.objectStore(j)); x.oncomplete = function () { ok(r && r.result); }; x.onerror = x.onabort = function () { no(x.error); }; } catch (e) { no(e); } }); }
  function yoz(j, k, v) { if (!db) { xotira[j][k] = v; return Promise.resolve(); } return amal(j, function (s) { return s.put(v, k); }, true).catch(function () { xabar(t('saqlanmadi'), 'xato'); }); }
  function ol(j, k) { return db ? amal(j, function (s) { return s.get(k); }).catch(function () { return null; }) : Promise.resolve(xotira[j][k]); }
  function yoq(j, k) { if (!db) { delete xotira[j][k]; return Promise.resolve(); } return amal(j, function (s) { return s.delete(k); }, true).catch(function () { }); }
  var testlar = [], T = null, tab = 'varaq', saqT;
  function saqla(darrov) { var x = T; if (!x) return; clearTimeout(saqT); if (darrov) return yoz('test', x.id, x); saqT = setTimeout(function () { yoz('test', x.id, x); }, 250); }
  function yangiId() { return Date.now().toString(36) + Math.floor(Math.random() * 1e6).toString(36); }
  function yangiTest(o) {
    var kod; do { kod = Math.floor(Math.random() * 1024); } while (testlar.some(function (x) { return x.kod === kod; }));
    var x = Object.assign({ id: yangiId(), nom: '', fan: '', guruh: '', n: 30, k: 4, idr: 2, vr: 1, kod: kod, juft: false, vtil: til(), ismli: false, royxat: [], kalit: [[]], birBall: 1, chegara: [90, 70, 60], natija: [], vaqt: Date.now() }, o || {}); x.kod = kod;
    testlar.unshift(x); if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(function () { }); return x;
  }
  function til() { var l = (document.documentElement.lang || 'uz').slice(0, 2); return Maket.MATN[l] ? l : 'uz'; }
  function cfg(x) { return { n: x.n, k: x.k, idr: x.idr, vr: x.vr, kod: x.kod }; }
  function talaba(x, r) { for (var i = 0; i < x.royxat.length; i++) if (x.royxat[i].r === r) return x.royxat[i]; return null; }
  function kimi(x, a) { if (a.raqam == null) return t('nomalum'); var s = talaba(x, a.raqam); return s ? s.ism : t('raqamli', { r: a.raqam }); }

  /* ---------- oyna (dialog) ---------- */
  function oyna(cls, ich, yopildi) { var d = h('dialog', { cls: 'vt-d ' + cls }, ich); document.body.appendChild(d); d.addEventListener('close', function () { d.remove(); if (yopildi) yopildi(d.returnValue); }); d.showModal(); return d; }
  function sora(sarlavha, matn, tugmalar) {
    return new Promise(function (ok) { var d = oyna('vt-sora', [h('h2', {}, sarlavha), h('p', {}, matn), h('div', { cls: 'vt-qator' }, tugmalar.map(function (b) { return tug(b[1], b[3], function () { d.close(b[0]); }, b[2]); }))], function (v) { ok(v || ''); }); });
  }

  /* ---------- o'quvchi oqim ---------- */
  var ishchi = null, kutgan = {}, nav = 0;
  function sorov(m, tr) {
    if (!ishchi) { ishchi = new Worker('ishchi.js?v=' + V); ishchi.onmessage = function (e) { var k = kutgan[e.data.id]; delete kutgan[e.data.id]; if (k) { if (e.data.xato) k[1](new Error(e.data.xato)); else k[0](e.data.r); } }; ishchi.onerror = function () { Object.keys(kutgan).forEach(function (i) { kutgan[i][1](new Error('ishchi')); delete kutgan[i]; }); ishchi = null; }; }
    return new Promise(function (ok, no) { m.id = ++nav; kutgan[m.id] = [ok, no]; ishchi.postMessage(m, tr || []); });
  }
  function kanvasOqi(c, o) { var d = c.getContext('2d', { willReadFrequently: true }).getImageData(0, 0, c.width, c.height); return sorov(Object.assign({ tur: 'oqi', buf: d.data.buffer, w: c.width, h: c.height }, o || {}), [d.data.buffer]); }
  function tekisBlob() { return sorov({ tur: 'tekis', s: 4 }).then(function (r) { if (!r) return null; var c = h('canvas'); c.width = r.w; c.height = r.h; c.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(r.buf), r.w, r.h), 0, 0); return new Promise(function (ok) { c.toBlob(ok, 'image/jpeg', 0.72); }); }).catch(function () { return null; }); }
  function faylKanvas(f) {
    return (window.createImageBitmap ? createImageBitmap(f) : Promise.reject()).catch(function () { return new Promise(function (ok, no) { var i = new Image(); i.onload = function () { ok(i); }; i.onerror = no; i.src = URL.createObjectURL(f); }); }).then(function (b) {
      var w = b.naturalWidth || b.width, q = b.naturalHeight || b.height, s = Math.min(1, 2200 / Math.max(w, q)), c = h('canvas'); c.width = Math.round(w * s); c.height = Math.round(q * s); var x = c.getContext('2d', { willReadFrequently: true }); x.imageSmoothingQuality = 'high'; x.drawImage(b, 0, 0, c.width, c.height); if (b.close) b.close(); return c;
    });
  }
  function mos(r, x) { return r.cfg.n === x.n && r.cfg.k === x.k && r.cfg.idr === x.idr && r.cfg.vr === x.vr && r.cfg.kod === x.kod; }
  function begona(r) { var b = testlar.filter(function (x) { return x !== T && mos(r, x); })[0]; return b ? t('h_begona2', { n: b.nom || t('nomsiz') }) : t('h_begona'); }

  /* ---------- bosh ko'rinish ---------- */
  function varaqSvg(x, o, cls) { var d = h('div', { cls: cls || 'vt-qogoz' }); d.innerHTML = Maket.svg(Maket.chiz(Maket.joyla(cfg(x)), o || matn(x)), 'role="img" aria-label="' + t('tab_varaq') + '"'); return d; }
  function matn(x, s) { return { nom: x.nom || t('nomsiz'), fan: x.fan, guruh: x.guruh, til: x.vtil, ism: s && s.ism, raqam: s ? s.r : null }; }
  function qahramon() {
    var c = { n: 40, k: 4, idr: 2, vr: 1, kod: 355 }, m = Maket.joyla(c), R = 7, K = [], J = [], NS = 'http://www.w3.org/2000/svg', i;
    for (i = 0; i < 40; i++) { R = (R * 73 + 41) % 1009; K.push(R % 4); J.push(R % 11 < 2 ? (K[i] + 1 + R % 3) % 4 : K[i]); }
    var d = varaqSvg(c, { nom: t('nm_nom'), fan: t('nm_fan'), til: til(), ism: 'Karimova Nilufar', raqam: 17 }, 'vt-qogoz'), s = d.firstChild, g = document.createElementNS(NS, 'g'); s.appendChild(g); s.setAttribute('class', 'jon');
    var ball = h('b'), quti = h('div', { cls: 'vt-qahr', 'aria-hidden': 'true' }, h('div', { cls: 'vt-ogma' }, d, h('i', { cls: 'vt-nur' })), h('div', { cls: 'vt-hb' }, ball, h('span', {}, t('x_togri'))));
    function chiz() { var q = 0, z = ''; J.forEach(function (j, i) { var p = m.savol[i][j], k = m.savol[i][K[i]], ok = j === K[i], w = 'style="--k:' + (p[1] / 297).toFixed(3) + '"'; if (ok) q++; z += '<circle class="b" cx="' + p[0] + '" cy="' + p[1] + '" r="' + m.r * 0.92 + '"/><circle class="h ' + (ok ? 't' : 'x') + '" ' + w + ' cx="' + p[0] + '" cy="' + p[1] + '" r="' + (m.r + 0.9) + '"/>'; if (!ok) z += '<circle class="h k" ' + w + ' cx="' + k[0] + '" cy="' + k[1] + '" r="' + (m.r + 0.9) + '"/>'; }); g.innerHTML = z; ball.textContent = q + '/40'; }
    chiz();
    quti.addEventListener('pointermove', function (e) { if (REJIM && REJIM.matches || e.pointerType === 'touch') return; var b = quti.getBoundingClientRect(); quti.style.setProperty('--x', ((e.clientX - b.left) / b.width - 0.5).toFixed(3)); quti.style.setProperty('--y', ((e.clientY - b.top) / b.height - 0.5).toFixed(3)); });
    quti.addEventListener('pointerleave', function () { quti.style.setProperty('--x', 0); quti.style.setProperty('--y', 0); });
    s.addEventListener('click', function (e) { var M = s.getScreenCTM(); if (!M) return; var p = new DOMPoint(e.clientX, e.clientY).matrixTransform(M.inverse()), yb = null, yr = 6; m.savol.forEach(function (a, i) { a.forEach(function (q, j) { var r = Math.hypot(q[0] - p.x, q[1] - p.y); if (r < yr) { yr = r; yb = [i, j]; } }); }); if (yb) { J[yb[0]] = yb[1]; quti.classList.add('qol'); chiz(); } });
    return quti;
  }
  function koBosh() {
    T = null; var F = h('input', { type: 'file', accept: '.json,application/json', hidden: true, on: { change: function () { if (F.files[0]) tikla(F.files[0]); F.value = ''; } } });
    asos.replaceChildren(
      h('section', { cls: 'vt-hero' }, h('div', { cls: 'vt-hm' }, h('h1', { cls: 'vt-h1' }, t('h1')), h('p', {}, t('sub')),
        h('div', { cls: 'vt-qator' }, tug(t('yangi'), 'plus', function () { var x = yangiTest(); T = x; saqla(1); bor(x.id, 'varaq'); }, 'asosiy katta'), tug(t('sinab'), 'olov', namuna, 'katta')),
        h('ol', { cls: 'vt-yol' }, ['y1', 'y2', 'y3', 'y4'].map(function (k, i) { return h('li', {}, h('i', { 'aria-hidden': 'true' }, HARF[i]), t(k)); }))), qahramon()),
      h('section', { cls: 'vt-roy', 'aria-labelledby': 'rh' }, h('div', { cls: 'vt-sh' }, h('h2', { id: 'rh' }, t('testlar')), tug(t('tiklash'), 'zax', function () { F.click(); }, 'kichik'), F),
        testlar.length ? h('ul', { cls: 'vt-tt' }, testlar.map(function (x) {
          var N = x.natija.length, kb = x.kalit.every(function (k) { for (var i = 0; i < x.n; i++) if (k[i] == null) return false; return true; }), o = N && kb ? Tahlil.tahlil(x, 0).ortacha : null;
          return h('li', {}, h('a', { href: '#' + x.id + (N ? '/natija' : '/varaq') }, h('span', { cls: 'vt-hal', style: '--p:' + (o || 0) }, h('b', {}, o == null ? HARF[N ? 2 : kb ? 1 : 0] : son(o) + '%')), h('span', { cls: 'vt-tn' }, h('strong', {}, x.nom || t('nomsiz')), h('small', {}, [t('savolta', { n: x.n }), x.guruh, N ? t('varaqta', { n: N }) : kb ? null : t('kalityoq')].filter(Boolean).join(' · ')))));
        })) : h('p', { cls: 'vt-boq' }, t('maxfiy'))),
      h('section', { cls: 'vt-aniq', 'aria-labelledby': 'ah' }, h('h2', { id: 'ah' }, t('halol')), h('dl', {}, (window.VT_OLCHOV || []).map(function (a) { return h('div', { cls: a[2] || '' }, h('dt', {}, t(a[0])), h('dd', {}, a[1])); })), h('p', {}, t('a_izoh')), h('p', { cls: 'vt-ogoh' }, ik('ogoh'), h('span', {}, t('a_ogoh'))), testlar.length ? h('p', { cls: 'kul' }, t('maxfiy')) : null));
  }

  /* ---------- test sahifasi qobig'i ---------- */
  var TAB = ['varaq', 'kalit', 'skaner', 'natija'];
  function koTest() {
    var ich = h('div', { cls: 'vt-ich', id: 'ich' });
    asos.replaceChildren(h('div', { cls: 'vt-tb' }, h('a', { href: '#', cls: 'vt-orqa' }, ik('orqa'), t('orqaga')), h('h1', { id: 'tnom' }, T.nom || t('nomsiz'))),
      h('nav', { cls: 'vt-tab', 'aria-label': T.nom || t('nomsiz') }, TAB.map(function (k, i) { return h('a', { href: '#' + T.id + '/' + k, 'aria-current': k === tab ? 'page' : null }, h('i', { 'aria-hidden': 'true' }, HARF[i]), h('span', {}, t('tab_' + k))); })), ich);
    ({ varaq: koVaraq, kalit: koKalit, skaner: koSkaner, natija: koNatija })[tab](ich);
  }
  function maydon(n, e, i) { return h('label', { cls: 'vt-m' }, h('span', {}, n), e, i && h('small', {}, i)); }
  function seg(n, qs, qiy, f, och) { var g = h('div', { cls: 'vt-seg', role: 'group', 'aria-label': n }, qs.map(function (q) { return h('button', { type: 'button', 'aria-pressed': String(q[0] === qiy), disabled: !!och || q[2] === false, on: { click: function () { [].forEach.call(g.children, function (b) { b.setAttribute('aria-pressed', 'false'); }); this.setAttribute('aria-pressed', 'true'); f(q[0]); } } }, q[1]); })); return h('div', { cls: 'vt-m' }, h('span', {}, n), g); }

  /* ---------- A: varaq ---------- */
  function koVaraq(I) {
    var qulf = T.natija.length > 0, kor = h('div', { cls: 'vt-kor' });
    function yangila() { var s = T.ismli && T.royxat[0]; kor.replaceChildren(h('div', { cls: 'vt-dasta' + (T.juft ? ' juft' : '') }, varaqSvg(T, matn(T, s)), T.juft && varaqSvg(T, matn(T, T.ismli ? T.royxat[1] : null)))); document.getElementById('tnom').textContent = T.nom || t('nomsiz'); saqla(); }
    function matnli(k, m) { return h('input', { type: 'text', value: T[k], maxLength: m, autocomplete: 'off', on: { input: function () { T[k] = this.value; yangila(); } } }); }
    var ns = h('output', {}, T.n), sl = h('input', { type: 'range', min: '10', max: '100', step: '1', disabled: qulf, 'aria-label': t('savollar') }); sl.value = T.n;
    function nq(v) { T.n = Math.max(10, Math.min(100, v)); if (T.n > 50) T.juft = false; ns.textContent = T.n; sl.value = T.n; yangila(); qog(); }
    sl.addEventListener('input', function () { nq(+sl.value); });
    var qq = h('div'); function qog() { qq.replaceChildren(seg(t('qogoz'), [[false, t('a4')], [true, t('a5'), T.n <= 50]], T.juft, function (v) { T.juft = v; yangila(); }), T.n > 50 ? h('small', { cls: 'kul' }, t('a5') + ': ' + t('a5yoq')) : ''); }
    var rs = h('small'), ry = h('textarea', { rows: '6', spellcheck: 'false', placeholder: 'Aliyev Vali\nKarimova Nilufar' }), im = h('input', { type: 'checkbox', on: { change: function () { T.ismli = im.checked; yangila(); } } }); im.checked = T.ismli; ry.value = T.royxat.map(function (s, i) { return (s.r === i + 1 ? '' : s.r + ' ') + s.ism; }).join('\n');
    function rq() { var mx = Math.pow(10, T.idr), y = T.royxat.filter(function (s) { return s.r >= mx; })[0]; rs.textContent = y ? t('raqam_katta', { r: y.r, x: T.idr }) : t('royxat_s', { n: T.royxat.length }); rs.className = y ? 'qizil' : ''; im.disabled = !T.royxat.length || !!y; if (im.disabled) { T.ismli = im.checked = false; } }
    ry.addEventListener('input', function () { T.royxat = Tahlil.royxatMatn(ry.value); rq(); yangila(); }); rq();
    function varaqlar() { var m = Maket.joyla(cfg(T)); return T.ismli ? T.royxat.map(function (s) { return Maket.chiz(m, matn(T, s)); }) : T.juft ? [Maket.chiz(m, matn(T)), Maket.chiz(m, matn(T))] : [Maket.chiz(m, matn(T))]; }
    I.replaceChildren(h('div', { cls: 'vt-ikki' }, h('div', { cls: 'vt-forma' },
      maydon(t('nom'), matnli('nom', 60)), h('div', { cls: 'vt-juft' }, maydon(t('fan'), matnli('fan', 50)), maydon(t('guruh'), matnli('guruh', 14))),
      qulf && h('p', { cls: 'vt-ogoh' }, ik('qulf'), h('span', {}, t('qulf'), ' ', h('button', { type: 'button', cls: 'vt-hv', on: { click: nusxa } }, t('nusxa')))),
      h('div', { cls: 'vt-m' }, h('span', {}, t('savollar')), h('div', { cls: 'vt-son' }, h('button', { type: 'button', disabled: qulf, 'aria-label': '-1', on: { click: function () { nq(T.n - 1); } } }, '−'), ns, h('button', { type: 'button', disabled: qulf, 'aria-label': '+1', on: { click: function () { nq(T.n + 1); } } }, '+'), sl)),
      h('div', { cls: 'vt-juft' }, seg(t('javoblar'), [[3, 'A–C'], [4, 'A–D'], [5, 'A–E']], T.k, function (v) { T.k = v; T.kalit.forEach(function (k) { k.forEach(function (j, i) { if (j >= v) k[i] = null; }); }); yangila(); }, qulf), seg(t('xona'), [[2, '2'], [3, '3'], [4, '4'], [6, '6']], T.idr, function (v) { T.idr = v; rq(); yangila(); }, qulf)),
      h('div', { cls: 'vt-juft' }, seg(t('variantlar'), [[1, t('bitta')], [2, 'A, B'], [3, 'A–C'], [4, 'A–D']], T.vr, function (v) { T.vr = v; while (T.kalit.length < v) T.kalit.push([]); T.kalit.length = v; yangila(); }, qulf), qq),
      seg(t('vtil'), [['uz', "O'zbekcha"], ['ru', 'Русский'], ['en', 'English'], ['zh', '中文']], T.vtil, function (v) { T.vtil = v; yangila(); }),
      h('details', { cls: 'vt-det', open: T.royxat.length > 0 }, h('summary', {}, t('royxat')), h('p', { cls: 'kul' }, t('royxat_i')), ry, rs, h('label', { cls: 'vt-bel' }, im, h('span', {}, t('ismli'))))),
      h('div', { cls: 'vt-yon' }, h('div', { cls: 'vt-qator' }, tug(t('pdf'), 'pdf', function () { faylBer(Maket.pdf(varaqlar(), { juft: T.juft }), faylNom(T.nom) + '.pdf', 'application/pdf'); }, 'asosiy'), tug(t('chop'), 'chop', function () { chopEt(varaqlar(), T.juft); })), kor, h('p', { cls: 'kul' }, t('chop_i')))));
    qog(); yangila();
  }
  function chopEt(P, juft) {
    var c = document.getElementById('vt-chop'), s = document.getElementById('vt-sahifa') || document.head.appendChild(h('style', { id: 'vt-sahifa' })); s.textContent = '@page{size:A4 ' + (juft ? 'landscape' : 'portrait') + ';margin:0}';
    var H = '', i; for (i = 0; i < P.length; i += juft ? 2 : 1) H += '<div class="bet' + (juft ? ' juft' : '') + '">' + Maket.svg(P[i]) + (juft && P[i + 1] ? Maket.svg(P[i + 1]) : '') + '</div>'; c.innerHTML = H; window.print();
  }
  function nusxa() { var e = T, x = yangiTest({ nom: e.nom, fan: e.fan, guruh: e.guruh, n: e.n, k: e.k, idr: e.idr, vr: e.vr, juft: e.juft, vtil: e.vtil, royxat: JSON.parse(JSON.stringify(e.royxat)), kalit: JSON.parse(JSON.stringify(e.kalit)), birBall: e.birBall, chegara: e.chegara.slice() }); T = x; saqla(1); bor(x.id, 'varaq'); }

  /* ---------- B: kalit ---------- */
  var vq = 0;
  function koKalit(I) {
    if (vq >= T.vr) vq = 0; var K = T.kalit[vq] || (T.kalit[vq] = []), hs = h('p', { cls: 'vt-hs', role: 'status' }), g = h('div', { cls: 'vt-kg', style: '--k:' + T.k });
    function hisob() { var n = 0; for (var i = 0; i < T.n; i++) if (K[i] != null) n++; hs.textContent = t('kiritildi', { a: n, n: T.n }); hs.style.setProperty('--p', n / T.n * 100 + '%'); }
    function belgi(i, j) { K[i] = K[i] === j ? null : j; qator(i); hisob(); saqla(); }
    function qator(i) { [].forEach.call(g.children[i].querySelectorAll('button'), function (b, j) { b.setAttribute('aria-pressed', String(K[i] === j)); b.tabIndex = (K[i] == null ? j === 0 : K[i] === j) ? 0 : -1; }); }
    for (var i = 0; i < T.n; i++) (function (i) { var r = h('div', { cls: 'vt-kq', role: 'group', 'aria-label': t('savol_n', { n: i + 1 }) }, h('b', {}, i + 1)); for (var j = 0; j < T.k; j++) (function (j) { r.appendChild(h('button', { type: 'button', on: { click: function () { belgi(i, j); } } }, HARF[j])); })(j); g.appendChild(r); })(i);
    for (i = 0; i < T.n; i++) qator(i);
    g.addEventListener('keydown', function (e) {
      if (e.ctrlKey || e.metaKey || e.altKey) return; var r = e.target.closest('.vt-kq'); if (!r) return; var i = [].indexOf.call(g.children, r), j = [].indexOf.call(r.querySelectorAll('button'), e.target), c = Tahlil.kalitMatn(e.key.length === 1 ? e.key : '', 1, T.k).k[0], q = null;
      if (c != null) { K[i] = c; qator(i); hisob(); saqla(); q = [Math.min(T.n - 1, i + 1), null]; } else if (e.key === 'ArrowRight') q = [i, (j + 1) % T.k]; else if (e.key === 'ArrowLeft') q = [i, (j + T.k - 1) % T.k]; else if (e.key === 'ArrowDown') q = [Math.min(T.n - 1, i + 1), j]; else if (e.key === 'ArrowUp') q = [Math.max(0, i - 1), j]; else if (e.key === 'Backspace') { K[i] = null; qator(i); hisob(); saqla(); q = [Math.max(0, i - 1), null]; }
      if (q) { e.preventDefault(); var b = g.children[q[0]].querySelectorAll('button'); (q[1] == null ? b[K[q[0]] == null ? 0 : K[q[0]]] : b[q[1]]).focus(); }
    });
    var mt = h('textarea', { rows: '4', spellcheck: 'false', placeholder: t('matn_mas') }), mn = h('small', { role: 'status' });
    mt.addEventListener('input', function () { var r = Tahlil.kalitMatn(mt.value, T.n, T.k); mn.textContent = mt.value.trim() ? t('matn_n', { a: r.topildi }) + (r.ortiqcha ? ', ' + t('matn_o', { a: r.ortiqcha }) : '') : ''; });
    function chg(i) { return h('input', { type: 'number', min: '0', max: '100', inputmode: 'numeric', value: String(T.chegara[i]), on: { change: function () { var v = Math.max(0, Math.min(100, +this.value || 0)); if (i) v = Math.min(v, T.chegara[i - 1]); T.chegara[i] = v; for (var q = i + 1; q < 3; q++) if (T.chegara[q] > v) T.chegara[q] = v; saqla(1); koKalit(I); } } }); }
    I.replaceChildren(h('div', { cls: 'vt-ikki kalit' }, h('div', {}, h('div', { cls: 'vt-sh' }, h('h2', {}, t('kalit_h')), T.vr > 1 && h('div', { cls: 'vt-seg' }, T.kalit.map(function (_, j) { return h('button', { type: 'button', 'aria-pressed': String(j === vq), on: { click: function () { vq = j; koKalit(I); } } }, t('variant_n', { h: HARF[j] })); }))), h('p', { cls: 'kul' }, t('kalit_i')), hs, g),
      h('div', { cls: 'vt-yon' }, tug(t('varaqdan'), 'kam', function () { skTur = 'kalit'; bor(T.id, 'skaner'); }, 'asosiy keng'),
        h('div', { cls: 'vt-quti' }, h('h3', {}, t('matndan')), mt, mn, h('div', { cls: 'vt-qator' }, tug(t('qoy'), 'bel', function () { var r = Tahlil.kalitMatn(mt.value, T.n, T.k); if (!r.topildi) return; r.k.forEach(function (x, i) { if (x != null) K[i] = x; }); saqla(1); koKalit(I); }), tug(t('tozala'), null, function () { K.length = 0; saqla(1); koKalit(I); }, 'kichik'))),
        h('div', { cls: 'vt-quti' }, h('h3', {}, t('baholash')), h('div', { cls: 'vt-uch' }, [5, 4, 3].map(function (b, i) { return maydon(t('baho_dan', { b: b }), chg(i)); })), maydon(t('birball'), h('input', { type: 'number', min: '0.1', step: '0.1', inputmode: 'decimal', value: String(T.birBall), on: { change: function () { T.birBall = Math.max(0.1, +this.value || 1); this.value = T.birBall; saqla(); } } }))))));
    hisob();
  }

  /* ---------- C: skaner ---------- */
  var skTur = 'talaba', kam = null, sess = [];
  function ovoz(f) { try { var A = ovoz.a || (ovoz.a = new (window.AudioContext || window.webkitAudioContext)()), o = A.createOscillator(), g = A.createGain(); o.frequency.value = f; g.gain.setValueAtTime(0.12, A.currentTime); g.gain.exponentialRampToValueAtTime(0.001, A.currentTime + 0.18); o.connect(g); g.connect(A.destination); o.start(); o.stop(A.currentTime + 0.2); } catch (e) { } if (navigator.vibrate) navigator.vibrate(f > 700 ? 40 : [40, 60, 40]); }
  function kamYop() { if (!kam) return; var k = kam; kam = null; k.on = false; if (k.s) k.s.getTracks().forEach(function (x) { x.stop(); }); if (k.qulf) k.qulf.release().catch(function () { }); }
  document.addEventListener('visibilitychange', function () { if (document.hidden && kam) { kamYop(); if (T && tab === 'skaner') koTest(); } });

  function ustChiz(c, r, x) {   // topilgan varaq va belgilar ustiga chizish
    var g = c.getContext('2d'); g.clearRect(0, 0, c.width, c.height); if (!r || !r.ok) return; var rang = r.ishonch === 'yaxshi' ? '#2fe0a0' : '#ffc24b', q = c.width / 700;
    g.lineWidth = 4 * q; g.strokeStyle = rang; g.lineJoin = 'round'; g.shadowColor = rang; g.shadowBlur = 14 * q; g.beginPath(); r.burchaklar.forEach(function (p, i) { g[i ? 'lineTo' : 'moveTo'](p.x, p.y); }); g.closePath(); g.stroke(); g.shadowBlur = 0;
    var K = x && skTur === 'talaba' && r.variant.j >= 0 ? T.kalit[r.variant.j] || [] : []; g.lineWidth = Math.max(2, r.rad * 0.28);
    if (x) r.javob.forEach(function (a, i) { if (a.j < 0) return; var p = r.joy[i][a.j]; g.strokeStyle = a.h === 'shubha' ? '#ffc24b' : K[i] == null ? '#4cc9ff' : K[i] === a.j ? '#2fe0a0' : '#ff6b5e'; g.beginPath(); g.arc(p[0], p[1], r.rad * 1.35, 0, 7); g.stroke(); });
  }
  function natijaYasa(r, javob) { var tg = r.raqam.length && r.raqam.every(function (a) { return a.h === 'aniq'; }), v = r.variant.h === 'aniq' ? r.variant.j : -1; return { id: yangiId(), raqam: tg ? +r.raqam.map(function (a) { return a.j; }).join('') : null, variant: v, javob: (javob || r.javob).map(function (a) { return { j: a.j, h: a.h }; }), ishonchsiz: r.ishonch !== 'yaxshi', sabab: r.sabab, vaqt: Date.now(), rasm: false }; }
  function birXil(a, b) { if (!a || !b || a.raqam !== b.raqam || a.variant !== b.variant) return false; var f = 0; a.javob.forEach(function (x, i) { if (x.j !== b.javob[i].j) f++; }); return f <= Math.max(1, a.javob.length * 0.06); }
  /* natijani testga qo'shish. Takror raqam bo'lsa so'raladi */
  function qabul(x) {
    var eski = x.raqam == null ? null : T.natija.filter(function (y) { return y.raqam === x.raqam; })[0], tst = T, p = tekisBlob();
    if (eski && birXil(eski, x)) return p.then(function () { return { x: eski, takror: true }; });
    function qoy() { return p.then(function (b) { if (b) { x.rasm = true; return yoz('rasm', x.id, b); } }).then(function () { tst.natija.push(x); return yoz('test', tst.id, tst); }).then(function () { return { x: x }; }); }
    if (!eski) return qoy();
    return sora(t('takror', { i: kimi(T, x) }), t('takror_i', { a: ballMatn(Tahlil.ball(T, eski)), b: ballMatn(Tahlil.ball(T, x)) }), [['yangi', t('yangisi'), 'asosiy'], ['eski', t('eskisi')], ['ikki', t('ikkalasi')]]).then(function (j) {
      if (j === 'yangi') { tst.natija = tst.natija.filter(function (y) { return y !== eski; }); yoq('rasm', eski.id); return qoy(); } if (j === 'ikki') { x.raqam = null; return qoy(); } return { x: eski, takror: true };
    });
  }
  function kalitQabul(r) { var v = T.vr === 1 ? 0 : r.variant.h === 'aniq' ? r.variant.j : vq, y = 0; T.kalit[v] = r.javob.map(function (a) { if (a.h === 'aniq') return a.j; y++; return null; }); vq = v; skTur = 'talaba'; kamYop(); saqla(1); ovoz(880); xabar(t('kalit_olindi', { h: HARF[v] }) + (y ? ' ' + t('kalit_shub', { n: y }) : ''), y ? 'sariq' : ''); bor(T.id, 'kalit'); }
  function ballMatn(b) { return b.jami ? b.togri + '/' + b.jami : '–'; }
  function holat(x, b) { if (x.ishonchsiz) return ['sariq', t('ishonchsiz')]; if (x.variant < 0) return ['sariq', t('variant_yoq')]; if (b.shubha) return ['sariq', t('tekshir_n', { n: b.shubha })]; if (x.raqam == null) return ['sariq', t('nomalum')]; return ['', '']; }
  function natijaQator(x, keyin) { var b = Tahlil.ball(T, x), q = holat(x, b); return h('button', { type: 'button', cls: 'vt-nq ' + q[0], on: { click: function () { korib(x, keyin); } } }, h('span', { cls: 'vt-hal', style: '--p:' + b.foiz }, h('b', {}, b.jami ? b.togri : '–')), h('span', { cls: 'vt-tn' }, h('strong', {}, kimi(T, x)), h('small', {}, q[1] || [b.jami ? son(b.foiz) + '%' : t('kalityoq'), b.bosh && b.bosh + ' ' + t('x_bosh'), b.ikki && b.ikki + ' ' + t('x_ikki')].filter(Boolean).join(' · '))), b.baho && h('em', {}, b.baho)); }

  function koSkaner(I) {
    kamYop(); sess = sess.filter(function (s) { return s.t === T.id && (s.xato || T.natija.indexOf(s.x) >= 0); });
    var vid = h('video', { muted: true, playsinline: '', autoplay: true }), ust = h('canvas', { cls: 'vt-ust' }), rasmK = h('canvas', { cls: 'vt-rk', hidden: true }), yoz1 = h('p', { cls: 'vt-yr', role: 'status' }, t('sk_bosh')), kat = h('div', { cls: 'vt-kat', 'aria-hidden': 'true' }), roy = h('div', { cls: 'vt-nr' });
    var stg = h('div', { cls: 'vt-stage' }, h('div', { cls: 'vt-ekran' }, vid, rasmK, ust, h('i', { cls: 'vt-bur' }), kat), yoz1), F = h('input', { type: 'file', accept: 'image/*', multiple: true, hidden: true, on: { change: function () { var f = [].slice.call(F.files); F.value = ''; if (f.length) fayllar(f); } } });
    var kb = tug(t('kamera'), 'kam', function () { kam ? (kamYop(), koTest()) : kamOch(); }, 'asosiy katta'), nb = tug(t('chiroq'), 'nur', function () { var tr = kam && kam.s.getVideoTracks()[0]; if (!tr) return; kam.nur = !kam.nur; tr.applyConstraints({ advanced: [{ torch: kam.nur }] }).catch(function () { }); nb.setAttribute('aria-pressed', String(kam.nur)); }, '', { hidden: true });
    var kalitBor = T.kalit.some(function (k) { return k.some(function (x) { return x != null; }); });
    function royChiz() { sess = sess.filter(function (s) { return s.xato || T.natija.indexOf(s.x) >= 0; }); roy.replaceChildren.apply(roy, sess.length ? sess.slice().reverse().map(function (s) { return s.xato ? h('div', { cls: 'vt-nq qizil' }, h('span', { cls: 'vt-hal' }, h('b', {}, '!')), h('span', { cls: 'vt-tn' }, h('strong', {}, s.nom), h('small', {}, s.xato))) : natijaQator(s.x, royChiz); }) : [h('p', { cls: 'vt-boq' }, t('navbat_b'))]); }
    function ayt(s, c) { if (yoz1.textContent !== s) yoz1.textContent = s; yoz1.className = 'vt-yr ' + (c || ''); }
    function katta(x) { var b = Tahlil.ball(T, x); kat.className = 'vt-kat'; void kat.offsetWidth; kat.replaceChildren(h('b', {}, ballMatn(b)), h('span', {}, kimi(T, x))); kat.className = 'vt-kat on' + (b.kutadi ? ' sariq' : ''); }
    function qosh1(o) { if (!o.takror || !sess.some(function (s) { return s.x === o.x; })) { sess = sess.filter(function (s) { return s.x !== o.x; }); sess.push({ t: T.id, x: o.x }); } royChiz(); }

    function kamOch() {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) { ayt(t('kam_yoq'), 'xato'); return; }
      var K = kam = { on: true }; try { ovoz.a = ovoz.a || new (window.AudioContext || window.webkitAudioContext)(); ovoz.a.resume(); } catch (e) { }
      navigator.mediaDevices.getUserMedia({ audio: false, video: { facingMode: { ideal: 'environment' }, width: { ideal: 1920 }, height: { ideal: 1080 } } }).then(function (s) {
        if (kam !== K) { s.getTracks().forEach(function (x) { x.stop(); }); return; } K.s = s; vid.srcObject = s; rasmK.hidden = true; vid.hidden = false; stg.classList.add('yoniq'); kb.lastChild.textContent = t('toxtat'); kb.classList.remove('asosiy');
        var tr = s.getVideoTracks()[0], im = tr.getCapabilities ? tr.getCapabilities() : {}; if (im.torch) nb.hidden = false; if (im.focusMode && im.focusMode.indexOf('continuous') >= 0) tr.applyConstraints({ advanced: [{ focusMode: 'continuous' }] }).catch(function () { });
        if (navigator.wakeLock) navigator.wakeLock.request('screen').then(function (q) { if (kam === K) K.qulf = q; else q.release(); }).catch(function () { });
        if (innerWidth < 901) stg.scrollIntoView({ block: 'start', behavior: REJIM && REJIM.matches ? 'auto' : 'smooth' }); return vid.play().then(function () { aylan(K); });
      }).catch(function () { if (kam === K) { kamYop(); ayt(t('kam_yoq'), 'xato'); kb.lastChild.textContent = t('kamera'); kb.classList.add('asosiy'); } });
    }
    function aylan(K) {
      var c = h('canvas'), x = c.getContext('2d', { willReadFrequently: true }), old = null, songi = null, n = 0, yaxshi = 0;
      function keyingi(ms) { if (kam === K && K.on) setTimeout(kadr, ms); }
      function kadr() {
        if (kam !== K) return; var w = vid.videoWidth, q = vid.videoHeight; if (!w) return keyingi(120); var s = Math.min(1, 1700 / Math.max(w, q)); w = Math.round(w * s); q = Math.round(q * s); if (c.width !== w || c.height !== q) { c.width = w; c.height = q; ust.width = w; ust.height = q; stg.style.setProperty('--n', w / q); }
        x.drawImage(vid, 0, 0, w, q);
        kanvasOqi(c, { jonli: true, navbat: n++ }).then(function (r) {
          if (kam !== K) return; ustChiz(ust, r, r.ok && mos(r, T));
          if (!r.ok) { if (old && ++yaxshi > 2) { old = null; } if (!songi || n - (songi.n || 0) > 8) ayt(t(r.sabab === 'kod' ? 'h_kod' : r.sabab === 'chet' ? 'h_chet' : 'h_burchak')); return keyingi(20); }
          if (!mos(r, T)) { old = null; ayt(begona(r), 'xato'); return keyingi(200); }
          if (r.ishonch !== 'yaxshi') { old = null; ayt(t('h_sifat') + ': ' + r.sabab.map(function (k) { return t('s_' + k); }).join(', '), 'sariq'); return keyingi(20); }
          yaxshi = 0; var y = natijaYasa(r); if (songi && birXil(songi, y)) { songi.n = n; ayt(t('h_qabul'), 'yashil'); return keyingi(120); }
          var j = Tahlil.birlashtir(old, r); old = r; if (!j) { ayt(t('h_ushla'), 'yashil'); return keyingi(10); }
          if (skTur === 'kalit') { r.javob = j; return kalitQabul(r); }
          y = natijaYasa(r, j); return qabul(y).then(function (o) { songi = { raqam: y.raqam, variant: y.variant, javob: y.javob, n: n }; if (kam !== K) return; old = null; qosh1(o); katta(o.x); ovoz(Tahlil.ball(T, o.x).kutadi ? 520 : 880); ayt(t('h_qabul'), 'yashil'); keyingi(500); });
        }).catch(function () { keyingi(400); });
      }
      kadr();
    }
    function korsat(c) { kamYop(); vid.hidden = true; rasmK.hidden = false; rasmK.width = ust.width = c.width; rasmK.height = ust.height = c.height; rasmK.getContext('2d').drawImage(c, 0, 0); ust.getContext('2d').clearRect(0, 0, c.width, c.height); stg.classList.add('yoniq'); stg.style.setProperty('--n', c.width / c.height); }
    function bittaRasm(c, nom) {
      korsat(c); stg.classList.add('oqi'); return kanvasOqi(c).then(function (r) {
        stg.classList.remove('oqi'); ustChiz(ust, r, r.ok && mos(r, T));
        if (!r.ok) { sess.push({ t: T.id, nom: nom, xato: t('oqilmadi') + ': ' + t(r.sabab === 'kod' ? 'h_kod' : r.sabab === 'chet' ? 'h_chet' : 'h_burchak') }); royChiz(); return; }
        if (!mos(r, T)) { sess.push({ t: T.id, nom: nom, xato: begona(r) }); royChiz(); return; }
        if (skTur === 'kalit') { if (r.ishonch !== 'yaxshi') { ayt(t('ishonchsiz') + ': ' + r.sabab.map(function (k) { return t('s_' + k); }).join(', '), 'sariq'); return; } kalitQabul(r); return 'kalit'; }
        return qabul(natijaYasa(r)).then(function (o) { qosh1(o); katta(o.x); });
      });
    }
    function fayllar(L) {
      var i = 0, tst = T; (function keyin() { if (T !== tst || tab !== 'skaner' || !stg.isConnected) return; if (i >= L.length) { ayt(t('sk_bosh')); return; } var f = L[i++]; ayt(t('oqilyapti', { a: i, n: L.length })); faylKanvas(f).then(function (c) { return bittaRasm(c, f.name); }, function () { sess.push({ t: T.id, nom: f.name, xato: t('ochilmadi') }); royChiz(); }).catch(function () { stg.classList.remove('oqi'); sess.push({ t: T.id, nom: f.name, xato: t('oqilmadi') }); royChiz(); }).then(function (k) { if (k !== 'kalit') setTimeout(keyin, L.length > 1 ? 250 : 0); else L.length = 0; }); })();
    }
    I.replaceChildren(h('div', { cls: 'vt-sk' }, h('div', {}, h('div', { cls: 'vt-sh' }, h('div', { cls: 'vt-seg' }, [['talaba', t('sk_talaba')], ['kalit', t('sk_kalit')]].map(function (q) { return h('button', { type: 'button', 'aria-pressed': String(q[0] === skTur), on: { click: function () { skTur = q[0]; koTest(); } } }, q[1]); }))),
      skTur === 'talaba' && !kalitBor && h('p', { cls: 'vt-ogoh' }, ik('ogoh'), h('span', {}, t('kalit_oldin'), ' ', h('a', { href: '#' + T.id + '/kalit' }, t('tab_kalit')))), stg, h('div', { cls: 'vt-qator' }, kb, tug(t('rasm'), 'rasm', function () { F.click(); }, 'katta'), nb, F)), h('section', { cls: 'vt-nav' }, h('h2', {}, t('navbat')), roy)));
    royChiz(); koSkaner.rasm = bittaRasm; koSkaner.ayt = ayt; vid.hidden = false;
  }

  /* ---------- varaqni ko'rib chiqish ---------- */
  function korib(x, keyin) {
    var m = Maket.joyla(cfg(T)), NS = 'http://www.w3.org/2000/svg', ust = document.createElementNS(NS, 'svg'), url = null, img = h('div', { cls: 'vt-img' }), pan = h('div', { cls: 'vt-pan' }); ust.setAttribute('viewBox', '0 0 210 297');
    ol('rasm', x.id).then(function (b) { if (b) { url = URL.createObjectURL(b); img.prepend(h('img', { src: url, alt: t('tab_varaq') })); } else { img.prepend(varaqSvg(T, matn(T, { ism: x.raqam == null ? '' : kimi(T, x), r: x.raqam || 0 }), 'vt-qogoz')); img.classList.add('chizma'); } });
    function chiz() {
      var K = T.kalit[Math.max(0, x.variant)] || [], z = '', b = Tahlil.ball(T, x);
      x.javob.forEach(function (a, i) { m.savol[i].forEach(function (p, j) { var c = '', k = K[i] === j; if (a.j === j) c = a.h === 'shubha' ? 's' : K[i] == null ? 'n' : k ? 't' : 'x'; else if (k) c = 'k'; if (a.h === 'ikki' && j === 0) z += '<rect class="i" x="' + (m.savol[i][0][0] - m.r - 1) + '" y="' + (p[1] - m.r - 0.6) + '" width="' + (m.savol[i][T.k - 1][0] - m.savol[i][0][0] + 2 * m.r + 2) + '" height="' + (2 * m.r + 1.2) + '" rx="' + (m.r + 0.6) + '"/>'; z += '<circle class="' + c + (a.q ? ' q' : '') + '" data-i="' + i + '" data-j="' + j + '" cx="' + p[0] + '" cy="' + p[1] + '" r="' + (m.r + 0.5) + '"/>'; }); }); ust.innerHTML = z;
      var bor = {}; T.natija.forEach(function (y) { if (y !== x && y.raqam != null) bor[y.raqam] = 1; });
      var kim = T.royxat.length ? h('select', { on: { change: function () { x.raqam = this.value === '' ? null : +this.value; saqla(1); chiz(); } } }, h('option', { value: '' }, t('tanla')), x.raqam != null && !talaba(T, x.raqam) && h('option', { value: String(x.raqam) }, t('raqamli', { r: x.raqam })), T.royxat.map(function (s) { return h('option', { value: String(s.r), disabled: !!bor[s.r] }, s.r + '. ' + s.ism); })) : h('input', { type: 'number', min: '0', inputmode: 'numeric', on: { change: function () { x.raqam = this.value === '' ? null : Math.max(0, Math.floor(+this.value)); saqla(1); chiz(); } } }); kim.value = x.raqam == null ? '' : String(x.raqam);
      var gr = [['shubha', 'x_shubha', 'sariq'], ['ikki', 'x_ikki', 'sariq'], ['bosh', 'x_bosh', 'kul'], ['xato', 'x_xato', 'qizil']];
      pan.replaceChildren(); qosh(pan, [h('div', { cls: 'vt-pb' }, h('b', {}, ballMatn(b)), h('span', {}, b.jami ? son(b.foiz, 1) + '%' : '', b.baho && h('em', {}, b.baho))),
        h('label', { cls: 'vt-m' }, h('span', {}, T.royxat.length ? t('kimniki') : t('raqam_yoz')), kim), T.vr > 1 && seg(t('variantlar'), T.kalit.map(function (_, j) { return [j, HARF[j]]; }), x.variant, function (v) { x.variant = v; saqla(1); chiz(); }),
        x.ishonchsiz && h('p', { cls: 'vt-ogoh' }, ik('ogoh'), h('span', {}, t('ishonchsiz') + ': ' + x.sabab.map(function (k) { return t('s_' + k); }).join(', '))),
        gr.map(function (q) { var L = []; b.q.forEach(function (s, i) { if (s === q[0]) L.push(i); }); return L.length ? h('div', { cls: 'vt-gr ' + q[2] }, h('span', {}, t(q[1])), h('div', {}, L.map(function (i) { return h('button', { type: 'button', on: { click: function () { yurit(i); } } }, i + 1); }))) : null; }),
        h('p', { cls: 'kul' }, t('kor_i')),
        h('div', { cls: 'vt-qator' }, (x.ishonchsiz || b.shubha) ? tug(x.ishonchsiz ? t('tasdiq_i') : t('tasdiq'), 'bel', function () { x.ishonchsiz = false; x.javob.forEach(function (a) { if (a.h === 'shubha') { a.h = a.j >= 0 ? 'aniq' : 'bosh'; a.q = 1; } }); saqla(1); chiz(); }, 'asosiy') : null,
          tug(t('ochir'), 'och', function () { sora(t('ochir_s', { n: kimi(T, x) }), t('varaq_ochir_i'), [['ha', t('ochir'), 'xavf'], ['', t('bekor')]]).then(function (j) { if (j !== 'ha') return; T.natija = T.natija.filter(function (y) { return y !== x; }); yoq('rasm', x.id); saqla(1); d.close(); }); }, 'kichik'))]);
    }
    function yurit(i) { var c = ust.querySelectorAll('[data-i="' + i + '"]')[0]; ust.querySelectorAll('.yon').forEach(function (e) { e.classList.remove('yon'); }); ust.querySelectorAll('[data-i="' + i + '"]').forEach(function (e) { e.classList.add('yon'); }); c.scrollIntoView({ block: 'center', inline: 'center', behavior: REJIM && REJIM.matches ? 'auto' : 'smooth' }); }
    ust.addEventListener('click', function (e) { var c = e.target.closest('circle'); if (!c) return; var a = x.javob[+c.dataset.i], j = +c.dataset.j; if (a.j === j && a.h === 'aniq') { a.j = -1; a.h = 'bosh'; } else { a.j = j; a.h = 'aniq'; } a.q = 1; saqla(1); chiz(); });
    img.appendChild(ust); chiz();
    var d = oyna('vt-korib', [h('div', { cls: 'vt-dh' }, h('h2', {}, t('korish')), h('button', { type: 'button', cls: 'vt-x', 'aria-label': t('yopish'), on: { click: function () { d.close(); } } }, ik('yop'))), h('div', { cls: 'vt-dk' }, h('div', { cls: 'vt-iw' }, img), pan)], function () { if (url) URL.revokeObjectURL(url); if (keyin) keyin(); });
  }

  /* ---------- D: natija ---------- */
  var nv = 0, tanS = null;
  function koNatija(I) {
    function qayta() { koNatija(I); }
    if (nv >= T.vr) nv = 0;
    if (!T.natija.length) { I.replaceChildren(h('div', { cls: 'vt-yoq' }, h('p', {}, t('n_bosh')), h('a', { cls: 'vt-t asosiy katta', href: '#' + T.id + '/skaner' }, ik('kam'), h('span', {}, t('tab_skaner')))), pastki()); return; }
    var B = T.natija.map(function (x) { return { x: x, b: Tahlil.ball(T, x) }; }), kut = B.filter(function (e) { return e.b.kutadi; }), ok = B.filter(function (e) { return !e.b.kutadi && e.b.jami; }), fz = ok.map(function (e) { return e.b.foiz; }).sort(function (a, b) { return a - b; }), N = fz.length;
    var R = Tahlil.tahlil(T, nv), kalitsiz = 0; for (var i = 0; i < T.n; i++) if ((T.kalit[nv] || [])[i] == null) kalitsiz++;
    var gs = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0]; fz.forEach(function (f) { gs[Math.min(9, Math.floor(f / 10))]++; }); var gm = Math.max.apply(0, gs) || 1;
    var sr = B.slice().sort(function (a, b) { return (b.b.kutadi - a.b.kutadi) || b.b.foiz - a.b.foiz; }), yoqT = T.royxat.filter(function (s) { return !T.natija.some(function (x) { return x.raqam === s.r; }); });
    function kat(n, v, c) { return h('div', { cls: c || '' }, h('dt', {}, n), h('dd', {}, v)); }
    var bat = h('div', { cls: 'vt-bat', 'aria-live': 'polite' }), dg = h('div', { cls: 'vt-sg' });
    function savolKor(i) {
      tanS = i; [].forEach.call(dg.children, function (b, q) { b.setAttribute('aria-pressed', String(q === i)); }); var s = R.savol[i]; if (!s) return; var k = (T.kalit[nv] || [])[i], mx = Math.max(1, R.N);
      bat.replaceChildren(h('h3', {}, t('savol_n', { n: i + 1 }), s.hukm && h('span', { cls: 'vt-hk ' + s.hukm }, t('hk_' + s.hukm))), h('div', { cls: 'vt-us' }, s.tan.slice(0, T.k).map(function (n, j) { return h('div', { cls: k === j ? 't' : '' }, h('i', {}, HARF[j]), h('u', { style: '--p:' + n / mx * 100 + '%' }), h('b', {}, n)); }), (s.bosh || s.ikki) ? h('p', { cls: 'kul' }, [s.bosh && s.bosh + ' ' + t('x_bosh'), s.ikki && s.ikki + ' ' + t('x_ikki')].filter(Boolean).join(', ')) : null),
        s.p == null ? '' : h('dl', { cls: 'vt-kd' }, kat(t('qiyinlik'), son(s.p * 100) + '%'), s.D != null && kat(t('ajratish'), son(s.D, 2), s.D < 0 ? 'qizil' : '')), h('p', { cls: 'kul' }, s.D != null ? t('ajr_i') : t('ajr_kam')));
    }
    R.savol.forEach(function (s) { dg.appendChild(h('button', { type: 'button', 'aria-pressed': 'false', cls: (s.hukm === 'teskari' ? 'tes ' : '') + (s.p != null && s.p < 0.36 ? 'toq' : ''), style: '--p:' + (s.p == null ? 0 : Math.round((1 - s.p) * 100)) + '%', 'aria-label': t('savol_n', { n: s.i + 1 }) + (s.p == null ? '' : ', ' + son(s.p * 100) + '%'), on: { click: function () { savolKor(s.i); } } }, s.i + 1)); });
    var kx = R.savol.filter(function (s) { return s.xato > 0; }).sort(function (a, b) { return b.xato - a.xato; }).slice(0, 5);
    I.replaceChildren(
      kut.length ? h('p', { cls: 'vt-ogoh' }, ik('ogoh'), h('span', {}, t('kutadi', { n: kut.length }), ' ', h('button', { type: 'button', cls: 'vt-hv', on: { click: function () { korib(kut[0].x, qayta); } } }, t('kutgan')))) : '', kalitsiz ? h('p', { cls: 'vt-ogoh' }, ik('ogoh'), h('span', {}, t('yetmaydi', { n: kalitsiz }), ' ', h('a', { href: '#' + T.id + '/kalit' }, t('tab_kalit')))) : '',
      h('section', { cls: 'vt-um' }, h('dl', { cls: 'vt-kd katta' }, kat(t('ortacha'), N ? son(fz.reduce(function (a, b) { return a + b; }, 0) / N, 1) + '%' : '–', 'bosh'), kat(t('mediana'), N ? son((fz[(N - 1) >> 1] + fz[N >> 1]) / 2, 1) + '%' : '–'), kat(t('eng'), N ? son(fz[N - 1], 1) + '%' : '–'), kat(t('past'), N ? son(fz[0], 1) + '%' : '–'), R.kr20 != null && T.vr === 1 && kat(t('kr'), son(R.kr20, 2))),
        h('figure', { cls: 'vt-gis' }, h('figcaption', {}, t('taqsim')), h('div', { role: 'img', 'aria-label': gs.map(function (g, i) { return i * 10 + '-' + (i * 10 + 10) + '%: ' + g; }).join('; ') }, gs.map(function (g, i) { return h('span', { style: '--g:' + g / gm * 104 }, h('b', {}, g || ''), h('i'), h('small', {}, i * 10)); })))),
      h('section', { cls: 'vt-ikki nat' }, h('div', {}, h('div', { cls: 'vt-sh' }, h('h2', {}, t('talabalar')), tug(t('excel'), 'jad', excel, 'asosiy')), h('div', { cls: 'vt-nr' }, sr.map(function (e) { return natijaQator(e.x, qayta); }), yoqT.map(function (s) { return h('div', { cls: 'vt-nq yoqol' }, h('span', { cls: 'vt-hal' }, h('b', {}, '–')), h('span', { cls: 'vt-tn' }, h('strong', {}, s.ism), h('small', {}, t('kelmagan')))); }))),
        h('div', { cls: 'vt-yon' }, h('div', { cls: 'vt-sh' }, h('h2', {}, t('tahlil')), T.vr > 1 && h('div', { cls: 'vt-seg' }, T.kalit.map(function (_, j) { return h('button', { type: 'button', 'aria-pressed': String(j === nv), on: { click: function () { nv = j; tanS = null; qayta(); } } }, HARF[j]); }))), h('p', { cls: 'kul' }, t('tahlil_i')), dg, kx.length ? h('p', { cls: 'vt-kx' }, h('span', {}, t('kop_xato')), kx.map(function (s) { return h('button', { type: 'button', on: { click: function () { savolKor(s.i); } } }, h('b', {}, s.i + 1), ' ' + son((1 - s.p) * 100) + '%'); })) : '', bat)), pastki());
    if (R.N) savolKor(tanS != null && R.savol[tanS] ? tanS : kx.length ? kx[0].i : 0);
  }
  function pastki() { return h('div', { cls: 'vt-qator past' }, tug(t('zaxira'), 'zax', function () { faylBer(JSON.stringify({ dastur: 'varaq-tekshirgich', v: 1, test: Object.assign({}, T, { natija: T.natija.map(function (x) { return Object.assign({}, x, { rasm: false }); }) }) }), faylNom(T.nom) + '-zaxira.json', 'application/json'); }, 'kichik'), tug(t('nusxa'), 'nus', nusxa, 'kichik'), tug(t('test_ochir'), 'och', function () { sora(t('ochir_s', { n: T.nom || t('nomsiz') }), t('ochir_i'), [['ha', t('ochir'), 'xavf'], ['', t('bekor')]]).then(function (j) { if (j !== 'ha') return; clearTimeout(saqT); T.natija.forEach(function (x) { yoq('rasm', x.id); }); yoq('test', T.id); testlar = testlar.filter(function (x) { return x !== T; }); location.hash = ''; }); }, 'kichik')); }
  function tikla(f) {
    f.text().then(function (s) {
      var o = JSON.parse(s), x = o.test, but = Number.isInteger; if (o.dastur !== 'varaq-tekshirgich' || !x || !but(x.n) || x.n < 10 || x.n > 100 || !but(x.k) || x.k < 3 || x.k > 5 || !but(x.idr) || x.idr < 1 || x.idr > 6 || !but(x.vr) || x.vr < 1 || x.vr > 4 || !but(x.kod) || !Array.isArray(x.kalit) || !Array.isArray(x.natija) || !Array.isArray(x.royxat)) throw 0;
      function str(v, m) { return typeof v === 'string' ? v.slice(0, m) : ''; }
      function jv(v) { return but(v) && v >= 0 && v < x.k ? v : null; }
      var kod = x.kod & 1023, y = yangiTest({ nom: str(x.nom, 60), fan: str(x.fan, 50), guruh: str(x.guruh, 14), n: x.n, k: x.k, idr: x.idr, vr: x.vr, juft: !!x.juft && x.n <= 50, vtil: Maket.MATN[x.vtil] ? x.vtil : 'uz', birBall: +x.birBall > 0 ? +x.birBall : 1, chegara: Array.isArray(x.chegara) && x.chegara.length === 3 ? x.chegara.map(Number).map(function (c) { return isFinite(c) ? c : 60; }) : [90, 70, 60] });
      y.royxat = x.royxat.filter(function (s) { return s && but(s.r); }).map(function (s) { return { r: s.r, ism: str(s.ism, 60) }; }); y.kalit = []; for (var v = 0; v < x.vr; v++) y.kalit.push((Array.isArray(x.kalit[v]) ? x.kalit[v] : []).slice(0, x.n).map(jv));
      y.natija = x.natija.filter(function (r) { return r && Array.isArray(r.javob) && r.javob.length === x.n; }).map(function (r) { return { id: yangiId(), raqam: but(r.raqam) ? r.raqam : null, variant: but(r.variant) && r.variant < x.vr ? r.variant : -1, ishonchsiz: !!r.ishonchsiz, sabab: (r.sabab || []).filter(function (k) { return /^[a-z]+$/.test(k); }), vaqt: +r.vaqt || 0, rasm: false, javob: r.javob.map(function (a) { var j = jv(a && a.j), q = a && ['aniq', 'bosh', 'ikki', 'shubha'].indexOf(a.h) >= 0 ? a.h : 'shubha'; return { j: j == null ? -1 : j, h: j == null && q === 'aniq' ? 'bosh' : q }; }) }; });
      if (!testlar.some(function (z) { return z !== y && z.kod === kod; })) y.kod = kod; T = y; return saqla(1).then(function () { xabar(t('tiklandi')); bor(y.id, y.natija.length ? 'natija' : 'varaq'); });
    }).catch(function () { xabar(t('tiklanmadi'), 'xato'); });
  }
  function excel() {
    yukla('xlsx.js').then(function () {
      var S = function (k) { return { v: t(k), s: 'bosh' }; }, NT = [[{ v: T.nom || t('nomsiz'), s: 'sarlavha' }], [[T.fan, T.guruh, new Date().toLocaleDateString('ru-RU')].filter(Boolean).join(' · ')], [], [S('xl_raqam'), S('talaba'), S('xl_variant'), S('ballh'), S('xl_foiz'), S('bahoh'), S('x_togri'), S('x_xato'), S('x_bosh'), S('x_ikki'), S('xl_holat')]], JV = [[S('xl_raqam'), S('talaba'), S('xl_variant')]], i;
      for (i = 0; i < T.n; i++) JV[0].push({ v: i + 1, s: 'bosh' });
      T.natija.slice().sort(function (a, b) { return (a.raqam == null ? 1e9 : a.raqam) - (b.raqam == null ? 1e9 : b.raqam); }).forEach(function (x) {
        var b = Tahlil.ball(T, x), ho = holat(x, b), vh = T.vr > 1 ? { v: x.variant < 0 ? '?' : HARF[x.variant], s: 'markaz' } : { v: 'A', s: 'markaz' }, tk = ho[0] ? ho[1] : '';
        NT.push([{ v: x.raqam, s: 'markaz' }, x.raqam == null ? t('nomalum') : (talaba(T, x.raqam) || {}).ism || '', vh, { v: Math.round(b.ball * 100) / 100, s: 'qalin' }, { v: b.foiz / 100, s: 'foiz' }, { v: b.baho, s: b.baho ? b.baho === 2 ? 'qizil' : b.baho === 5 ? 'yashil' : 'markaz' : 'sariq' }, { v: b.togri, s: 'markaz' }, { v: b.xato, s: 'markaz' }, { v: b.bosh, s: 'markaz' }, { v: b.ikki, s: 'markaz' }, { v: tk, s: tk ? 'sariq' : '' }]);
        JV.push([{ v: x.raqam, s: 'markaz' }, x.raqam == null ? t('nomalum') : (talaba(T, x.raqam) || {}).ism || '', vh].concat(x.javob.map(function (a, q) { return { v: a.h === 'bosh' ? '–' : a.h === 'ikki' ? '2' : HARF[a.j] + (a.h === 'shubha' ? '?' : ''), s: { togri: 'yashil', xato: 'qizil', bosh: 'kul', ikki: 'sariq', shubha: 'sariq', kalitsiz: 'markaz' }[b.q[q]] }; })));
      });
      T.royxat.forEach(function (s) { if (!T.natija.some(function (x) { return x.raqam === s.r; })) NT.push([{ v: s.r, s: 'markaz' }, s.ism, null, null, null, null, null, null, null, null, { v: t('kelmagan'), s: 'kul' }]); });
      var SV = [], KL = [[S('xl_savol')].concat(T.kalit.map(function (_, j) { return { v: t('variant_n', { h: HARF[j] }), s: 'bosh' }; }))];
      T.kalit.forEach(function (_, v) { var R = Tahlil.tahlil(T, v); if (T.vr > 1) SV.push([{ v: t('variant_n', { h: HARF[v] }), s: 'sarlavha' }]); SV.push([S('xl_savol'), S('tab_kalit'), S('qiyinlik'), S('x_xato'), S('ajratish'), S('xl_rpb')].concat(HARF.slice(0, T.k).split('').map(function (c) { return { v: c, s: 'bosh' }; }), [S('x_bosh'), S('x_ikki'), S('xl_xulosa')])); R.savol.forEach(function (s) { SV.push([{ v: s.i + 1, s: 'markaz' }, { v: HARF[(T.kalit[v] || [])[s.i]] || '', s: 'markaz' }, { v: s.p, s: 'foiz' }, { v: s.xato, s: 'markaz' }, { v: s.D, s: 'son2' }, { v: s.r, s: 'son2' }].concat(s.tan.slice(0, T.k).map(function (n, j) { return { v: n, s: j === (T.kalit[v] || [])[s.i] ? 'yashil' : 'markaz' }; }), [{ v: s.bosh, s: 'markaz' }, { v: s.ikki, s: 'markaz' }, s.hukm ? t('hk_' + s.hukm) : ''])); }); SV.push([]); });
      for (i = 0; i < T.n; i++) KL.push([{ v: i + 1, s: 'markaz' }].concat(T.kalit.map(function (k) { return { v: HARF[k[i]] || '', s: 'markaz' }; })));
      var jv = [8, 28, 9]; for (i = 0; i < T.n; i++) jv.push(5);
      faylBer(Xlsx.yasa([{ nom: t('tab_natija'), eni: [9, 30, 10, 9, 9, 8, 9, 8, 14, 13, 26], muzlat: { x: 0, y: 4 }, q: NT }, { nom: t('xl_javob'), eni: jv, muzlat: { x: 2, y: 1 }, q: JV }, { nom: t('tahlil'), eni: [9, 8, 18, 9, 22, 22, 6, 6, 6, 6, 14, 14, 44].slice(0, 6).concat(HARF.slice(0, T.k).split('').map(function () { return 6; }), [15, 13, 46]), q: SV }, { nom: t('tab_kalit'), eni: [9, 12, 12, 12, 12], q: KL }]), faylNom((T.nom || t('nomsiz')) + ' ' + T.guruh) + '.xlsx', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
    }).catch(function () { xabar(t('ochilmadi'), 'xato'); });
  }

  /* ---------- namuna: sun'iy suratlar haqiqiy skanerdan o'tadi ---------- */
  function namuna() {
    var ism = ['Aliyev Jasur', 'Karimova Nilufar', 'Rasulov Bekzod', "To'xtayeva Malika", 'Yusupov Sardor', 'Ergasheva Dilnoza', "G'aniyev Otabek", 'Saidova Kamola', 'Umarov Shohruh', "O'rinova Zilola", 'Xolmatov Aziz', 'Qodirova Sevinch'], K = [], i, us = Date.now() % 100000;
    for (i = 0; i < 20; i++) K.push(Math.floor(Math.random() * 4));
    var x = yangiTest({ nom: t('nm_nom'), fan: t('nm_fan'), guruh: '101', n: 20, k: 4, idr: 2, vr: 1, royxat: ism.map(function (s, i) { return { r: i + 1, ism: s }; }), kalit: [K] }); T = x; sess = []; skTur = 'talaba'; saqla(1); bor(x.id, 'skaner'); xabar(t('nm_h'));
    yukla('namuna.js').then(function () {
      var q = 0, qiy = K.map(function (_, i) { return 0.15 + 0.7 * ((i * 7) % 20) / 20; });
      (function keyin() {
        if (T !== x || tab !== 'skaner') return; if (q >= 12) { xabar(t('tayyor')); setTimeout(function () { if (T === x && tab === 'skaner') bor(x.id, 'natija'); }, 900); return; }
        var ku = 0.95 - 0.06 * q, j = K.map(function (k, i) { return Math.random() < 1 / (1 + Math.exp(-(ku - qiy[i]) * 6)) ? k : (k + 1 + Math.floor(Math.random() * 3)) % 4; }), n = ('0' + (q + 1)).slice(-2);
        var tl = Namuna.toldir({ cfg: cfg(x), matn: matn(x, null), urug: us + q, javob: j, raqam: n }), sh = Object.assign(Namuna.sharoit(q % 3 ? 'orta' : 'oson', us + q), { w: 900, h: 1200, xira: 0.4, qaltir: 0, shovqin: 5 }), c = Namuna.surat(tl, sh); q++;
        koSkaner.ayt(t('oqilyapti', { a: q, n: 12 })); koSkaner.rasm(c, n).then(function () { setTimeout(keyin, 420); }, function () { setTimeout(keyin, 100); });
      })();
    }).catch(function () { xabar(t('ochilmadi'), 'xato'); });
  }

  /* ---------- yo'llar ---------- */
  function bor(id, tb) { var x = '#' + id + '/' + tb; if (location.hash === x) yol(); else location.hash = x; }
  function yol() {
    kamYop(); var q = location.hash.slice(1).split('/'), x = testlar.filter(function (y) { return y.id === q[0]; })[0]; var eski = T && tab;
    if (!x) { if (T) { clearTimeout(saqT); if (testlar.indexOf(T) >= 0) saqla(1); } koBosh(); window.scrollTo(0, 0); return; }
    if (T && T !== x) { clearTimeout(saqT); saqla(1); } if (T !== x) { vq = nv = 0; tanS = null; } T = x; tab = TAB.indexOf(q[1]) >= 0 ? q[1] : 'varaq'; koTest(); if (eski !== tab) window.scrollTo(0, 0);
  }
  window.addEventListener('pagehide', function () { if (T && testlar.indexOf(T) >= 0) saqla(1); });
  ochDb().then(function () { return db ? amal('test', function (s) { return s.getAll(); }).catch(function () { return []; }) : []; }).then(function (L) { testlar = (L || []).sort(function (a, b) { return b.vaqt - a.vaqt; }); yol(); window.addEventListener('hashchange', yol); if (window.I18N && I18N.on) I18N.on(function () { if (kam || document.querySelector('.vt-d[open]')) return; yol(); }); });
  window.VT = { qayta: yol };
})();
