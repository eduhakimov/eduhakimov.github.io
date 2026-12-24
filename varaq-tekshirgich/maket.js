/* Varaq tekshirgich: varaq maketi. Bitta manba: ekrandagi varaq, PDF, chop etish va skaner shu o'lchamlardan foydalanadi.
   Hamma o'lcham millimetrda, A4 (210 x 297). A5 da xuddi shu maket 0.707 ga kichrayadi. (c) Hakimov B.M. */
(function (g) {
  'use strict';
  var EN = 210, BOY = 297, HARF = 'ABCDE';
  var BURCHAK = [[14.5, 14.5], [195.5, 14.5], [195.5, 282.5], [14.5, 282.5]];   // TL, TR, BR, BL markazlari
  var B = { tashqi: 9, ichki: 6, nuqta: 3 };
  var KOD = { y: 14.5, x0: 34.8, qadam: 3.6, en: 2.7, boy: 3.6, soni: 40 };
  var LANGAR = 2.4, SINX = [1, 0, 1, 1];

  /* ---------- varaqdagi 40 bitli kod: savollar soni, variantlar, test raqami va nazorat yig'indisi ---------- */
  function crc10(bits) {
    var c = 0x2A5, i;
    for (i = 0; i < bits.length; i++) { var f = ((c >> 9) & 1) ^ bits[i]; c = (c << 1) & 0x3FF; if (f) c ^= 0x233; }
    return c;
  }
  function sonBit(v, n) { var r = []; while (n--) r.push((v >> n) & 1); return r; }
  function bitSon(b, i, n) { var v = 0; while (n--) v = v * 2 + b[i++]; return v; }
  function kodla(c) {
    var d = [].concat(sonBit(1, 2), sonBit(c.n, 7), sonBit(c.k - 3, 2), sonBit(c.idr, 3), sonBit(c.vr - 1, 2), sonBit(c.kod & 1023, 10));
    return SINX.concat(d, sonBit(crc10(d), 10));
  }
  function ochKod(b) {
    for (var i = 0; i < 4; i++) if (b[i] !== SINX[i]) return null;
    var d = b.slice(4, 30);
    if (crc10(d) !== bitSon(b, 30, 10)) return null;
    var c = { v: bitSon(d, 0, 2), n: bitSon(d, 2, 7), k: bitSon(d, 9, 2) + 3, idr: bitSon(d, 11, 3), vr: bitSon(d, 14, 2) + 1, kod: bitSon(d, 16, 10) };
    return c.v === 1 && c.n >= 10 && c.n <= 100 && c.k <= 5 && c.idr <= 6 ? c : null;
  }

  /* ---------- joylashuv ---------- */
  function joyla(c) {
    var ust = c.n <= 50 ? 2 : c.n <= 75 ? 3 : 4, qat = Math.ceil(c.n / ust / 5) * 5;
    var gur = qat / 5, tepa = 80, past = 274, chap = 20, eni = 170, cw = eni / ust;
    var ora = 5.6, px = Math.min(8.4, (cw - 8.2) / c.k), py = Math.min(8.4, (past - tepa - (gur - 1) * ora) / qat);
    var r = Math.min(3, 0.385 * Math.min(px, py));
    var m = { cfg: c, ust: ust, qat: qat, r: r, px: px, py: py, savol: [], id: [], variant: [], langar: [], raqam: [] };
    var ichEn = 7.6 + px * c.k, sur = (cw - ichEn) / 2, q = 0, u, i, j;
    function qy(s) { return tepa + py / 2 + s * py + Math.floor(s / 5) * ora; }
    for (u = 0; u < ust; u++) for (i = 0; i < qat && q < c.n; i++, q++) {
      var x0 = chap + u * cw + sur, y = qy(i), a = [];
      m.raqam.push([x0 + 5.2, y]);
      for (j = 0; j < c.k; j++) a.push([x0 + 7.6 + px * (j + 0.5), y]);
      m.savol.push(a);
    }
    m.oxir = qy(qat - 1) + py / 2; m.tepa = tepa; m.cw = cw; m.sur = sur; m.chap = chap;
    /* talaba raqami: har xona bitta qator, 0..9 */
    m.idr = 2.5; m.idX = 122; m.idY = 32.6; m.idP = 6.6;
    for (i = 0; i < c.idr; i++) { var s = []; for (j = 0; j < 10; j++) s.push([m.idX + 6.9 * j + 3.2, m.idY + m.idP * (i + 0.5)]); m.id.push(s); }
    m.vX = 42; m.vY = 63.4;
    if (c.vr > 1) for (j = 0; j < c.vr; j++) m.variant.push([m.vX + 8.4 * j, m.vY]);
    /* langar belgilari: varaq egilganini o'lchash uchun */
    [68, 121, 175, 229].forEach(function (y) { m.langar.push([14.5, y], [195.5, y]); });
    m.langar.push([105, 27.5], [105, 73.5], [60, 282.5], [150, 282.5]);
    for (u = 0; u < ust; u++) for (i = 1; i < gur; i++) {
      var ly = (qy(i * 5 - 1) + qy(i * 5)) / 2;
      m.langar.push([chap + u * cw + sur + 4, ly]);
      if (ust === 2) m.langar.push([chap + u * cw + sur + 7.6 + px * (c.k - 0.5), ly]);
    }
    if (ust * gur < 8) for (u = 0; u < ust; u++) m.langar.push([chap + u * cw + sur + 4, m.oxir + 4]);
    return m;
  }

  /* ---------- chizma buyruqlari: ['r',x,y,en,boy,kul], ['c',x,y,r,chiziq,kul,to'ldirish], ['l',x1,y1,x2,y2,qalin,kul], ['t',x,y,o'lcham,qalinmi,tekislash,kul,matn] ----------
     kul: 0 qora, 1 oq */
  var MATN = {
    uz: { ism: 'F.I.Sh.', guruh: 'Guruh', sana: 'Sana', variant: 'Variant', raqam: 'Talaba raqami', yoz: 'raqamni yozing, keyin doirachani bo\'yang', namuna: 'Doirachani to\'liq bo\'yang', xato: 'bunday emas', qoralama: 'Qoralama uchun joy' },
    ru: { ism: 'Ф.И.О.', guruh: 'Группа', sana: 'Дата', variant: 'Вариант', raqam: 'Номер студента', yoz: 'впишите цифру и закрасьте кружок', namuna: 'Закрашивайте кружок полностью', xato: 'так нельзя', qoralama: 'Место для черновика' },
    en: { ism: 'Name', guruh: 'Group', sana: 'Date', variant: 'Version', raqam: 'Student number', yoz: 'write the digit, then fill the bubble', namuna: 'Fill the bubble completely', xato: 'not like this', qoralama: 'Space for rough work' },
    zh: { ism: '姓名', guruh: '班级', sana: '日期', variant: '卷别', raqam: '学号', yoz: '先写数字，再涂圆圈', namuna: '请将圆圈涂满', xato: '错误示例', qoralama: '草稿区' }
  };
  function chiz(m, o) {
    o = o || {}; var P = [], c = m.cfg, T = MATN[o.til] || MATN.uz, i, j;
    function r(x, y, w, h, k) { P.push(['r', x, y, w, h, k || 0]); }
    function l(x1, y1, x2, y2, q, k) { P.push(['l', x1, y1, x2, y2, q, k]); }
    function t(x, y, s, b, a, k, z) { P.push(['t', x, y, s, b, a, k, String(z)]); }
    function doira(p, h, rad, bosh) {
      P.push(['c', p[0], p[1], rad, 0.26, 0.38, bosh ? 0.05 : null]);
      if (!bosh) t(p[0], p[1] + rad * 0.36, rad * 1.02, 0, 'm', 0.5, h);
    }
    BURCHAK.forEach(function (b) {
      r(b[0] - B.tashqi / 2, b[1] - B.tashqi / 2, B.tashqi, B.tashqi, 0); r(b[0] - B.ichki / 2, b[1] - B.ichki / 2, B.ichki, B.ichki, 1);
      r(b[0] - B.nuqta / 2, b[1] - B.nuqta / 2, B.nuqta, B.nuqta, 0);
    });
    kodla(c).forEach(function (b, i) { if (b) r(KOD.x0 + KOD.qadam * i - KOD.en / 2, KOD.y - KOD.boy / 2, KOD.en, KOD.boy, 0); });
    m.langar.forEach(function (p) { r(p[0] - LANGAR / 2, p[1] - LANGAR / 2, LANGAR, LANGAR, 0); });
    /* sarlavha */
    var nom = String(o.nom || ''), kat = 5.4; if (nom.length > 26) kat = Math.max(3.4, 5.4 * 26 / nom.length); if (nom.length > 44) nom = nom.slice(0, 43) + '…';
    t(20, 30, kat, 1, 's', 0.05, nom); if (o.fan) t(20, 35.6, 3.2, 0, 's', 0.4, String(o.fan).slice(0, 50));
    var ism = o.ism ? String(o.ism).slice(0, 44) : '';
    t(20, 44.6, 3, 0, 's', 0.4, T.ism); if (ism) t(34, 44.6, ism.length > 28 ? 3.1 : 3.9, 1, 's', 0.05, ism); l(33, 46, 100, 46, 0.2, 0.55);
    t(20, 54.2, 3, 0, 's', 0.4, T.guruh); if (o.guruh) t(34, 54.2, 3.6, 1, 's', 0.05, String(o.guruh).slice(0, 14)); l(33, 55.6, 64, 55.6, 0.2, 0.55);
    t(68, 54.2, 3, 0, 's', 0.4, T.sana); l(77, 55.6, 100, 55.6, 0.2, 0.55);
    if (c.vr > 1) { t(20, m.vY + 1, 3, 0, 's', 0.4, T.variant); m.variant.forEach(function (p, j) { doira(p, HARF[j], 2.8, o.varBosh === j); }); }
    /* to'g'ri va noto'g'ri belgilash namunasi */
    P.push(['c', 22, 72, 1.7, 0.2, 0.3, 0.05]); t(25.4, 73, 2.7, 0, 's', 0.4, T.namuna);
    P.push(['c', 72, 72, 1.7, 0.2, 0.4, null]); l(70.9, 72, 71.8, 73, 0.3, 0.3); l(71.8, 73, 73.4, 70.7, 0.3, 0.3);
    P.push(['c', 77, 72, 1.7, 0.2, 0.4, null]); l(75.9, 70.9, 78.1, 73.1, 0.3, 0.3); l(78.1, 70.9, 75.9, 73.1, 0.3, 0.3);
    t(80, 73, 2.7, 0, 's', 0.4, T.xato);
    /* talaba raqami */
    if (c.idr) {
      t(m.idX - 9, 27.4, 3.4, 1, 's', 0.05, T.raqam); t(m.idX - 9, 31, 2.4, 0, 's', 0.45, T.yoz);
      var rq = o.raqam == null ? null : ('000000' + o.raqam).slice(-c.idr);
      m.id.forEach(function (s, i) {
        var y = m.idY + m.idP * i + 0.5, h = m.idP - 1, x = m.idX - 9;
        l(x, y, x + 6.4, y, 0.25, 0.45); l(x, y + h, x + 6.4, y + h, 0.25, 0.45); l(x, y, x, y + h, 0.25, 0.45); l(x + 6.4, y, x + 6.4, y + h, 0.25, 0.45);
        if (rq) t(x + 3.2, y + h - 1.2, 4, 1, 'm', 0.05, rq[i]);
        s.forEach(function (p, j) { doira(p, j, m.idr, rq && +rq[i] === j); });
      });
    }
    /* savollar */
    m.savol.forEach(function (a, q) {
      t(m.raqam[q][0], m.raqam[q][1] + 1.15, 3.2, 1, 'e', 0.05, q + 1);
      for (j = 0; j < c.k; j++) doira(a[j], HARF[j], m.r, 0);
    });
    if (m.oxir < 200) {   // qisqa testda bo'sh qolgan joy
      var y0 = m.oxir + 12, y1 = 272;
      t(20, y0, 3, 0, 's', 0.5, T.qoralama);
      for (i = 0; y0 + 9 * (i + 1) < y1; i++) l(20, y0 + 3 + 9 * i, 190, y0 + 3 + 9 * i, 0.12, 0.82);
    }
    t(105, 283.4, 2.5, 0, 'm', 0.5, 'eduhakimov.github.io/varaq-tekshirgich');
    return P;
  }

  /* ---------- chiqarish: SVG, canvas, PDF ---------- */
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function rang(k) { var v = Math.round(k * 255); return 'rgb(' + v + ',' + v + ',' + v + ')'; }
  var ANC = { s: 'start', m: 'middle', e: 'end' }, SHRIFT = 'Arial,Helvetica,"Liberation Sans","PingFang SC","Microsoft YaHei",sans-serif';
  function svg(P, atr) {
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 210 297" ' + (atr || '') + '><rect width="210" height="297" fill="#fff"/>' + P.map(function (p) {
      if (p[0] === 'r') return '<rect x="' + p[1].toFixed(2) + '" y="' + p[2].toFixed(2) + '" width="' + p[3] + '" height="' + p[4] + '" fill="' + rang(p[5]) + '"/>';
      if (p[0] === 'c') return '<circle cx="' + p[1].toFixed(2) + '" cy="' + p[2].toFixed(2) + '" r="' + p[3].toFixed(2) + '" stroke="' + rang(p[5]) + '" stroke-width="' + p[4] + '" fill="' + (p[6] == null ? 'none' : rang(p[6])) + '"/>';
      if (p[0] === 'l') return '<path d="M' + p[1] + ' ' + p[2] + 'L' + p[3] + ' ' + p[4] + '" stroke="' + rang(p[6]) + '" stroke-width="' + p[5] + '"/>';
      return '<text x="' + p[1].toFixed(2) + '" y="' + p[2].toFixed(2) + '" font-size="' + p[3].toFixed(2) + '" font-weight="' + (p[4] ? 700 : 400) + '" text-anchor="' + ANC[p[5]] + '" fill="' + rang(p[6]) + '" font-family=\'' + SHRIFT + '\'>' + esc(p[7]) + '</text>';
    }).join('') + '</svg>';
  }
  function kanvas(x, P, s) {
    x.save(); x.scale(s, s); x.fillStyle = '#fff'; x.fillRect(0, 0, EN, BOY);
    P.forEach(function (p) {
      if (p[0] === 'r') { x.fillStyle = rang(p[5]); x.fillRect(p[1], p[2], p[3], p[4]); }
      else if (p[0] === 'c') { x.beginPath(); x.arc(p[1], p[2], p[3], 0, 7); if (p[6] != null) { x.fillStyle = rang(p[6]); x.fill(); } x.lineWidth = p[4]; x.strokeStyle = rang(p[5]); x.stroke(); }
      else if (p[0] === 'l') { x.beginPath(); x.moveTo(p[1], p[2]); x.lineTo(p[3], p[4]); x.lineWidth = p[5]; x.strokeStyle = rang(p[6]); x.stroke(); }
      else { x.fillStyle = rang(p[6]); x.textAlign = p[5] === 's' ? 'left' : p[5] === 'e' ? 'right' : 'center'; x.font = (p[4] ? '700 ' : '400 ') + '10px ' + SHRIFT; x.save(); x.translate(p[1], p[2]); x.scale(p[3] / 10, p[3] / 10); x.fillText(p[7], 0, 0); x.restore(); }
    });
    x.restore();
  }

  /* PDF: kutubxonasiz. Lotin matni Helvetica bilan, boshqa yozuvlar (kirill, xitoy) rasm-niqob sifatida qo'yiladi. */
  var HELV = {}, HB = {};
  (function () {   // Helvetica harf enlari (AFM), 32..126
    var a = '278 278 355 556 556 889 667 191 333 333 389 584 278 333 278 278 556 556 556 556 556 556 556 556 556 556 278 278 584 584 584 556 1015 667 667 722 722 667 611 778 722 278 500 667 556 833 722 778 667 778 722 667 611 722 667 944 667 667 611 278 278 278 469 556 333 556 556 500 556 556 278 556 556 222 222 500 222 833 556 556 556 556 333 500 278 556 500 722 500 500 500 334 260 334 584'.split(' ');
    var b = '278 333 474 556 556 889 722 238 333 333 389 584 278 333 278 278 556 556 556 556 556 556 556 556 556 556 333 333 584 584 584 611 975 722 722 722 722 667 611 778 722 278 556 722 611 833 722 778 667 778 722 667 611 722 667 944 667 667 611 333 278 333 584 556 333 556 611 556 611 556 333 611 611 278 278 556 278 889 611 611 611 611 389 556 333 611 556 778 556 556 500 389 280 389 584'.split(' ');
    for (var i = 0; i < 95; i++) { HELV[i + 32] = +a[i]; HB[i + 32] = +b[i]; }
  })();
  var ALM = { '\u02BB': '\u2018', '\u02BC': '\u2019', '`': '\u2018' }, WIN = { '\u2018': 145, '\u2019': 146, '\u2026': 133, '\u2013': 150, '\u2014': 151, '\u201C': 147, '\u201D': 148 };
  function winla(s) {
    var o = [], i, ch, k;
    for (i = 0; i < s.length; i++) { ch = ALM[s[i]] || s[i]; k = WIN[ch] || ch.charCodeAt(0); if (k > 255 || k < 32 || (k > 126 && k < 160 && !WIN[ch])) return null; o.push(k); }
    return o;
  }
  function enlik(kod, q) { var w = 0, T = q ? HB : HELV; kod.forEach(function (k) { w += T[k] || (k === 145 || k === 146 ? (q ? 278 : 222) : k === 133 || k === 151 ? 1000 : 556); }); return w / 1000; }
  function niqob(p) {   // matnni 1 bitli rasmga aylantiradi
    var S = 48, cv = document.createElement('canvas'), x = cv.getContext('2d', { willReadFrequently: true }), f = (p[4] ? '700 ' : '400 ') + S + 'px ' + SHRIFT;
    x.font = f; var w = Math.max(8, Math.ceil(x.measureText(p[7]).width) + 4), h = Math.ceil(S * 1.35), bw = Math.ceil(w / 8), out = new Uint8Array(bw * h), i, j;
    cv.width = w; cv.height = h; x.font = f; x.fillStyle = '#000'; x.fillText(p[7], 2, S);
    var d = x.getImageData(0, 0, w, h).data;
    for (j = 0; j < h; j++) for (i = 0; i < w; i++) if (d[(j * w + i) * 4 + 3] < 110) out[j * bw + (i >> 3)] |= 128 >> (i & 7);
    for (j = 0; j < h; j++) for (i = w; i < bw * 8; i++) out[j * bw + (i >> 3)] |= 128 >> (i & 7);
    var hex = ''; for (i = 0; i < out.length; i++) hex += (out[i] < 16 ? '0' : '') + out[i].toString(16);
    return { w: w, h: h, hex: hex + '>', S: S };
  }
  function pdf(varaqlar, o) {   // varaqlar: chizma ro'yxatlari; o.juft: A4 ga ikkita (A5)
    var K = 72 / 25.4, juft = o && o.juft, W = juft ? 297 : 210, H = juft ? 210 : 297, rasm = [], rasmK = {}, betlar = [], i;
    function n(v) { return (Math.round(v * 1000) / 1000).toString(); }
    function qism(P) {
      return P.map(function (p) {
        var g = n(p[0] === 'r' ? p[5] : p[0] === 'c' ? p[5] : p[6]);
        if (p[0] === 'r') return g + ' g ' + n(p[1]) + ' ' + n(297 - p[2] - p[4]) + ' ' + n(p[3]) + ' ' + n(p[4]) + ' re f';
        if (p[0] === 'l') return g + ' G ' + n(p[5]) + ' w ' + n(p[1]) + ' ' + n(297 - p[2]) + ' m ' + n(p[3]) + ' ' + n(297 - p[4]) + ' l S';
        if (p[0] === 'c') {
          var x = p[1], y = 297 - p[2], r = p[3], k = r * 0.5523;
          return g + ' G ' + n(p[4]) + ' w ' + (p[6] != null ? n(p[6]) + ' g ' : '') + n(x + r) + ' ' + n(y) + ' m ' + [[x + r, y + k, x + k, y + r, x, y + r], [x - k, y + r, x - r, y + k, x - r, y], [x - r, y - k, x - k, y - r, x, y - r], [x + k, y - r, x + r, y - k, x + r, y]].map(function (a) { return a.map(n).join(' ') + ' c'; }).join(' ') + (p[6] != null ? ' b' : ' s');
        }
        if (!p[7]) return '';
        var kod = winla(p[7]), w, x1;
        if (kod) {
          w = enlik(kod, p[4]) * p[3]; x1 = p[1] - (p[5] === 'm' ? w / 2 : p[5] === 'e' ? w : 0);
          return 'BT ' + g + ' g /F' + (p[4] ? 2 : 1) + ' ' + n(p[3]) + ' Tf ' + n(x1) + ' ' + n(297 - p[2]) + ' Td <' + kod.map(function (k) { return (k < 16 ? '0' : '') + k.toString(16); }).join('') + '> Tj ET';
        }
        var kal = p[4] + '|' + p[7], id = rasmK[kal]; if (id == null) { id = rasmK[kal] = rasm.length; rasm.push(niqob(p)); }
        var R = rasm[id], s = p[3] / R.S; w = R.w * s; x1 = p[1] - (p[5] === 'm' ? w / 2 : p[5] === 'e' ? w : 0);
        return 'q ' + g + ' g ' + n(w) + ' 0 0 ' + n(R.h * s) + ' ' + n(x1) + ' ' + n(297 - p[2] - (R.h - R.S) * s) + ' cm /I' + id + ' Do Q';
      }).join('\n');
    }
    if (juft) for (i = 0; i < varaqlar.length; i += 2) {
      var s = 'q ' + n(K) + ' 0 0 ' + n(K) + ' 0 0 cm 0.6 G 0.15 w [2 2] 0 d 148.5 0 m 148.5 210 l S [] 0 d\n';
      [varaqlar[i], varaqlar[i + 1]].forEach(function (P, j) { if (P) s += 'q ' + n(148.5 / 210) + ' 0 0 ' + n(148.5 / 210) + ' ' + n(148.5 * j) + ' 0 cm\n' + qism(P) + '\nQ\n'; });
      betlar.push(s + 'Q');
    } else varaqlar.forEach(function (P) { betlar.push('q ' + n(K) + ' 0 0 ' + n(K) + ' 0 0 cm\n' + qism(P) + '\nQ'); });
    var ob = [], RB = 5, BB = RB + rasm.length;
    ob[1] = '<</Type/Catalog/Pages 2 0 R>>';
    ob[2] = '<</Type/Pages/Count ' + betlar.length + '/Kids[' + betlar.map(function (_, i) { return (BB + i * 2) + ' 0 R'; }).join(' ') + ']>>';
    ob[3] = '<</Type/Font/Subtype/Type1/BaseFont/Helvetica/Encoding/WinAnsiEncoding>>'; ob[4] = '<</Type/Font/Subtype/Type1/BaseFont/Helvetica-Bold/Encoding/WinAnsiEncoding>>';
    rasm.forEach(function (R, i) { ob[RB + i] = '<</Type/XObject/Subtype/Image/ImageMask true/BitsPerComponent 1/Width ' + R.w + '/Height ' + R.h + '/Filter/ASCIIHexDecode/Length ' + R.hex.length + '>>stream\n' + R.hex + '\nendstream'; });
    var res = '<</Font<</F1 3 0 R/F2 4 0 R>>' + (rasm.length ? '/XObject<<' + rasm.map(function (_, i) { return '/I' + i + ' ' + (RB + i) + ' 0 R'; }).join('') + '>>' : '') + '>>';
    betlar.forEach(function (s, i) {
      ob[BB + i * 2] = '<</Type/Page/Parent 2 0 R/MediaBox[0 0 ' + n(W * K) + ' ' + n(H * K) + ']/Resources' + res + '/Contents ' + (BB + i * 2 + 1) + ' 0 R>>';
      ob[BB + i * 2 + 1] = '<</Length ' + s.length + '>>stream\n' + s + '\nendstream';
    });
    var out = '%PDF-1.4\n', off = [];
    for (i = 1; i < ob.length; i++) { off[i] = out.length; out += i + ' 0 obj' + ob[i] + '\nendobj\n'; }
    var xr = out.length; out += 'xref\n0 ' + ob.length + '\n0000000000 65535 f \n';
    for (i = 1; i < ob.length; i++) out += ('0000000000' + off[i]).slice(-10) + ' 00000 n \n';
    out += 'trailer<</Size ' + ob.length + '/Root 1 0 R>>\nstartxref\n' + xr + '\n%%EOF';
    var by = new Uint8Array(out.length); for (i = 0; i < out.length; i++) by[i] = out.charCodeAt(i) & 255;
    return by;
  }

  g.Maket = { EN: EN, BOY: BOY, HARF: HARF, BURCHAK: BURCHAK, KOD: KOD, LANGAR: LANGAR, B: B, MATN: MATN, kodla: kodla, ochKod: ochKod, joyla: joyla, chiz: chiz, svg: svg, kanvas: kanvas, pdf: pdf };
})(typeof self !== 'undefined' ? self : globalThis);
