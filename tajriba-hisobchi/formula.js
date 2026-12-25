/* Tajriba hisobchi: LaTeX ga o'xshash qisqa yozuv -> MathML (ekran) va OMML (Word formulasi). DOM yo'q. */
(function (G) {
  'use strict';
  var TH = G.TH = G.TH || {};
  var BEL = { sum: '\u2211', cdot: '\u00b7', le: '\u2264', ge: '\u2265', ne: '\u2260', approx: '\u2248', pm: '\u00b1', alpha: '\u03b1', chi: '\u03c7', eta: '\u03b7', omega: '\u03c9', epsilon: '\u03b5', sigma: '\u03c3', mu: '\u03bc', times: '\u00d7', dots: '\u2026', quad: '\u2003', Delta: '\u0394', gamma: '\u03b3' };
  function ajrat(s) { /* tokenlar */
    var r = [], m, re = /\\text\{([^}]*)\}|\\([a-zA-Z]+)|(\d+(?:[.,]\d+)?)|([{}^_])|(\s+)|([^\s])/g;
    while ((m = re.exec(s))) {
      if (m[1] !== undefined) r.push({ t: 'matn', v: m[1] }); else if (m[2]) r.push({ t: 'buyruq', v: m[2] }); else if (m[3]) r.push({ t: 'son', v: m[3] });
      else if (m[4]) r.push({ t: m[4] }); else if (m[6]) r.push(/[A-Za-z\u0400-\u04ff]/.test(m[6]) ? { t: 'harf', v: m[6] } : { t: 'amal', v: m[6] === '-' ? '\u2212' : m[6] });
    } return r;
  }
  function oqi(s) {
    var k = ajrat(s), i = 0;
    function guruh() { if (k[i] && k[i].t === '{') { i++; var q = qator(); i++; return q; } return [atom()]; }
    function atom() {
      var x = k[i++]; if (!x) return { t: 'matn', v: '' };
      if (x.t === '{') { i--; return { t: 'q', v: guruh() }; }
      if (x.t === 'buyruq') {
        if (x.v === 'frac') return { t: 'frac', a: guruh(), b: guruh() };
        if (x.v === 'sqrt') return { t: 'sqrt', a: guruh() };
        if (x.v === 'bar') return { t: 'bar', a: guruh() };
        if (x.v === 'qavs') return { t: 'qavs', a: guruh() };
        if (/^(ln|min|max|exp)$/.test(x.v)) return { t: 'matn', v: x.v };
        var b = BEL[x.v] || x.v; return { t: /^(alpha|chi|eta|omega|epsilon|sigma|mu|Delta|gamma)$/.test(x.v) ? 'harf' : 'amal', v: b };
      }
      return x;
    }
    function qator() {
      var r = [];
      while (i < k.length && k[i].t !== '}') {
        var a = atom(), sb = null, sp = null;
        while (k[i] && (k[i].t === '_' || k[i].t === '^')) { if (k[i++].t === '_') sb = guruh(); else sp = guruh(); }
        r.push(sb || sp ? { t: 'ind', a: a, sb: sb, sp: sp } : a);
      } return r;
    }
    return qator();
  }
  function x(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  /* ---------- MathML ---------- */
  function mm(q) { return '<mrow>' + q.map(m1).join('') + '</mrow>'; }
  function m1(n) {
    switch (n.t) {
      case 'q': return mm(n.v);
      case 'frac': return '<mfrac>' + mm(n.a) + mm(n.b) + '</mfrac>';
      case 'qavs': return '<mrow><mo stretchy="true">(</mo>' + mm(n.a) + '<mo stretchy="true">)</mo></mrow>';
      case 'sqrt': return '<msqrt>' + mm(n.a) + '</msqrt>';
      case 'bar': return '<mover accent="true">' + mm(n.a) + '<mo stretchy="false">\u00af</mo></mover>';
      case 'ind': var a = m1(n.a); return n.sb && n.sp ? '<msubsup>' + a + mm(n.sb) + mm(n.sp) + '</msubsup>' : n.sb ? '<msub>' + a + mm(n.sb) + '</msub>' : '<msup>' + a + mm(n.sp) + '</msup>';
      case 'son': return '<mn>' + x(n.v) + '</mn>';
      case 'harf': return '<mi>' + x(n.v) + '</mi>';
      case 'matn': return '<mtext>' + x(n.v) + '</mtext>';
      default: return '<mo' + (/[()|\[\]]/.test(n.v) ? ' stretchy="false"' + (n.v === '|' ? ' lspace="0" rspace="0"' : '') : '') + '>' + x(n.v) + '</mo>';
    }
  }
  /* ---------- OMML ---------- */
  function run(v, oddiy) { return '<m:r>' + (oddiy ? '<m:rPr><m:sty m:val="p"/></m:rPr>' : '') + '<w:rPr><w:rFonts w:ascii="Cambria Math" w:hAnsi="Cambria Math"/></w:rPr><m:t xml:space="preserve">' + x(v) + '</m:t></m:r>'; }
  function om(q) { return q.map(o1).join(''); }
  function o1(n) {
    switch (n.t) {
      case 'q': return om(n.v);
      case 'frac': return '<m:f><m:num>' + om(n.a) + '</m:num><m:den>' + om(n.b) + '</m:den></m:f>';
      case 'qavs': return '<m:d><m:e>' + om(n.a) + '</m:e></m:d>';
      case 'sqrt': return '<m:rad><m:radPr><m:degHide m:val="1"/></m:radPr><m:deg/><m:e>' + om(n.a) + '</m:e></m:rad>';
      case 'bar': return '<m:acc><m:accPr><m:chr m:val="\u0305"/></m:accPr><m:e>' + om(n.a) + '</m:e></m:acc>';
      case 'ind': var e = '<m:e>' + o1(n.a) + '</m:e>', sb = n.sb && '<m:sub>' + om(n.sb) + '</m:sub>', sp = n.sp && '<m:sup>' + om(n.sp) + '</m:sup>';
        return sb && sp ? '<m:sSubSup>' + e + sb + sp + '</m:sSubSup>' : sb ? '<m:sSub>' + e + sb + '</m:sSub>' : '<m:sSup>' + e + sp + '</m:sSup>';
      case 'harf': return run(n.v);
      default: return run(n.v, true);
    }
  }
  TH.F = { oqi: oqi, mathml: function (s) { return '<math display="block">' + mm(oqi(s)) + '</math>'; }, omml: function (s) { return '<m:oMath>' + om(oqi(s)) + '</m:oMath>'; } };
  if (typeof module !== 'undefined' && module.exports) module.exports = TH.F;
})(typeof window !== 'undefined' ? window : globalThis);
