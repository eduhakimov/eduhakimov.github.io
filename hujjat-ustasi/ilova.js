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
  var profil, qor, sh, v, natija, urinish = false, faolQism = '', katta = false;
  function yukla(h) {
    var id = h.split('/'); sh = topil(h) || HU.SHABLON[0];
    profil = oqi(KP); profil.d = profil.d || {}; profil.o = profil.o || {};
    qor = oqi(KQ + sh.id); qor.d = qor.d || {}; qor.q = qor.q || {};
    v = sh.variant.some(function (x) { return x.id === qor.v; }) ? qor.v : sh.variant[0].id;
    if (sh.variant.some(function (x) { return x.id === id[1]; })) v = id[1];
    urinish = false; faolQism = '';
  }
  function xom() { var r = {}, k; for (k in qor.d) r[k] = qor.d[k]; HU.maydonlar(sh, v).forEach(function (m) { if (m.profil && profil.d[m.id] != null) r[m.id] = profil.d[m.id]; }); return r; }
  function qoy(m, x) {
    if (m.hosila) qor.q[m.id] = x; else if (m.profil) profil.d[m.id] = x; else qor.d[m.id] = x;
    qor.v = v; yoz(KQ + sh.id, qor); if (m.profil) yoz(KP, profil);
    yangila();
  }

  /* ---------- forma ---------- */
  var MAQOM = { rasmiy: "Rasmiy talab", qollanma: "Qo'llanma", amaliyot: "Amaliyot", kafedra: "Kafedradan aniqlang" };
  function idsi(m) { return 'm-' + m.id; }
  function maydon(m, q) {
    var x = xom()[m.id], id = idsi(m), o, quti;
    if (m.tur === 'takror') return takror(m, x);
    if (m.tur === 'tanlov') {
      o = el('select', { id: id }, [el('option', { value: '', text: T('Tanlang') })].concat(m.tanlov.map(function (t) { return el('option', { value: t[0], text: T(t[1]) }); })));
    } else if (m.tur === 'uzun') o = el('textarea', { id: id, rows: 3, placeholder: HU.namuna(m, v) || null });
    else o = el('input', { id: id, type: m.tur === 'sana' ? 'date' : 'text', placeholder: m.tur !== 'sana' && HU.namuna(m, v) || null, autocomplete: m.avto || 'off', list: m.taklif ? id + '-r' : null, maxlength: 300 });
    o.value = m.hosila ? '' : x != null ? x : m.bugun ? HU.bugun() : m.boshlangich || '';
    if (m.son) o.setAttribute('inputmode', 'numeric');
    o.addEventListener('input', function () { qoy(m, o.value); });
    o.setAttribute('aria-describedby', id + '-y');
    quti = el('div', { 'class': 'hu-m' + (m.yarim ? ' yarim' : '') }, [
      el('label', { 'for': id }, [document.createTextNode(T(m.nom)), m.majburiy || m.hosila || /\(/.test(m.nom) ? null : el('i', { text: ' (' + T("ixtiyoriy") + ')' })]), o,
      m.taklif ? el('datalist', { id: id + '-r' }, m.taklif.map(function (t) { return el('option', { value: t }); })) : null,
      el('div', { id: id + '-y' }, [m.yordam ? el('p', { 'class': 'hu-y', text: T(m.yordam) }) : null, el('p', { 'class': 'hu-x', id: id + '-x', hidden: true })])]);
    return quti;
  }
  function takror(m, x) {
    var L = (x && x.length ? x : ['', '', '']).slice(), r = el('div', { 'class': 'hu-tk' }), id = idsi(m), qut;
    function chiz2(fokus) {
      r.textContent = '';
      L.forEach(function (s, i) {
        var inp = el('input', { type: 'text', id: i ? id + '-' + i : id, 'aria-label': T(m.birlik) + ' ' + (i + 1), placeholder: m.namuna[i] || T(m.birlik), maxlength: 300, oninput: function () { L[i] = inp.value; qoy(m, L.slice()); }, onkeydown: function (e) { if (e.key === 'Enter' && L.length < m.eng) { e.preventDefault(); qosh(i + 1); } } });
        inp.value = s;
        r.appendChild(el('div', {}, [el('span', { text: i + 1 + '.' }), inp, el('button', { type: 'button', 'class': 'ol', 'aria-label': T("O'chirish") + ': ' + (i + 1), text: '\u00d7', disabled: L.length < 2, onclick: function () { L.splice(i, 1); qoy(m, L.slice()); chiz2(Math.max(0, i - 1)); } })]));
      });
      yana.hidden = L.length >= m.eng;
      if (fokus != null) r.children[fokus].querySelector('input').focus();
    }
    function qosh(i) { L.splice(i, 0, ''); qoy(m, L.slice()); chiz2(i); }
    var yana = el('button', { type: 'button', 'class': 'hu-ikki', text: T(m.qosh), onclick: function () { qosh(L.length); } });
    chiz2();
    qut = el('div', { 'class': 'hu-m' }, [el('span', { 'class': 'hu-lb', text: T(m.nom) }), r, yana, m.yordam ? el('p', { 'class': 'hu-y', text: T(m.yordam) }) : null, el('p', { 'class': 'hu-x', id: id + '-x', hidden: true })]);
    return qut;
  }
  function qismchiz(q) {
    var M = q.maydon.filter(function (m) { return !m.v || m.v.indexOf(v) >= 0; }), H = M.filter(function (m) { return m.hosila; });
    if (!M.length) return null;
    var sabab = el('div', { 'class': 'hu-sabab', id: 's-' + q.id, hidden: true }, [el('p', { text: T(q.nega) }), el('p', {}, [el('b', { text: T(MAQOM[q.asos[0]]) + '. ' }), document.createTextNode(T(q.asos[1]))])]);
    var b = el('button', { type: 'button', 'class': 'hu-nega', 'aria-expanded': 'false', 'aria-controls': 's-' + q.id, text: T("Nega shunday?"), onclick: function () { sabab.hidden = !sabab.hidden; b.setAttribute('aria-expanded', String(!sabab.hidden)); } });
    return el('section', { 'class': 'hu-q', 'data-q': q.id, 'aria-labelledby': 'h-' + q.id, onfocusin: function () { faol(q.id, true); } }, [
      el('div', { 'class': 'hu-qb' }, [el('h2', { id: 'h-' + q.id, text: T(q.nom) }), b]), sabab,
      el('div', { 'class': 'hu-mt' }, M.filter(function (m) { return !m.hosila; }).map(maydon)),
      H.length ? el('details', { 'class': 'hu-qol' }, [el('summary', { text: T("Yozuvni qo'lda tuzatish") })].concat(H.map(maydon), [
        el('button', { type: 'button', 'class': 'hu-ikki', 'data-qayt': '', text: T("Avtomatik yozuvga qaytish"), onclick: function () { H.forEach(function (m) { delete qor.q[m.id]; }); yoz(KQ + sh.id, qor); yangila(true); } })])) : null
    ]);
  }
  function forma() {
    var J = $('qismlar'); J.textContent = '';
    if (sh.ogoh) J.appendChild(el('div', { 'class': 'hu-ogoh' }, [belgi(), el('span', { text: T(sh.ogoh) })]));
    if (sh.variant.length > 1) turi(J);
    sh.qism.forEach(function (q) { var e = qismchiz(q); if (e) J.appendChild(e); });
  }
  function turi(J) {
    var chip = el('div', { 'class': 'hu-chip', role: 'group', 'aria-labelledby': 'h-nom' }, sh.variant.map(function (x) {
      return el('button', { type: 'button', 'aria-pressed': String(x.id === v), text: T(x.nom), onclick: function () { if (v === x.id) return; v = qor.v = x.id; yoz(KQ + sh.id, qor); urinish = false; history.replaceState(null, '', '#' + sh.id + '/' + v); boshi(); forma(); yangila(true); J.querySelector('.hu-chip [aria-pressed=true]').focus({ preventScroll: true }); } });
    }));
    var s = el('div', { 'class': 'hu-sabab', id: 's-nom', hidden: true }, [el('p', { text: T(sh.nomNega) }), el('p', {}, [el('b', { text: T(MAQOM[sh.nomAsos[0]]) + '. ' }), document.createTextNode(T(sh.nomAsos[1]))])]);
    var b = el('button', { type: 'button', 'class': 'hu-nega', 'aria-expanded': 'false', 'aria-controls': 's-nom', text: T("Nega shunday?"), onclick: function () { s.hidden = !s.hidden; b.setAttribute('aria-expanded', String(!s.hidden)); } });
    J.appendChild(el('section', { 'class': 'hu-q', 'data-q': 'nom', 'aria-labelledby': 'h-nom', onfocusin: function () { faol('nom', true); } }, [el('div', { 'class': 'hu-qb' }, [el('h2', { id: 'h-nom', text: T("Turi") }), b]), s, chip]));
  }
  function belgi() { var g = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); g.setAttribute('viewBox', '0 0 24 24'); g.setAttribute('aria-hidden', 'true'); g.innerHTML = '<path d="M12 3 2.5 20h19zM12 10v4.5M12 17.3v.2" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>'; return g; }

  /* ---------- varaq: o'lchamlar USLUB dan, sahifalash CSS ustunlari bilan ---------- */
  var stil = el('style'); document.head.appendChild(stil);
  function uslubCss(o) {
    stil.textContent = Object.keys(HU.USLUB).map(function (id) {
      var u = HU.hisob(id, o);
      return '.v-' + id + '{font-size:' + u.kegl + 'pt;line-height:' + (u.oraliq * 1.149).toFixed(4) + (u.oraliq > 1 ? ';top:-' + ((u.oraliq - 1) * 0.5745).toFixed(3) + 'em' : '') + /* Word qo'shimcha oraliqni satr ostiga qo'yadi */
        ';text-align:' + (u.tekis === 'both' ? 'justify' : u.tekis) + ';font-weight:' + (u.qalin ? 700 : 400) +
        ';margin:' + u.oldin + 'pt ' + u.ong + 'cm ' + u.keyin + 'pt ' + u.chap + 'cm!important;text-indent:' + u.birinchi + 'cm' + (u.bet ? ';break-before:column' : '') + (u.keyingi ? ';break-after:avoid' : '') + (u.keyingi ? ';break-inside:avoid' : '') + (u.kursiv ? ';font-style:italic' : '') + '}';
    }).join('\n');
  }
  function izla(b) {   /* shu blokdagi hali to'ldirilmagan (namuna) bo'laklar */
    var q = [], t = HU.til, qism = sh.qism.filter(function (s) { return s.id === b.q; })[0];
    if (!qism) return q;
    qism.maydon.forEach(function (m) {
      var y = natija.yoq[m.id]; if (y == null || (m.hosila)) return;
      [].concat(y).forEach(function (s) {
        var n = m.tur === 'sana' ? [t.sana(s), t.sana(s).split(' ')[1]] : m.id === 'kurs' ? [s + '-bosqich'] : m.id === 'guruh' ? [s + '-guruh'] : m.id === 'daqiqa' ? [s + ' daqiqa'] : m.pul ? [t.pul(s)] : m.kul ? [t.uchsiz(s) + m.kul] : m.tur === 'tanlov' && m.id === 'kommunal' ? ["to'lovlarni " + s] : [s, t.bosh(s), t.ajralmas(s), t.ismOldin(s), t.qisqa(s), s.toUpperCase(), t.da(s), t.ni(s), t.past(s), t.uchsiz(s)];
        n.forEach(function (z) { if (z && z.length > 2) q.push(t.tutuq(z).replace(/(\d)-(?=[a-z])/g, '$1\u2011')); });
      });
    });
    return q;
  }
  function parcha(ota, s, N) {   /* matnni namuna va uzilmas bo'laklarga ajratib qo'shadi */
    var belgilar = N.filter(function (n) { return s.indexOf(n) >= 0; }).sort(function (a, b) { return b.length - a.length; })[0];
    if (belgilar) {
      var i = s.indexOf(belgilar), sp = el('span', { 'class': 'nm' });
      parcha(ota, s.slice(0, i), N); parcha(sp, belgilar, []); ota.appendChild(sp); parcha(ota, s.slice(i + belgilar.length), N); return;
    }
    s.split(/(\S*\d\u2011\S*)/).forEach(function (x, i) { if (x) ota.appendChild(i % 2 ? el('span', { 'class': 'nb', text: x.replace(/\u2011/g, '-') }) : document.createTextNode(x)); });
  }
  function jadval(b, o) {
    var t = el('table', { 'class': 'hu-jad' + (b.chegara ? ' chiziq' : '') }, [el('colgroup', {}, b.eni.map(function (e) { return el('col', { style: 'width:' + e * 100 + '%' }); }))]), N = izla(b);
    b.qator.forEach(function (q) {
      t.appendChild(el('tr', {}, q.map(function (k) { return el('td', {}, k.matn.split('\n').map(function (m) { var p = el('p', { 'class': 'v-' + k.uslub + (b.q === faolQism ? ' faol' : ''), 'data-q': b.q }); parcha(p, m || '\u00a0', N); return p; })); })));
    });
    return t;
  }
  function blok(b, o, i) {
    if (b.tur === 'jadval') return jadval(b, o);
    var u = HU.hisob(b.uslub, o), p = el('p', { 'class': 'v-' + b.uslub + (b.q === faolQism ? ' faol' : ''), 'data-q': b.q }), N = izla(b);
    if (b.orin) { p.appendChild(el('span', { 'class': 'orin', text: b.matn })); }
    else if (b.matn.indexOf('\t') >= 0) b.matn.split('\n').forEach(function (s) {
      var q = s.split('\t'), d = el('span', { 'class': 'hu-tb' });
      parcha(d, q[0], N);
      for (var j = 1; j < q.length; j++) {
        var t = u.tab[j - 1]; if (!t) break;
        if (t[2]) { var u1 = el('u'), t0 = j > 1 ? u.tab[j - 2][0] : 0; u1.style.left = t0 + 'cm'; u1.style.width = t[0] - t0 + 'cm'; d.appendChild(u1); }
        if (q[j]) { var e = el('b'); if (t[1] === 'right') e.style.right = HU.ENI - o.left - o.right - t[0] + 'cm'; else e.style.left = t[0] + 'cm'; parcha(e, q[j], N); d.appendChild(e); }
      }
      p.appendChild(d);
    });
    else parcha(p, b.matn, N);
    if (b.boshi) p.insertBefore(el('strong', { text: b.boshi + ' ' }), p.firstChild);
    if (u.raqam > 1) p.insertBefore(el('span', { 'class': 'hu-rq r' + u.raqam, style: 'width:' + Math.max(0.5, 2 - o.xatboshi) + 'cm' }), p.firstChild);   /* ro'yxat raqami: matn 2 sm dan boshlanadi */
    if (b.raqam) p.insertBefore(document.createTextNode(b.raqam + '. '), p.firstChild);
    return p;
  }
  function betlar(k, birBet) {
    var o = HU.olcham(profil.o), w = HU.ENI - o.left - o.right, h = HU.BOYI - o.top - o.bottom, G = 2, M = natija.model, oqim = el('div', { 'class': 'hu-oqim' });
    uslubCss(o);
    oqim.style.cssText = 'width:' + w + 'cm;column-width:' + w + 'cm;column-gap:' + G + 'cm';
    M.blok.forEach(function (b, i) {
      if (b.tur !== 'mundarija') { oqim.appendChild(blok(b, o, i)); return; }
      M.blok.filter(function (x) { return x.nishon; }).forEach(function (x, j) { var s = el('span'); parcha(s, (x.raqam ? x.raqam + '. ' : '') + x.matn, izla(x)); oqim.appendChild(el('p', { 'class': 'v-TOC1 hu-toc' + (faolQism === b.q ? ' faol' : ''), 'data-q': b.q }, [s, el('i'), el('span', { text: HU.betdan(M, o) + j })])); });
    });
    function ramka(i, ichi) {
      var oq = el('div', { 'class': 'hu-oq ochiq' }, [ichi]), bet = el('div', { 'class': 'hu-bet' }, [oq]), titul = M.joy && !i, r;
      oq.style.cssText = 'left:' + o.left + 'cm;top:' + o.top + 'cm;width:' + w + 'cm;height:' + h + 'cm';
      if (i) ichi.style.transform = 'translateX(-' + i * (w + G) + 'cm)';
      if (titul || M.raqam) {
        var f = el('div', { 'class': 'hu-oyoq v-' + (titul ? 'TitulJoy' : 'Footer'), text: titul ? M.joy : i + 1, 'data-q': titul ? M.joyq : null });
        if (titul && natija.yoq.shahar) f.classList.add('nm');
        f.style.cssText = 'left:' + o.left + 'cm;width:' + w + 'cm;bottom:' + (titul ? o.bottom : 1.27) + 'cm'; bet.appendChild(f);
      }
      r = el('div', { 'class': 'hu-ramka', 'aria-hidden': i ? 'true' : null }, [bet]); return r;
    }
    var birinchi = ramka(0, oqim), hammasi = [birinchi];
    k.textContent = ''; k.appendChild(birinchi);
    var sm = birinchi.querySelector('.hu-bet').offsetWidth / HU.ENI, n = birBet ? 1 : Math.max(1, Math.round((oqim.scrollWidth / sm + G) / (w + G)));
    for (var i = 1; i < n; i++) { var y = ramka(i, oqim.cloneNode(true)); k.appendChild(y); hammasi.push(y); }
    return n;
  }
  function masshtab() {
    var d = $('dasta'), tor = innerWidth < 900, en = d.clientWidth - (tor ? 20 : 40);
    if (en > 0) d.style.setProperty('--k', tor && katta ? 0.92 : Math.min(1, en / (21 * 96 / 2.54)));
    d.classList.toggle('katta', tor && katta);
  }
  function varaq() {
    var d = $('dasta'), y = d.scrollTop, x = d.scrollLeft; masshtab();
    if (!d.clientWidth) return;   /* telefonda varaq yopiq */
    var n = betlar(d); d.scrollTop = y; d.scrollLeft = x;
    $('holat').textContent = (Object.keys(natija.yoq).length ? T("Kulrang yozuvlar namuna") : T("Varaq tayyor")) + ' \u00b7 ' + T("{n} bet", { n: n });
  }
  function faol(q, aylan) {
    faolQism = q;
    var bir = null, d = $('dasta');
    d.querySelectorAll('p[data-q]').forEach(function (p) { var h = p.getAttribute('data-q') === q; p.classList.toggle('faol', h); });
    if (!aylan || d.scrollHeight <= d.clientHeight) return;
    var R = d.getBoundingClientRect();
    d.querySelectorAll('.hu-ramka').forEach(function (r) {
      if (bir) return; var F = r.querySelector('.hu-oq').getBoundingClientRect();
      r.querySelectorAll('.faol').forEach(function (p) { var b = p.getBoundingClientRect(); if (!bir && b.left >= F.left - 40 && b.left < F.right && b.top < F.bottom) bir = b; });
    });
    if (bir && (bir.top < R.top || bir.bottom > R.bottom)) d.scrollTo({ top: d.scrollTop + bir.top - R.top - 60, behavior: 'smooth' });
  }

  /* ---------- umumiy yangilash ---------- */
  function yangila(hammasi) {
    natija = HU.tayyorla(sh, v, xom(), qor.q);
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

  /* ---------- Word fayl ---------- */
  var oxirgi = null;
  function ol() {
    if (!tekshir()) return;
    var nom = HU.faylNomi(sh, natija.d), blob = new Blob([HU.docx(natija.model, profil.o)], { type: HU.MIME }), a = el('a', { href: URL.createObjectURL(blob), download: nom });
    document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 60000);
    try { oxirgi = new File([blob], nom, { type: HU.MIME }); } catch (e) { oxirgi = null; }
    $('fayl').textContent = nom; var L = $('keyin'); L.textContent = '';
    sh.keyin.forEach(function (s) { L.appendChild(el('li', { text: T(s) })); });
    $('ulash').hidden = !(oxirgi && navigator.canShare && matchMedia('(pointer:coarse)').matches && navigator.canShare({ files: [oxirgi] }));
    $('tayyor').showModal();
  }
  function chop() {
    if (!tekshir()) return;
    var c = $('hu-chop') || document.body.appendChild(el('div', { id: 'hu-chop' }));
    c.style.cssText = 'display:block;position:absolute;left:-9999px;top:0;--k:1'; var f = faolQism; faolQism = ''; betlar(c); faolQism = f; c.style.cssText = '';
    window.print();
  }

  /* ---------- kafedra o'lchamlari ---------- */
  var SOZ = [['top', "Yuqori hoshiya, sm", 0.1], ['bottom', "Pastki hoshiya, sm", 0.1], ['left', "Chap hoshiya, sm", 0.1], ['right', "O'ng hoshiya, sm", 0.1], ['kegl', "Shrift o'lchami", 1], ['oraliq', "Satr oralig'i", 0.05], ['xatboshi', "Xatboshi, sm", 0.01]];
  function sozlar() {
    var J = $('sozt'); J.textContent = '';
    SOZ.forEach(function (s) {
      var i = el('input', { id: 'o-' + s[0], type: 'number', step: s[2], inputmode: 'decimal', oninput: function () { profil.o[s[0]] = i.value; yoz(KP, profil); varaq(); }, onchange: function () { i.value = HU.olcham(profil.o)[s[0]]; } });
      i.value = HU.olcham(profil.o)[s[0]];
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
  function kichik(k, j) {   /* varaq() bilan bir xil yo'l: shuning uchun kartochka va hujjat hech qachon farq qilmaydi */
    var e = [sh, v, natija, faolQism]; sh = k.s; v = k.v; faolQism = ''; natija = HU.tayyorla(sh, v, namunaD(k)); natija.yoq = {};
    try { betlar(j, true); } finally { sh = e[0]; v = e[1]; natija = e[2]; faolQism = e[3]; }
  }
  function yukOl(blob, nom) { var a = el('a', { href: URL.createObjectURL(blob), download: nom }); document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 60000); }
  function namunaOl(k, t) {
    var r = HU.tayyorla(k.s, k.v, namunaD(k)), nom = 'Namuna-' + k.nom.replace(/[':"()]/g, '').replace(/[^\p{L}\p{N}]+/gu, '-') + '.docx', s = t.textContent;
    yukOl(new Blob([HU.docx(r.model, profil.o)], { type: HU.MIME }), nom);
    t.textContent = T("Yuklandi"); $('xabar').textContent = T("Namuna yuklandi: {n}", { n: nom }); setTimeout(function () { t.textContent = s; }, 2200);
  }
  function oddiy(s) { return s.toLowerCase().replace(/[\u2018\u2019\u02bb\u02bc'`\u00ab\u00bb"]/g, ''); }
  var bolim = '', kuzat = null, joyY = 0, kartalar = [];
  function katalog() {
    var J = $('kroy'), F = $('kbol'); J.textContent = ''; F.textContent = ''; kartalar = [];
    if (kuzat) kuzat.disconnect();
    kuzat = new IntersectionObserver(function (E) { E.forEach(function (x) { if (x.isIntersecting) { kuzat.unobserve(x.target); kichik(x.target.k, x.target); } }); }, { rootMargin: '500px' });
    uslubCss(HU.olcham(profil.o));
    [['', "Hammasi"]].concat(HU.BOLIM).forEach(function (b) {
      var n = HU.KATALOG.filter(function (k) { return !b[0] || k.b === b[0]; }).length;
      F.appendChild(el('button', { type: 'button', 'aria-pressed': String(b[0] === bolim), 'data-b': b[0], onclick: function () { bolim = b[0]; F.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', String(x.getAttribute('data-b') === bolim)); }); suz(); } }, [document.createTextNode(T(b[1]) + ' '), el('i', { text: n })]));
    });
    HU.BOLIM.forEach(function (b) {
      var g = el('div', { 'class': 'hu-kt' }), s = el('section', { 'aria-labelledby': 'b-' + b[0] }, [el('h2', { id: 'b-' + b[0], text: T(b[1]) }), g]);
      HU.KATALOG.filter(function (k) { return k.b === b[0]; }).forEach(function (k) {
        var h = '#' + k.s.id + (k.s.variant.length > 1 ? '/' + k.v : ''), M = HU.manbalar(k.s.id, k.v), m = M[0], v1 = el('div', { 'class': 'hu-kv', 'aria-hidden': 'true' });
        v1.k = k; kuzat.observe(v1);
        var asos = m.joy.length && m.joy[0][1] && m.joy[0][0] ? T(m.nom) + ', ' + T(m.tur || m.joy[0][1] === 'modda' ? "{n}-modda" : "{n}-band", { n: m.joy[0][0] }) : m.joy.length && !m.joy[0][1] ? T(MAQOM[m.maqom]) + ': ' + T("\u00ab{n}\u00bb bo'limi", { n: m.joy[0][0] }) : T(m.nom);
        var c = el('article', { 'class': 'hu-ka' }, [v1, el('div', { 'class': 'hu-ki' }, [
          el('h3', {}, [el('a', { href: h, text: T(k.nom) })]), el('p', { text: T(k.q) }), el('p', { 'class': 'hu-ks', text: asos }),
          el('button', { type: 'button', 'class': 'hu-ikki', 'aria-label': T("Namunani olish") + ': ' + T(k.nom), text: T("Namunani olish"), onclick: function () { namunaOl(k, this); } })])]);
        c.soz = oddiy([k.nom, T(k.nom), k.q, T(k.q), k.soz, b[1], T(b[1])].concat(M.map(function (x) { return x.nom; })).join(' ')); c.b = k.b; kartalar.push(c); g.appendChild(c);
      });
      J.appendChild(s);
    });
    var P = $('kport'); P.textContent = '';
    HU.PORTAL.forEach(function (p) { P.appendChild(el('li', {}, [document.createTextNode(T(p[0]) + ': '), p[2] ? el('a', { href: p[2], target: '_blank', rel: 'noopener', text: p[1] }) : el('b', { text: T(p[1]) })])); });
    suz();
  }
  function suz() {
    var S = oddiy($('kizla').value).split(/\s+/).filter(Boolean), n = 0;
    kartalar.forEach(function (c) { c.hidden = !((!bolim || c.b === bolim) && S.every(function (s) { return c.soz.indexOf(s) >= 0; })); if (!c.hidden) n++; });
    $('kroy').querySelectorAll('section').forEach(function (s) { s.hidden = !s.querySelector('.hu-ka:not([hidden])'); });
    $('kyoq').hidden = n > 0; $('kson').textContent = S.length || bolim ? T("{n} ta hujjat topildi", { n: n }) : T("{n} ta hujjat", { n: n });
  }
  function korinish(qaytish) {   /* katalog yoki bitta hujjat */
    var h = location.hash.slice(1), hujjat = !!topil(h), oldin = ILOVA.getAttribute('data-kor');
    ILOVA.setAttribute('data-kor', hujjat ? 'hujjat' : 'katalog');
    if (hujjat) { yukla(h); hammasi(); oyna('forma'); $('dasta').scrollTop = 0; if (oldin === 'katalog' || qaytish) scrollTo({ top: 0, behavior: 'instant' }); if (qaytish) $('hnom').focus({ preventScroll: true }); }
    else if (oldin === 'hujjat') scrollTo({ top: joyY, behavior: 'instant' });
  }
  function hammasi() { boshi(); forma(); yangila(true); sozlar(); }
  function til() {   /* tarjima fayli faqat kerak bo'lganda yuklanadi */
    if (!window.I18N || window.I18N.lang() === 'uz' || til.yuk) return;
    til.yuk = 1; document.head.appendChild(el('script', { src: '../i18n/hujjat-ustasi.js?v=4', onload: function () { katalog(); if (topil(location.hash.slice(1))) hammasi(); } }));
  }

  yukla(location.hash.slice(1)); katalog(); korinish(); til();
  if (window.I18N) window.I18N.on(function () { til(); katalog(); if (ILOVA.getAttribute('data-kor') === 'hujjat') hammasi(); });
  addEventListener('hashchange', function () { korinish(true); });
  addEventListener('click', function (e) { if (e.target.closest('.hu-ka a')) joyY = scrollY; }, true);
  $('kizla').addEventListener('input', suz);
  $('namuna').addEventListener('click', function () { namunaOl({ s: sh, v: v, nom: sh.variant.length > 1 ? sh.nom + ' ' + sh.variant.filter(function (x) { return x.id === v; })[0].nom : sh.nom }, this); });
  var eni = 0; new ResizeObserver(function () { var w = $('dasta').clientWidth; if (w !== eni) { eni = w; varaq(); } }).observe($('dasta'));
  $('dasta').addEventListener('click', function (e) {
    var p = e.target.closest('[data-q]'), s = p && document.querySelector('.hu-q[data-q="' + p.getAttribute('data-q') + '"]'); if (!s) return;
    oyna('forma'); var f = s.querySelector('input,select,textarea,.hu-chip button');
    s.scrollIntoView({ block: 'center', behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' }); if (f) f.focus({ preventScroll: true });
  });
  document.querySelectorAll('.hu-seg button').forEach(function (b) { b.addEventListener('click', function () { oyna(b.getAttribute('data-oyna')); scrollTo(0, $('forma').parentNode.offsetTop - 70); }); });
  $('forma').addEventListener('submit', function (e) { e.preventDefault(); });
  $('ol').addEventListener('click', ol); $('chop').addEventListener('click', chop);
  $('yop').addEventListener('click', function () { $('tayyor').close(); });
  $('ulash').addEventListener('click', function () { navigator.share({ files: [oxirgi] }).catch(function () { /* foydalanuvchi bekor qildi */ }); });
  $('zoom').addEventListener('click', function () { katta = !katta; this.setAttribute('aria-pressed', String(katta)); varaq(); });
  $('sozq').addEventListener('click', function () { profil.o = {}; yoz(KP, profil); sozlar(); varaq(); });
  $('ochir').addEventListener('click', function () {
    if (!confirm(T("Ism, guruh va hamma qoralamalar shu qurilmadan o'chiriladi. Davom etilsinmi?"))) return;
    try { localStorage.removeItem(KP); HU.SHABLON.forEach(function (s) { localStorage.removeItem(KQ + s.id); }); } catch (e) { /* saqlanmagan */ }
    yukla(sh.id + '/' + v); hammasi();
  });
})();
