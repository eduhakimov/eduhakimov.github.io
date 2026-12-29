/* Hujjat ustasi: uslublar jadvali (USLUB) va model -> .docx. Kutubxonasiz, DOM yo'q, Node'da ham ishlaydi.
   USLUB ham styles.xml ga, ham ekrandagi varaq CSS'iga asos: o'lcham faqat shu yerda turadi. */
(function (G) {
  'use strict';
  var HU = G.HU = G.HU || {};
  var SAHIFA = { top: 2, bottom: 2, left: 3, right: 1.5, kegl: 14, oraliq: 1.5, xatboshi: 1.25 };
  var ENI = 21, BOYI = 29.7, FONT = 'Times New Roman';

  /* chap, ong, tab: sm ; oldin, keyin: pt ; kegl: asosiy o'lchamga qo'shimcha.
     oraliq:'asos' va birinchi:'asos' foydalanuvchi sozlamasidan olinadi.
     tab joyi musbat bo'lsa chap hoshiyadan, 0 yoki manfiy bo'lsa o'ng hoshiyadan sanaladi.
     Sonlar muallifning o'z hujjatlaridan o'lchangan (SXEMA.md, 6-bo'lim); _manba/hujjat-ustasi/olcham-tekshir.py ularni jadval bilan solishtiradi.
     ilmiy: faqat ilmiy ish fayliga yoziladigan uslublar (jadval, rasm, formula: talaba Word'da o'zi qo'llaydi). */
  var USLUB = {
    Manzil:         { nom: 'Kimga va kimdan', chap: 8, birinchi: 0.75, oraliq: 'asos', tekis: 'both', keyin: 2 },
    Adresat:        { nom: 'Rasmiy xat: kimga', chap: 8.82, oldin: 18, keyin: 24 },
    Kimdan:         { nom: 'Kimdan', chap: 8, birinchi: 0.75, oraliq: 'asos', tekis: 'both', keyin: 2 },
    Tashkilot:      { nom: 'Tashkilot nomi', tekis: 'center', qalin: 1 },
    SanaRaqam:      { nom: 'Raqam va sana', oldin: 12, tab: [[0, 'right']] },
    Nom:            { nom: 'Hujjat nomi', oldin: 12, keyin: 12, tekis: 'center', qalin: 1, keyingi: 1 },
    ArizaNomi:      { nom: 'Ariza nomi', oldin: 24, keyin: 24, oraliq: 'asos', tekis: 'center', qalin: 1, keyingi: 1 },
    ArizaNomiO:     { nom: 'Ariza nomi, osti bilan', oldin: 24, oraliq: 'asos', tekis: 'center', qalin: 1, keyingi: 1 },
    ArizaOsti:      { nom: 'Ariza nomi osti', keyin: 24, oraliq: 'asos', tekis: 'center', keyingi: 1 },
    SanaImzo:       { nom: 'Sana, imzo, ism', oldin: 60, chap: 1.25, oraliq: 'asos', qalin: 1, tab: [[-5.07, 'left']] },
    SanaImzoU:      { nom: 'Sana, imzo, uzun ism', oldin: 60, chap: 1.25, oraliq: 'asos', qalin: 1, tab: [[0, 'right']] },
    Matn:           { nom: 'Asosiy matn', oraliq: 'asos', birinchi: 'asos', tekis: 'both' },
    Izoh:           { nom: 'Ilova satri', oraliq: 'asos', birinchi: 'asos', tekis: 'both' },
    Imzo:           { nom: 'Imzo', oldin: 24, keyingi: 1, tab: [[-8.8, 'left'], [-5.6, 'left', 1], [0, 'right']] },
    ImzoIsm:        { nom: 'Imzo: uzun ism', tekis: 'right', keyingi: 1 },
    ImzoQ:          { nom: 'Imzo: lavozim va ism', oldin: 24, qalin: 1, keyingi: 1, tab: [[0, 'right']] },
    ImzoM:          { nom: 'Imzo: lavozim, muhr, ism', oldin: 24, qalin: 1, keyingi: 1, tab: [[-6.2, 'center'], [0, 'right']] },
    ImzoIsmQ:       { nom: 'Imzo: uzun ism, qalin', tekis: 'right', qalin: 1, keyingi: 1 },
    KimBosh:        { nom: 'Kim haqida', birinchi: 'asos', oraliq: 'asos', tekis: 'both', qalin: 1 },
    Tugilgan:       { nom: "Tug'ilgan yili va millati", tekis: 'right', qalin: 1, kursiv: 1, keyin: 8 },
    Juft:           { nom: 'Sana va joy', qalin: 1, keyin: 8, tab: [[0, 'right']] },
    JuftT:          { nom: 'Sana va joy, tagi chizilgan', qalin: 1, tagi: 1, oldin: 8, keyin: 8, tab: [[0, 'right']] },
    MatnNomi:       { nom: "Ro'yxat sarlavhasi", birinchi: 'asos', oraliq: 'asos', tekis: 'both', qalin: 1, keyingi: 1 },
    Nuqtali:        { nom: "Ro'yxat: nuqta", oraliq: 'asos', birinchi: 'asos', tekis: 'both', raqam: 4, tab: [[2, 'left']] },
    Orta:           { nom: "O'rtada", tekis: 'center' },
    OrtaQ:          { nom: "O'rtada, qalin", tekis: 'center', qalin: 1 },
    OrtaK:          { nom: "O'rtada, kursiv", tekis: 'center', kursiv: 1 },
    Muallif:        { nom: 'Maqola muallifi', oldin: 8, tekis: 'center', qalin: 1 },
    Annotatsiya:    { nom: 'Annotatsiya', oldin: 8, birinchi: 'asos', oraliq: 'asos', tekis: 'both' },
    BolimNomi:      { nom: "Maqola bo'limi", oldin: 8, keyin: 4, oraliq: 'asos', tekis: 'center', qalin: 1, keyingi: 1 },
    BetBoshi:       { nom: 'Yangi bet boshi', tekis: 'center', qalin: 1, bet: 1 },
    ObNom:          { nom: "Ma'lumotnoma nomi", kegl: 2, oraliq: 1.5, tekis: 'center', qalin: 1, keyingi: 1 },
    ObIsm:          { nom: "Ma'lumotnoma: ism", kegl: 2, keyin: 12, oraliq: 1.5, tekis: 'center', qalin: 1 },
    ObSavol:        { nom: "Ma'lumotnoma: savol", qalin: 1, keyingi: 1 },
    ObJavob:        { nom: "Ma'lumotnoma: javob", keyin: 6 },
    ObQarindosh:    { nom: "Ma'lumotnoma: qarindoshlar", keyin: 14, tekis: 'center', qalin: 1, bet: 1, keyingi: 1 },
    ObIsh:          { nom: "Ma'lumotnoma: mehnat faoliyati", keyin: 6, tekis: 'both' },
    ObPasport:      { nom: "Ma'lumotnoma: pasport va telefon", oldin: 28, qalin: 1, tab: [[6.35, 'left']] },
    CvRasm:         { nom: 'CV: rasm', font: 'Calibri', ong: 1.1, keyin: 12, tekis: 'center', rang: 'D7E1EA', quti: '5B6B78' },
    CvSurat:        { nom: 'CV: 3x4 rasm', font: 'Calibri', keyin: 12 },
    CvYonNom:       { nom: 'CV: yon sarlavha', font: 'Calibri', kegl: 1.5, oldin: 12, keyin: 4, qalin: 1, rang: 'FFFFFF', keyingi: 1 },
    CvYon:          { nom: 'CV: yon matn', font: 'Calibri', kegl: -0.5, keyin: 3, rang: 'D7E1EA', yorug: 1 },
    CvIsm:          { nom: 'CV: ism', font: 'Calibri', kegl: 14.5, keyin: 2, qalin: 1, rang: '1B2A41' },
    CvKasb:         { nom: 'CV: kasb', font: 'Calibri', kegl: 2.5, keyin: 8, rang: '2F6F8F' },
    CvBolim:        { nom: "CV: bo'lim nomi", font: 'Calibri', kegl: 3, oldin: 13, keyin: 5, qalin: 1, rang: '1B2A41', chiziq: 'C9D6DF', keyingi: 1 },
    CvMatn:         { nom: 'CV: matn', font: 'Calibri', keyin: 4, oraliq: 1.1 },
    CvBand:         { nom: 'CV: band nomi', font: 'Calibri', kegl: 0.5, qalin: 1, keyingi: 1 },
    CvDavr:         { nom: 'CV: davr', font: 'Calibri', kegl: -0.5, keyin: 2, rang: '5B6B78' },
    CvIzoh:         { nom: 'CV: izoh', font: 'Calibri', keyin: 3 },
    Jad:            { nom: 'Jadval: qisqa matn', tekis: 'center' },
    JadM:           { nom: 'Jadval: uzun matn', tekis: 'both' },
    JadN:           { nom: 'Jadval: bosh qator', tekis: 'center', qalin: 1 },
    Sana:           { nom: 'Sana', oldin: 6, tekis: 'right' },
    Muhr:           { nom: "Muhr o'rni", oldin: 12 },
    Osti:           { nom: 'Hujjat nomi osti', keyin: 12, tekis: 'center', keyingi: 1 },
    BandNomi:       { nom: 'Shartnoma bandi', oldin: 10, keyin: 4, tekis: 'center', qalin: 1, keyingi: 1 },
    Bitim:          { nom: 'Shartnoma matni', birinchi: 'asos', keyin: 3, tekis: 'both' },
    BitimOxiri:     { nom: 'Shartnoma oxiri', birinchi: 'asos', keyin: 3, tekis: 'both', keyingi: 1 },
    Guvoh:          { nom: 'Guvohlar', oldin: 24 },
    Katak:          { nom: 'Katak', keyin: 2 },
    KatakNomi:      { nom: 'Katak: nomi', keyin: 2, qalin: 1 },
    Kichik:         { nom: 'Jadval matni', kegl: -2, tekis: 'center' },
    KichikNomi:     { nom: 'Jadval boshi', kegl: -2, tekis: 'center', qalin: 1 },
    Oxiri:          { nom: 'Jadval osti', kegl: -13 },
    TitulTashkilot: { nom: 'Titul: tashkilot', tekis: 'center', qalin: 1, keyin: 12 },
    TitulKafedra:   { nom: 'Titul: fakultet va kafedra', tekis: 'center', qalin: 1, keyin: 40 },
    TitulMuallif:   { nom: 'Titul: muallif', tekis: 'center', qalin: 1, keyin: 24 },
    TitulMavzu:     { nom: 'Titul: mavzu', tekis: 'center', qalin: 1, kegl: 2, keyin: 24 },
    TitulFan:       { nom: 'Titul: fan', tekis: 'center', keyin: 6 },
    TitulTur:       { nom: 'Titul: ish turi', oldin: 36, keyin: 60, tekis: 'center', qalin: 1, kegl: 2 },
    TitulShaxsNomi: { nom: 'Titul: shaxs sarlavhasi', chap: 8.82, keyin: 2, qalin: 1, keyingi: 1 },
    TitulShaxs:     { nom: 'Titul: shaxslar', chap: 8.82, keyin: 20 },
    TitulJoy:       { nom: 'Titul: shahar va yil', tekis: 'center', qalin: 1 },
    Heading1:       { nom: 'heading 1', keyin: 12, oraliq: 'asos', tekis: 'center', qalin: 1, keyingi: 1, bet: 1, daraja: 0 },
    Band:           { nom: 'Reja bandi', asos: 'Heading1', keyin: 12, oraliq: 'asos', tekis: 'center', qalin: 1, keyingi: 1, bet: 1, daraja: 0, raqam: 1 },
    Heading2:       { nom: 'heading 2', oldin: 12, keyin: 6, oraliq: 'asos', tekis: 'center', qalin: 1, keyingi: 1, daraja: 1 },
    MundarijaNomi:  { nom: 'Mundarija sarlavhasi', keyin: 10, tekis: 'center', qalin: 1, keyingi: 1, bet: 1 },
    TOC1:           { nom: 'toc 1', keyin: 2, tekis: 'both', qalin: 1, tab: [[-0.016, 'right', 2]] },
    TOC2:           { nom: 'toc 2', keyin: 2, chap: 0.494, tekis: 'both', tab: [[-0.016, 'right', 2]] },
    Vazifa:         { nom: "Ro'yxat: chiziqcha", oraliq: 'asos', birinchi: 'asos', tekis: 'both', raqam: 3, tab: [[2, 'left']] },
    AdabiyotGuruhi: { nom: 'Adabiyotlar guruhi', oldin: 6, oraliq: 'asos', tekis: 'center', qalin: 1, keyingi: 1 },
    Royxat:         { nom: 'Adabiyotlar', oraliq: 'asos', birinchi: 'asos', tekis: 'both', raqam: 2, tab: [[2, 'left']] },
    JadvalRaqami:   { nom: 'Jadval raqami', ilmiy: 1, oldin: 6, tekis: 'right', kursiv: 1, kegl: -2, keyingi: 1 },
    JadvalNomi:     { nom: 'Jadval nomi', ilmiy: 1, keyin: 4, tekis: 'center', qalin: 1, kegl: -2, keyingi: 1 },
    Rasm:           { nom: 'Rasm', ilmiy: 1, oldin: 6, keyin: 2, tekis: 'center', keyingi: 1 },
    RasmNomi:       { nom: 'Rasm nomi', ilmiy: 1, keyin: 8, tekis: 'center', qalin: 1, kegl: -2 },
    MaqolaRasm:     { nom: 'Maqola: rasm nomi', ilmiy: 1, keyin: 6, tekis: 'center', kursiv: 1, kegl: -2 },
    Formula:        { nom: 'Formula', ilmiy: 1, oldin: 3, keyin: 3, tab: [[-8.25, 'center'], [0, 'right']] },
    Kod:            { nom: 'Dastur kodi', ilmiy: 1, chap: 0.635, kegl: -4, font: 'Consolas' },
    IlovaRaqami:    { nom: 'Ilova raqami', ilmiy: 1, tekis: 'right', qalin: 1, kursiv: 1, keyingi: 1 },
    IlovaNomi:      { nom: 'Ilova nomi', ilmiy: 1, keyin: 6, tekis: 'center', qalin: 1, keyingi: 1 },
    FootnoteText:   { nom: 'footnote text', ilmiy: 1, tekis: 'both', kegl: -4 },
    Footer:         { nom: 'footer', tekis: 'center' }
  };

  /* o: foydalanuvchi o'zgartirgan qiymatlar (xavfsiz chegarada) ; s: shu hujjat turining o'z varag'i (model.sahifa) */
  function olcham(o, s) {
    if (s && s.qatiq) o = null;   /* CV: hoshiyasiz rangli varaq, o'lchami o'zgartirilmaydi */
    var r = {}, ch = { top: [0.5, 5], bottom: [0.5, 5], left: [1, 5], right: [0.5, 5], kegl: [10, 18], oraliq: [1, 2], xatboshi: [0, 3] };
    for (var k in SAHIFA) { var v = o && o[k] !== '' && o[k] != null ? +o[k] : NaN; r[k] = v >= ch[k][0] && v <= ch[k][1] ? v : s && s[k] != null ? s[k] : SAHIFA[k]; }
    r.eni = s && s.yotiq ? BOYI : ENI; r.boyi = s && s.yotiq ? ENI : BOYI;
    if (s && s.uslub) r.uslub = s.uslub;   /* CV dizayni: shu varaqning o'z uslublari (cv.js) */
    r.raqam = o && o.raqam === 'right' ? 'right' : 'center';   /* sahifa raqami: odatda pastda o'rtada (dissertatsiyadagidek) */
    return r;
  }
  /* bitta uslubning yakuniy o'lchamlari */
  function hisob(id, o) {
    var u = o.uslub && o.uslub[id] || USLUB[id], w = o.eni - o.left - o.right;
    return {
      nom: u.nom, asos: u.asos, oldin: u.oldin || 0, keyin: u.keyin || 0, oraliq: u.oraliq === 'asos' ? o.oraliq : u.oraliq || 1, rang: u.rang, chiziq: u.chiziq, quti: u.quti, yorug: u.yorug, oraq: u.oraq || 0, katta: !!u.katta, zamin: u.zamin, chiz: u.chiz,
      chap: u.chap ? Math.min(u.chap, w - 6) : 0, ong: u.ong || 0, birinchi: u.birinchi === 'asos' ? o.xatboshi : u.birinchi || 0,
      tekis: id === 'Footer' ? o.raqam : u.tekis || 'left', qalin: !!u.qalin, kursiv: !!u.kursiv, tagi: !!u.tagi, font: u.font, kegl: u.kg || Math.max(1, o.kegl + (u.kegl || 0)), keyingi: !!u.keyingi, bet: !!u.bet,
      daraja: u.daraja, raqam: u.raqam, tab: (u.tab || []).map(function (t) { return [t[0] > 0 ? t[0] : w + t[0], t[1], t[2] || 0]; })
    };
  }

  /* birinchi sarlavha beti: titul + mundarija necha bet egallasa, shuncha suriladi (qalin bosh harf eni o'rtacha 0,72 kegl) */
  function betdan(model, o) {
    var w = (o.eni - o.left - o.right) * 28.35, k = o.kegl, h = k * 1.15 + 10;
    model.blok.forEach(function (b) { if (b.nishon) h += Math.ceil((b.matn.length + 6) * k * 0.72 / w) * k * 1.15 + 2; });
    return 2 + Math.ceil(h / ((o.boyi - o.top - o.bottom) * 28.35));
  }

  /* ---------- XML ---------- */
  var W = 'xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"';
  var D = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n', OF = 'application/vnd.openxmlformats-officedocument.wordprocessingml.';
  var REL = 'http://schemas.openxmlformats.org/officeDocument/2006/relationships/';
  /* XML 1.0 da taqiqlangan belgilar (boshqaruv belgilari, yolg'iz surrogat) olib tashlanadi */
  function x(s) {
    return String(s).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\ue002\ufffe\uffff]/g, '')
      .replace(/[\ud800-\udbff](?![\udc00-\udfff])/g, '').replace(/(^|[^\ud800-\udbff])[\udc00-\udfff]/g, '$1')
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function tw(sm) { return Math.round(sm * 566.93); }

  function uslubXml(id, o) {
    var u = hisob(id, o), p = '', r = '', oz = !/^(Heading|TOC|Foot)/.test(id), oz2 = u.chiz && ['top', 'left', 'bottom', 'right'].filter(function (t) { return u.chiz[t]; });
    if (u.keyingi) p += '<w:keepNext/>';
    if (u.keyingi) p += '<w:keepLines/>';
    if (u.bet) p += '<w:pageBreakBefore/>';
    if (u.raqam) p += '<w:numPr><w:numId w:val="' + u.raqam + '"/></w:numPr>';
    if (u.quti || u.chiziq) p += '<w:pBdr>' + (u.quti ? ['top', 'left', 'bottom', 'right'] : ['bottom']).map(function (t) { return '<w:' + t + ' w:val="single" w:sz="6" w:space="' + (u.quti ? 0 : 3) + '" w:color="' + (u.quti || u.chiziq) + '"/>'; }).join('') + '</w:pBdr>';
    if (oz2) p += '<w:pBdr>' + oz2.map(function (t) { var c = u.chiz[t]; return '<w:' + t + ' w:val="' + (c[3] || 'single') + '" w:sz="' + Math.round(c[1] * 8) + '" w:space="' + (c[2] || 0) + '" w:color="' + c[0] + '"/>'; }).join('') + '</w:pBdr>';
    if (u.zamin) p += '<w:shd w:val="clear" w:color="auto" w:fill="' + u.zamin + '"/>';
    if (u.tab.length) p += '<w:tabs>' + u.tab.map(function (t) { return '<w:tab w:val="' + t[1] + '"' + (t[2] ? ' w:leader="' + (t[2] === 1 ? 'underscore' : 'dot') + '"' : '') + ' w:pos="' + tw(t[0]) + '"/>'; }).join('') + '</w:tabs>';
    p += '<w:spacing w:before="' + u.oldin * 20 + '" w:after="' + u.keyin * 20 + '" w:line="' + Math.round(u.oraliq * 240) + '" w:lineRule="auto"/>';
    p += '<w:ind w:left="' + tw(u.chap) + '" w:right="' + tw(u.ong) + '"' + (u.birinchi < 0 ? ' w:hanging="' + tw(-u.birinchi) : ' w:firstLine="' + tw(u.birinchi)) + '"/>';
    p += '<w:jc w:val="' + u.tekis + '"/>';
    if (u.daraja != null) p += '<w:outlineLvl w:val="' + u.daraja + '"/>';
    if (u.font) r += '<w:rFonts w:ascii="' + u.font + '" w:hAnsi="' + u.font + '" w:cs="' + u.font + '"/>';
    if (u.qalin) r += '<w:b/><w:bCs/>';
    if (u.kursiv) r += '<w:i/><w:iCs/>';
    if (u.katta) r += '<w:caps/>';
    if (u.rang) r += '<w:color w:val="' + u.rang + '"/>';
    if (u.oraq) r += '<w:spacing w:val="' + Math.round(u.oraq * 20) + '"/>';
    r += '<w:sz w:val="' + Math.round(u.kegl * 2) + '"/><w:szCs w:val="' + Math.round(u.kegl * 2) + '"/>' + (u.tagi ? '<w:u w:val="single"/>' : '');
    return '<w:style w:type="paragraph"' + (oz ? ' w:customStyle="1"' : '') + ' w:styleId="' + id + '"><w:name w:val="' + x(u.nom) + '"/><w:basedOn w:val="' + (u.asos || 'Normal') + '"/>' +
      (/^Heading|^Band/.test(id) ? '<w:next w:val="Matn"/>' : '') + (/^TOC/.test(id) ? '<w:uiPriority w:val="39"/>' : '<w:qFormat/>') + '<w:pPr>' + p + '</w:pPr><w:rPr>' + r + '</w:rPr></w:style>';
  }
  function uslublar(o, ilmiy) {
    var f = '<w:rFonts w:ascii="' + FONT + '" w:hAnsi="' + FONT + '" w:cs="' + FONT + '" w:eastAsia="' + FONT + '"/>', k = Math.round(o.kegl * 2);
    return D + '<w:styles ' + W + '><w:docDefaults><w:rPrDefault><w:rPr>' + f + '<w:sz w:val="' + k + '"/><w:szCs w:val="' + k + '"/><w:lang w:val="uz-Latn-UZ"/></w:rPr></w:rPrDefault><w:pPrDefault/></w:docDefaults>' +
      '<w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:name w:val="Normal"/><w:qFormat/><w:pPr><w:spacing w:after="0" w:line="' + Math.round(o.oraliq * 240) + '" w:lineRule="auto"/></w:pPr></w:style>' +
      '<w:style w:type="character" w:default="1" w:styleId="DefaultParagraphFont"><w:name w:val="Default Paragraph Font"/><w:uiPriority w:val="1"/><w:semiHidden/></w:style>' +
      '<w:style w:type="character" w:styleId="PlaceholderText"><w:name w:val="Placeholder Text"/><w:uiPriority w:val="99"/><w:rPr><w:color w:val="767676"/></w:rPr></w:style>' +
      '<w:style w:type="character" w:styleId="Strong"><w:name w:val="Strong"/><w:qFormat/><w:rPr><w:b/><w:bCs/></w:rPr></w:style>' +
      (ilmiy ? '<w:style w:type="character" w:styleId="FootnoteReference"><w:name w:val="footnote reference"/><w:uiPriority w:val="99"/><w:rPr><w:vertAlign w:val="superscript"/></w:rPr></w:style>' : '') +
      (o.uslub ? Object.keys(o.uslub).concat(o.uslub.Footer ? [] : 'Footer', 'Oxiri') : Object.keys(USLUB)).filter(function (id) { return o.uslub || ilmiy || !USLUB[id].ilmiy; }).map(function (id) { return uslubXml(id, o); }).join('') + '</w:styles>';
  }

  /* U+E000 ... U+E001: bo'sh shablondagi joy. Word'da bosilganda butunicha belgilanadi, yozilishi bilan yo'qoladi */
  var JOY = /(\ue000[^\ue001]*\ue001)/, sanoq = 0;
  function run(m, pr, yorug) {
    return String(m).split(JOY).map(function (s) {
      if (s.charAt(0) !== '\ue000') return s ? run1(s, pr) : '';
      return '<w:sdt><w:sdtPr><w:id w:val="' + (20000 + ++sanoq) + '"/><w:temporary/><w:showingPlcHdr/></w:sdtPr><w:sdtContent>' + run1('[' + s.slice(1, -1) + ']', '<w:rStyle w:val="PlaceholderText"/>' + (yorug ? '<w:color w:val="A9BBCB"/>' : '')) + '</w:sdtContent></w:sdt>';
    }).join('');
  }
  function ochiq(m) { return String(m).replace(/\ue000/g, '[').replace(/\ue001/g, ']'); }
  function run1(m, pr) {   /* \n -> satr uzilishi, \t -> tab, U+2011 -> uzilmas defis */
    var s = '', b = String(m).split(/(\n|\t|\u2011)/);
    for (var i = 0; i < b.length; i++) if (b[i]) s += b[i] === '\n' ? '<w:br/>' : b[i] === '\t' ? '<w:tab/>' : b[i] === '\u2011' ? '<w:noBreakHyphen/>' : '<w:t xml:space="preserve">' + x(b[i]) + '</w:t>';
    return '<w:r>' + (pr ? '<w:rPr>' + pr + '</w:rPr>' : '') + s + '</w:r>';
  }
  function maydon(kod, ich) {
    return '<w:r><w:fldChar w:fldCharType="begin"/></w:r><w:r><w:instrText xml:space="preserve"> ' + kod + ' </w:instrText></w:r><w:r><w:fldChar w:fldCharType="separate"/></w:r>' + ich + '<w:r><w:fldChar w:fldCharType="end"/></w:r>';
  }
  function abzas(uslub, ich, qosh) { return '<w:p><w:pPr><w:pStyle w:val="' + uslub + '"/>' + (qosh || '') + '</w:pPr>' + ich + '</w:p>'; }

  /* jadval: eni - ustun ulushlari (jami 1), chegara - chiziqli yoki chiziqsiz, fon - bosh qator rangi. Undan keyin Word abzas talab qiladi.
     katak: { uslub, matn } yoki { satr: [{ uslub, matn, boshi }] } ; bitta katakli qator butun enini egallaydi */
  /* surat: { surat: 'data:image/jpeg;base64,...', en, bo } sm. Fayl ichiga word/media ga tushadi */
  var media = [];
  function suratXml(m) {   /* shakl: 'doira' bo'lsa, 3x4 rasmning yuqori qismi kvadratga kesiladi */
    var n = media.push(m.surat), c = Math.round(m.en * 360000), b = Math.round(m.bo * 360000), A = 'http://schemas.openxmlformats.org/drawingml/2006/', o = '<a:ext cx="' + c + '" cy="' + b + '"/>';
    return '<w:r><w:drawing><wp:inline xmlns:wp="' + A + 'wordprocessingDrawing" distT="0" distB="0" distL="0" distR="0"><wp:extent cx="' + c + '" cy="' + b + '"/><wp:docPr id="' + n + '" name="Rasm ' + n + '" descr="3x4 rasm"/><a:graphic xmlns:a="' + A + 'main"><a:graphicData uri="' + A + 'picture"><pic:pic xmlns:pic="' + A + 'picture"><pic:nvPicPr><pic:cNvPr id="' + n + '" name="rasm' + n + '.jpg"/><pic:cNvPicPr/></pic:nvPicPr><pic:blipFill><a:blip r:embed="m' + n + '"/>' + (m.shakl === 'doira' ? '<a:srcRect t="4000" b="21000"/>' : '') + '<a:stretch><a:fillRect/></a:stretch></pic:blipFill><pic:spPr><a:xfrm><a:off x="0" y="0"/>' + o + '</a:xfrm><a:prstGeom prst="' + (m.shakl === 'doira' ? 'ellipse' : 'rect') + '"><a:avLst/></a:prstGeom></pic:spPr></pic:pic></a:graphicData></a:graphic></wp:inline></w:drawing></w:r>';
  }
  function baytlar(u) { var s = atob(u.slice(u.indexOf(',') + 1)), b = new Uint8Array(s.length); for (var i = 0; i < s.length; i++) b[i] = s.charCodeAt(i); return b; }
  function satrlar(k) { return k.satr || k.matn.split('\n').map(function (m) { return { uslub: k.uslub, matn: m }; }); }
  function jadval(b, o) {
    var en = tw(b.en || o.eni - o.left - o.right + (b.chap || 0) + (b.ong || 0)), U = b.eni.map(function (e) { return Math.round(e * en); });
    var ch = ['top', 'left', 'bottom', 'right', 'insideH', 'insideV'].map(function (t) { return '<w:' + t + ' w:val="' + (b.chegara ? 'single" w:sz="4" w:space="0" w:color="000000"' : 'nil"') + '/>'; }).join('');
    return '<w:tbl><w:tblPr>' + (b.suz ? '<w:tblpPr w:leftFromText="0" w:rightFromText="0" w:vertAnchor="page" w:horzAnchor="page" w:tblpX="' + Math.max(1, tw(b.suz[0])) + '" w:tblpY="' + tw(b.suz[1]) + '"/><w:tblOverlap w:val="never"/>' : '') + '<w:tblW w:w="' + en + '" w:type="dxa"/><w:tblInd w:w="' + tw(-(b.chap || 0)) + '" w:type="dxa"/><w:tblBorders>' + ch + '</w:tblBorders><w:tblLayout w:type="fixed"/><w:tblCellMar><w:left w:w="' + (b.chegara ? 85 : 0) + '" w:type="dxa"/><w:right w:w="' + (o.uslub ? 0 : 85) + '" w:type="dxa"/></w:tblCellMar></w:tblPr><w:tblGrid>' +
      U.map(function (u) { return '<w:gridCol w:w="' + u + '"/>'; }).join('') + '</w:tblGrid>' + b.qator.map(function (q, n) {
        var keng = q.length === 1 && U.length > 1, rang = b.fon && (!n || keng);
        return '<w:tr><w:trPr>' + (b.boy > 20 || b.uzun ? '' : '<w:cantSplit/>') + (b.boy ? '<w:trHeight w:val="' + tw(b.boy - (q[0].chet ? q[0].chet[0] + (o.uslub ? q[0].chet[2] : 0) : 0)) + '" w:hRule="atLeast"/>' : '') + (b.chegara && !n ? '<w:tblHeader/>' : '') + '</w:trPr>' + q.map(function (k, i) {
          return '<w:tc><w:tcPr><w:tcW w:w="' + (keng ? en : U[i]) + '" w:type="dxa"/>' + (keng ? '<w:gridSpan w:val="' + U.length + '"/>' : '') + (k.chiz ? '<w:tcBorders>' + ['top', 'left', 'bottom', 'right'].map(function (t) { var c = k.chiz[t]; return c ? '<w:' + t + ' w:val="single" w:sz="' + Math.round(c[1] * 8) + '" w:space="0" w:color="' + c[0] + '"/>' : ''; }).join('') + '</w:tcBorders>' : k.rasm ? '<w:tcBorders>' + ['top', 'left', 'bottom', 'right'].map(function (t) { return '<w:' + t + ' w:val="single" w:sz="4" w:space="0" w:color="A6A6A6"/>'; }).join('') + '</w:tcBorders>' : '') + (rang || k.fon ? '<w:shd w:val="clear" w:color="auto" w:fill="' + (k.fon || b.fon) + '"/>' : '') + (k.chet ? '<w:tcMar>' + (o.uslub ? [['top', 0], ['left', 3], ['bottom', 2], ['right', 1]] : [['top', 0], ['left', 3], ['right', 1]]).map(function (t) { return '<w:' + t[0] + ' w:w="' + tw(k.chet[t[1]]) + '" w:type="dxa"/>'; }).join('') + '</w:tcMar>' : '') + (b.chegara || k.rasm || k.tik ? '<w:vAlign w:val="' + (k.tik || 'center') + '"/>' : '') + '</w:tcPr>' +
            satrlar(k).map(function (m) { return abzas(m.uslub, m.surat ? suratXml(m) : (m.boshi ? run(m.boshi + ' ', '<w:rStyle w:val="Strong"/>') : '') + run(m.matn || (m.boshi ? '' : '\u00a0'), null, hisob(m.uslub, o).yorug)); }).join('') + '</w:tc>';
        }).join('') + '</w:tr>';
      }).join('') + '</w:tbl>' + abzas(b.oxiri || 'Oxiri', '');
  }

  /* CV varag'idagi rangli to'rtburchaklar kolontitulda, matn ortida turadi: har betda takrorlanadi, matnga xalal bermaydi.
     fon: [{ x, y, en, bo (sm), rang, b1: faqat birinchi betda, b2: birinchidan boshqasida }]. Ustma-ust qo'yilmaydi */
  var NS = 'http://schemas.openxmlformats.org/drawingml/2006/', MSW = 'http://schemas.microsoft.com/office/word/2010/wordprocessingShape';
  var WB = W + ' xmlns:mc="http://schemas.openxmlformats.org/markup-compatibility/2006" xmlns:wp="' + NS + 'wordprocessingDrawing" xmlns:a="' + NS + 'main" xmlns:wps="' + MSW + '" xmlns:v="urn:schemas-microsoft-com:vml"';
  function fonXml(L, n0) {
    return abzas('Oxiri', L.map(function (f, i) {
      var e = function (s) { return Math.round(s * 360000); }, p = function (s) { return (s * 28.3465).toFixed(2) + 'pt'; }, n = n0 + i;
      return '<w:r><mc:AlternateContent><mc:Choice Requires="wps"><w:drawing><wp:anchor distT="0" distB="0" distL="0" distR="0" simplePos="0" relativeHeight="' + (i + 1) + '" behindDoc="1" locked="0" layoutInCell="1" allowOverlap="1"><wp:simplePos x="0" y="0"/><wp:positionH relativeFrom="page"><wp:posOffset>' + e(f.x) + '</wp:posOffset></wp:positionH><wp:positionV relativeFrom="page"><wp:posOffset>' + e(f.y) + '</wp:posOffset></wp:positionV><wp:extent cx="' + e(f.en) + '" cy="' + e(f.bo) + '"/><wp:effectExtent l="0" t="0" r="0" b="0"/><wp:wrapNone/><wp:docPr id="' + n + '" name="Fon ' + n + '"/><wp:cNvGraphicFramePr/><a:graphic><a:graphicData uri="' + MSW + '"><wps:wsp><wps:cNvSpPr/><wps:spPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="' + e(f.en) + '" cy="' + e(f.bo) + '"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom><a:solidFill><a:srgbClr val="' + f.rang + '"/></a:solidFill><a:ln><a:noFill/></a:ln></wps:spPr><wps:bodyPr/></wps:wsp></a:graphicData></a:graphic></wp:anchor></w:drawing></mc:Choice><mc:Fallback><w:pict><v:rect style="position:absolute;margin-left:' + p(f.x) + ';margin-top:' + p(f.y) + ';width:' + p(f.en) + ';height:' + p(f.bo) + ';z-index:-' + (100 - i) + ';mso-position-horizontal-relative:page;mso-position-vertical-relative:page" fillcolor="#' + f.rang + '" stroked="f"/></w:pict></mc:Fallback></mc:AlternateContent></w:r>';
    }).join(''));
  }

  /* Titulning shahar-yili alohida bo'lim (section) kolontitulida: mavzu uzaysa ham varaq pastida turadi */
  function yig(model, o) {
    sanoq = 0; media = []; var body = '', oyoq = [], bosh1 = [], n = 0, id = 1;
    var tana = function (pastki) {
      return '<w:pgSz ' + (o.eni > o.boyi ? 'w:w="16839" w:h="11907" w:orient="landscape"' : 'w:w="11907" w:h="16839"') + '/><w:pgMar w:top="' + tw(o.top) + '" w:right="' + tw(o.right) + '" w:bottom="' + tw(o.bottom) + '" w:left="' + tw(o.left) + '" w:header="' + (o.uslub ? 0 : 720) + '" w:footer="' + (pastki ? tw(o.bottom) : 720) + '" w:gutter="0"/>';
    };
    function sect(turi, matn, davom) {
      var ref = '';
      if (turi) { oyoq.push(turi === 'raqam' ? abzas('Footer', maydon('PAGE', run('2'))) : abzas('TitulJoy', run(matn))); ref = '<w:footerReference w:type="default" r:id="f' + oyoq.length + '"/>'; }
      if (model.fon) {   /* birinchi betning foni boshqacha bo'lsa, unga alohida kolontitul */
        var F = model.fon, bir = model.raqam || F.some(function (f) { return f.b1; });
        bosh1.push(fonXml(F.filter(function (f) { return !f.b1; }), 9000)); ref = '<w:headerReference w:type="default" r:id="h1"/>' + (bir ? '<w:headerReference w:type="first" r:id="h2"/>' : '') + ref;
        if (bir) bosh1.push(fonXml(F.filter(function (f) { return !f.b2; }), 9100));
      }
      return '<w:sectPr>' + ref + (davom ? '<w:type w:val="nextPage"/>' : '') + tana(turi === 'joy') + (o.uslub && (bosh1.length > 1 || model.raqam) ? '<w:titlePg/>' : '') + '</w:sectPr>';
    }
    var B = (model.suzuvchi || []).concat(model.blok), birinchi = betdan(model, o), bosh = B.filter(function (b) { return b.nishon; });
    B.forEach(function (b, i) {
      if (b.tur === 'jadval') { body += jadval(b, o); return; }
      if (b.tur === 'mundarija') {
        /* tayyor mundarija: Word ochilganda so'rovsiz ko'rinadi, keyin "Update Field" bilan yangilanadi */
        bosh.forEach(function (h, j) {
          var ich = '<w:hyperlink w:anchor="_Toc' + (1000 + j) + '" w:history="1">' + run(ochiq((h.raqam ? h.raqam + '. ' : '') + h.matn) + '\t') + maydon('PAGEREF _Toc' + (1000 + j) + ' \\h', run(String(birinchi + j))) + '</w:hyperlink>';
          if (!j) ich = '<w:r><w:fldChar w:fldCharType="begin"/></w:r><w:r><w:instrText xml:space="preserve"> TOC \\o "1-2" \\h \\u </w:instrText></w:r><w:r><w:fldChar w:fldCharType="separate"/></w:r>' + ich;
          if (j === bosh.length - 1) ich += '<w:r><w:fldChar w:fldCharType="end"/></w:r>';
          body += abzas('TOC1', ich);
        });
        return;
      }
      var ich = run(b.matn), oxirgiTitul = b.titul && !(B[i + 1] && B[i + 1].titul), qosh = '';
      if (b.nishon) { ich = '<w:bookmarkStart w:id="' + id + '" w:name="_Toc' + (1000 + n) + '"/>' + ich + '<w:bookmarkEnd w:id="' + id + '"/>'; id++; n++; }
      if (oxirgiTitul && B[i + 1]) qosh = sect('joy', model.joy, false);
      /* boshi: abzas boshidagi qalin kichik nom ("Mavzuning dolzarbligi.") */
      var boshi = b.boshi ? run(b.boshi + ' ', '<w:rStyle w:val="Strong"/>') : '';
      if (b.orin) {   /* bosilganda butunicha belgilanadi, yozilishi bilan yo'qoladi */
        var sdt = function (x) { return '<w:sdt><w:sdtPr><w:id w:val="' + (7000 + i) + '"/><w:temporary/><w:showingPlcHdr/></w:sdtPr><w:sdtContent>' + x + '</w:sdtContent></w:sdt>'; }, kul = run(b.matn, '<w:rStyle w:val="PlaceholderText"/>');
        body += boshi ? abzas(b.uslub, boshi + sdt(kul)) : sdt(abzas(b.uslub, kul));
      } else body += abzas(b.uslub, boshi + ich, qosh);
    });
    var titul = B.some(function (b) { return b.titul; }), faqat = titul && B[B.length - 1].titul;
    /* tituldan keyin yangi bo'lim boshlanadi: birinchi sarlavhadagi "yangi betdan" ikki marta sanalmaydi (Word bo'sh bet qo'shmaydi) */
    body += sect(faqat ? 'joy' : model.raqam ? 'raqam' : '', model.joy, titul && !faqat);
    return { xml: D + '<w:document ' + W + '><w:body>' + body + '</w:body></w:document>', oyoq: oyoq, bosh: bosh1 };
  }

  /* 1: reja bandi, 2: adabiyotlar, 3: chiziqchali, 4: nuqtali ro'yxat. Ikkinchi va uchinchisi xatboshidan boshlanadi, matn 2 sm dan */
  function raqamlash(o) {
    function a(id, matn, royxat) { return '<w:abstractNum w:abstractNumId="' + id + '"><w:multiLevelType w:val="singleLevel"/><w:lvl w:ilvl="0"><w:start w:val="1"/><w:numFmt w:val="' + (id > 2 ? 'bullet' : 'decimal') + '"/>' + (royxat ? '' : '<w:suff w:val="space"/>') + '<w:lvlText w:val="' + matn + '"/><w:lvlJc w:val="left"/><w:pPr><w:ind w:left="0" w:firstLine="' + (royxat ? tw(o.xatboshi) : 0) + '"/></w:pPr></w:lvl></w:abstractNum>'; }
    return D + '<w:numbering ' + W + '>' + a(1, '%1.') + a(2, '%1.', 1) + a(3, '\u2013', 1) + a(4, '\u2022', 1) + a(5, '\u2022', 1) + [1, 2, 3, 4, 5].map(function (n) { return '<w:num w:numId="' + n + '"><w:abstractNumId w:val="' + n + '"/></w:num>'; }).join('') + '</w:numbering>';
  }

  /* ---------- ZIP (siqmasdan) ---------- */
  var CT = null;
  function crc(b) {
    var c, n, k;
    if (!CT) { CT = []; for (n = 0; n < 256; n++) { c = n; for (k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; CT[n] = c >>> 0; } }
    c = -1; for (n = 0; n < b.length; n++) c = CT[(c ^ b[n]) & 255] ^ (c >>> 8);
    return (c ^ -1) >>> 0;
  }
  function zip(f) {
    var T = new TextEncoder(), L = [], C = [], off = 0, N = Object.keys(f);
    function le(a) { var o = []; a.forEach(function (p) { for (var i = 0; i < p[1]; i++) o.push((p[0] / Math.pow(256, i)) & 255); }); return Uint8Array.from(o); }
    N.forEach(function (n) {
      var nb = T.encode(n), d = f[n] instanceof Uint8Array ? f[n] : T.encode(f[n]), h = [[20, 2], [0x800, 2], [0, 2], [0, 2], [0x5c21, 2], [crc(d), 4], [d.length, 4], [d.length, 4], [nb.length, 2], [0, 2]];
      L.push(le([[0x04034b50, 4]].concat(h)), nb, d);
      C.push(le([[0x02014b50, 4], [20, 2]].concat(h, [[0, 2], [0, 2], [0, 2], [0, 4], [off, 4]])), nb);
      off += 30 + nb.length + d.length;
    });
    var cl = C.reduce(function (a, b) { return a + b.length; }, 0), hammasi = L.concat(C, [le([[0x06054b50, 4], [0, 2], [0, 2], [N.length, 2], [N.length, 2], [cl, 4], [off, 4], [0, 2]])]);
    var out = new Uint8Array(hammasi.reduce(function (a, b) { return a + b.length; }, 0)), p = 0;
    hammasi.forEach(function (b) { out.set(b, p); p += b.length; });
    return out;
  }

  /* model -> Uint8Array (.docx) */
  function docx(model, sozlama) {
    var o = olcham(sozlama, model.sahifa), h = yig(model, o), f = {}, ov = '', rl = '';
    function qism(nom, tur, xml, id, rel) { ov += '<Override PartName="/word/' + nom + '" ContentType="' + OF + tur + '+xml"/>'; if (rel) rl += '<Relationship Id="' + id + '" Type="' + REL + rel + '" Target="' + nom + '"/>'; f['word/' + nom] = xml; }
    f['[Content_Types].xml'] = ''; f['_rels/.rels'] = D + '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="r1" Type="' + REL + 'officeDocument" Target="word/document.xml"/><Relationship Id="r2" Type="http://schemas.openxmlformats.org/package/2006/relationships/metadata/core-properties" Target="docProps/core.xml"/></Relationships>';
    qism('document.xml', 'document.main', h.xml);
    qism('styles.xml', 'styles', uslublar(o, model.raqam && !o.uslub), 's1', 'styles');
    qism('numbering.xml', 'numbering', raqamlash(o), 'n1', 'numbering');
    qism('settings.xml', 'settings', D + '<w:settings ' + W + '><w:zoom w:percent="100"/><w:defaultTabStop w:val="709"/><w:characterSpacingControl w:val="doNotCompress"/><w:compat><w:doNotExpandShiftReturn/><w:compatSetting w:name="compatibilityMode" w:uri="http://schemas.microsoft.com/office/word" w:val="15"/><w:compatSetting w:name="overrideTableStyleFontSizeAndJustification" w:uri="http://schemas.microsoft.com/office/word" w:val="1"/><w:compatSetting w:name="enableOpenTypeFeatures" w:uri="http://schemas.microsoft.com/office/word" w:val="1"/><w:compatSetting w:name="doNotFlipMirrorIndents" w:uri="http://schemas.microsoft.com/office/word" w:val="1"/></w:compat><w:themeFontLang w:val="uz-Latn-UZ"/><w:decimalSymbol w:val=","/><w:listSeparator w:val=";"/></w:settings>', 't1', 'settings');
    h.oyoq.forEach(function (p, i) { qism('footer' + (i + 1) + '.xml', 'footer', D + '<w:ftr ' + W + '>' + p + '</w:ftr>', 'f' + (i + 1), 'footer'); });
    h.bosh.forEach(function (p, i) { qism('header' + (i + 1) + '.xml', 'header', D + '<w:hdr ' + WB + '>' + p + '</w:hdr>', 'h' + (i + 1), 'header'); });
    media.forEach(function (u, i) { f['word/media/rasm' + (i + 1) + '.jpg'] = baytlar(u); rl += '<Relationship Id="m' + (i + 1) + '" Type="' + REL + 'image" Target="media/rasm' + (i + 1) + '.jpg"/>'; });
    f['docProps/core.xml'] = D + '<cp:coreProperties xmlns:cp="http://schemas.openxmlformats.org/package/2006/metadata/core-properties" xmlns:dc="http://purl.org/dc/elements/1.1/"><dc:title>' + x(model.nom || '') + '</dc:title></cp:coreProperties>';
    f['[Content_Types].xml'] = D + '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/>' + (media.length ? '<Default Extension="jpg" ContentType="image/jpeg"/>' : '') + '<Override PartName="/docProps/core.xml" ContentType="application/vnd.openxmlformats-package.core-properties+xml"/>' + ov + '</Types>';
    f['word/_rels/document.xml.rels'] = D + '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' + rl + '</Relationships>';
    return zip(f);
  }

  /* bir qator balandligi, shrift o'lchamiga nisbatan (Word'dagi oddiy oraliq) */
  HU.LH = { 'Times New Roman': 1.149, Calibri: 1.2207, Cambria: 1.1724, Georgia: 1.1362, Arial: 1.149, 'Segoe UI': 1.3301, Consolas: 1.1709 };
  HU.USLUB = USLUB; HU.SAHIFA = SAHIFA; HU.satrlar = satrlar; HU.olcham = olcham; HU.hisob = hisob; HU.docx = docx; HU.betdan = betdan;
  HU.MIME = OF + 'document';
})(typeof globalThis !== 'undefined' ? globalThis : window);
