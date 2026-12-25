/* Dars jadvalim: ko'rinish va boshqaruv. Hisob yadro.js da, kalendar fayli ics.js da, Google google.js da. (c) Hakimov B.M. */
(function () {
  'use strict';
  const { TURLAR, RANGLAR, qosh, farq, hk, dush, daq, soat, top, nusxa, yangiId, sanaladi } = DJ;
  /* '__' bilan boshlangan nomni sso.js bulutga ko'chirmaydi: jadval qurilmada qoladi */
  const ESKI = 'eduhakimov.dars-jadvalim', KAL = '__dars-jadvalim', KALG = KAL + '.google', T = (k, v) => I18N.t('dj.' + k, v), $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => [...(r || document).querySelectorAll(s)];
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';'), ilova = $('#dj'), oyna = $('#oyna'), sorov = $('#sorov');
  const tor768 = matchMedia('(max-width:760px)');
  let S = null, tarix = [], oldinga = [], D = null, nus = null, kir = null, saqlashXato = false, imp = null, gRej = null;
  const V = { bolim: 'jadval', kor: tor768.matches ? 'kun' : 'hafta', sana: DJ.toshkent().sana, andoza: null, sozAnd: null };

  /* ---------- belgilar ---------- */
  const B = { qosh: 'M12 5v14M5 12h14', chap: 'M15 5l-7 7 7 7', ong: 'M9 5l7 7-7 7', orqa: 'M9 7L4 12l5 5M4 12h10a6 6 0 0 1 0 12', qayta: 'M15 7l5 5-5 5M20 12H10a6 6 0 0 0 0 12', yop: 'M6 6l12 12M18 6L6 18', ogoh: 'M12 4L2.8 20h18.4zM12 10v4.5M12 17.4v.1', kochgan: 'M4 12h14M13 6l6 6-6 6', savat: 'M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13', nusxa: 'M9 9h11v11H9zM5 15H4V4h11v1', yukla: 'M12 4v11M7 11l5 5 5-5M5 20h14', ochir: 'M12 20V9M7 13l5-5 5 5M5 4h14', chop: 'M7 9V4h10v5M7 17H4v-7h16v7h-3M7 14h10v6H7z', rasm: 'M4 5h16v14H4zM4 16l5-5 4 4 2-2 5 5', soat: 'M12 7v5l3.5 2M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z', kal: 'M4 6h16v14H4zM4 10h16M8 3v4M16 3v4', tick: 'M5 12.5l4.5 4.5L19 7', ulash: 'M10 14a4 4 0 0 0 6 0l3-3a4 4 0 0 0-6-6l-1 1M14 10a4 4 0 0 0-6 0l-3 3a4 4 0 0 0 6 6l1-1', jad: 'M4 5h16v14H4zM4 9.7h16M4 14.4h16M10 5v14' };
  const bel = k => `<svg class="bel" viewBox="0 0 24 24" aria-hidden="true"><path d="${B[k]}"/></svg>`;

  /* ---------- matnlar ---------- */
  const L = () => ({ nom: T('nom'), tur: Object.fromEntries(TURLAR.map(t => [t, T('tur.' + t).toLowerCase()])) });
  const ROY = k => T(k).split('|');
  const OY = m => ROY('oylar')[m - 1], KUNQ = k => ROY('kunq')[k - 1], KUNU = k => ROY('kunu')[k - 1];
  const sanaM = (s, yil) => T('sana', { k: +s.slice(8), o: OY(+s.slice(5, 7)), y: s.slice(0, 4), yil: yil ? T('yil', { y: s.slice(0, 4) }) : '' }).trim();
  const orM = (a, b) => a === b ? sanaM(a) : a.slice(0, 7) === b.slice(0, 7) ? T('oraliq', { a: +a.slice(8), b: +b.slice(8), o: OY(+a.slice(5, 7)) }) : sanaM(a) + ' – ' + sanaM(b);
  const davr = m => { m = Math.max(0, Math.round(m)); const h = Math.floor(m / 60), k = Math.floor(h / 24); return k >= 2 ? T('d.kun', { n: k }) : h ? T('d.soat', { n: h }) + (m % 60 ? ' ' + T('d.daq', { n: m % 60 }) : '') : T('d.daq', { n: m }); };
  const FAN = i => top(S.fanlar, i) || { nom: '?', rang: '#888888', qisqa: '' }, GUR = l => (l || []).map(i => (top(S.guruhlar, i) || {}).nom).filter(Boolean).join(', '), XON = i => (top(S.xonalar, i) || {}).nom || '';
  const XONB = i => { const x = top(S.xonalar, i); if (!x) return ''; const b = top(S.binolar, x.bino); return x.nom + (b ? ', ' + b.nom : ''); };
  const qisqa = f => f.qisqa || (f.nom.split(/\s+/).length > 1 ? f.nom.split(/\s+/).map(x => x[0]).join('').slice(0, 4).toUpperCase() : f.nom.slice(0, 5));
  const andNom = a => a.nom || T('and.nom', { n: S.andozalar.indexOf(a) + 1 }), semNom = s => s.nom || T(+s.bosh.slice(5, 7) >= 7 ? 'sem.kuz' : 'sem.bahor');
  const toqN = (sem, n) => T(DJ.toqmi(sem, n) ? 'toq' : 'juft'), hz = () => DJ.toshkent();

  /* ---------- saqlash va orqaga qaytarish ---------- */
  function yoz() { try { localStorage.setItem(KAL, JSON.stringify(S)); saqlashXato = false; } catch (e) { saqlashXato = true; } }
  function qoy(Y, matn, jim) { if (!Y || Y === S) return; if (S) { tarix.push(JSON.stringify(S)); if (tarix.length > 80) tarix.shift(); } oldinga = []; S = Y; yoz(); chiz(); if (!jim) xabar(saqlashXato ? T('saqlanmadi') : matn || T('saqlandi'), !saqlashXato); }
  function orqaga() { if (!tarix.length) return; oldinga.push(JSON.stringify(S)); S = JSON.parse(tarix.pop()); yoz(); chiz(); xabar(T('qaytdi')); }
  function oldin() { if (!oldinga.length) return; tarix.push(JSON.stringify(S)); S = JSON.parse(oldinga.pop()); yoz(); chiz(); xabar(T('takror')); }
  let xt; function xabar(m, orq) { const x = $('#xabar'), j = oyna.open ? oyna : document.body; if (x.parentNode !== j) j.appendChild(x); x.innerHTML = `<span>${esc(m)}</span>` + (orq ? `<button type="button" data-a="orqaga">${T('qaytar')}</button>` : ''); x.classList.add('on'); clearTimeout(xt); xt = setTimeout(() => x.classList.remove('on'), 5200); }
  function fayl(nom, b) { const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = nom; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 3e4); }

  /* ================= SAHIFA ================= */
  function chiz() {
    const f = document.activeElement && ilova.contains(document.activeElement) ? document.activeElement.getAttribute('data-fk') : null, y = scrollY;
    ilova.classList.toggle('bosh', !S);
    if (!S) { ilova.innerHTML = kirishHTML(); I18N.apply(); return; }
    const b = [['jadval', 'jad'], ['sanoq', 'tick'], ['sozlash', 'soat'], ['ulash', 'ulash']];
    ilova.innerHTML = `<div class="dj-ust"><h1 class="dj-nom">${T('nom')}</h1><nav class="bolim" aria-label="${T('nom')}">${b.map(([k, i]) => `<button type="button" data-a="bolim" data-v="${k}" data-fk="b-${k}" aria-current="${V.bolim === k ? 'page' : 'false'}">${bel(i)}<span>${T('b.' + k)}</span></button>`).join('')}</nav></div>` +
      (S.namuna ? `<p class="namuna"><span>${T('namuna.bor')}</span><button type="button" class="tg" data-a="ozimniki">${T('namuna.ozim')}</button></p>` : '') + (saqlashXato ? `<p class="namuna xato">${T('saqlanmadi')}</p>` : '') +
      ({ jadval: jadvalHTML, sanoq: sanoqHTML, sozlash: sozlashHTML, ulash: ulashHTML }[V.bolim])();
    if (f) { const e = $(`[data-fk="${CSS.escape(f)}"]`, ilova); if (e) e.focus({ preventScroll: true }); }
    if (Math.abs(scrollY - y) > 1) scrollTo(0, y);
    yur();
  }

  /* ---------- hozir ---------- */
  function hozirHTML() {
    const h = DJ.hozir(S, hz()), n = h.kun, a = top(S.andozalar, (h.dars || n[0] || {}).andoza) || S.andozalar[0], q = DJ.qongiroq(a);
    const b = Math.min(q[0].b, ...n.map(o => o.b)), t = Math.max(q[q.length - 1].t, ...n.map(o => o.t)), f = m => ((m - b) / (t - b) * 100).toFixed(2) + '%';
    return `<section class="hozir" aria-label="${T('hozir')}"><div class="hz-son"><small id="hz-holat"></small><b id="hz-vaqt"></b><em id="hz-izoh"></em></div>
      <div class="hz-dars" id="hz-dars"></div>
      <div class="hz-tasma" data-b="${b}" data-t="${t}" aria-hidden="true">${q.map(p => `<i class="hz-p" style="left:${f(p.b)};width:${((p.t - p.b) / (t - b) * 100).toFixed(2)}%"><u>${p.n}</u></i>`).join('')}${n.map(o => `<i class="hz-d t-${o.tur}" style="--c:${FAN(o.fan).rang};left:${f(o.b)};width:${((o.t - o.b) / (t - b) * 100).toFixed(2)}%"></i>`).join('')}<i class="hz-nuqta" id="hz-nuqta"></i><span class="hz-l">${soat(b)}</span><span class="hz-r">${soat(t)}</span></div></section>`;
  }
  const darsQ = o => `<button type="button" class="hz-k" data-a="dars" data-k="${esc(o.k)}"><i class="nuq t-${o.tur}" style="--c:${FAN(o.fan).rang}"></i><span><b>${esc(FAN(o.fan).nom)}</b><small>${[T('tur.' + o.tur), XONB(o.xona), GUR(o.guruhlar)].filter(Boolean).map(esc).join(' · ')}</small></span></button>`;
  let hzK = '';
  function yur() {   // har soniyada faqat raqam va chiziq yangilanadi
    if (!S || V.bolim !== 'jadval' || !$('#hz-vaqt')) return;
    const n = hz(), h = DJ.hozir(S, n), v = $('#hz-vaqt'), s = m => { const x = m * 60 - n.son; return Math.floor(x / 60) + ':' + String(x % 60).padStart(2, '0'); };
    let k, i, w; const y = h.keyingi, bugun = y && y.sana === n.sana;
    if (h.dars) { k = T('hz.dars', { n: h.para && !h.dars.v ? h.para.n : h.dars.para }); w = s(h.dars.t - n.daq); i = T('hz.qoldi'); } else if (bugun) { k = T(h.tanaffus ? 'hz.tanaffus' : 'hz.kut'); const m = y.b - n.daq; w = m < 60 ? s(m) : davr(m); i = T('hz.boshlanadi'); }
    else { k = h.bayram || T(h.kun.length ? 'hz.tugadi' : 'hz.bosh'); w = y ? (farq(n.sana, y.sana) === 1 ? T('ertaga') : sanaM(y.sana)) : T('hz.yoq'); i = y ? T('hz.keyingi', { s: soat(y.b) }) : ''; }
    $('#hz-holat').textContent = k; if (v.textContent !== w) v.textContent = w; v.classList.toggle('matn', !/^\d+:\d\d$/.test(w)); $('#hz-izoh').textContent = i;
    const z = (h.dars ? h.dars.k : '') + '/' + (y ? y.k : '') + S.darslar.length; if (z !== hzK || !$('#hz-dars').firstChild) { hzK = z; $('#hz-dars').innerHTML = (h.dars ? `<small>${T('hz.hozirgi')}</small>` + darsQ(h.dars) : '') + (y ? `<small>${T('hz.key', { v: (bugun ? '' : KUNU(hk(y.sana)) + ', ') + soat(y.b) })}</small>` + darsQ(y) : '') || `<p>${T('hz.darsyoq')}</p>`; }
    const l = $('.hz-tasma'), b = +l.dataset.b, t = +l.dataset.t, m = n.daq + n.son / 60, p = (m - b) / (t - b), nq = $('#hz-nuqta'); nq.hidden = p < 0 || p > 1; nq.style.left = p * 100 + '%';
    const c = $('#chiziq'); if (c) { const x = +c.dataset.b, z2 = +c.dataset.t; c.hidden = m < x || m > z2; c.style.top = (m - x) * +c.dataset.p + 'px'; $('b', c).textContent = soat(n.daq); }
    if (yur.k !== n.sana) { if (yur.k) { yur.k = n.sana; chiz(); } yur.k = n.sana; }
    const d = $$('.dars[data-t2]'); for (const e of d) e.classList.toggle('otgan', e.dataset.s < n.sana || (e.dataset.s === n.sana && +e.dataset.t2 <= n.daq));
  }

  /* ---------- jadval bo'limi ---------- */
  function jadvalHTML() {
    const sem = DJ.semTop(S, V.sana), s = V.sana, b = dush(s), n = sem && DJ.hafta(sem, s), k = V.kor;
    const nom = k === 'kun' ? KUNU(hk(s)) + ', ' + sanaM(s) : k === 'hafta' ? orM(b, qosh(b, 6)) : k === 'oy' ? T('oyyil', { o: ROY('oylarB')[+s.slice(5, 7) - 1], y: s.slice(0, 4) }) : semNom(sem || DJ.joriySem(S));
    const kun = k === 'semestr' ? '' : sem ? (k === 'oy' ? semNom(sem) : T('haftaN', { n, j: DJ.haftalar(sem) }) + ' · ' + toqN(sem, n)) : T('semtash');
    return hozirHTML() + `<div class="asbob"><div class="yur"><button type="button" class="ik" data-a="yur" data-v="-1" data-fk="yur1" aria-label="${T('oldingi')}">${bel('chap')}</button><button type="button" class="ik" data-a="yur" data-v="1" data-fk="yur2" aria-label="${T('keyingi')}">${bel('ong')}</button><button type="button" class="tg" data-a="bugun">${T('bugun')}</button><h2>${esc(nom)}<small>${esc(kun)}</small></h2></div>
      <div class="korlar" role="group" aria-label="${T('korinish')}">${['kun', 'hafta', 'oy', 'semestr'].map(x => `<button type="button" data-a="kor" data-v="${x}" data-fk="k-${x}" aria-pressed="${x === k}">${T('k.' + x)}</button>`).join('')}</div>
      <div class="amal"><button type="button" class="ik" data-a="orqaga" data-fk="orq" ${tarix.length ? '' : 'disabled'} aria-label="${T('orqaga')}" title="${T('orqaga')} (Ctrl+Z)">${bel('orqa')}</button><button type="button" class="ik" data-a="oldin" data-fk="old" ${oldinga.length ? '' : 'disabled'} aria-label="${T('oldinga')}" title="${T('oldinga')} (Ctrl+Y)">${bel('qayta')}</button><button type="button" class="tg asos" data-a="yangi" data-fk="yangi">${bel('qosh')}<span>${T('dars')}</span></button></div></div>` +
      (nus ? `<div class="nus"><span>${T('nus.bos', { f: esc(FAN(nus.fan).nom) })}</span><button type="button" class="tg" data-a="nusTug">${T('tugat')}</button></div>` : '') +
      (k === 'hafta' ? torHTML([...Array(7)].map((_, i) => qosh(b, i)).filter(x => hk(x) < 7 || (sem || DJ.joriySem(S)).ish.includes(7) || DJ.oraliq(S, x, x).length)) : k === 'kun' ? kunTasma(b, sem) + torHTML([s]) : k === 'oy' ? oyHTML() : semHTML()) + ogohHTML() +
      `<div class="izohlar">${TURLAR.map(t => `<span><i class="nuq t-${t}" style="--c:var(--acc)"></i>${T('tur.' + t)}</span>`).join('')}</div>`;
  }
  const kunTasma = (b, sem) => `<div class="kuntasma" role="group">${[...Array(7)].map((_, i) => { const x = qosh(b, i), l = DJ.oraliq(S, x, x).filter(sanaladi); return `<button type="button" data-a="kunga" data-v="${x}" data-fk="kt${i}" aria-pressed="${x === V.sana}" class="${x === hz().sana ? 'bugun' : ''} ${DJ.bayramlar(S).has(x) ? 'dam' : ''}"><small>${KUNQ(i + 1)}</small><b>${+x.slice(8)}</b><span>${l.slice(0, 5).map(o => `<i style="background:${FAN(o.fan).rang}"></i>`).join('')}</span></button>`; }).join('')}</div>`;
  function yolak(l) {   // bir vaqtga tushganlar yonma-yon
    let g = [], tug = -1; const r = new Map(), yop = () => { const n = Math.max(...g.map(o => r.get(o).y)) + 1; g.forEach(o => { r.get(o).n = n; }); };
    for (const o of l.slice().sort((a, b) => a.b - b.b)) { if (g.length && o.b >= tug) { yop(); g = []; tug = -1; } let y = 0; while (g.some(z => r.get(z).y === y && z.t > o.b && z.b < o.t)) y++; r.set(o, { y, n: 1 }); g.push(o); tug = Math.max(tug, o.t); }
    if (g.length) yop(); return r;
  }
  const holatM = o => o.holat === 'bekor' ? T('h.bekor') : o.holat === 'bayram' ? T('h.bayram', { b: o.bayram }) : o.holat === 'kochgan' ? T('h.kochgan', { s: sanaM(o.asl) }) : o.holat === 'qoshimcha' ? T('h.qosh') : '';
  const toqM = (o, x) => x.tur === 'vaqt' ? T('t.vaqt') : x.tur === 'bino' ? T('t.bino', { n: x.oraliq, k: S.yol }) : x.tur === 'sigim' ? T('t.sigim', { b: x.bor, k: x.kerak }) : T('t.bayram');
  function blok(o, y, b, px, katta) {
    const f = FAN(o.fan), yoq = !sanaladi(o), tq = DJ.toqnash(S).get(o.k), h = (o.t - o.b) * px, n = hz(), otgan = o.sana < n.sana || (o.sana === n.sana && o.t <= n.daq);
    const nomi = [f.nom, T('tur.' + o.tur), soat(o.b) + '–' + soat(o.t), XONB(o.xona), GUR(o.guruhlar), yoq ? holatM(o) : T('nchi', { n: o.n, j: o.jami }), ...(tq || []).map(x => toqM(o, x))].filter(Boolean).join(', ');
    return `<div class="dars t-${o.tur} ${yoq ? 'yoq' : ''} ${otgan ? 'otgan' : ''} ${tq ? 'toqnash' : ''} ${h < 50 ? 'past' : ''}" tabindex="0" role="button" data-k="${esc(o.k)}" data-fk="d-${esc(o.k)}" data-s="${o.sana}" data-t2="${o.t}" aria-label="${esc(nomi)}" title="${esc(nomi)}" style="--c:${f.rang};top:${(o.b - b) * px}px;height:${h}px;left:calc(${y.y / y.n * 100}% + 3px);width:calc(${100 / y.n}% - 6px)">
      <b><span class="uz">${esc(f.nom)}</span><span class="qz">${esc(qisqa(f))}</span></b><span class="d-m">${XON(o.xona) ? `<span>${esc(XON(o.xona))}</span>` : ''}${GUR(o.guruhlar) ? `<span class="${XON(o.xona) ? 'uz' : ''}">${XON(o.xona) ? ' · ' : ''}${esc(GUR(o.guruhlar))}</span>` : ''}</span>${katta ? `<span class="d-v">${soat(o.b)}–${soat(o.t)} · ${T('tur.' + o.tur)}</span>` : ''}
      <span class="d-n">${tq ? bel('ogoh') : ''}${o.holat === 'kochgan' ? bel('kochgan') : ''}${yoq ? esc(o.holat === 'bekor' ? T('h.bekor') : T('h.dam')) : `<span>${o.n}/${o.jami}</span>`}</span>${yoq ? '' : '<i class="choz"></i>'}</div>`;
  }
  function torHTML(kunlar) {
    const l = DJ.oraliq(S, kunlar[0], kunlar[kunlar.length - 1]), son = {}; l.forEach(o => { son[o.andoza] = (son[o.andoza] || 0) + 1; });
    const a = top(S.andozalar, V.andoza) || top(S.andozalar, Object.keys(son).sort((x, y) => son[y] - son[x])[0]) || S.andozalar[0], q = DJ.qongiroq(a), kun = kunlar.length === 1;
    const b = Math.min(q[0].b, ...l.map(o => o.b)) - 6, t = Math.max(q[q.length - 1].t, ...l.map(o => o.t)) + 6, px = kun ? 1.34 : 1.02, bug = hz().sana, bay = DJ.bayramlar(S);
    const tan = q.slice(0, -1).map((p, i) => ({ b: p.t, n: q[i + 1].b - p.t })).filter(x => x.n > 0);
    return (S.andozalar.length > 1 ? `<div class="and-t"><span>${T('and.qaysi')}</span>${S.andozalar.map(x => `<button type="button" data-a="and" data-v="${x.id}" data-fk="and-${x.id}" aria-pressed="${x === a}">${esc(andNom(x))}</button>`).join('')}</div>` : '') +
      `<div class="tor ${kun ? 'bir' : ''}" data-and="${a.id}" data-b="${b}" data-p="${px}" style="--n:${kunlar.length}"><div class="tor-bosh"><span></span>${kunlar.map(s => `<button type="button" data-a="kunga" data-v="${s}" data-fk="kb${hk(s)}" class="${s === bug ? 'bugun' : ''} ${bay.has(s) ? 'dam' : ''}"><span class="uz">${KUNU(hk(s))}</span><span class="qz">${KUNQ(hk(s))}</span><b>${+s.slice(8)}</b>${bay.has(s) ? `<em>${esc(bay.get(s))}</em>` : ''}</button>`).join('')}</div>
      <div class="tor-tan" style="height:${(t - b) * px}px"><div class="paralar">${q.map(p => `<div style="top:${(p.b - b) * px}px;height:${(p.t - p.b) * px}px"><b>${p.n}</b><span>${soat(p.b)}<br>${soat(p.t)}</span></div>`).join('')}</div>${tan.map(x => `<div class="tanaf ${x.n >= 20 ? 'katta' : ''}" style="top:${(x.b - b) * px}px;height:${x.n * px}px">${x.n >= 20 ? `<span>${T('tanaffusN', { n: x.n })}</span>` : ''}</div>`).join('')}
      ${kunlar.map((s, i) => { const k = l.filter(o => o.sana === s), y = yolak(k); return `<div class="ustun ${s === bug ? 'bugun' : ''} ${bay.has(s) ? 'dam' : ''}" style="--i:${i}" data-sana="${s}">${q.map((p, j) => `<button type="button" class="katak" tabindex="${i || j ? -1 : 0}" data-a="katak" data-sana="${s}" data-para="${p.n}" data-fk="c-${i}-${p.n}" style="top:${(p.b - b) * px}px;height:${(p.t - p.b) * px}px" aria-label="${T('katak', { k: KUNU(hk(s)), n: p.n })}">${bel('qosh')}</button>`).join('')}${k.map(o => blok(o, y.get(o), b, px, kun)).join('')}</div>`; }).join('')}
      ${kunlar.includes(bug) ? `<div class="chiziq" id="chiziq" data-b="${b}" data-t="${t}" data-p="${px}" style="--i:${kunlar.indexOf(bug)}" hidden><b></b><i></i></div>` : ''}</div></div>`;
  }
  function ogohHTML() {
    const s = V.sana, [a, b] = V.kor === 'kun' ? [s, s] : V.kor === 'hafta' ? [dush(s), qosh(dush(s), 6)] : V.kor === 'oy' ? [s.slice(0, 8) + '01', s.slice(0, 8) + '31'] : [(DJ.semTop(S, s) || DJ.joriySem(S)).bosh, (DJ.semTop(S, s) || DJ.joriySem(S)).tug];
    const m = DJ.toqnash(S), kor = new Set(), r = [];
    for (const o of DJ.oraliq(S, a, b)) for (const x of m.get(o.k) || []) { const k = [o.k, x.bilan || x.tur].sort().join(); if (kor.has(k)) continue; kor.add(k); r.push([o, x]); }
    if (!r.length) return '';
    return `<div class="ogoh" role="status"><b>${bel('ogoh')}${T('t.bosh', { n: r.length })}</b><ul>${r.slice(0, 6).map(([o, x]) => { const y = x.bilan && DJ.hodisalar(S).find(z => z.k === x.bilan); return `<li><button type="button" data-a="dars" data-k="${esc(o.k)}">${KUNQ(hk(o.sana))}, ${sanaM(o.sana)}, ${soat(o.b)} · ${esc(FAN(o.fan).nom)}${y ? ' + ' + esc(FAN(y.fan).nom) : ''}</button><span>${esc(toqM(o, x))}</span></li>`; }).join('')}${r.length > 6 ? `<li>${T('yana', { n: r.length - 6 })}</li>` : ''}</ul></div>`;
  }
  function oyHTML() {
    const o1 = V.sana.slice(0, 8) + '01', b = dush(o1), n = hz().sana, bay = DJ.bayramlar(S); let q = '';
    for (let i = 0; i < 42; i++) { const s = qosh(b, i); if (i >= 35 && i % 7 === 0 && s.slice(0, 7) !== o1.slice(0, 7)) break; const l = DJ.oraliq(S, s, s), tq = l.some(o => DJ.toqnash(S).has(o.k));
      q += `<div class="oy-k ${s.slice(0, 7) !== o1.slice(0, 7) ? 'chet' : ''} ${s === n ? 'bugun' : ''} ${bay.has(s) ? 'dam' : ''}" data-sana="${s}"><button type="button" class="oy-s" data-a="kunga" data-v="${s}" data-fk="oy${i}" aria-label="${sanaM(s)}, ${T('nta', { n: l.filter(sanaladi).length })}">${+s.slice(8)}${tq ? bel('ogoh') : ''}</button>${bay.has(s) ? `<em>${esc(bay.get(s))}</em>` : ''}${l.slice(0, 5).map(o => `<div class="dars oy-d t-${o.tur} ${sanaladi(o) ? '' : 'yoq'}" tabindex="0" role="button" data-k="${esc(o.k)}" data-fk="d-${esc(o.k)}" style="--c:${FAN(o.fan).rang}" aria-label="${esc(soat(o.b) + ' ' + FAN(o.fan).nom)}" title="${esc(soat(o.b) + ' ' + FAN(o.fan).nom + ' ' + XON(o.xona))}"><small>${soat(o.b)}</small><b>${esc(qisqa(FAN(o.fan)))}</b></div>`).join('')}${l.length > 5 ? `<small class="oy-y">${T('yana', { n: l.length - 5 })}</small>` : ''}</div>`; }
    return `<div class="oy"><div class="oy-bosh">${[1, 2, 3, 4, 5, 6, 7].map(k => `<span>${KUNQ(k)}</span>`).join('')}</div><div class="oy-t">${q}</div></div>`;
  }
  function semHTML() {
    const sem = DJ.semTop(S, V.sana) || DJ.joriySem(S), b = dush(sem.bosh), n = hz().sana, bay = DJ.bayramlar(S); let r = '';
    const kunlar = [1, 2, 3, 4, 5, 6, 7].filter(k => k < 7 || sem.ish.includes(7) || DJ.oraliq(S, sem.bosh, sem.tug).some(o => hk(o.sana) === 7));
    for (let w = 1; w <= DJ.haftalar(sem); w++) { const d = qosh(b, (w - 1) * 7), l = DJ.oraliq(S, d, qosh(d, 6)), sh = l.filter(sanaladi).reduce((a, o) => a + o.son, 0) * S.soatPara;
      r += `<div class="sm-q ${dush(n) === d ? 'bugun' : ''} ${qosh(d, 6) < n ? 'otgan' : ''}"><button type="button" class="sm-h" data-a="haftaga" data-v="${d}" data-fk="sm${w}"><b>${w}</b><span>${orM(d, qosh(d, 6))}<small>${toqN(sem, w)}</small></span></button>${kunlar.map(k => { const s = qosh(d, k - 1), x = l.filter(o => o.sana === s); return `<span class="sm-k ${bay.has(s) ? 'dam' : ''} ${s < sem.bosh || s > sem.tug ? 'tash' : ''} ${s === n ? 'bugun' : ''}" title="${esc(sanaM(s) + (bay.has(s) ? ', ' + bay.get(s) : ''))}">${x.map(o => `<i class="t-${o.tur} ${sanaladi(o) ? '' : 'yoq'} ${o.holat === 'kochgan' || o.holat === 'qoshimcha' ? 'koch' : ''}" style="--c:${FAN(o.fan).rang}"></i>`).join('')}</span>`; }).join('')}<span class="sm-s">${sh ? T('soatN', { n: sh }) : ''}</span></div>`; }
    return `<div class="sm" style="--n:${kunlar.length}"><div class="sm-q sm-b"><span></span>${kunlar.map(k => `<span>${KUNQ(k)}</span>`).join('')}<span></span></div>${r}</div>`;
  }

  /* ---------- sanoq ---------- */
  function sanoqHTML() {
    const n = hz(), sem = DJ.joriySem(S), l = DJ.sanoq(S, n, sem.id), y = DJ.yuklama(S, n), s = y.sem[sem.id] || { jami: 0, tur: {} }, fan = [...new Set(l.map(x => x.fan))], ot = l.reduce((a, x) => a + x.soatOtilgan, 0), yoq = l.reduce((a, x) => a.concat(x.yoqolgan), []);
    if (!l.length) return semTanla() + `<div class="yoqb"><p>${T('sn.yoq')}</p><button type="button" class="tg asos" data-a="yangi">${bel('qosh')}<span>${T('dars')}</span></button></div>`;
    const br = t => TURLAR.filter(k => t.tur[k]).map(k => `<i class="t-${k}" style="--c:var(--acc);flex:${t.tur[k]}" title="${esc(T('tur.' + k) + ': ' + T('soatN', { n: t.tur[k] }))}"></i>`).join('');
    return semTanla() + `<section class="yuk"><div class="yuk-k"><small>${T('sn.sem')}</small><b>${s.jami}<em>${T('soat')}</em></b><span>${T('sn.otdi', { n: ot, q: s.jami - ot })}</span></div><div class="yuk-k ikki"><small>${T('sn.yil')}</small><b>${y.jami}<em>${T('soat')}</em></b><span>${S.semestrlar.length > 1 ? S.semestrlar.map(x => esc(semNom(x)) + ': ' + ((y.sem[x.id] || {}).jami || 0)).join(' · ') : T('sn.birsem')}</span></div><div class="yuk-t"><div class="yuk-b">${br(s)}</div><ul>${TURLAR.filter(k => s.tur[k]).map(k => `<li><i class="nuq t-${k}" style="--c:var(--acc)"></i>${T('tur.' + k)}<b>${s.tur[k]}</b></li>`).join('')}</ul></div></section>` +
      (yoq.length ? `<section class="toldir"><h3>${bel('kal')}${T('sn.yoqol', { n: yoq.length })}</h3><p>${T('sn.yoqizoh')}</p><ul>${yoq.sort((a, b) => a.asl < b.asl ? -1 : 1).slice(0, 12).map(o => `<li><span><b>${esc(FAN(o.fan).nom)}</b><small>${sanaM(o.asl)} · ${esc([GUR(o.guruhlar), holatM(o)].filter(Boolean).join(' · '))}</small></span><button type="button" class="tg" data-a="joy" data-k="${esc(o.k)}">${T('joytop')}</button></li>`).join('')}</ul></section>` : '') +
      fan.map(f => `<section class="sf" style="--c:${FAN(f).rang}"><h3>${esc(FAN(f).nom)}</h3>${l.filter(x => x.fan === f).map(x => {
        const h = DJ.hodisalar(S).filter(o => o.key === x.key), key = h.find(o => sanaladi(o) && !DJ.otdi(o, n));
        return `<div class="sq"><div class="sq-n"><b>${T('tur.' + x.tur)}</b><span>${esc(GUR(x.guruhlar)) || T('guruhsiz')}</span></div><div class="sq-t">${h.map(o => `<button type="button" class="mk t-${o.tur} ${!sanaladi(o) ? 'yoq' : DJ.otdi(o, n) ? 'ot' : ''} ${o === key ? 'key' : ''}" data-a="dars" data-k="${esc(o.k)}" style="${o.son > 1 ? 'flex-grow:' + o.son : ''}" aria-label="${esc(sanaM(o.sana) + ', ' + (sanaladi(o) ? T('nchi', { n: o.n, j: o.jami }) : holatM(o)))}" title="${esc(sanaM(o.sana) + ', ' + (sanaladi(o) ? T('nchi', { n: o.n, j: o.jami }) : holatM(o)))}"></button>`).join('')}</div>
        <div class="sq-s"><b>${x.otilgan}<em>/${x.jami}</em></b><span>${x.qolgan ? T('sn.qoldi', { n: x.qolgan }) : T('sn.tamom')}</span></div><label class="sq-r"><span>${T('sn.reja')}</span><input type="number" min="0" max="999" inputmode="numeric" value="${x.reja || ''}" placeholder="${x.soatJami}" data-c="reja" data-k="${esc(x.key)}" data-fk="r-${esc(x.key)}"><em class="${x.farq < 0 ? 'kam' : x.farq > 0 ? 'ko' : x.reja ? 'teng' : ''}">${!x.reja ? T('sn.jadvalda', { n: x.soatJami }) : x.farq < 0 ? T('sn.kam', { n: -x.farq, d: x.kerak }) : x.farq > 0 ? T('sn.kop', { n: x.farq }) : T('sn.teng')}</em></label></div>`; }).join('')}</section>`).join('');
  }
  const semTanla = () => `<div class="semt">${S.semestrlar.map(s => `<button type="button" data-a="sem" data-v="${s.id}" data-fk="s-${s.id}" aria-pressed="${s.id === S.sem}"><b>${esc(semNom(s))}</b><small>${sanaM(s.bosh, 1)} – ${sanaM(s.tug, 1)}</small></button>`).join('')}<button type="button" class="qo" data-a="semQosh">${bel('qosh')}<span>${T('sem.qosh')}</span></button></div>`;

  /* ---------- sozlash ---------- */
  const inp = (c, v, q) => `<input data-c="${c}" value="${esc(v == null ? '' : v)}" ${q || ''}>`, vq = m => `type="time" value="${soat(m)}"`;
  function sozlashHTML() {
    const a = top(S.andozalar, V.sozAnd) || S.andozalar[0], q = DJ.qongiroq(a), sem = DJ.joriySem(S), ai = a.id;
    const roy = (k, h, qator) => `<div class="roy"><h3>${h}</h3><div class="roy-l">${S[k].map(qator).join('')}</div><form class="roy-q" data-f="royQosh" data-v="${k}"><input name="nom" maxlength="300" placeholder="${T('roy.' + k)}" aria-label="${T('roy.' + k)}"><button class="tg">${bel('qosh')}<span>${T('qosh')}</span></button></form></div>`;
    const x = (k, i) => `<button type="button" class="ik kich" data-a="royOchir" data-k="${k}" data-v="${i.id}" aria-label="${T('ochir')}: ${esc(i.nom)}">${bel('yop')}</button>`, at = (k, i, m) => `data-k="${k}" data-v="${i.id}" data-m="${m}" data-fk="${k}-${i.id}-${m}"`;
    return `<section class="soz"><header><h2>${T('sz.qong')}</h2><p>${T('sz.qongI')}</p></header>
      <div class="and-t">${S.andozalar.map(z => `<button type="button" data-a="sozAnd" data-v="${z.id}" data-fk="sa-${z.id}" aria-pressed="${z === a}">${esc(andNom(z))}</button>`).join('')}<button type="button" data-a="andQosh">${bel('qosh')}${T('and.qosh')}</button></div>
      ${a.namuna ? `<p class="namuna"><span>${T('sz.namuna')}</span><button type="button" class="tg" data-a="andTasdiq" data-v="${ai}">${T('sz.togri')}</button></p>` : ''}
      <div class="qg"><div class="qg-m"><label>${T('and.nomi')}${inp('and', a.nom, `data-v="${ai}" data-m="nom" data-fk="an" maxlength="60" placeholder="${esc(andNom(a))}"`)}</label><label>${T('birinchi')}<input data-c="and" data-v="${ai}" data-m="bosh" data-fk="ab" type="time" value="${a.bosh}"></label><label>${T('davom')}${inp('and', a.dav, `data-v="${ai}" data-m="dav" data-fk="ad" type="number" min="10" max="300" inputmode="numeric"`)}</label><label>${T('soni')}${inp('and', a.son, `data-v="${ai}" data-m="son" data-fk="as" type="number" min="1" max="14" inputmode="numeric"`)}</label>
        <div class="qg-a">${Object.keys(a.qol).length ? `<button type="button" class="tg" data-a="andTikla" data-v="${ai}">${T('and.tikla')}</button>` : ''}${S.andozalar.length > 1 ? `<button type="button" class="tg xavf" data-a="andOchir" data-v="${ai}">${bel('savat')}<span>${T('ochir')}</span></button>` : ''}</div></div>
      <ol class="qg-l">${q.map((p, i) => `<li class="${p.xato ? 'xato' : ''} ${p.qol ? 'qol' : ''}"><b>${p.n}</b><label><span class="yash">${T('boshi', { n: p.n })}</span><input data-c="andPara" data-v="${ai}" data-i="${i}" data-m="b" data-fk="p${i}b" ${vq(p.b)}></label><i style="--u:${Math.min(100, (p.t - p.b) / 1.2)}%"></i><label><span class="yash">${T('oxiri', { n: p.n })}</span><input data-c="andPara" data-v="${ai}" data-i="${i}" data-m="t" data-fk="p${i}t" ${vq(p.t)}></label></li>${i < q.length - 1 ? `<li class="tnf ${p.tan >= 20 ? 'katta' : ''}"><label>${T('tanaffus')}<input type="number" min="0" max="300" inputmode="numeric" data-c="andTan" data-v="${ai}" data-i="${i}" data-fk="t${i}" value="${q[i + 1].b - p.t}">${T('daq')}</label></li>` : ''}`).join('')}</ol></div></section>
      <section class="soz"><header><h2>${T('otm.bosh')}</h2><p>${T('otm.izoh')}</p></header><div class="otm-c">${otmTanla()}</div></section>
      <section class="soz"><header><h2>${T('sz.roy')}</h2><p>${T('sz.royI')}</p></header><div class="roylar">${roy('fanlar', T('fanlar'), f => `<div class="ro fan"><input type="color" value="${f.rang}" data-c="roy" ${at('fanlar', f, 'rang')} aria-label="${T('rang')}">${inp('roy', f.nom, at('fanlar', f, 'nom') + ` maxlength="200" aria-label="${T('fan')}"`)}${inp('roy', f.qisqa, at('fanlar', f, 'qisqa') + ` maxlength="6" class="qis" placeholder="${esc(qisqa(f))}" aria-label="${T('qisqa')}" title="${T('qisqa')}"`)}${x('fanlar', f)}</div>`)}
      ${roy('guruhlar', T('guruhlar'), g => `<div class="ro">${inp('roy', g.nom, at('guruhlar', g, 'nom') + ` aria-label="${T('guruh')}"`)}${inp('roy', g.son || '', at('guruhlar', g, 'son') + ` type="number" min="0" max="999" class="qis" placeholder="${T('kishi')}" aria-label="${T('talaba')}" title="${T('talaba')}"`)}${x('guruhlar', g)}</div>`)}
      ${roy('xonalar', T('xonalar'), g => `<div class="ro">${inp('roy', g.nom, at('xonalar', g, 'nom') + ` aria-label="${T('xona')}"`)}<select data-c="roy" ${at('xonalar', g, 'bino')} aria-label="${T('bino')}"><option value="">${T('binosiz')}</option>${S.binolar.map(b => `<option value="${b.id}" ${b.id === g.bino ? 'selected' : ''}>${esc(b.nom)}</option>`).join('')}</select>${inp('roy', g.sigim || '', at('xonalar', g, 'sigim') + ` type="number" min="0" max="9999" class="qis" placeholder="${T('orin')}" aria-label="${T('sigim')}" title="${T('sigim')}"`)}${x('xonalar', g)}</div>`)}
      ${roy('binolar', T('binolar'), g => `<div class="ro">${inp('roy', g.nom, at('binolar', g, 'nom') + ` aria-label="${T('bino')}"`)}${x('binolar', g)}</div>`)}</div>
      <div class="qator"><label>${T('yol')}${inp('umum', S.yol, 'data-m="yol" data-fk="yol" type="number" min="0" max="120"')}</label><label>${T('soatPara')}${inp('umum', S.soatPara, 'data-m="soatPara" data-fk="sp" type="number" min="1" max="6"')}</label><label>${T('ism')}${inp('umum', S.ism, 'data-m="ism" data-fk="ism" maxlength="120"')}</label></div></section>
      <section class="soz"><header><h2>${T('sz.sem')}</h2><p>${T('sz.semI')}</p></header>${semTanla()}<div class="qator"><label>${T('sem.nomi')}${inp('sem', sem.nom, `data-m="nom" data-fk="sn" maxlength="80" placeholder="${esc(semNom(sem))}"`)}</label><label>${T('sem.bosh')}<input type="date" data-c="sem" data-m="bosh" data-fk="sb" value="${sem.bosh}"></label><label>${T('sem.tug')}<input type="date" data-c="sem" data-m="tug" data-fk="st" value="${sem.tug}"></label><label>${T('sem.birinchi')}<select data-c="sem" data-m="birinchi" data-fk="s1"><option value="toq">${T('toq')}</option><option value="juft" ${sem.birinchi === 'juft' ? 'selected' : ''}>${T('juft')}</option></select></label></div>
      <div class="chiplar"><span>${T('ishkun')}</span>${[1, 2, 3, 4, 5, 6, 7].map(k => `<button type="button" class="chp" data-a="ishkun" data-v="${k}" data-fk="ik${k}" aria-pressed="${sem.ish.includes(k)}">${KUNQ(k)}</button>`).join('')}${S.semestrlar.length > 1 ? `<button type="button" class="tg xavf" data-a="semOchir">${bel('savat')}<span>${T('sem.ochir')}</span></button>` : ''}</div>
      <h3>${T('bayramlar')}</h3><p class="izoh">${T('bay.izoh')}</p><ul class="bay">${S.bayramlar.slice().sort((a, b) => a.bosh < b.bosh ? -1 : 1).filter(b => b.tug >= sem.bosh && b.bosh <= sem.tug).map(b => `<li class="${b.taxminiy ? 'tax' : ''}"><input type="date" value="${b.bosh}" data-c="bay" data-v="${b.id}" data-m="bosh" data-fk="bb${b.id}" aria-label="${T('sem.bosh')}"><input type="date" value="${b.tug}" min="${b.bosh}" data-c="bay" data-v="${b.id}" data-m="tug" data-fk="bt${b.id}" aria-label="${T('sem.tug')}">${inp('bay', b.nom, `data-v="${b.id}" data-m="nom" data-fk="bn${b.id}" aria-label="${T('nomi')}"`)}${b.taxminiy ? `<button type="button" class="tg" data-a="bayTasdiq" data-v="${b.id}">${T('bay.tasdiq')}</button>` : ''}<button type="button" class="ik kich" data-a="bayOchir" data-v="${b.id}" aria-label="${T('ochir')}: ${esc(b.nom)}">${bel('yop')}</button></li>`).join('')}</ul>
      <div class="tugmalar"><button type="button" class="tg" data-a="bayTaklif">${T('bay.taklif')}</button><button type="button" class="tg" data-a="bayQosh">${bel('qosh')}<span>${T('bay.qosh')}</span></button></div></section>`;
  }

  /* ---------- ulash ---------- */
  const gHol = () => { try { return JSON.parse(localStorage.getItem(KALG)) || {}; } catch (e) { return {}; } }, gYoz = x => { try { localStorage.setItem(KALG, JSON.stringify(x)); } catch (e) { /* joy yo'q */ } };
  const gBor = () => !!(window.DJ_GOOGLE && DJ_GOOGLE.mijozId);
  function ulashHTML() {
    const g = gHol();
    return `<section class="ul bosh-ul"><div><h2>${T('ul.ics')}</h2><p>${T('ul.icsI')}</p><label class="inl">${T('eslatma')}<select data-c="umum" data-m="eslatma" data-fk="esl">${[0, 5, 10, 15, 30, 60, 120].map(n => `<option value="${n}" ${n === S.eslatma ? 'selected' : ''}>${n ? T('esl.n', { d: davr(n) }) : T('esl.yoq')}</option>`).join('')}</select></label><div class="tugmalar"><button type="button" class="tg asos" data-a="icsYukla">${bel('yukla')}<span>${T('ul.icsY')}</span></button><label class="tg">${bel('ochir')}<span>${T('ul.icsO')}</span><input type="file" accept=".ics,text/calendar" data-c="icsFayl" class="yash"></label></div></div>
      <ol class="qad"><li>${T('ul.q1')}</li><li>${T('ul.q2')}</li><li>${T('ul.q3')}</li></ol></section>
      <section class="ul"><div><h2>Google Calendar</h2><p>${T('g.izoh')}</p>${gBor() ? `<div class="tugmalar"><button type="button" class="tg asos" data-a="gUla">${bel('ulash')}<span>${T(g.kal ? 'g.solishtir' : 'g.ula')}</span></button></div>${g.vaqt ? `<p class="izoh">${T('g.oxirgi', { v: esc(g.vaqt) })}</p>` : ''}` : `<div class="tugmalar"><button type="button" class="tg" data-a="gYoq" aria-describedby="g-hol">${bel('ulash')}<span>${T('g.ula')}</span></button></div><p class="holat" id="g-hol">${T('g.sozlanmagan')}</p>`}</div></section>
      <section class="ul"><div><h2>${T('ul.excel')}</h2><p>${T('ul.excelI')}</p><textarea id="excel" rows="5" placeholder="${T('ul.excelP')}" aria-label="${T('ul.excel')}"></textarea><div class="tugmalar"><button type="button" class="tg asos" data-a="excel">${T('ul.excelK')}</button></div></div></section>
      <section class="ul"><div><h2>${T('ul.chop')}</h2><p>${T('ul.chopI')}</p><div class="chiplar">${['namuna', 'hafta'].map(k => `<button type="button" class="chp" data-a="rasmTur" data-v="${k}" data-fk="rt${k}" aria-pressed="${(V.rasm || 'namuna') === k}">${T('rs.' + k)}</button>`).join('')}</div><div class="tugmalar"><button type="button" class="tg asos" data-a="png">${bel('rasm')}<span>${T('ul.png')}</span></button><button type="button" class="tg" data-a="chop">${bel('chop')}<span>${T('ul.chopT')}</span></button></div></div></section>
      <section class="ul"><div><h2>${T('ul.zax')}</h2><p>${T('ul.zaxI')}</p><div class="tugmalar"><button type="button" class="tg asos" data-a="zaxira">${bel('yukla')}<span>${T('ul.zaxY')}</span></button><label class="tg">${bel('ochir')}<span>${T('ul.zaxT')}</span><input type="file" accept=".json,application/json" data-c="zaxFayl" class="yash"></label><button type="button" class="tg xavf" data-a="tozala">${bel('savat')}<span>${T('ul.toza')}</span></button></div></div></section>`;
  }

  /* ================= BIRINCHI OCHILISH ================= */
  function semStandart() { const b = hz().sana, y = +b.slice(0, 4), o = +b.slice(5, 7); if (o >= 7 && o <= 10) return [y + '-09-02', (y + 1) + '-01-23']; const z = o > 10 ? y + 1 : y; let s = z + '-02-01'; while (hk(s) > 5) s = qosh(s, 1); return [s, z + '-06-12']; }
  function kirishHTML() {
    if (!kir) { const [a, b] = semStandart(); kir = { q: 0, a: { ...nusxa(DJ.ANDOZA), qol: {} }, bosh: a, tug: b, birinchi: 'toq', ish: [1, 2, 3, 4, 5, 6], fan: '', guruh: '', xona: '', otm: { tur: '', nom: '' }, fanlar: [], xonalar: [], guruhlar: [] }; }
    const k = kir, q = DJ.qongiroq(k.a), b = q[0].b, t = q[q.length - 1].t, h = m => ((m - b) / (t - b) * 100).toFixed(2) + '%';
    const g = [T('kr.1'), T('kr.2'), T('kr.3')];
    const chap = [`<h1>${T('nom')}</h1><p class="lead">${T('kr.lead')}</p><div class="tugmalar"><button type="button" class="tg asos kat" data-a="krBosh">${T('kr.boshla')}</button><button type="button" class="tg kat" data-a="krNamuna">${T('kr.namuna')}</button></div><label class="izoh tikla">${T('kr.zaxira')} <u>${T('kr.fayl')}</u><input type="file" accept=".json,application/json" data-c="zaxFayl" class="yash"></label>`,
      `<h2>${g[0]}</h2><p>${T('kr.1i')}</p><div class="qator"><label>${T('birinchi')}<input type="time" data-c="kr" data-m="bosh" data-fk="kb" value="${k.a.bosh}"></label><label>${T('davom')}<input type="number" min="10" max="300" data-c="kr" data-m="dav" data-fk="kd" value="${k.a.dav}"></label><label>${T('soni')}<input type="number" min="1" max="14" data-c="kr" data-m="son" data-fk="ks" value="${k.a.son}"></label></div><div class="qator tanlar">${q.slice(0, -1).map((p, i) => `<label>${T('orasi', { a: i + 1, b: i + 2 })}<input type="number" min="0" max="300" data-c="krTan" data-i="${i}" data-fk="kt${i}" value="${p.tan}"></label>`).join('')}</div>`,
      `<h2>${g[1]}</h2><p>${T('kr.2i')}</p><div class="qator"><label>${T('sem.bosh')}<input type="date" data-c="krS" data-m="bosh" data-fk="sb" value="${k.bosh}"></label><label>${T('sem.tug')}<input type="date" data-c="krS" data-m="tug" data-fk="st" value="${k.tug}"></label><label>${T('sem.birinchi')}<select data-c="krS" data-m="birinchi" data-fk="s1"><option value="toq">${T('toq')}</option><option value="juft" ${k.birinchi === 'juft' ? 'selected' : ''}>${T('juft')}</option></select></label></div><div class="chiplar"><span>${T('ishkun')}</span>${[1, 2, 3, 4, 5, 6, 7].map(x => `<button type="button" class="chp" data-a="krKun" data-v="${x}" data-fk="kk${x}" aria-pressed="${k.ish.includes(x)}">${KUNQ(x)}</button>`).join('')}</div>`,
      `<h2>${g[2]}</h2><p>${T('kr.3i')}</p><div class="otm-c"><span class="izoh">${T('otm.bosh')}</span>${otmTanla()}${k.fanlar.length || k.xonalar.length || k.guruhlar.length ? `<div class="chiplar fl">${k.fanlar.map((n, i) => `<button type="button" class="chp olib" data-a="krFanOl" data-v="${i}" aria-label="${T('ochir')}: ${esc(n)}">${esc(n)}${bel('yop')}</button>`).join('')}${k.guruhlar.map((x, i) => `<button type="button" class="chp olib" data-a="krGurOl" data-v="${i}" aria-label="${T('ochir')}: ${esc(x.nom)}">${esc(x.nom)}${bel('yop')}</button>`).join('')}${k.xonalar.map((x, i) => `<button type="button" class="chp olib" data-a="krXonOl" data-v="${i}" aria-label="${T('ochir')}: ${esc(x.nom)}">${esc(x.nom + ', ' + x.bino)}${bel('yop')}</button>`).join('')}</div>` : ''}</div>${[['fan', 'fanlar'], ['guruh', 'guruhlar'], ['xona', 'xonalar']].map(([m, n]) => `<label class="tola">${T(n)}<input data-c="krS" data-m="${m}" data-fk="k${m}" value="${esc(k[m])}" placeholder="${T(m === 'fan' && k.fanlar.length ? 'otm.fanP' : m === 'xona' && k.xonalar.length ? 'otm.xonP' : m === 'guruh' && k.guruhlar.length ? 'otm.gurP' : 'kr.' + m)}"></label>`).join('')}`][k.q];
    return `<section class="krish"><div class="kr-ch">${k.q ? `<ol class="qdm">${g.map((x, i) => `<li class="${i + 1 === k.q ? 'on' : i + 1 < k.q ? 'ot' : ''}"><span class="yash">${x}</span></li>`).join('')}</ol>` : ''}${chap}${k.q ? `<div class="tugmalar"><button type="button" class="tg kat" data-a="krOrqa">${T('orqa')}</button><button type="button" class="tg asos kat" data-a="krOldin">${T(k.q === 3 ? 'kr.tayyor' : 'davomet')}</button></div>` : ''}</div>
      <div class="kr-o" aria-hidden="true"><div class="kr-t">${q.map((p, i) => `<div class="kr-p" style="top:${h(p.b)};height:${((p.t - p.b) / (t - b) * 100).toFixed(2)}%"><b>${p.n}</b><span>${soat(p.b)}</span><span class="kr-kk">${k.ish.map((d, j) => { const z = (i * 5 + j * 7 + i * j) % 9; return `<i class="${z < 4 ? 't-' + TURLAR[z] : ''}" style="--c:${RANGLAR[(i * 2 + j) % 6]}"></i>`; }).join('')}</span></div>`).join('')}<div class="kr-c"><i></i></div></div></div></section>`;
  }
  const aduVaqt = i => ({ id: yangiId(), nom: T(i ? 'otm.vq2' : 'otm.vq1'), namuna: false, qol: {}, ...nusxa(DJ_OTM.VAQT[i]) });
  const vaqtYoq = () => DJ_OTM.VAQT.findIndex((_, i) => !S.andozalar.some(a => DJ_OTM.vaqtmi(a) === i));
  function xonQoy(Y, x) { let b = Y.binolar.find(z => z.nom === x.bino); if (!b) Y.binolar.push(b = { id: yangiId(), nom: x.bino }); if (!Y.xonalar.some(z => z.nom === x.nom && z.bino === b.id)) Y.xonalar.push({ id: yangiId(), nom: x.nom, bino: b.id, sigim: x.sigim }); }
  function gurQoy(Y, x) { if (!Y.guruhlar.some(z => DJ_ICS.past(z.nom) === DJ_ICS.past(x.nom))) Y.guruhlar.push({ id: yangiId(), nom: x.nom, son: x.sigim }); }
  function krTugat(n) {
    const S0 = DJ.boshHolat(), k = kir, bol = s => [...new Set(s.split(/[,;\n]+/).map(x => x.trim()).filter(Boolean))].slice(0, 60);
    if (k.otm.tur === 'adu' && !k.teg) S0.andozalar = [aduVaqt(0)]; else Object.assign(S0.andozalar[0], k.a, { namuna: !k.teg }); Object.assign(S0.semestrlar[0], { bosh: k.bosh, tug: k.tug, birinchi: k.birinchi, ish: k.ish });
    S0.otm = { tur: k.otm.tur, nom: k.otm.tur === 'boshqa' ? k.otm.nom.trim() : '' }; S0.fanlar = [...new Set(k.fanlar.concat(bol(k.fan)))].map((nom, i) => ({ id: yangiId(), nom, qisqa: '', rang: RANGLAR[i % RANGLAR.length] })); S0.guruhlar = bol(k.guruh).map(nom => ({ id: yangiId(), nom, son: 0 })); S0.xonalar = bol(k.xona).map(nom => ({ id: yangiId(), nom, bino: '', sigim: 0 })); k.xonalar.forEach(x => xonQoy(S0, x)); k.guruhlar.forEach(x => gurQoy(S0, x));
    S0.bayramlar = bayYasa(k.bosh, k.tug); V.sana = hz().sana < k.bosh ? k.bosh : hz().sana > k.tug ? k.tug : hz().sana; kir = null; qoy(S0, '', true); tarix = []; chiz(); xabar(T('kr.tayyorX')); scrollTo(0, 0);
  }
  const bayYasa = (a, b) => DJ.bayramTaklif(a, b).map(x => ({ id: yangiId(), bosh: x.bosh, tug: x.tug, nom: T('by.' + x.kalit) + (x.kochgan ? ' (' + T('by.kochgan') + ')' : ''), taxminiy: !!x.taxminiy }));
  function namuna() {
    const Y = DJ.boshHolat(), a = Y.andozalar[0].id, b = qosh(dush(hz().sana), -49), n = ROY('nm.fan'), id = yangiId; Y.namuna = true; Y.ism = T('nm.ism');
    Object.assign(Y.semestrlar[0], { bosh: b, tug: qosh(b, 16 * 7 - 2) });
    Y.fanlar = n.map((nom, i) => ({ id: 'nf' + i, nom, qisqa: '', rang: RANGLAR[i] })); Y.guruhlar = ['101', '102', '205'].map((nom, i) => ({ id: 'ng' + i, nom: T('nm.guruh', { n: nom }), son: [24, 26, 22][i] })); Y.binolar = [1, 2].map(i => ({ id: 'nb' + i, nom: T('nm.bino', { n: i }) }));
    Y.xonalar = [['12', 'nb1', 60], ['214', 'nb1', 30], ['7', 'nb2', 30]].map(([nom, bino, sigim], i) => ({ id: 'nx' + i, nom, bino, sigim }));
    const q = (kun, para, fan, tur, g, x, z) => Y.darslar.push({ id: id(), sem: Y.sem, fan: 'nf' + fan, tur, guruhlar: g.map(i => 'ng' + i), xona: 'nx' + x, andoza: a, para, son: 1, v: null, izoh: '', hafta: 'har', danH: null, gachaH: null, ist: {}, kun, ...z });
    q(1, 1, 0, 'maruza', [0, 1], 0); q(1, 2, 0, 'amaliy', [0], 1); q(1, 4, 2, 'lab', [2], 2); q(2, 2, 1, 'maruza', [0, 1], 0); q(2, 3, 0, 'amaliy', [1], 1); q(2, 5, 3, 'seminar', [2], 1, { hafta: 'toq' }); q(3, 1, 1, 'amaliy', [0], 1); q(3, 2, 1, 'amaliy', [1], 1); q(3, 4, 2, 'maruza', [2], 0); q(4, 3, 3, 'maruza', [2], 0); q(4, 4, 2, 'lab', [2], 2, { son: 2, hafta: 'juft' }); q(5, 1, 0, 'seminar', [0], 1); q(5, 2, 3, 'amaliy', [2], 1); q(5, 4, 1, 'lab', [0], 2); q(6, 2, 2, 'mustaqil', [2], 1); q(6, 3, 3, 'seminar', [2], 2, { hafta: 'juft' });
    Y.bayramlar = bayYasa(b, Y.semestrlar[0].tug).filter(x => x.bosh <= Y.semestrlar[0].tug); return Y;
  }

  /* ================= DARS OYNASI ================= */
  function darsOyna(o, yangi) {   // o: hodisa yoki {sana, para}
    if (!yangi) D = { k: o.k, id: o.id, asl: o.asl, bir: o.bir, x: { fan: o.fan, tur: o.tur, guruhlar: o.guruhlar.slice(), xona: o.xona, andoza: o.andoza, para: o.para, son: o.son, v: o.v, izoh: o.izoh, sana: o.sana }, o };
    else { const l = S.darslar[S.darslar.length - 1], f = S.fanlar[0], sem = DJ.semTop(S, o.sana) || DJ.joriySem(S), s = o.sana >= sem.bosh && o.sana <= sem.tug ? o.sana : sem.bosh; D = { yangi: true, x: { fan: l ? l.fan : f ? f.id : '', tur: 'maruza', guruhlar: [], xona: '', andoza: o.andoza || S.andozalar[0].id, para: o.para || 1, son: 1, v: null, izoh: '', sana: s } }; if (D.x.fan) eslab(D.x.fan); }
    const d = !yangi && top(S.darslar, D.id); D.x.hafta = yangi ? 'har' : d.bir ? 'bir' : d.hafta; D.x.danH = d ? d.danH : null; D.x.gachaH = d ? d.gachaH : null; D.asos = nusxa(D.x); D.qosh = null; oynaChiz(); och(oyna);
  }
  // fan tanlanganda oxirgi marta shu fan uchun ishlatilgan tur, guruh va xona o'zi qo'yiladi
  function eslab(f) { const l = S.darslar.filter(d => d.fan === f).pop(); if (l && D.yangi) Object.assign(D.x, { tur: l.tur, guruhlar: l.guruhlar.slice(), xona: l.xona }); }
  function och(d) { if (!d.open) d.showModal(); }
  const chip = (a, v, on, m, q) => `<button type="button" class="chp" data-a="${a}" data-v="${esc(v)}" data-fk="${a}-${esc(v)}" aria-pressed="${!!on}" ${q || ''}>${m}</button>`;
  const yangiB = (k, m) => D.qosh === k ? `<form class="yn" data-f="tezQosh" data-v="${k}"><input name="nom" maxlength="200" placeholder="${m}" aria-label="${m}" data-fk="tez"><button class="tg asos">${T('qosh')}</button></form>` : `<button type="button" class="chp qo" data-a="tez" data-v="${k}">${bel('qosh')}${S[k].length ? T('yangi') : m}</button>`;
  function oynaChiz() {
    const x = D.x, a = top(S.andozalar, x.andoza) || S.andozalar[0], q = DJ.qongiroq(a), f = document.activeElement && oyna.contains(document.activeElement) ? document.activeElement.getAttribute('data-fk') : null, y = ($('.on-t', oyna) || {}).scrollTop || 0;
    const sem = DJ.semTop(S, x.sana) || DJ.joriySem(S), v = DJ.vaqt(S, x), tq = x.fan ? DJ.joyTekshir(S, x, D.k) : null, o = D.o, wn = DJ.hafta(sem, x.sana), yoq = o && !sanaladi(o), j = DJ.haftalar(sem);
    oyna.innerHTML = `<div class="on-b" style="--c:${x.fan ? FAN(x.fan).rang : 'var(--acc)'}"><div><h2>${D.yangi ? T('yangiDars') : esc(FAN(x.fan).nom)}</h2><p>${KUNU(hk(x.sana))}, ${sanaM(x.sana)} · ${soat(v.b)}–${soat(v.t)}${o && sanaladi(o) ? ' · <b>' + T('nchi', { n: o.n, j: o.jami }) + '</b>' : ''}</p></div><button type="button" class="ik" data-a="yop" aria-label="${T('yop')}">${bel('yop')}</button></div><div class="on-t">
      ${o && holatM(o) ? `<div class="holat"><span>${esc(holatM(o))}</span>${o.holat === 'bekor' || o.holat === 'kochgan' ? `<button type="button" class="tg" data-a="tikla">${T('tikla')}</button>` : ''}${yoq ? `<button type="button" class="tg" data-a="joy" data-k="${esc(o.k)}">${T('joytop')}</button>` : ''}</div>` : ''}
      <fieldset><legend>${T('fan')}</legend><div class="chiplar">${S.fanlar.map(z => chip('xFan', z.id, z.id === x.fan, `<i class="nuq t-maruza" style="--c:${z.rang}"></i>${esc(z.nom)}`)).join('')}${yangiB('fanlar', T('roy.fanlar'))}</div></fieldset>
      <fieldset><legend>${T('turi')}</legend><div class="chiplar">${TURLAR.map(t => chip('xTur', t, t === x.tur, `<i class="nuq t-${t}" style="--c:${x.fan ? FAN(x.fan).rang : 'var(--acc)'}"></i>${T('tur.' + t)}`)).join('')}</div></fieldset>
      <div class="ikkita"><fieldset><legend>${T('guruhlar')}</legend><div class="chiplar">${S.guruhlar.map(z => chip('xGur', z.id, x.guruhlar.includes(z.id), esc(z.nom))).join('')}${yangiB('guruhlar', T('roy.guruhlar'))}</div></fieldset>
      <fieldset><legend>${T('xona')}</legend><div class="chiplar">${S.xonalar.map(z => chip('xXon', z.id, z.id === x.xona, esc(XONB(z.id)))).join('')}${yangiB('xonalar', T('roy.xonalar'))}</div></fieldset></div>
      <fieldset><legend>${T('qachon')}</legend><div class="chiplar">${[1, 2, 3, 4, 5, 6, 7].filter(k => k < 7 || sem.ish.includes(7) || hk(x.sana) === 7).map(k => chip('xKun', k, hk(x.sana) === k, KUNQ(k))).join('')}<label class="inl sn"><span class="yash">${T('sanasi')}</span><input type="date" data-c="xSana" data-fk="xs" value="${x.sana}" title="${T('sanasi')}"></label></div>
      ${S.andozalar.length > 1 ? `<div class="chiplar">${S.andozalar.map(z => chip('xAnd', z.id, z === a, esc(andNom(z)))).join('')}</div>` : ''}
      <div class="paratan">${q.map(p => `<button type="button" data-a="xPara" data-v="${p.n}" data-fk="xp${p.n}" aria-pressed="${!x.v && p.n >= x.para && p.n < x.para + x.son}"><b>${p.n}</b><small>${soat(p.b)}</small></button>`).join('')}</div>
      <div class="chiplar">${chip('xSon', x.son - 1, 0, '−', x.son < 2 || x.v ? 'disabled aria-label="-1"' : 'aria-label="-1"')}<span class="on-son">${T('paraN', { n: x.son })}</span>${chip('xSon', x.son + 1, 0, '+', x.para + x.son > q.length || x.v ? 'disabled aria-label="+1"' : 'aria-label="+1"')}${chip('xV', 1, x.v, T('boshqaV'))}${x.v ? `<label class="inl"><input type="time" data-c="xV" data-i="0" data-fk="v0" value="${soat(x.v[0])}" aria-label="${T('boshi', { n: '' })}"></label><label class="inl"><input type="time" data-c="xV" data-i="1" data-fk="v1" value="${soat(x.v[1])}" aria-label="${T('oxiri', { n: '' })}"></label>` : ''}</div></fieldset>
      <fieldset><legend>${T('takrorlanish')}</legend><div class="chiplar">${(D.yangi ? ['har', 'toq', 'juft', 'bir'] : D.bir ? ['bir'] : ['har', 'toq', 'juft']).map(k => chip('xHafta', k, x.hafta === k, T('r.' + k))).join('')}</div>${x.hafta !== 'bir' ? `<div class="qator oral"><label>${T('danH')}<input type="number" min="1" max="${j}" data-c="xH" data-m="danH" data-fk="dh" value="${x.danH || ''}" placeholder="1"></label><label>${T('gachaH')}<input type="number" min="1" max="${j}" data-c="xH" data-m="gachaH" data-fk="gh" value="${x.gachaH || ''}" placeholder="${j}"></label><span class="izoh">${T('hozirgiH', { n: wn, t: toqN(sem, wn) })}</span></div>` : ''}</fieldset>
      <fieldset><legend>${T('izoh')}</legend><textarea rows="2" maxlength="1000" data-c="xIzoh" data-fk="xi" placeholder="${T('izohP')}">${esc(x.izoh)}</textarea></fieldset></div>
      <div class="on-o">${tq ? `<p class="ogoh kich">${bel('ogoh')}<span>${tq.tur === 'vaqt' ? T('t.vaqt') : T('t.bino', { n: Math.max(tq.x.b - v.t, v.b - tq.x.t), k: S.yol })}: ${esc(FAN(tq.x.fan).nom)}, ${soat(tq.x.b)}–${soat(tq.x.t)}</span></p>` : ''}<div class="tugmalar">${D.yangi ? '' : `<button type="button" class="ik" data-a="xOchir" aria-label="${T('ochir')}" title="${T('ochir')}">${bel('savat')}</button><button type="button" class="ik" data-a="xNusxa" aria-label="${T('nusxala')}" title="${T('nusxala')}">${bel('nusxa')}</button>`}<button type="button" class="tg asos kat" data-a="xSaqla" ${x.fan ? '' : 'disabled'}>${T(D.yangi ? 'jadvalga' : 'saqla')}</button></div></div>`;
    const t = $('.on-t', oyna); t.scrollTop = y; const e = D.qosh ? $('[data-fk="tez"]', oyna) : f && $(`[data-fk="${CSS.escape(f)}"]`, oyna); if (e) e.focus({ preventScroll: !D.qosh });
  }
  function xSaqla() {
    const x = D.x, a = D.asos;
    if (D.yangi) { if (D.x.hafta !== 'bir' && !DJ.semTop(S, x.sana)) { xabar(T('semtash')); return; } const { sana, hafta, ...q } = x, sem = DJ.semTop(S, sana) || DJ.joriySem(S), Y = DJ.qoshDars(S, hafta === 'bir' ? { ...q, danH: null, gachaH: null, sem: sem.id, bir: sana } : { ...q, sem: sem.id, hafta, kun: hk(sana) });
      const w = DJ.hafta(sem, sana); if ((hafta === 'toq') !== DJ.toqmi(sem, w) && (hafta === 'toq' || hafta === 'juft')) V.sana = qosh(sana, w < DJ.haftalar(sem) ? 7 : -7); else V.sana = sana; oyna.close(); qoy(Y, T('qoshildi')); return; }
    const q = {}; for (const k in x) if (JSON.stringify(x[k]) !== JSON.stringify(a[k])) q[k] = x[k];
    if (!Object.keys(q).length) { oyna.close(); return; }
    const qator = 'hafta' in q || 'danH' in q || 'gachaH' in q, bosh = q.sana && dush(q.sana) !== dush(D.asl);
    if (D.bir) { delete q.hafta; oyna.close(); qoy(DJ.ozgartir(S, D.id, D.asl, q, 'bu')); return; }
    if (bosh && !qator) { oyna.close(); qoy(DJ.ozgartir(S, D.id, D.asl, q, 'bu'), T('kochdi1')); return; }
    if (bosh) { xabar(T('birbir')); return; }
    const { id, asl } = D; qamrovSora(T('qm.saqla'), id, asl, w => { oyna.close(); qoy(DJ.ozgartir(S, id, asl, q, w)); }, qator);
  }
  function qamrovSora(sar, id, asl, cb, qator, xavf, bekor) {
    const d = top(S.darslar, id), l = DJ.aslSanalar(S, d), k = l.filter(s => s >= asl).length, bor = l.some(s => s < asl);
    sorov.innerHTML = `<h2>${sar}</h2><div class="qm">${qator ? '' : `<button type="button" data-w="bu"><b>${T('qm.bu')}</b><small>${KUNU(hk(asl))}, ${sanaM(asl)}</small></button>`}${bor ? `<button type="button" data-w="keyin"><b>${T('qm.keyin')}</b><small>${T('nta', { n: k })}</small></button>` : ''}<button type="button" data-w="hamma" class="${xavf ? 'xavf' : ''}"><b>${T('qm.hamma')}</b><small>${T('nta', { n: l.length })}</small></button></div><button type="button" class="tg" data-w="">${T('bekor')}</button>`;
    sorov.onclick = e => { const b = e.target.closest('[data-w]'); if (!b) return; sorov.returnValue = b.dataset.w; sorov.close(b.dataset.w); };
    sorov.onclose = () => { const w = sorov.returnValue; sorov.returnValue = ''; if (w) cb(w); else if (bekor) bekor(); }; sorov.returnValue = ''; och(sorov);
  }
  function sora(sar, matn, ha, cb, xavf) { sorov.innerHTML = `<h2>${sar}</h2><p>${matn}</p><div class="tugmalar"><button type="button" class="tg" data-w="">${T('bekor')}</button><button type="button" class="tg ${xavf ? 'xavf' : 'asos'}" data-w="ha">${ha}</button></div>`; sorov.onclick = e => { const b = e.target.closest('[data-w]'); if (b) sorov.close(b.dataset.w); }; sorov.onclose = () => { const w = sorov.returnValue; sorov.returnValue = ''; if (w) cb(); }; sorov.returnValue = ''; och(sorov); }
  function joyOyna(k) {
    const o = DJ.hodisalar(S).find(x => x.k === k); if (!o) return; const j = DJ.boshJoylar(S, o, hz().sana, 6); D = { joy: o };
    oyna.innerHTML = `<div class="on-b" style="--c:${FAN(o.fan).rang}"><div><h2>${T('joy.bosh')}</h2><p>${esc(FAN(o.fan).nom)} · ${sanaM(o.asl)}${GUR(o.guruhlar) ? ' · ' + esc(GUR(o.guruhlar)) : ''}</p></div><button type="button" class="ik" data-a="yop" aria-label="${T('yop')}">${bel('yop')}</button></div><div class="on-t"><p>${T(j.length ? 'joy.izoh' : 'joy.yoq')}</p><div class="qm">${j.map(x => `<button type="button" data-a="joyQoy" data-s="${x.sana}" data-p="${x.para}"><b>${KUNU(hk(x.sana))}, ${sanaM(x.sana)}</b><small>${T('paraS', { n: x.para, s: soat(x.b) + '–' + soat(x.t) })}${x.bosh ? ' · ' + T('joy.bkun') : ''}</small></button>`).join('')}</div></div>`; och(oyna);
  }

  /* ================= TA'LIM MUASSASASI VA O'QUV REJA ================= */
  const oh = () => S ? S.otm : kir.otm, SHN = { k: 'otm.k', e: 'otm.e', s: 'otm.s', m: 'otm.mas' };
  const otmTanla = () => `<div class="chiplar fl" role="group" aria-label="${T('otm.bosh')}">${chip('otmTur', 'adu', oh().tur === 'adu', T('otm.adu'))}${chip('otmTur', 'boshqa', oh().tur === 'boshqa', T('otm.boshqa'))}</div>${oh().tur === 'boshqa' ? `<label class="tola">${T('otm.nomi')}<input data-c="otmNom" data-fk="otn" maxlength="160" value="${esc(oh().nom)}"></label>` : oh().tur === 'adu' && !DJ_U.kod() ? `<form class="otm-k" data-f="uKod"><label class="tola" for="ukod">${T('u.kod')}</label><div><input id="ukod" name="kod" data-fk="uk" maxlength="40" autocomplete="off" autocapitalize="none" spellcheck="false" aria-describedby="uk-i uk-x"><button class="tg asos">${T('u.och')}</button></div><p class="izoh" id="uk-i">${T('u.kodI')}</p><p class="u-x" id="uk-x" role="alert"></p></form>` : oh().tur === 'adu' ? `${S ? `<button type="button" class="tg asos" data-a="uOch" data-fk="uo">${bel('tick')}<span>${T('u.dars')}</span></button>` : ''}<button type="button" class="tg" data-a="otmOch" data-fk="oto">${bel('tick')}<span>${T('otm.och')}</span></button><button type="button" class="tg" data-a="xonOch" data-fk="otx">${bel('tick')}<span>${T('otm.xoch')}</span></button><button type="button" class="tg" data-a="gurOch" data-fk="otg">${bel('tick')}<span>${T('otm.goch')}</span></button>${S && vaqtYoq() >= 0 ? `<button type="button" class="tg" data-a="otmVaqt" data-v="${vaqtYoq()}" data-fk="ots">${bel('soat')}<span>${T(vaqtYoq() ? 'otm.vqQ2' : 'otm.vqQ1')}</span></button>` : ''}<p class="izoh">${T('otm.manba', { y: '2025/2026' })}${!S && !kir.teg ? ' ' + T('otm.vqT') : ''}</p>` : ''}`;
  const borFan = n => (S ? S.fanlar.map(f => f.nom) : kir.fanlar.concat(kir.fan.split(/[,;\n]+/))).some(x => DJ_ICS.past(x.trim()) === DJ_ICS.past(n));
  function otmOyna(hol) {
    const t = D.otm, A = window.DJ_ADU, f = document.activeElement && oyna.contains(document.activeElement) ? document.activeElement.getAttribute('data-fk') : null, y = ($('.on-t', oyna) || {}).scrollTop || 0; let ich = '', ost = '';
    if (!A) ich = hol === 'xato' ? `<p>${T('otm.xato')}</p><button type="button" class="tg" data-a="otmOch">${T('otm.qayta')}</button>` : `<p role="status">${T('otm.yuk')}…</p>`;
    else {
      const m = DJ_OTM.moslash(A, t, hz().sana); Object.assign(t, { sh: m.sh, yon: m.yon, kurs: m.kurs, sem: m.sem });
      const qat = (k, l, h) => `<fieldset><legend>${h}</legend><div class="chiplar">${l.map(([v, n]) => chip('otmT', k + ':' + v, String(t[k]) === String(v), n)).join('')}</div></fieldset>`, soat4 = x => [['m', 'maruza'], ['a', 'amaliy'], ['l', 'lab'], ['s', 'seminar']].filter(([k]) => x[k]).map(([k, n]) => T('tur.' + n).toLowerCase() + ' ' + x[k]);
      ich = `<div class="otm-s">${qat('d', [['b', T('otm.b')], ['m', T('otm.m')]], T('otm.daraja'))}${qat('sh', m.sh_.map(s => [s, T(SHN[s])]), T('otm.shakl'))}<label class="tola">${T('otm.yon')}<select data-c="otmYon" data-fk="oty"><option value="">${T('otm.yonT')}</option>${m.yo.map(i => `<option value="${i}" ${i === m.yon ? 'selected' : ''}>${esc(A.yon[i])}</option>`).join('')}</select></label>
        ${m.r ? `<div class="chiplar">${m.ku.map(k => chip('otmT', 'kurs:' + k, k === m.kurs, T('otm.kurs', { n: k }))).join('')}</div><div class="chiplar">${m.se.map(k => chip('otmT', 'sem:' + k, k === m.sem, T('otm.semn', { n: k }))).join('')}</div><p class="izoh">${T(m.r[2] === m.qabul ? 'otm.reja' : 'otm.yaqin', { q: m.r[2], y: A.yil })}</p>` : ''}</div>
        ${m.r ? `<div class="otm-h"><h3>${T('otm.belgila')}</h3><span class="izoh">${T('otm.soni', { n: m.l.length })}</span></div><ul class="imp">${m.l.map((x, i) => { const b = borFan(x.nom); return `<li><label class="${b ? 'bor' : ''}"><input type="checkbox" data-c="otmFan" data-fk="of${i}" value="${esc(x.nom)}" ${b || t.tan.includes(x.nom) ? 'checked' : ''} ${b ? 'disabled' : ''}><span><b>${esc(x.nom)}</b><small>${[x.kr ? T('otm.kredit', { n: x.kr }) : '', ...soat4(x), x.tanlov ? T('otm.tanlov') : '', b ? T('otm.bor') : ''].filter(Boolean).join(' · ')}</small></span></label></li>`; }).join('')}</ul>` : ''}`;
      ost = `<div class="on-o"><div class="tugmalar"><button type="button" class="tg asos kat" data-a="otmQosh" ${t.tan.length ? '' : 'disabled'}>${T(t.tan.length ? 'otm.qosh' : 'otm.belgila', { n: t.tan.length })}</button></div></div>`;
    }
    oyna.innerHTML = `<div class="on-b"><div><h2>${T('otm.och')}</h2><p>${T('otm.adu')}</p></div><button type="button" class="ik" data-a="yop" aria-label="${T('yop')}">${bel('yop')}</button></div><div class="on-t">${ich}</div>${ost}`; och(oyna);
    $('.on-t', oyna).scrollTop = y; const e = f && $(`[data-fk="${CSS.escape(f)}"]`, oyna); if (e) e.focus({ preventScroll: true });
  }

  /* o'qituvchining o'z darslari: Google kirish, bir martalik bog'lanish, tasdiqlab qo'shish (ustoz.js) */
  const uAnd = (Y, i) => { let a = Y.andozalar.find(z => DJ_OTM.vaqtmi(z) === i); if (!a) Y.andozalar.push(a = aduVaqt(i)); return a; };
  const uBor = x => { const f = S.fanlar.find(z => DJ_ICS.past(z.nom) === DJ_ICS.past(x.fan)), a = S.andozalar.find(z => DJ_OTM.vaqtmi(z) === x.dual), sem = DJ.joriySem(S).id; return !!f && !!a && S.darslar.some(d => d.sem === sem && d.fan === f.id && d.andoza === a.id && d.kun === x.kun && d.para === x.para && d.hafta === x.t); };
  function uOyna() {
    const u = D.ust, m = window.SSO && SSO.user; let ich = '', ost = '';
    if (u.q === 'yuk') ich = `<p role="status">${T('u.yuk')}…</p>`;
    else if (u.q === 'kir') ich = `<p>${T('u.kirI')}</p><button type="button" class="tg asos" data-a="uKir">${T('u.kir')}</button>`;
    else if (u.q === 'xato') ich = `<p role="alert">${T('u.tarmoq')}</p><button type="button" class="tg" data-a="uOch">${T('otm.qayta')}</button>`;
    else if (u.q === 'bekor') ich = `<p role="alert">${T('u.bekor')}</p>`;
    else if (u.q === 'bog') ich = `<form class="otm-k" data-f="uBog"><p>${T('u.bogI')}</p><label class="tola" for="unom">${T('u.nom')}</label><div><input id="unom" name="nom" maxlength="80" autocomplete="off" spellcheck="false" placeholder="VALIYEV A. B." aria-describedby="un-i un-x"><button class="tg asos">${T('u.top')}</button></div><p class="izoh" id="un-i">${T('u.bir')}</p><p class="u-x" id="un-x" role="alert"></p></form>`;
    else {
      const l = u.r.dars, tan = l.filter(x => x.ol && !uBor(x)).length;
      ich = `<p>${T('u.nusxa', { s: u.r.hafta.map(s => orM(s, qosh(s, 5))).join(', ') })}</p>${l.length ? `<ul class="imp u-l">${l.map((x, i) => { const b = uBor(x); return `<li><label class="${b ? 'bor' : ''}"><input type="checkbox" data-c="uBel" data-m="${i}" ${b || x.ol ? 'checked' : ''} ${b ? 'disabled' : ''}><span><b>${esc(x.fan)}</b><small>${[KUNU(x.kun) + ', ' + T('paraS', { n: x.para, s: x.s }), T('tur.' + x.tur).toLowerCase(), esc(x.guruhlar.map(g => g.nom).join(', ')), esc(x.xona), x.h.length === u.r.hafta.length ? '' : T('u.faqat', { s: x.h.map(s => sanaM(s)).join(', ') }), b ? T('otm.bor') : ''].filter(Boolean).join(' · ')}</small></span></label><select data-c="uTak" data-m="${i}" aria-label="${T('u.tak')}: ${esc(x.fan)}" ${b ? 'disabled' : ''}>${[['har', 'u.har'], ['toq', 'u.toq'], ['juft', 'u.juft']].map(([t, m]) => `<option value="${t}" ${t === x.t ? 'selected' : ''}>${T(m)}</option>`).join('')}</select></li>`; }).join('')}</ul>` : `<p>${T('u.bosh')}</p>`}`;
      if (l.length) ost = `<div class="on-o"><div class="tugmalar"><button type="button" class="tg asos kat" data-a="uQosh" ${tan ? '' : 'disabled'}>${T(tan ? 'u.qosh' : 'u.belgila', { n: tan })}</button></div></div>`;
    }
    const y = ($('.on-t', oyna) || {}).scrollTop || 0;
    oyna.innerHTML = `<div class="on-b"><div><h2>${T('u.dars')}</h2><p>${u.q === 'dars' ? esc(u.r.nom) + (u.r.kafedra ? ' · ' + esc(u.r.kafedra) : '') : u.q === 'bog' && m ? esc(m.email) : T('otm.adu')}</p></div><button type="button" class="ik" data-a="yop" aria-label="${T('yop')}">${bel('yop')}</button></div><div class="on-t${u.q === 'dars' ? '' : ' u-t'}">${ich}</div>${ost}`; och(oyna); $('.on-t', oyna).scrollTop = y;
  }
  async function uYur() {   // qaysi bosqichdaligini server javobidan biladi
    const d = D = { ust: { q: 'yuk' } }, yoz1 = (q, r) => { if (D === d && oyna.open) { d.ust = { q, r }; uOyna(); } }; uOyna();
    try {
      for (let i = 0; i < 40 && !window.SSO; i++) await new Promise(k => setTimeout(k, 250));
      if (!window.SSO) return yoz1('xato');
      if (!SSO.user) { let esla = null; try { esla = localStorage.getItem('sso:hint'); } catch (e) { /* xotira yopiq */ } for (let i = 0; esla && i < 32 && !SSO.user; i++) await new Promise(k => setTimeout(k, 250)); }
      if (!SSO.user) return yoz1('kir');
      const b = await DJ_U.bog(); if (!b) return yoz1('bog'); if (b.h !== 'ok') return yoz1('bekor');
      const r = await DJ_U.darslar(b.i), sem = DJ.joriySem(S); r.dars.forEach(x => { x.t = DJ_U.takror(DJ, sem, x, r.hafta); x.ol = true; const p = DJ.qongiroq({ ...DJ_OTM.VAQT[x.dual], qol: {} })[x.para - 1]; x.s = p ? soat(p.b) + '–' + soat(p.t) : ''; }); r.dars.sort((a, c) => a.kun - c.kun || a.para - c.para); yoz1('dars', r);
    } catch (e) { yoz1(e.kod === 403 ? 'bekor' : 'xato'); }
  }
  function uQosh() {
    const l = D.ust.r.dars.filter(x => x.ol && !uBor(x)), sem = DJ.joriySem(S).id; let Y = nusxa(S); if (!l.length) return;
    for (const x of l) {
      const top1 = (k, n) => Y[k].find(z => DJ_ICS.past(z.nom) === DJ_ICS.past(n)), f = top1('fanlar', x.fan) || royYangi(Y, 'fanlar', x.fan), a = uAnd(Y, x.dual); x.guruhlar.forEach(g => gurQoy(Y, g)); if (x.xona) xonQoy(Y, { nom: x.xona, bino: x.bino, sigim: 0 });
      const bi = Y.binolar.find(z => z.nom === x.bino), xo = x.xona && Y.xonalar.find(z => z.nom === x.xona && bi && z.bino === bi.id);
      Y = DJ.qoshDars(Y, { sem, fan: f.id, tur: x.tur, guruhlar: x.guruhlar.map(g => top1('guruhlar', g.nom).id), xona: xo ? xo.id : '', andoza: a.id, para: x.para, kun: x.kun, hafta: x.t });
    }
    const s = DJ.joriySem(S); if (V.sana < s.bosh || V.sana > s.tug) V.sana = s.bosh; V.andoza = null; V.bolim = 'jadval'; oyna.close(); qoy(Y, T('u.qoshildi', { n: l.length })); scrollTo(0, 0);
  }

  /* xonalar: bino bo'yicha yoki qidiruv bilan */
  const TURX = { m: 'maruza', a: 'amaliy', l: 'lab', s: 'seminar' };
  const manbaR = () => D.xon.gur ? window.DJ_ADU.guruh : window.DJ_ADU.bino;
  const borXona = x => D.xon.gur ? (S ? S.guruhlar : kir.guruhlar).some(z => DJ_ICS.past(z.nom) === DJ_ICS.past(x.nom)) : S ? S.xonalar.some(z => DJ_ICS.past(z.nom) === DJ_ICS.past(x.nom) && (top(S.binolar, z.bino) || {}).nom === x.bino) : kir.xonalar.some(z => z.k === x.k);
  function xonRoyxat() {
    const t = D.xon, l = t.gur ? DJ_OTM.guruhlar(window.DJ_ADU, t.b, t.q, hz().sana) : DJ_OTM.xonalar(window.DJ_ADU, t.b, t.q), k = l.slice(0, 120);
    $('#xon-l', oyna).innerHTML = l.length ? `<div class="otm-h"><h3>${T(D.xon.gur ? 'otm.gbelgila' : 'otm.xbelgila')}</h3><span class="izoh">${T(t.gur ? 'otm.gsoni' : 'otm.xsoni', { n: l.length })}</span></div><ul class="imp">${k.map(x => { const b = borXona(x); return `<li><label class="${b ? 'bor' : ''}"><input type="checkbox" data-c="xonBel" value="${x.k}" ${b || t.tan.includes(x.k) ? 'checked' : ''} ${b ? 'disabled' : ''}><span><b>${esc(x.nom)}</b><small>${[t.q ? esc(x.bino) : '', TURX[x.tur] ? T('tur.' + TURX[x.tur]).toLowerCase() : '', t.gur && x.kurs > 0 && x.kurs < 7 ? T('otm.kurs', { n: x.kurs }) : '', t.gur ? T(SHN[x.sh]).toLowerCase() : '', x.sigim ? T(t.gur ? 'otm.kishi' : 'otm.orin', { n: x.sigim }) : '', b ? T('otm.bor') : ''].filter(Boolean).join(' · ')}</small></span></label></li>`; }).join('')}</ul>${l.length > k.length ? `<p class="izoh">${T('otm.xkop', { n: l.length - k.length })}</p>` : ''}` : `<p class="izoh">${T(D.xon.gur ? 'otm.gyoq' : 'otm.xyoq')}</p>`;
    const b = $('[data-a="xonQosh"]', oyna); b.disabled = !t.tan.length; b.textContent = t.tan.length ? T('otm.qosh', { n: t.tan.length }) : T(D.xon.gur ? 'otm.gbelgila' : 'otm.xbelgila');
    $('.otm-t', oyna).hidden = !!t.q;
    oyna.querySelectorAll('[data-a="xonBino"]').forEach(e => e.setAttribute('aria-pressed', !t.q && +e.dataset.v === t.b));
  }
  function xonOyna(hol) {
    const A = window.DJ_ADU;
    oyna.innerHTML = `<div class="on-b"><div><h2>${T(D.xon.gur ? 'otm.goch' : 'otm.xoch')}</h2><p>${T('otm.adu')}</p></div><button type="button" class="ik" data-a="yop" aria-label="${T('yop')}">${bel('yop')}</button></div><div class="on-t">${A ? `<div class="otm-s"><label class="tola">${T(D.xon.gur ? 'otm.gqid' : 'otm.xqid')}<input type="search" data-c="xonQ" data-fk="xonq" maxlength="60" autocomplete="off"></label><div class="otm-t">${manbaR().map((b, i) => chip('xonBino', i, i === D.xon.b, esc(b[0]))).join('')}</div><p class="izoh">${T(D.xon.gur ? 'otm.gmanba' : 'otm.xmanba', { s: sanaM(D.xon.gur ? A.gsana : A.xsana, 1) })}</p></div><div id="xon-l"></div>` : hol === 'xato' ? `<p>${T('otm.xato')}</p><button type="button" class="tg" data-a="${D.xon.gur ? 'gurOch' : 'xonOch'}">${T('otm.qayta')}</button>` : `<p role="status">${T('otm.yuk')}…</p>`}</div>${A ? `<div class="on-o"><div class="tugmalar"><button type="button" class="tg asos kat" data-a="xonQosh"></button></div></div>` : ''}`; och(oyna); if (A) xonRoyxat();
  }

  /* ================= IMPORT OYNALARI ================= */
  function impOyna(sar, izoh, qator, tug, cb) { imp = { cb, n: qator.length }; D = null; oyna.innerHTML = `<div class="on-b"><div><h2>${sar}</h2><p>${izoh}</p></div><button type="button" class="ik" data-a="yop" aria-label="${T('yop')}">${bel('yop')}</button></div><div class="on-t"><ul class="imp">${qator.join('')}</ul></div><div class="on-o"><div class="tugmalar"><button type="button" class="tg asos kat" data-a="impQoy">${tug}</button></div></div>`; och(oyna); }
  function icsOch(matn) {
    const oxir = S.semestrlar.map(s => s.tug).sort().pop(), r = DJ_ICS.icsOqi(matn, oxir); if (!r) { xabar(T('ics.xato')); return; }
    const oz = new Map(DJ_ICS.tadbirlar(S, L()).map(t => [t.id, DJ_ICS.iz(t)])), l = r.tadbir.filter(t => oz.get(t.id) !== DJ_ICS.iz(t)), bir = r.tadbir.length - l.length, och2 = r.bekor.filter(i => top(S.darslar, i));
    if (!l.length && !och2.length) { xabar(bir ? T('ics.bir', { n: bir }) : T('ics.yoq')); return; }
    const ich = t => S.semestrlar.some(s => t.sana <= s.tug && t.oxir >= s.bosh);
    const q = l.map((t, i) => `<li><label><input type="checkbox" data-i="${i}" ${ich(t) ? 'checked' : 'disabled'}><span><b>${esc(t.sarlavha)}</b><small>${KUNQ(hk(t.sana))}, ${sanaM(t.sana)}${t.inter ? ' – ' + sanaM(t.oxir) : ''} · ${soat(t.b)}–${soat(t.t)}${t.joy ? ' · ' + esc(t.joy) : ''}</small></span><em>${!ich(t) ? T('ics.tash') : oz.has(t.id) ? T('ics.yan') : t.inter === 2 ? T('ics.oralab') : t.inter ? T('r.har') : T('r.bir')}</em></label></li>`)
      .concat(och2.map(i => `<li><label><input type="checkbox" data-o="${i}"><span><b>${esc(FAN(top(S.darslar, i).fan).nom)}</b><small>${T('ics.ochgan')}</small></span><em class="kam">${T('ochir')}</em></label></li>`));
    impOyna(T('ics.bosh'), T('ics.topildi', { n: r.tadbir.length, b: bir }) + (r.kunlik ? ' ' + T('ics.kunlik', { n: r.kunlik }) : '') + (r.xato ? ' ' + T('ics.murakkab', { n: r.xato }) : ''), q, T('ics.kirit'), () => {
      const z = $$('[data-i]:checked', oyna).map(e => l[+e.dataset.i]), oc = $$('[data-o]:checked', oyna).map(e => e.dataset.o), a = DJ_ICS.qabul(S, z, L()); a.S.darslar = a.S.darslar.filter(d => !oc.includes(d.id)); oyna.close(); qoy(a.S, T('ics.kirdi', { y: a.yangi, z: a.yangilandi })); });
  }
  const gurK = s => DJ_ICS.past(s).replace(/guruh|группа|гр\.|group|班/g, '').replace(/[\s-]+/g, '');   // "101" va "101-guruh" bitta guruh
  function excelOch() {
    const a = S.andozalar[0], r = DJ_OQI.oqi($('#excel').value, DJ.qongiroq(a)); if (!r) { xabar(T('ex.xato')); return; }
    const kat = (i, m, v, q) => `<input data-e="${i}" data-m="${m}" value="${esc(v)}" ${q}>`;
    impOyna(T('ex.bosh', { n: r.darslar.length }), T('ex.izoh'), r.darslar.map((d, i) => `<li class="ex"><input type="checkbox" data-i="${i}" checked aria-label="${esc(d.fan)}"><b>${KUNQ(d.kun)} · ${d.para}</b>${kat(i, 'fan', d.fan, `aria-label="${T('fan')}" class="keng"`)}<select data-e="${i}" data-m="tur" aria-label="${T('turi')}">${TURLAR.map(t => `<option value="${t}" ${t === d.tur ? 'selected' : ''}>${T('tur.' + t)}</option>`).join('')}</select>${kat(i, 'guruh', d.guruh.join(', '), `aria-label="${T('guruh')}" placeholder="${T('guruh')}"`)}${kat(i, 'xona', d.xona, `aria-label="${T('xona')}" placeholder="${T('xona')}"`)}<select data-e="${i}" data-m="hafta" aria-label="${T('takrorlanish')}">${['har', 'toq', 'juft'].map(t => `<option value="${t}" ${t === d.hafta ? 'selected' : ''}>${T('r.' + t)}</option>`).join('')}</select></li>`), T('ics.kirit'), () => {
      const Y = nusxa(S), N = DJ_ICS.nomdan; let n = 0;
      $$('[data-i]:checked', oyna).forEach(c => { const i = +c.dataset.i, g = m => $(`[data-e="${i}"][data-m="${m}"]`, oyna).value.trim(), d = r.darslar[i]; if (!g('fan')) return; n++;
        Y.darslar.push({ id: yangiId(), sem: Y.sem, fan: N(Y.fanlar, g('fan'), nom => ({ id: yangiId(), nom, qisqa: '', rang: RANGLAR[Y.fanlar.length % RANGLAR.length] })), tur: g('tur'), guruhlar: g('guruh').split(/\s*[,;]\s*/).filter(Boolean).map(z => { const y = Y.guruhlar.find(w => gurK(w.nom) === gurK(z)); return y ? y.id : N(Y.guruhlar, z, nom => ({ id: yangiId(), nom, son: 0 })); }), xona: N(Y.xonalar, g('xona'), nom => ({ id: yangiId(), nom, bino: '', sigim: 0 })), andoza: a.id, para: d.para, son: 1, v: null, izoh: '', hafta: g('hafta'), danH: null, gachaH: null, ist: {}, kun: d.kun }); });
      oyna.close(); V.bolim = 'jadval'; V.kor = tor768.matches ? 'kun' : 'hafta'; const s = DJ.joriySem(S); if (V.sana < s.bosh || V.sana > s.tug) V.sana = s.bosh; qoy(Y, T('ex.kirdi', { n })); });
  }

  /* ================= GOOGLE ================= */
  let gKal = null;
  async function gUla() {
    if (!gBor()) { xabar(T('g.sozlanmagan')); return; } const g = gHol();
    try {
      gKal = gKal || DJ_G.kirishOl(DJ_GOOGLE.mijozId); xabar(T('g.ketmoqda')); const m = DJ_G.mijoz(gKal);
      if (g.kal && !(await m.bormi(g.kal))) { delete g.kal; delete g.asl; gYoz(g); xabar(T('g.kalyoq')); return; }
      if (!g.kal) { g.kal = await m.yarat(T('nom')); g.asl = {}; g.til = I18N.lang(); gYoz(g); }
      const til = L(); if (g.til && g.til !== I18N.lang()) til.tur = Object.fromEntries(TURLAR.map(t => [t, DJ_TIL(g.til, 'tur.' + t).toLowerCase()]));
      const O = DJ_G.rejala(DJ_ICS.tadbirlar(S, til), DJ_G.kirish(await m.royxat(g.kal), S.semestrlar.map(s => s.tug).sort().pop()), g.asl || {});
      if (!O.length) { g.vaqt = sanaM(hz().sana) + ', ' + soat(hz().daq); gYoz(g); chiz(); xabar(T('g.teng')); return; }
      gRej = O; const nom = o => { const t = o.L || o.R.T; return `<b>${esc(t.sarlavha)}</b><small>${KUNQ(hk(t.sana))}, ${sanaM(t.sana)} · ${soat(t.b)}–${soat(t.t)}${o.tur === 'toqnash' && o.L && o.R ? ' → ' + soat(o.R.T.b) + '–' + soat(o.R.T.t) : ''}</small>`; };
      impOyna('Google Calendar', T('g.reja', { n: O.length }), O.map((o, i) => `<li><label>${o.tur === 'toqnash' ? '' : `<input type="checkbox" data-i="${i}" ${o.belgi ? 'checked' : ''} ${o.yopiq ? 'disabled' : ''}>`}<span>${nom(o)}</span>${o.tur === 'toqnash' ? `<select data-q="${i}" aria-label="${T('g.toqnash')}"><option value="">${T('g.qoldir')}</option><option value="men">${T('g.men')}</option><option value="google">${T('g.goog')}</option></select>` : `<em class="${/ochir/.test(o.tur) ? 'kam' : ''}">${T(o.yopiq ? 'g.yopiq' : 'g.' + o.tur)}</em>`}</label></li>`), T('g.bajar'), async () => {
        const t = {}; $$('[data-i]:checked', oyna).forEach(e => { t[O[+e.dataset.i].id] = true; }); $$('[data-q]', oyna).forEach(e => { if (e.value) t[O[+e.dataset.q].id] = e.value; });
        const b = $('[data-a="impQoy"]', oyna); b.disabled = true;
        try { const r = await DJ_G.bajar(m, g.kal, S, O, t, g.asl || {}, til, (a, z) => { b.textContent = a + '/' + z; }); g.asl = r.asl; g.vaqt = sanaM(hz().sana) + ', ' + soat(hz().daq); gYoz(g); oyna.close(); if (r.S !== S) qoy(r.S, '', true); else chiz(); xabar(r.xato.length ? T('g.xatoN', { n: r.xato.length }) : T('g.tayyor', { a: r.chiqdi, b: r.kirdi })); }
        catch (e) { b.disabled = false; b.textContent = T('g.bajar'); xabar(gXato(e)); } });
    } catch (e) { xabar(gXato(e)); }
  }
  const gXato = e => T(e.message === 'ruxsat' ? 'g.ruxsat' : e.message === 'tarmoq' || e instanceof TypeError ? 'g.tarmoq' : 'g.xato', { k: e.kod || '' });

  /* ================= AMALLAR ================= */
  const yurit = n => { const s = V.sana; if (V.kor === 'kun') V.sana = qosh(s, n); else if (V.kor === 'hafta') V.sana = qosh(s, 7 * n); else if (V.kor === 'oy') { const d = new Date(Date.UTC(+s.slice(0, 4), +s.slice(5, 7) - 1 + n, 1)); V.sana = d.toISOString().slice(0, 10); } else { const l = S.semestrlar.slice().sort((a, b) => a.bosh < b.bosh ? -1 : 1), i = l.indexOf(DJ.semTop(S, s) || DJ.joriySem(S)), y = l[i + n]; if (y) { V.sana = y.bosh; S = { ...S, sem: y.id }; yoz(); } } chiz(); };
  const royYangi = (Y, k, nom) => { const b = { id: yangiId(), nom }; if (k === 'fanlar') Object.assign(b, { qisqa: '', rang: RANGLAR[Y.fanlar.length % RANGLAR.length] }); if (k === 'guruhlar') b.son = 0; if (k === 'xonalar') Object.assign(b, { bino: '', sigim: 0 }); Y[k].push(b); return b; };
  const A = {
    bolim: e => { V.bolim = e.v; chiz(); scrollTo(0, 0); }, kor: e => { V.kor = e.v; chiz(); }, yur: e => yurit(+e.v), bugun: () => { V.sana = hz().sana; chiz(); }, kunga: e => { V.sana = e.v; V.kor = 'kun'; chiz(); }, haftaga: e => { V.sana = e.v; V.kor = 'hafta'; chiz(); }, and: e => { V.andoza = e.v; chiz(); },
    orqaga, oldin, dars: e => { const o = DJ.hodisalar(S).find(x => x.k === e.k); if (o) darsOyna(o); }, yangi: () => { const s = hk(V.sana) === 7 ? qosh(V.sana, 1) : V.sana; let p = 1; const a = V.andoza || S.andozalar[0].id; for (const q of DJ.qongiroq(top(S.andozalar, a) || S.andozalar[0])) if (!DJ.joyTekshir(S, { sana: s, para: q.n, son: 1, andoza: a }, '')) { p = q.n; break; } darsOyna({ sana: s, para: p, andoza: a }, true); },
    katak: e => { if (nus) nusQoy(e.sana, +e.para); else darsOyna({ sana: e.sana, para: +e.para, andoza: $('.tor').dataset.and }, true); }, nusTug: () => { nus = null; chiz(); },
    yop: () => oyna.close(), xFan: e => { D.x.fan = e.v; eslab(e.v); oynaChiz(); }, xTur: e => { D.x.tur = e.v; oynaChiz(); }, xXon: e => { D.x.xona = D.x.xona === e.v ? '' : e.v; oynaChiz(); }, xGur: e => { const g = D.x.guruhlar; D.x.guruhlar = g.includes(e.v) ? g.filter(i => i !== e.v) : S.guruhlar.map(z => z.id).filter(i => g.includes(i) || i === e.v); oynaChiz(); },
    xKun: e => { D.x.sana = qosh(dush(D.x.sana), +e.v - 1); oynaChiz(); }, xAnd: e => { D.x.andoza = e.v; const n = DJ.qongiroq(top(S.andozalar, e.v)).length; D.x.para = Math.min(D.x.para, n); D.x.son = Math.min(D.x.son, n - D.x.para + 1); D.x.v = null; oynaChiz(); },
    xPara: e => { D.x.para = +e.v; D.x.v = null; D.x.son = Math.min(D.x.son, DJ.qongiroq(top(S.andozalar, D.x.andoza)).length - D.x.para + 1); oynaChiz(); }, xSon: e => { D.x.son = Math.max(1, +e.v); oynaChiz(); }, xV: () => { const v = DJ.vaqt(S, D.x); D.x.v = D.x.v ? null : [v.b, v.t]; oynaChiz(); }, xHafta: e => { D.x.hafta = e.v; oynaChiz(); },
    tez: e => { D.qosh = e.v; oynaChiz(); }, xSaqla, tikla: () => { oyna.close(); qoy(DJ.tikla(S, D.id, D.asl), T('tiklandi')); },
    xOchir: () => { const { id, asl, bir } = D; if (bir) { oyna.close(); qoy(DJ.ochir(S, id, asl, 'hamma'), T('ochdi')); } else qamrovSora(T('qm.ochir'), id, asl, w => { oyna.close(); qoy(DJ.ochir(S, id, asl, w), T('ochdi')); }, false, true); },
    xNusxa: () => { nus = nusxa(D.x); oyna.close(); if (V.kor !== 'kun') V.kor = 'hafta'; V.bolim = 'jadval'; chiz(); }, joy: e => joyOyna(e.k), joyQoy: e => { const o = D.joy; oyna.close(); qoy(DJ.ozgartir(S, o.id, o.asl, { sana: e.s, para: +e.p, v: null }, 'bu'), T('joy.qoyildi', { s: sanaM(e.s) })); },
    impQoy: () => imp && imp.cb(), sem: e => { S = { ...S, sem: e.v }; const s = DJ.joriySem(S); if (V.sana < s.bosh || V.sana > s.tug) V.sana = s.bosh; yoz(); chiz(); },
    semQosh: () => { const Y = nusxa(S), l = Y.semestrlar.slice().sort((a, b) => a.tug < b.tug ? -1 : 1).pop(); let b = qosh(l.tug, 1); while (hk(b) !== 1) b = qosh(b, 1); if (+l.bosh.slice(5, 7) >= 7) { const y = +l.tug.slice(0, 4) + (+l.tug.slice(5, 7) > 6 ? 1 : 0); let f = y + '-02-01'; while (hk(f) !== 1) f = qosh(f, 1); if (f > l.tug) b = f; } else { const f = l.tug.slice(0, 4) + '-09-02'; if (f > l.tug) b = f; } const s = { id: yangiId(), nom: '', bosh: b, tug: qosh(b, farq(l.bosh, l.tug)), birinchi: 'toq', ish: l.ish.slice() }; Y.semestrlar.push(s); Y.sem = s.id; Y.bayramlar.push(...bayYasa(s.bosh, s.tug).filter(x => !Y.bayramlar.some(z => z.bosh === x.bosh))); V.bolim = 'sozlash'; V.sana = s.bosh; qoy(Y, T('sem.qoshildi')); const el = $('[data-fk="sb"]'); if (el) el.scrollIntoView({ block: 'center' }); },
    semOchir: () => sora(T('sem.ochir'), T('sem.ochirS', { n: S.darslar.filter(d => d.sem === S.sem).length }), T('ochir'), () => { const Y = nusxa(S); Y.darslar = Y.darslar.filter(d => d.sem !== Y.sem); Y.semestrlar = Y.semestrlar.filter(s => s.id !== Y.sem); Y.sem = Y.semestrlar[0].id; qoy(Y, T('ochdi')); }, true),
    sozAnd: e => { V.sozAnd = e.v; chiz(); }, andQosh: () => { const Y = nusxa(S), a = nusxa(top(S.andozalar, V.sozAnd) || S.andozalar[0]); a.id = yangiId(); a.nom = ''; Y.andozalar.push(a); V.sozAnd = a.id; qoy(Y, T('qoshildi')); }, andTasdiq: e => { const Y = nusxa(S); top(Y.andozalar, e.v).namuna = false; qoy(Y); }, andTikla: e => { const Y = nusxa(S); top(Y.andozalar, e.v).qol = {}; qoy(Y); },
    andOchir: e => { const n = S.darslar.filter(d => d.andoza === e.v).length; if (n) { xabar(T('band', { n })); return; } const Y = nusxa(S); Y.andozalar = Y.andozalar.filter(a => a.id !== e.v); V.sozAnd = V.andoza = null; qoy(Y, T('ochdi')); },
    royOchir: e => { const m = { fanlar: 'fan', guruhlar: 'guruhlar', xonalar: 'xona' }[e.k], bor = d => (m === 'guruhlar' ? d.guruhlar.includes(e.v) : d[m] === e.v) || Object.values(d.ist || {}).some(i => m === 'guruhlar' ? (i.guruhlar || []).includes(e.v) : i[m] === e.v), n = e.k === 'binolar' ? S.xonalar.filter(x => x.bino === e.v).length : S.darslar.filter(bor).length; if (n) { xabar(T(e.k === 'binolar' ? 'bandX' : 'band', { n })); return; } const Y = nusxa(S); Y[e.k] = Y[e.k].filter(x => x.id !== e.v); qoy(Y, T('ochdi')); },
    ishkun: e => { const Y = nusxa(S), s = DJ.joriySem(Y), k = +e.v; s.ish = s.ish.includes(k) ? s.ish.filter(x => x !== k) : s.ish.concat(k).sort(); qoy(Y); }, bayTasdiq: e => { const Y = nusxa(S); top(Y.bayramlar, e.v).taxminiy = false; qoy(Y); }, bayOchir: e => { const Y = nusxa(S); Y.bayramlar = Y.bayramlar.filter(b => b.id !== e.v); qoy(Y, T('ochdi')); },
    bayQosh: () => { const Y = nusxa(S), s = DJ.joriySem(S), n = hz().sana, d = n >= s.bosh && n <= s.tug ? n : s.bosh, b = { id: yangiId(), bosh: d, tug: d, nom: T('bay.yangi'), taxminiy: true }; Y.bayramlar.push(b); qoy(Y, T('qoshildi')); const el = $(`[data-fk="bb${b.id}"]`); if (el) el.focus(); }, bayTaklif: () => { const s = DJ.joriySem(S), l = bayYasa(s.bosh, s.tug).filter(x => !S.bayramlar.some(z => z.bosh <= x.bosh && z.tug >= x.bosh)); if (!l.length) { xabar(T('bay.bor')); return; } const Y = nusxa(S); Y.bayramlar.push(...l); qoy(Y, T('bay.qoshildi', { n: l.length })); },
    icsYukla: () => { if (!S.darslar.length) { xabar(T('sn.yoq')); return; } const r = DJ_ICS.icsYoz(S, L()); fayl('dars-jadvali.ics', new Blob([r.matn], { type: 'text/calendar;charset=utf-8' })); S = r.S; yoz(); xabar(T('ics.chiqdi', { n: r.soni })); }, excel: excelOch, gUla, gYoq: () => { const h = $('#g-hol'); h.classList.remove('silk'); void h.offsetWidth; h.classList.add('silk'); }, rasmTur: e => { V.rasm = e.v; chiz(); },
    png: () => DJ_RASM.chiz(rasmMal(document.documentElement.getAttribute('data-theme') !== 'light')).then(c => c.toBlob(b => { fayl('dars-jadvali.png', b); xabar(T('rs.tayyor')); })), chop: async () => { const c = await DJ_RASM.chiz(rasmMal(false, true)), i = new Image(); i.src = c.toDataURL('image/png'); i.alt = T('nom'); await i.decode(); const h = $('#chop'); h.replaceChildren(i); print(); },
    zaxira: () => { fayl(`dars-jadvali-zaxira-${hz().sana}.json`, new Blob([JSON.stringify({ dastur: 'dars-jadvalim', ...S })], { type: 'application/json' })); xabar(T('zax.chiqdi')); }, tozala: () => sora(T('ul.toza'), T('toza.s'), T('ochir'), () => { boshidan(); }, true), ozimniki: () => sora(T('namuna.ozim'), T('namuna.s'), T('kr.boshla'), () => { boshidan(); kir = null; kirishHTML(); kir.q = 1; chiz(); }),
    otmTur: e => { if (!S) { kir.otm.tur = e.v; chiz(); } else if (S.otm.tur !== e.v) { const Y = nusxa(S); Y.otm.tur = e.v; qoy(Y); } },
    otmVaqt: e => { const Y = nusxa(S), i = +e.v, band = Y.darslar.map(d => d.andoza), n = aduVaqt(i); if (!i) Y.andozalar = Y.andozalar.filter(a => !(a.namuna && !band.includes(a.id))); Y.andozalar.push(n); V.sozAnd = n.id; V.andoza = null; qoy(Y, T('qoshildi')); },
    uOch: () => { uYur(); }, uQosh, uKir: () => { const d = D; SSO.signIn().then(() => { if (D === d && oyna.open) uYur(); }, () => { if (D === d && oyna.open) xabar(T('u.kirX')); }); },
    otmOch: () => { if (!D || !D.otm) D = { otm: { d: 'b', sh: 'k', yon: null, kurs: null, sem: null, tan: [] } }; const d = D; otmOyna(); if (!window.DJ_ADU) DJ_OTM.yukla().then(() => { if (D === d && oyna.open) otmOyna(); }, () => { if (D === d && oyna.open) otmOyna('xato'); }); },
    otmT: e => { const [k, v] = e.v.split(':'), t = D.otm; t[k] = k === 'kurs' || k === 'sem' ? +v : v; if (k === 'kurs') t.sem = null; if (k === 'd') { t.yon = t.kurs = t.sem = null; } otmOyna(); },
    otmQosh: () => { const l = D.otm.tan.filter(n => !borFan(n)); oyna.close(); if (!l.length) return; if (!S) { kir.fanlar.push(...l); chiz(); xabar(T('qoshildi')); } else { const Y = nusxa(S); l.forEach(n => royYangi(Y, 'fanlar', n)); qoy(Y, T('qoshildi')); } }, krXonOl: e => { kir.xonalar.splice(+e.v, 1); chiz(); },
    krGurOl: e => { kir.guruhlar.splice(+e.v, 1); chiz(); }, gurOch: () => A.xonOch({ gur: 1 }),
    xonOch: e => { if (!D || !D.xon) D = { xon: { b: 0, q: '', tan: [], gur: !!(e && e.gur) } }; const d = D; xonOyna(); if (!window.DJ_ADU) DJ_OTM.yukla().then(() => { if (D === d && oyna.open) xonOyna(); }, () => { if (D === d && oyna.open) xonOyna('xato'); }); },
    xonBino: e => { D.xon.b = +e.v; D.xon.q = ''; $('[data-c="xonQ"]', oyna).value = ''; xonRoyxat(); },
    xonQosh: () => { const g = D.xon.gur, M = manbaR(), l = D.xon.tan.map(k => { const [i, j] = k.split(':'), x = M[i][g ? 1 : 2][j]; return { k, nom: x[0], bino: M[i][0], sigim: g ? x[1] : x[2] }; }); oyna.close(); if (!S) { (g ? kir.guruhlar : kir.xonalar).push(...l); chiz(); xabar(T('qoshildi')); } else { const Y = nusxa(S); l.forEach(x => (g ? gurQoy : xonQoy)(Y, x)); qoy(Y, T('qoshildi')); } },
    krFanOl: e => { kir.fanlar.splice(+e.v, 1); chiz(); },
    krBosh: () => { kir.q = 1; chiz(); }, krOrqa: () => { kir.q--; chiz(); }, krOldin: () => { if (kir.q === 2 && (!DJ.sanami(kir.bosh) || !DJ.sanami(kir.tug) || kir.tug <= kir.bosh || farq(kir.bosh, kir.tug) > 380 || !kir.ish.length)) { xabar(T('sem.xato')); return; } if (kir.q === 3) krTugat(); else { kir.q++; chiz(); } }, krKun: e => { const k = +e.v; kir.ish = kir.ish.includes(k) ? kir.ish.filter(x => x !== k) : kir.ish.concat(k).sort(); chiz(); }, krNamuna: () => { kir = null; V.sana = hz().sana; if (hk(V.sana) === 7) V.sana = qosh(V.sana, tor768.matches ? 1 : 0); qoy(namuna(), '', true); tarix = []; chiz(); scrollTo(0, 0); }
  };
  function boshidan() { tarix = []; oldinga = []; S = null; nus = null; kir = null; try { localStorage.removeItem(KAL); localStorage.removeItem(KALG); } catch (e) { /* yopiq */ } chiz(); scrollTo(0, 0); }
  function nusQoy(sana, para) { const { sana: s0, hafta, ...q } = nus, sem = DJ.semTop(S, sana) || DJ.joriySem(S); qoy(DJ.qoshDars(S, hafta === 'bir' ? { ...q, sem: sem.id, bir: sana, para, v: null, danH: null, gachaH: null } : { ...q, sem: sem.id, hafta: hafta === 'har' ? 'har' : DJ.toqmi(sem, DJ.hafta(sem, sana)) ? 'toq' : 'juft', kun: hk(sana), para, v: null }), T('qoshildi')); }
  function rasmMal(qora, chop) {   // rasm va chop uchun: namunaviy hafta yoki ko'rilayotgan hafta
    const sem = DJ.semTop(S, V.sana) || DJ.joriySem(S), n = hz().sana, w = n >= sem.bosh && n <= sem.tug ? DJ.hafta(sem, n) : 1, b = dush(V.sana), hafta = V.rasm === 'hafta';
    const l = hafta ? DJ.oraliq(S, b, qosh(b, 6)).filter(sanaladi).map(o => ({ ...o, kun: hk(o.sana), belgi: '' })) : S.darslar.filter(d => d.sem === sem.id && !d.bir && (d.gachaH || 99) >= w).map(d => ({ ...d, ...DJ.vaqt(S, d), belgi: [d.hafta === 'har' ? '' : T(d.hafta + 'Q'), d.danH > w || d.gachaH ? T('rs.hafta1', { a: d.danH || 1, b: d.gachaH || DJ.haftalar(sem) }) : ''].filter(Boolean).join(' · ') }));
    const kun = [1, 2, 3, 4, 5, 6, 7].filter(k => sem.ish.includes(k) || l.some(o => o.kun === k)), son = {}; l.forEach(o => { son[o.andoza] = (son[o.andoza] || 0) + 1; }); const a = top(S.andozalar, Object.keys(son).sort((x, y) => son[y] - son[x])[0]) || S.andozalar[0];
    return { qora, chop, nom: T('nom'), ism: S.ism, ost: hafta ? T('haftaN', { n: DJ.hafta(sem, V.sana), j: DJ.haftalar(sem) }) + ' · ' + orM(b, qosh(b, 6)) : semNom(sem) + ' · ' + sanaM(sem.bosh, 1) + ' – ' + sanaM(sem.tug, 1), kun: kun.map(k => ({ k, nom: KUNU(k), sana: hafta ? sanaM(qosh(b, k - 1)) : '' })), q: DJ.qongiroq(a), dars: l.map(o => ({ kun: o.kun, b: o.b, t: o.t, tur: o.tur, rang: FAN(o.fan).rang, fan: FAN(o.fan).nom, qat: [XONB(o.xona), GUR(o.guruhlar)].filter(Boolean), belgi: o.belgi })), yolak, turlar: TURLAR.filter(t => l.some(o => o.tur === t)).map(t => [t, T('tur.' + t)]), sayt: 'eduhakimov.github.io/dars-jadvalim' };
  }

  /* ---------- maydon o'zgarishlari ---------- */
  const son = (v, a, b, d) => { v = Math.round(+v); return v >= a && v <= b ? v : d; };
  const C = {
    uBel: (e, d) => { D.ust.r.dars[+d.m].ol = e.checked; uOyna(); const b = $(`[data-c="uBel"][data-m="${d.m}"]`, oyna); if (b) b.focus({ preventScroll: true }); }, uTak: (e, d) => { D.ust.r.dars[+d.m].t = e.value; uOyna(); const b = $(`[data-c="uTak"][data-m="${d.m}"]`, oyna); if (b) b.focus({ preventScroll: true }); },
    xonQ: () => {}, xonBel: e => { const t = D.xon.tan; if (e.checked) t.push(e.value); else t.splice(t.indexOf(e.value), 1); const b = $('[data-a="xonQosh"]', oyna); b.disabled = !t.length; b.textContent = t.length ? T('otm.qosh', { n: t.length }) : T(D.xon.gur ? 'otm.gbelgila' : 'otm.xbelgila'); },
    otmNom: e => { if (!S) { kir.otm.nom = e.value; return; } const Y = nusxa(S); Y.otm.nom = e.value.trim(); qoy(Y); }, otmYon: e => { D.otm.yon = e.value === '' ? null : +e.value; D.otm.kurs = D.otm.sem = null; otmOyna(); }, otmFan: e => { const t = D.otm.tan; if (e.checked) t.push(e.value); else t.splice(t.indexOf(e.value), 1); otmOyna(); },
    reja: (e, d) => { const Y = nusxa(S), n = son(e.value, 1, 4999, 0); if (n) Y.reja[d.k] = n; else delete Y.reja[d.k]; qoy(Y); },
    and: (e, d) => { const Y = nusxa(S), a = top(Y.andozalar, d.v), m = d.m; if (m === 'nom') a.nom = e.value.trim(); else if (m === 'bosh') { if (daq(e.value) == null) return; a.bosh = e.value; delete a.qol[0]; } else if (m === 'dav') a.dav = son(e.value, 10, 300, a.dav); else a.son = son(e.value, 1, 14, a.son); qoy(Y); },
    andPara: (e, d) => { const v = daq(e.value); if (v == null) return; const Y = nusxa(S), a = top(Y.andozalar, d.v), i = +d.i, o = DJ.qongiroq(a)[i]; if (i === 0 && d.m === 'b') { a.bosh = soat(v); if (a.qol[0]) delete a.qol[0].b; } else { a.qol[i] = { ...(a.qol[i] || {}), [d.m]: v }; if (d.m === 'b' && a.qol[i].t == null && v >= o.t) a.qol[i].t = v + a.dav; } const x = DJ.qongiroq(a).some(p => p.xato); qoy(Y, x ? T('and.xato') : ''); },
    andTan: (e, d) => { const Y = nusxa(S), a = top(Y.andozalar, d.v), i = +d.i, q = DJ.qongiroq(a); a.tan = q.map(p => p.tan); a.tan[i] = son(e.value, 0, 300, a.tan[i]); if (a.qol[i + 1]) { delete a.qol[i + 1].b; if (a.qol[i + 1].t == null) delete a.qol[i + 1]; } qoy(Y); },
    roy: (e, d) => { const Y = nusxa(S), x = top(Y[d.k], d.v), v = e.value.trim(); if (d.m === 'nom' && !v) { chiz(); return; } x[d.m] = d.m === 'son' || d.m === 'sigim' ? son(v, 0, 9999, 0) : v; qoy(Y); },
    umum: (e, d) => { const Y = nusxa(S); Y[d.m] = d.m === 'ism' ? e.value.trim() : son(e.value, d.m === 'soatPara' ? 1 : 0, d.m === 'soatPara' ? 6 : 120, S[d.m]); qoy(Y); },
    sem: (e, d) => { const Y = nusxa(S), s = DJ.joriySem(Y); s[d.m] = d.m === 'nom' ? e.value.trim() : e.value; if (!DJ.sanami(s.bosh) || !DJ.sanami(s.tug) || s.tug <= s.bosh || farq(s.bosh, s.tug) > 380) { xabar(T('sem.xato')); chiz(); return; } if (Y.semestrlar.some(z => z !== s && z.bosh <= s.tug && z.tug >= s.bosh)) xabar(T('sem.ustma')); qoy(Y); },
    bay: (e, d) => { const Y = nusxa(S), b = top(Y.bayramlar, d.v); if (d.m === 'nom') b.nom = e.value.trim(); else { if (!DJ.sanami(e.value)) return; b[d.m] = e.value; if (b.tug < b.bosh) { if (d.m === 'bosh') b.tug = b.bosh; else b.bosh = b.tug; } } qoy(Y); },
    kr: (e, d) => { kir.teg = true; if (d.m === 'bosh') { if (daq(e.value) != null) kir.a.bosh = e.value; } else kir.a[d.m] = son(e.value, d.m === 'dav' ? 10 : 1, d.m === 'dav' ? 300 : 14, kir.a[d.m]); chiz(); }, krTan: (e, d) => { kir.teg = true; kir.a.tan = DJ.qongiroq(kir.a).map(p => p.tan); kir.a.tan[+d.i] = son(e.value, 0, 300, 10); chiz(); }, krS: (e, d) => { kir[d.m] = e.value; },
    xSana: e => { if (DJ.sanami(e.value)) { D.x.sana = e.value; oynaChiz(); } }, xV: (e, d) => { const v = daq(e.value); if (v == null) return; D.x.v[+d.i] = v; if (D.x.v[1] <= D.x.v[0]) D.x.v[+d.i ? 0 : 1] = +d.i ? Math.max(0, v - 60) : Math.min(1439, v + 60); oynaChiz(); }, xH: (e, d) => { const v = son(e.value, 1, 60, null); D.x[d.m] = v; oynaChiz(); }, xIzoh: e => { D.x.izoh = e.value; },
    icsFayl: e => { const f = e.files[0]; e.value = ''; if (f) f.text().then(icsOch); },
    zaxFayl: e => { const f = e.files[0]; e.value = ''; if (!f) return; f.text().then(t => { let x = null; try { x = DJ.tuzat(JSON.parse(t)); } catch (z) { /* JSON emas */ } if (!x) { xabar(T('zax.xato')); return; } const q = () => { V.bolim = 'jadval'; const s = DJ.joriySem(x); if (V.sana < s.bosh || V.sana > s.tug) V.sana = s.bosh; qoy(x, T('zax.tiklandi')); }; if (S && !S.namuna && S.darslar.length) sora(T('ul.zaxT'), T('zax.s', { a: S.darslar.length, b: x.darslar.length }), T('ul.zaxT'), q); else q(); }); }
  };
  const F = {
    uKod: f => { const b = $('button', f), x = $('#uk-x'), k = f.kod.value.trim(); if (!k) { x.textContent = T('u.kodB'); f.kod.focus(); return; } b.disabled = true; x.textContent = '';
      DJ_U.kodTekshir(k).then(ha => { if (ha) { chiz(); xabar(T('u.ochildi')); const e = $('[data-a="uOch"],[data-a="otmOch"]'); if (e) e.focus({ preventScroll: true }); } else { b.disabled = false; x.textContent = T('u.kodX'); f.kod.focus(); f.kod.select(); } }, () => { b.disabled = false; x.textContent = T('u.tarmoq'); }); },
    uBog: f => { const b = $('button', f), x = $('#un-x'), id = DJ_U.nomId(f.nom.value), d = D; if (!/^[a-z0-9-]{3,80}$/.test(id) || !id.includes('-')) { x.textContent = T('u.nomB'); f.nom.focus(); return; } b.disabled = true; x.textContent = '';
      DJ_U.bogla(id).then(() => { if (D === d && oyna.open) uYur(); }, e => { b.disabled = false; x.textContent = T(e.kod === 403 || e.kod === 409 ? 'u.bogX' : 'u.tarmoq'); }); },
    royQosh: (f, v) => { const l = f.nom.value.split(/[,;\n]+/).map(s => s.trim()).filter(Boolean); if (!l.length) return; const Y = nusxa(S); l.forEach(n => { if (!Y[v].some(x => DJ_ICS.past(x.nom) === DJ_ICS.past(n))) royYangi(Y, v, n); }); qoy(Y, T('qoshildi')); const e = $(`[data-f="royQosh"][data-v="${v}"] input`); if (e) e.focus({ preventScroll: true }); },
    tezQosh: (f, v) => { const n = f.nom.value.trim(); D.qosh = null; if (n) { const Y = nusxa(S), b = Y[v].find(x => DJ_ICS.past(x.nom) === DJ_ICS.past(n)) || royYangi(Y, v, n); qoy(Y, '', true); if (v === 'fanlar') D.x.fan = b.id; else if (v === 'guruhlar') { if (!D.x.guruhlar.includes(b.id)) D.x.guruhlar.push(b.id); } else D.x.xona = b.id; } oynaChiz(); }
  };
  document.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (!b || b.disabled || !(ilova.contains(b) || oyna.contains(b) || $('#xabar').contains(b))) return; const f = A[b.dataset.a]; if (f) { if (b.dataset.a === 'orqaga' && oyna.open) oyna.close(); f(b.dataset); } });
  document.addEventListener('change', e => { const b = e.target.closest('[data-c]'); if (b && C[b.dataset.c]) C[b.dataset.c](b, b.dataset); });
  document.addEventListener('input', e => { const b = e.target; if (b.dataset && b.dataset.c === 'xIzoh') D.x.izoh = b.value; if (b.dataset && b.dataset.c === 'xonQ') { D.xon.q = b.value.trim(); xonRoyxat(); } if (b.dataset && b.dataset.c === 'krS') kir[b.dataset.m] = b.value; });
  document.addEventListener('submit', e => { const f = e.target.closest('[data-f]'); if (f) { e.preventDefault(); F[f.dataset.f](f, f.dataset.v); } });
  oyna.addEventListener('click', e => { if (e.target === oyna) oyna.close(); });
  oyna.addEventListener('close', () => { imp = null; if (D && (D.otm || D.xon || D.ust)) D = null; });

  /* ---------- klaviatura ---------- */
  document.addEventListener('keydown', e => {
    if (!S || oyna.open || sorov.open) return; const t = e.target, yozuv = t.closest('input,textarea,select'), k = e.key.toLowerCase();
    if ((e.ctrlKey || e.metaKey) && !yozuv && (k === 'z' || k === 'y')) { e.preventDefault(); if (k === 'y' || e.shiftKey) oldin(); else orqaga(); return; }
    if (k === 'escape') { if (sud) sudTugat(false); else if (nus) { nus = null; chiz(); } return; }
    if (yozuv || e.ctrlKey || e.metaKey) return;
    const d = t.closest('.dars');
    if (d) {
      const o = DJ.hodisalar(S).find(x => x.k === d.dataset.k); if (!o) return;
      if (k === 'enter' || k === ' ') { e.preventDefault(); darsOyna(o); return; }
      if (k === 'delete') { e.preventDefault(); darsOyna(o); A.xOchir(); return; }
      if (e.altKey && k.startsWith('arrow') && sanaladi(o)) { e.preventDefault(); const n = DJ.qongiroq(top(S.andozalar, o.andoza)).length, s = k === 'arrowleft' ? qosh(o.sana, -1) : k === 'arrowright' ? qosh(o.sana, 1) : o.sana, p = k === 'arrowup' ? o.para - 1 : k === 'arrowdown' ? o.para + 1 : o.para; if (p >= 1 && p + o.son - 1 <= n) kochir(o, { sana: s, para: p }); return; }
    }
    if (t.classList.contains('katak') && k.startsWith('arrow')) { e.preventDefault(); const [, i, p] = t.dataset.fk.split('-').map(Number), x = $(`[data-fk="c-${i + (k === 'arrowright') - (k === 'arrowleft')}-${p + (k === 'arrowdown') - (k === 'arrowup')}"]`); if (x) { t.tabIndex = -1; x.tabIndex = 0; x.focus(); } return; }
    if (V.bolim !== 'jadval' || e.altKey) return;
    if (k === 'n') { e.preventDefault(); A.yangi(); } else if (k === 't') A.bugun(); else if (!t.closest('button') && k === 'arrowleft') yurit(-1); else if (!t.closest('button') && k === 'arrowright') yurit(1);
  });

  /* ================= SUDRASH ================= */
  let sud = null;
  function kochir(o, x, nusxami) {
    const y = { ...x }; if (o.v && 'para' in y) y.v = null;
    if (nusxami) { const d = top(S.darslar, o.id), sem = DJ.semTop(S, y.sana) || DJ.joriySem(S), q = { fan: o.fan, tur: o.tur, guruhlar: o.guruhlar, xona: o.xona, andoza: o.andoza, para: y.para || o.para, son: o.son, izoh: o.izoh, sem: sem.id }; qoy(DJ.qoshDars(S, o.bir ? { ...q, bir: y.sana } : { ...q, hafta: d.hafta === 'har' ? 'har' : DJ.toqmi(sem, DJ.hafta(sem, y.sana)) ? 'toq' : 'juft', kun: hk(y.sana) }), T('nusxalandi')); return; }
    if (y.sana === o.sana) delete y.sana;
    if (y.sana && o.holat === 'kochgan' && dush(y.sana) !== dush(o.asl)) { qoy(DJ.ozgartir(S, o.id, o.asl, y, 'bu'), T('kochdi')); return; }
    if (o.bir || (y.sana && dush(y.sana) !== dush(o.asl))) { qoy(DJ.ozgartir(S, o.id, o.asl, y, 'bu'), T(o.bir ? 'kochdi' : 'kochdi1')); return; }
    if (!y.sana && o.sana !== o.asl) y.sana = o.sana;
    qamrovSora(T('son' in y && !('para' in y) ? 'qm.choz' : 'qm.kochir'), o.id, o.asl, w => qoy(DJ.ozgartir(S, o.id, o.asl, y, w), T('kochdi')), false, false, chiz);
  }
  function sudBosh(e, el, choz) {
    const o = DJ.hodisalar(S).find(x => x.k === el.dataset.k); if (!o || !sanaladi(o)) return; const r = el.getBoundingClientRect(), tor = $('.tor');
    sud = { o, el, choz, dx: sud.x - r.left, dy: sud.y - r.top, id: e.pointerId, tur: V.kor }; el.classList.add('sudr'); document.body.classList.add('sudrash');
    if (tor) { sud.b = +tor.dataset.b; sud.p = +tor.dataset.p; sud.q = DJ.qongiroq(top(S.andozalar, o.andoza)); sud.soya = document.createElement('div'); sud.soya.className = 'soya'; sud.soya.style.setProperty('--c', FAN(o.fan).rang); }
    if (!choz) { const c = el.cloneNode(true); c.className += ' uch'; c.removeAttribute('data-k'); c.style.cssText = `--c:${FAN(o.fan).rang};width:${r.width}px;height:${r.height}px;left:0;top:0`; document.body.appendChild(c); sud.uch = c; }
    try { el.setPointerCapture(e.pointerId); } catch (z) { /* element yangilangan */ }
  }
  function sudYur(x, y) {
    const s = sud; s.x = x; s.y = y; if (s.uch) s.uch.style.transform = `translate(${x - s.dx}px,${y - s.dy}px) rotate(.6deg)`;
    if (s.tur === 'oy') { $$('.oy-k.nish').forEach(k => k.classList.remove('nish')); const k = $$('.oy-k').find(q => { const r = q.getBoundingClientRect(); return x >= r.left && x < r.right && y >= r.top && y < r.bottom; }); s.n = k ? { sana: k.dataset.sana } : null; if (k) k.classList.add('nish'); return; }
    const u = s.choz ? s.el.closest('.ustun') : $$('.ustun').find(q => { const r = q.getBoundingClientRect(); return x >= r.left && x < r.right; }); if (!u) { s.n = null; s.soya.remove(); return; }
    const r = u.getBoundingClientRect(), o = s.o, q = s.q; let p = o.para, n = o.son;
    if (y < r.top - 60 || y > r.bottom + 60) { s.n = null; s.soya.remove(); return; }
    if (s.choz) { const m = s.b + (y - r.top) / s.p; let e = 0; for (let i = 0; i < q.length; i++) if (i >= p - 1 && Math.abs(q[i].t - m) < Math.abs(q[e < p - 1 ? p - 1 : e].t - m)) e = i; n = Math.max(1, e - p + 2); }
    else { const m = s.b + (y - s.dy - r.top) / s.p; let e = 0; for (let i = 0; i + n <= q.length; i++) if (Math.abs(q[i].b - m) < Math.abs(q[e].b - m)) e = i; p = e + 1; }
    const yo = { ...o, sana: u.dataset.sana, para: p, son: n, v: null }, v = DJ.vaqt(S, yo), t = DJ.joyTekshir(S, yo, o.k); s.n = { sana: yo.sana, para: p, son: n };
    s.soya.style.top = (v.b - s.b) * s.p + 'px'; s.soya.style.height = (v.t - v.b) * s.p + 'px'; s.soya.className = 'soya' + (t || DJ.bayramlar(S).has(yo.sana) ? ' yomon' : ''); s.soya.textContent = soat(v.b) + '–' + soat(v.t) + (t ? ' · ' + (t.tur === 'vaqt' ? T('t.band') : T('t.uzoq')) : ''); if (s.soya.parentNode !== u) u.appendChild(s.soya);
  }
  function sudTugat(ok, e) {
    const s = sud; sud = null; if (!s || !s.o) return; clearInterval(s.aylan); document.body.classList.remove('sudrash'); s.el.classList.remove('sudr'); if (s.uch) s.uch.remove(); if (s.soya) s.soya.remove(); $$('.oy-k.nish').forEach(k => k.classList.remove('nish'));
    sudTugat.vaqt = Date.now(); if (!ok || !s.n) return; const o = s.o, n = s.n;
    if (s.choz) { if (n.son !== o.son || o.v) kochir(o, o.v ? { para: n.para, son: n.son } : { son: n.son }); return; }
    if (n.sana === o.sana && (!n.para || (n.para === o.para && !o.v))) return; kochir(o, n.para ? { sana: n.sana, para: n.para } : { sana: n.sana }, e && (e.ctrlKey || e.altKey));
  }
  ilova.addEventListener('pointerdown', e => {
    const el = e.target.closest('.dars'); if (!el || e.button) return; const choz = !!e.target.closest('.choz'); sud = { x: e.clientX, y: e.clientY, kut: true };
    if (e.pointerType === 'touch') { const s = sud; s.soat = setTimeout(() => { if (sud === s) { sudBosh(e, el, choz); if (sud && sud.o) { sudYur(s.x, s.y); if (navigator.vibrate) navigator.vibrate(12); } } }, choz ? 120 : 330); }
    else { sud.el = el; sud.choz = choz; sud.e = e; }
  });
  document.addEventListener('pointermove', e => {
    if (!sud) return;
    if (sud.kut) { const m = Math.hypot(e.clientX - sud.x, e.clientY - sud.y); if (e.pointerType === 'touch') { if (m > 9) { clearTimeout(sud.soat); sud = null; } } else if (m > 5) { sudBosh(sud.e, sud.el, sud.choz); if (sud && sud.kut) sud = null; } if (!sud || sud.kut) return; }
    sudYur(e.clientX, e.clientY);
    const y = e.clientY, v = y < 90 ? -9 : y > innerHeight - 60 ? 9 : 0; clearInterval(sud.aylan); if (v) sud.aylan = setInterval(() => { if (!sud) return; scrollBy(0, v); sudYur(sud.x, sud.y); }, 16);
  });
  document.addEventListener('pointerup', e => {
    if (!sud) return; if (sud.kut) { clearTimeout(sud.soat); sud = null; const el = e.target.closest && e.target.closest('.dars'); if (el && ilova.contains(el) && !e.button) { const o = DJ.hodisalar(S).find(x => x.k === el.dataset.k); if (o) { e.preventDefault(); setTimeout(() => darsOyna(o), 0); } } return; }
    sudTugat(true, e);
  });
  document.addEventListener('pointercancel', () => { if (sud) { clearTimeout(sud.soat); if (sud.kut) sud = null; else sudTugat(false); } });
  document.addEventListener('touchmove', e => { if (sud && !sud.kut) e.preventDefault(); }, { passive: false });

  /* ---------- yon surish: telefonda keyingi kun yoki hafta ---------- */
  let sr = null; ilova.addEventListener('touchstart', e => { sr = V.bolim === 'jadval' && S && e.target.closest('.tor,.oy') && e.touches.length === 1 ? [e.touches[0].clientX, e.touches[0].clientY, Date.now()] : null; }, { passive: true });
  ilova.addEventListener('touchend', e => { if (!sr || sud || Date.now() - (sudTugat.vaqt || 0) < 400) return; const t = e.changedTouches[0], x = t.clientX - sr[0]; if (Math.abs(x) > 70 && Math.abs(t.clientY - sr[1]) < 40 && Date.now() - sr[2] < 600) yurit(x < 0 ? 1 : -1); sr = null; }, { passive: true });

  /* ---------- ishga tushirish ---------- */
  try { for (const q of ['', '.google']) { const x = localStorage.getItem(ESKI + q); if (x != null) { if (localStorage.getItem(KAL + q) == null) localStorage.setItem(KAL + q, x); localStorage.removeItem(ESKI + q); } } } catch (e) { /* yopiq xotira */ }
  try { const x = localStorage.getItem(KAL); if (x) S = DJ.tuzat(JSON.parse(x)); } catch (e) { /* buzuq yoki yopiq xotira */ }
  window.addEventListener('storage', e => { if (e.key === KAL && e.newValue) { try { const x = DJ.tuzat(JSON.parse(e.newValue)); if (x) { S = x; tarix = []; oldinga = []; if (!oyna.open) chiz(); } } catch (z) { /* boshqa oyna yozmoqda */ } } });
  oyna.addEventListener('close', () => { if (S) yur(); });
  I18N.on(() => { hzK = ''; if (oyna.open) oyna.close(); chiz(); });
  chiz(); setInterval(yur, 1000);
  if ('serviceWorker' in navigator && location.protocol !== 'file:') { const r = () => navigator.serviceWorker.register('sw.js', { scope: './' }).catch(() => { }); if (document.readyState === 'complete') r(); else addEventListener('load', r); }
  window.DJ_ILOVA = { holat: () => S, qoy, icsOch, V };
})();
