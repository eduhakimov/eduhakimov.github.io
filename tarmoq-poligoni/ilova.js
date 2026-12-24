/* Tarmoq poligoni: ilova. Yadro (yadro.js) hodisalarini sahnaga, jurnalga va panellarga bog'laydi. (c) Hakimov B.M. */
(function () {
  'use strict';
  var Y = window.Yadro, B = window.Buyruq, L = window.Lab, C = window.Chizma, I = window.I18N, KALIT = 'eduhakimov.tarmoq';
  function T(k, v) { return I.t(k, v); }
  function til(m) { return m[{ uz: 0, ru: 1, en: 2, zh: 3 }[I.lang()] || 0]; }
  function $(i) { return document.getElementById(i); }
  /* h('button.sinf', {xossa}, bolalar): matn har doim textContent orqali qo'yiladi */
  function h(t, a, ich) {
    var q = t.split('.'), e = document.createElement(q[0] || 'div'), k; if (q[1]) { e.className = q.slice(1).join(' '); }
    for (k in a || {}) { if (a[k] == null || a[k] === false) { continue; } if (k.slice(0, 2) === 'on') { e.addEventListener(k.slice(2), a[k]); } else if (k === 'svg') { e.innerHTML = a[k]; } else if (k in e && k !== 'list' && typeof a[k] !== 'string') { e[k] = a[k]; } else if (k === 'value') { e.value = a[k]; } else { e.setAttribute(k, a[k] === true ? '' : a[k]); } }
    [].concat(ich == null ? [] : ich).forEach(function (x) { if (x != null && x !== false) { e.appendChild(x.nodeType ? x : document.createTextNode(x)); } }); return e;
  }
  function ik(d) { return "<svg viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round' aria-hidden='true'>" + d + '</svg>'; }
  var IK = { yur: ik("<path d='M7 4.5v15l12-7.5z' fill='currentColor'/>"), tur: ik("<path d='M8 5v14M16 5v14' stroke-width='3.4'/>"), qadam: ik("<path d='M6 5v14l9-7z' fill='currentColor'/><path d='M18.5 5v14' stroke-width='2.6'/>"), oldin: ik("<path d='M4 6v12l7-6zM12 6v12l7-6z' fill='currentColor'/>"),
    orqa: ik("<path d='M9 14 4 9l5-5'/><path d='M4 9h10a6 6 0 0 1 0 12h-3'/>"), olga: ik("<path d='m15 14 5-5-5-5'/><path d='M20 9H10a6 6 0 0 0 0 12h3'/>"), ort: ik("<path d='M12 5v14M5 12h14'/>"), ayir: ik("<path d='M5 12h14'/>"), sig: ik("<path d='M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5'/>"), ulash: ik("<circle cx='18' cy='5' r='2.6'/><circle cx='6' cy='12' r='2.6'/><circle cx='18' cy='19' r='2.6'/><path d='m8.3 10.7 7.4-4.4M8.3 13.3l7.4 4.4'/>"), toliq: ik("<path d='M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7'/>"), kabel: ik("<path d='M4 20c0-6 5-4 8-8s2-8 8-8'/><circle cx='4' cy='20' r='1.6' fill='currentColor'/><circle cx='20' cy='4' r='1.6' fill='currentColor'/>"),
    ochir: ik("<path d='M4 7h16M9 7V4h6v3M6.5 7l1 13h9l1-13M10 11v5M14 11v5'/>"), uz: ik("<path d='M9 15 4.5 19.5M15 9l4.5-4.5M8 8l8 8M7 12l5 5M12 7l5 5'/>"), ok: ik("<path d='m5 12.5 4.5 4.5L19 7.5' stroke-width='2.8'/>"), chap: ik("<path d='m14 6-6 6 6 6'/>"), yop: ik("<path d='M6 6l12 12M18 6 6 18'/>"), qayta: ik("<path d='M4 12a8 8 0 1 0 2.6-5.9M4 4v4.5h4.5'/>") };

  /* ---------- Holat ---------- */
  var sim, sahna, xot = { erkin: null, lab: {}, bajarildi: {}, joriy: 'erkin' }, H = { joriy: 'erkin', tab: 'vazifa', qtab: 'sozlash', tan: null, belgi: {}, orqa: [], olga: [], yur: true, tez: 1, qadam: null, ulash: false, dan: null, kadr: null, jur: [], jhamma: false, oyna: {}, tarix: {}, ses: {}, xulosa: null, sabab: false, tur: '', jim: false, tez1: null }, vq, vs, raf = 0, soat = 0, oxir = 0, ptS = 0;
  function saqla() { clearTimeout(vs); vs = setTimeout(saqlaHozir, 400); }
  function saqlaHozir() { var j = sim.json(); if (H.joriy === 'erkin') { xot.erkin = j; } else { xot.lab[H.joriy] = j; } xot.joriy = H.joriy; try { localStorage.setItem(KALIT, JSON.stringify(xot)); } catch (e) { /* maxfiy rejim yoki joy yo'q */ } }
  function oqi() { try { var o = JSON.parse(localStorage.getItem(KALIT) || 'null'); if (o && typeof o === 'object') { xot.erkin = o.erkin || null; xot.lab = o.lab && typeof o.lab === 'object' ? o.lab : {}; xot.bajarildi = o.bajarildi && typeof o.bajarildi === 'object' ? o.bajarildi : {}; xot.joriy = lab(o.joriy) ? o.joriy : 'erkin'; } } catch (e) { /* buzuq yozuv */ } }
  function lab(id) { return L.L.filter(function (l) { return l.id === id; })[0] || null; }
  function xabar(m, xato) { var x = $('tpX'); x.textContent = m; x.className = 'tp-xabar bor' + (xato ? ' xato' : ''); clearTimeout(xabar.t); xabar.t = setTimeout(function () { x.className = 'tp-xabar'; }, 3600); }
  function xatoM(k, v) { return T('x.' + k, v || {}); }

  /* ---------- Tarmoqni almashtirish va o'zgartirish ---------- */
  function yukla(json, o) {
    var s = new Y.Sim(json); o = o || {}; if (sim) { sim.tinglovchi = []; } sim = s; s.on(hodisa); L.kuzat(s, H.belgi); H.kadr = null; H.qadam = null; H.ses = {}; H.jur = o.jur ? H.jur : []; if (!s.q[H.tan]) { H.tan = null; }
    boron(false); sahna.chiz(s); if (o.sigdir) { sahna.sigdir(); } s.boshla(); tanla(H.tan, true); keyin(o.jimgina); uygot();
  }
  function tikka() { var r = $('tpS').getBoundingClientRect(); return r.width < 560 && r.height > r.width * .95; }
  var TELEFON = { navbatchi: { PC1: [0, 0], PC2: [360, 0], SW1: [225, 145], R1: [0, 320], SW2: [320, 315], PC4: [365, 480], PC3: [190, 425], R2: [0, 490], SRV1: [205, 600] } };   // to'qqiz qurilmali sahna uchun alohida joylashuv
  function yangiTar(f, id) { var j = f(), N = TELEFON[id]; if (tikka() && N) { j.q.forEach(function (q) { var p = N[q.nom]; if (p) { q.x = p[0]; q.y = p[1]; } }); return j; } if (tikka()) { var X = [1e9, -1e9], Yy = [1e9, -1e9], r = $('tpS').getBoundingClientRect(), n; j.q.forEach(function (q) { var x = q.x; q.x = q.y; q.y = x; X = [Math.min(X[0], q.x), Math.max(X[1], q.x)]; Yy = [Math.min(Yy[0], q.y), Math.max(Yy[1], q.y)]; });
    n = X[1] > X[0] ? Math.max(.8, Math.min(2.2, (Yy[1] - Yy[0]) * (r.width - 116) / (r.height - 142) / (X[1] - X[0]))) : 1; j.q.forEach(function (q) { q.x = Math.round(X[0] + (q.x - X[0]) * n); }); } return j; }   // tor ekranda sahna tikkasiga buriladi
  function ozgar(fn) {
    var old = sim.json(), x = fn(); if (x) { return x; } var y = JSON.stringify(sim.json()); if (JSON.stringify(old) !== y) { H.orqa.push(old); if (H.orqa.length > 60) { H.orqa.shift(); } H.olga = []; H.sabab = false; boronOchir(); sahna.chiz(sim); keyin(); } uygot(); return null;
  }
  function keyin(jim) { saqla(); asboblar(); tanlovlar(); clearTimeout(vq); vq = setTimeout(function () { maqsadlar(jim); }, 260); }
  function qaytar(dan, ga) { if (!dan.length) { return; } ga.push(sim.json()); var j = dan.pop(); yukla(j, { jur: true }); chizPanel(); }
  function rejim(id, qayta) {
    if (sim) { saqlaHozir(); } var l = lab(id), j; H.joriy = l ? id : 'erkin'; H.belgi = {}; H.orqa = []; H.olga = []; H.tan = null; H.sabab = false; H.xulosa = null; H.tez1 = null; H.oyna = {}; ulashYop(); natija(null);
    j = l ? (!qayta && xot.lab[id]) || yangiTar(l.tar, id) : (!qayta && xot.erkin) || yangiTar(L.namuna);
    try { yukla(j, { sigdir: true }); } catch (e) { yukla(yangiTar(l ? l.tar : L.namuna, id), { sigdir: true }); } H.tab = 'vazifa'; chizPanel(); saqla();
  }

  /* ---------- Vaqt: 1 virtual ms haqiqiy 60 ms da ko'rsatiladi ---------- */
  function uygot() { clearTimeout(soat); if (!raf) { oxir = performance.now(); raf = requestAnimationFrame(aylan); } }
  function aylan(ts) {
    raf = 0; var dt = Math.min(80, Math.max(0, ts - oxir)), g, i; oxir = ts;
    if (H.yur || H.qadam !== null) {
      if (sim.yoldami()) { g = sim.t + dt / 60 * (H.qadam !== null ? Math.max(1, H.tez) : H.tez * izTez()); if (H.qadam !== null && g >= H.qadam) { g = H.qadam; } sim.yurit(g, 4000); if (H.qadam !== null && sim.t >= H.qadam) { H.qadam = null; } }
      else { for (i = 0; i < 80 && sim.band() && !sim.yoldami(); i++) { sim.bir(); } }        // hech narsa yurmayotgan bo'lsa, kutish vaqti o'tkazib yuboriladi
    }
    sahna.paketlar(); $('tpV').textContent = vaqt(sim.t); if (ts - ptS > 220) { ptS = ts; jonli(); }
    if ((H.yur || H.qadam !== null) && (sim.yoldami() || sim.band())) { raf = requestAnimationFrame(aylan); return; }
    jonli(); if (H.yur && sim.keyingi() !== null) { soat = setTimeout(function () { sim.yurit(sim.t + 500, 2000); uygot(); }, 500); }
  }
  /* Traceroute uzoqlashgani sari har bosqich uzayadi; ko'rish vaqti cho'zilib ketmasligi uchun uchinchi bosqichdan keyin tezlashadi */
  function izTez() { var k, s, n = 1; for (k in sim.ses) { s = sim.ses[k]; if (s.tur === 'iz' && !s.tugadi) { n = Math.max(n, s.natija.length - 1); } } return n; }
  function vaqt(t) { return (t / 1000).toFixed(t < 100000 ? 2 : 0) + ' s'; }
  function qadam() { H.yur = false; if (!sim.yoldami()) { var n = 0; while (sim.band() && !sim.yoldami() && n++ < 200) { sim.bir(); } } else { var m = Infinity; for (var i in sim.yolda) { m = Math.min(m, sim.yolda[i].t1); } H.qadam = m; } transport(); uygot(); }
  function otkaz() { H.jim = true; sim.yurit(sim.t + 30000, 15000); H.jim = false; sahna.yangila(); xabar(T('v.otdi')); uygot(); jonli(true); }

  /* ---------- Yadro hodisalari ---------- */
  function nom(id) { return sim.q[id] ? sim.q[id].nom : '?'; }
  function jurnal(k, d, v, kadr, daraja) { H.jur.push({ t: sim.t, k: k, d: d, v: v || {}, f: kadr || null, m: daraja || 0 }); if (H.jur.length > 260) { H.jur.splice(0, 60); } H.jy = true; }
  function hodisa(e) {
    var b = sim.boron && sim.t - sim.boron.t < 600, f = e.kadr, P = f && f.d; function ts(s, m) { if (!H.jim && !b) { sahna.taassurot(e.d, s, m); } }
    switch (e.tur) {
      case 'yuborildi': if (!b) { jurnal('yubordi', e.d, { ga: nom(e.y.ga), n: C.turi(f) }, f, -1); } break;
      case 'etiborsiz': if (!b) { jurnal('etiborsiz', e.d, { n: T('e.' + e.nega, e.v) }, f, -1); } break;
      case 'tashlandi': if (e.nega === 'tirband') { break; } if (e.d) { ts('xato', T('q.' + e.nega)); jurnal('tashladi', e.d, { nega: e.nega, v: e.v, p: e.port }, f, 2); } break;
      case 'mac': if (!b) { ts('yangi', '+ MAC'); jurnal(e.eski === null ? 'mac' : 'macK', e.d, { mac: e.mac, p: e.port + 1, v: e.vlan }, f); } break;
      case 'arp': ts('yangi', '+ ARP'); if (!b) { jurnal('arp', e.d, { ip: e.ip, mac: e.mac }, f); } break;
      case 'tarqatdi': ts('tarq'); if (!b) { jurnal(e.keng ? 'tarqatdi' : 'tarqatdiN', e.d, { n: e.portlar.length, v: e.vlan }, f); } break;
      case 'uzatdi': if (!b) { jurnal('uzatdi', e.d, { p: e.port + 1, mac: f.dst }, f); } break;
      case 'marshrut': jurnal('marshrut', e.d, { ip: e.ip, net: e.net, via: e.via || T('u.ulangan'), p: e.port + 1 }, f); break;
      case 'qabul': if (e.nima === 'javob') { ts('oldi', T('q.javob')); } jurnal('qabul.' + e.nima, e.d, { ip: e.dan }, f, e.nima === 'xato' ? 1 : 0); break;
      case 'dhcp': ts(e.hol === 'apipa' ? 'xato' : 'yangi', e.hol === 'apipa' ? T('q.apipa') : e.hol === 'oldi' ? e.ip : 'OFFER'); jurnal('dhcp.' + e.hol, e.d, { ip: e.ip }, null, e.hol === 'apipa' ? 2 : 0); if (e.hol !== 'taklif') { sahna.yangila(); keyin(); H.qy = true; } break;
      case 'rip': ts('yangi', '+ RIP'); jurnal('rip', e.d, { net: e.net, via: e.via, m: e.m }, f); break;
      case 'rip-ketdi': jurnal('ripK', e.d, { net: e.net, via: e.via }, f, 1); break;
      case 'takror': ts('xato', T('q.takror')); jurnal('takror', e.d, { ip: e.ip }, f, 2); break;
      case 'boron': if (!H.boron) { jurnal('boron', e.d, {}, null, 2); } boron(true); break;
      case 'sessiya': sesQator(e.s, B.sesQator(e.s, e.r, T)); break;
      case 'sessiya-tugadi': sesQator(e.s, B.sesYakun(e.s, T), true); if (H.tez1 && H.tez1.s === e.s) { tezNatija(e.s); } keyin(); break;
    }
  }
  function boron(on) { if (H.boron === on) { return; } var s = $('tpS'), b0 = s.offsetHeight; H.boron = on; $('tpB').hidden = !on; $('ilova').classList.toggle('boronli', on); sahna.k.y += (s.offsetHeight - b0) * .75; sahna.kamera(); if (on) { keyin(); } }
  function boronOchir() { if (H.boron) { sim.boron = null; boron(false); } }   // sozlama o'zgardi: bo'ron davom etsa, yadro uni qayta aytadi
  function boronTekshir() { if (H.boron && (!sim.boron || sim.t - sim.boron.t > 900 || !sim.yoldami())) { sim.boron = null; boron(false); } }
  function sesQator(s, q, oxirgi) { var d = H.ses[s.id]; if (!d) { return; } (H.oyna[d] = H.oyna[d] || []).push({ m: q }); if (oxirgi) { delete H.ses[s.id]; } if (H.tan === d && H.tab === 'qurilma' && H.qtab === 'buyruq') { oynaChiz(d); } }

  /* Panelning jonli qismlari: jadvallar, jurnal */
  function jonli(kuch) {
    boronTekshir(); sahna.yangila(); if (H.qy) { H.qy = false; if (H.tab === 'qurilma' && H.qtab === 'sozlash' && !($('tpP').contains(document.activeElement) && /INPUT|SELECT/.test(document.activeElement.tagName))) { chizPanel(); } }
    if (H.tab === 'jurnal' && (H.jy || kuch)) { H.jy = false; jurnalChiz(); } if (H.tab === 'qurilma' && H.qtab === 'jadval' && sim.q[H.tan]) { jadvalChiz(); }
  }

  /* ---------- Tashxis matni: qayerda uzilgani ---------- */
  function tashMatn(r) {
    if (r.ok) { return ''; } if (r.izoh) { return T(r.izoh, r.v); } var q = [], v = {}, k; for (k in r.v) { v[k] = r.v[k]; } if (r.juft) { q.push(sim_nom(r.juft[0]) + ' → ' + sim_nom(r.juft[1]) + '.'); }
    if (r.nega !== 'nishon-ipsiz' && r.nega !== 'boron' && r.nega !== 'ip-yoq') { q.push(T(r.qaytish ? 't.qaytish' : r.bordi ? 't.bordi' : 't.borish')); }
    q.push(T('t.joy', { d: nom(r.d), n: T('n.' + r.nega, v) }) + (I.lang() === 'zh' ? '。' : '.')); if (r.izi) { q.push(T('t.izi', { d: nom(r.izi.d), p: (r.izi.port || 0) + 1, n: T('n.' + r.izi.nega, r.izi.v) }) + (I.lang() === 'zh' ? '。' : '.')); } return q.join(' ');
  }
  function sim_nom(id) { return sim.q[id] ? sim.q[id].nom : id; }

  /* ---------- Maqsadlar ---------- */
  function maqsadlar(jim) {
    var l = lab(H.joriy); if (!l) { return; } H.xulosa = L.tekshir(l, sim.json(), H.belgi, sim); var hammasi = H.xulosa.every(function (r) { return r.ok; });
    if (hammasi && !xot.bajarildi[l.id]) { xot.bajarildi[l.id] = 1; saqla(); if (!jim) { xabar(T('v.bajarildi')); H.bayram = true; } } if (H.tab === 'vazifa') { chizPanel(); } H.bayram = false;
  }

  /* ---------- Panellar ---------- */
  var TAB = ['vazifa', 'qurilma', 'paket', 'jurnal'];
  function tab(t) { H.tab = t; chizPanel(); }
  function chizPanel() {
    var p = $('tpP'), tb = $('tpT'), st = p.scrollTop, eski = p.getAttribute('data-t'), b = H.tab + (H.tab === 'vazifa' ? H.joriy : H.tab === 'qurilma' ? H.tan + H.qtab : ''); tb.textContent = '';
    TAB.forEach(function (t) { tb.appendChild(h('button', { type: 'button', role: 'tab', id: 'tpt-' + t, 'aria-selected': t === H.tab ? 'true' : 'false', tabindex: t === H.tab ? '0' : '-1', 'aria-controls': 'tpP', onclick: function () { tab(t); } }, T('tab.' + t))); });
    p.setAttribute('aria-labelledby', 'tpt-' + H.tab); p.setAttribute('data-t', b); p.textContent = ''; ({ vazifa: vazifa, qurilma: qurilma, paket: paket, jurnal: jurnalP })[H.tab](p); p.scrollTop = eski === b ? st : 0;
  }
  function nuqta(k) { return "<svg class='nq pk-" + k + "' viewBox='-12 -12 24 24' aria-hidden='true'><path class='pf' d='" + C.PF[k] + "'/></svg>"; }

  function vazifa(p) {
    var l = lab(H.joriy), n = L.L.indexOf(l);
    if (!l) {
      p.appendChild(h('div.tp-kir', {}, [h('h2', {}, T('v.royxat')), h('p', {}, T('v.royxatI', { n: Object.keys(xot.bajarildi).length }))]));
      p.appendChild(h('ol.tp-yol', {}, L.L.map(function (x, i) { var bor = xot.bajarildi[x.id]; return h('li' + (bor ? '.bor' : ''), {}, h('button', { type: 'button', onclick: function () { rejim(x.id); } }, [h('i', bor ? { svg: IK.ok } : {}, bor ? null : String(i + 1)), h('span', {}, til(x.nom)), bor ? h('small', {}, T('v.bor')) : null])); })));
      p.appendChild(h('div.tp-qator', {}, [h('button.tp-tg', { type: 'button', onclick: function () { rejim('erkin', true); } }, T('v.namuna')), h('button.tp-tg', { type: 'button', onclick: function () { ozgar(function () { sim.tartib.slice().forEach(function (i) { sim.ochir(i); }); return null; }); H.tan = null; chizPanel(); } }, T('v.tozala'))])); return;
    }
    var x = H.xulosa || [], tay = x.length && x.every(function (r) { return r.ok; });
    p.appendChild(h('button.tp-orqa', { type: 'button', onclick: function () { rejim('erkin'); } }, [h('i', { svg: IK.chap }), T('v.hamma')]));
    p.appendChild(h('div.tp-kir', {}, [h('h2', {}, [h('em', {}, String(n + 1)), til(l.nom)]), h('p', {}, til(l.vaz))]));
    if (tay) { p.appendChild(h('div.tp-tay' + (H.bayram ? '.yangi' : ''), { role: 'status' }, [h('i', { svg: IK.ok }), h('b', {}, T('v.tayyor')), n + 1 < L.L.length ? h('button.tp-asos', { type: 'button', onclick: function () { rejim(L.L[n + 1].id); } }, T('v.keyingi', { n: til(L.L[n + 1].nom) })) : h('span', {}, T('v.oxirgi'))])); }
    p.appendChild(h('ul.tp-maq', {}, l.mqs.map(function (m, i) { var r = x[i], ok = r && r.ok; return h('li' + (ok ? '.ok' : ''), {}, [h('i', ok ? { svg: IK.ok, title: T('v.bor') } : {}), h('div', {}, [h('span', {}, til(m.m)), !ok && H.sabab && r ? h('p.tp-sabab', {}, tashMatn(r)) : null])]); })));
    p.appendChild(h('div.tp-qator', {}, [h('button.' + (tay ? 'tp-tg' : 'tp-asos'), { type: 'button', id: 'tpTek', onclick: function () { H.sabab = true; maqsadlar(); var c = H.xulosa.filter(function (r) { return !r.ok; }).length; xabar(c ? T('v.qoldi', { n: c }) : T('v.tayyor'), !!c); } }, T('v.tekshir')), h('button.tp-tg', { type: 'button', onclick: function () { H.orqa.push(sim.json()); var o = H.orqa; rejim(l.id, true); H.orqa = o; asboblar(); } }, T('v.qaytadan'))]));
    p.appendChild(h('div.tp-bil', {}, [h('h3', {}, T('v.bil')), h('p', {}, til(l.bil))]));
  }

  /* ----- Qurilma ----- */
  function tanla(id, jim) { H.tan = id; sahna.tanlangan = id; sahna.yangila(); sahna.kabellar(); if (!jim) { H.tab = 'qurilma'; chizPanel(); } }
  function maydon(yorliq, qiy, saqla2, o) {
    o = o || {}; var x = h('small.xm', { role: 'alert' }), i = h('input', { type: 'text', value: qiy, placeholder: o.ph || '', 'aria-label': o.aria || yorliq, autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false', inputmode: o.im || 'text', maxlength: o.max || '40' });
    function yoz() { if (i.value.trim() === qiy) { x.textContent = ''; i.removeAttribute('aria-invalid'); return; } var e = saqla2(i.value.trim()); x.textContent = e ? xatoM(e) : ''; if (e) { i.setAttribute('aria-invalid', 'true'); } else { i.removeAttribute('aria-invalid'); qiy = i.value.trim(); setTimeout(function () { if (H.tab === 'qurilma') { qaytaChiz(); } }, 0); } }
    i.addEventListener('change', yoz); i.addEventListener('keydown', function (e) { if (e.key === 'Enter') { yoz(); } }); return h('label.tp-m' + (o.s ? '.' + o.s : ''), {}, [yorliq ? h('span', {}, yorliq) : null, i, x, o.izoh ? h('small', {}, o.izoh) : null]);
  }
  /* Fokusni yo'qotmasdan qayta chizish */
  function qaytaChiz() { var p = $('tpP'), a = document.activeElement, r = [].slice.call(p.querySelectorAll('input,select,button')), n = p.contains(a) ? a.getAttribute('aria-label') || a.textContent : null; chizPanel(); if (n && r.length) { [].slice.call(p.querySelectorAll('input,select,button')).some(function (e) { if ((e.getAttribute('aria-label') || e.textContent) === n) { e.focus({ preventScroll: true }); return true; } return false; }); } }
  function kalit(yorliq, on, fn, izoh) { return h('div.tp-kl', {}, [h('div', {}, [h('b', {}, yorliq), izoh ? h('small', {}, izoh) : null]), h('button', { type: 'button', role: 'switch', 'aria-checked': on ? 'true' : 'false', 'aria-label': yorliq, onclick: function () { var e = ozgar(function () { return fn(!on); }); if (e) { xabar(xatoM(e), true); } qaytaChiz(); } }, h('i'))]); }
  function ulanish(d, i) {
    var n = sim.narigi(d, i); return n ? h('span.tp-ul', {}, [h('span', {}, '→ ' + n.d.nom + (n.d.ul.length > 1 ? ' · ' + (n.p + 1) : '')), h('button.tp-ik', { type: 'button', title: T('p.uz'), 'aria-label': T('p.uz') + ' ' + d.nom + ' ' + (i + 1), svg: IK.uz, onclick: function () { ozgar(function () { sim.uz(d.ul[i]); return null; }); qaytaChiz(); } })]) : h('button.tp-mt', { type: 'button', 'aria-label': T('p.ula') + ' ' + d.nom + ' ' + (i + 1), onclick: function () { H.ulash = true; H.dan = { d: d.id, p: i }; ulashHol(); } }, T('p.ula'));
  }
  function qurilma(p) {
    var d = sim.q[H.tan]; if (!d) { p.appendChild(h('div.tp-bosh1', {}, [h('div', { svg: C.belgi('router') }), h('p', {}, T('p.tanlang'))])); return; }
    var n = h('input.tp-nom', { type: 'text', value: d.nom, maxlength: '14', 'aria-label': T('p.nom') }); n.addEventListener('change', function () { var e = ozgar(function () { return sim.nomla(d, n.value); }); if (e) { xabar(xatoM(e), true); n.value = d.nom; } });
    p.appendChild(h('div.tp-qb', {}, [h('div', { svg: C.belgi(d.t) }), h('div', {}, [n, h('small', {}, T('t.' + d.t))]), h('button.tp-ik', { type: 'button', title: T('p.ochir'), 'aria-label': T('p.ochir'), svg: IK.ochir, onclick: function () { ochir({ d: d.id }); } })]));
    p.appendChild(h('div.tp-seg', { role: 'tablist' }, ['sozlash', 'jadval', 'buyruq'].map(function (k) { return h('button', { type: 'button', role: 'tab', 'aria-selected': H.qtab === k ? 'true' : 'false', onclick: function () { H.qtab = k; chizPanel(); } }, T('p.' + k)); })));
    var q = h('div.tp-qi', { id: 'tpQ' }); p.appendChild(q); ({ sozlash: Y.xost(d) ? xostP : d.t === 'switch' ? switchP : routerP, jadval: jadvalChiz, buyruq: buyruqP })[H.qtab](q, d);
  }
  function xostP(q, d) {
    var f = sim.interfeyslar(d)[0]; q.appendChild(h('div.tp-kq', {}, [h('b', {}, T('p.kabel')), ulanish(d, 0)]));
    if (d.t === 'pc') { q.appendChild(h('div.tp-seg.kich', { role: 'group' }, [false, true].map(function (x) { return h('button', { type: 'button', 'aria-pressed': d.c.dhcp === x ? 'true' : 'false', onclick: function () { if (d.c.dhcp !== x) { ozgar(function () { return sim.xostSozla(d, { dhcp: x }); }); qaytaChiz(); } } }, x ? 'DHCP' : T('p.qolda')); }))); }
    if (d.c.dhcp) { var m = d.st.manzil; q.appendChild(h('dl.tp-dl', {}, [].concat.apply([], [['IPv4', f.ip ? f.ip + '/' + f.p : '...'], [T('u.shlyuz'), f.gw || '-'], ['MAC', f.mac]].map(function (x) { return [h('dt', {}, x[0]), h('dd', {}, x[1])]; })))); if (m && m.apipa) { q.appendChild(h('p.tp-ogoh', {}, T('p.apipa'))); } q.appendChild(h('button.tp-tg', { type: 'button', onclick: function () { sim.dhcpBoshla(d); sahna.yangila(); uygot(); if (!d.ul[0]) { xabar(xatoM('kabelsiz'), true); } } }, T('p.sora'))); }
    else {
      q.appendChild(h('div.tp-ikki', {}, [maydon('IPv4', d.c.ip, function (v) { var c = Y.cidr(v); return ozgar(function () { return sim.xostSozla(d, c ? { ip: c.ip, p: c.p } : { ip: v }); }); }, { ph: '192.168.1.10', im: 'decimal' }), maydon(T('u.niqob'), '/' + d.c.p, function (v) { return ozgar(function () { return sim.xostSozla(d, { p: Y.mask2p(v) }); }); }, { ph: '/24', izoh: Y.p2mask(d.c.p) })]));
      q.appendChild(maydon(T('u.shlyuz'), d.c.gw, function (v) { return ozgar(function () { return sim.xostSozla(d, { gw: v }); }); }, { ph: d.c.ip ? Y.tarmoq(d.c.ip, d.c.p).replace(/\d+$/, function (x) { return +x + 1; }) : '192.168.1.1', im: 'decimal' }));
      if (d.c.ip) { q.appendChild(h('dl.tp-dl', {}, [h('dt', {}, T('u.tarmoq')), h('dd', {}, Y.tarmoq(d.c.ip, d.c.p) + '/' + d.c.p), h('dt', {}, T('u.keng')), h('dd', {}, Y.kengIp(d.c.ip, d.c.p)), h('dt', {}, 'MAC'), h('dd', {}, f.mac)])); }
    }
    if (d.t === 'server') { dhcpP(q, d); }
  }
  function dhcpP(q, d) {
    var c = d.c.dhcpd; q.appendChild(kalit(T('p.dhcpd'), c.on, function (v) { return sim.dhcpd(d, { on: v }); }, T('p.dhcpdI')));
    c.hovuz.forEach(function (x, i) { q.appendChild(h('div.tp-el', {}, [h('code', {}, x.a + ' – ' + x.b + (x.gw ? '  gw ' + x.gw : '')), h('button.tp-ik', { type: 'button', 'aria-label': T('p.olib') + ' ' + x.a, svg: IK.yop, onclick: function () { ozgar(function () { return sim.dhcpd(d, { ochir: i }); }); qaytaChiz(); } })])); });
    q.appendChild(shakl([['a', T('p.dan'), '192.168.1.100'], ['b', T('p.gacha'), '192.168.1.150'], ['gw', T('u.shlyuz'), '192.168.1.1']], T('p.hovuz'), function (v) { return sim.dhcpd(d, { hovuz: v }); }));
  }
  /* Bir qatorli qo'shish shakli */
  function shakl(m, tugma, fn) {
    var I2 = {}, x = h('small.xm', { role: 'alert' }), f = h('form.tp-shk', { onsubmit: function (e) { e.preventDefault(); var v = {}; m.forEach(function (q) { v[q[0]] = I2[q[0]].value.trim(); }); var r = ozgar(function () { return fn(v); }); if (r) { x.textContent = xatoM(r); } else { qaytaChiz(); } } }, m.map(function (q) { I2[q[0]] = h('input', { type: 'text', placeholder: q[2], 'aria-label': tugma + ': ' + q[1], autocomplete: 'off', spellcheck: 'false', maxlength: '40' }); return h('label', {}, [h('span', {}, q[1]), I2[q[0]]]); })); f.appendChild(h('button.tp-tg', { type: 'submit' }, tugma)); f.appendChild(x); return f;
  }
  function switchP(q, d) {
    q.appendChild(kalit('STP', d.c.stp, function (v) { return sim.stp(d, v); }, T('p.stp')));
    q.appendChild(h('div.tp-pl', {}, d.c.port.map(function (r, i) {
      var tir = sim.tirik(d, i), bl = d.st.blok[i], v = r.m === 'access' ? String(r.v) : r.ruxsat ? r.ruxsat.join(',') : T('u.hammasi');
      return h('div.tp-pr' + (tir ? bl ? '.blok' : '.on' : ''), {}, [h('i', { style: r.m === 'access' && C.vlanRang(r.v) ? 'background:' + C.vlanRang(r.v) + ';color:#10160a' : null }, String(i + 1)), ulanish(d, i),
        h('select', { 'aria-label': T('u.rejim') + ' ' + (i + 1), onchange: function (e) { var m = e.target.value; ozgar(function () { return sim.switchPort(d, i, m === 'trunk' ? { m: m, ruxsat: null } : { m: m }); }); qaytaChiz(); } }, ['access', 'trunk'].map(function (m) { return h('option', { value: m, selected: r.m === m }, m); })),
        maydon('', v, function (z) { if (r.m === 'access') { return ozgar(function () { return sim.switchPort(d, i, { v: +z }); }); } var a = !z || z === T('u.hammasi') || /^all$/i.test(z) ? null : z.split(/[\s,]+/).map(Number); return ozgar(function () { return sim.switchPort(d, i, { ruxsat: a }); }); }, { aria: 'VLAN ' + T('u.port') + ' ' + (i + 1), s: 'qisqa' }), bl ? h('small.tp-ogoh', {}, T('p.stpYop')) : null]);
    })));
    q.appendChild(h('div.tp-chp', {}, [h('b', {}, 'VLAN')].concat(Object.keys(d.c.vlan).map(function (v) { return h('span', { style: C.vlanRang(+v) ? '--c:' + C.vlanRang(+v) : null }, [v + ' ' + d.c.vlan[v], +v !== 1 ? h('button', { type: 'button', 'aria-label': T('p.olib') + ' VLAN ' + v, svg: IK.yop, onclick: function () { ozgar(function () { return sim.vlan(d, +v, null, true); }); qaytaChiz(); } }) : null]); }))));
    q.appendChild(shakl([['v', T('u.raqam'), '10'], ['n', T('u.nom'), 'IT']], T('p.vlanQ'), function (v) { return sim.vlan(d, +v.v, v.n); }));
  }
  function routerP(q, d) {
    q.appendChild(h('div.tp-pl', {}, d.c.port.map(function (r, i) {
      return h('div.tp-rr' + (sim.tirik(d, i) ? '.on' : ''), {}, [h('div', {}, [h('i', {}, String(i + 1)), ulanish(d, i), h('button.tp-hl', { type: 'button', 'aria-pressed': r.up ? 'true' : 'false', 'aria-label': T('u.port') + ' ' + (i + 1) + ': ' + (r.up ? 'up' : 'down'), onclick: function () { ozgar(function () { return sim.routerPort(d, i, { up: !r.up }); }); qaytaChiz(); } }, r.up ? 'up' : 'down')]),
        maydon('', r.ip ? r.ip + '/' + r.p : '', function (z) { if (!z) { return ozgar(function () { return sim.routerPort(d, i, { ip: '' }); }); } var c = Y.cidr(z); return c ? ozgar(function () { return sim.routerPort(d, i, { ip: c.ip, p: c.p }); }) : 'cidr'; }, { ph: '10.0.0.1/24', aria: 'IPv4 ' + T('u.port') + ' ' + (i + 1) })
      ].concat(r.sub.map(function (b) { return h('div.tp-el', {}, [h('code', {}, 'VLAN ' + b.v + '  ' + b.ip + '/' + b.p), h('button.tp-ik', { type: 'button', 'aria-label': T('p.olib') + ' VLAN ' + b.v, svg: IK.yop, onclick: function () { ozgar(function () { return sim.routerPort(d, i, { ip: '' }, b.v); }); qaytaChiz(); } })]); })));
    })));
    q.appendChild(h('details.tp-det', { open: H.subOch, ontoggle: function (e) { H.subOch = e.target.open; } }, [h('summary', {}, T('p.sub')), shakl([['p', T('u.port'), '1'], ['v', 'VLAN', '10'], ['ip', 'IPv4', '10.0.10.1/24']], T('p.qosh'), function (v) { var c = Y.cidr(v.ip); return !c ? 'cidr' : sim.routerPort(d, +v.p - 1, { ip: c.ip, p: c.p }, +v.v || -1); })]));
    q.appendChild(h('h3', {}, T('p.statik'))); d.c.yol.forEach(function (r) { q.appendChild(h('div.tp-el', {}, [h('code', {}, r.net + '/' + r.p + ' → ' + r.via), h('button.tp-ik', { type: 'button', 'aria-label': T('p.olib') + ' ' + r.net + '/' + r.p, svg: IK.yop, onclick: function () { ozgar(function () { return sim.yolOchir(d, r.net, r.p, r.via); }); qaytaChiz(); } })])); });
    q.appendChild(shakl([['n', T('u.tarmoq'), '10.0.2.0/24'], ['v', T('u.orqali'), '10.0.12.2']], T('p.yolQ'), function (v) { var c = Y.cidr(v.n); return c ? sim.yolQosh(d, c.ip, c.p, v.v) : 'yol-yaroqsiz'; }));
    q.appendChild(kalit('RIP', d.c.rip, function (v) { return sim.rip(d, v); }, T('p.rip'))); dhcpP(q, d);
  }

  /* ----- Jonli jadvallar ----- */
  function jadvalT(nomi, bosh, qat, bosh2) { return h('section.tp-jd', {}, [h('h3', {}, nomi), qat.length ? h('table', {}, [h('thead', {}, h('tr', {}, bosh.map(function (b) { return h('th', {}, b); }))), h('tbody', {}, qat.map(function (r) { return h('tr', {}, r.map(function (x) { return h('td', {}, String(x)); })); }))]) : h('p', {}, bosh2 || T('p.bosh'))]); }
  function jadvalChiz(q, d) {
    q = q || $('tpQ'); d = d || sim.q[H.tan]; if (!q || !d) { return; } var n = [], s = d.st;
    if (d.t === 'switch') { n.push(jadvalT(T('p.macJ'), ['MAC', 'VLAN', T('u.port')], Object.keys(s.mac).map(function (k) { return [k.split('|')[1], k.split('|')[0], s.mac[k].port + 1]; }), T('p.macB'))); }
    else {
      n.push(jadvalT(T('p.arpJ'), ['IPv4', 'MAC'], Object.keys(s.arp).map(function (k) { return [k, s.arp[k].mac]; }), T('p.arpB')));
      n.push(jadvalT(T('p.yolJ'), ['', T('u.tarmoq'), T('u.orqali'), T('u.port')], sim.jadval(d).map(function (r) { return [r.tur, r.net + '/' + r.p, r.via || '—', (r.f.port + 1) + (r.f.v ? '.' + r.f.v : '') + (r.tur === 'R' ? ' (' + r.m + ')' : '')]; }), T('p.yolB')));
      if (d.t === 'router') { n.push(h('p.tp-iz', {}, T('b.rtur'))); } if (d.c.dhcpd && (d.c.dhcpd.on || Object.keys(s.ijara).length)) { n.push(jadvalT(T('p.ijara'), ['MAC', 'IPv4'], Object.keys(s.ijara).map(function (k) { return [k, s.ijara[k].ip]; }))); }
    }
    var m = n.map(function (x) { return x.textContent; }).join('|') + I.lang(); if (q.getAttribute('data-m') === m) { return; } q.setAttribute('data-m', m); q.textContent = ''; n.forEach(function (x) { q.appendChild(x); });
    q.appendChild(h('button.tp-tg', { type: 'button', onclick: function () { sim.tozala(d); jadvalChiz(); keyin(); } }, T('p.tozala')));
  }

  /* ----- Buyruq oynasi ----- */
  var TEZ = { pc: ['ipconfig', 'ping ', 'tracert ', 'arp -a', 'help'], server: ['ipconfig', 'dhcp', 'ping ', 'arp -a', 'help'], 'switch': ['show mac', 'show vlan', 'show port', 'help'], router: ['show route', 'show port', 'ping ', 'show arp', 'help'] };
  function buyruqP(q, d) {
    var t = H.tarix[d.id] = H.tarix[d.id] || [], n = t.length, i = h('input', { type: 'text', 'aria-label': T('p.buyruqK'), placeholder: 'help', autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false', enterkeyhint: 'send', maxlength: '200' });
    function yur() { var s = i.value.trim(), o = H.oyna[d.id] = H.oyna[d.id] || [], r, old; if (!s) { return; } i.value = ''; t.push(s); n = t.length; o.push({ m: d.nom + '> ' + s, b: 1 }); old = sim.json(); r = B.bajar(sim, d, s, T); if (r.tozala) { H.oyna[d.id] = []; } r.q.forEach(function (m) { H.oyna[d.id].push({ m: m, x: r.xato }); }); if (r.ses) { H.ses[r.ses.id] = d.id; } if (r.oz && JSON.stringify(old) !== JSON.stringify(sim.json())) { H.orqa.push(old); H.olga = []; H.sabab = false; boronOchir(); sahna.chiz(sim); } keyin(); uygot(); oynaChiz(d.id); }
    i.addEventListener('keydown', function (e) { if (e.key === 'Enter') { yur(); } else if (e.key === 'ArrowUp' && n > 0) { e.preventDefault(); i.value = t[--n]; } else if (e.key === 'ArrowDown') { e.preventDefault(); n = Math.min(t.length, n + 1); i.value = t[n] || ''; } });
    q.appendChild(h('div.tp-ter', {}, [h('pre', { id: 'tpO', tabindex: '0', 'aria-live': 'polite' }), h('div.tp-kr', {}, [h('span', {}, d.nom + '>'), i, h('button.tp-ik', { type: 'button', 'aria-label': T('p.yubor'), svg: IK.yur, onclick: yur })])])); q.appendChild(h('div.tp-tez', {}, TEZ[d.t].map(function (c) { return h('button', { type: 'button', onclick: function () { i.value = c; if (/ $/.test(c)) { i.focus(); } else { yur(); } } }, c.trim()); }))); oynaChiz(d.id);
  }
  function oynaChiz(id) { var o = $('tpO'), a = H.oyna[id] || []; if (!o) { return; } if (a.length > 300) { a.splice(0, a.length - 300); } o.textContent = ''; if (!a.length) { a = [{ m: T('b.salom') }]; } a.forEach(function (x) { o.appendChild(h('span' + (x.b ? '.b' : x.x ? '.x' : ''), {}, x.m + '\n')); }); o.scrollTop = 1e6; }

  /* ----- Paket: qatlamlar ----- */
  function kadrQisqa(f) { var d = f.d; return f.tur === 'arp' ? (d.op === 'soraydi' ? 'ARP ?' : 'ARP !') : d.icmp ? (d.icmp.x ? 'ICMP ×' : d.icmp.tur === 'soraydi' ? 'PING ' + d.icmp.seq : 'PONG ' + d.icmp.seq) : d.dhcp ? d.dhcp.op : 'RIP'; }
  function paket(p) {
    var K = H.kadr; if (!K) { p.appendChild(h('div.tp-bosh1', {}, [h('div.tp-belgilar', {}, ['arp', 'icmp', 'dhcp', 'rip', 'xato'].map(function (k) { return h('span', {}, [h('i', { svg: nuqta(k) }), T('s.' + k)]); })), h('p', {}, T('i.tanlang'))])); return; }
    var f = K.f, d = f.d, tur = C.turi(f), o = f.oldin, q = [], ich = null, kalit2 = f.tur === 'arp' ? 'arp.' + d.op : d.icmp ? 'icmp.' + (d.icmp.x ? 'x' : d.icmp.tur) : d.dhcp ? 'dhcp.' + d.dhcp.op : 'rip';
    function qator(n, v, es) { return h('div' + (es !== undefined && es !== null && String(es) !== String(v) ? '.oz' : ''), {}, [h('dt', {}, n), h('dd', {}, [es !== undefined && es !== null && String(es) !== String(v) ? h('s', {}, String(es)) : null, String(v)])]); }
    function qat(s, nomi, izoh, r, i2) { return h('section.tp-qat.' + s, {}, [h('header', {}, [h('b', {}, nomi), h('small', {}, izoh)]), h('dl', {}, r), i2]); }
    p.appendChild(h('div.tp-pb', {}, [h('i', { svg: nuqta(tur) }), h('div', {}, [h('b', {}, kadrQisqa(f)), h('small', {}, (K.dan ? sim_nom(K.dan) + ' → ' + sim_nom(K.ga) : ''))])])); p.appendChild(h('p.tp-tush', {}, T('i.' + kalit2, f.tur === 'arp' ? { a: d.sip, b: d.tip, m: d.smac } : d.dhcp ? { ip: d.dhcp.ip || '', s: d.dhcp.server || '' } : { a: d.src, b: d.dst, asl: d.icmp ? d.icmp.asl : '', n: d.icmp && d.icmp.x ? T('n.' + ({ ttl: 'ttl-tugadi', tarmoq: 'tarmoq', xost: 'xost' })[d.icmp.x], { ip: d.icmp.asl }) : '' })));
    if (d.icmp) { ich = qat('q4', 'ICMP', T('i.q3'), [qator(T('i.tur'), T('i.t.' + (d.icmp.x || d.icmp.tur))), qator('ID / SEQ', d.icmp.id + ' / ' + d.icmp.seq)]); }
    if (d.dhcp) { ich = qat('q4', 'UDP ' + d.udp.sp + ' → ' + d.udp.dp, T('i.q4'), [], qat('q7', 'DHCP', T('i.q7'), [qator(T('i.tur'), d.dhcp.op), d.dhcp.ip ? qator(T('i.beradi'), d.dhcp.ip + (d.dhcp.p ? '/' + d.dhcp.p : '')) : null, d.dhcp.gw ? qator(T('u.shlyuz'), d.dhcp.gw) : null, d.dhcp.server ? qator(T('t.server'), d.dhcp.server) : null, qator(T('i.mijoz'), d.dhcp.mac)])); }
    if (d.rip) { ich = qat('q4', 'UDP 520', T('i.q4'), [], qat('q7', 'RIP', T('i.q7'), d.rip.slice(0, 12).map(function (r) { return qator(r.net + '/' + r.p, r.m >= 16 ? '16 (∞)' : r.m); }))); }
    if (f.tur === 'arp') { ich = qat('q3', 'ARP', T('i.q23'), [qator(T('i.tur'), T('i.t.' + d.op)), qator(T('i.soragan'), d.sip), qator('MAC', d.smac), qator(T('i.kimni'), d.tip), qator('MAC', d.op === 'soraydi' ? '?' : d.tmac)]); }
    else { ich = qat('q3', 'IPv4', T('i.q3'), [qator(T('i.manba'), d.src), qator(T('i.nishon'), d.dst), qator('TTL', d.ttl, o && o.ttl)], ich); }
    p.appendChild(qat('q2', 'Ethernet', T('i.q2'), [qator(T('i.manba'), f.src, o && o.src), qator(T('i.nishon'), f.dst === Y.KENG ? f.dst + ' (' + T('i.hammaga') + ')' : f.dst || '?', o && f.dst ? o.dst : null), f.teg !== null && f.teg !== undefined ? qator('VLAN 802.1Q', f.teg, o ? (o.teg === null ? '—' : o.teg) : null) : o && o.teg !== null ? qator('VLAN 802.1Q', '—', o.teg) : null], ich)); if (p.querySelector('.oz')) { p.appendChild(h('p.tp-iz', {}, T('i.ozgardi'))); }
  }
  function kadrOch(f, y) { H.kadr = { f: f, dan: y && y.dan, ga: y && y.ga }; H.tab = 'paket'; chizPanel(); }

  /* ----- Jurnal ----- */
  function jurnalP(p) { p.appendChild(h('div.tp-jb', {}, [h('div.tp-seg.kich', { role: 'group' }, [false, true].map(function (x) { return h('button', { type: 'button', 'aria-pressed': H.jhamma === x ? 'true' : 'false', onclick: function () { H.jhamma = x; chizPanel(); } }, T(x ? 'j.hamma' : 'j.muhim')); })), h('button.tp-ik', { type: 'button', title: T('j.tozala'), 'aria-label': T('j.tozala'), svg: IK.ochir, onclick: function () { H.jur = []; jurnalChiz(); } })])); p.appendChild(h('ol.tp-jur', { id: 'tpJ' })); jurnalChiz(); }
  function jurnalM(e) { var v = e.v; if (e.k === 'tashladi') { return T('j.tashladi', { n: T('n.' + v.nega, v.v) }); } if (e.k === 'yubordi') { return T('j.yubordi', { ga: v.ga, n: e.f ? kadrQisqa(e.f) : '' }); } return T('j.' + e.k, v); }
  function jurnalChiz() {
    var o = $('tpJ'); if (!o) { return; } var a = H.jur.filter(function (e) { return H.jhamma || e.m >= 0; }).slice(-120).reverse(); o.textContent = ''; if (!a.length) { o.appendChild(h('li.bosh', {}, T('j.bosh'))); }
    a.forEach(function (e) { o.appendChild(h('li.d' + (e.m < 0 ? 0 : e.m), {}, h(e.f ? 'button' : 'div', e.f ? { type: 'button', onclick: function () { kadrOch(e.f, null); } } : {}, [h('time', {}, vaqt(e.t)), h('i', e.f ? { svg: nuqta(C.turi(e.f)) } : {}), h('span', {}, [h('b', {}, nom(e.d) + ' '), jurnalM(e)])]))); });
  }

  /* ---------- Sahna bilan ishlash ---------- */
  function qoshQ(t, x, y) { var d = null; if (x == null) { var m = sahna.markaz(), n = 0; x = m.x; y = m.y; while (sim.tartib.some(function (i) { var q = sim.q[i]; return Math.abs(q.x - x) < 90 && Math.abs(q.y - y) < 90; }) && n++ < 40) { x = m.x + Math.cos(n * 1.3) * 34 * (n + 2); y = m.y + Math.sin(n * 1.3) * 24 * (n + 2); } } ozgar(function () { d = sim.qosh(t, { x: Math.round(x / 10) * 10, y: Math.round(y / 10) * 10 }); return null; }); if (!d) { xabar(xatoM('chek'), true); return; } ulashYop(); tanla(d.id); }
  function ochir(n) { ozgar(function () { if (n.d) { sim.ochir(n.d); } else { sim.uz(n.k); } return null; }); H.tan = null; sahna.tanlangan = null; popYop(); sahna.chiz(sim); chizPanel(); }
  function ulashYop() { H.ulash = false; H.dan = null; popYop(); if (sahna) { sahna.ipYoq(); } ulashHol(); }
  function ulashHol() { var t = $('tpI'); $('tpKab').setAttribute('aria-pressed', H.ulash ? 'true' : 'false'); $('tpS').classList.toggle('ulash', H.ulash); t.hidden = !H.ulash; t.textContent = H.ulash ? H.dan ? T('k.ikkinchi', { d: nom(H.dan.d) + (sim.q[H.dan.d].ul.length > 1 ? ' · ' + (H.dan.p + 1) : '') }) : T('k.birinchi') : ''; if (sahna && H.dan) { sahna.ipBoshi = H.dan.d; } }
  function portTanla(id, fn) {
    var d = sim.q[id], b = sim.bosh(d); if (b < 0) { xabar(xatoM('port-qolmadi'), true); return; } if (d.ul.length === 1) { fn(0); return; }
    pop(id, [h('b', {}, T('k.port', { d: d.nom })), h('div.tp-pt', {}, d.ul.map(function (k, i) { return h('button', { type: 'button', disabled: !!k, onclick: function () { popYop(); fn(i); } }, String(i + 1)); }))]);
  }
  function ulaBos(id) { if (!H.dan) { portTanla(id, function (p) { H.dan = { d: id, p: p }; ulashHol(); }); } else if (H.dan.d === id) { H.dan = null; sahna.ipYoq(); ulashHol(); } else { portTanla(id, function (p) { ula(H.dan.d, H.dan.p, id, p); ulashYop(); }); } }
  function ula(a, pa, b, pb) { var e = ozgar(function () { return sim.ula(a, pa, b, pb); }); if (e) { xabar(xatoM(e), true); } else { chizPanel(); } }
  function pop(id, ich, x, y) { var p = $('tpPop'), s = $('tpS').getBoundingClientRect(), d = sim.q[id], j = d ? sahna.ekranda(d.x, d.y) : { x: x, y: y }; p.textContent = ''; ich.forEach(function (q) { p.appendChild(q); }); p.hidden = false; var w = p.offsetWidth, hh = p.offsetHeight; p.style.left = Math.max(8, Math.min(s.width - w - 8, j.x - w / 2)) + 'px'; var ost = j.y + (d ? 46 * sahna.k.z * (sahna.dk || 1) : 14), ust = j.y - (d ? 52 * sahna.k.z * (sahna.dk || 1) : 18) - hh; p.style.top = Math.max(8, ost + hh > s.height - 8 && ust > 8 ? ust : Math.min(s.height - hh - 8, ost)) + 'px';
    p.style.pointerEvents = 'none'; clearTimeout(pop.t); pop.t = setTimeout(function () { p.style.pointerEvents = ''; }, 320);   // menyuni ochgan bosish uning tugmasiga tushib qolmasin
    var b = p.querySelector('button:not([disabled])'); if (b) { b.focus({ preventScroll: true }); } }
  /* Telefonda panel sahnadan pastda: bosilgan narsa yonida qisqa menyu chiqadi va panelga olib boradi */
  function tor() { return window.innerWidth <= 960; }
  function panelga() { popYop(); document.querySelector('.tp-yon').scrollIntoView({ behavior: sahna.kam ? 'auto' : 'smooth', block: 'start' }); }
  function popYop() { $('tpPop').hidden = true; }
  function kabelNomi(k) { return sim.q[k.a].nom + ' ' + (k.pa + 1) + ' — ' + sim.q[k.b].nom + ' ' + (k.pb + 1); }

  /* Router ostidagi yozuv: port raqami va manzili */
  function routerIp(d) { var q = []; d.c.port.forEach(function (r, i) { if (r.ip) { q.push((i + 1) + ': ' + r.ip); } r.sub.forEach(function (b) { q.push((i + 1) + '.' + b.v + ': ' + b.ip); }); }); if (q.length > 4) { q = q.slice(0, 3).concat('…'); } if (d.c.rip) { q.push('RIP'); } return q.join('\n'); }
  var boshlagich = null;
  var qayta = {
    toliq: function () { return document.documentElement.classList.contains('tp-toliq'); }, kabelda: function () { return H.ulash; }, kamera: function () { popYop(); if (sahna && sahna.sim) { sahna.yangila(); } }, kabelNomi: kabelNomi, kadrQisqa: kadrQisqa,
    kadrNomi: function (y) { return kadrQisqa(y.kadr) + ' ' + nom(y.dan) + ' → ' + nom(y.ga); },
    yorliq: function (d) { var m = sim.manzil(d), f = sim.interfeyslar(d)[0], ip, hol = ''; if (Y.xost(d)) { ip = m ? m + '/' + f.p : d.c.dhcp ? 'DHCP…' : T('k.manzilsiz'); hol = !m ? 'yoq' : d.st.manzil && d.st.manzil.apipa && d.c.dhcp ? 'xato' : ''; } else { ip = d.t === 'router' ? routerIp(d) : (d.c.stp && sahna.k.z >= .62 ? 'STP' : ''); } return { ip: ip, hol: hol, aria: T('t.' + d.t) + ' ' + d.nom + (m ? ', ' + m : '') }; },
    bos: function (id) { if (H.ulash) { ulaBos(id); } else { popYop(); tanla(id); if (tor()) { pop(id, [h('b', {}, nom(id)), h('div.tp-men', {}, ['sozlash', 'jadval', 'buyruq'].map(function (k) { return h('button', { type: 'button', onclick: function () { H.qtab = k; chizPanel(); panelga(); } }, T('p.' + k)); }))]); } } }, bosh: function () { popYop(); if (H.ulash) { ulashYop(); } else if (H.tan) { tanla(null, true); if (H.tab === 'qurilma') { chizPanel(); } } },
    kabelBos: function (id, e) { var k = sim.k[id], r = $('tpS').getBoundingClientRect(), K = sahna.K[id], m = K.y.nuq(.5), j = e ? { x: e.clientX - r.left, y: e.clientY - r.top } : sahna.ekranda(m.x, m.y); H.tan = id; sahna.tanlangan = id; sahna.kabellar(); sahna.yangila(); pop(null, [h('b', {}, kabelNomi(k)), h('button.tp-tg', { type: 'button', onclick: function () { ochir({ k: id }); } }, T('p.uz'))], j.x, j.y); },
    kadr: function (id) { var y = sim.yolda[id]; if (!y) { return; } H.yur = false; H.qadam = null; transport(); sahna.kadrTanla(id); kadrOch(y.kadr, y); if (tor()) { var K = sahna.K[y.k], P = sahna.P[id], m = K && P && K.y.nuq(P.u), j; if (m) { j = sahna.ekranda(m.x, m.y); pop(null, [h('b', {}, kadrQisqa(y.kadr)), h('div.tp-men', {}, h('button', { type: 'button', onclick: panelga }, T('k.qatlam')))], j.x, j.y + 14); } } },
    surishBoshi: function () { boshlagich = sim.json(); popYop(); }, surishOxiri: function () { if (boshlagich && JSON.stringify(boshlagich) !== JSON.stringify(sim.json())) { H.orqa.push(boshlagich); H.olga = []; saqla(); asboblar(); } boshlagich = null; },
    sudrabUla: function (a, b) { ula(a, H.dan && H.dan.d === a ? H.dan.p : null, b, null); ulashYop(); }, ochir: ochir
  };

  /* ---------- Asboblar, transport, tezkor ping ---------- */
  function asboblar() { $('tpOrq').disabled = !H.orqa.length; $('tpOlg').disabled = !H.olga.length; }
  function transport() { var b = $('tpYur'); b.innerHTML = H.yur ? IK.tur : IK.yur; b.setAttribute('aria-label', T(H.yur ? 'k.pauza' : 'k.yur')); b.title = T(H.yur ? 'k.pauza' : 'k.yur'); $('ilova').classList.toggle('pauza', !H.yur); [].forEach.call($('tpTz').children, function (x) { x.setAttribute('aria-pressed', +x.value === H.tez ? 'true' : 'false'); }); }
  function tanlovlar() {
    var a = $('tpA'), b = $('tpG'), va = a.value, vb = b.value, q = sim.tartib.map(function (i) { return sim.q[i]; }).filter(function (d) { return d.t !== 'switch'; }), m = q.map(function (d) { return d.id + d.nom; }).join(); if (a.getAttribute('data-m') === m) { return; } a.setAttribute('data-m', m);
    [a, b].forEach(function (s) { s.textContent = ''; q.forEach(function (d) { s.appendChild(h('option', { value: d.id }, d.nom)); }); }); var x = q.filter(Y.xost); a.value = sim.q[va] ? va : x[0] ? x[0].id : ''; b.value = sim.q[vb] && vb !== a.value ? vb : x.length > 1 ? x[x.length - 1].id : ''; $('tpPing').disabled = $('tpIz').disabled = q.length < 2;
  }
  function natija(m, s) { var n = $('tpN'); n.textContent = m || ''; n.className = 'tp-nat' + (s ? ' ' + s : ''); }
  function tezPing(tur) {
    var a = sim.q[$('tpA').value], b = sim.q[$('tpG').value], ip; if (!a || !b) { return; } if (a === b) { natija(T('k.ozi'), 'xato'); return; } ip = sim.manzil(b); if (!ip) { natija(T('x.nishon-ipsiz', { d: b.nom }), 'xato'); return; }
    if (!H.yur) { H.yur = true; transport(); } var s = sim[tur](a.id, ip, { n: 1 }); H.tez1 = { s: s, a: a.id, b: b.id }; natija(T('k.ketdi', { a: a.nom, b: b.nom })); uygot();
  }
  function tezNatija(s) {
    var z = H.tez1, r = s.natija[s.natija.length - 1], a = nom(z.a), b = nom(z.b); if (s.tur === 'iz') { natija(a + ' → ' + s.natija.map(function (q) { return q.x === 'vaqt' ? '*' : egasi(q.dan) || q.dan || '*'; }).join(' → ') + (r.ok ? '' : ' ✕'), r.ok ? 'ok' : 'xato'); return; }
    if (r.ok) { natija(T('k.keldi', { a: b, ms: r.ms, ttl: r.ttl }), 'ok'); return; } var t = Y.tashxis(sim.json(), z.a, z.b); natija(t.ok ? T('k.endiBor') : tashMatn(t), t.ok ? 'ok' : 'xato');
  }
  function egasi(ip) { var n = ''; sim.tartib.some(function (i) { if (sim.interfeyslar(sim.q[i]).some(function (f) { return f.ip === ip; })) { n = sim.q[i].nom; return true; } return false; }); return n; }

  /* ---------- Ulashish: havola va fayl ---------- */
  function b64(u) { var s = '', i; for (i = 0; i < u.length; i++) { s += String.fromCharCode(u[i]); } return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); }
  function b64o(s) { s = atob(s.replace(/-/g, '+').replace(/_/g, '/')); var u = new Uint8Array(s.length), i; for (i = 0; i < s.length; i++) { u[i] = s.charCodeAt(i); } return u; }
  async function oqim(u, sinf) { var r = new Blob([u]).stream().pipeThrough(new sinf('deflate-raw')).getReader(), q = [], n = 0, x; while (!(x = await r.read()).done) { n += x.value.length; if (n > 400000) { r.cancel(); throw new Error('katta'); } q.push(x.value); } return new Uint8Array(await new Blob(q).arrayBuffer()); }
  async function havola() { var u = new TextEncoder().encode(JSON.stringify(sim.json())), k = '0'; if (window.CompressionStream) { u = await oqim(u, CompressionStream); k = '1'; } return location.origin + location.pathname + '#t' + k + '=' + b64(u); }
  async function havoladan() { var m = /^#t([01])=([\w-]{8,200000})$/.exec(location.hash), u; if (!m) { return null; } try { u = b64o(m[2]); if (m[1] === '1') { u = await oqim(u, DecompressionStream); } var j = JSON.parse(new TextDecoder().decode(u)); new Y.Sim(j); return j; } catch (e) { return false; } }
  function begona(j) { if (sim) { saqlaHozir(); } var old = xot.erkin; new Y.Sim(j); H.joriy = 'erkin'; H.belgi = {}; H.tan = null; H.oyna = {}; H.orqa = old ? [old] : []; H.olga = []; yukla(j, { sigdir: true }); H.tab = 'vazifa'; chizPanel(); }
  function ulashMenyu() {
    var r = $('tpUl').getBoundingClientRect(), s = $('tpS').getBoundingClientRect(); if (!$('tpPop').hidden) { popYop(); return; }
    pop(null, [h('b', {}, T('k.ulash')), h('div.tp-men', {}, [h('button', { type: 'button', onclick: function () { havola().then(function (u) {
      /* Saytdagi nusxa himoyasi (himoya.js) foydalanuvchining o'z yozuv maydoniga ruxsat beradi; havola ham talabaning o'z ishi, shuning uchun u maydonda ko'rsatiladi */
      var i = h('input.tp-hav', { type: 'text', value: u, 'aria-label': T('k.havola') }), b = h('b', {}, T('k.havolaQ')); pop(null, [b, i], r.left - s.left, 0); i.focus(); i.select();
      if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(u).then(function () { b.textContent = T('k.nusxa'); xabar(T('k.nusxa')); }, function () { /* maydonning o'zidan olinadi */ }); } }); } }, T('k.havola')), h('button', { type: 'button', onclick: function () { var a = h('a', { href: URL.createObjectURL(new Blob([JSON.stringify(sim.json(), null, 1)], { type: 'application/json' })), download: (H.joriy === 'erkin' ? 'tarmoq' : 'tarmoq-' + H.joriy) + '.json' }); document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1000); popYop(); xabar(T('k.saqlandi')); } }, T('k.fayl')), h('button', { type: 'button', onclick: function () { popYop(); $('tpF').click(); } }, T('k.och'))])], r.left - s.left + r.width / 2, 0);
  }

  /* ---------- Boshlash ---------- */
  function skelet() {
    var i = $('ilova'); function tg(id, ikon, k, fn, o) { var b = h('button.tp-ab', { type: 'button', id: id, svg: ikon, onclick: fn, 'data-n': k, 'aria-pressed': o && o.bos ? 'false' : null }); return b; }
    var pal = h('div.tp-pal', { role: 'group' }, ['pc', 'server', 'switch', 'router'].map(function (t) { var b = h('button.tp-q', { type: 'button', 'data-q': t }, [h('span', { svg: C.belgi(t) }), h('em', { 'data-m': 'k.q.' + t })]); sudra(b, t); return b; }).concat(h('button.tp-q', { type: 'button', id: 'tpKab', 'aria-pressed': 'false', onclick: function () { if (H.ulash) { ulashYop(); } else { H.ulash = true; H.dan = null; popYop(); ulashHol(); } } }, [h('span.kabik', { svg: IK.kabel }), h('em', { 'data-m': 'k.kabel' })])));
    var ust = h('div.tp-ust', {}, [pal, h('div.tp-as', {}, [tg('tpOrq', IK.orqa, 'k.orqaga', function () { qaytar(H.orqa, H.olga); }), tg('tpOlg', IK.olga, 'k.oldinga', function () { qaytar(H.olga, H.orqa); }), tg('tpK1', IK.ayir, 'k.kichik', function () { sahna.kattalash(.8); }), tg('tpK2', IK.ort, 'k.katta', function () { sahna.kattalash(1.25); }), tg('tpK3', IK.sig, 'k.sigdir', function () { sahna.sigdir(); }), tg('tpUl', IK.ulash, 'k.ulash', ulashMenyu), tg('tpTq', IK.toliq, 'k.toliq', function () { var on = document.documentElement.classList.toggle('tp-toliq'); $('tpTq').setAttribute('aria-pressed', on ? 'true' : 'false'); setTimeout(function () { sahna.sigdir(); }, 60); }, { bos: 1 })])]);
    var sq = h('div.tp-sahna', { id: 'tpS' }, [h('p.tp-ish', { id: 'tpI', hidden: true, role: 'status' }), h('div.tp-pop', { id: 'tpPop', hidden: true, role: 'dialog' }), h('div.tp-xabar', { id: 'tpX', role: 'status', 'aria-live': 'polite' })]);
    var past = h('div.tp-past', {}, [h('div.tp-tr', {}, [h('button.tp-yur', { type: 'button', id: 'tpYur', onclick: function () { H.yur = !H.yur; H.qadam = null; transport(); uygot(); } }), tg('tpQd', IK.qadam, 'k.qadam', qadam), tg('tpOt', IK.oldin, 'k.otkaz', otkaz), h('div.tp-seg.kich', { id: 'tpTz', role: 'group', 'data-n': 'k.tezlik' }, [.5, 1, 2, 4].map(function (v) { return h('button', { type: 'button', value: String(v), onclick: function () { H.tez = v; transport(); } }, String(v).replace('0.5', '½') + '×'); })), h('output', { id: 'tpV' }, '0.00 s')]),
      h('div.tp-pg', {}, [h('select', { id: 'tpA', 'data-n': 'k.kimdan' }), h('span', { 'aria-hidden': 'true' }, '→'), h('select', { id: 'tpG', 'data-n': 'k.kimga' }), h('button.tp-asos', { type: 'button', id: 'tpPing', onclick: function () { tezPing('ping'); } }, 'Ping'), h('button.tp-tg', { type: 'button', id: 'tpIz', onclick: function () { tezPing('iz'); }, 'data-n': 'k.izNom' }, 'Trace')]), h('div.tp-boron', { id: 'tpB', hidden: true, role: 'alert' }, [h('b', { 'data-m': 'k.boron' }), h('span', { 'data-m': 'k.boronI' })]), h('p.tp-nat', { id: 'tpN', role: 'status' })]);
    var f = h('input', { type: 'file', id: 'tpF', accept: '.json,application/json', hidden: true, onchange: function () { var x = f.files[0]; f.value = ''; if (!x) { return; } if (x.size > 500000) { xabar(T('k.faylXato'), true); return; } x.text().then(function (t) { begona(JSON.parse(t)); xabar(T('k.ochildi')); }).catch(function () { xabar(T('k.faylXato'), true); }); } });
    i.textContent = ''; [ust, sq, past, h('div.tp-yon', {}, [h('div.tp-tab', { id: 'tpT', role: 'tablist' }), h('div.tp-panel', { id: 'tpP', role: 'tabpanel', tabindex: '0' })]), f].forEach(function (x) { i.appendChild(x); });
    $('tpT').addEventListener('keydown', function (e) { var n = TAB.indexOf(H.tab) + (e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0); if (/Arrow(L|R)/.test(e.key)) { tab(TAB[(n + 4) % 4]); $('tpt-' + H.tab).focus(); } });
    sahna = new C.Sahna(sq, qayta);
    document.addEventListener('keydown', function (e) {
      var yoz = /INPUT|TEXTAREA|SELECT/.test((e.target.tagName || '')), M = e.ctrlKey || e.metaKey;
      if (e.key === 'Escape') { if (H.ulash || !$('tpPop').hidden) { ulashYop(); } else if (qayta.toliq()) { $('tpTq').click(); } return; }
      if (yoz) { return; } if (M && e.key.toLowerCase() === 'z') { e.preventDefault(); if (e.shiftKey) { qaytar(H.olga, H.orqa); } else { qaytar(H.orqa, H.olga); } } else if (M && e.key.toLowerCase() === 'y') { e.preventDefault(); qaytar(H.olga, H.orqa); }
    });
  }
  /* Palitradan sahnaga sudrash; oddiy bosish o'rtaga qo'yadi */
  function sudra(b, t) {
    var s = null; b.addEventListener('pointerdown', function (e) { if (e.button) { return; } s = { x: e.clientX, y: e.clientY, a: null }; b.setPointerCapture(e.pointerId); });
    b.addEventListener('pointermove', function (e) { if (!s) { return; } if (!s.a && Math.hypot(e.clientX - s.x, e.clientY - s.y) > 9) { s.a = h('div.tp-arvoh', { svg: C.belgi(t) }); document.body.appendChild(s.a); } if (s.a) { s.a.style.transform = 'translate(' + (e.clientX - 60) + 'px,' + (e.clientY - 60) + 'px)'; } });
    function tam(e) { if (!s) { return; } var q = s; s = null; if (q.a) { q.a.remove(); b.dataset.s = '1'; setTimeout(function () { delete b.dataset.s; }, 50); if (e.type === 'pointerup') { var r = $('tpS').getBoundingClientRect(); if (e.clientX > r.left && e.clientX < r.right && e.clientY > r.top && e.clientY < r.bottom) { var j = sahna.joy(e); qoshQ(t, j.x, j.y); } } } }
    b.addEventListener('pointerup', tam); b.addEventListener('pointercancel', tam); b.addEventListener('click', function () { if (!b.dataset.s) { qoshQ(t); } });
  }
  function matnlar() { [].forEach.call($('ilova').querySelectorAll('[data-m]'), function (e) { if (e.tagName !== 'SELECT') { e.textContent = T(e.getAttribute('data-m')); } }); [].forEach.call($('ilova').querySelectorAll('[data-n]'), function (e) { var s = T(e.getAttribute('data-n')); e.setAttribute('aria-label', s); if (e.tagName !== 'SELECT') { e.title = s; } }); transport(); if (sim) { ulashHol(); sahna.yangila(); chizPanel(); } }

  skelet(); matnlar(); oqi(); I.on(function () { matnlar(); natija(null); });
  havoladan().then(function (j) {
    if (j) { H.joriy = 'erkin'; begona(j); try { history.replaceState(null, '', location.pathname + location.search); } catch (e) { /* file:// */ } xabar(T('k.ochildi')); return; }
    var birinchi = !xot.erkin && xot.joriy === 'erkin'; rejim(xot.joriy); if (j === false) { xabar(T('k.havolaXato'), true); }
    if (birinchi && !sahna.kam) { setTimeout(function () { if (sim.tartib.length && !H.tez1 && H.joriy === 'erkin') { $('tpA').value = 'pc1'; $('tpG').value = 'srv1'; tezPing('ping'); } }, 900); }   // birinchi ochilishda jonli namuna
  });
  window.addEventListener('pagehide', function () { if (sim) { saqlaHozir(); } });
  window.TP = { get sim() { return sim; }, H: H, sahna: sahna, xot: xot };   // sinov va o'rganish uchun
})();
