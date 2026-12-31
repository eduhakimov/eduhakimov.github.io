/* Ovoz tanlovini saralash: ZIP'lar shu brauzerda ochiladi va saqlanadi, hech qayerga yuborilmaydi. Natija tanlov.json (paket.py o'qiydi). (c) Hakimov B.M. */
(function () {
  'use strict';
  var U = window.DB_, $ = function (i) { return document.getElementById(i); }, el = U.el, ikon = U.ikon, AC = window.AudioContext || window.webkitAudioContext;
  var B = U.baza('dublyaj-saralash', ['odam', 'wav']), O = [], rol = '', LOY = {}, P = null, chal = null, KESH = {};
  var YULDUZ = 'm12 3 2.700 5.700 6.300.800-4.600 4.300 1.200 6.200L12 17l-5.600 3 1.200-6.200L3 9.500l6.300-.800z', PLEY = 'M8 5.500v13l11-6.500z', TOX = 'M7 7h10v10H7z';

  function xabar(m, yax) { $('xb').textContent = m || ''; $('xb').className = 'db-x' + (yax ? ' yax' : ''); }
  function oku(f) {                                              // bitta ZIP → matnli natija
    return U.unzip(f).catch(function () { throw new Error('ochilmadi, chala yuklangan'); }).then(function (z) {
      var top = function (n) { return z.filter(function (x) { return x.nom.split('/').pop() === n; })[0]; }, r = top('royxat.json'), q = top('rozilik.json'); if (!r) throw new Error('ovoz sinovi fayli emas');
      return Promise.all([r.ol().then(U.json), q ? q.ol().then(U.json) : null]).then(function (j) {
        var R = j[0], Z = j[1]; if (R.turi !== 'sinov') throw new Error("bu sahna yozuvi, uni yig'ish papkasiga soling");
        if (!Array.isArray(R.yozuvlar) || !R.yozuvlar.length) throw new Error("ichida yozuv yo'q");
        var id = U.sl(R.loyiha || 'loyiha') + '|' + U.sl(R.ism) + '|' + U.sl(Z && Z.vaqt || f.name), eski = O.filter(function (o) { return o.id === id; })[0], yoz = [], ket = Promise.resolve();
        R.yozuvlar.forEach(function (y) { var x = top(y.fayl); if (!x) return; var k = id + '|' + y.fayl; ket = ket.then(function () { return x.ol(); }).then(function (u) { delete KESH[k]; return B.qoy('wav', { id: k, wav: u.slice().buffer }); }).then(function () { yoz.push({ k: k, kim: String(y.kim), uz: String(y.uz), his: String(y.his || ''), uzun: +y.uzun || 0, nutq: +y.nutq || 0, kesik: +y.kesik || 0 }); }); });
        return ket.then(function () {
          var o = eski || { id: id, baho: {}, tan: {} }; if (eski) yoz = yoz.concat(eski.yoz.filter(function (e) { return !yoz.some(function (y) { return y.k === e.k; }); }));
          Object.assign(o, { loyiha: String(R.loyiha || ''), ism: String(R.ism || 'Nomsiz'), roz: Z && Z.rozi === true && (Z.yosh !== 'kichik' || (Z.otaona && Z.otaona.rozi)) ? Z : null, yoz: yoz, vaqt: Date.now() }); if (!o.roz) o.tan = {};
          return B.qoy('odam', o).then(function () { if (!eski) O.push(o); return !!eski; });
        });
      });
    });
  }
  function och(L) {
    L = Array.prototype.slice.call(L); if (!L.length) return; toxta(); xabar('Ochilyapti…', 1); var yangi = 0, eski = 0, X = [], ket = B.tay;
    L.forEach(function (f) { ket = ket.then(function () { return oku(f); }).then(function (e) { if (e) eski++; else yangi++; }, function (e) { X.push('«' + f.name + '»: ' + (e && e.message || 'xato')); }); });
    return ket.then(function () { var m = []; if (yangi) m.push(yangi + ' kishi qo\'shildi'); if (eski) m.push(eski + ' kishining yozuvi yangilandi'); xabar(m.concat(X).join('. ') + '.', !X.length); return loyihalar().then(chiz); });
  }
  /* rol tavsifi va tartibi loyiha faylidan (bo'lsa) */
  function loyihalar() {
    var k = new URLSearchParams(location.search).get('loyiha') || 'ukun'; if (LOY.k === k || !/^[a-z0-9-]{1,40}$/.test(k)) return Promise.resolve();
    return fetch('loyihalar/' + k + '.json?v=1').then(function (r) { return r.ok ? r.json() : null; }).then(function (j) { if (j) LOY = { k: k, nom: j.loyiha, r: j.rollar }; }).catch(function () { });
  }
  function rollar() {
    var r = [], k = {}; (LOY.r || []).forEach(function (x) { k[x.nom] = { nom: x.nom, m: x, odam: [] }; r.push(k[x.nom]); });
    O.forEach(function (o) { o.yoz.forEach(function (y) { if (!k[y.kim]) { k[y.kim] = { nom: y.kim, m: {}, odam: [] }; r.push(k[y.kim]); } if (k[y.kim].odam.indexOf(o) < 0) k[y.kim].odam.push(o); }); });
    r.forEach(function (x, i) { x.rang = U.RANG[i % U.RANG.length]; }); return r;
  }
  function belgi(r) { var i = el('i'), d = U.SHAKL[r.m.belgi]; if (d) i.appendChild(ikon(d)); else i.textContent = r.nom[0].toUpperCase(); return i; }
  function saq(o) { B.qoy('odam', o).catch(function () { xabar("Saqlanmadi: qurilmada joy yetmagan bo'lishi mumkin."); }); }

  /* ---------- ijro ---------- */
  function wavOl(y) { return KESH[y.k] ? Promise.resolve(KESH[y.k]) : B.ol('wav', y.k).then(function (r) { if (!r) throw 0; return P.decodeAudioData(r.wav.slice(0)); }).then(function (b) { return (KESH[y.k] = b); }); }
  function kuch(b) { var x = b.getChannelData(0), e = [], q = Math.round(b.sampleRate * .02); for (var i = 0; i + q <= x.length; i += q) { var s = 0; for (var j = i; j < i + q; j++) s += x[j] * x[j]; e.push(Math.sqrt(s / q)); } e.sort(function (a, c) { return a - c; }); return e[Math.floor(e.length * .8)] || .01; }
  function toxta() { if (!chal) return; var c = chal; chal = null; cancelAnimationFrame(c.raf); if (c.s) try { c.s.stop(); } catch (e) { /* tugagan */ } document.querySelectorAll('.on[data-k],.on[data-b]').forEach(function (b) { b.classList.remove('on'); b.style.setProperty('--p', '0%'); }); if (c.b) c.b.classList.remove('on'); }
  function chalL(L, bt) {                                        // yozuvlarni ketma-ket, bir xil balandlikda chaladi
    if (chal && chal.b === bt) { toxta(); return; } toxta(); if (!P) P = new AC(); if (P.state !== 'running') P.resume(); var c = chal = { b: bt, raf: 0, s: null }; bt.classList.add('on');
    (function navbat(i) {
      if (chal !== c) return; if (i >= L.length) { toxta(); return; }
      wavOl(L[i]).then(function (b) {
        if (chal !== c) return; var s = P.createBufferSource(), g = P.createGain(), t0 = P.currentTime + .03, t = document.querySelector('[data-k="' + CSS.escape(L[i].k) + '"]'); s.buffer = b; g.gain.value = Math.max(.2, Math.min(6, .12 / kuch(b))); 
        var mx = 0, x = b.getChannelData(0); for (var j = 0; j < x.length; j += 3) mx = Math.max(mx, Math.abs(x[j])); if (mx * g.gain.value > .98) g.gain.value = .98 / mx;
        s.connect(g); g.connect(P.destination); s.start(t0); c.s = s; if (t) t.classList.add('on');
        (function f() { if (chal !== c) return; var p = (P.currentTime - t0) / b.duration; if (t) t.style.setProperty('--p', Math.min(100, Math.max(0, p * 100)) + '%'); if (p < 1) { c.raf = requestAnimationFrame(f); return; } if (t) { t.style.setProperty('--p', '0%'); if (t !== bt) t.classList.remove('on'); } setTimeout(function () { navbat(i + 1); }, L.length > 1 ? 350 : 0); })();
      }).catch(function () { if (chal === c) { toxta(); xabar("Yozuv o'qilmadi. ZIP faylni qayta oching."); } });
    })(0);
  }

  /* ---------- ko'rinish ---------- */
  function chiz() {
    toxta(); var R = rollar(), bor = O.length > 0; $('bosq').hidden = bor; $('ish').hidden = $('past').hidden = !bor; if (!bor) return;
    var r = R.filter(function (x) { return x.nom === rol; })[0] || R.filter(function (x) { return x.odam.length; })[0]; rol = r.nom;
    var q = $('rollar'); q.textContent = ''; R.forEach(function (x) { var b = el('button'), t = x.odam.filter(function (o) { return o.tan[x.nom]; }).length; b.type = 'button'; b.style.setProperty('--r', x.rang); b.setAttribute('aria-pressed', x === r); b.className = t ? 'bor' : ''; b.append(belgi(x), x.nom + ' ', el('span', t ? 'tanlandi' : x.odam.length + ' kishi')); b.onclick = function () { rol = x.nom; chiz(); }; q.appendChild(b); });
    $('tav').textContent = [r.m.tavsif, r.m.ohang ? 'Ovozi: ' + r.m.ohang[0].toLowerCase() + r.m.ohang.slice(1) : ''].filter(Boolean).join(' ');
    q = $('odam'); q.textContent = ''; if (!r.odam.length) q.appendChild(el('p', "Bu rolga hali hech kim yozmagan.", 'sr-tav'));
    r.odam.sort(function (x, y) { return (y.baho[rol] || 0) - (x.baho[rol] || 0); }).forEach(function (o) { q.appendChild(karta(o, r)); });
    q = $('gap'); q.textContent = ''; var G = [], K = {}; (r.m.gaplar || []).forEach(function (g) { K[g.uz] = { uz: g.uz, his: g.his, L: [] }; G.push(K[g.uz]); });
    r.odam.forEach(function (o) { o.yoz.forEach(function (y) { if (y.kim !== rol) return; if (!K[y.uz]) { K[y.uz] = { uz: y.uz, his: y.his, L: [] }; G.push(K[y.uz]); } K[y.uz].L.push([o, y]); }); });
    G.filter(function (g) { return g.L.length; }).forEach(function (g) {
      var d = el('div', null, 'sr-gap'), h = el('h4'), y = el('div', null, 'sr-yon'), i = U.HIS[g.his]; d.style.setProperty('--r', r.rang); if (i) { var s = el('span', i[0], 'db-his'); s.style.setProperty('--h', i[1]); h.appendChild(s); } h.append(g.uz); d.append(h, y);
      if (g.L.length > 1) { var k = el('button', 'Ketma-ket', 'kk'); k.type = 'button'; k.dataset.b = 1; k.prepend(ikon(PLEY)); k.onclick = function () { chalL(g.L.map(function (x) { return x[1]; }), k); }; y.appendChild(k); }
      g.L.forEach(function (x) { var b = el('button'); b.type = 'button'; b.dataset.k = x[1].k; b.append(ikon(PLEY), x[0].ism + ' ', el('small', U.s1(x[1].uzun) + ' s')); b.onclick = function () { chalL([x[1]], b); }; y.appendChild(b); }); q.appendChild(d);
    });
    var t = 0; O.forEach(function (o) { t += Object.keys(o.tan).filter(function (k) { return o.tan[k]; }).length; }); var rt = R.filter(function (x) { return x.odam.some(function (o) { return o.tan[x.nom]; }); }).length;
    $('jami').textContent = O.length + ' kishi yozgan, ' + R.length + ' roldan ' + rt + ' tasi tanlandi'; $('saqla').disabled = !t;
  }
  function karta(o, r) {
    var d = el('div', null, 'sr-od' + (o.tan[rol] ? ' tan' : '')), L = o.yoz.filter(function (y) { return y.kim === rol; }), m = [];
    d.appendChild(el('h3', o.ism)); if (o.roz && o.roz.boglanish) m.push(o.roz.boglanish); m.push(L.length + ' ta gap'); if (o.roz && o.roz.yosh === 'kichik') m.push('18 ga to\'lmagan, ota-onasi rozi'); d.appendChild(el('p', m.join(', ')));
    if (!o.roz) d.appendChild(el('p', "Roziligi yo'q: tanlab bo'lmaydi. Undan qayta yozib yuborishini so'rang.", 'yoq')); if (L.some(function (y) { return y.kesik > 20; })) d.appendChild(el('p', "Ba'zi joyi haddan baland yozilgan."));
    var y = el('div', null, 'sr-yul'); y.setAttribute('role', 'group'); y.setAttribute('aria-label', 'Baho'); [1, 2, 3, 4, 5].forEach(function (i) { var b = el('button', null, i <= (o.baho[rol] || 0) ? 'on' : ''); b.type = 'button'; b.setAttribute('aria-label', i + ' yulduz'); b.setAttribute('aria-pressed', i === o.baho[rol]); b.appendChild(ikon(YULDUZ)); b.onclick = function () { o.baho[rol] = o.baho[rol] === i ? 0 : i; saq(o); [].forEach.call(y.children, function (c, j) { c.className = j < o.baho[rol] ? 'on' : ''; c.setAttribute('aria-pressed', j + 1 === o.baho[rol]); }); }; y.appendChild(b); }); d.appendChild(y);
    var q = el('div', null, 'q'), e = el('button', 'Eshitish'), t = el('button', o.tan[rol] ? 'Tanlandi' : 'Tanlash', 'tb'), c = el('button', null, 'och'); [e, t, c].forEach(function (b) { b.type = 'button'; }); e.dataset.b = 1;
    e.onclick = function () { chalL(L, e); }; t.setAttribute('aria-pressed', !!o.tan[rol]); t.disabled = !o.roz; t.onclick = function () { if (o.tan[rol]) delete o.tan[rol]; else o.tan[rol] = true; saq(o); chiz(); };
    c.appendChild(ikon(U.QUTI)); c.setAttribute('aria-label', o.ism + " yozuvlarini o'chirish"); c.onclick = function () { if (!confirm('«' + o.ism + "» ning hamma roldagi yozuvlari shu brauzerdan o'chiriladi. Davom etasizmi?")) return; Promise.all(o.yoz.map(function (y) { return B.och('wav', y.k); }).concat(B.och('odam', o.id))).then(function () { O = O.filter(function (x) { return x !== o; }); chiz(); }); };
    q.append(e, t, c); d.appendChild(q); return d;
  }
  function tanlov() {
    var T = []; rollar().forEach(function (r) { r.odam.forEach(function (o) { if (o.tan[r.nom] && o.roz) T.push({ rol: r.nom, ism: o.ism, boglanish: o.roz.boglanish || '', baho: o.baho[r.nom] || 0, rozilik: o.roz.vaqt }); }); });
    return { shakl: 1, loyiha: LOY.nom || (O[0] && O[0].loyiha) || '', vaqt: new Date().toISOString(), tanlangan: T };
  }
  $('saqla').onclick = function () { U.saqla(new Blob([JSON.stringify(tanlov(), null, 1)], { type: 'application/json' }), 'tanlov.json'); xabar("tanlov.json yuklanmalarga saqlandi. Endi paket.py har odamga o'z paketini yasaydi.", 1); };
  $('fayl').onchange = function () { och(this.files); this.value = ''; };
  ['dragover', 'dragenter'].forEach(function (x) { addEventListener(x, function (e) { e.preventDefault(); document.body.classList.add('sr-ust'); }); }); addEventListener('dragleave', function (e) { if (!e.relatedTarget) document.body.classList.remove('sr-ust'); });
  addEventListener('drop', function (e) { e.preventDefault(); document.body.classList.remove('sr-ust'); och(e.dataTransfer.files); });
  B.tay.then(function () { return B.hamma('odam'); }).then(function (r) { O = r; return loyihalar(); }).then(chiz).catch(chiz);
  window.SARALASH = { tanlov: tanlov, holat: function () { return { O: O, rol: rol, chal: chal }; } };
})();
