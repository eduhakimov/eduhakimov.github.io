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

  function bol(iso) { var m = /^(\d{4})-(\d\d)-(\d\d)$/.exec(iso || ''); return m ? [+m[1], +m[2], +m[3]] : null; }
  function sana(iso) { var b = bol(iso); return b ? b[0] + '-yil ' + b[2] + '-' + OY[b[1] - 1] : ''; }
  /* 2027-yil 11-yanvardan 15-yanvargacha ; bir kun bo'lsa "2027-yil 11-yanvar kuni" */
  function oraliq(a, b) {
    var x = bol(a), y = bol(b);
    if (!x) return '';
    if (!y || a === b) return sana(a) + ' kuni';
    return sana(a) + 'dan ' + (x[0] === y[0] ? y[2] + '-' + OY[y[1] - 1] : sana(b)) + 'gacha';
  }

  /* jo'nalish: faqat k -> ka, q -> qa, qolgani -ga (pedagogga, Ulug‘ga) */
  function ga(s) { s = uchsiz2(s); if (!s) return ''; var h = s.slice(-1).toLowerCase(); return s + (h === 'k' ? 'ka' : h === 'q' ? 'qa' : 'ga'); }
  function dan(s) { s = uchsiz2(s); return s ? s + 'dan' : ''; }
  function ning(s) { s = uchsiz2(s); return s ? s + 'ning' : ''; }
  function uchsiz2(s) { return toza(s).replace(/[\s,;:.]+$/, ''); }

  /* bosh harflar familiyadan ajralmasin: "A. B. Karimov" ichidagi probellar -> U+00A0 */
  function ajralmas(s) { return toza(s).replace(/(^|[\s\u00a0])((?:[A-Z]|Sh|Ch|[OG]\u2018)\.) ?(?=\S)/g, '$1$2' + NB).replace(/(\.\u00a0)((?:[A-Z]|Sh|Ch|[OG]\u2018)\.) ?(?=\S)/g, '$1$2' + NB); }
  /* "Rustamova Nodira Anvar qizi" -> "N. Rustamova" ; nuqtali yozilgan bo'lsa o'zi qoladi */
  function qisqa(s) {
    s = toza(s);
    if (!s) return '';
    if (s.indexOf('.') >= 0) return ajralmas(s);
    var w = s.split(' ');
    if (w.length < 2) return s;
    var m = /^(Sh|Ch|[OG]\u2018|.)/iu.exec(w[1]);
    return bosh(m[1].toLowerCase()) + '.' + NB + w[0];
  }

  /* kitob: ism, ota ismi, familiya. "Karimov Anvar Salimovich" -> "Anvar Salimovich Karimov".
     "o'g'li / qizi" bilan yozilganda tartib o'zgarmaydi: kitob namunasida ham "Familiya Ism Otaismi qizi" */
  function ismOldin(s) {
    s = toza(s);
    var w = s.split(' ');
    return w.length < 2 || s.indexOf('.') >= 0 || /\s(o\u2018g\u2018li|qizi)$/i.test(s) ? s : w.slice(1).concat(w[0]).join(' ');
  }

  HU.til = { ismOldin: ismOldin, NB: NB, tutuq: tutuq, toza: toza, bosh: bosh, past: past, uchsiz: uchsiz, gap: gap, katta: katta, sana: sana, oraliq: oraliq, ga: ga, dan: dan, ning: ning, ajralmas: ajralmas, qisqa: qisqa };
})(typeof globalThis !== 'undefined' ? globalThis : window);
