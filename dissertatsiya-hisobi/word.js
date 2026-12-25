/* Dissertatsiya hisobi: bloklar -> ekrandagi varaq (HTML+MathML) va .docx (OOXML, formulalar tahrirlanadi). */
(function (G) {
  'use strict';
  var TH = G.TH, D = TH.D, F = TH.F, x = D.x;
  function bol(s) { return String(s).split('$'); } /* toq bo'laklar: formula */
  function kat(c) { return typeof c === 'string' ? { t: c } : c; }

  /* ---------- ekran ---------- */
  function mh(s) { return F.mathml(s).replace(' display="block"', ''); }
  function hm(s) { return bol(s).map(function (b, i) { return i % 2 ? mh(b) : x(b); }).join(''); }
  function html(bl, rasm) {
    return bl.map(function (b) {
      if (b.t === 'h') return b.d === 1 ? '<h3>' + hm(b.s) + '</h3>' : '<h4>' + hm(b.s) + '</h4>';
      if (b.t === 'p') return '<p>' + hm(b.s) + '</p>'; if (b.t === 'izoh') return '<p class="iz">' + hm(b.s) + '</p>';
      if (b.t === 'f') return '<div class="fo" tabindex="0" role="group" aria-label="Formula">' + F.mathml(b.s) + '</div>';
      if (b.t === 'rasm') return '<figure>' + rasm(b.k) + '<figcaption>' + b.raq + '. ' + x(b.nom) + '</figcaption></figure>';
      var n = b.qator.length;
      return '<div class="jr">' + b.raq + '</div><div class="jn">' + x(b.nom) + '</div><div class="jq" tabindex="0" role="region" aria-label="' + b.raq + '"><table' + (b.kich ? ' class="k"' : '') + '><thead>' + b.bosh.map(function (q) { return '<tr>' + q.map(function (c) { c = kat(c); return '<th' + (c.rs ? ' rowspan="' + c.rs + '"' : '') + (c.cs ? ' colspan="' + c.cs + '"' : '') + '>' + hm(c.t) + '</th>'; }).join('') + '</tr>'; }).join('') + '</thead><tbody>' + toza(b).map(function (q, i) { return '<tr' + (b.jami && i === n - 1 ? ' class="j"' : '') + '>' + q.map(function (c) { return '<td class="' + (c.chap ? 'c' : '') + (c.q ? ' q' : '') + '"' + (c.rs ? ' rowspan="' + c.rs + '"' : '') + (c.cs ? ' colspan="' + c.cs + '"' : '') + '>' + hm(c.t) + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>' + (b.izoh ? '<p class="iz">' + x(b.izoh) + '</p>' : '');
    }).join('');
  }
  /* qatorlar -> har katakning ustun raqami va tekislanishi bilan */
  function joyla(Q, chap) { var band = []; return Q.map(function (q) { var u = 0; return q.map(function (c) { c = Object.assign({}, kat(c)); while (band[u] > 0) u++; c.u = u; c.chap = chap && chap.indexOf(u) >= 0; for (var i = 0; i < (c.cs || 1); i++) if (c.rs > 1) band[u + i] = c.rs; u += c.cs || 1; return c; }).concat((band.forEach(function (_, i) { if (band[i] > 0) band[i]--; }), [])); }); }
  function toza(b) { return joyla(b.qator, b.chap); }

  /* ---------- Word ---------- */
  var ENI = 9354;
  function run(s, o) { return '<w:r><w:rPr>' + (o.q ? '<w:b/>' : '') + (o.z ? '<w:sz w:val="' + o.z + '"/><w:szCs w:val="' + o.z + '"/>' : '') + '</w:rPr><w:t xml:space="preserve">' + x(s) + '</w:t></w:r>'; }
  function wm(s, o) { return bol(s).map(function (b, i) { return i % 2 ? F.omml(b) : b ? run(b, o || {}) : ''; }).join(''); }
  function jad(b) {
    var J = b.en.reduce(function (a, c) { return a + c; }, 0), W = b.en.map(function (e) { return Math.round(e / J * ENI); }), K = W.length, z = b.kich ? 18 : 22, mg = b.kich ? 40 : 85;
    function qism(Q, chap, bosh) {
      var j = joyla(Q, chap), ustun = []; /* davom etayotgan birlashmalar */
      return j.map(function (q, i) {
        var s = '', u = 0, k = 0, jm = !bosh && b.jami && i === j.length - 1;
        while (u < K) {
          var c = q[k]; if (c && c.u === u) { var cs = c.cs || 1, en = 0; for (var e = 0; e < cs; e++) { en += W[u + e]; ustun[u + e] = c.rs > 1 ? { n: c.rs - 1, cs: e ? 0 : cs } : null; } s += hujayra(c, en, cs, c.rs > 1 ? 'restart' : '', bosh, jm); u += cs; k++; }
          else { var d = ustun[u], c2 = d && d.cs || 1, e2 = 0; for (var g = 0; g < c2; g++) { e2 += W[u + g]; if (ustun[u + g]) ustun[u + g].n--; } s += hujayra({ t: '' }, e2, c2, 'continue', bosh, jm); u += c2; }
        }
        return '<w:tr><w:trPr><w:cantSplit/>' + (bosh ? '<w:tblHeader/>' : '') + '</w:trPr>' + s + '</w:tr>';
      }).join('');
    }
    function hujayra(c, en, cs, vm, bosh, jm) { return '<w:tc><w:tcPr><w:tcW w:w="' + en + '" w:type="dxa"/>' + (cs > 1 ? '<w:gridSpan w:val="' + cs + '"/>' : '') + (vm ? '<w:vMerge' + (vm === 'restart' ? ' w:val="restart"' : '') + '/>' : '') + (bosh ? '<w:shd w:val="clear" w:color="auto" w:fill="EDEFF3"/>' : '') + '<w:vAlign w:val="center"/></w:tcPr>' + D.p(bosh ? 'KatakBosh' : 'Katak', c.t ? wm(c.t, { z: z, q: jm || c.q }) : '', bosh || c.chap ? '' : '<w:jc w:val="center"/>') + '</w:tc>'; }
    return D.p('JadvalRaqami', D.r(b.raq)) + D.p('JadvalNomi', D.r(b.nom)) + '<w:tbl><w:tblPr><w:tblStyle w:val="Panjara"/><w:tblW w:w="' + ENI + '" w:type="dxa"/><w:tblLayout w:type="fixed"/><w:tblCellMar><w:left w:w="' + mg + '" w:type="dxa"/><w:right w:w="' + mg + '" w:type="dxa"/></w:tblCellMar></w:tblPr><w:tblGrid>' + W.map(function (w) { return '<w:gridCol w:w="' + w + '"/>'; }).join('') + '</w:tblGrid>' + qism(b.bosh, null, 1) + qism(b.qator, b.chap, 0) + '</w:tbl>' + (b.izoh ? D.p('Izoh', D.r(b.izoh)) : D.p('Oxiri', ''));
  }
  /* rasmlar: { avval: {png,w,h}, ... } */
  function word(R, rasmlar) {
    if (R.st.namuna) throw new Error('namuna'); if (!R.tayyor) throw new Error('chala');
    var ra = [], b = TH.B(R).map(function (b) {
      if (b.t === 'h') return D.p(b.d === 1 ? 'Nom' : 'Heading1', wm(b.s)); if (b.t === 'p') return D.p('Matn', wm(b.s)); if (b.t === 'izoh') return D.p('Izoh', D.r(b.s), '<w:spacing w:before="240" w:after="0"/>');
      if (b.t === 'f') return D.p('Formula', F.omml(b.s)); if (b.t === 'jad') return jad(b);
      var g = rasmlar[b.k]; ra.push(g); return D.p('Rasm', D.rasm(ra.length - 1, g.w, g.h, b.nom)) + D.p('RasmNomi', D.r(b.raq + '. ' + b.nom));
    });
    var CT = 'application/vnd.openxmlformats-officedocument.wordprocessingml.', RT = D.NR + '/', PK = 'http://schemas.openxmlformats.org/package/2006/', q = D.BOSH, rel = '<Relationships xmlns="' + PK + 'relationships">';
    var ft = '<w:p><w:pPr><w:pStyle w:val="Kolontitul"/></w:pPr><w:r><w:fldChar w:fldCharType="begin"/></w:r><w:r><w:instrText xml:space="preserve"> PAGE </w:instrText></w:r><w:r><w:fldChar w:fldCharType="separate"/></w:r><w:r><w:t>1</w:t></w:r><w:r><w:fldChar w:fldCharType="end"/></w:r></w:p>';
    return D.zip([
      ['[Content_Types].xml', q + '<Types xmlns="' + PK + 'content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Default Extension="png" ContentType="image/png"/><Override PartName="/word/document.xml" ContentType="' + CT + 'document.main+xml"/><Override PartName="/word/styles.xml" ContentType="' + CT + 'styles+xml"/><Override PartName="/word/settings.xml" ContentType="' + CT + 'settings+xml"/><Override PartName="/word/footer1.xml" ContentType="' + CT + 'footer+xml"/></Types>'],
      ['_rels/.rels', q + rel + '<Relationship Id="r1" Type="' + RT + 'officeDocument" Target="word/document.xml"/></Relationships>'],
      ['word/document.xml', q + '<w:document ' + D.NS + '><w:body>' + b.join('') + '<w:sectPr><w:footerReference w:type="default" r:id="past"/><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1134" w:right="851" w:bottom="1134" w:left="1701" w:header="567" w:footer="567" w:gutter="0"/></w:sectPr></w:body></w:document>'],
      ['word/styles.xml', q + D.uslublar()], ['word/settings.xml', q + '<w:settings ' + D.NS + '><m:mathPr><m:mathFont m:val="Cambria Math"/></m:mathPr><w:compat><w:compatSetting w:name="compatibilityMode" w:uri="http://schemas.microsoft.com/office/word" w:val="15"/></w:compat></w:settings>'], ['word/footer1.xml', q + '<w:ftr ' + D.NS + '>' + ft + '</w:ftr>'],
      ['word/_rels/document.xml.rels', q + rel + '<Relationship Id="us" Type="' + RT + 'styles" Target="styles.xml"/><Relationship Id="so" Type="' + RT + 'settings" Target="settings.xml"/><Relationship Id="past" Type="' + RT + 'footer" Target="footer1.xml"/>' + ra.map(function (_, i) { return '<Relationship Id="rasm' + (i + 1) + '" Type="' + RT + 'image" Target="media/rasm' + (i + 1) + '.png"/>'; }).join('') + '</Relationships>']
    ].concat(ra.map(function (g, i) { return ['word/media/rasm' + (i + 1) + '.png', g.png]; })));
  }
  TH.W = { html: html, word: word };
})(typeof window !== 'undefined' ? window : globalThis);
