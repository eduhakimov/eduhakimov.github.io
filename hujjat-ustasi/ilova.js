/* Hujjat ustasi: forma, jonli varaq, saqlash, tugmalar. Hujjat matni shablonlar.js da, XML docx.js da. */
(function () {
  'use strict';
  var HU = window.HU, $ = function (id) { return document.getElementById(id); }, ILOVA = $('hu');
  function T(s, v) { return window.I18N ? window.I18N.t(s, v, s) : String(s).replace(/\{(\w+)\}/g, function (m, k) { return v && k in v ? v[k] : m; }); }
  function el(teg, xos, ich) {
    var e = document.createElement(teg), k;
    for (k in xos || {}) if (xos[k] != null && xos[k] !== false) { if (k === 'text') e.textContent = xos[k]; else if (k.slice(0, 2) === 'on') e.addEventListener(k.slice(2), xos[k]); else e.setAttribute(k, xos[k] === true ? '' : xos[k]); }
    (ich || []).forEach(function (c) { if (c) e.appendChild(c); });
    return e;
  }

  /* ---------- saqlash: faqat shu qurilmada ----------
     Kalit "__" bilan boshlanadi: sso.js bunday kalitlarni bulutga ko'chirmaydi. Nomini o'zgartirmang. */
  var KP = '__hu-profil', KQ = '__hu-qoralama-';
  function oqi(k) { try { return JSON.parse(localStorage.getItem(k)) || {}; } catch (e) { return {}; } }
  function yoz(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* maxfiy rejim: saqlanmaydi, dastur ishlayveradi */ } }

  /* manzil: #ariza yoki #ariza/yotoqxona ; bo'sh yoki noma'lum bo'lsa, katalog */
  function topil(h) { return HU.SHABLON.filter(function (s) { return s.id === h.split('/')[0]; })[0]; }
  var RZ = topil('rezyume'), profil, qor, sh, v, natija, korsat, tur = 'shablon', urinish = false, faolQism = '', katta = false;
  function yukla(h) {
    var id = h.split('/'); sh = topil(h) || HU.SHABLON[0];
    profil = oqi(KP); profil.d = profil.d || {}; profil.o = profil.o || {};
    qor = oqi(KQ + sh.id); qor.d = qor.d || {}; qor.q = qor.q || {};
    v = sh.variant.some(function (x) { return x.id === qor.v; }) ? qor.v : sh.variant[0].id;
    if (sh.variant.some(function (x) { return x.id === id[1]; })) v = id[1];
    urinish = false; faolQism = ''; eslab(h);
  }
  function xom() { var r = {}, k; for (k in qor.d) r[k] = qor.d[k]; HU.maydonlar(sh, v).forEach(function (m) { if (m.profil && profil.d[m.id] != null) r[m.id] = profil.d[m.id]; }); return r; }
  function qoy(m, x) {
    if (m.hosila) qor.q[m.id] = x; else if (m.profil) profil.d[m.id] = x; else qor.d[m.id] = x;
    qor.v = v; yoz(KQ + sh.id, qor); if (m.profil) yoz(KP, profil);
    if (!sh.galereya) { yangila(); return; }
    clearTimeout(kutish); kutish = setTimeout(yangila, 110);   /* CV: bir necha marta o'lchanadi, har harfda emas */
  }

  var kutish = 0, CVU = HU.cvUI({ el: el, navbat: navbat, T: T, $: $, idsi: idsi, qoy: qoy, xom: xom, betlar: betlar, v: function () { return v; }, qor: function () { return qor; }, profil: function () { return profil.d; }, yangila: function () { yangila(); }, oqi: function (id) { return oqi(KQ + id); },
    saqla: function () { yoz(KQ + sh.id, qor); }, quruvchi: function (vv, d, z) { return cvModel(vv, d, z); }, namunaA: function () { return namunaD({ s: RZ, v: 'a' }); },
    xomCV: function () { var q = sh === RZ ? qor.d : oqi(KQ + 'rezyume').d || {}, p = (oqi(KP).d) || {}, o = {}, k; for (k in q) o[k] = q[k]; HU.maydonlar(RZ, 'a').forEach(function (m) { if (m.profil && p[m.id] != null) o[m.id] = p[m.id]; }); return o; },
    almash: function (x) { v = qor.v = x; yoz(KQ + sh.id, qor); urinish = false; history.replaceState(null, '', '#rezyume/' + v); eslab('rezyume/' + v); var y = scrollY; hammasi(); scrollTo({ top: y, behavior: 'instant' }); var b = document.querySelector('.hu-mj3'); if (b) $('h-nom').parentNode.querySelector('a').focus({ preventScroll: true }); $('xabar').textContent = T("Dizayn almashdi: {n}", { n: T(sh.variant.filter(function (z) { return z.id === v; })[0].nom) }); },
    toldir: function (r) { HU.maydonlar(sh, v).forEach(function (m) { if (r[m.id] == null) return; if (m.profil) profil.d[m.id] = r[m.id]; else qor.d[m.id] = r[m.id]; }); yoz(KQ + sh.id, qor); yoz(KP, profil); hammasi(); },
    och: function (id) { oyna('forma'); var oc = document.querySelector('[data-ochar="' + id + '"]'); if (oc) oc.click(); var e = $('m-' + id); if (!e) return; if (e.classList.contains('hu-fayl')) e = e.parentNode.querySelector('button:not([hidden])'); e.scrollIntoView({ block: 'center' }); e.focus({ preventScroll: true }); } });

  /* ---------- forma ---------- */
  var MAQOM = { rasmiy: "Rasmiy talab", qollanma: "Qo'llanma", amaliyot: "Amaliyot", kafedra: "Kafedradan aniqlang" };
  function idsi(m) { return 'm-' + m.id; }
  function maydon(m, q) {
    var x = xom()[m.id], id = idsi(m), o, quti;
    if (m.karta) return CVU.karta(m, x);
    if (m.tur === 'takror') return takror(m, x);
    if (m.tur === 'rasm') return rasmM(m, x);
    if (m.tur === 'tanlov') {
      o = el('select', { id: id }, [el('option', { value: '', text: T('Tanlang') })].concat(m.tanlov.map(function (t) { return el('option', { value: t[0], text: T(t[1]) }); })));
    } else if (m.tur === 'uzun') o = el('textarea', { id: id, rows: 3, placeholder: HU.namuna(m, v) || m.misol || null });
    else o = el('input', { id: id, type: m.tur === 'sana' ? 'date' : 'text', placeholder: m.tur !== 'sana' && (HU.namuna(m, v) || m.misol) || null, autocomplete: m.avto || 'off', list: m.taklif ? id + '-r' : null, maxlength: 300 });
    o.value = m.hosila ? '' : x != null ? x : m.bugun ? HU.bugun() : m.boshlangich || '';
    if (m.son) o.setAttribute('inputmode', 'numeric');
    o.addEventListener('input', function () { qoy(m, o.value); });
    o.setAttribute('aria-describedby', id + '-y');
    quti = el('div', { 'class': 'hu-m' + (m.yarim ? ' yarim' : '') }, [
      el('label', { 'for': id }, [document.createTextNode(T(m.nom)), m.majburiy || m.hosila || /\(/.test(m.nom) ? null : el('i', { text: ' (' + T("ixtiyoriy") + ')' })]), o,
      m.taklif ? el('datalist', { id: id + '-r' }, m.taklif.map(function (t) { return el('option', { value: t }); })) : null,
      el('div', { id: id + '-y' }, [m.yordam ? el('p', { 'class': 'hu-y', text: T(m.yordam) }) : null, el('p', { 'class': 'hu-x', id: id + '-x', hidden: true })])]);
    if (m.ibora) quti.appendChild(CVU.iboraMatn(m, o));
    return quti;
  }
  /* 3x4 rasm: brauzerning o'zida kesiladi, hech qayerga yuborilmaydi. Surish: sichqon, barmoq yoki strelkalar */
  function rasmM(m, x) {
    var id = idsi(m), EN = 540, BO = 720, im = null, k = 1, dx = 0, dy = 0, bosh = null;
    var c = el('canvas', { width: EN, height: BO, tabindex: 0, role: 'img', 'aria-label': T("3x4 rasm. Surish uchun strelkalarni bosing") }), g = c.getContext('2d');
    var f = el('input', { id: id, type: 'file', accept: 'image/*', 'class': 'hu-fayl', tabindex: -1, 'aria-hidden': 'true' }), xe = el('p', { 'class': 'hu-x', id: id + '-x', hidden: true });
    var z = el('input', { type: 'range', id: id + '-z', min: 1, max: 4, step: 0.01, value: 1 });
    var tan = el('button', { type: 'button', 'class': 'hu-ikki', onclick: function () { f.click(); } }), och = el('button', { type: 'button', 'class': 'hu-ikki', text: T("Rasmni olib tashlash"), onclick: function () { im = null; xe.hidden = true; qoy(m, ''); holat(); tan.focus(); } });
    var soz = el('div', { 'class': 'hu-rs' }, [el('label', { 'for': id + '-z', text: T("Kattalashtirish") }), z, el('p', { 'class': 'hu-y', text: T("Yuzni o'rtaga keltirish uchun rasmni suring.") })]);
    function chiz() {
      var s = Math.max(EN / im.naturalWidth, BO / im.naturalHeight) * k, w = im.naturalWidth * s, h = im.naturalHeight * s;
      dx = Math.max(EN - w, Math.min(0, dx)); dy = Math.max(BO - h, Math.min(0, dy));
      g.fillStyle = '#fff'; g.fillRect(0, 0, EN, BO); g.drawImage(im, dx, dy, w, h);
    }
    function saqla() { qoy(m, c.toDataURL('image/jpeg', 0.88)); }
    function kat(y) { var e = y / k; dx = EN / 2 - (EN / 2 - dx) * e; dy = BO / 2 - (BO / 2 - dy) * e; k = y; chiz(); }
    function holat() { c.hidden = soz.hidden = och.hidden = !im; tan.textContent = T(im ? "Boshqa rasm tanlash" : "Rasm tanlash"); }
    function ol2(u, yangi) {
      var r = new Image();
      r.onload = function () { im = r; k = 1; z.value = 1; var s = Math.max(EN / r.naturalWidth, BO / r.naturalHeight); dx = (EN - r.naturalWidth * s) / 2; dy = (BO - r.naturalHeight * s) / 4; chiz(); holat(); xe.hidden = true; if (yangi) { URL.revokeObjectURL(u); saqla(); } };
      r.onerror = function () { if (yangi) { URL.revokeObjectURL(u); xe.textContent = T("Bu rasm ochilmadi. JPG yoki PNG rasm tanlang."); xe.hidden = false; } };
      r.src = u;
    }
    f.addEventListener('change', function () { if (f.files[0]) ol2(URL.createObjectURL(f.files[0]), true); f.value = ''; });
    z.addEventListener('input', function () { kat(+z.value); }); z.addEventListener('change', saqla);
    c.addEventListener('pointerdown', function (e) { bosh = [e.clientX - dx * c.clientWidth / EN, e.clientY - dy * c.clientWidth / EN]; c.setPointerCapture(e.pointerId); });
    c.addEventListener('pointermove', function (e) { if (!bosh) return; var n = EN / c.clientWidth; dx = (e.clientX - bosh[0]) * n; dy = (e.clientY - bosh[1]) * n; chiz(); });
    ['pointerup', 'pointercancel'].forEach(function (t) { c.addEventListener(t, function () { if (bosh) { bosh = null; saqla(); } }); });
    c.addEventListener('keydown', function (e) { var y = { ArrowLeft: [-12, 0], ArrowRight: [12, 0], ArrowUp: [0, -12], ArrowDown: [0, 12] }[e.key]; if (!y) return; e.preventDefault(); dx += y[0]; dy += y[1]; chiz(); saqla(); });
    holat(); if (x) ol2(x);
    return el('div', { 'class': 'hu-m hu-rasm' }, [el('span', { 'class': 'hu-lb' }, [document.createTextNode(T(m.nom)), el('i', { text: ' (' + T("ixtiyoriy") + ')' })]), el('div', { 'class': 'hu-rq2' }, [c, el('div', {}, [soz, el('div', { 'class': 'hu-rt' }, [tan, och]), f, xe, el('p', { 'class': 'hu-y', text: T(m.yordam) })])])]);
  }
  function takror(m, x) {
    var L = (x && x.length ? x : sh.galereya ? [''] : ['', '', '']).slice(), r = el('div', { 'class': 'hu-tk' }), id = idsi(m), qut;
    function chiz2(fokus) {
      r.textContent = '';
      L.forEach(function (s, i) {
        var inp = el('input', { type: 'text', id: i ? id + '-' + i : id, 'aria-label': T(m.birlik) + ' ' + (i + 1), placeholder: (m.namuna || [m.misol])[i] || T(m.birlik), maxlength: 300, oninput: function () { L[i] = inp.value; qoy(m, L.slice()); }, onkeydown: function (e) { if (e.key === 'Enter' && L.length < m.eng) { e.preventDefault(); qosh(i + 1); } } });
        inp.value = s;
        r.appendChild(el('div', {}, [el('span', { text: i + 1 + '.' }), inp, el('button', { type: 'button', 'class': 'ol', 'aria-label': T("O'chirish") + ': ' + (i + 1), text: '\u00d7', disabled: L.length < 2, onclick: function () { L.splice(i, 1); qoy(m, L.slice()); chiz2(Math.max(0, i - 1)); } })]));
      });
      yana.hidden = L.length >= m.eng;
      if (fokus != null) r.children[fokus].querySelector('input').focus();
    }
    function qosh(i) { L.splice(i, 0, ''); qoy(m, L.slice()); chiz2(i); }
    var yana = el('button', { type: 'button', 'class': 'hu-ikki', text: T(m.qosh), onclick: function () { qosh(L.length); } });
    chiz2();
    qut = el('div', { 'class': 'hu-m' }, [el('span', { 'class': 'hu-lb' }, [document.createTextNode(T(m.nom)), sh.galereya && !m.majburiy ? el('i', { text: ' (' + T("ixtiyoriy") + ')' }) : null]), r, yana, m.yordam ? el('p', { 'class': 'hu-y', text: T(m.yordam) }) : null, el('p', { 'class': 'hu-x', id: id + '-x', hidden: true })]);
    return qut;
  }
  function qismchiz(q) {
    var M = q.maydon.filter(function (m) { return !m.v || m.v.indexOf(v) >= 0; }), H = M.filter(function (m) { return m.hosila; });
    if (!M.length) return null;
    var sabab = el('div', { 'class': 'hu-sabab', id: 's-' + q.id, hidden: true }, [el('p', { text: T(q.nega) }), el('p', {}, [el('b', { text: T(MAQOM[q.asos[0]]) + '. ' }), document.createTextNode(T(q.asos[1]))])]);
    var b = el('button', { type: 'button', 'class': 'hu-nega', 'aria-expanded': 'false', 'aria-controls': 's-' + q.id, text: T("Nega shunday?"), onclick: function () { sabab.hidden = !sabab.hidden; b.setAttribute('aria-expanded', String(!sabab.hidden)); } });
    return el('section', { 'class': 'hu-q', 'data-q': q.id, 'aria-labelledby': 'h-' + q.id, onfocusin: function () { faol(q.id, true); } }, [
      el('div', { 'class': 'hu-qb' }, [el('h2', { id: 'h-' + q.id, text: T(q.nom) }), b]), sabab,
      q.yig ? yigma(M) : el('div', { 'class': 'hu-mt' }, M.filter(function (m) { return !m.hosila; }).map(maydon)),
      H.length ? el('details', { 'class': 'hu-qol' }, [el('summary', { text: T("Yozuvni qo'lda tuzatish") })].concat(H.map(maydon), [
        el('button', { type: 'button', 'class': 'hu-ikki', 'data-qayt': '', text: T("Avtomatik yozuvga qaytish"), onclick: function () { H.forEach(function (m) { delete qor.q[m.id]; }); yoz(KQ + sh.id, qor); yangila(true); } })])) : null
    ]);
  }
  function yigma(M) {   /* ixtiyoriy bo'limlar: to'ldirilgani ochiq, qolgani tugma bo'lib turadi */
    var J = el('div', { 'class': 'hu-mt' }), C = el('div', { 'class': 'hu-chip hu-yig' }), x = xom();
    M.forEach(function (m) {
      var j = el('div', { 'class': 'hu-m' }); J.appendChild(j);
      if (x[m.id] && String(x[m.id]).trim()) { j.appendChild(maydon(m)); return; }
      j.hidden = true; C.appendChild(el('button', { type: 'button', 'data-ochar': m.id, text: '+ ' + T(m.nom), onclick: function (e) { j.appendChild(maydon(m)); j.hidden = false; e.currentTarget.remove(); j.querySelector('input,textarea').focus(); } }));
    });
    J.insertBefore(C, J.firstChild); return J;
  }
  function forma() {
    var J = $('qismlar'); J.textContent = '';
    if (sh.ogoh) J.appendChild(el('div', { 'class': 'hu-ogoh' }, [belgi(), el('span', { text: T(sh.ogoh) })]));
    if (sh.galereya) CVU.tepa(J); else if (sh.variant.length > 1) turi(J);
    sh.qism.forEach(function (q) { var e = qismchiz(q); if (e) J.appendChild(e); });
    if (sh.galereya) { CVU.tartib(J); CVU.tayyorlik(J); }
  }
  function turi(J) {
    var chip = el('div', { 'class': 'hu-chip', role: 'group', 'aria-labelledby': 'h-nom' }, sh.variant.map(function (x) {
      return el('button', { type: 'button', 'aria-pressed': String(x.id === v), text: T(x.nom), onclick: function () { if (v === x.id) return; v = qor.v = x.id; yoz(KQ + sh.id, qor); urinish = false; history.replaceState(null, '', '#' + sh.id + '/' + v); boshi(); forma(); yangila(true); tartib(); J.querySelector('.hu-chip [aria-pressed=true]').focus({ preventScroll: true }); } });
    }));
    var s = el('div', { 'class': 'hu-sabab', id: 's-nom', hidden: true }, [el('p', { text: T(sh.nomNega) }), el('p', {}, [el('b', { text: T(MAQOM[sh.nomAsos[0]]) + '. ' }), document.createTextNode(T(sh.nomAsos[1]))])]);
    var b = el('button', { type: 'button', 'class': 'hu-nega', 'aria-expanded': 'false', 'aria-controls': 's-nom', text: T("Nega shunday?"), onclick: function () { s.hidden = !s.hidden; b.setAttribute('aria-expanded', String(!s.hidden)); } });
    J.appendChild(el('section', { 'class': 'hu-q', 'data-q': 'nom', 'aria-labelledby': 'h-nom', onfocusin: function () { faol('nom', true); } }, [el('div', { 'class': 'hu-qb' }, [el('h2', { id: 'h-nom', text: T("Turi") }), b]), s, chip]));
  }
  function belgi() { var g = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); g.setAttribute('viewBox', '0 0 24 24'); g.setAttribute('aria-hidden', 'true'); g.innerHTML = '<path d="M12 3 2.5 20h19zM12 10v4.5M12 17.3v.2" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>'; return g; }

  /* ---------- varaq: o'lchamlar USLUB dan, sahifalash CSS ustunlari bilan ---------- */
  var stil = el('style'), varaqlar = {}; document.head.appendChild(stil);
  var CSSF = { Calibri: 'Calibri,Carlito,"Segoe UI",Roboto,sans-serif', Cambria: 'Cambria,Caladea,Georgia,"Noto Serif",serif', Georgia: 'Georgia,Gelasio,"Noto Serif",serif', Arial: 'Arial,Arimo,"Liberation Sans",Roboto,sans-serif', 'Segoe UI': '"Segoe UI",Selawik,Roboto,"Noto Sans",sans-serif', Consolas: 'Consolas,Inconsolata,"Roboto Mono",monospace' };
  function uslubCss(o, s) {   /* har xil varaqli hujjatlar (yotiq, 12 pt...) bir sahifada yonma-yon turadi: har biriga o'z sinfi */
    var kalit = JSON.stringify(o), n = varaqlar[kalit];
    if (n) return n;
    n = varaqlar[kalit] = 's' + Object.keys(varaqlar).length;
    stil.textContent += (o.uslub ? Object.keys(o.uslub).concat('Oxiri', o.uslub.Footer ? [] : 'Footer') : Object.keys(HU.USLUB)).map(function (id) {
      var u = HU.hisob(id, o);   /* Word ikki tomonga tekislaganda probelni 75% gacha siqadi: satrlar bir xil bo'linsin */
      return '.' + n + ' .v-' + id + '{font-size:' + u.kegl + 'pt;line-height:' + (u.oraliq * (HU.LH[u.font] || 1.149)).toFixed(4) + (u.font && CSSF[u.font] ? ';font-family:' + CSSF[u.font] : '') + (u.rang ? ';color:#' + u.rang : '') + (u.chiziq ? ';border-bottom:.75pt solid #' + u.chiziq + ';padding-bottom:3pt' : '') + (u.quti ? ';border:.75pt solid #' + u.quti : '') + (u.oraq ? ';letter-spacing:' + u.oraq + 'pt' : '') + (u.katta ? ';text-transform:uppercase' : '') + (u.zamin ? ';background:#' + u.zamin : '') + (u.chiz ? ['top', 'left', 'bottom', 'right'].map(function (t) { var c = u.chiz[t]; return c ? ';border-' + t + ':' + c[1] * (c[3] ? 3 : 1) + 'pt ' + (c[3] || 'solid') + ' #' + c[0] + ';padding-' + t + ':' + (c[2] || 0) + 'pt' : ''; }).join('') : '') + (u.oraliq > 1 ? ';top:-' + ((u.oraliq - 1) * 0.5745).toFixed(3) + 'em' : '') + /* Word qo'shimcha oraliqni satr ostiga qo'yadi */
        ';text-align:' + (u.tekis === 'both' ? 'justify;word-spacing:-.06em' : u.tekis) + ';font-weight:' + (u.qalin ? 700 : 400) +
        ';margin:' + u.oldin + 'pt ' + u.ong + 'cm ' + u.keyin + 'pt ' + u.chap + 'cm!important;text-indent:' + u.birinchi + 'cm' + (u.bet ? ';break-before:column' : '') + (u.keyingi ? ';break-after:avoid' : '') + (u.keyingi ? ';break-inside:avoid' : '') + (u.kursiv ? ';font-style:italic' : '') + (u.chiz && u.chiz.left ? ';margin-left:' + (u.chap - (u.chiz.left[1] + (u.chiz.left[2] || 0)) / 28.35) + 'cm!important' : '') + '}' + (u.yorug ? '.' + n + ' .v-' + id + ' .joy{color:inherit!important;background:rgba(255,255,255,.14)}#hu-chop .' + n + ' .v-' + id + ' .joy{background:none}' : '');
    }).join('\n') + '\n';
    return n;
  }
  function parcha(ota, s) {   /* to'ldiriladigan joylar va uzilmas bo'laklar alohida bo'lakka ajraladi */
    s.split(/\ue000([^\ue001]*)\ue001/).forEach(function (y, j) {
      if (j % 2) { ota.appendChild(el('span', { 'class': 'joy', text: y.replace(/\u2011/g, '-') })); return; }
      y.split(/(\S*\d\u2011\S*)/).forEach(function (x, i) { if (x) ota.appendChild(i % 2 ? el('span', { 'class': 'nb', text: x.replace(/\u2011/g, '-') }) : document.createTextNode(x)); });
    });
  }
  function kuchli(p, b) { if (b.boshi) { var g = el('strong'); parcha(g, b.boshi + ' '); p.insertBefore(g, p.firstChild); } }
  function jadval(b, o) {
    var CV = !!o.uslub, t = el('table', { 'class': 'hu-jad' + (b.chegara ? ' chiziq' : ''), style: b.suz ? 'position:absolute;left:' + b.suz[0] + 'cm;top:' + b.suz[1] + 'cm;width:' + b.en + 'cm' : b.chap || b.ong ? 'margin-left:-' + (b.chap || 0) + 'cm;width:calc(100% + ' + ((b.chap || 0) + (b.ong || 0)) + 'cm)' : null }, [el('colgroup', {}, b.eni.map(function (e) { return el('col', { style: 'width:' + e * 100 + '%' }); }))]);
    b.qator.forEach(function (q, n) {
      var keng = q.length === 1 && b.eni.length > 1;
      t.appendChild(el('tr', { style: (b.boy ? 'height:' + b.boy + 'cm;' : '') + (b.oxiri ? 'break-after:avoid' : '') || null }, q.map(function (k) {
        return el('td', { colspan: keng ? b.eni.length : null, 'class': k.rasm ? 'rasm' : null, style: ((k.fon || b.fon && (!n || keng)) ? 'background:#' + (k.fon || b.fon) + ';' : '') + (k.chet ? 'padding:' + k.chet.join('cm ') + 'cm;' : '') + (k.tik ? 'vertical-align:' + (k.tik === 'center' ? 'middle' : k.tik) + ';' : '') + (k.chiz ? Object.keys(k.chiz).map(function (t) { return k.chiz[t] ? 'border-' + t + ':' + k.chiz[t][1] + 'pt solid #' + k.chiz[t][0] : ''; }).join(';') : '') || null }, HU.satrlar(k).map(function (m) { var p = el('p', { 'class': 'v-' + m.uslub + ((m.q || b.q) === faolQism ? ' faol' : ''), 'data-q': m.q || b.q }); if (m.surat) { p.appendChild(el('img', { 'class': 'hu-surat', src: m.surat, alt: T("3x4 rasm"), style: 'width:' + m.en + 'cm;height:' + m.bo + 'cm' + (m.shakl === 'doira' ? ';border-radius:50%;object-position:50% 16%' : '') })); return p; } parcha(p, m.matn || (m.boshi ? '' : '\u00a0')); kuchli(p, m); if (CV) raqamla(p, HU.hisob(m.uslub, o), o); return p; }));
      })));
    });
    return t;
  }
  function raqamla(p, u, o) { if (u.raqam > 1) p.insertBefore(el('span', { 'class': 'hu-rq r' + (u.raqam === 5 ? 4 : u.raqam), style: 'width:' + (u.birinchi < 0 ? -u.birinchi : Math.max(0.5, 2 - o.xatboshi)) + 'cm' }), p.firstChild); }   /* ro'yxat raqami: matn 2 sm dan boshlanadi */
  function blok(b, o) {
    if (b.tur === 'jadval') return jadval(b, o);
    var u = HU.hisob(b.uslub, o), p = el('p', { 'class': 'v-' + b.uslub + (b.q === faolQism && !b.bolak ? ' faol' : ''), 'data-q': b.bolak ? null : b.q });
    if (b.bolak) b.matn.split('\ue002').forEach(function (x, i) { var g = el('span', { 'class': 'bolak' + (b.bolak[i] === faolQism ? ' faol' : ''), 'data-q': b.bolak[i] }); parcha(g, x); p.appendChild(g); });   /* shapka: kimga va kimdan bitta abzasda, lekin alohida ishlaydi */
    else if (b.orin) p.appendChild(el('span', { 'class': 'orin', text: b.matn.replace(/\u2011/g, '-') }));
    else if (b.matn.indexOf('\t') >= 0) b.matn.split('\n').forEach(function (s) {
      var q = s.split('\t'), d = el('span', { 'class': 'hu-tb' });
      parcha(d, q[0]);
      for (var j = 1; j < q.length; j++) {
        var t = u.tab[j - 1]; if (!t) break;
        if (t[2]) { var u1 = el('u'), t0 = j > 1 ? u.tab[j - 2][0] : 0; u1.style.left = t0 - u.chap + 'cm'; u1.style.width = t[0] - t0 + 'cm'; d.appendChild(u1); }
        if (q[j]) { var e = el('b'); if (t[1] === 'right') e.style.right = o.eni - o.left - o.right - t[0] + 'cm'; else e.style.left = t[0] - u.chap + 'cm'; if (t[1] === 'center') e.style.transform = 'translateX(-50%)'; parcha(e, q[j]); d.appendChild(e); }
      }
      p.appendChild(d);
    });
    else parcha(p, b.matn);
    kuchli(p, b);
    raqamla(p, u, o);
    if (b.raqam) p.insertBefore(document.createTextNode(b.raqam + '. '), p.firstChild);
    return p;
  }
  function betlar(k, birBet, M) {
    M = M || korsat;
    var o = HU.olcham(profil.o, M.sahifa), w = o.eni - o.left - o.right, h = o.boyi - o.top - o.bottom - (M.zaxira || 0), G = M.cv ? o.eni : 2, sinf = uslubCss(o), oqim = el('div', { 'class': 'hu-oqim' });
    oqim.style.cssText = 'width:' + w + 'cm;column-width:' + w + 'cm;column-gap:' + G + 'cm';
    M.blok.forEach(function (b, i) {
      if (b.tur !== 'mundarija') { oqim.appendChild(blok(b, o, i)); return; }
      M.blok.filter(function (x) { return x.nishon; }).forEach(function (x, j) { var s = el('span'); parcha(s, (x.raqam ? x.raqam + '. ' : '') + x.matn); oqim.appendChild(el('p', { 'class': 'v-TOC1 hu-toc' + (faolQism === b.q ? ' faol' : ''), 'data-q': b.q }, [s, el('i'), el('span', { text: HU.betdan(M, o) + j })])); });
    });
    function ramka(i, ichi) {
      var oq = el('div', { 'class': 'hu-oq ochiq' }, [ichi]), bet = el('div', { 'class': 'hu-bet' }, [oq]), titul = M.joy && !i, r;
      oq.style.cssText = 'left:' + o.left + 'cm;top:' + o.top + 'cm;width:' + w + 'cm;height:' + h + 'cm';
      if (i) ichi.style.transform = 'translateX(-' + i * (w + G) + 'cm)';
      if (M.cv) {   /* rangli fon va yon ustun: Word'da kolontitul va suzuvchi jadval, bu yerda varaq ustida */
        oq.style.clipPath = 'inset(-' + o.top + 'cm -' + o.right + 'cm -' + (M.zaxira || 0) + 'cm -' + o.left + 'cm)';
        (M.fon || []).forEach(function (f) { if (i ? f.b1 : f.b2) return; bet.insertBefore(el('i', { 'class': 'hu-fon', style: 'left:' + f.x + 'cm;top:' + f.y + 'cm;width:' + f.en + 'cm;height:' + f.bo + 'cm;background:#' + f.rang }), oq); });
        if (!i) (M.suzuvchi || []).forEach(function (b) { bet.insertBefore(el('div', { 'class': 'hu-oqim hu-suz' }, [jadval(b, o)]), oq); });
      }
      if (titul || M.raqam && !(M.cv && !i)) {
        var f = el('div', { 'class': 'hu-oyoq v-' + (titul ? 'TitulJoy' : 'Footer'), text: titul ? null : i + 1, 'data-q': titul ? M.joyq : null });
        if (titul) parcha(f, M.joy);
        f.style.cssText = 'left:' + o.left + 'cm;width:' + w + 'cm;bottom:' + (titul ? o.bottom : 1.27) + 'cm'; bet.appendChild(f);
      }
      r = el('div', { 'class': 'hu-ramka ' + sinf, 'aria-hidden': i ? 'true' : null }, [bet]); r.style.setProperty('--e', o.eni + 'cm'); r.style.setProperty('--b', o.boyi + 'cm'); return r;
    }
    var birinchi = ramka(0, oqim), hammasi = [birinchi];
    k.textContent = ''; k.appendChild(birinchi);
    var sm = birinchi.querySelector('.hu-bet').offsetWidth / o.eni, n = birBet ? 1 : Math.max(1, Math.round((oqim.scrollWidth / sm + G) / (w + G)));
    for (var i = 1; i < n; i++) { var y = ramka(i, oqim.cloneNode(true)); k.appendChild(y); hammasi.push(y); }
    return n;
  }
  function masshtab() {
    var d = $('dasta'), tor = innerWidth < 900, en = d.clientWidth - (tor ? 20 : 40);
    if (en > 0) d.style.setProperty('--k', tor && katta ? 0.92 : Math.min(1, en / (HU.olcham(profil.o, korsat.sahifa).eni * 96 / 2.54)));
    d.classList.toggle('katta', tor && katta);
  }
  function varaq() {
    var d = $('dasta'), y = d.scrollTop, x = d.scrollLeft; masshtab();
    if (!d.clientWidth) return;   /* telefonda varaq yopiq */
    var n = betlar(d); d.scrollTop = y; d.scrollLeft = x;
    $('holat').textContent = T("{n} bet", { n: n }) + (d.querySelector('.joy') ? ' \u00b7 ' + T("kulrang joyni to'ldiring") : '');
  }
  function faol(q, aylan) {
    faolQism = q;
    var bir = null, d = $('dasta');
    d.querySelectorAll('.hu-oqim [data-q]').forEach(function (p) { var h = p.getAttribute('data-q') === q; p.classList.toggle('faol', h); });
    if (!aylan || d.scrollHeight <= d.clientHeight) return;
    var R = d.getBoundingClientRect();
    d.querySelectorAll('.hu-ramka').forEach(function (r) {
      if (bir) return; var F = r.querySelector('.hu-oq').getBoundingClientRect();
      r.querySelectorAll('.faol').forEach(function (p) { var b = p.getBoundingClientRect(); if (!bir && b.left >= F.left - 40 && b.left < F.right && b.top < F.bottom) bir = b; });
    });
    if (bir && (bir.top < R.top || bir.bottom > R.bottom)) d.scrollTo({ top: d.scrollTop + bir.top - R.top - 60, behavior: 'smooth' });
  }

  /* ---------- umumiy yangilash ---------- */
  /* CV modeli. Namuna bo'lsa to'liq, foydalanuvchiniki bo'lsa faqat to'ldirilmagan majburiy joylar qavsda chiqadi */
  function cvModel(vv, d, z, toliq) {
    var x = {}, k, q = {}, s = d._ || {}; for (k in d) x[k] = d[k]; for (k in s) q[k] = s[k]; if (z != null) q.z = z; x._ = q;
    q.qisqa = ['ozi', 'ishlagan', 'oqigan', 'konikma'].some(function (n) { return d[n] && String(d[n]).trim(); });
    return (q.namuna || toliq ? HU.tayyorla(RZ, vv, x) : HU.shablon(RZ, vv, x)).model;
  }
  function cvSig(vv, t) {
    var s = qor.d._ || {}, u = { rang: s.rang, shrift: s.shrift, sig: s.sig }, d = sh !== RZ ? {} : t === 'namuna' ? CVU.namuna(vv, u) || namunaD({ s: RZ, v: 'a' }) : t === 'bosh' ? { _: { rang: s.rang, shrift: s.shrift, til: s.til } } : xom();
    if (sh !== RZ && t === 'namuna') d = CVU.namuna(vv) || namunaD({ s: RZ, v: 'a' });
    return CVU.sigdir(vv, function (z) { return cvModel(vv, d, z, t === 'toliq' || t === 'namuna'); }, s.sig === 0);
  }
  function modeli(t) { return sh.galereya ? cvSig(v, t) : t === 'namuna' ? HU.tayyorla(sh, v, namunaD({ s: sh, v: v })).model : t === 'toliq' ? natija.model : HU.shablon(sh, v, xom(), false, qor.q).model; }
  function yangila(hammasi) {
    natija = HU.tayyorla(sh, v, xom(), qor.q); korsat = modeli(tur);
    var X = Object.keys(natija.xato), yoq = X.filter(function (k) { return natija.xato[k] === 1; }).length, q = $('qoldi');
    HU.maydonlar(sh, v).forEach(function (m) {
      var e = $(idsi(m)), xe = $(idsi(m) + '-x'), x = natija.xato[m.id], kor = x && (x !== 1 || urinish);
      if (!e) return;
      if (m.hosila) { if (hammasi || document.activeElement !== e) e.value = natija.d[m.id].replace(/\u00a0/g, ' '); return; }
      if (xe) { xe.hidden = !kor; if (kor) xe.textContent = T(x === 1 ? (m.tur === 'tanlov' || m.tur === 'sana' ? "Shu joyni tanlang." : "Shu maydonni to'ldiring.") : x); }
      if (kor) e.setAttribute('aria-invalid', 'true'); else e.removeAttribute('aria-invalid');
    });
    document.querySelectorAll('[data-qayt]').forEach(function (b) { var s = b.closest('.hu-q').getAttribute('data-q'); b.hidden = !sh.qism.some(function (z) { return z.id === s && z.maydon.some(function (m) { return m.hosila && qor.q[m.id]; }); }); });
    q.textContent = yoq ? T("{n} ta maydon qoldi", { n: yoq }) : X.length ? T("Belgilangan joyni tekshiring") : T("Hammasi to'ldirildi"); q.classList.toggle('bor', !X.length);
    varaq();
    if (sh.galereya) { CVU.baho(CVU.bet || 1); CVU.taklif(); }
  }
  function oyna(n) {
    ILOVA.setAttribute('data-oyna', n);
    document.querySelectorAll('.hu-seg button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-oyna') === n)); });
    if (n === 'varaq') varaq();
  }
  function tekshir() {
    urinish = true; yangila();
    var M = HU.maydonlar(sh, v).filter(function (m) { return natija.xato[m.id]; })[0];
    if (!M) return true;
    oyna('forma'); var e = $(idsi(M)); e.scrollIntoView({ block: 'center' }); e.focus({ preventScroll: true }); return false;
  }

  /* ---------- faylni olish: nima (to'ldirilgan, bo'sh shablon, namuna) va qaysi formatda ---------- */
  var oxirgi = null, olK = null, NIMA = [['toliq', "To'ldirilgan hujjat", "Siz yozgan ma'lumotlar bilan."], ['shablon', "Bo'sh shablon", "Har joyda nima yozilishi ko'rsatilgan, o'zingiz to'ldirasiz."], ['namuna', "Namuna", "O'ylab topilgan ma'lumot bilan to'ldirilgan tayyor hujjat."]];
  function yozilgan() { return HU.maydonlar(sh, v).some(function (m) { var x = xom()[m.id]; return !m.hosila && !m.profil && x != null && String(x).trim(); }); }
  function olish(k) {   /* k: katalogdagi yozuv; bo'lmasa ochiq turgan hujjat */
    olK = { k: k || null, t: k || !yozilgan() ? 'shablon' : 'toliq' };
    $('ohnom').textContent = T(k ? k.nom : yozuv().nom);
    var J = $('onima'); J.textContent = '';
    NIMA.forEach(function (n) { if (k && n[0] === 'toliq') return; J.appendChild(el('button', { type: 'button', 'data-t': n[0], text: T(n[1]), onclick: function () { olK.t = n[0]; nimaK(); } })); });
    nimaK(); $('olish').showModal();
  }
  function nimaK() { $('onima').querySelectorAll('button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-t') === olK.t)); }); $('oizoh').textContent = T(NIMA.filter(function (n) { return n[0] === olK.t; })[0][2]); }
  function olModel() {   /* { model, nom } yoki to'ldirilmagan bo'lsa null */
    var k = olK.k, S = k ? k.s : sh, V = k ? k.v : v, r;
    if (olK.t === 'toliq') { $('olish').close(); return tekshir() ? { model: sh.galereya ? cvSig(v, 'toliq') : natija.model, nom: HU.faylNomi(sh, natija.d), keyin: sh.keyin } : null; }
    r = S.galereya ? { model: cvSig(V, olK.t === 'namuna' ? 'namuna' : 'bosh') } : olK.t === 'namuna' ? HU.tayyorla(S, V, namunaD({ s: S, v: V })) : HU.shablon(S, V); $('olish').close();
    if (S.galereya && V !== 'a') return { model: r.model, nom: HU.nomdan('CV ' + (olK.t === 'namuna' ? 'namuna ' : 'shablon ') + S.variant.filter(function (z) { return z.id === V; })[0].nom), keyin: S.keyin };
    var y = k || HU.KATALOG.filter(function (z) { return z.s === S && z.v === V; })[0] || yozuv();
    return { model: r.model, nom: HU.nomdan((olK.t === 'namuna' ? 'Namuna ' : 'Shablon ') + y.nom), keyin: olK.t === 'namuna' ? ["Bu namuna: undagi ism va raqamlar o'ylab topilgan, o'zingiznikiga almashtiring."] : ["Faylni oching va qavs ichidagi yozuvni bir marta bosing: u belgilanadi.", "O'z ma'lumotingizni yozing, qavsli yozuv o'zi yo'qoladi."] };
  }
  function ol(format) {   /* Word, PDF va Google Docs: hamma yuklash faqat shu yerdan o'tadi. Shart qo'shilsa, shu yerga qo'yiladi */
    var r = olModel(); if (!r) return;
    if (format === 'pdf') { chop(r); return; }
    var nom = r.nom + '.docx', blob = new Blob([HU.docx(r.model, profil.o)], { type: HU.MIME }), L = $('keyin'), G = format === 'google';
    yukOl(blob, nom);
    try { oxirgi = new File([blob], nom, { type: HU.MIME }); } catch (e) { oxirgi = null; }
    var ulash = !!(oxirgi && navigator.canShare && matchMedia('(pointer:coarse)').matches && navigator.canShare({ files: [oxirgi] }));
    $('fayl').textContent = nom; L.textContent = '';
    (G ? [ulash ? "Yuborish tugmasini bosib, Google Drive'ni tanlang." : "Google Drive'ni oching va yuklangan faylni shu oynaga tashlang.", "Drive'da faylni ikki marta bosing: u Google Docs'da ochiladi."] : r.keyin).forEach(function (s) { L.appendChild(el('li', { text: T(s) })); });
    $('ulash').hidden = !ulash; $('drive').hidden = !G;
    $('tayyor').showModal();
  }
  function chop(r) {   /* chop oynasida "PDF sifatida saqlash" bor; fayl nomi sahifa sarlavhasidan olinadi */
    var c = $('hu-chop') || document.body.appendChild(el('div', { id: 'hu-chop' })), y = r.model.sahifa && r.model.sahifa.yotiq, q = $('hu-qogoz') || document.head.appendChild(el('style', { id: 'hu-qogoz' })), t = document.title, f = faolQism;
    q.textContent = '@media print{@page{size:A4' + (y ? ' landscape' : '') + ';margin:0}}';
    c.style.cssText = 'display:block;position:absolute;left:-9999px;top:0;--k:1'; faolQism = ''; betlar(c, false, r.model); faolQism = f; c.style.cssText = '';
    document.title = r.nom;
    addEventListener('afterprint', function qayt() { document.title = t; removeEventListener('afterprint', qayt); });
    var R = [].slice.call(c.querySelectorAll('img'));   /* rasm chizilishga tayyor bo'lgach chop etiladi */
    if (!R.length) window.print(); else Promise.all(R.map(function (i) { return i.decode().catch(function () { /* baribir chop etiladi */ }); })).then(function () { window.print(); });
  }

  /* ---------- yozilish tartibi: ro'yxat hujjatning o'zidan, o'lchamlar USLUB dan ---------- */
  var QOIDA = ["Yangi abzasga Enter bilan, shu abzas ichida yangi satrga Shift+Enter bilan o'ting.", "Oraliq uchun bo'sh Enter bosilmaydi: u abzas sozlamasidan beriladi.", "Vergul, nuqta va ikki nuqtadan oldin probel qo'yilmaydi, keyin bitta qo'yiladi.", "Sarlavha oxiriga nuqta qo'yilmaydi. Ro'yxat bandi nuqtali vergul bilan, oxirgisi nuqta bilan tugaydi.", "Ism A.B.Karimov kabi probelsiz, nom \u201cshunday\u201d qo'shtirnoqda yoziladi.", "Imzo satrida ism o'ngga probel bilan emas, bitta Tab bilan suriladi."];
  function tartib() {
    $('tartib').hidden = !!sh.galereya && v !== 'a'; if ($('tartib').hidden) return;
    var M = natija.model, o = HU.olcham(profil.o, M.sahifa), J = $('tartibt'), oldin = '', L = $('qoida');
    J.textContent = ''; L.textContent = '';
    var B = []; M.blok.forEach(function (b) { if (b.royxat) b.qator.forEach(function (q) { q.forEach(function (k) { B = B.concat(k.satr); }); }); else B.push(b); });
    B.forEach(function (b) {
      var nom = b.tur === 'jadval' ? (b.chegara ? "Jadval" : "Ustunli qism") : b.tur === 'mundarija' ? "Mundarija" : b.nishon ? "Bo'lim sarlavhasi" : HU.USLUB[b.uslub].nom, u, x = [];
      if (nom === oldin) return; oldin = nom;
      if (b.tur === 'jadval') { x.push(T("{n} ustun", { n: b.eni.length })); if (b.chegara) x.push(T("chizig'i 0,5 pt")); }
      else if (!b.tur || b.tur === 'abzas') {
        u = HU.hisob(b.uslub, o); x.push(u.kegl + ' pt'); if (u.qalin) x.push(T("qalin")); if (u.kursiv) x.push(T("kursiv"));
        if (!u.chap) x.push(T({ center: "o'rtada", right: "o'ngda", both: "ikki cheti tekis", left: "chapga tekis" }[u.tekis]));
        if (u.birinchi) x.push(T("xatboshi {n} sm", { n: String(u.birinchi).replace('.', ',') })); if (u.chap) x.push(T("chapdan {n} sm ichkarida", { n: String(+u.chap.toFixed(2)).replace('.', ',') }));
        if (u.oldin || u.keyin) x.push(T("oldin {a}, keyin {b} pt", { a: u.oldin, b: u.keyin }));
      }
      J.appendChild(el('li', {}, [el('b', { text: T(nom) }), x.length ? el('span', { text: x.join(', ') }) : null]));
    });
    QOIDA.forEach(function (q) { L.appendChild(el('li', { text: T(q) })); });
  }

  /* ---------- kafedra o'lchamlari ---------- */
  var SOZ = [['top', "Yuqori hoshiya, sm", 0.1], ['bottom', "Pastki hoshiya, sm", 0.1], ['left', "Chap hoshiya, sm", 0.1], ['right', "O'ng hoshiya, sm", 0.1], ['kegl', "Shrift o'lchami", 1], ['oraliq', "Satr oralig'i", 0.05], ['xatboshi', "Xatboshi, sm", 0.01]];
  function sozlar() {
    var J = $('sozt'); J.textContent = ''; $('soz').style.display = (natija.model.sahifa || {}).qatiq ? 'none' : '';
    SOZ.forEach(function (s) {
      var i = el('input', { id: 'o-' + s[0], type: 'number', step: s[2], inputmode: 'decimal', oninput: function () { profil.o[s[0]] = i.value; yoz(KP, profil); varaq(); }, onchange: function () { i.value = HU.olcham(profil.o, natija.model.sahifa)[s[0]]; } });
      i.value = HU.olcham(profil.o, natija.model.sahifa)[s[0]];
      J.appendChild(el('div', {}, [el('label', { 'for': 'o-' + s[0], text: T(s[1]) }), i]));
    });
    if (!natija.model.raqam) return;   /* faqat sahifa raqami bor hujjatda */
    var t = el('select', { id: 'o-raqam', onchange: function () { profil.o.raqam = t.value; yoz(KP, profil); varaq(); } }, [el('option', { value: 'center', text: T("Pastda o'rtada") }), el('option', { value: 'right', text: T("Pastda o'ngda") })]);
    t.value = HU.olcham(profil.o).raqam;
    J.appendChild(el('div', {}, [el('label', { 'for': 'o-raqam', text: T("Sahifa raqami") }), t]));
  }

  /* ---------- hujjat boshi va manbalari ---------- */
  function yozuv() { return HU.KATALOG.filter(function (k) { return k.s === sh && k.v === v; })[0] || HU.KATALOG.filter(function (k) { return k.s === sh; })[0]; }
  function kunS(s) { return s.split('-').reverse().join('.'); }
  function boshi() {
    var k = yozuv(), J = $('manba'), L = HU.manbalar(sh.id, v), aniq = k.v === v;
    $('hnom').textContent = T(aniq ? k.nom : sh.nom); $('hqachon').textContent = T(aniq ? k.q : sh.nomNega);
    $('bolim').textContent = T(HU.BOLIM.filter(function (b) { return b[0] === k.b; })[0][1]);
    J.textContent = '';
    L.forEach(function (m) {
      J.appendChild(el('li', { 'class': m.maqom }, [
        el('div', { 'class': 'hu-mb' }, [el('span', { 'class': 'hu-mq', text: T(MAQOM[m.maqom]) }), el('b', { text: T(m.nom) }), m.rek ? el('small', { text: m.rek }) : null, m.tahrir ? el('small', { text: T("Amaldagi tahrir: {k}", { k: kunS(m.tahrir) }) }) : null]),
        el('div', { 'class': 'hu-mj' }, m.joy.map(function (x) {
          var nom = x[1] ? (x[0] ? T(x[1] === 'modda' ? "{n}-modda" : "{n}-band", { n: x[0] }) : T("Nizomni ochish")) : T("\u00ab{n}\u00bb bo'limi", { n: x[0] });
          return el('p', {}, [x[2] ? el('a', { href: x[2], target: '_blank', rel: 'noopener', text: nom }) : el('b', { text: nom }), x[3] ? document.createTextNode(' ' + T(x[3])) : null]);
        }).concat(m.izoh ? el('p', { text: T(m.izoh) }) : null))]));
    });
    $('mkun').textContent = L.some(function (m) { return m.url; }) ? T("lex.uz bilan solishtirilgan: {k}", { k: kunS(HU.MANBA_KUN) }) : '';
  }

  /* ---------- katalog: har kartochkada hujjatning o'zi, kichraytirilgan haqiqiy varaq ---------- */
  function namunaD(k) { var r = {}; HU.maydonlar(k.s, k.v).forEach(function (m) { if (!m.hosila) { var n = HU.namuna(m, k.v); if (n != null && n !== '') r[m.id] = n; } }); return r; }
  var NV = [], nvIsh = 0;   /* kichik varaqlar bittadan chiziladi: sekin telefonda sahifa qotib qolmaydi */
  function navbat(f) { NV.push(f); if (!nvIsh) { nvIsh = 1; setTimeout(function yur() { var g = NV.shift(); if (g) g(); if (NV.length) setTimeout(yur, 12); else nvIsh = 0; }, 0); } }
  function kichik(k, j) {   /* kartochkadagi varaq: o'zgaradigan joylar to'qima va xira, qolgani hujjatning o'zi */
    var M = HU.shablon(k.s, k.v, null, true).model, f = faolQism; faolQism = '';
    j.classList.toggle('yotiq', !!(M.sahifa && M.sahifa.yotiq)); betlar(j, true, M); faolQism = f;
  }
  function yukOl(blob, nom) { var a = el('a', { href: URL.createObjectURL(blob), download: nom }); document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 60000); }
  /* oxirgi ochilganlar: faqat hujjat nomi, shu qurilmada */
  var KO = '__hu-oxirgi';
  function eslab(h) { if (!topil(h)) return; var n = h.split('/')[0] === 'rezyume' ? 'rezyume' : h.split('/')[0] + (sh.variant.length > 1 ? '/' + v : ''), L = [].concat(oqi(KO).L || []).filter(function (x) { return x !== n; }); L.unshift(n); yoz(KO, { L: L.slice(0, 4) }); }
  function hashi(k) { return k.s.id + (k.s.variant.length > 1 && !k.s.galereya ? '/' + k.v : ''); }
  function topY(h) { return HU.KATALOG.filter(function (k) { return hashi(k) === h || k.s.id + '/' + k.v === h; })[0]; }

  /* ---------- ajratish: bo'lim, tur, kim uchun. Tanlov manzilda turadi: ?b=ish&t=ariza&k=xodim&s=... ---------- */
  var FQ = { b: ["Bo'lim", HU.BOLIM], t: ["Hujjat turi", HU.TUR, "Turi"], k: ["Kim uchun", HU.KIM, "Kimga"] }, F = { b: '', t: '', k: '', s: '' }, ochiq = {}, KAM = innerWidth < 641 ? 2 : 4, kuzat = null, joyY = 0, kartalar = [], panel = null;
  function manzildan() { var p = new URLSearchParams(location.search); Object.keys(FQ).forEach(function (f) { var x = p.get(f) || ''; F[f] = FQ[f][1].some(function (z) { return z[0] === x; }) ? x : ''; }); F.s = (p.get('s') || '').slice(0, 60); $('kizla').value = F.s; }
  function manzilga() { var p = new URLSearchParams(location.search); ['b', 't', 'k', 's'].forEach(function (f) { if (F[f]) p.set(f, F[f]); else p.delete(f); }); var s = p.toString(); history.replaceState(null, '', location.pathname + (s ? '?' + s : '') + location.hash); }
  function togri(c, f, x) { return !x || (f === 'k' ? c.g.kim.indexOf(x) >= 0 : (f === 't' ? c.g.tur : c.b) === x); }
  function tanla(f, x) { F[f] = F[f] === x ? '' : x; ochiq = {}; suz(true); }
  function filtrlar() {
    var J = $('filtr'), B = $('kbol'); J.textContent = B.textContent = '';
    function chip(f, x) { return el('button', { type: 'button', 'data-f': f, 'data-x': x[0], onclick: function () { if (x[0]) tanla(f, x[0]); else { F[f] = ''; ochiq = {}; suz(true); } if (panel) yopP(true); } }, [document.createTextNode(T(x[1]) + ' '), el('i')]); }
    [['', "Hammasi"]].concat(HU.BOLIM).forEach(function (x) { B.appendChild(chip('b', x)); });
    Object.keys(FQ).forEach(function (f) {
      var b = el('button', { type: 'button', 'class': 'hu-fb', 'aria-expanded': 'false', 'aria-controls': 'fp-' + f, onclick: function () { if (panel === f) yopP(); else ochP(f); } }, [el('span'), belgi2()]);
      J.appendChild(el('div', { 'class': 'hu-fq', 'data-fq': f }, [b, el('div', { 'class': 'hu-fp', id: 'fp-' + f, role: 'group', 'aria-label': T(FQ[f][0]), hidden: true }, [el('div', { 'class': 'hu-fpb' }, [el('b', { text: T(FQ[f][0]) }), el('button', { type: 'button', 'class': 'hu-ikki', text: T("Yopish"), onclick: function () { yopP(true); } })]), el('div', { 'class': 'hu-chip' }, [['', "Hammasi"]].concat(FQ[f][1]).map(function (x) { return chip(f, x); }))])]));
    });
    J.appendChild(el('button', { type: 'button', 'class': 'hu-ftoza', id: 'ftoza', text: T("Tozalash"), onclick: function () { F = { b: '', t: '', k: '', s: '' }; $('kizla').value = ''; ochiq = {}; suz(true); $('kizla').focus({ preventScroll: true }); } }));
  }
  function belgi2() { var g = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); g.setAttribute('viewBox', '0 0 24 24'); g.setAttribute('aria-hidden', 'true'); g.innerHTML = '<path d="m6 9 6 6 6-6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>'; return g; }
  function qutiP(f) { return document.querySelector('[data-fq="' + f + '"]'); }
  function ochP(f) { if (panel) yopP(); panel = f; var q = qutiP(f); q.classList.add('ochiq'); q.querySelector('.hu-fp').hidden = false; q.querySelector('.hu-fb').setAttribute('aria-expanded', 'true'); $('parda').hidden = false; document.documentElement.classList.add('hu-panel'); (q.querySelector('.hu-chip [aria-pressed=true]') || q.querySelector('.hu-chip button')).focus({ preventScroll: true }); }
  function yopP(fokus) { if (!panel) return; var q = qutiP(panel); q.classList.remove('ochiq'); q.querySelector('.hu-fp').hidden = true; q.querySelector('.hu-fb').setAttribute('aria-expanded', 'false'); $('parda').hidden = true; document.documentElement.classList.remove('hu-panel'); if (fokus) q.querySelector('.hu-fb').focus({ preventScroll: true }); panel = null; }

  function katalog() {
    var J = $('kroy'), uz = !window.I18N || window.I18N.lang() === 'uz';   /* hujjat haqidagi alohida sahifalar faqat o'zbekcha */
    J.textContent = ''; kartalar = []; panel = null; $('parda').hidden = true; document.documentElement.classList.remove('hu-panel'); filtrlar();
    if (kuzat) kuzat.disconnect();
    kuzat = new IntersectionObserver(function (E) { E.forEach(function (x) { if (x.isIntersecting) { kuzat.unobserve(x.target); navbat(function () { kichik(x.target.k, x.target); }); } }); }, { rootMargin: '500px' });
    HU.BOLIM.forEach(function (b) {
      var g = el('div', { 'class': 'hu-kt' }), s = el('section', { 'aria-labelledby': 'b-' + b[0], 'data-b': b[0] }, [el('h2', { id: 'b-' + b[0], text: T(b[1]) }), g]);
      HU.KATALOG.filter(function (k) { return k.b === b[0]; }).forEach(function (k) {
        var h = '#' + hashi(k), M = HU.manbalar(k.s.id, k.v), m = M[0], v1 = el('div', { 'class': 'hu-kv', 'aria-hidden': 'true' });
        v1.k = k; kuzat.observe(v1);
        var asos = m.joy.length && m.joy[0][1] && m.joy[0][0] ? T(m.nom) + ', ' + T(m.tur || m.joy[0][1] === 'modda' ? "{n}-modda" : "{n}-band", { n: m.joy[0][0] }) : m.joy.length && !m.joy[0][1] ? T(MAQOM[m.maqom]) + ': ' + T("\u00ab{n}\u00bb bo'limi", { n: m.joy[0][0] }) : T(m.nom);
        var c = el('article', { 'class': 'hu-ka' }, [v1, el('div', { 'class': 'hu-ki' }, [
          el('h3', {}, [el('a', { href: uz && HU.MANZIL[h.slice(1)] ? HU.MANZIL[h.slice(1)] + '/' : h, 'data-h': h, text: T(k.nom) })]), el('p', { text: T(k.q) }), el('p', { 'class': 'hu-ks', text: k.s.galereya ? T("{n} ta dizayn", { n: HU.CV.DIZAYN.length }) : asos }),
          el('button', { type: 'button', 'class': 'hu-ikki', 'aria-label': T("Shablonni olish") + ': ' + T(k.nom), text: T("Shablonni olish"), onclick: function () { olish(k); } })])]);
        c.g = HU.belgi(k); c.b = k.b; c.nomi = HU.norm(k.nom + ' ' + T(k.nom));
        c.soz = HU.norm([k.nom, T(k.nom), k.q, T(k.q), k.soz, b[1], T(b[1])].concat(HU.TUR.filter(function (t) { return t[0] === c.g.tur; }).map(function (t) { return t[1] + ' ' + T(t[1]); }), M.map(function (x) { return x.nom; })).join(' '));
        kartalar.push(c); g.appendChild(c);
      });
      s.appendChild(el('button', { type: 'button', 'class': 'hu-ikki hu-yana', onclick: function () { ochiq[b[0]] = !ochiq[b[0]]; suz(); if (!ochiq[b[0]]) s.scrollIntoView({ block: 'nearest' }); } }));
      J.appendChild(s);
    });
    tez(); cvTasma();
    var P = $('kport'); P.textContent = '';
    HU.PORTAL.forEach(function (p) { P.appendChild(el('li', {}, [document.createTextNode(T(p[0]) + ': '), p[2] ? el('a', { href: p[2], target: '_blank', rel: 'noopener', text: p[1] }) : el('b', { text: T(p[1]) })])); });
    suz();
  }
  function tez() {   /* oxirgi ochilganlar va ko'p kerak bo'ladiganlar */
    var L = [].concat(oqi(KO).L || []), uz = !window.I18N || window.I18N.lang() === 'uz';
    [['toxir', L], ['tkop', HU.KOP]].forEach(function (z) {
      var J = $(z[0]), q = z[1].map(topY).filter(Boolean); J.hidden = !q.length; var u = J.querySelector('ul'); u.textContent = '';
      q.forEach(function (k) { var h = hashi(k); u.appendChild(el('li', {}, [el('a', { 'class': 'hu-tl', href: uz && HU.MANZIL[h] ? HU.MANZIL[h] + '/' : '#' + h, 'data-h': '#' + h, text: T(k.nom) })])); });
    });
  }
  function cvTasma() {   /* CV galereyasiga yo'l: uchta haqiqiy varaq */
    var J = $('cvtr'); J.textContent = ''; $('cvtn').textContent = T("CV uchun {n} ta tayyor dizayn", { n: HU.CV.DIZAYN.length });
    ['rahbar', 'ijodiy', 'yon'].forEach(function (x) { var q = el('div', { 'class': 'hu-kv' }); q.cv = x; J.appendChild(q); });
    new IntersectionObserver(function (E, o) { if (!E[0].isIntersecting) return; o.disconnect(); [].forEach.call(J.children, function (q) { navbat(function () { var n = CVU.namuna(q.cv); betlar(q, true, cvModel(q.cv, n, 0, true)); }); }); }, { rootMargin: '300px' }).observe(J);
  }
  function suz(yozilsin) {
    F.s = $('kizla').value.trim(); var R = HU.izla(F.s, kartalar.map(function (c) { return c.soz; })), S = HU.norm(F.s).split(' ').filter(Boolean), n = 0, faolmi = !!(F.b || F.t || F.k || F.s);
    kartalar.forEach(function (c, i) { c.mos = R.mos[i]; c.kor = c.mos && togri(c, 'b', F.b) && togri(c, 't', F.t) && togri(c, 'k', F.k); if (c.kor) n++; c.bosh = S.length && c.kor && S.every(function (w) { return c.nomi.indexOf(w) >= 0; }); c.style.order = c.bosh ? -1 : ''; });
    $('kroy').querySelectorAll('section').forEach(function (s) {
      var b = s.getAttribute('data-b'), K = kartalar.filter(function (c) { return c.b === b && c.kor; }).sort(function (x, y) { return (y.bosh ? 1 : 0) - (x.bosh ? 1 : 0); }), yig = !F.b && !F.s && K.length > KAM + 1, y = s.querySelector('.hu-yana');
      kartalar.forEach(function (c) { if (c.b === b) c.hidden = true; }); K.forEach(function (c, i) { c.hidden = yig && !ochiq[b] && i >= KAM; });
      s.hidden = !K.length; s.style.order = K.some(function (c) { return c.bosh; }) ? -1 : ''; y.hidden = !yig; y.textContent = ochiq[b] ? T("Yig'ish") : T("Hammasini ko'rish ({n})", { n: K.length }); y.setAttribute('aria-expanded', String(!!ochiq[b]));
    });
    document.querySelectorAll('#kbol button,#filtr [data-x]').forEach(function (b) {   /* son: shu tugma bosilsa nechta qoladi */
      var f = b.getAttribute('data-f'), x = b.getAttribute('data-x'), j = kartalar.filter(function (c) { return c.mos && Object.keys(FQ).every(function (g) { return togri(c, g, g === f ? x : F[g]); }); }).length, bosildi = F[f] === x;
      b.querySelector('i').textContent = j; b.setAttribute('aria-pressed', String(bosildi)); b.disabled = !j && !bosildi;
    });
    Object.keys(FQ).forEach(function (f) { var q = qutiP(f).querySelector('.hu-fb'), x = FQ[f][1].filter(function (z) { return z[0] === F[f]; })[0]; q.querySelector('span').textContent = T(x ? x[1] : innerWidth < 900 && FQ[f][2] || FQ[f][0]); q.classList.toggle('bor', !!x); q.setAttribute('aria-label', T(FQ[f][0]) + ': ' + T(x ? x[1] : "Hammasi")); });
    $('ftoza').hidden = !faolmi; $('tez').hidden = $('cvt').hidden = faolmi;
    $('kyoq').hidden = n > 0; $('kson').textContent = R.yaqin && n ? T("Aynan shunday so'z topilmadi, yaqinlari: {n} ta", { n: n }) : faolmi ? T("{n} ta hujjat topildi", { n: n }) : T("{n} ta hujjat", { n: n });
    if (yozilsin) manzilga();
  }
  function korinish(qaytish) {   /* katalog yoki bitta hujjat */
    var h = location.hash.slice(1), hujjat = !!topil(h), oldin = ILOVA.getAttribute('data-kor'), cv = h === 'cv';
    yopP(); ILOVA.setAttribute('data-kor', hujjat ? 'hujjat' : cv ? 'cv' : 'katalog');
    if (cv) { CVU.galereya(); $('cvdavom').hidden = !oqi(KQ + 'rezyume').v; if (oldin !== 'cv') scrollTo({ top: 0, behavior: 'instant' }); if (qaytish) $('cvh').focus({ preventScroll: true }); return; }
    if (hujjat) { yukla(h); hammasi(); oyna('forma'); $('dasta').scrollTop = 0; if (oldin !== 'hujjat' || qaytish) scrollTo({ top: 0, behavior: 'instant' }); if (qaytish) $('hnom').focus({ preventScroll: true }); }
    else if (oldin !== 'katalog') { tez(); scrollTo({ top: joyY, behavior: 'instant' }); }
  }
  function hammasi() { boshi(); forma(); yangila(true); sozlar(); tartib(); }
  function til() {   /* tarjima fayli faqat kerak bo'lganda yuklanadi */
    if (!window.I18N || window.I18N.lang() === 'uz' || til.yuk) return;
    til.yuk = 1; document.head.appendChild(el('script', { src: '../i18n/hujjat-ustasi.js?v=10', onload: function () { katalog(); if (location.hash === '#cv') CVU.galereya(); if (topil(location.hash.slice(1))) hammasi(); } }));
  }

  yukla(location.hash.slice(1)); manzildan(); katalog(); korinish(); til();
  if (/[?&]ol=1/.test(location.search) && topil(location.hash.slice(1))) olish(yozuv());   /* hujjat sahifasidagi "Bo'sh shablonni olish" */
  if (window.I18N) window.I18N.on(function () { til(); katalog(); if (location.hash === '#cv') CVU.galereya(); if (ILOVA.getAttribute('data-kor') === 'hujjat') hammasi(); });
  addEventListener('hashchange', function () { korinish(true); });
  addEventListener('click', function (e) {   /* havola alohida sahifaga olib boradi, oddiy bosishda esa hujjat shu yerning o'zida ochiladi */
    var a = e.target.closest('.hu-ka a,.hu-tl'); if (!a) return; joyY = scrollY;
    if (e.button || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    e.preventDefault(); var h = a.getAttribute('data-h'); location.hash = h === '#rezyume' ? '#cv' : h;   /* CV: avval dizayn tanlanadi */
  }, true);
  $('kizla').addEventListener('input', function () { clearTimeout(kutish); kutish = setTimeout(function () { suz(true); }, 90); });
  $('parda').addEventListener('click', function () { yopP(); });
  addEventListener('keydown', function (e) { if (e.key === 'Escape' && panel) yopP(true); });
  var eni = 0; new ResizeObserver(function () { var w = $('dasta').clientWidth; if (w !== eni) { eni = w; varaq(); } }).observe($('dasta'));
  $('dasta').addEventListener('click', function (e) {
    var p = e.target.closest('[data-q]'), s = p && document.querySelector('.hu-q[data-q="' + p.getAttribute('data-q') + '"]'); if (!s) return;
    oyna('forma'); var f = s.querySelector('input,select,textarea,.hu-chip button');
    s.scrollIntoView({ block: 'center', behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' }); if (f) f.focus({ preventScroll: true });
  });
  document.querySelectorAll('.hu-seg button').forEach(function (b) { b.addEventListener('click', function () { oyna(b.getAttribute('data-oyna')); scrollTo(0, $('forma').parentNode.offsetTop - 70); }); });
  $('forma').addEventListener('submit', function (e) { e.preventDefault(); });
  $('ol').addEventListener('click', function () { olish(); });
  document.querySelectorAll('[data-format]').forEach(function (b) { b.addEventListener('click', function () { ol(b.getAttribute('data-format')); }); });
  document.querySelectorAll('[data-tur]').forEach(function (b) { b.addEventListener('click', function () { tur = b.getAttribute('data-tur'); document.querySelectorAll('[data-tur]').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); }); korsat = modeli(tur); varaq(); }); });
  $('oyop').addEventListener('click', function () { $('olish').close(); });
  $('yop').addEventListener('click', function () { $('tayyor').close(); });
  $('ulash').addEventListener('click', function () { navigator.share({ files: [oxirgi] }).catch(function () { /* foydalanuvchi bekor qildi */ }); });
  $('zoom').addEventListener('click', function () { katta = !katta; this.setAttribute('aria-pressed', String(katta)); varaq(); });
  $('sozq').addEventListener('click', function () { profil.o = {}; yoz(KP, profil); sozlar(); varaq(); });
  $('ochir').addEventListener('click', function () {
    if (!confirm(T("Ism, guruh va hamma qoralamalar shu qurilmadan o'chiriladi. Davom etilsinmi?"))) return;
    try { localStorage.removeItem(KP); localStorage.removeItem(KO); HU.SHABLON.forEach(function (s) { localStorage.removeItem(KQ + s.id); }); } catch (e) { /* saqlanmagan */ }
    yukla(sh.id + '/' + v); hammasi();
  });
})();
