/* Tajriba hisobchi: nusxalangan matn, CSV va XLSX ni ustunlarga ajratish. Matn qismi DOM'siz, sinaladi. */
(function (G) {
  'use strict';
  var TH = G.TH = G.TH || {}, MAX = 5000;
  function son(s) { var v = TH.A.katak(s); return v !== null && !isNaN(v); }
  function bol(satr, a) { /* qo'shtirnoqli CSV qatori */
    var r = [], q = '', ich = false; for (var i = 0; i < satr.length; i++) { var c = satr[i]; if (ich) { if (c === '"') { if (satr[i + 1] === '"') { q += '"'; i++; } else ich = false; } else q += c; } else if (c === '"' && !q.trim()) { ich = true; q = ''; } else if (c === a) { r.push(q.trim()); q = ''; } else q += c; } r.push(q.trim()); return r;
  }
  /* -> { q: [[katak]], vergul: null | 'kasr' | 'ustun' } ; vergul faqat ikki xil o'qish mumkin bo'lsa to'ldiriladi */
  function matnQator(t, kasr) {
    var L = String(t).replace(/^\ufeff/, '').split(/\r\n|\n|\r/); while (L.length && !L[L.length - 1].trim()) L.pop(); while (L.length && !L[0].trim()) L.shift(); if (!L.length) return { q: [], vergul: null };
    if (/^sep=.$/i.test(L[0])) L.shift(); var ham = L.join('\n'), vg = null, a = null;
    if (ham.indexOf('\t') >= 0) a = '\t'; else if (ham.indexOf(';') >= 0) a = ';';
    else if (ham.indexOf(',') >= 0) {
      var V = L.filter(function (l) { return l.indexOf(',') >= 0; }), noaniq = V.every(function (l) { return /^\s*[+-]?\d+,\d+\s*$/.test(l); });
      if (noaniq) { var k = kasr !== undefined && kasr !== null ? kasr : V.length < L.length || V.every(function (l) { return /,\d\s*$/.test(l); }); vg = k ? 'kasr' : 'ustun'; a = k ? null : ','; } else a = ',';
    }
    if (a === null && L.every(function (l) { var p = l.trim().split(/[ \u00a0]+/); return p.length > 1 && p.every(son); })) return { q: L.map(function (l) { return l.trim().split(/[ \u00a0]+/); }), vergul: vg };
    return { q: L.map(function (l) { return a ? bol(l, a) : [l.trim()]; }), vergul: vg };
  }
  /* qatorlar -> ustunlar. kerak: nechta ustun olinadi (kamida, ko'pida) */
  function ajrat(q, maks, juft) {
    var r = { nom: null, ust: [], izoh: [] }; q = q.filter(function (x) { return x.some(function (c) { return String(c).trim(); }); }); if (!q.length) return r;
    var K = Math.max.apply(null, q.map(function (x) { return x.length; }));
    if (q.length === 1 && K > maks && q[0].every(function (c) { return !c || son(c); })) { q = q[0].map(function (c) { return [c]; }); K = 1; }
    function ustun(j, bosh) { var u = []; for (var i = bosh; i < q.length; i++) u.push(q[i][j] === undefined || q[i][j] === null ? '' : String(q[i][j]).trim()); return u; }
    function sonli(u) { var t = u.filter(Boolean); return t.length > 0 && t.filter(son).length >= t.length * 0.6; }
    var bosh = q.length > 1 && q[0].some(function (c, j) { return c && !son(c) && sonli(ustun(j, 1)); }) ? 1 : 0, sar = bosh ? q[0].map(String) : [], ust = [], mat = [], j;
    for (j = 0; j < K; j++) { var u = ustun(j, bosh); if (sonli(u)) ust.push([u, sar[j] || '']); else if (u.some(Boolean)) mat.push([u, sar[j] || '']); }
    /* tartib raqami ustuni: faqat 1,2,3... va yo sarlavhasi shunday, yo keyin yana ustunlar bor */
    if (ust.length > 1 && ust[0][0].length > 2 && ust[0][0].every(function (c, i) { return c === String(i + 1); }) && (/^(\u2116|n|t\/?r|#|no\.?|id|tartib.*)$/i.test(ust[0][1].trim()) || ust.length > maks || mat.length || juft && ust.length === 3)) { ust.shift(); r.izoh.push('raqam'); }
    /* uzun ko'rinish: guruh nomi + qiymat */
    if (mat.length && ust.length === 1 && !juft) { var g = mat.map(function (m) { var n = []; m[0].forEach(function (c) { if (c && n.indexOf(c) < 0) n.push(c); }); return n; }), t = -1; g.forEach(function (n, i) { if (n.length >= 2 && n.length <= maks && n.length <= mat[i][0].length / 2) t = i; }); if (t >= 0) { r.nom = g[t]; r.ust = g[t].map(function (n) { return ust[0][0].filter(function (_, i) { return mat[t][0][i] === n; }); }); r.izoh.push('uzun'); return kes(r); } }
    if (mat.length) r.izoh.push('ism'); if (ust.length > maks) { r.ortiq = ust.length - maks; ust = ust.slice(0, maks); }
    r.ust = ust.map(function (x) { return x[0]; }); if (ust.some(function (x) { return x[1]; })) r.nom = ust.map(function (x) { return x[1]; }); return kes(r);
  }
  /* sanoq jadvali: birinchi qator toifalar, birinchi ustun guruhlar */
  function sanoq(q, mt, mg) {
    q = q.filter(function (x) { return x.some(function (c) { return String(c).trim(); }); }).map(function (x) { return x.map(function (c) { return c === null || c === undefined ? '' : String(c).trim(); }); }); var r = { nom: null, qator: null, ust: [], izoh: [] }; if (!q.length) return r;
    var ch = q.slice(q.length > 1 ? 1 : 0).every(function (x) { return x[0] && !son(x[0]); }), s = q.length > 1 && q[0].slice(ch ? 1 : 0).some(function (c) { return c && !son(c); }); if (s) r.nom = q.shift().slice(ch ? 1 : 0); if (ch) r.qator = q.map(function (x) { return x[0]; }); q = q.map(function (x) { return x.slice(ch ? 1 : 0); });
    var K = Math.max.apply(null, q.map(function (x) { return x.length; })); if (K > mt) { r.ortiq = K - mt; K = mt; } q = q.slice(0, mg); if (r.nom) r.nom = r.nom.slice(0, K); if (r.qator) r.qator = r.qator.slice(0, mg); for (var j = 0; j < K; j++) r.ust.push(q.map(function (x) { return x[j] || ''; })); r.son = q.length; return r;
  }
  function kes(r) { r.ust = r.ust.map(function (u) { var n = u.length; while (n && !u[n - 1]) n--; if (n > MAX) { r.kesildi = true; n = MAX; } return u.slice(0, n); }); r.son = Math.max.apply(null, r.ust.map(function (u) { return u.length; }).concat([0])); return r; }

  /* ---------- XLSX: birinchi varaq (brauzerning o'z ochuvchisi bilan, kutubxonasiz) ---------- */
  async function xlsx(buf, hamma) { /* hamma: hamma varaqlar [{nom, q}] */
    var d = new Uint8Array(buf), v = new DataView(buf), n = d.length, e = n - 22; while (e >= 0 && v.getUint32(e, true) !== 0x06054b50) e--; if (e < 0) throw new Error('zip');
    var son_ = v.getUint16(e + 10, true), p = v.getUint32(e + 16, true), F = {}, dec = new TextDecoder(); for (var i = 0; i < son_; i++) { var nl = v.getUint16(p + 28, true); F[dec.decode(d.subarray(p + 46, p + 46 + nl))] = [v.getUint16(p + 10, true), v.getUint32(p + 20, true), v.getUint32(p + 42, true)]; p += 46 + nl + v.getUint16(p + 30, true) + v.getUint16(p + 32, true); }
    async function ol(nom) { var f = F[nom]; if (!f) return null; var b = f[2] + 30 + v.getUint16(f[2] + 26, true) + v.getUint16(f[2] + 28, true), x = d.subarray(b, b + f[1]); if (f[0] === 8) x = new Uint8Array(await new Response(new Blob([x]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer()); return new DOMParser().parseFromString(dec.decode(x), 'application/xml'); }
    function T(x, t) { return Array.prototype.slice.call(x.getElementsByTagNameNS('*', t)); }
    var wb = await ol('xl/workbook.xml'), rl = await ol('xl/_rels/workbook.xml.rels'), ss = await ol('xl/sharedStrings.xml'), yo = 'xl/worksheets/sheet1.xml';
    var varaq = [];
    if (wb && rl) { T(wb, 'sheet').forEach(function (s) { if (s.getAttribute('state')) return; var d = s.getAttributeNS('http://schemas.openxmlformats.org/officeDocument/2006/relationships', 'id') || s.getAttribute('r:id'); T(rl, 'Relationship').forEach(function (r) { if (r.getAttribute('Id') === d) { var t = r.getAttribute('Target'); varaq.push({ nom: s.getAttribute('name') || '', yo: t[0] === '/' ? t.slice(1) : 'xl/' + t }); } }); }); var sh = T(wb, 'sheet').filter(function (s) { return !s.getAttribute('state'); })[0] || T(wb, 'sheet')[0], id = sh && (sh.getAttributeNS('http://schemas.openxmlformats.org/officeDocument/2006/relationships', 'id') || sh.getAttribute('r:id')); T(rl, 'Relationship').forEach(function (r) { if (r.getAttribute('Id') === id) { var t = r.getAttribute('Target'); yo = t[0] === '/' ? t.slice(1) : 'xl/' + t; } }); }
    var S = ss ? T(ss, 'si').map(function (s) { return T(s, 't').map(function (t) { return t.textContent; }).join(''); }) : [];
    function qatorlar(w) { return T(w, 'row').map(function (r) { var q = []; T(r, 'c').forEach(function (c, i) { var a = (c.getAttribute('r') || '').replace(/\d/g, ''), k = 0; for (var j = 0; j < a.length; j++) k = k * 26 + a.charCodeAt(j) - 64; k = k ? k - 1 : i; if (k > 60) return; var vv = T(c, 'v')[0], t = c.getAttribute('t'); q[k] = t === 's' ? S[+vv.textContent] || '' : t === 'inlineStr' ? T(c, 't').map(function (z) { return z.textContent; }).join('') : t === 'e' ? '' : vv ? vv.textContent : ''; }); for (var j = 0; j < q.length; j++) if (q[j] === undefined) q[j] = ''; return q; }); }
    if (hamma) { var V = []; for (var h = 0; h < varaq.length; h++) { var vw = await ol(varaq[h].yo); if (vw) { var to = [], qr = T(vw, 'row'); qatorlar(vw).forEach(function (q, i) { var n = +qr[i].getAttribute('r') || to.length + 1; if (n > 20000) return; while (to.length < n - 1) to.push([]); to[n - 1] = q; }); V.push({ nom: varaq[h].nom, q: to }); } } if (!V.length) throw new Error('varaq'); return V; }
    var w = await ol(yo); if (!w) throw new Error('varaq');
    return qatorlar(w);
  }
  TH.O = { matnQator: matnQator, ajrat: ajrat, sanoq: sanoq, xlsx: xlsx };
  if (typeof module !== 'undefined' && module.exports) module.exports = TH.O;
})(typeof window !== 'undefined' ? window : globalThis);
