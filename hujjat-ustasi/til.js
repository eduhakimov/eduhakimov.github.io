/* Hujjat ustasi: o'zbekcha matn qoidalari (tutuq belgisi, sana, qo'shimcha, ism). DOM yo'q, Node'da ham ishlaydi. */
(function (G) {
  'use strict';
  var HU = G.HU = G.HU || {}, NB = '\u00a0';
  var OY = ['yanvar', 'fevral', 'mart', 'aprel', 'may', 'iyun', 'iyul', 'avgust', 'sentabr', 'oktabr', 'noyabr', 'dekabr'];
  var AP = "['`\u00b4\u02b9\u02bb\u02bc\u02bd\u2018\u2019\u201b\u2032]";

  /* o' g' -> o‘ g‘ ; boshqa harfdan keyin tutuq belgisi -> ’ */
  function tutuq(s) {
    return String(s == null ? '' : s)
      .replace(new RegExp('([oOgG])' + AP, 'g'), '$1\u2018')
      .replace(new RegExp('([A-FH-NP-Za-fh-np-z\u2018])' + AP + '(?=[A-Za-z])', 'g'), '$1\u2019');
  }
  /* bitta satr: ortiqcha probel, tinish belgisi oldidagi probel, chetlari */
  function toza(s) {
    return tutuq(s).replace(/[\u0000-\u0008\u000b-\u001f]/g, '').replace(/[ \t]+/g, ' ').replace(/ +([,.;:!?])/g, '$1').replace(/ *\n */g, '\n').replace(/\n{2,}/g, '\n').trim();
  }
  function bosh(s) { return s ? s.charAt(0).toUpperCase() + s.slice(1) : s; }
  function past(s) { return s ? s.charAt(0).toLowerCase() + s.slice(1) : s; }
  function uchsiz(s) { return toza(s).replace(/[\s.,;:]+$/, ''); }
  function gap(s) { s = toza(s); return !s || /[.!?\u2026]$/.test(s) ? s : s + '.'; }
  function katta(s) { return toza(s).toUpperCase(); }

  /* bo'sh shablondagi joy (U+E000 bilan boshlanadi): hisoblanmaydi, o'zi qaytadi */
  function joy(s) { return /^\ue000/.test(s || ''); }
  function bol(iso) { var m = /^(\d{4})-(\d\d)-(\d\d)$/.exec(iso || ''); return m ? [+m[1], +m[2], +m[3]] : null; }
  function sana(iso) { if (joy(iso)) return iso; var b = bol(iso); return b ? b[0] + '-yil ' + b[2] + '-' + OY[b[1] - 1] : ''; }
  /* 2027-yil 11-yanvardan 15-yanvargacha ; bir kun bo'lsa "2027-yil 11-yanvar kuni" */
  function oraliq(a, b) {
    var x = bol(a), y = bol(b);
    if (joy(a)) return dan(a) + ' ' + b + 'gacha';
    if (!x) return '';
    if (!y || a === b) return sana(a) + ' kuni';
    return sana(a) + 'dan ' + (x[0] === y[0] ? y[2] + '-' + OY[y[1] - 1] : sana(b)) + 'gacha';
  }

  /* jo'nalish: faqat k -> ka, q -> qa, qolgani -ga (pedagogga, Ulug‘ga) */
  function ga(s) { s = uchsiz2(s); if (!s) return ''; var h = s.slice(-1).toLowerCase(); return s + (h === 'k' ? 'ka' : h === 'q' ? 'qa' : 'ga'); }
  function dan(s) { s = uchsiz2(s); return s ? s + 'dan' : ''; }
  function ning(s) { s = uchsiz2(s); return s ? s + 'ning' : ''; }
  function uchsiz2(s) { return toza(s).replace(/[\s,;:.]+$/, ''); }

  /* ism bosh harflari familiyaga qo'shib yoziladi: "A. B. Karimov" -> "A.B.Karimov" */
  function ajralmas(s) { return toza(s).replace(/(^|[\s\u00a0(])((?:(?:[A-Z]|Sh|Ch|[OG]\u2018)\.[ \u00a0]?)+)(?=[A-Z][a-z\u2018])/g, function (m, a, b) { return a + b.replace(/[ \u00a0]/g, ''); }); }
  /* "Rustamova Nodira Anvar qizi" -> "N.Rustamova" ; nuqtali yozilgan bo'lsa o'zi qoladi */
  function qisqa(s) {
    s = toza(s);
    if (!s) return '';
    if (joy(s)) return '\ue000I.Familiya\ue001';
    if (s.indexOf('.') >= 0) return ajralmas(s);
    var w = s.split(' ');
    if (w.length < 2) return s;
    var m = /^(Sh|Ch|[OG]\u2018|.)/iu.exec(w[1]);
    return bosh(m[1].toLowerCase()) + '.' + w[0];
  }

  /* kitob: ism, ota ismi, familiya. "Karimov Anvar Salimovich" -> "Anvar Salimovich Karimov".
     "o'g'li / qizi" bilan yozilganda tartib o'zgarmaydi: kitob namunasida ham "Familiya Ism Otaismi qizi" */
  function ismOldin(s) {
    s = toza(s);
    var w = s.split(' ');
    return w.length < 2 || /[."\u00ab\u201c\ue000]|\b(MCHJ|AJ|XK|QK|DUK|OK)\b/.test(s) || /\s(o\u2018g\u2018li|qizi)$/i.test(s) ? s : w.slice(1).concat(w[0]).join(' ');
  }

  function da(s) { s = uchsiz2(s); return s ? s + 'da' : ''; }
  function ni(s) { s = uchsiz2(s); return s ? s + 'ni' : ''; }

  /* pul: raqam va qavsda so'z bilan, tilxat va shartnomada shunday yoziladi */
  var BIR = ['', 'bir', 'ikki', 'uch', "to\u2018rt", 'besh', 'olti', 'yetti', 'sakkiz', "to\u2018qqiz"], ON = ['', "o\u2018n", 'yigirma', "o\u2018ttiz", 'qirq', 'ellik', 'oltmish', 'yetmish', 'sakson', "to\u2018qson"];
  function soz(n) {
    var r = [];
    [[1e12, 'trillion'], [1e9, 'milliard'], [1e6, 'million'], [1e3, 'ming'], [1, '']].forEach(function (x) {
      var k = Math.floor(n / x[0]) % 1000; if (!k) return;
      if (k >= 100) r.push(BIR[Math.floor(k / 100)], 'yuz');
      r.push(ON[Math.floor(k / 10) % 10], BIR[k % 10], x[1]);
    });
    return r.filter(Boolean).join(' ') || 'nol';
  }
  function pul(s) {
    var n = toza(s).replace(/so\u2018m$/i, '').replace(/[\s\u00a0.,]/g, '');
    return /^\d{1,15}$/.test(n) ? n.replace(/^0+(?=\d)/, '').replace(/\B(?=(\d{3})+$)/g, NB) + ' (' + soz(+n) + ') so\u2018m' : toza(s);
  }

  HU.til = { joy: joy, da: da, ni: ni, soz: soz, pul: pul, ismOldin: ismOldin, NB: NB, tutuq: tutuq, toza: toza, bosh: bosh, past: past, uchsiz: uchsiz, gap: gap, katta: katta, sana: sana, oraliq: oraliq, ga: ga, dan: dan, ning: ning, ajralmas: ajralmas, qisqa: qisqa };
})(typeof globalThis !== 'undefined' ? globalThis : window);
