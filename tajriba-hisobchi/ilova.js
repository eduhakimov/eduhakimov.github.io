/* Tajriba hisobchi: ekran. Holat -> tahlil -> diagramma, natija, yo'l, qadamlar, xulosa. Ma'lumot faqat localStorage'da. */
(function () {
  'use strict';
  var TH = window.TH, A = TH.A, O = TH.O, CH = TH.CH, T = TH.t, D = document, $ = function (i) { return D.getElementById(i); };
  var TUR = ['ikki', 'ikkijuft', 'juft', 'kop', 'sanoq'], KALIT = '__tajriba-hisobchi', KORIN = 300, MAXG = 6;
  var tinch = window.matchMedia ? matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };
  function x(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }

  /* ---------- namunalar: o'ylab topilgan sonlar, har doim "NAMUNA" belgisi bilan chiqadi ---------- */
  function q(s) { return s.split(' '); }
  var NAM = {
    ikki: { nom: ['Tajriba guruhi', 'Nazorat guruhi'], ust: [q('78 85 72 90 81 76 88 69 83 79 92 74 86 80 71 84 77 89 82 75 94 73 87 80'), q('70 64 75 81 68 72 59 77 66 73 83 62 71 69 78 65 74 60 72 80 67 76 63')], korsatkich: 'Yakuniy test natijasi', birlik: 'ball' },
    ikkijuft: { nom: ['Tajriba guruhi', 'Nazorat guruhi'], ust: [q('54 61 48 66 57 52 63 45 59 55 68 50 60 58 47 62'), q('71 80 66 79 77 65 82 60 78 70 84 69 75 76 61 81'), q('56 49 60 65 53 58 46 62 51 57 67 48 55 54 63'), q('62 58 63 74 60 61 55 70 54 66 73 52 63 57 72')], korsatkich: 'Test natijasi', birlik: 'ball' },
    juft: { nom: ['Oldin', 'Keyin'], ust: [q('12 15 9 14 11 17 10 13 16 8 12 14 11 15 10 13'), q('15 17 13 15 16 18 14 13 21 12 14 19 13 18 15 14')], korsatkich: "To'g'ri javoblar", birlik: 'ta' },
    kop: { nom: ['A usul', 'B usul', 'An\'anaviy'], ust: [q('82 77 90 85 79 88 74 83 91 80 86 78'), q('75 81 70 78 84 72 77 69 80 74 83 76'), q('68 73 62 71 77 65 70 60 74 67 72 66')], korsatkich: 'Yakuniy test natijasi', birlik: 'ball' },
    sanoq: { nom: ['Yuqori', "O'rta", 'Past'], qator: ['Tajriba guruhi', 'Nazorat guruhi'], ust: [['14', '7'], ['11', '12'], ['3', '9']], korsatkich: "O'zlashtirish darajasi", birlik: '' }
  };
  function nus(o) { return JSON.parse(JSON.stringify(o)); }
  function toza(tur, nom) {
    var N = NAM[tur], o = { nom: (nom || N.nom).slice(), ust: (nom || N.nom).map(function () { return []; }), qator: N.qator ? N.qator.slice() : null, korsatkich: '', birlik: '', mezon: null, olchov: null, namuna: false, hyp: {} };
    if (tur === 'ikkijuft') o.ust = [[], [], [], []]; return o;
  }
  function namuna(tur) { var o = toza(tur); return Object.assign(o, nus(NAM[tur]), { namuna: true }); }

  /* ---------- holat ---------- */
  var H = { tur: 'ikki', by: {}, tab: {}, alfa: 0.05, mavzu: '', oz: false }, orqa = null, R = null, xom = null;
  /* Kalit "__" bilan boshlanadi: ../sso.js bunday kalitni bulutga ko'chirmaydi. Baholar faqat shu qurilmada qoladi, nomini o'zgartirmang. */
  try {
    var esk = 'tajriba-hisobchi.v1', e1 = localStorage.getItem(esk); if (e1) { if (!localStorage.getItem(KALIT)) localStorage.setItem(KALIT, e1); localStorage.removeItem(esk); }
    var e0 = JSON.parse(localStorage.getItem(KALIT) || 'null');
    if (e0 && TUR.indexOf(e0.tur) >= 0 && e0.by) { H.tur = e0.tur; H.alfa = [0.05, 0.01, 0.001].indexOf(e0.alfa) >= 0 ? e0.alfa : 0.05; H.mavzu = String(e0.mavzu || ''); H.oz = !!e0.oz; H.tab = e0.tab || {}; TUR.forEach(function (t) { var b = e0.by[t]; if (b && Array.isArray(b.nom) && Array.isArray(b.ust) && b.ust.length === (t === 'ikkijuft' ? 4 : b.nom.length) && b.ust.every(Array.isArray) && (t !== 'sanoq' || Array.isArray(b.qator))) H.by[t] = Object.assign(toza(t), b); }); }
  } catch (e) { H.by = {}; }
  function B() { return H.by[H.tur] || (H.by[H.tur] = H.oz ? toza(H.tur) : namuna(H.tur)); }
  function ST() { return Object.assign({}, B(), { tur: H.tur, alfa: H.alfa, mavzu: H.mavzu, nom: nomlar(B().nom, H.tur === 'sanoq' ? 'mal.nom' : 'mal.guruh'), qator: B().qator ? nomlar(B().qator, 'mal.guruh') : null }); }
  function nomlar(a, k) { return a.map(function (n, i) { return TH.tutuq(String(n || '').trim() || TH.tu(k) + ' ' + (i + 1)); }); }
  var sq = 0; function saqla() { clearTimeout(sq); sq = setTimeout(function () { try { localStorage.setItem(KALIT, JSON.stringify(H)); } catch (e) { /* maxfiy rejim yoki joy yetmadi: dastur baribir ishlaydi */ } }, 350); }
  window.addEventListener('pagehide', function () { try { localStorage.setItem(KALIT, JSON.stringify(H)); } catch (e) { } });

  /* ---------- jadval ---------- */
  function balandlik(b) { return b.ust.reduce(function (m, u) { return Math.max(m, u.length); }, 0); }
  function rang(i) { return 'var(--s' + (i % 6) + ')'; }
  function katakNom(b, u, j) { var g = H.tur === 'ikkijuft' ? b.nom[u >> 1] + ', ' + T(u % 2 ? 'key' : 'old') : b.nom[u]; return T('mal.kat', { g: g || T('mal.guruh') + ' ' + (u + 1), n: j + 1 }); }
  function kat(b, u, j) { var v = b.ust[u][j]; v = v === undefined || v === null ? '' : v; var s = A.katak(v), yom = s !== null && (isNaN(s) || H.tur === 'sanoq' && (s < 0 || s !== Math.round(s))); return '<td' + (yom ? ' class="x"' : '') + '><input inputmode="decimal" autocomplete="off" data-u="' + u + '" data-r="' + j + '" value="' + x(v) + '" aria-label="' + x(katakNom(b, u, j)) + '"></td>'; }
  function nomKatak(b, i, och, sp) { return '<th scope="col"' + (sp ? ' colspan="2"' : '') + '><div class="ns" style="--c:' + rang(i) + '"><input data-n="' + i + '" value="' + x(b.nom[i]) + '" maxlength="40" aria-label="' + x(T('mal.nom') + ' ' + (i + 1)) + '">' + (och ? '<button type="button" class="och" data-och="' + i + '" aria-label="' + x(T('mal.och', { n: b.nom[i] })) + '">\u00d7</button>' : '') + '</div></th>'; }
  function qatorHtml(b, j) { var s = '<tr><th scope="row" class="rq">' + (j + 1) + '</th>'; for (var u = 0; u < b.ust.length; u++) s += kat(b, u, j); return s + '</tr>'; }
  var chiq = 0;
  function jadval() {
    var b = B(), s = '<table><thead><tr>', K = b.nom.length, i, j;
    if (H.tur === 'sanoq') {
      s += '<th scope="col" class="om">' + x(T('mal.guruh')) + '</th>'; for (i = 0; i < K; i++) s += nomKatak(b, i, K > 2); s += '</tr></thead><tbody>';
      for (j = 0; j < b.qator.length; j++) { s += '<tr><th scope="row"><div class="qn"><input data-q="' + j + '" value="' + x(b.qator[j]) + '" maxlength="40" aria-label="' + x(T('mal.guruh') + ' ' + (j + 1)) + '">' + (b.qator.length > 2 ? '<button type="button" class="och" data-ochq="' + j + '" aria-label="' + x(T('mal.och', { n: b.qator[j] })) + '">\u00d7</button>' : '') + '</div></th>'; for (i = 0; i < K; i++) s += kat(b, i, j); s += '</tr>'; }
      s += '</tbody></table>';
    } else {
      s += '<th class="rq" scope="col"' + (H.tur === 'ikkijuft' ? ' rowspan="2"' : '') + '>\u2116</th>'; for (i = 0; i < K; i++) s += nomKatak(b, i, H.tur === 'kop' && K > 2, H.tur === 'ikkijuft'); s += '</tr>';
      if (H.tur === 'ikkijuft') s += '<tr>' + [0, 1, 2, 3].map(function (u) { return '<th scope="col" class="om om2" style="--c:' + rang(u >> 1) + '">' + x(T(u % 2 ? 'key' : 'old')) + '</th>'; }).join('') + '</tr>';
      var n = balandlik(b); chiq = Math.min(KORIN, Math.max(12, n + 3)); s += '</thead><tbody>'; for (j = 0; j < chiq; j++) s += qatorHtml(b, j); s += '</tbody></table>';
    }
    $('jad').innerHTML = s; $('jad').className = 'th-jad ' + H.tur; $('jad').style.setProperty('--k', b.ust.length);
    var tg = $('jadq'); if (tg) tg.remove(); if (H.tur === 'kop' && K < MAXG || H.tur === 'sanoq' && (K < MAXG || b.qator.length < MAXG)) { var d = D.createElement('div'); d.id = 'jadq'; d.className = 'th-jq'; d.innerHTML = H.tur === 'kop' ? '<button type="button" data-q1>' + x(T('mal.ustq')) + '</button>' : (b.qator.length < MAXG ? '<button type="button" data-q2>' + x(T('mal.guq')) + '</button>' : '') + (K < MAXG ? '<button type="button" data-q1>' + x(T('mal.toiq')) + '</button>' : ''); $('jad').after(d); }
    var kn = balandlik(b); $('jadiz').hidden = kn <= KORIN || H.tur === 'sanoq'; $('jadiz').textContent = T('mal.kop', { n: KORIN, m: kn - KORIN });
    [['kor', 'korsatkich'], ['bir', 'birlik']].forEach(function (z) { if (D.activeElement !== $(z[0])) $(z[0]).value = b[z[1]] || ''; });
    $('nam').hidden = !b.namuna; $('namq').hidden = !!b.namuna; $('qayt').hidden = !(orqa && orqa.tur === H.tur); $('toza').hidden = !balandlik(b) || !!b.namuna;
  }
  function eslab() { orqa = { tur: H.tur, b: nus(B()) }; }
  function fokus(u, j, nur) { var i = $('jad').querySelector('input[data-u="' + u + '"][data-r="' + j + '"]'); if (!i) return false; i.focus({ preventScroll: true }); i.select(); var k = $('jad'), t = i.closest('tr'), y = t.offsetTop - k.clientHeight / 2; k.scrollTo({ top: Math.max(0, y), behavior: tinch.matches || !nur ? 'auto' : 'smooth' }); if (nur) { var d = i.parentNode; d.classList.remove('nur'); void d.offsetWidth; d.classList.add('nur'); var r = k.getBoundingClientRect(); if (r.top < 60 || r.bottom > innerHeight) k.scrollIntoView({ block: 'center', behavior: tinch.matches ? 'auto' : 'smooth' }); } return true; }

  $('jad').addEventListener('input', function (e) {
    var i = e.target, b = B(), d = i.dataset;
    if (d.n !== undefined) b.nom[+d.n] = i.value; else if (d.q !== undefined) b.qator[+d.q] = i.value;
    else if (d.u !== undefined) {
      var u = b.ust[+d.u], j = +d.r; while (u.length <= j) u.push(''); u[j] = i.value; if (H.tur !== 'sanoq') while (u.length && u[u.length - 1] === '') u.pop();
      var s = A.katak(i.value); i.parentNode.classList.toggle('x', s !== null && (isNaN(s) || H.tur === 'sanoq' && (s < 0 || s !== Math.round(s))));
      if (H.tur !== 'sanoq' && j === chiq - 1 && i.value && chiq < KORIN) { $('jad').querySelector('tbody').insertAdjacentHTML('beforeend', qatorHtml(b, chiq) + qatorHtml(b, chiq + 1)); chiq += 2; }
      $('toza').hidden = !!b.namuna;
    }
    kechik(); saqla();
  });
  $('jad').addEventListener('keydown', function (e) {
    var i = e.target, d = i.dataset; if (d.u === undefined || e.altKey || e.ctrlKey || e.metaKey) return; var u = +d.u, j = +d.r, k = e.key, bosh = i.selectionStart === 0 && i.selectionEnd === i.value.length || !i.value;
    if (k === 'Enter' || k === 'ArrowDown') j++; else if (k === 'ArrowUp') j--; else if (k === 'ArrowLeft' && (bosh || i.selectionEnd === 0)) u--; else if (k === 'ArrowRight' && (bosh || i.selectionStart === i.value.length)) u++; else return;
    e.preventDefault(); if (u < 0 || j < 0) return; fokus(u, j);
  });
  $('jad').addEventListener('click', function (e) {
    var t = e.target.closest('button'); if (!t) return; var b = B(), i; eslab();
    if (t.dataset.och !== undefined) { i = +t.dataset.och; b.nom.splice(i, 1); b.ust.splice(i, 1); } else if (t.dataset.ochq !== undefined) { i = +t.dataset.ochq; b.qator.splice(i, 1); b.ust.forEach(function (u) { u.splice(i, 1); }); } else return; hamma();
  });
  $('mal').addEventListener('click', function (e) {
    var t = e.target.closest('button'), b = B(); if (!t) return;
    if (t.dataset.q1 !== undefined) { b.nom.push(TH.tu(H.tur === 'kop' ? 'mal.guruh' : 'mal.nom') + ' ' + (b.nom.length + 1)); b.ust.push([]); hamma(); $('jad').querySelector('[data-n="' + (b.nom.length - 1) + '"]').select(); }
    if (t.dataset.q2 !== undefined) { b.qator.push(TH.tu('mal.guruh') + ' ' + (b.qator.length + 1)); hamma(); $('jad').querySelector('[data-q="' + (b.qator.length - 1) + '"]').select(); }
  });
  $('kor').addEventListener('input', function () { B().korsatkich = this.value; kechik(); saqla(); });
  $('bir').addEventListener('input', function () { B().birlik = this.value; kechik(); saqla(); });
  $('mavzu').value = H.mavzu; $('mavzu').addEventListener('input', function () { H.mavzu = this.value; saqla(); });
  function ozim() { eslab(); var b = B(); H.oz = true; TUR.forEach(function (t) { if (H.by[t] && H.by[t].namuna) delete H.by[t]; }); H.by[H.tur] = toza(H.tur, H.tur === 'sanoq' || b.namuna ? null : b.nom); if (H.tur === 'sanoq') { H.by[H.tur].nom = b.nom.slice(); H.by[H.tur].qator = b.qator.slice(); H.by[H.tur].ust = b.nom.map(function () { return []; }); } imYoz(''); hamma(); fokus(0, 0); }
  $('ozim').onclick = $('toza').onclick = ozim;
  $('qayt').onclick = function () { if (!orqa) return; H.by[orqa.tur] = orqa.b; H.tur = orqa.tur; orqa = null; imYoz(''); hamma(); };
  $('namq').onclick = function () { eslab(); H.by[H.tur] = namuna(H.tur); imYoz(''); hamma(); };

  /* ---------- import: nusxa, fayl, tashlash ---------- */
  function imYoz(s, alm) { $('im').hidden = !s; $('im').textContent = s; if (alm) { var b = D.createElement('button'); b.type = 'button'; b.textContent = T('im.alm'); b.onclick = alm; $('im').append(' ', b); } }
  function qabul(qs, vergul, matn) {
    var b = B(), t = H.tur, r, m;
    if (t === 'sanoq') r = O.sanoq(qs, MAXG, MAXG); else r = O.ajrat(qs, t === 'kop' ? MAXG : t === 'ikkijuft' ? 4 : 2, t === 'juft' || t === 'ikkijuft');
    if (!r.ust.length || !r.ust.some(function (u) { return u.some(function (c) { var v = A.katak(c); return v !== null && !isNaN(v); }); })) { imYoz(T('im.xato')); return; }
    if (!matn || !matn.qayta) eslab(); var y = toza(t); H.oz = true;
    if (!b.namuna) { y.korsatkich = b.korsatkich; y.birlik = b.birlik; }
    if (t === 'sanoq') { while (r.ust.length < 2) r.ust.push([]); y.ust = r.ust; y.nom = r.ust.map(function (_, i) { return r.nom && r.nom[i] || (b.nom[i] || TH.tu('mal.nom') + ' ' + (i + 1)); }); y.qator = []; for (m = 0; m < Math.max(2, r.son); m++) y.qator.push(r.qator && r.qator[m] || b.qator[m] || TH.tu('mal.guruh') + ' ' + (m + 1)); }
    else {
      var K = t === 'ikkijuft' ? 4 : t === 'kop' ? Math.max(2, r.ust.length) : 2; while (r.ust.length < K) r.ust.push([]); y.ust = r.ust;
      if (t !== 'ikkijuft') { y.nom = []; for (m = 0; m < K; m++) y.nom.push(String(r.nom && r.nom[m] || b.nom[m] || TH.tu('mal.guruh') + ' ' + (m + 1)).slice(0, 40)); } else y.nom = b.nom.slice();
    }
    H.by[t] = y; TUR.forEach(function (z) { if (H.by[z] && H.by[z].namuna) delete H.by[z]; });
    var s = [T('im.ok', { n: r.son })]; r.izoh.forEach(function (k) { s.push(T('im.' + k)); }); if (r.ortiq) s.push(T('im.ortiq', { n: r.ortiq })); if (r.kesildi) s.push(T('im.kop')); if (vergul) s.push(T(vergul === 'kasr' ? 'im.verg' : 'im.ustun'));
    hamma(); imYoz(s.join(' '), vergul ? function () { var z = O.matnQator(matn.t, vergul !== 'kasr'); qabul(z.q, z.vergul, { t: matn.t, qayta: 1 }); } : null);
  }
  $('jad').addEventListener('paste', function (e) {
    var t = (e.clipboardData || window.clipboardData).getData('text'), d = e.target.dataset; if (!/[\t\n\r;]/.test(t.trim()) && !/\d[ ,]+\d+[ ,]+\d/.test(t)) return; if (d.u === undefined && t.trim().indexOf('\n') < 0) return;
    e.preventDefault(); var z = O.matnQator(t), b = B(), bir = z.q.every(function (r) { return r.length === 1; }) || z.q.length === 1 && H.tur !== 'sanoq';
    if (bir && d.u !== undefined && H.tur !== 'sanoq') { /* bitta ustun: shu katakdan pastga */
      var v = z.q.length === 1 ? z.q[0] : z.q.map(function (r) { return r[0]; }), u = +d.u, j = +d.r; if (b.namuna) { ozim(); b = B(); j = 0; } else eslab();
      if (v.length > 1 && isNaN(A.katak(v[0])) && A.katak(v[1]) !== null && !isNaN(A.katak(v[1]))) { if (H.tur !== 'ikkijuft') b.nom[u] = v[0].slice(0, 40); v = v.slice(1); }
      var c = b.ust[u]; while (c.length < j) c.push(''); v.slice(0, 5000 - j).forEach(function (s, i) { c[j + i] = s; }); while (c.length && !c[c.length - 1]) c.pop(); H.oz = true; hamma(); fokus(u, Math.min(j + v.length, chiq - 1)); imYoz(T('im.ok', { n: v.length })); return;
    }
    qabul(z.q, z.vergul, { t: t });
  });
  async function fayl(f) {
    if (!f) return; try { if (/\.xls$/i.test(f.name)) return imYoz(T('im.xls')); if (/\.xlsx$/i.test(f.name)) return qabul(await O.xlsx(await f.arrayBuffer())); var bf = await f.arrayBuffer(), t; try { t = new TextDecoder('utf-8', { fatal: true }).decode(bf); } catch (e) { t = new TextDecoder('windows-1251').decode(bf); } if (/^\u0000|\u0000/.test(t.slice(0, 200))) t = new TextDecoder('utf-16le').decode(bf); var z = O.matnQator(t); qabul(z.q, z.vergul, { t: t }); } catch (e) { imYoz(T('im.xato')); }
  }
  $('fayl').onclick = function () { $('faylI').click(); }; $('faylI').onchange = function () { fayl(this.files[0]); this.value = ''; };
  var M = $('mal'); ['dragenter', 'dragover'].forEach(function (k) { M.addEventListener(k, function (e) { if (e.dataTransfer && [].indexOf.call(e.dataTransfer.types, 'Files') >= 0) { e.preventDefault(); M.classList.add('ust'); } }); }); ['dragleave', 'drop'].forEach(function (k) { M.addEventListener(k, function (e) { if (k === 'dragleave' && M.contains(e.relatedTarget)) return; M.classList.remove('ust'); if (k === 'drop' && e.dataTransfer.files[0]) { e.preventDefault(); fayl(e.dataTransfer.files[0]); } }); });

  /* ---------- diagramma ---------- */
  var osh = '', oshK = '', kadr = 0;
  function mavzu() { var t = D.documentElement.getAttribute('data-theme'); return t === 'light' || t === 'dark' ? t : matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'; }
  function tabK() { var a = CH.roy(H.tur), k = H.tab[H.tur]; return a.indexOf(k) >= 0 ? k : a[0]; }
  function tablar() { var k = tabK(); $('tab').innerHTML = CH.roy(H.tur).map(function (z) { return '<button type="button" role="tab" id="tab-' + z + '" aria-controls="ch" aria-selected="' + (z === k) + '" tabindex="' + (z === k ? 0 : -1) + '" data-k="' + z + '">' + x(T('ch.' + z)) + '</button>'; }).join(''); }
  $('tab').addEventListener('click', function (e) { var b = e.target.closest('[data-k]'); if (!b) return; H.tab[H.tur] = b.dataset.k; tablar(); diagramma(); saqla(); $('tab-' + b.dataset.k).focus({ preventScroll: true }); var t = $('tab'), z = $('tab-' + b.dataset.k); t.scrollTo({ left: z.offsetLeft - t.clientWidth / 2 + z.offsetWidth / 2, behavior: tinch.matches ? 'auto' : 'smooth' }); });
  strelka($('tab'), '[role=tab]');
  function strelka(el, sel) { el.addEventListener('keydown', function (e) { var d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (!d || !e.target.matches(sel)) return; var a = [].slice.call(el.querySelectorAll(sel)), i = (a.indexOf(e.target) + d + a.length) % a.length, id = a[i].id || a[i].dataset.v || a[i].dataset.tur; e.preventDefault(); a[i].click(); setTimeout(function () { var y = [].slice.call(el.querySelectorAll(sel))[i]; if (y) y.focus({ preventScroll: true }); }, 0); }); }
  function bormi(k) { if (R.bosh) return 'ch.bosh'; if (H.tur === 'sanoq') return R.xato ? 'x.' + R.xato : k === 'mezon' && !R.egri ? 'ch.yoq' : ''; if (k === 'mezon') return R.xato ? 'x.' + R.xato : !R.egri ? 'ch.yoq' : ''; return ''; }
  function diagramma() {
    cancelAnimationFrame(kadr); var k = tabK(), el = $('ch'), st = ST(), y = bormi(k), dar = darj(); $('chol').style.visibility = y ? 'hidden' : ''; $('chi').textContent = y ? '' : T('ch.i.' + k, { d: dar });
    if (y) { el.innerHTML = '<p>' + x(T(y)) + '</p>'; osh = ''; return; }
    var s = CH.chiz(k, R, st, { w: Math.max(300, Math.min(900, el.clientWidth - 12)), mavzu: mavzu() }), kk = H.tur + k + el.clientWidth, f = !tinch.matches && osh && oshK === kk && osh !== s ? CH.otish(osh, s) : null; osh = s; oshK = kk;
    if (!f) { el.innerHTML = s; return; } var t0 = performance.now(); (function qad(t) { var z = Math.min(1, Math.max(0, (t - t0) / 240)); el.innerHTML = f(1 - Math.pow(1 - z, 3)); if (z < 1) kadr = requestAnimationFrame(qad); })(t0);
  }
  $('ch').addEventListener('click', function (e) { var c = e.target.closest('circle[data-j]'); if (!c || !R || !R.T) return; var g = R.idx[+c.dataset.g], j = R.T.joy[g] && R.T.joy[g][+c.dataset.j]; if (j === undefined) return; fokus(H.tur === 'ikkijuft' ? g * 2 + 1 : g, j, true); });
  var tip = $('tip'); D.addEventListener('pointermove', korsat); D.addEventListener('pointerdown', korsat);
  function korsat(e) { var c = e.target.closest && e.target.closest('.th [data-t]'); if (!c) { tip.hidden = true; return; } tip.textContent = c.getAttribute('data-t'); tip.hidden = false; var w = tip.offsetWidth, h = tip.offsetHeight; tip.style.transform = 'translate(' + Math.max(6, Math.min(innerWidth - w - 6, e.clientX - w / 2)) + 'px,' + (e.clientY - h - 14 < 4 ? e.clientY + 18 : e.clientY - h - 14) + 'px)'; }
  addEventListener('scroll', function () { tip.hidden = true; }, { passive: true });

  function yukla(blob, nom) { var a = D.createElement('a'); a.href = URL.createObjectURL(blob); a.download = nom; D.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 20000); }
  function png(svg, w, h, m) { return new Promise(function (ok, yoq) { var i = new Image(); i.onload = function () { var c = D.createElement('canvas'); c.width = w * m; c.height = h * m; var g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.drawImage(i, 0, 0, c.width, c.height); c.toBlob(function (b) { b ? ok(b) : yoq(new Error('png')); }, 'image/png'); }; i.onerror = function () { yoq(new Error('svg')); }; i.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg); }); }
  function qogoz(k, sar) { var s = CH.chiz(k, R, ST(), { w: 720, mavzu: 'qogoz', fayl: true, sarlavha: sar || '' }), m = s.match(/width="(\d+(?:\.\d+)?)" height="(\d+(?:\.\d+)?)"/); return { svg: s, w: +m[1], h: +m[2] }; }
  $('chol').addEventListener('click', async function (e) { var t = e.target.dataset.ol; if (!t || bormi(tabK())) return; var k = tabK(), z = qogoz(k), n = (B().namuna ? 'namuna-' : '') + k + '.' + t; try { yukla(t === 'svg' ? new Blob([z.svg], { type: 'image/svg+xml' }) : await png(z.svg, z.w, z.h, 3), n); } catch (x1) { $('chi').textContent = T('xu.xato'); } });

  /* ---------- natija ---------- */
  function darj() { return A.foiz(1 - H.alfa).replace(/[.,]0%$/, '%'); }
  function alf(a) { return A.sonF(a === undefined ? H.alfa : a, 3).replace(/0+$/, ''); }
  var IK = { ok: '<path d="M5 12.5l4.5 4.5L19 7.5"/>', ogoh: '<path d="M12 4 2.8 20h18.4zM12 10v4.5M12 17.2v.1"/>', yomon: '<path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/>', info: '<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5M12 8v.1"/>', siz: '<rect x="4.5" y="4.5" width="15" height="15" rx="4" stroke-dasharray="3.4 3"/>', teng: '<path d="M6 9.5h12M6 14.5h12"/>' };
  function ik(k) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + IK[k] + '</svg>'; }
  function chizF(f) {
    var lg = f.k === 'nisbat' || f.k === 'or', nol = lg ? 1 : 0, F = lg ? function (v) { return Math.log(v); } : function (v) { return v; }, a = isFinite(f.lo) && (!lg || f.lo > 0) ? F(f.lo) : null, b = isFinite(f.hi) ? F(f.hi) : null, c = F(f.q), n = F(nol), P = [a, b, c, n].filter(function (v) { return v !== null && isFinite(v); }), l = Math.min.apply(null, P), h = Math.max.apply(null, P), d = (h - l || 1) * .1; l -= d; h += d;
    function X(v) { return (6 + (v - l) / (h - l) * 228).toFixed(1); } if (!isFinite(c)) return '';
    return '<svg class="th-lin" viewBox="0 0 240 34" aria-hidden="true"><defs><linearGradient id="fg" gradientUnits="userSpaceOnUse" x1="0" x2="240" y1="0" y2="0"><stop stop-color="var(--g1)"/><stop offset="1" stop-color="var(--g2)"/></linearGradient></defs><path d="M0 17H240" stroke="var(--line2)" stroke-width="1.5"/><path d="M' + X(n) + ' 4V30" stroke="var(--mut)" stroke-width="1.5" stroke-dasharray="3 3"/><path d="M' + (a === null ? 0 : X(a)) + ' 17H' + (b === null ? 240 : X(b)) + '" stroke="url(#fg)" stroke-width="7" stroke-linecap="round"/><circle cx="' + X(c) + '" cy="17" r="6.5" fill="var(--fg)" stroke="var(--yuza)" stroke-width="2.5"/><text x="' + Math.max(8, Math.min(232, +X(n) + 5)) + '" y="10" font-size="11" font-weight="600" fill="var(--mut)">' + nol + '</text></svg>';
  }
  function chizT(t) {
    var a = Math.abs(t.q), c = [0].concat(t.ch), i = t.d, h = i < 3 ? c[i + 1] : c[3] * 2.2, e = i < 3 ? (a - c[i]) / (h - c[i]) : Math.min(1, (a - c[3]) / (h - c[3])), X = (i + Math.max(.06, Math.min(.94, e))) * 60, s = '';
    for (var j = 0; j < 4; j++) s += '<rect x="' + (j * 60 + 1) + '" y="13" width="58" height="8" rx="4" fill="' + (j === i ? 'url(#tg)' : 'var(--line2)') + '"/>';
    return '<svg class="th-lin" viewBox="0 0 240 34" aria-hidden="true"><defs><linearGradient id="tg"><stop stop-color="var(--g1)"/><stop offset="1" stop-color="var(--g2)"/></linearGradient></defs>' + s + '<circle cx="' + X.toFixed(1) + '" cy="17" r="7" fill="var(--fg)" stroke="var(--yuza)" stroke-width="2.5"/></svg>';
  }
  function natija() {
    var s, f = R.farq, t = R.tasir; if (R.bosh || R.xato) { $('nat').innerHTML = '<div class="bir">' + x(T('x.' + (R.bosh ? 'bosh' : R.xato))) + '</div>'; return; }
    s = '<div><div class="th-p">p ' + x(A.pson(R.p, H.alfa)) + '</div><div class="th-qr ' + (R.aham ? 'ha' : 'yoq') + '">' + ik(R.aham ? 'ok' : 'teng') + x(T(R.aham ? 'n.ha' : 'n.yoq')) + '</div><small>' + x(T(R.aham ? 'n.ha.i' : 'n.yoq.i', { a: alf() })) + '</small></div>';
    if (f) s += '<div><h3>' + x(T('n.' + (f.k === 'ort' && H.tur === 'juft' ? 'ortj' : f.k))) + '</h3><strong>' + x(A.son(f.q)) + (/^(ort|hl)$/.test(f.k) && B().birlik ? '<em>' + x(B().birlik) + '</em>' : '') + '</strong>' + chizF(f) + '<small>' + x(T('n.io', { d: f.daraja ? A.foiz(f.daraja).replace(/[.,]0%$/, '%') : darj(), a: chek(f.lo), b: chek(f.hi) })) + '</small></div>';
    if (t) s += '<div><h3>' + x(T('n.ts') + ': ' + T('t.' + t.k)) + '</h3><strong>' + x(A.son(t.q)) + '<em>' + x(T('n.d' + t.d)) + '</em></strong>' + chizT(t) + (t.lo !== null ? '<small>' + x(T('n.io', { d: darj(), a: A.son(t.lo), b: A.son(t.hi) })) + '</small>' : '') + '</div>';
    $('nat').innerHTML = s; $('nat').className = 'th-nat' + (f && t ? '' : ' ikkita');
  }
  function chek(v) { return v === Infinity ? '\u221e' : v === -Infinity ? '\u2212\u221e' : A.son(v); }

  /* ---------- yo'l ko'rsatuvchi ---------- */
  var OG = {};
  function yolChiz() {
    var y = R.yol.filter(function (z) { return !z.kerakmas; }), s = '';
    y.forEach(function (z) {
      var iz = z.data ? (z.q ? (z.q.p ? 'p ' + (/^</.test(z.q.p) || z.q.p.indexOf('/') > 0 ? '' : '= ') + z.q.p : T('y.min', { m: z.q.m })) : '') : z.k === 'norm' || z.k === 'disp' || z.k === 'kut' ? T('y.hyp') : z.avto ? T('y.avto') : '';
      s += '<div class="th-bek" role="radiogroup" aria-labelledby="y-' + z.k + '"><h3 id="y-' + z.k + '">' + x(T('y.' + z.k)) + '</h3>' + z.v.map(function (v) { var t = v === z.j; return '<button type="button" role="radio" aria-checked="' + t + '" tabindex="' + (t ? 0 : -1) + '"' + (z.data ? ' aria-disabled="true"' : '') + ' data-s="' + z.k + '" data-v="' + v + '">' + x(T('y.' + z.k + '.' + v)) + (t && z.data ? '<small>' + x(z.katta ? T('y.katta') : T('y.data')) + '</small>' : '') + '</button>'; }).join('') + (iz ? '<p class="th-kn"><span>' + x(iz) + '</span></p>' : '') + '</div>';
    });
    s += '<div class="th-bek"><h3>' + x(T('y.mezon')) + '</h3><div class="oxir" aria-live="polite">' + x(T('m.' + R.tavsiya)) + '<small>' + x(T('m.' + R.tavsiya + '.i')) + '</small></div></div>';
    $('yol').innerHTML = '<svg aria-hidden="true"></svg>' + s; $('yol').style.setProperty('--n', y.length + 1); chiziq();
  }
  function chiziq() {
    var el = $('yol'), sv = el.querySelector('svg'); if (!sv) return; var B0 = el.getBoundingClientRect(), be = [].slice.call(el.querySelectorAll('.th-bek')), tik = getComputedStyle(el).gridAutoFlow.indexOf('row') >= 0, s = '', uz = '';
    function qx(e) { var r = e.getBoundingClientRect(); return { l: r.left - B0.left, r: r.right - B0.left, t: r.top - B0.top, b: r.bottom - B0.top, x: r.left - B0.left + r.width / 2, y: r.top - B0.top + r.height / 2 }; }
    function egri(a, b) { var m; if (tik) { m = (a.b + b.t) / 2; return 'M' + a.x + ' ' + a.b + 'C' + a.x + ' ' + m + ' ' + b.x + ' ' + m + ' ' + b.x + ' ' + b.t; } m = (a.r + b.l) / 2; return 'M' + a.r + ' ' + a.y + 'C' + m + ' ' + a.y + ' ' + m + ' ' + b.y + ' ' + b.l + ' ' + b.y; }
    for (var i = 0; i < be.length - 1; i++) { var a = be[i].querySelector('[aria-checked=true]'), c = [].slice.call(be[i + 1].querySelectorAll('button,.oxir')); if (!a) continue; a = qx(a); c.forEach(function (z) { var p = egri(a, qx(z)); if (z.className === 'oxir' || z.getAttribute('aria-checked') === 'true') s += '<path class="chz" d="' + p + '"/>'; else if (!tik) uz += '<path class="chn" d="' + p + '"/>'; }); }
    sv.innerHTML = '<defs><linearGradient id="thg" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="' + (tik ? 0 : B0.width) + '" y2="' + (tik ? B0.height : 0) + '"><stop stop-color="var(--g1)"/><stop offset="1" stop-color="var(--g2)"/></linearGradient></defs>' + uz + s;
  }
  function turga(t) { if (t === H.tur) return; H.tur = t; imYoz(''); osh = ''; hamma(); }
  $('yol').addEventListener('click', function (e) {
    var b = e.target.closest('[data-s]'); if (!b || b.getAttribute('aria-disabled')) return; var s = b.dataset.s, v = b.dataset.v, o = B();
    if (s === 'olchov') { if (v === 'toifa') turga('sanoq'); else { if (H.tur === 'sanoq') { H.tur = 'ikki'; osh = ''; } B().olchov = v; B().mezon = null; hamma(); } }
    else if (s === 'guruh') turga(v === 'bir' ? 'juft' : v === 'kop' ? 'kop' : H.tur === 'ikkijuft' ? 'ikkijuft' : 'ikki'); else if (s === 'oldin') turga(v === 'ha' ? 'ikkijuft' : 'ikki'); else { o.hyp[s] = v; yangila(); saqla(); }
    var y = $('yol').querySelector('[data-s="' + s + '"][aria-checked=true]'); if (y) y.focus({ preventScroll: true });
  });
  strelkaYol(); function strelkaYol() { $('yol').addEventListener('keydown', function (e) { var d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key], b = e.target.closest('[data-s]'); if (!d || !b) return; e.preventDefault(); var a = [].slice.call(b.parentNode.querySelectorAll('[data-s]')); a[(a.indexOf(b) + d + a.length) % a.length].click(); }); }

  /* ---------- mezon, shartlar, jadvallar, qadamlar, xulosa ---------- */
  function mezonlar() {
    $('mz').innerHTML = R.mezonlar.map(function (m) { var t = m === R.mezon; return '<button type="button" role="radio" aria-checked="' + t + '" tabindex="' + (t ? 0 : -1) + '" data-v="' + m + '"><i></i><b>' + x(T('m.' + m)) + '</b>' + (m === R.tavsiya ? '<em>' + x(T('mz.tav')) + '</em>' : '<span></span>') + '<small>' + x(T('m.' + m + '.i')) + '</small></button>'; }).join('');
    var bor = !R.bosh && R.sabab && !(R.xato && !R.norm); $('ogoh').innerHTML = R.ogoh.map(function (o) { return '<p class="th-og">' + ik('ogoh') + '<span>' + x(T('og.' + o)) + '</span></p>'; }).join('') + (bor ? '<p class="th-og sb">' + ik('ok') + '<span>' + x(T('s.' + R.sabab)) + '</span></p>' : '');
    $('alfa').innerHTML = [0.05, 0.01, 0.001].map(function (a) { return '<button type="button" role="radio" aria-checked="' + (a === H.alfa) + '" tabindex="' + (a === H.alfa ? 0 : -1) + '" data-v="' + a + '">' + alf(a) + '</button>'; }).join('');
    $('shart').innerHTML = R.shart.map(function (s) { return '<li class="' + s.h + '">' + ik(s.h) + '<span>' + (s.nom ? x(s.nom) + ': ' : s.ayirma ? x(T('sh.ayirma')) + ': ' : '') + x(T('sh.' + s.k, s.v)) + '</span><small>' + x(T('sh.b.' + s.h)) + '</small></li>'; }).join(''); $('shart').closest('section').hidden = !R.shart.length;
  }
  $('mz').addEventListener('click', function (e) { var b = e.target.closest('[data-v]'); if (!b) return; B().mezon = b.dataset.v === R.tavsiya ? null : b.dataset.v; yangila(); saqla(); $('mz').querySelector('[aria-checked=true]').focus({ preventScroll: true }); });
  $('alfa').addEventListener('click', function (e) { var b = e.target.closest('[data-v]'); if (!b) return; H.alfa = +b.dataset.v; yangila(); saqla(); $('alfa').querySelector('[aria-checked=true]').focus({ preventScroll: true }); });
  strelka($('mz'), '[role=radio]'); strelka($('alfa'), '[role=radio]');

  function jr(h, sar, iz, bosh, qat) { return '<div><h2>' + x(sar) + '</h2>' + (iz ? '<p class="th-iz" style="margin:-8px 0 12px">' + x(iz) + '</p>' : '') + '<div class="th-jr" tabindex="0" role="region" aria-label="' + x(sar) + '"><table><thead><tr>' + bosh.map(function (b) { return '<th scope="col">' + x(b) + '</th>'; }).join('') + '</tr></thead><tbody>' + qat.map(function (r) { return '<tr>' + r.map(function (c) { return c && c.h !== undefined ? '<td>' + c.h + '</td>' : '<td>' + x(c) + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div></div>'; }
  function nr(i, n) { return { h: '<i style="--c:' + rang(i) + '"></i>' + x(n) }; }
  function ph(p) { return { h: '<span' + (p < H.alfa ? ' class="ha"' : '') + '>' + x(A.pson(p, H.alfa).replace(/^= /, '')) + '</span>' }; }
  function jadvallar() {
    var s = '', S = A.son, k; if (R.bosh || H.tur === 'sanoq' && R.xato) { $('tavs').innerHTML = ''; return; }
    if (H.tur === 'sanoq') s += jr('', T('tv.h'), T('ch.kutilgan').toLowerCase() + ': 12 (10' + (TH.lang === 'en' || TH.lang === 'zh' ? '.' : ',') + '4)', [T('mal.guruh')].concat(R.toifa, ['n']), R.M.map(function (a, i) { return [nr(R.idx[i], R.nom[i])].concat(a.map(function (v, j) { return v + ' (' + S(R.q.E[i][j], 1) + ')'; }), [R.n[i]]); }));
    else {
      var qat = [], ek = function (i, n, t) { qat.push([nr(i, n), t.n, S(t.m), S(t.sd), t.n > 1 ? S(t.lo) + ' \u2026 ' + S(t.hi) : '\u2014', S(t.med), S(t.q1) + '; ' + S(t.q3), A.butun(t.min) + ' \u2026 ' + A.butun(t.max)]); };
      R.nom.forEach(function (n, i) { if (!R.tav[i] || !R.tav[i].n) return; if (R.tavO) { ek(R.idx[i], n + ', ' + T('old').toLowerCase(), R.tavO[i]); ek(R.idx[i], n + ', ' + T('key').toLowerCase(), R.tavK[i]); } ek(R.idx[i], n + (H.tur === 'ikkijuft' ? ', ' + T('ch.farq') : ''), R.tav[i]); });
      s += jr('', T('tv.h'), '', [T('mal.guruh'), 'n', 'M', 'SD', T('tv.io', { d: darj() }), 'Me', T('tv.kv'), 'min \u2026 max'], qat);
    }
    if (!R.xato && R.juftlar) { k = R.mezon === 'kruskal' ? 'mw' : 'uelch'; s += jr('', T('jf.h'), T('jf.i', { m: T('jf.' + k) }), [T('mal.guruh'), T('jf.f'), T('tv.io', { d: darj() }), 'p', T('jf.p')], R.juftlar.map(function (z) { var f = z.r.xato ? null : k === 'mw' ? z.r.hl : z.r.farq; return [R.nom[z.i] + ' \u2013 ' + R.nom[z.j], f === null ? '\u2014' : S(f), z.r.xato ? '\u2014' : S(z.r.lo) + ' \u2026 ' + S(z.r.hi), z.r.xato ? '\u2014' : ph(z.p), z.r.xato ? '\u2014' : ph(z.ph)]; })); }
    if (!R.xato && R.qosh) s += jr('', T('qo.h'), T('qo.m'), ['', T('mz.h'), T('jf.f'), T('tv.io', { d: darj() }), 'p'], R.qosh.map(function (z) { var w = /^(mw|wil)$/.test(z.m), r = z.r; return [T('qo.' + z.k, { n: z.i !== undefined ? R.nom[z.i] : '' }), T('m.' + z.m), r.xato ? '\u2014' : S(w ? r.hl : r.farq), r.xato ? '\u2014' : S(r.lo) + ' \u2026 ' + S(r.hi), r.xato ? '\u2014' : ph(r.p)]; }));
    $('tavs').innerHTML = s;
  }
  function qadamlar() { $('qad').innerHTML = R.xato || R.bosh ? '' : A.qadamlar(R).map(function (z) { return '<li><p>' + x(T('q.' + z.k, z.v)) + '</p><div tabindex="0" role="group" aria-label="' + x(T('q.' + z.k, z.v)) + '">' + z.f.map(TH.F.mathml).join('') + '</div></li>'; }).join(''); }
  function xulosa() { var v = $('varaq'), a = R.xato || R.bosh ? [] : A.xulosa(R, ST()); xom = a; v.className = 'th-varaq' + (B().namuna ? ' nm' : ''); v.setAttribute('data-n', TH.tu('namuna.b')); v.innerHTML = '<h3>' + x(TH.tu('dx.nom')) + '</h3>' + a.map(function (p) { return '<p>' + x(p) + '</p>'; }).join(''); }

  /* ---------- nusxa va Word ---------- */
  $('nus').onclick = async function () { var s = (B().namuna ? TH.tu('dx.namuna') + '\n\n' : '') + xom.join('\n'); try { await navigator.clipboard.writeText(s); hol(T('xu.nus.ok')); } catch (e) { hol(T('xu.nus.x')); } };
  function hol(s) { $('hol').textContent = s; }
  $('word').onclick = async function () {
    var b = this; if (b.getAttribute('aria-busy') === 'true' || R.xato) return; b.setAttribute('aria-busy', 'true'); hol(T('xu.tay')); await new Promise(function (r) { setTimeout(r, 30); });
    try {
      var st = ST(), ra = [], L = TH.lang, s = new Date(), i2 = function (n) { return (n < 10 ? '0' : '') + n; };
      if ($('b1').checked) { TH.lang = 'uz'; try { var z = (H.tur === 'sanoq' ? ['ulush', 'kutilgan'] : H.tur === 'juft' || H.tur === 'ikkijuft' ? ['taqsimot', 'juftlik'] : ['taqsimot', 'quti']).concat(R.egri ? ['mezon'] : []).map(function (k) { return [k, qogoz(k)]; }); } finally { TH.lang = L; } for (var i = 0; i < z.length; i++) ra.push({ png: new Uint8Array(await (await png(z[i][1].svg, z[i][1].w, z[i][1].h, 2.5)).arrayBuffer()), w: z[i][1].w, h: z[i][1].h, nom: TH.tu('ch.' + z[i][0]) }); }
      var u = TH.D.yasa(R, st, { rasm: ra, qadam: $('b2').checked, malumot: $('b3').checked, sana: i2(s.getDate()) + '.' + i2(s.getMonth() + 1) + '.' + s.getFullYear() }), n = (B().namuna ? 'Namuna, ' : '') + 'Tajriba natijalari.docx';
      yukla(new Blob([u], { type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' }), n); hol(T('xu.tayyor', { f: n }));
    } catch (e) { hol(T('xu.xato')); if (window.console) console.error(e); } b.removeAttribute('aria-busy');
  };

  /* ---------- tekshiruv jadvali: sinov/natija.json dagi sonlar ---------- */
  var TK = [['styudent', 393, '2,2\u00b710^\u221211'], ['uelch', 394, '2,2\u00b710^\u221211'], ['juft', 394, '7,6\u00b710^\u221215'], ['fisherF', 393, '1,3\u00b710^\u221213'], ['mw', 635, '3,1\u00b710^\u221214'], ['wil', 400, '8,9\u00b710^\u221216'], ['anova', 390, '6,9\u00b710^\u221212'], ['uanova', 390, '1,1\u00b710^\u221211'], ['kruskal', 390, '4,3\u00b710^\u221215'], ['tk.xi', 491, '5,2\u00b710^\u221213'], ['tk.shapiro', 363, '8,9\u00b710^\u221212'], ['tk.levene', 390, '2,5\u00b710^\u221214']];
  function tekshiruv() { var en = TH.lang === 'en' || TH.lang === 'zh'; $('tkt').textContent = T('tk.t', { v: '1.18.1', n: '5716' }); $('tkj').innerHTML = '<thead><tr><th scope="col">' + x(T('tk.m')) + '</th><th scope="col">' + x(T('tk.s')) + '</th><th scope="col">' + x(T('tk.f')) + '</th></tr></thead><tbody>' + TK.map(function (r) { var p = r[2].split('^'); return '<tr><td>' + x(T(/^tk/.test(r[0]) ? r[0] : 'm.' + r[0])) + '</td><td>' + r[1] + '</td><td>' + (en ? p[0].replace(',', '.') : p[0]) + '<sup>' + p[1] + '</sup></td></tr>'; }).join('') + '</tbody>'; }

  /* ---------- yangilash ---------- */
  var kt = 0; function kechik() { clearTimeout(kt); kt = setTimeout(yangila, 16); }
  function yangila() { R = A.tahlil(ST()); diagramma(); natija(); yolChiz(); mezonlar(); jadvallar(); qadamlar(); xulosa(); $('nq').hidden = !!R.bosh; D.querySelector('.th-qad').hidden = D.querySelector('.th-xu').hidden = !!(R.xato || R.bosh); }
  function turlar() { [].forEach.call($('tur').children, function (b) { var t = b.dataset.tur === H.tur; b.setAttribute('aria-checked', t); b.tabIndex = t ? 0 : -1; }); }
  function hamma() { turlar(); jadval(); tablar(); yangila(); saqla(); }
  $('tur').addEventListener('click', function (e) { var b = e.target.closest('[data-tur]'); if (!b) return; turga(b.dataset.tur); var q = $('tur'); if (q.scrollWidth > q.clientWidth) q.scrollTo({ left: b.offsetLeft - q.clientWidth / 2 + b.offsetWidth / 2, behavior: tinch.matches ? 'auto' : 'smooth' }); });
  strelka($('tur'), '[role=radio]');

  function til() { TH.lang = window.I18N && I18N.lang ? I18N.lang() : 'uz'; }
  til(); if (window.I18N && I18N.on) I18N.on(function () { til(); osh = ''; hamma(); tekshiruv(); });
  function qayta() { osh = ''; if (R) diagramma(); }
  try { matchMedia('(prefers-color-scheme: dark)').addEventListener('change', qayta); } catch (e) { /* eski brauzer */ }
  new MutationObserver(qayta).observe(D.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  var en = 0, rt = 0; addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(function () { if (innerWidth !== en) { en = innerWidth; osh = ''; diagramma(); chiziq(); } }, 120); });
  if (D.fonts && D.fonts.ready) D.fonts.ready.then(function () { chiziq(); });
  en = innerWidth; hamma(); tekshiruv();
})();
