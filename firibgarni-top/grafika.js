/* Kod bilan chizilgan grafika: portretlar, manzara, belgilar. Tashqi rasm yo'q. (c) Hakimov B.M. */
(function () {
  'use strict';
  var nn = 0;
  function ic(p) { return '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + p + '</svg>'; }
  var I = {
    havola: '<path d="M10 14a4 4 0 0 0 6 .4l3-3a4 4 0 0 0-5.700-5.700l-1.300 1.300"/><path d="M14 10a4 4 0 0 0-6-.4l-3 3a4 4 0 0 0 5.700 5.700l1.300-1.300"/>',
    kod: '<circle cx="8" cy="15" r="4"/><path d="m11 12 8.500-8.500M16 7l3 3"/>',
    shosh: '<path d="M7 3h10M7 21h10M8 3c0 5 8 5 8 9s-8 4-8 9M16 3c0 5-8 5-8 9s8 4 8 9"/>',
    pul: '<rect x="3" y="6" width="18" height="12" rx="2.500"/><circle cx="12" cy="12" r="2.600"/><path d="M6.500 9.500v5M17.500 9.500v5"/>',
    shaxs: '<circle cx="12" cy="8" r="4"/><path d="M4.500 20c1-4 4-5.500 7.500-5.500 1.300 0 2.500.2 3.500.7"/><path d="M18.500 20.500v.01M17 16.300a1.700 1.700 0 1 1 2.300 1.600c-.6.2-.8.5-.8 1"/>',
    vada: '<path d="M4 11h16v9H4zM3 7.500h18V11H3zM12 7.500V20"/><path d="M12 7.500c-1-4-6-4.500-6-2 0 2 3 2 6 2zm0 0c1-4 6-4.500 6-2 0 2-3 2-6 2z"/>',
    fayl: '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M12 11v3.500M12 17.500v.01"/>',
    ishonch: '<path d="M12 3 5 6v5.500c0 4.500 3 7.500 7 9.500 4-2 7-5 7-9.500V6z"/><path d="m9 12 2.200 2.200L15.500 10"/>',
    ovoz: '<path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500z"/><path d="M15.500 9a4 4 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11"/>',
    jim: '<path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500z"/><path d="m16 9.500 5 5M21 9.500l-5 5"/>',
    ong: '<path d="M5 12h14M13 6l6 6-6 6"/>', chap: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
    x: '<path d="M6 6l12 12M18 6 6 18"/>', ok: '<path d="m5 12.500 4.500 4.500L19 7.500"/>',
    chop: '<path d="M7 8V3h10v5M7 17H4V9h16v8h-3"/><path d="M7 14h10v7H7z"/>',
    chiroq: '<path d="M9 18h6M10 21h4M8.500 15c-1.500-1.200-2.500-3-2.500-5a6 6 0 0 1 12 0c0 2-1 3.800-2.500 5z"/>',
    royxat: '<path d="M10 6h10M10 12h10M10 18h10M4 6l1.200 1.200L7.500 5M4 12l1.200 1.200 2.300-2.200M4 18l1.200 1.200 2.300-2.200"/>',
    tel: '<path d="M6 3h3l1.500 5-2 1.500a12 12 0 0 0 6 6l1.500-2 5 1.500v3c0 1.500-1 2.500-2.500 2.500C11 20.500 3.500 13 3.500 5.500 3.500 4 4.500 3 6 3z"/>',
    xat: '<rect x="3" y="5" width="18" height="14" rx="2.500"/><path d="m4 7 8 6 8-6"/>', chat: '<path d="M4 5h16v11H10l-4.500 4v-4H4z"/>',
    qong: '<path d="M6 16V11a6 6 0 0 1 12 0v5l1.500 2h-15zM10 20.500h4"/>', qulf: '<rect x="5" y="11" width="14" height="9" rx="2.500"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
    video: '<rect x="3" y="7" width="12" height="10" rx="2.500"/><path d="m15 11 6-3v8l-6-3"/>', yulduz: '<path fill="currentColor" d="m12 3 2.700 5.800 6.300.7-4.700 4.300 1.300 6.200L12 16.800 6.400 20l1.300-6.200L3 9.500l6.300-.7z"/>',
    soat: '<circle cx="12" cy="12" r="8.500"/><path d="M12 7v5l3.500 2"/>', oila: '<path d="M3.500 11.500 12 4l8.500 7.500M6 10v10h12V10"/><path d="M12 17c-2-1.300-3-2.300-3-3.500a1.500 1.500 0 0 1 3-.4 1.500 1.500 0 0 1 3 .4c0 1.200-1 2.200-3 3.500z"/>',
    kitob: '<path d="M12 6c-2-1.500-5-2-8-1.500v14c3-.5 6 0 8 1.500 2-1.500 5-2 8-1.500v-14c-3-.5-6 0-8 1.500zM12 6v14"/>'
  };
  /* Portretlar: umumiy yuz, har kimga o'z belgilari */
  function portret(k) {
    var g = 'pg' + (++nn), F = [['#ffb38a', '#c8553d'], ['#7fd6c2', '#1d6f77'], ['#ffd27a', '#d0703a'], ['#8fb4ff', '#3a3f8f']][k];
    var teri = ['#e9b48c', '#e3a577', '#edbd96', '#d99b6c'][k], s = '';
    var tana = '<path d="M18 122c2-26 18-37 42-37s40 11 42 37z" fill="' + ['#7b2f4a', '#24324a', '#0f6b62', '#2c3a55'][k] + '"/>';
    var boyin = '<path d="M50 74h20v16c-5 6-15 6-20 0z" fill="' + teri + '"/><path d="M50 80c6 6 14 6 20 0v4c-6 5-14 5-20 0z" fill="#000" opacity=".13"/>';
    var yuz = '<ellipse cx="60" cy="56" rx="' + (k === 3 ? 23 : 21.5) + '" ry="25" fill="' + teri + '"/>';
    var koz = '<g class="koz"><circle cx="51" cy="56" r="2.600" fill="#2a1b16"/><circle cx="69" cy="56" r="2.600" fill="#2a1b16"/></g><path d="M60 58c-1 4-2 6 1 6" fill="none" stroke="#000" stroke-opacity=".28" stroke-width="1.800" stroke-linecap="round"/>';
    var kul = '<path d="M52 69c4 4 12 4 16 0" fill="none" stroke="#8a3b2e" stroke-width="2.200" stroke-linecap="round"/>';
    if (k === 0) s = '<path d="M28 100c-4-34 0-72 32-72s36 38 32 72c-6-8-8-14-10-22H38c-2 8-4 14-10 22z" fill="#f6e3cf"/>' + tana + boyin + yuz +
      '<path d="M37 55c0-22 10-29 23-29s23 7 23 29c-4-12-12-17-23-17s-19 5-23 17z" fill="#f6e3cf"/><path d="M40 47c4-9 11-12 20-12s16 3 20 12" fill="none" stroke="#d9d5cf" stroke-width="5"/><path d="M34 84c8 14 18 20 26 22 8-2 18-8 26-22 2 10 2 20-2 30H36c-4-10-4-20-2-30z" fill="#f6e3cf"/>' +
      '<g fill="#c8553d"><circle cx="46" cy="98" r="2.500"/><circle cx="60" cy="104" r="2.500"/><circle cx="74" cy="98" r="2.500"/><circle cx="60" cy="29.500" r="2"/><circle cx="48" cy="32.500" r="2"/><circle cx="72" cy="32.500" r="2"/></g>' + koz +
      '<g fill="none" stroke="#5a4a42" stroke-width="1.700"><circle cx="51" cy="56" r="7"/><circle cx="69" cy="56" r="7"/><path d="M58 56h4"/></g><path d="M41 65c1 2 2 3 4 4M79 65c-1 2-2 3-4 4" stroke="#000" stroke-opacity=".2" fill="none" stroke-width="1.500"/>' + kul;
    if (k === 1) s = tana + '<path d="M44 90c4 8 28 8 32 0l5 6c-8 12-34 12-42 0z" fill="#33476a"/>' + boyin + yuz + '<path d="M37 54c-3-22 8-32 24-32 15 0 25 9 22 32-3-6-4-10-6-13-10 2-22 0-29-5-3 5-8 10-11 18z" fill="#1d1613"/>' + koz +
      '<path d="M46 49c3-2 6-2 9-1M65 48c3-1 6-1 9 1" stroke="#1d1613" stroke-width="2.200" fill="none" stroke-linecap="round"/>' + kul + '<path d="M35 58C32 18 88 18 85 58" fill="none" stroke="#eaf4f0" stroke-width="4.500"/><rect x="30" y="51" width="9" height="18" rx="4.500" fill="#ffd23f"/><rect x="81" y="51" width="9" height="18" rx="4.500" fill="#ffd23f"/>';
    if (k === 2) s = '<path d="M31 96c-6-20-4-74 29-74s35 54 29 74c-10 6-48 6-58 0z" fill="#3b1f1a"/>' + tana + boyin + yuz + '<path d="M38 56c-2-20 8-29 22-29s24 9 22 29c-3-9-8-15-16-18-8 7-20 9-28 18z" fill="#3b1f1a"/>' + koz +
      '<path d="M46 49c3-2 6-2 9-1M65 48c3-1 6-1 9 1" stroke="#3b1f1a" stroke-width="1.800" fill="none" stroke-linecap="round"/><path d="M53 68c4 4.500 10 4.500 14 0-4-1.500-10-1.500-14 0z" fill="#b8433b"/><g fill="#ffd23f"><circle cx="38.500" cy="67" r="2.600"/><circle cx="81.500" cy="67" r="2.600"/></g><path d="M46 91c4 9 24 9 28 0" fill="none" stroke="#ffd23f" stroke-width="2"/>';
    if (k === 3) s = tana + '<path d="M48 86 60 100l12-14 5 4-10 24H53L43 90z" fill="#eef2f7"/>' + boyin + yuz + '<path d="M38 52c0-6 1-12 4-15h36c3 3 4 9 4 15-2-4-4-7-5-9H43c-1 2-3 5-5 9z" fill="#2a211d"/>' +
      '<path d="M37 40c0-15 8-21 23-21s23 6 23 21c-14-4-32-4-46 0z" fill="#17181d"/><g fill="none" stroke="#f3efe6" stroke-width="1.700" stroke-linecap="round"><path d="M46 33c-2-4 1-8 5-8-3 3-1 6-5 8zM74 33c2-4-1-8-5-8 3 3 1 6 5 8zM60 32c-3-3-3-6 0-9 3 3 3 6 0 9z"/><path d="M40 38c13-3 27-3 40 0" stroke-dasharray="2 3"/></g>' + koz +
      '<path d="M45 49c3-2.500 7-2.500 10-1M65 48c3-1.500 7-1.500 10 1" stroke="#2a211d" stroke-width="2.800" fill="none" stroke-linecap="round"/><path d="M49 68c4-5 8-4 11-2 3-2 7-3 11 2-4 1-8 1-11-.5-3 1.500-7 1.500-11 .5z" fill="#2a211d"/><path d="M54 73c4 2.500 8 2.500 12 0" fill="none" stroke="#8a3b2e" stroke-width="2" stroke-linecap="round"/>';
    return '<svg class="portret" viewBox="0 0 120 120" aria-hidden="true"><defs><linearGradient id="' + g + '" x1="0" y1="0" x2="1" y2="1"><stop stop-color="' + F[0] + '"/><stop offset="1" stop-color="' + F[1] + '"/></linearGradient><clipPath id="' + g + 'c"><circle cx="60" cy="60" r="60"/></clipPath></defs><g clip-path="url(#' + g + 'c)"><rect width="120" height="120" fill="url(#' + g + ')"/>' + s + '</g></svg>';
  }
  /* Manzara: tog'lar, mahalla uylari, teraklar; kun vaqti rangni CSS dan oladi */
  function manzara(k) {
    var uy = '', x = -20, i = 0, H = [70, 104, 58, 88, 120, 64, 96, 76, 110, 60, 92, 72, 100, 66], W = [96, 78, 112, 84, 70, 118, 88, 102, 74, 106, 90, 80, 98, 110];
    for (; x < 1240; i++) {
      var w = W[i % 14], h = H[i % 14], y = 420 - h;
      uy += '<path d="M' + x + ' 420V' + y + (i % 3 ? 'h' + w : 'l' + w / 2 + ' -26 ' + w / 2 + ' 26') + 'V420z"/>';
      for (var a = 0; a < 3; a++) for (var b = 0; b < h / 34 - 1; b++) if ((i * 7 + a * 3 + b * 5) % 4) uy += '<rect class="der' + ((i + a + b) % 3 ? '' : ' yon') + '" x="' + (x + 14 + a * (w - 28) / 3) + '" y="' + (y + 16 + b * 30) + '" width="11" height="14" rx="2"/>';
      x += w + 6;
    }
    var ter = [150, 178, 470, 760, 786, 1060].map(function (t, j) { return '<path class="terak" d="M' + t + ' 425c-13-40-9-' + (110 + j * 9) + ' 0-' + (140 + j * 6) + ' 9 30 13 100 0 ' + (140 + j * 6) + 'z"/>'; }).join('');
    var yul = ''; if (k > 1) for (i = 0; i < 34; i++) yul += '<circle cx="' + (i * 173 % 1200) + '" cy="' + (i * 71 % 190 + 8) + '" r="' + (i % 3 ? 1.2 : 2) + '"/>';
    return '<svg class="manzara m' + k + '" viewBox="0 0 1200 420" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><g class="osmon">' + yul + '</g><circle class="quyosh" cx="' + [230, 620, 900, 1010][k] + '" cy="' + [170, 80, 150, 90][k] + '" r="' + [46, 40, 50, 34][k] + '"/>' +
      '<path class="tog1" d="M0 300 110 190l70 60L330 110l90 90 60-40 130 120 110-150 100 110 80-60 120 110 90-70 90 90v110H0z"/><path class="qor" d="m330 110 34 34-22 6-16 14-18-18-20 4zM720 130l30 33-20 2-14 14-16-16-14 8z"/><path class="tog2" d="M0 350c120-70 210-60 330-20s210-60 340-20 220 20 300-10 170-10 230 20v110H0z"/>' + ter + '<g class="uylar">' + uy + '</g></svg>';
  }
  /* Namoyish uchun naqsh: haqiqiy QR emas, skaner o'qimaydi */
  function qr() {
    var s = '', r = 7; for (var y = 0; y < 15; y++) for (var x = 0; x < 15; x++) { r = (r * 73 + 41) % 997; if (r % 2 && !((x < 5 && y < 5) || (x > 9 && y < 5) || (x < 5 && y > 9))) s += '<rect x="' + x + '" y="' + y + '" width="1.020" height="1.020"/>'; }
    [[0, 0], [11, 0], [0, 11]].forEach(function (p) { s += '<circle cx="' + (p[0] + 2) + '" cy="' + (p[1] + 2) + '" r="1.700" fill="none" stroke="#14201f" stroke-width=".8"/><circle cx="' + (p[0] + 2) + '" cy="' + (p[1] + 2) + '" r=".7"/>'; });
    return '<svg viewBox="-1 -1 17 17" fill="#14201f" aria-hidden="true">' + s + '</svg>';
  }
  var qarmoq = '<svg class="qarmoq" viewBox="0 0 60 400" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><path d="M30 0v322" stroke="currentColor" stroke-width="1.600"/><circle cx="30" cy="326" r="5" fill="none" stroke="currentColor" stroke-width="3"/><path d="M30 331v34c0 20-26 20-26 0v-6m0 0-1 10m1-10 7 8" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  window.FT.G = { ic: function (n) { return ic(I[n] || ''); }, portret: portret, manzara: manzara, qr: qr, qarmoq: qarmoq };
})();
