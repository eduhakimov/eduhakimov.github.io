/* Rasmli lug'at o'qigichi: bet ustidagi yozuv bosilsa talaffuzi va tarjimasi chiqadi, mashq rejimida yozuvlar yopiladi.
   Kitobning nomi, matni va rasmi bu yerda yo'q: hammasi window.LUGAT_MANBA dan (ilova) yoki yopiq to'plamdan (QUTI) keladi. Manzil: #kod/bet. (c) Hakimov B.M. */
(function () {
  'use strict';
  var D = document, $ = function (i) { return D.getElementById(i); };
  function el(t, c, m) { var e = D.createElement(t); if (c) e.className = c; if (m != null) e.textContent = m; return e; }
  function belgi(d) { return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + d + '"/></svg>'; }
  var OV = 'M4 9v6h4l5 4V5L8 9zM16.500 8.500a5 5 0 010 7';
  var id = (location.hash.slice(1).split('/')[0] || '').replace(/[^a-z0-9-]/g, ''), M = null, K = null, BET = {}, SON = [], SZ = {}, st, asb = 'tan', rang = 0, zoom = 1, bir = false, bet0 = 0, tanlangan = null, yon = '', mashq = null;
  var RANG = ['#e5342b', '#1769e0', '#12924a', '#ff8a1f', '#ffd21f'];
  /* --- saqlash: ro'yxat, izoh, xatcho'p localStorage da (hisob bilan ko'chadi), chiziqlar IndexedDB da --- */
  function saqla() { try { localStorage.setItem('eh.lugat.' + id, JSON.stringify(st)); } catch (e) { xabar("Xotira to'la, belgi saqlanmadi."); } }
  var dbp; function db() { return dbp || (dbp = new Promise(function (ok, no) { var r = indexedDB.open('eduhakimov-lugat', 1); r.onupgradeneeded = function () { r.result.createObjectStore('i'); }; r.onsuccess = function () { ok(r.result); }; r.onerror = function () { no(r.error); }; })); }
  function ish(m, f) { return db().then(function (d) { return new Promise(function (ok, no) { var t = d.transaction('i', m), q = f(t.objectStore('i')); t.oncomplete = function () { ok(q.result); }; t.onerror = t.onabort = function () { no(t.error); }; }); }); }
  var CHI = {}; function chiziqlar(p) { return CHI[p] || (CHI[p] = ish('readonly', function (s) { return s.get(id + ':' + p); }).then(function (x) { return x || []; }, function () { return []; })); }
  function chSaqla(p, L) { ish('readwrite', function (s) { return L.length ? s.put(L, id + ':' + p) : s.delete(id + ':' + p); }).catch(function () { xabar('Chiziq saqlanmadi.'); }); }
  var xt; function xabar(m) { $('xx').textContent = m; $('xx').hidden = false; clearTimeout(xt); xt = setTimeout(function () { $('xx').hidden = true; }, 3200); }
  /* --- talaffuz: qurilmaning o'z ovozi, internet yo'q bo'lsa faqat qurilmada turgan ovoz --- */
  var OVZ = [], aytildi = false; function ovozlar() { OVZ = window.speechSynthesis ? speechSynthesis.getVoices().filter(function (v) { return /^en/i.test(v.lang); }) : []; }
  ovozlar(); if (window.speechSynthesis) speechSynthesis.addEventListener ? speechSynthesis.addEventListener('voiceschanged', ovozlar) : (speechSynthesis.onvoiceschanged = ovozlar);
  function ovoz(uk) {
    var L = navigator.onLine === false ? OVZ.filter(function (v) { return v.localService; }) : OVZ, re = uk ? /en[-_]GB/i : /en[-_]US/i, m = L.filter(function (v) { return re.test(v.lang); });
    function b(v) { return (/natural|neural|premium|enhanced/i.test(v.name) ? 4 : 0) + (/google/i.test(v.name) ? 2 : 0) + (v.localService ? 1 : 0); }
    return { v: (m.length ? m : L).sort(function (x, y) { return b(y) - b(x); })[0], mos: !!m.length };
  }
  function ayt(m, uk, sekin) {
    if (!window.speechSynthesis) { xabar("Bu brauzerda ovoz yo'q."); return; } ovozlar();
    var o = ovoz(uk), u = new SpeechSynthesisUtterance(m.replace(/\s*[\/→]\s*/g, ', ').replace(/[()]/g, ',').replace(/’/g, "'")); u.lang = uk ? 'en-GB' : 'en-US'; if (o.v) { u.voice = o.v; if (!o.mos && !aytildi && OVZ.length) { aytildi = true; xabar(uk ? "Qurilmada britancha ovoz yo'q, boshqa inglizcha ovoz o'qidi." : "Qurilmada amerikancha ovoz yo'q, boshqa inglizcha ovoz o'qidi."); } }
    else if (OVZ.length || navigator.onLine === false) xabar("Internetsiz ishlaydigan inglizcha ovoz topilmadi. Windows yoki telefon sozlamasidan inglizcha ovozni qo'shing.");
    u.rate = sekin ? .55 : .92; speechSynthesis.cancel(); window.LUGAT_AYT = u; setTimeout(function () { speechSynthesis.speak(u); }, 30);
  }
  /* --- ma'lumot --- */
  function manba() {
    if (window.LUGAT_MANBA) return Promise.resolve(window.LUGAT_MANBA);
    if (!window.QUTI || !id) return Promise.resolve(null);
    return QUTI.kitob(id, function (n, j) { $('bosm') && ($('bosm').textContent = 'Kitob ochilmoqda: ' + n + ' / ' + j); }).then(function (k) {
      if (!k || k.m.f !== 'l') return null; var B = k.m.b, U = {}, Q = {};
      function qism(p) { for (var i = B.length - 1; i >= 0; i--) if (B[i][1] <= p) return i; return 0; }
      function och(i) { return Q[i] || (Q[i] = QUTI.bolak(B[i][0]).then(function (F) { for (var n in F) U[n] = URL.createObjectURL(new Blob([F[n]], { type: 'image/webp' })); }).catch(function (e) { delete Q[i]; throw e; })); }
      return { d: k.d, mini: k.rasm, rasm: function (p) { return och(qism(p)).then(function () { return U[p]; }); }, tayyor: function (p) { return U[p] || ''; },
        hammasi: function (cb) { var i = 0, n = 0; function yur() { if (i >= B.length) return Promise.resolve(); var j = i++; return QUTI.bolak(B[j][0]).then(function () { cb(++n, B.length); return yur(); }); } return Promise.all([yur(), yur(), yur()]); } };
    });
  }
  function boshlash(k) {
    M = k; K = k.d; K.b.forEach(function (b) { BET[b.p] = b; SON.push(b.p); b.y.forEach(function (y, i) { y.k = b.p + '.' + i; y.b = b; SZ[y.k] = y; }); });
    try { st = JSON.parse(localStorage.getItem('eh.lugat.' + id)); } catch (e) { /* yangi */ } st = st || {}; st.xb = st.xb || []; st.bil = st.bil || {}; st.iz = st.iz || [];
    var h = +location.hash.split('/')[1]; bet0 = BET[h] ? h : BET[st.p] ? st.p : SON[0];
    if (!k.hammasi) { $('yub').hidden = true; $('yu').textContent = 'Kitob shu qurilmada, internetsiz ham ochiladi.'; }
    RANG.forEach(function (c, i) { var b = el('button'); b.type = 'button'; b.style.setProperty('--c', c); b.setAttribute('aria-label', 'Rang ' + (i + 1)); b.onclick = function () { rang = i; asbob(asb === 'mar' ? 'mar' : 'qal'); }; $('rn').appendChild(b); });
    asbob('tan'); if (innerWidth > 1240) yonOch('soz'); chiz(); $('bos') && $('bos').remove(); var b = D.querySelector('.bos'); if (b) b.remove();
  }
  /* --- betlar --- */
  function juft(p) { return p - p % 2; }
  function korinadi() { var j = juft(bet0); return bir ? [bet0] : [j, j + 1].filter(function (p) { return BET[p]; }); }
  function olcham() {
    var s = $('sah'), w = s.clientWidth, h = s.clientHeight; bir = w < 760 || w < h * 1.15; var n = korinadi().length;
    var e = bir && w < 760 ? w : Math.min(w / n, h / K.o); return Math.floor(e * zoom);
  }
  var kuz; function chiz(saq) {
    var s = $('sah'), y = $('yoz'), ox = saq && s.scrollWidth ? (s.scrollLeft + s.clientWidth / 2) / s.scrollWidth : 0, oy = saq && s.scrollHeight ? (s.scrollTop + s.clientHeight / 2) / s.scrollHeight : 0, w = olcham(), P = korinadi(), m = K.m[BET[P[0]].m];
    if (saq && y.dataset.p === P.join()) [].forEach.call(y.children, function (b) { b.style.width = w + 'px'; b.style.height = Math.round(w * K.o) + 'px'; });
    else {
      y.textContent = ''; y.dataset.p = P.join(); s.scrollTop = s.scrollLeft = 0;
      P.forEach(function (p) {
        var b = el('div', 'bet kut'), r = el('img'); b.dataset.p = p; b.style.width = w + 'px'; b.style.height = Math.round(w * K.o) + 'px'; r.alt = ''; r.draggable = false; b.appendChild(r);
        function yukla() { b.classList.remove('xato'); b.classList.add('kut'); M.rasm(p).then(function (u) { r.onload = function () { b.classList.remove('kut'); }; r.src = u; }, function () { b.classList.add('xato'); }); } b.yukla = yukla; yukla();
        y.appendChild(b); ustki(b, p);
      });
      clearTimeout(kuz); kuz = setTimeout(function () { [P[P.length - 1] + 1, P[0] - 1].forEach(function (p) { if (BET[p]) M.rasm(p).catch(function () { }); }); }, 700);
    }
    if (saq) { s.scrollLeft = ox * s.scrollWidth - s.clientWidth / 2; s.scrollTop = oy * s.scrollHeight - s.clientHeight / 2; }
    $('mvn').textContent = BET[P[0]].m + 1; $('mvt').textContent = m[0]; $('mvu').textContent = m[1]; $('bt').textContent = (P.length > 1 ? (P[0] - 2) + '–' + (P[1] - 2) : P[0] - 2) + '-bet';
    $('ol').disabled = P[0] <= SON[0]; $('ke').disabled = P[P.length - 1] >= SON[SON.length - 1]; $('zk').disabled = zoom <= 1; $('zt').disabled = zoom >= 5;
    var x = P.some(function (p) { return st.xb.indexOf(p) >= 0; }); $('xb').setAttribute('aria-pressed', x); st.p = bet0; saqla(); try { history.replaceState(null, '', '#' + id + '/' + bet0); } catch (e) { /* ilova ichida */ }
    if (yon === 'soz') royxat();
  }
  function fz(v) { return v / 100 + '%'; }
  function joy(e, b) { e.style.left = fz(b[0]); e.style.top = fz(b[1]); e.style.width = fz(b[2] - b[0]); e.style.height = fz(b[3] - b[1]); return e; }
  function quti(b) { return D.querySelector('.bet[data-p="' + b + '"]'); }
  function ustki(b, p) {   // yopqichlar, tanlangan yozuv, chiziqlar va izohlar
    [].slice.call(b.querySelectorAll('.qp,.ust,.izb,svg')).forEach(function (e) { e.remove(); });
    if (mashq) BET[p].y.forEach(function (y) { var h = mashq.hal[y.k]; y[5].forEach(function (l) { b.appendChild(joy(el('span', 'qp' + (h ? h > 0 ? ' ha' : ' yoq' : '')), [l[0] - 25, l[1] - 5, l[2] + 25, l[3] + 5])); }); });
    if (tanlangan && tanlangan.b.p === p) b.appendChild(joy(el('span', 'ust bor'), kengay(tanlangan[4])));
    chiziqlar(p).then(function (L) { if (!b.isConnected || b.querySelector('svg')) return; var s = D.createElementNS('http://www.w3.org/2000/svg', 'svg'); s.setAttribute('viewBox', '0 0 1000 ' + Math.round(1000 * K.o)); s.setAttribute('preserveAspectRatio', 'none'); L.forEach(function (c) { s.appendChild(yol(c)); }); b.appendChild(s); });
    st.iz.forEach(function (z) { if (z.p !== p) return; var i = el('button', 'izb', '✎'); i.type = 'button'; i.setAttribute('aria-label', 'Izoh: ' + z.t); i.style.left = fz(z.x); i.style.top = fz(z.y); i.onclick = function (e) { e.stopPropagation(); izohOyna(z, i); }; b.appendChild(i); });
  }
  function kengay(b) { return [b[0] - 40, b[1] - 25, b[2] + 40, b[3] + 25]; }
  function yangila() { [].forEach.call(D.querySelectorAll('.bet'), function (b) { ustki(b, +b.dataset.p); }); }
  function yol(c) { var p = D.createElementNS('http://www.w3.org/2000/svg', 'path'), a = c[2], d = 'M' + a[0] + ' ' + a[1]; for (var i = 2; i < a.length; i += 2) d += 'L' + a[i] + ' ' + a[i + 1]; if (a.length === 2) d += 'l.1 0'; p.setAttribute('d', d); p.setAttribute('fill', 'none'); p.setAttribute('stroke', RANG[c[1]]); p.setAttribute('stroke-width', c[0] ? 22 : 4); p.setAttribute('stroke-linecap', c[0] ? 'butt' : 'round'); p.setAttribute('stroke-linejoin', 'round'); if (c[0]) { p.setAttribute('opacity', '.38'); p.style.mixBlendMode = 'multiply'; } return p; }
  function bor(p, k) { if (!BET[p]) return; yop(); bet0 = p; if (bir || !quti(p)) { if (k !== 'zoom') zoom = zoom > 1 && innerWidth < 760 ? zoom : 1; chiz(); } else yangila(); }
  function keyingi(n) { var P = korinadi(), p = n > 0 ? P[P.length - 1] + 1 : P[0] - 1; if (!BET[p]) return; bor(bir ? p : juft(p)); }
  function korsat(y) { if (!quti(y.b.p)) bor(y.b.p); var b = quti(y.b.p), s = $('sah'), r = b.getBoundingClientRect(), q = s.getBoundingClientRect(); s.scrollBy({ left: r.left + r.width * (y[4][0] + y[4][2]) / 20000 - q.left - q.width / 2, top: r.top + r.height * (y[4][1] + y[4][3]) / 20000 - q.top - q.height / (innerWidth < 900 && yon ? 5 : 2), behavior: 'auto' }); }
  /* --- bosilgan joydagi yozuv --- */
  function top_(ev) {
    var b = ev.target.closest && ev.target.closest('.bet'); if (!b) return null; var r = b.getBoundingClientRect(), x = (ev.clientX - r.left) / r.width * 1e4, y = (ev.clientY - r.top) / r.height * 1e4, p = +b.dataset.p, chek = (ev.pointerType === 'mouse' ? 5 : 20) / r.width * 1e4, eng = null, em = 1e9;
    BET[p].y.forEach(function (z) { var c = z[4], dx = Math.max(c[0] - x, 0, x - c[2]), dy = Math.max(c[1] - y, 0, y - c[3]) * K.o, m = Math.hypot(dx, dy); if (m < em) { em = m; eng = z; } });
    var s = BET[p].s.filter(function (z) { return x > z[1][0] - 30 && x < z[1][2] + 30 && y > z[1][1] - 20 && y < z[1][3] + 20; })[0];
    return { b: b, p: p, x: x, y: y, soz: em <= chek ? eng : null, see: s };
  }
  function yop() { $('kt').hidden = true; if (tanlangan) { tanlangan = null; yangila(); belgila(); } }
  function belgila() { [].forEach.call(D.querySelectorAll('.sz'), function (e) { e.classList.toggle('on', !!tanlangan && e.dataset.k === tanlangan.k); }); }
  function esh(m, nom, uk, sekin) { var b = el('button', 'es'); b.type = 'button'; b.innerHTML = belgi(OV); b.appendChild(D.createTextNode(nom)); b.setAttribute('aria-label', 'Eshitish: ' + m + ' (' + nom + ')'); b.onclick = function () { ayt(m, uk, sekin); }; return b; }
  function tug(m, c, f) { var b = el('button', 'tg' + (c ? ' ' + c : ''), m); b.type = 'button'; b.onclick = f; return b; }
  function och(y, jim, mq) {   // so'z kartasi
    tanlangan = y; yangila(); belgila(); var k = $('kt'); k.textContent = '';
    function qator(m, t, a, b, kich) { var q = el('div', 'q'); if (t) q.appendChild(el('em', '', t)); q.appendChild(el('span', kich ? 'k' : '', m)); if (a) q.appendChild(esh(m, 'US', false)); if (b) q.appendChild(esh(m, 'UK', true)); k.appendChild(q); }
    if (y[7]) { qator(y[7], '', 1, 0); qator(y[8], '', 0, 1); } else qator(y[1], '', 1, 1, y[1].length > 34);
    if (y[9]) { qator(y[9], 'sifat', 1, 0, 1); qator(y[10], 'xalq', 1, 0, 1); }
    k.appendChild(el('p', 'uz', y[2])); if (y[3]) k.appendChild(el('p', 'sh', 'Bu tarjima aniq emas, tekshirib oling.'));
    var t = el('div', 'tq');
    if (mq) { t.appendChild(tug('Bildim', 'ok', function () { bil(y, 1); })); t.appendChild(tug('Bilmadim', 'no', function () { bil(y, -1); })); }
    else { var b = tug('', 's', function () { if (st.bil[y.k]) delete st.bil[y.k]; else st.bil[y.k] = Date.now(); saqla(); nom(); if (yon === 'bil') royxat(); }), nom = function () { b.textContent = st.bil[y.k] ? "Ro'yxatdan olish" : 'Bilmayman'; }; nom(); t.appendChild(b); t.appendChild(tug('Sekin', 's', function () { ayt(y[7] || y[1], false, true); })); }
    k.appendChild(t); joylash(k, quti(y.b.p), y[4]); if (!jim) ayt(y[7] || y[1], false);
  }
  function joylash(k, b, c) { k.hidden = false; if (!b || innerWidth <= 760) return; var r = b.getBoundingClientRect(), x = r.left + r.width * (c[0] + c[2]) / 2e4, t = r.top + r.height * c[3] / 1e4 + 12, w = k.offsetWidth, h = k.offsetHeight; if (t + h > innerHeight - 12) t = Math.max(12, r.top + r.height * c[1] / 1e4 - h - 12); k.style.left = Math.max(12, Math.min(innerWidth - w - 12, x - w / 2)) + 'px'; k.style.top = t + 'px'; }
  /* --- izoh --- */
  function izohOyna(z, i) { yop(); var k = $('kt'), a = el('textarea'), t = el('div', 'tq'); k.textContent = ''; a.value = z.t; a.placeholder = 'Izoh yozing'; a.setAttribute('aria-label', 'Izoh'); k.appendChild(a); t.appendChild(tug('Saqlash', '', function () { var m = a.value.trim(), n = st.iz.indexOf(z); if (m) { z.t = m; if (n < 0) st.iz.push(z); } else if (n >= 0) st.iz.splice(n, 1); saqla(); k.hidden = true; yangila(); if (yon === 'bel') royxat(); })); if (st.iz.indexOf(z) >= 0) t.appendChild(tug("O'chirish", 's', function () { st.iz.splice(st.iz.indexOf(z), 1); saqla(); k.hidden = true; yangila(); if (yon === 'bel') royxat(); })); k.appendChild(t); joylash(k, quti(z.p), [z.x, z.y, z.x, z.y]); a.focus(); }
  /* --- mashq --- */
  function rejim(r, L) { mashq = r === 'mashq' ? { tur: 'och', hal: {}, L: L || null, i: 0, x: 0 } : null; [].forEach.call(D.querySelectorAll('.seg button'), function (b) { b.setAttribute('aria-pressed', b.dataset.r === r); }); yop(); asbob('tan'); if (mashq && L) { mashq.tur = 'top'; sora(); } else holat(); chiz(true); yangila(); if (yon) royxat(); }
  function shu() { return [].concat.apply([], korinadi().map(function (p) { return BET[p].y; })); }
  function holat() {   // ochib tekshirish rejimidagi qator
    $('sv').hidden = !mashq; if (!mashq || mashq.tur !== 'och') return; $('svk').hidden = false; var L = shu(), n = L.filter(function (y) { return mashq.hal[y.k]; }).length, h = L.filter(function (y) { return mashq.hal[y.k] > 0; }).length;
    $('svo').hidden = true; $('svs').textContent = n ? n + ' / ' + L.length + ', bilganingiz ' + h : 'Yopilgan yozuvni bosing'; $('svh').textContent = "Avval rasmga qarab ayting, keyin oching"; $('svk').textContent = 'Rasmdan topish'; $('svk').onclick = function () { mashq.tur = 'top'; mashq.L = aral(shu()); mashq.i = 0; mashq.hal = {}; yop(); yangila(); sora(); };
  }
  function aral(L) { L = L.slice(); for (var i = L.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = L[i]; L[i] = L[j]; L[j] = t; } return L; }
  function sora() {   // so'z aytiladi, foydalanuvchi rasmdan joyini topadi
    var q = mashq, y = q.L[q.i]; $('sv').hidden = false; q.x = 0;
    if (!y) { var a = q.L.filter(function (z) { return q.hal[z.k] > 0; }).length; $('svo').hidden = true; $('svs').textContent = 'Tugadi: ' + a + ' / ' + q.L.length + " topildi"; $('svh').textContent = a < q.L.length ? "Topilmaganlari \"Bilmaganim\" ro'yxatida" : "Hammasi to'g'ri"; $('svk').textContent = 'Yana bir marta'; $('svk').onclick = function () { rejim('mashq'); }; return; }
    if (!quti(y.b.p)) bor(y.b.p); $('svo').hidden = false; $('svs').textContent = y[1]; $('svh').textContent = (q.i + 1) + ' / ' + q.L.length + '. Rasmdan joyini toping va bosing'; $('svk').textContent = 'Bilmayman'; $('svo').onclick = function () { ayt(y[7] || y[1], false); };
    $('svk').onclick = function () { natija(y, -1); }; ayt(y[7] || y[1], false);
  }
  function natija(y, h) { var q = mashq; q.hal[y.k] = h; if (h < 0) st.bil[y.k] = Date.now(); else delete st.bil[y.k]; saqla(); if (h < 0) { korsat(y); xabar(y[1] + ': ' + y[2]); } tanlangan = h < 0 ? y : null; yangila(); q.i++; clearTimeout(q.t); $('svk').onclick = null; q.t = setTimeout(function () { if (mashq === q && q.tur === 'top') { tanlangan = null; yangila(); sora(); } }, h < 0 ? 2300 : 650); q.kut = true; setTimeout(function () { q.kut = false; }, h < 0 ? 2300 : 650); if (yon === 'bil') royxat(); }
  function bil(y, h) { mashq.hal[y.k] = h; if (h < 0) st.bil[y.k] = Date.now(); else delete st.bil[y.k]; saqla(); yop(); yangila(); holat(); if (yon === 'bil') royxat(); }
  /* --- yon oyna --- */
  function yonOch(n) { yon = n; var o = !!n; $('yp').hidden = !o; $('yon').setAttribute('aria-pressed', o); [].forEach.call(D.querySelectorAll('.tb [role=tab]'), function (b) { b.setAttribute('aria-selected', b.dataset.y === n); }); $('qx').hidden = n !== 'qid'; if (o) royxat(); }
  function qator(y, ost) { var e = el('div', 'sz'), w = el('button', 'w'), o = el('button', 'e'); e.dataset.k = y.k; e.appendChild(el('i', '', y[0] || '')); w.type = o.type = 'button'; w.appendChild(el('b', '', y[1])); w.appendChild(el('small', '', (y[2] + (y[3] ? ' (aniq emas)' : '')) + (ost ? ' · ' + K.m[y.b.m][0] : ''))); w.onclick = function () { if (mashq) rejim('oqish'); if (innerWidth <= 900) yonOch(''); if (!quti(y.b.p)) bor(y.b.p); korsat(y); och(y); }; o.innerHTML = belgi(OV); o.setAttribute('aria-label', 'Eshitish: ' + y[1]); o.onclick = function () { ayt(y[7] || y[1], false); }; e.appendChild(w); e.appendChild(o); return e; }
  function sod(s) { return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f'’ʻʼ`]/g, ''); }
  function royxat() {
    var R = $('yr'), eski = R.dataset.y === yon + st.p ? R.scrollTop : 0; R.textContent = ''; R.dataset.y = yon + st.p;
    if (yon === 'soz') {
      if (mashq) { R.appendChild(el('p', '', "Mashq paytida ro'yxat yopiq. O'qish rejimiga qaytsangiz ochiladi.")); return; }
      korinadi().forEach(function (p) { var h = -1; BET[p].y.forEach(function (y) { if (y[6] !== h) { h = y[6]; var t = K.h[h]; R.appendChild(el('h3', '', t[0] + (t[1] ? ' · ' + t[1] : ''))); } R.appendChild(qator(y)); }); });
      var S = {}; korinadi().forEach(function (p) { BET[p].s.forEach(function (s) { S[s[0]] = 1; }); }); S = Object.keys(S); if (S.length) { R.appendChild(el('h3', '', 'See also · Yana qarang')); var q = el('div', 'tq'); S.forEach(function (i) { q.appendChild(tug((+i + 1) + '. ' + K.m[i][0], 's', function () { bor(K.m[i][2]); })); }); R.appendChild(q); }
    } else if (yon === 'qid') {
      var s = sod($('q').value.trim()); if (s.length < 2) { R.appendChild(el('p', '', "Kamida ikki harf yozing. Inglizcha ham, o'zbekcha ham topadi.")); return; }
      var L = []; SON.forEach(function (p) { BET[p].y.forEach(function (y) { var a = y.q || (y.q = [sod([y[1], y[7] || '', y[8] || '', y[9] || '', y[10] || ''].join(' | ')), sod(y[2])]), b = a[0] === s + ' |  |  |  | ' ? 0 : a[1] === s ? 1 : a[0].indexOf(s) === 0 || a[0].indexOf('to ' + s) === 0 ? 2 : a[1].indexOf(s) === 0 ? 3 : a[0].indexOf(' ' + s) >= 0 || a[1].indexOf(' ' + s) >= 0 ? 4 : a[0].indexOf(s) >= 0 || a[1].indexOf(s) >= 0 ? 5 : 9; if (b < 9) L.push([b, y]); }); });
      L.sort(function (a, b) { return a[0] - b[0] || a[1][1].length - b[1][1].length; }); R.appendChild(el('p', '', L.length ? L.length + ' ta topildi' + (L.length > 80 ? ', birinchi 80 tasi' : '') : 'Bunday so\'z topilmadi.')); L.slice(0, 80).forEach(function (x) { R.appendChild(qator(x[1], 1)); });
    } else if (yon === 'bil') {
      var B = Object.keys(st.bil).filter(function (k) { return SZ[k]; }).sort(function (a, b) { return st.bil[b] - st.bil[a]; }); if (!B.length) { R.appendChild(el('p', '', "Ro'yxat bo'sh. So'z kartasida \"Bilmayman\"ni bossangiz yoki mashqda topa olmasangiz, so'z shu yerga tushadi.")); return; }
      var t = el('div', 'tq'); t.appendChild(tug('Shularni mashq qilish (' + B.length + ')', '', function () { if (innerWidth < 900) yonOch(''); rejim('mashq', aral(B.map(function (k) { return SZ[k]; }))); })); R.appendChild(t);
      B.forEach(function (k) { var e = qator(SZ[k], 1), o = el('button', 'e', '×'); o.type = 'button'; o.style.fontSize = '22px'; o.setAttribute('aria-label', "Ro'yxatdan olish: " + SZ[k][1]); o.onclick = function () { delete st.bil[k]; saqla(); royxat(); }; e.style.gridTemplateColumns = '30px minmax(0,1fr) auto auto'; e.appendChild(o); R.appendChild(e); });
    } else {
      R.appendChild(el('h3', '', "Xatcho'plar")); if (!st.xb.length) R.appendChild(el('p', '', "Yuqoridagi belgi bilan betga xatcho'p qo'ying.")); st.xb.slice().sort(function (a, b) { return a - b; }).forEach(function (p) { if (BET[p]) R.appendChild(havola(p, K.m[BET[p].m][0])); });
      R.appendChild(el('h3', '', 'Izohlar')); if (!st.iz.length) R.appendChild(el('p', '', "Pastdagi izoh asbobini tanlab, bet ustini bosing.")); st.iz.forEach(function (z) { if (BET[z.p]) R.appendChild(havola(z.p, z.t)); });
    }
    R.scrollTop = eski; belgila();
  }
  function havola(p, m) { var e = el('div', 'sz'), w = el('button', 'w'); w.type = 'button'; e.appendChild(el('i', '', p - 2)); w.appendChild(el('b', '', m)); w.onclick = function () { bor(p); }; e.appendChild(w); return e; }
  /* --- mundarija --- */
  function mundarija() {
    var R = $('mr'), s = sod($('mq').value.trim()); R.textContent = '';
    K.g.forEach(function (g, i) { var a = g[2], b = i + 1 < K.g.length ? K.g[i + 1][2] : K.m.length, G = el('div', 'mg'); for (var j = a; j < b; j++) (function (j) { var m = K.m[j]; if (s && sod(m[0] + ' ' + m[1] + ' ' + (j + 1)).indexOf(s) < 0) return; var k = el('button', 'mk' + (j === BET[bet0].m ? ' on' : '')), r = el('img'), t = el('span'); k.type = 'button'; r.alt = ''; r.loading = 'lazy'; r.src = M.mini('m' + j); t.appendChild(el('b', '', (j + 1) + '. ' + m[0])); t.appendChild(el('small', '', m[1])); k.appendChild(r); k.appendChild(t); k.onclick = function () { $('mn').close(); bor(m[2]); }; G.appendChild(k); })(j); if (!G.children.length) return; var h = el('h2', '', g[0]); h.appendChild(el('small', '', g[1])); R.appendChild(h); R.appendChild(G); });
    if (!R.children.length) R.appendChild(el('p', '', 'Bunday mavzu topilmadi.'));
  }
  /* --- asboblar --- */
  function asbob(a) { asb = a; D.body.classList.toggle('chiz', a === 'qal' || a === 'mar'); if (innerWidth <= 760) $('sah').parentNode.appendChild($('rn')); else $('qay').before($('rn')); [].forEach.call(D.querySelectorAll('.as [data-a]'), function (b) { b.setAttribute('aria-pressed', b.dataset.a === a); }); [].forEach.call($('rn').children, function (b, i) { b.setAttribute('aria-pressed', i === rang); }); $('sah').style.cursor = a === 'tan' ? '' : 'crosshair'; $('sah').style.touchAction = a === 'tan' || a === 'izo' ? 'pan-x pan-y' : 'none'; if (a !== 'tan') yop(); }
  var S = $('sah'), jon = null, tegish = {}, chim = null, bosh = null, oxirgi = [];
  function nuq(ev, b) { var r = b.getBoundingClientRect(); return [Math.round((ev.clientX - r.left) / r.width * 10000) / 10, Math.round((ev.clientY - r.top) / r.width * 10000) / 10]; }
  S.addEventListener('pointerdown', function (ev) {
    if (ev.pointerType === 'touch') { tegish[ev.pointerId] = [ev.clientX, ev.clientY]; var I = Object.keys(tegish); if (I.length === 2) { var a = tegish[I[0]], c = tegish[I[1]]; chim = [Math.hypot(a[0] - c[0], a[1] - c[1]), zoom]; if (jon) { jon.e.remove(); jon = null; } bosh = null; return; } }
    if (ev.button) return; bosh = [ev.clientX, ev.clientY, Date.now(), S.scrollLeft, S.scrollTop]; var b = ev.target.closest('.bet'); if (!b || asb === 'tan' || asb === 'izo') return; ev.preventDefault(); try { S.setPointerCapture(ev.pointerId); } catch (e) { /* eski brauzer */ }
    if (asb === 'och') { jon = { och: 1 }; ochir(ev); return; } var s = b.querySelector('svg'); if (!s) return; var c2 = [asb === 'mar' ? 1 : 0, rang, nuq(ev, b)]; jon = { b: b, c: c2, e: yol(c2) }; s.appendChild(jon.e);
  });
  S.addEventListener('pointermove', function (ev) {
    if (tegish[ev.pointerId]) { tegish[ev.pointerId] = [ev.clientX, ev.clientY]; if (chim) { var I = Object.keys(tegish), a = tegish[I[0]], c = tegish[I[1]]; if (a && c) kattalash(chim[1] * Math.hypot(a[0] - c[0], a[1] - c[1]) / chim[0]); return; } }
    if (!jon) { if (ev.pointerType === 'mouse' && asb === 'tan') { var t = top_(ev); S.style.cursor = t && (t.soz || t.see) ? 'pointer' : ''; } return; }
    if (jon.och) { ochir(ev); return; } var n = nuq(ev, jon.b), q = jon.c[2]; if (Math.hypot(n[0] - q[q.length - 2], n[1] - q[q.length - 1]) < 1.5) return; if (jon.c[0] && q.length >= 2 && ev.shiftKey) { q.length = 2; } q.push(n[0], n[1]); var e = yol(jon.c); jon.e.replaceWith(e); jon.e = e;
  });
  function tugat(ev) {
    delete tegish[ev.pointerId]; if (chim) { if (!Object.keys(tegish).length) chim = null; return; }
    if (jon) { var j = jon; jon = null; if (j.c) { var p = +j.b.dataset.p; chiziqlar(p).then(function (L) { L.push(j.c); oxirgi.push(p); chSaqla(p, L); }); } return; }
    if (ev.type !== 'pointerup' || !bosh) return; var dx = ev.clientX - bosh[0], dy = ev.clientY - bosh[1], tez = Date.now() - bosh[2] < 600; bosh = null;
    if (Math.abs(dx) < 9 && Math.abs(dy) < 9) bosildi(ev);
  }
  S.addEventListener('pointerup', tugat); S.addEventListener('pointercancel', function (ev) { delete tegish[ev.pointerId]; if (!Object.keys(tegish).length) chim = null; if (jon && jon.e) jon.e.remove(); jon = null; bosh = null; });
  var tx = null; S.addEventListener('touchstart', function (e) { tx = e.touches.length === 1 && asb === 'tan' && zoom <= 1 ? [e.touches[0].clientX, e.touches[0].clientY] : null; }, { passive: true });
  S.addEventListener('touchend', function (e) { if (!tx || !e.changedTouches.length) return; var x = e.changedTouches[0].clientX - tx[0], y = e.changedTouches[0].clientY - tx[1]; tx = null; if (Math.abs(x) > 60 && Math.abs(x) > 2 * Math.abs(y)) keyingi(x < 0 ? 1 : -1); }, { passive: true });
  function ochir(ev) { var b = D.elementFromPoint(ev.clientX, ev.clientY); b = b && b.closest('.bet'); if (!b) return; var n = nuq(ev, b), p = +b.dataset.p; chiziqlar(p).then(function (L) { var q = L.filter(function (c) { var a = c[2]; for (var i = 0; i < a.length; i += 2) if (Math.hypot(a[i] - n[0], a[i + 1] - n[1]) < (c[0] ? 16 : 10)) return false; return true; }); if (q.length !== L.length) { L.length = 0; q.forEach(function (c) { L.push(c); }); chSaqla(p, L); var s = b.querySelector('svg'); if (s) { s.textContent = ''; L.forEach(function (c) { s.appendChild(yol(c)); }); } } }); }
  function bosildi(ev) {
    var t = top_(ev); if (!t) { yop(); return; } if (t.b.classList.contains('xato')) { t.b.yukla(); return; }
    if (asb === 'izo') { izohOyna({ p: t.p, x: Math.round(t.x), y: Math.round(t.y), t: '' }); asbob('tan'); return; } if (asb !== 'tan') return;
    if (t.see) { bor(K.m[t.see[0]][2]); return; } if (!t.soz) { yop(); $('kt').hidden = true; return; }
    if (mashq && mashq.tur === 'top') { var y = mashq.L[mashq.i]; if (!y || mashq.kut) return; if (t.soz === y || t.soz[1] === y[1]) natija(t.soz === y ? y : y, 1); else if (++mashq.x > 1) natija(y, -1); else xabar("Bu emas, yana bir urinib ko'ring."); return; }
    och(t.soz, false, mashq && !mashq.hal[t.soz.k]); 
  }
  function kattalash(z) { z = Math.max(1, Math.min(5, Math.round(z * 20) / 20)); if (z === zoom) return; zoom = z; $('kt').hidden = true; chiz(true); }
  S.addEventListener('wheel', function (e) { if (e.ctrlKey) { e.preventDefault(); kattalash(zoom * (e.deltaY < 0 ? 1.15 : .87)); } }, { passive: false });
  /* --- tugmalar --- */
  $('ol').onclick = function () { keyingi(-1); if (mashq && mashq.tur === 'och') holat(); }; $('ke').onclick = function () { keyingi(1); if (mashq && mashq.tur === 'och') holat(); };
  $('zt').onclick = function () { kattalash(zoom * 1.35); }; $('zk').onclick = function () { kattalash(zoom / 1.35); };
  $('mv').onclick = function () { if (!K) return; yop(); $('mq').value = ''; mundarija(); $('mn').showModal(); var o = D.querySelector('.mk.on'); if (o) o.scrollIntoView({ block: 'center' }); }; $('mnx').onclick = function () { $('mn').close(); }; $('mq').oninput = mundarija;
  $('mn').addEventListener('click', function (e) { if (e.target === this) this.close(); });
  $('yub').onclick = function () { var b = this; b.disabled = true; M.hammasi(function (n, j) { $('yu').textContent = 'Saqlanmoqda: ' + n + ' / ' + j; }).then(function () { $('yu').textContent = 'Butun kitob shu qurilmada, internetsiz ham ochiladi.'; b.hidden = true; }, function () { $('yu').textContent = "Internet uzildi. Tugmani qayta bosing, qolgan joyidan davom etadi."; b.disabled = false; }); };
  [].forEach.call(D.querySelectorAll('.seg button'), function (b) { b.onclick = function () { if (K) rejim(b.dataset.r); }; });
  [].forEach.call(D.querySelectorAll('.as [data-a]'), function (b) { b.onclick = function () { asbob(b.dataset.a); }; });
  [].forEach.call(D.querySelectorAll('.tb [role=tab]'), function (b) { b.onclick = function () { yonOch(b.dataset.y); if (b.dataset.y === 'qid') $('q').focus(); }; });
  $('yon').onclick = function () { if (!K) return; yop(); yonOch(yon ? '' : 'soz'); chiz(true); }; $('ypx').onclick = function () { yonOch(''); chiz(true); }; var qt; $('q').oninput = function () { clearTimeout(qt); qt = setTimeout(royxat, 120); };
  $('xb').onclick = function () { if (!K) return; var P = korinadi(), b = P.filter(function (p) { return st.xb.indexOf(p) >= 0; }); if (b.length) st.xb = st.xb.filter(function (p) { return b.indexOf(p) < 0; }); else st.xb.push(bet0); saqla(); chiz(true); if (yon === 'bel') royxat(); xabar(b.length ? "Xatcho'p olindi." : "Xatcho'p qo'yildi."); };
  $('qay').onclick = function () { var p = oxirgi.pop(); if (!p) return; chiziqlar(p).then(function (L) { L.pop(); chSaqla(p, L); yangila(); }); };
  D.addEventListener('keydown', function (e) { if (!K || /INPUT|TEXTAREA/.test(e.target.tagName) || $('mn').open) { if (e.key === 'Escape' && !$('kt').hidden) yop(); return; } if (e.key === 'ArrowRight' || e.key === 'PageDown') $('ke').click(); else if (e.key === 'ArrowLeft' || e.key === 'PageUp') $('ol').click(); else if (e.key === 'Escape') yop(); else if (e.key === '/' ) { e.preventDefault(); yonOch('qid'); $('q').focus(); } else if ((e.ctrlKey || e.metaKey) && e.key === 'z') $('qay').click(); });
  var ot, ow = innerWidth; addEventListener('resize', function () { clearTimeout(ot); ot = setTimeout(function () { if (!K) return; var e = bir; olcham(); if (e !== bir || ow !== innerWidth) { ow = innerWidth; $('yoz').dataset.p = ''; chiz(); if (!$('kt').hidden && tanlangan) och(tanlangan, true); } else chiz(true); }, 120); });
  addEventListener('hashchange', function () { var h = location.hash.slice(1).split('/'); if (h[0] !== id) location.reload(); else if (BET[+h[1]]) bor(+h[1]); });
  /* --- ochilish --- */
  function bosqich(m, t) { var b = D.querySelector('.bos'); if (!b) { b = el('div', 'bos'); D.body.appendChild(b); } b.textContent = ''; var s = el('span', '', m); s.id = 'bosm'; b.appendChild(s); if (t) b.appendChild(t); }
  function ochil() { bosqich('Kitob ochilmoqda…'); manba().then(function (k) { if (k) boshlash(k); else { var a = el('a', 'tg', "O'qish zaliga qaytish"); a.href = '../'; a.style.cssText = 'display:grid;place-items:center;text-decoration:none'; bosqich("Bunday kitob yo'q.", a); } }).catch(function (e) { console.error(e); bosqich("Kitob yuklanmadi. Internetni tekshirib, qayta urining.", tug('Qayta urinish', '', ochil)); }); }
  ochil();
})();
