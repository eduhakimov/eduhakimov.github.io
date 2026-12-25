/* Tajriba hisobchi: natija -> haqiqiy .docx (OOXML, siqilmagan zip). Kutubxonasiz, DOM yo'q, Node'da ham ishlaydi.
   Formulalar Word formulasi (OMML) sifatida yoziladi, ularni Word'da tahrirlash mumkin. */
(function (G) {
  'use strict';
  var TH = G.TH = G.TH || {}, A = TH.A;
  function x(s) { return String(s).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\ufffe\uffff]/g, '').replace(/[\ud800-\udbff](?![\udc00-\udfff])/g, '').replace(/(^|[^\ud800-\udbff])[\udc00-\udfff]/g, '$1').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function u(k, v) { return TH.tutuq(TH.tu(k, v)); }
  function r(s, o) { o = o || {}; return '<w:r>' + (o.q || o.k || o.c ? '<w:rPr>' + (o.q ? '<w:b/>' : '') + (o.k ? '<w:i/>' : '') + (o.c ? '<w:color w:val="' + o.c + '"/>' : '') + '</w:rPr>' : '') + '<w:t xml:space="preserve">' + x(s) + '</w:t></w:r>'; }
  function p(us, ich, q) { return '<w:p><w:pPr><w:pStyle w:val="' + us + '"/>' + (q || '') + '</w:pPr>' + ich + '</w:p>'; }
  var ENI = 9354; /* 16,5 sm */
  function jadval(bosh, qator, enlar, chapU) {
    var J = enlar.reduce(function (a, b) { return a + b; }, 0), W = enlar.map(function (e) { return Math.round(e / J * ENI); }); chapU = chapU || 1;
    function kat(t, i, h) { return '<w:tc><w:tcPr><w:tcW w:w="' + W[i] + '" w:type="dxa"/>' + (h ? '<w:shd w:val="clear" w:color="auto" w:fill="EDEFF3"/>' : '') + '<w:vAlign w:val="center"/></w:tcPr>' + p(h ? 'KatakBosh' : 'Katak', r(t), h || i < chapU ? '' : '<w:jc w:val="center"/>') + '</w:tc>'; }
    return '<w:tbl><w:tblPr><w:tblStyle w:val="Panjara"/><w:tblW w:w="' + ENI + '" w:type="dxa"/><w:tblLayout w:type="fixed"/><w:tblCellMar><w:left w:w="85" w:type="dxa"/><w:right w:w="85" w:type="dxa"/></w:tblCellMar></w:tblPr><w:tblGrid>' + W.map(function (w) { return '<w:gridCol w:w="' + w + '"/>'; }).join('') + '</w:tblGrid>' +
      '<w:tr><w:trPr><w:cantSplit/><w:tblHeader/></w:trPr>' + bosh.map(function (t, i) { return kat(t, i, 1); }).join('') + '</w:tr>' + qator.map(function (q) { return '<w:tr><w:trPr><w:cantSplit/></w:trPr>' + q.map(function (t, i) { return kat(t, i); }).join('') + '</w:tr>'; }).join('') + '</w:tbl>' + p('Oxiri', '');
  }

  function uslublar() {
    function s(id, nom, pp, rp, asos, keyin) { return '<w:style w:type="paragraph" ' + (/^Heading/.test(id) ? '' : 'w:customStyle="1" ') + 'w:styleId="' + id + '"><w:name w:val="' + nom + '"/><w:basedOn w:val="' + (asos || 'Normal') + '"/>' + (keyin ? '<w:next w:val="' + keyin + '"/>' : '') + '<w:qFormat/><w:pPr>' + pp + '</w:pPr><w:rPr>' + rp + '</w:rPr></w:style>'; }
    function o(b, a, l) { return '<w:spacing w:before="' + b + '" w:after="' + a + '" w:line="' + (l || 240) + '" w:lineRule="auto"/>'; }
    return '<w:styles xmlns:w="' + NW + '"><w:docDefaults><w:rPrDefault><w:rPr><w:rFonts w:ascii="Times New Roman" w:hAnsi="Times New Roman" w:eastAsia="Times New Roman" w:cs="Times New Roman"/><w:sz w:val="28"/><w:szCs w:val="28"/><w:lang w:val="uz-Latn-UZ"/></w:rPr></w:rPrDefault><w:pPrDefault/></w:docDefaults>' +
      '<w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:name w:val="Normal"/><w:qFormat/></w:style><w:style w:type="table" w:default="1" w:styleId="TableNormal"><w:name w:val="Normal Table"/><w:uiPriority w:val="99"/><w:semiHidden/><w:unhideWhenUsed/><w:tblPr><w:tblInd w:w="0" w:type="dxa"/><w:tblCellMar><w:top w:w="0" w:type="dxa"/><w:left w:w="108" w:type="dxa"/><w:bottom w:w="0" w:type="dxa"/><w:right w:w="108" w:type="dxa"/></w:tblCellMar></w:tblPr></w:style>' +
      '<w:style w:type="table" w:customStyle="1" w:styleId="Panjara"><w:name w:val="Panjara jadval"/><w:basedOn w:val="TableNormal"/><w:tblPr><w:tblBorders>' + ['top', 'left', 'bottom', 'right', 'insideH', 'insideV'].map(function (b) { return '<w:' + b + ' w:val="single" w:sz="4" w:space="0" w:color="8A8D96"/>'; }).join('') + '</w:tblBorders></w:tblPr></w:style>' +
      s('Nom', 'Hujjat nomi', '<w:keepNext/>' + o(0, 120) + '<w:jc w:val="center"/>', '<w:b/><w:sz w:val="32"/><w:szCs w:val="32"/>') + s('Mavzu', 'Mavzu', o(0, 240) + '<w:jc w:val="center"/>', '<w:i/>') +
      s('Heading1', 'heading 1', '<w:keepNext/><w:keepLines/>' + o(280, 120) + '<w:outlineLvl w:val="0"/>', '<w:b/>', '', 'Matn') +
      s('Matn', 'Asosiy matn', o(0, 0, 360) + '<w:ind w:firstLine="709"/><w:jc w:val="both"/>', '') +
      s('JadvalRaqami', 'Jadval raqami', '<w:keepNext/>' + o(160, 0) + '<w:jc w:val="right"/>', '<w:i/><w:sz w:val="26"/><w:szCs w:val="26"/>') + s('JadvalNomi', 'Jadval nomi', '<w:keepNext/>' + o(0, 100) + '<w:jc w:val="center"/>', '<w:b/><w:sz w:val="26"/><w:szCs w:val="26"/>') +
      s('Katak', 'Katak', o(30, 30), '<w:sz w:val="22"/><w:szCs w:val="22"/>') + s('KatakBosh', 'Katak boshi', '<w:keepNext/>' + o(40, 40) + '<w:jc w:val="center"/>', '<w:b/><w:sz w:val="22"/><w:szCs w:val="22"/>') + s('Oxiri', 'Jadval osti', o(0, 0), '<w:sz w:val="12"/><w:szCs w:val="12"/>') +
      s('Izoh', 'Jadval izohi', o(0, 160) + '<w:jc w:val="both"/>', '<w:sz w:val="22"/><w:szCs w:val="22"/>') + s('Rasm', 'Rasm', '<w:keepNext/>' + o(160, 60) + '<w:jc w:val="center"/>', '') + s('RasmNomi', 'Rasm nomi', o(0, 200) + '<w:jc w:val="center"/>', '<w:sz w:val="26"/><w:szCs w:val="26"/>') +
      s('Qadam', 'Hisob qadami', '<w:keepNext/>' + o(160, 60), '<w:sz w:val="26"/><w:szCs w:val="26"/>') + s('Formula', 'Formula', o(40, 60) + '<w:jc w:val="center"/>', '<w:sz w:val="26"/><w:szCs w:val="26"/>') +
      s('Namuna', 'Namuna ogohlantirishi', '<w:pBdr>' + ['top', 'left', 'bottom', 'right'].map(function (b) { return '<w:' + b + ' w:val="single" w:sz="12" w:space="6" w:color="C62828"/>'; }).join('') + '</w:pBdr>' + o(0, 200) + '<w:jc w:val="center"/>', '<w:b/><w:color w:val="C62828"/>') +
      s('Kolontitul', 'Kolontitul', o(0, 0) + '<w:jc w:val="center"/>', '<w:sz w:val="22"/><w:szCs w:val="22"/>') + '</w:styles>';
  }
  var NW = 'http://schemas.openxmlformats.org/wordprocessingml/2006/main', NR = 'http://schemas.openxmlformats.org/officeDocument/2006/relationships';
  var BOSH = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n';
  var NS = 'xmlns:w="' + NW + '" xmlns:r="' + NR + '" xmlns:m="http://schemas.openxmlformats.org/officeDocument/2006/math" xmlns:wp="http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing" xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:pic="http://schemas.openxmlformats.org/drawingml/2006/picture"';

  function rasm(i, w, h, alt) {
    var cx = Math.round(16.2 * 360000), cy = Math.round(cx * h / w);
    return '<w:r><w:drawing><wp:inline distT="0" distB="0" distL="0" distR="0"><wp:extent cx="' + cx + '" cy="' + cy + '"/><wp:docPr id="' + (i + 1) + '" name="Rasm ' + (i + 1) + '" descr="' + x(alt) + '"/><a:graphic><a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/picture"><pic:pic><pic:nvPicPr><pic:cNvPr id="' + (i + 1) + '" name="rasm' + (i + 1) + '.png"/><pic:cNvPicPr/></pic:nvPicPr><pic:blipFill><a:blip r:embed="rasm' + (i + 1) + '"/><a:stretch><a:fillRect/></a:stretch></pic:blipFill><pic:spPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="' + cx + '" cy="' + cy + '"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom></pic:spPr></pic:pic></a:graphicData></a:graphic></wp:inline></w:drawing></w:r>';
  }

  /* o: { rasm: [{png:Uint8Array,w,h,nom}], qadam: bool, malumot: bool, sana: 'kk.oo.yyyy' } */
  function yasa(R, st, o) {
    var L = TH.lang; TH.lang = 'uz'; try { return yasa0(R, st, o || {}); } finally { TH.lang = L; }
  }
  function yasa0(R, st, o) {
    var s = A.son, b = [], jn = 0, bn = 0, q = R.q, dar = A.foiz(1 - R.alfa).replace(',0%', '%');
    function bolim(t) { b.push(p('Heading1', r(++bn + '. ' + t))); }
    function jad(nom, bosh, qat, en, izoh) { jn++; b.push(p('JadvalRaqami', r(jn + '-jadval')), p('JadvalNomi', r(nom)), jadval(bosh, qat, en)); if (izoh) b.push(p('Izoh', r('Izoh. ', { k: 1 }) + r(izoh))); }
    if (st.namuna) b.push(p('Namuna', r(u('dx.namuna'))));
    b.push(p('Nom', r(u('dx.nom')))); if ((st.mavzu || '').trim()) b.push(p('Mavzu', r(TH.tutuq(st.mavzu.trim()))));
    var kor = (st.korsatkich || '').trim(), kb = TH.tutuq(kor ? kor + (st.birlik ? ' (' + st.birlik.trim() + ')' : '') : '');
    /* 1 */
    bolim(u('dx.1')); if (kb) b.push(p('Matn', r("O\u2018lchangan ko\u2018rsatkich: " + kb + '.')));
    if (R.tur === 'sanoq') jad(u('dx.t.sanoq'), [u('dx.guruh')].concat(R.toifa, ['Jami']), R.M.map(function (a, i) { return [R.nom[i]].concat(a.map(function (v, j) { return v + ' (' + A.foiz(v / R.n[i]) + ')'; }), [String(R.n[i])]); }).concat([['Jami'].concat(q.us.map(String), [String(q.N)])]), [2.2].concat(R.toifa.map(function () { return 1.5; }), [1]), 'qavs ichida guruh ichidagi ulush berilgan.');
    else {
      var tq = function (n, t) { return [n, String(t.n), s(t.m), s(t.sd), s(t.med), s(t.q1) + '; ' + s(t.q3), A.butun(t.min) + '; ' + A.butun(t.max), t.n > 1 ? s(t.lo) + '; ' + s(t.hi) : '\u2014']; }, TB = [u('dx.guruh'), 'n', 'M', 'SD', 'Me', 'Q1; Q3', 'min; max', dar + ' IO'], TE = [2.4, .6, 1, 1, 1, 1.5, 1.5, 1.6], qa = [];
      if (R.tur === 'ikkijuft') R.nom.forEach(function (n, i) { qa.push(tq(n + ', oldin', R.tavO[i]), tq(n + ', keyin', R.tavK[i]), tq(n + ', o\u2018sish', R.tav[i])); }); else qa = R.nom.map(function (n, i) { return tq(n, R.tav[i]); });
      jad(u('dx.t.tavsif'), TB, qa, TE, 'n \u2013 kuzatuvlar soni; M \u2013 o\u2018rtacha; SD \u2013 standart og\u2018ish; Me \u2013 mediana; Q1, Q3 \u2013 kvartillar; IO \u2013 o\u2018rtacha uchun ishonch oralig\u2018i.');
    }
    /* 2 */
    bolim(u('dx.2'));
    if (R.tur === 'sanoq') jad(u('dx.t.kut'), [u('dx.guruh')].concat(R.toifa), q.E.map(function (e, i) { return [R.nom[i]].concat(e.map(function (v) { return s(v); })); }), [2.2].concat(R.toifa.map(function () { return 1.5; })), 'kutilgan sonlarning eng kichigi ' + s(q.minE) + '; 5 dan kichiklari ' + q.kam5 + ' ta (' + A.foiz(q.ulush5) + ').');
    else {
      var sh = R.norm.map(function (n) { return ['Shapiro\u2013Uilk' + (n.nom ? ': ' + n.nom : ': ayirmalar') + (R.tur === 'ikkijuft' ? ' (o\u2018sish)' : ''), n.xato ? '\u2014' : 'W = ' + s(n.W, 3), n.xato ? '\u2014' : A.pson(n.p, .05).replace('= ', ''), n.xato === 'kam3' ? 'tekshirib bo\u2018lmaydi (n < 3)' : n.xato === 'teng' ? 'qiymatlar bir xil' : n.xato ? 'tekshirilmadi (n > 5000)' : n.ok ? 'chetlanish aniqlanmadi' : 'normallikdan chetlangan']; });
      if (R.lev && !R.lev.xato) sh.push(['Levene (mediana bo\u2018yicha)', 'F(' + R.lev.d1 + '; ' + R.lev.d2 + ') = ' + s(R.lev.F, 2), A.pson(R.lev.p, .05).replace('= ', ''), R.dispOk ? 'dispersiyalar farqi ahamiyatli emas' : 'dispersiyalar farqi ahamiyatli']);
      jad(u('dx.t.shart'), ['Tekshiruv', 'Qiymati', 'p', 'Natija'], sh, [2.8, 1.5, .9, 2.3], 'shartlar 0,05 darajada tekshirildi. Kuzatuvlarning o\u2018zaro mustaqilligini dastur tekshira olmaydi, uni tadqiqotchi asoslaydi.');
    }
    /* 3 */
    bolim(u('dx.3')); var na = [], m = R.mezon; na.push(['Mezon', TH.tutuq(A.MEZ_UZ[m])]);
    if (m !== 'fisher') { na.push([R.belgi, /^(mw|wil)$/.test(m) ? A.butun(R.stat) : s(R.stat, 3)]); if (/^(mw|wil)$/.test(m)) na.push(['z', s(q.z, 3)]); if (R.df.length) na.push([R.df.length > 1 ? 'Erkinlik darajalari' : 'Erkinlik darajasi', R.df.map(A.butun).join('; ')]); if (R.krit !== null && R.krit !== undefined && !(q.bog && /^(mw|wil)$/.test(m))) na.push(['Kritik qiymat (\u03b1 = ' + s(R.alfa).replace(/0+$/, '') + ')', /^(mw|wil)$/.test(m) ? String(R.krit) : s(R.krit, 3)]); }
    na.push(['p', A.pson(R.p, R.alfa).replace('= ', '') + (q.aniq || m === 'fisher' ? ' (aniq taqsimot)' : '')]);
    if (R.farq) na.push([{ ort: R.tur === 'juft' ? 'O\u2018rtacha o\u2018zgarish' : 'O\u2018rtachalar farqi', hl: 'Xodjes\u2013Leman bahosi', nisbat: 'Dispersiyalar nisbati', or: 'Imkoniyatlar nisbati (OR)' }[R.farq.k], s(R.farq.q) + ' [' + s(R.farq.lo) + '; ' + s(R.farq.hi) + ']' + (R.farq.daraja && Math.abs(R.farq.daraja - 1 + R.alfa) > 1e-9 ? ', oraliq darajasi ' + A.foiz(R.farq.daraja) : '')]);
    if (R.tasir) na.push([{ g: 'Ta\u2019sir kattaligi (Xedjes g)', r: 'Ta\u2019sir kattaligi (rang-biserial r)', eta: 'Ta\u2019sir kattaligi (\u03b7\u00b2)', eps: 'Ta\u2019sir kattaligi (\u03b5\u00b2)', V: 'Ta\u2019sir kattaligi (Kramer V)' }[R.tasir.k], s(R.tasir.q, 2) + (R.tasir.lo !== null ? ' [' + s(R.tasir.lo, 2) + '; ' + s(R.tasir.hi, 2) + ']' : '') + ', ' + TH.tutuq(A.DAR[R.tasir.d])]);
    na.push(['Qaror (\u03b1 = ' + s(R.alfa).replace(/0+$/, '') + ')', R.aham ? 'farq statistik ahamiyatli' : 'farq statistik ahamiyatli emas']);
    jad(u('dx.t.natija'), ['Ko\u2018rsatkich', 'Qiymati'], na, [1.3, 2], R.farq || (R.tasir && R.tasir.lo !== null) ? 'kvadrat qavsda ' + dar + ' ishonch oralig\u2018i berilgan (boshqa daraja alohida yozilgan).' : '');
    if (R.juftlar) jad(u('dx.t.juft'), ['Juftlik', m === 'kruskal' ? 'U' : 't', 'p', 'p (Xolm)', m === 'kruskal' ? 'Siljish' : 'Farq', dar + ' IO'], R.juftlar.map(function (j) { var e = j.r, h = m === 'kruskal'; return [R.nom[j.i] + ' \u2013 ' + R.nom[j.j]].concat(e.xato ? ['\u2014', '\u2014', '\u2014', '\u2014', '\u2014'] : [h ? A.butun(e.U) : s(e.t, 2), A.pson(e.p, R.alfa).replace('= ', ''), A.pson(j.ph, R.alfa).replace('= ', ''), s(h ? e.hl : e.farq), s(e.lo) + '; ' + s(e.hi)]); }), [2.6, .9, .9, 1, 1, 1.6], (m === 'kruskal' ? 'Mann\u2013Uitni' : 'Uelch') + ' mezoni; p qiymatlar Xolm usulida tuzatilgan, oraliqlar tuzatilmagan.');
    if (R.qosh) jad(u('dx.t.qosh'), ['Taqqoslash', 'Mezon', 'Qiymati', 'p', 'Farq', dar + ' IO'], R.qosh.map(function (z) { var e = z.r, n = z.k === 'oldin' ? 'Guruhlar, tajribadan oldin' : z.k === 'keyin' ? 'Guruhlar, tajribadan keyin' : R.nom[z.i] + ': keyin va oldin', mz = { uelch: 'Uelch t', mw: 'Mann\u2013Uitni U', juft: 'Styudent t (bog\u2018liq)', wil: 'Uilkokson T' }[z.m]; return [n, mz].concat(e.xato ? ['\u2014', '\u2014', '\u2014', '\u2014'] : [e.t !== undefined ? s(e.t, 2) : A.butun(e.U !== undefined ? e.U : e.W), A.pson(e.p, R.alfa).replace('= ', ''), s(e.farq !== undefined ? e.farq : e.hl), s(e.lo) + '; ' + s(e.hi)]); }), [2.4, 1.7, 1, .9, 1, 1.6], 'yordamchi taqqoslashlar, asosiy natija 3-jadvalda.');
    (o.rasm || []).forEach(function (g, i) { b.push(p('Rasm', rasm(i, g.w, g.h, g.nom)), p('RasmNomi', r(i + 1 + '-rasm. ' + TH.tutuq(g.nom)))); });
    /* 4 */
    bolim(u('dx.4')); A.xulosa(R, st).forEach(function (t) { b.push(p('Matn', r(t))); });
    /* ilovalar */
    if (o.qadam !== false) { bolim(u('dx.5')); A.qadamlar(R).forEach(function (n, i) { b.push(p('Qadam', r((i + 1) + ') ' + u('q.' + n.k, n.v)))); n.f.forEach(function (f) { b.push(p('Formula', TH.F.omml(f))); }); }); b.push(p('Izoh', r('Izoh. ', { k: 1 }) + r('qadamlarda yaxlitlangan sonlar yozilgan, hisobning o\u2018zi to\u2018liq aniqlikda bajarilgan.'))); }
    if (o.malumot && R.tur !== 'sanoq') {
      bolim(u('dx.6')); var nm = st.nom, ust = st.ust.map(function (c) { return c.map(A.katak); }), N = Math.max.apply(null, ust.map(function (c) { var e = 0; c.forEach(function (v, i) { if (v !== null) e = i + 1; }); return e; })), qt = []; for (var i = 0; i < N; i++) qt.push([String(i + 1)].concat(ust.map(function (c) { var v = c[i]; return v === null || v === undefined ? '' : isNaN(v) ? 'xato' : String(v).replace('.', ',').replace('-', '\u2212'); })));
      jad(u('dx.t.xom'), ['T/r'].concat(R.tur === 'ikkijuft' ? [nm[0] + ', oldin', nm[0] + ', keyin', nm[1] + ', oldin', nm[1] + ', keyin'] : nm), qt, [.6].concat(ust.map(function () { return 1.6; })));
    }
    b.push(p('Izoh', r('Hisob \u201cTajriba hisobchi\u201d dasturida bajarildi (eduhakimov.github.io/tajriba-hisobchi)' + (o.sana ? ', ' + o.sana : '') + '. Hisob usullari SciPy kutubxonasi natijalari bilan solishtirib tekshirilgan.'), '<w:spacing w:before="240" w:after="0"/>'));

    var ft = '<w:p><w:pPr><w:pStyle w:val="Kolontitul"/></w:pPr><w:r><w:fldChar w:fldCharType="begin"/></w:r><w:r><w:instrText xml:space="preserve"> PAGE </w:instrText></w:r><w:r><w:fldChar w:fldCharType="separate"/></w:r><w:r><w:t>1</w:t></w:r><w:r><w:fldChar w:fldCharType="end"/></w:r></w:p>';
    var doc = BOSH + '<w:document ' + NS + '><w:body>' + b.join('') + '<w:sectPr>' + (st.namuna ? '<w:headerReference w:type="default" r:id="bosh"/>' : '') + '<w:footerReference w:type="default" r:id="past"/><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1134" w:right="851" w:bottom="1134" w:left="1701" w:header="567" w:footer="567" w:gutter="0"/></w:sectPr></w:body></w:document>';
    var CT = 'application/vnd.openxmlformats-officedocument.wordprocessingml.', RT = NR + '/', fs = [];
    fs.push(['[Content_Types].xml', BOSH + '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Default Extension="png" ContentType="image/png"/><Override PartName="/word/document.xml" ContentType="' + CT + 'document.main+xml"/><Override PartName="/word/styles.xml" ContentType="' + CT + 'styles+xml"/><Override PartName="/word/settings.xml" ContentType="' + CT + 'settings+xml"/><Override PartName="/word/footer1.xml" ContentType="' + CT + 'footer+xml"/>' + (st.namuna ? '<Override PartName="/word/header1.xml" ContentType="' + CT + 'header+xml"/>' : '') + '<Override PartName="/docProps/core.xml" ContentType="application/vnd.openxmlformats-package.core-properties+xml"/></Types>']);
    fs.push(['_rels/.rels', BOSH + '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="r1" Type="' + RT + 'officeDocument" Target="word/document.xml"/><Relationship Id="r2" Type="http://schemas.openxmlformats.org/package/2006/relationships/metadata/core-properties" Target="docProps/core.xml"/></Relationships>']);
    fs.push(['docProps/core.xml', BOSH + '<cp:coreProperties xmlns:cp="http://schemas.openxmlformats.org/package/2006/metadata/core-properties" xmlns:dc="http://purl.org/dc/elements/1.1/"><dc:title>' + x(u('dx.nom')) + '</dc:title></cp:coreProperties>']);
    fs.push(['word/document.xml', doc], ['word/styles.xml', BOSH + uslublar()], ['word/settings.xml', BOSH + '<w:settings ' + NS + '><m:mathPr><m:mathFont m:val="Cambria Math"/></m:mathPr><w:compat><w:compatSetting w:name="compatibilityMode" w:uri="http://schemas.microsoft.com/office/word" w:val="15"/></w:compat></w:settings>'], ['word/footer1.xml', BOSH + '<w:ftr ' + NS + '>' + ft + '</w:ftr>']);
    if (st.namuna) fs.push(['word/header1.xml', BOSH + '<w:hdr ' + NS + '>' + p('Kolontitul', r(u('dx.namuna.k'), { q: 1, c: 'C62828' })) + '</w:hdr>']);
    fs.push(['word/_rels/document.xml.rels', BOSH + '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="us" Type="' + RT + 'styles" Target="styles.xml"/><Relationship Id="so" Type="' + RT + 'settings" Target="settings.xml"/><Relationship Id="past" Type="' + RT + 'footer" Target="footer1.xml"/>' + (st.namuna ? '<Relationship Id="bosh" Type="' + RT + 'header" Target="header1.xml"/>' : '') + (o.rasm || []).map(function (g, i) { return '<Relationship Id="rasm' + (i + 1) + '" Type="' + RT + 'image" Target="media/rasm' + (i + 1) + '.png"/>'; }).join('') + '</Relationships>']);
    (o.rasm || []).forEach(function (g, i) { fs.push(['word/media/rasm' + (i + 1) + '.png', g.png]); });
    return zip(fs);
  }

  /* ---------- zip (siqilmagan) ---------- */
  var CRC; function crc(d) { if (!CRC) { CRC = new Uint32Array(256); for (var n = 0; n < 256; n++) { var c = n; for (var k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; CRC[n] = c >>> 0; } } var q = 0xFFFFFFFF; for (var i = 0; i < d.length; i++) q = CRC[(q ^ d[i]) & 255] ^ (q >>> 8); return (q ^ 0xFFFFFFFF) >>> 0; }
  function zip(fs) {
    var E = new TextEncoder(), qism = [], mund = [], joy = 0;
    function le() { var a = []; for (var i = 0; i < arguments.length; i += 2) for (var j = 0; j < arguments[i + 1]; j++) a.push(Math.floor(arguments[i] / Math.pow(256, j)) & 255); return a; }
    fs.forEach(function (f) { var n = E.encode(f[0]), d = typeof f[1] === 'string' ? E.encode(f[1]) : f[1], c = crc(d), h = le(20, 2, 0x800, 2, 0, 2, 0, 2, 0x5C21, 2, c, 4, d.length, 4, d.length, 4, n.length, 2, 0, 2); qism.push(new Uint8Array([80, 75, 3, 4].concat(h)), n, d); mund.push([new Uint8Array([80, 75, 1, 2].concat(le(20, 2), h, le(0, 2, 0, 2, 0, 2, 0, 4, joy, 4))), n]); joy += 30 + n.length + d.length; });
    var b = joy, u = 0; mund.forEach(function (m) { qism.push(m[0], m[1]); u += m[0].length + m[1].length; }); qism.push(new Uint8Array([80, 75, 5, 6].concat(le(0, 2, 0, 2, fs.length, 2, fs.length, 2, u, 4, b, 4, 0, 2))));
    var J = 0; qism.forEach(function (q) { J += q.length; }); var o = new Uint8Array(J); J = 0; qism.forEach(function (q) { o.set(q, J); J += q.length; }); return o;
  }
  TH.D = { yasa: yasa, zip: zip, uslublar: uslublar, p: p, r: r, x: x, rasm: rasm, BOSH: BOSH, NS: NS, NR: NR };
})(typeof window !== 'undefined' ? window : globalThis);
