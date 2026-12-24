/* Kutubxonasiz .xlsx yozuvchi: varaqlar = [{nom, eni:[..], muzlat:{x,y}, q:[[qiymat | {v, s}]]}]. s: uslub nomi. (c) Hakimov B.M. */
(function (g) {
  'use strict';
  var USLUB = ['', 'bosh', 'sarlavha', 'foiz', 'yashil', 'qizil', 'sariq', 'kul', 'markaz', 'son2', 'qalin'];
  function esc(s) { return String(s).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function ust(i) { var s = ''; i++; while (i) { var r = (i - 1) % 26; s = String.fromCharCode(65 + r) + s; i = (i - 1 - r) / 26; } return s; }
  var CT = null; function crc(b) { var c, i, j; if (!CT) { CT = []; for (i = 0; i < 256; i++) { c = i; for (j = 0; j < 8; j++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; CT[i] = c >>> 0; } } c = -1; for (i = 0; i < b.length; i++) c = CT[(c ^ b[i]) & 255] ^ (c >>> 8); return (c ^ -1) >>> 0; }
  function zip(F) {
    var en = new TextEncoder(), q = [], m = [], off = 0;
    function le(v, n) { var a = []; while (n--) { a.push(v & 255); v = Math.floor(v / 256); } return a; }
    F.forEach(function (f) {
      var nm = en.encode(f[0]), d = en.encode(f[1]), c = crc(d), h = [].concat(le(20, 2), le(0x800, 2), le(0, 2), le(0, 2), le(0x5B21, 2), le(c, 4), le(d.length, 4), le(d.length, 4), le(nm.length, 2), le(0, 2));
      q.push(new Uint8Array([80, 75, 3, 4].concat(h)), nm, d); m.push(new Uint8Array([80, 75, 1, 2, 20, 0].concat(h, le(0, 2), le(0, 2), le(0, 2), le(0, 4), le(off, 4)))); m.push(nm); off += 30 + nm.length + d.length;
    });
    var ml = m.reduce(function (s, a) { return s + a.length; }, 0), all = q.concat(m, [new Uint8Array([80, 75, 5, 6, 0, 0, 0, 0].concat(le(F.length, 2), le(F.length, 2), le(ml, 4), le(off, 4), [0, 0]))]);
    var o = new Uint8Array(all.reduce(function (s, a) { return s + a.length; }, 0)), p = 0; all.forEach(function (a) { o.set(a, p); p += a.length; }); return o;
  }
  function yasa(V) {
    var X = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n', N = 'xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"', F = [], band = {};
    var nom = V.map(function (v, i) { var s = v.nom.replace(/[\\\/?*\[\]:]/g, ' ').replace(/^'+|'+$/g, '').slice(0, 28) || 'Varaq ' + (i + 1); while (band[s.toLowerCase()]) s += ' ' + (i + 1); band[s.toLowerCase()] = 1; return s; });
    F.push(['[Content_Types].xml', X + '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>' + V.map(function (_, i) { return '<Override PartName="/xl/worksheets/sheet' + (i + 1) + '.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>'; }).join('') + '</Types>']);
    F.push(['_rels/.rels', X + '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>']);
    F.push(['xl/workbook.xml', X + '<workbook ' + N + ' xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets>' + nom.map(function (s, i) { return '<sheet name="' + esc(s) + '" sheetId="' + (i + 1) + '" r:id="rId' + (i + 1) + '"/>'; }).join('') + '</sheets></workbook>']);
    F.push(['xl/_rels/workbook.xml.rels', X + '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' + V.map(function (_, i) { return '<Relationship Id="rId' + (i + 1) + '" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet' + (i + 1) + '.xml"/>'; }).join('') + '<Relationship Id="rId' + (V.length + 1) + '" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>']);
    var fon = ['17324A', 'DDF5E8', 'FBDFDB', 'FFF0C9', 'EDEFF2'], c = '<alignment horizontal="center" vertical="center"/>';
    function xf(f, fl, nf, m) { return '<xf numFmtId="' + (nf || 0) + '" fontId="' + f + '" fillId="' + fl + '" borderId="0" xfId="0" applyFont="1" applyFill="1" applyNumberFormat="1"' + (m ? ' applyAlignment="1">' + c + '</xf>' : '/>'); }
    F.push(['xl/styles.xml', X + '<styleSheet ' + N + '><fonts count="4"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><color rgb="FFFFFFFF"/><name val="Calibri"/></font><font><b/><sz val="15"/><name val="Calibri"/></font><font><b/><sz val="11"/><name val="Calibri"/></font></fonts><fills count="7"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill>' + fon.map(function (r) { return '<fill><patternFill patternType="solid"><fgColor rgb="FF' + r + '"/></patternFill></fill>'; }).join('') + '</fills><borders count="1"><border/></borders><cellStyleXfs count="1"><xf/></cellStyleXfs><cellXfs count="11">' + [xf(0, 0), xf(1, 2, 0, 1), xf(2, 0), xf(0, 0, 9, 1), xf(0, 3, 0, 1), xf(0, 4, 0, 1), xf(0, 5, 0, 1), xf(0, 6, 0, 1), xf(0, 0, 0, 1), xf(0, 0, 2, 1), xf(3, 0, 0, 1)].join('') + '</cellXfs></styleSheet>']);
    V.forEach(function (v, i) {
      var z = v.muzlat ? '<sheetViews><sheetView workbookViewId="0"' + (i ? '' : ' tabSelected="1"') + '><pane ' + (v.muzlat.x ? 'xSplit="' + v.muzlat.x + '" ' : '') + 'ySplit="' + v.muzlat.y + '" topLeftCell="' + ust(v.muzlat.x || 0) + (v.muzlat.y + 1) + '" activePane="' + (v.muzlat.x ? 'bottomRight' : 'bottomLeft') + '" state="frozen"/></sheetView></sheetViews>' : '';
      F.push(['xl/worksheets/sheet' + (i + 1) + '.xml', X + '<worksheet ' + N + '>' + z + '<cols>' + v.eni.map(function (e, j) { return '<col min="' + (j + 1) + '" max="' + (j + 1) + '" width="' + e + '" customWidth="1"/>'; }).join('') + '</cols><sheetData>' + v.q.map(function (q, r) {
        return '<row r="' + (r + 1) + '">' + q.map(function (h, j) {
          if (h == null || h === '') return ''; var o = typeof h === 'object' ? h : { v: h }, a = ' r="' + ust(j) + (r + 1) + '" s="' + Math.max(0, USLUB.indexOf(o.s || '')) + '"';
          if (o.v == null || o.v === '') return '<c' + a + '/>'; if (typeof o.v === 'number') return isFinite(o.v) ? '<c' + a + '><v>' + o.v + '</v></c>' : '';
          return '<c' + a + ' t="inlineStr"><is><t xml:space="preserve">' + esc(o.v) + '</t></is></c>';
        }).join('') + '</row>';
      }).join('') + '</sheetData></worksheet>']);
    });
    return zip(F);
  }
  g.Xlsx = { yasa: yasa };
})(typeof self !== 'undefined' ? self : globalThis);
