/* Satr yadrosi: o'zbekcha so'zni bo'g'in, o'zak va qo'shimchaga ajratish, abzasni satrlarga bo'lish.
   Shu fayl brauzerda ham, tajribada ham (Node) ishlaydi. Tashqi kutubxona yo'q.
   Ichki yozuv: har tovush bitta belgi (2026-yilgi harflar: ö ğ ş ç), tutuq belgisi ʼ. */
(function (g, f) { if (typeof module === 'object' && module.exports) module.exports = f(); else g.Satr = f(); })(this, function () {
  'use strict';
  var UNLI = 'aeiouö', AP = "'`´‘’ʻʼ′";
  var APRE = /['`´‘’ʻʼ′]/g;
  var KIR = { 'а':'a','б':'b','в':'v','г':'g','д':'d','ж':'j','з':'z','и':'i','й':'y','к':'k','л':'l','м':'m','н':'n','о':'o','п':'p','р':'r','с':'s','т':'t','у':'u','ф':'f','х':'x','ч':'ç','ш':'ş','ъ':'ʼ','ь':'','э':'e','ў':'ö','қ':'q','ғ':'ğ','ҳ':'h','ы':'i','щ':'ş','ц':'ts','ё':'yo','ю':'yu','я':'ya' };
  var K2 = { a:'а',b:'б',v:'в',g:'г',d:'д',j:'ж',z:'з',i:'и',y:'й',k:'к',l:'л',m:'м',n:'н',o:'о',p:'п',r:'р',s:'с',t:'т',u:'у',f:'ф',x:'х','ç':'ч','ş':'ш','ʼ':'ъ','ö':'ў',q:'қ','ğ':'ғ',h:'ҳ',c:'ц',w:'в' };
  function unli(c) { return UNLI.indexOf(c) >= 0 && c !== ''; }

  /* Istalgan yozuvdagi so'z -> {k: ichki yozuv (kichik harf), b: har harfning bosh harf belgisi} */
  function oqi(s) {
    var k = '', b = [], i = 0, n = s.length;
    function q(t, katta) { for (var j = 0; j < t.length; j++) { k += t[j]; b.push(katta && (j === 0 || katta === 2)); } }
    while (i < n) {
      var c = s[i], l = c.toLowerCase(), kt = c !== l ? 1 : 0, d = (s[i + 1] || '').toLowerCase();
      if (AP.indexOf(c) >= 0) { q('ʼ', 0); i++; continue; }
      if ((l === 'o' || l === 'g') && s[i + 1] && AP.indexOf(s[i + 1]) >= 0) { q(l === 'o' ? 'ö' : 'ğ', kt); i += 2; continue; }
      if ((l === 's' || l === 'c') && d === 'h') { q(l === 's' ? 'ş' : 'ç', kt); i += 2; continue; }
      if (l === 'õ' || l === 'ō') { q('ö', kt); i++; continue; }
      if (l === 'е') { var o = k[k.length - 1]; q(!o || unli(o) || o === 'ʼ' ? 'ye' : 'e', kt); i++; continue; }
      if (KIR[l] !== undefined) { q(KIR[l], kt); i++; continue; }
      q(l, kt); i++;
    }
    return { k: k, b: b };
  }
  function katta(t, b) { return b ? t.charAt(0).toUpperCase() + t.slice(1) : t; }

  /* Ichki yozuv -> har harf uchun ko'rinadigan matn bo'lagi (bo'lak bo'sh bo'lishi mumkin) */
  function yoz(k, b, yozuv) {
    var r = [], n = k.length, hamma = n > 1 && b.every(function (x, i) { return x || k[i] === 'ʼ'; });
    for (var i = 0; i < n; i++) {
      var c = k[i], t = c;
      if (yozuv === 'eski') t = c === 'ö' ? 'oʻ' : c === 'ğ' ? 'gʻ' : c === 'ş' ? 'sh' : c === 'ç' ? 'ch' : c;
      else if (yozuv === 'kirill') {
        var d = k[i + 1], o = k[i - 1];
        if (c === 'y' && d && 'aoue'.indexOf(d) >= 0 && !(d === 'e' && o && !unli(o) && o !== 'ʼ')) { r.push(katta({ a:'я', o:'ё', u:'ю', e:'е' }[d], b[i])); r.push(''); i++; continue; }
        if (c === 't' && d === 's' && /^(iya|ion|ent|irk|ekk)/.test(k.slice(i + 2))) { r.push(katta('ц', b[i])); r.push(''); i++; continue; }
        t = c === 'e' ? (!o || unli(o) ? 'э' : 'е') : (K2[c] !== undefined ? K2[c] : c);
      }
      r.push(b[i] ? (hamma ? t.toUpperCase() : katta(t, 1)) : t);
    }
    return r;
  }

  /* Bo'g'in chegaralari (harf indekslari). ngSon: morfologiya n|g deb aytgan joylar */
  function bogin(k, ngSon) {
    var v = [], i, r = [];
    for (i = 0; i < k.length; i++) if (unli(k[i])) v.push(i);
    for (i = 0; i + 1 < v.length; i++) {
      var a = v[i] + 1, z = v[i + 1], u = [], j = a;          /* a..z-1: ikki unli orasidagi undoshlar */
      while (j < z) {                                          /* ng bitta tovush, morfema chegarasi bo'lsa ikki */
        if (k[j] === 'n' && k[j + 1] === 'g' && j + 1 < z && !(ngSon && ngSon.indexOf(j + 1) >= 0)) { u.push(j); j += 2; }
        else { if (k[j] !== 'ʼ') u.push(j); j++; }
      }
      if (!u.length) { r.push(z); continue; }                  /* tutuq oldingi bo'g'inda qoladi */
      if (u.length === 1) { r.push(k[u[0] - 1] === 'ʼ' || k[u[0] + 1] !== 'ʼ' ? u[0] : z); continue; }
      var o = u[u.length - 1];
      if (k[o + 1] === 'ʼ') { r.push(z); continue; }          /* mashʼ-al */
      /* o'zlashma: uch undosh, oxirgi ikkitasi portlovchi + r bo'lsa birga ko'chadi (silin-drik) */
      if (u.length >= 3 && k[o] === 'r' && 'bdgkptfv'.indexOf(k[u[u.length - 2]]) >= 0 && u[u.length - 2] === o - 1 && !(ngSon && ngSon.indexOf(o) >= 0)) o = o - 1;
      r.push(o);
    }
    return r;
  }
  /* 76-band: so'z boshida yoki oxirida yolg'iz bir harf qolmaydi */
  function ruxsat(k, bg) { return bg.filter(function (p) { return p >= 2 && k.length - p >= 2 && !(k.length - p === 2 && k[k.length - 1] === 'ʼ'); }); }

  /* ---------- Morfologiya: o'zaklar lug'ati + qo'shimchalar zanjiri ---------- */
  function Morf(m) {   /* m = {z: 'zanjir|zanjir...' satrlari, o: o'zaklar} (malumot.js) */
    var ot = this.ot = new Map(), fel = this.fel = new Map();
    m.zo.split(' ').forEach(function (s) { ot.set(s.replace(/\+/g, ''), s); });
    m.zf.split(' ').forEach(function (s) { fel.set(s.replace(/\+/g, ''), s); });
    var L = this.lug = new Map(), old = '';
    m.o.split(' ').forEach(function (s) {                      /* old qo'shimchali siqish: raqam = oldingi so'zdan olingan harflar */
      var n = parseInt(s[0], 36), t = s[1], w = old.slice(0, n) + s.slice(2); old = w; L.set(w, +t);  /* 1 ot, 2 fe'l, 3 ikkalasi */
    });
    this.eng = 0; var self = this; [ot, fel].forEach(function (x) { x.forEach(function (_, k) { if (k.length > self.eng) self.eng = k.length; }); });
    this.xot = new Map(); this.v = m.v || {};
  }
  var YAS = ['laştir', 'lantir', 'laş', 'lan', 'la'], YOT = ['çilik', 'sizlik', 'lilik', 'lik', 'çi', 'siz', 'li', 'dor'];
  Morf.prototype.ozak = function (s) {                         /* bit 1: ot turkumi, bit 2: fe'l */
    var L = this.lug, t = L.get(s) || 0, e = s[s.length - 1], i, a;
    if (e === 'g' || e === 'ğ') t |= (L.get(s.slice(0, -1) + (e === 'g' ? 'k' : 'q')) || 0) & 1;   /* yurak - yurag(im) */
    if (!t && s.length > 2) {                                                                      /* o'rin - o'rn(i) */
      a = s.slice(0, -1); if (!unli(e) && !unli(a[a.length - 1])) t |= ((L.get(a + 'i' + e) || 0) | (L.get(a + 'u' + e) || 0)) & 1;
    }
    for (i = 0; !(t & 2) && i < YAS.length; i++) if (s.length > YAS[i].length + 1 && s.slice(-YAS[i].length) === YAS[i] && L.get(s.slice(0, -YAS[i].length))) t |= 2;
    for (i = 0; !(t & 1) && i < YOT.length; i++) if (s.length > YOT[i].length + 1 && s.slice(-YOT[i].length) === YOT[i] && L.get(s.slice(0, -YOT[i].length))) t |= 1;
    return t;
  };
  Morf.prototype.nomzod = function (k) {                       /* [chegara, zanjir, belgilar] */
    var r = [], n = k.length, self = this;
    function qosh(i, ch, tur, bor) {
      var s = k.slice(0, i), m = ch ? ch.split('+') : [], b = ['b' + tur + bor, 'l' + bor + Math.min(s.length, 8), 'n' + m.length + bor];
      if (s.length < 5) b.push('s' + s);
      if (m.length) b.push('c' + ch, 'f' + tur + m[0], 'e' + m[m.length - 1], 'u' + (unli(s[s.length - 1]) ? 1 : 0) + m[0]);
      r.push([i, ch, b]);
    }
    for (var i = Math.max(1, n - this.eng); i <= n; i++) {
      var s = k.slice(0, i), q = k.slice(i), t = this.ozak(s);
      if (i === n) { qosh(i, '', 0, t ? 1 : 0); continue; }
      if (!/[aeiouö]/.test(s) && s !== 'de' && s !== 'ye') continue;
      if (self.ot.has(q)) qosh(i, self.ot.get(q), 1, t & 1);
      if (self.fel.has(q)) qosh(i, self.fel.get(q), 2, t & 2 ? 1 : 0);
    }
    return r;
  };
  Morf.prototype.tanla = function (k) {
    var z = this.nomzod(k), W = this.v, best = null, bb = -Infinity;
    for (var i = 0; i < z.length; i++) { var d = 0, b = z[i][2]; for (var j = 0; j < b.length; j++) d += W[b[j]] || 0; if (d > bb) { bb = d; best = z[i]; } }
    return best;
  };
  Morf.prototype.ajrat = function (k) {                        /* -> morfema chegaralari */
    var x = this.xot.get(k); if (x) return x;
    var t = this.tanla(k), r = [], p;
    if (t && t[1]) { p = t[0]; t[1].split('+').forEach(function (m) { r.push(p); p += m.length; }); }
    this.xot.set(k, r); return r;
  };

  /* So'zning to'liq tahlili */
  function tahlil(k, morf, chegara) {
    var m = chegara || (morf ? morf.ajrat(k) : []), bg = bogin(k, m), r = ruxsat(k, bg);
    return { m: m, bogin: bg, joy: r, mos: r.map(function (p) { return m.indexOf(p) >= 0; }) };
  }

  /* ---------- Satrga bo'lish ----------
     sozlar: [{en, joy:[{chap, ong, jar}]}], bosh: {en, cho, qis}
     chap/ong: ko'chirilgan bo'lak enlari (chap bo'lakda chiziqcha ham bor) */
  function rnisbat(farq, cho, qis) { return farq >= 0 ? (cho > 0 ? farq / cho : Infinity) : (qis > 0 ? farq / qis : -Infinity); }
  function badlik(r) { var a = Math.abs(r); return Math.min(10000, 100 * a * a * a); }

  function knuth(sozlar, bosh, eni, ops) {
    ops = ops || {};
    /* tugun: [so'z indeksi, joy indeksi yoki -1 (so'zdan oldin)] */
    var N = [], i, j;
    var W = [0]; for (i = 0; i < sozlar.length; i++) W.push(W[i] + sozlar[i].en);
    for (i = 0; i < sozlar.length; i++) { if (i) N.push([i, -1]); for (j = 0; j < sozlar[i].joy.length; j++) N.push([i, j]); }
    var T = [{ i: 0, j: -1, d: 0, old: null, kc: 0 }], faol = [T[0]];
    N.push([sozlar.length, -1]);
    for (var t = 0; t < N.length; t++) {
      var bi = N[t][0], bj = N[t][1], oxir = bi === sozlar.length, best = null, yangi = [], majbur = null;
      for (var f = 0; f < faol.length; f++) {
        var a = faol[f], en, bo;
        if (bj < 0) { en = W[bi] - W[a.i]; bo = bi - 1 - a.i; }
        else { en = W[bi] - W[a.i] + sozlar[bi].joy[bj].chap; bo = bi - a.i; }
        if (a.j >= 0) {                                         /* satr bo'lingan so'zning o'ng bo'lagidan boshlanadi */
          var J = sozlar[a.i].joy[a.j];
          if (bj >= 0 && bi === a.i) { if (bj <= a.j) { yangi.push(a); continue; } en = sozlar[bi].joy[bj].chap - (J.chap - J.chiz); }
          else en += J.ong - sozlar[a.i].en;
        }
        var tab = en + bo * bosh.en, r = rnisbat(eni - tab, bo * bosh.cho, bo * bosh.qis);
        if (tab - bo * bosh.qis > eni + 1e-6) { if (!majbur || a.d < majbur.d) majbur = { a: a, d: a.d }; continue; }   /* sig'madi: tugun faol emas */
        yangi.push(a);
        if (oxir && r > 0) r = 0;
        var b = badlik(r), p = bj >= 0 ? sozlar[bi].joy[bj].jar : 0, dm = (10 + b) * (10 + b) + p * p;
        if (r > 3) dm += 1e8 * Math.min(r, 1e3);
        if (bj >= 0 && a.j >= 0) dm += 10000;                    /* ketma-ket ko'chirish */
        if (!best || a.d + dm < best.d) best = { i: bi, j: bj, d: a.d + dm, old: a, r: r, en: tab, kc: bj >= 0 ? 1 : 0 };
      }
      if (!best && !yangi.length && majbur) best = { i: bi, j: bj, d: majbur.d + 1e12, old: majbur.a, r: -1, en: eni, kc: bj >= 0 ? 1 : 0 };
      faol = yangi; if (best) { if (oxir) return iz(best); faol.push(best); }
    }
    return [];
  }
  function iz(t) { var r = []; while (t && t.old) { r.push({ i1: t.old.i, j1: t.old.j, i2: t.i, j2: t.j, r: t.r }); t = t.old; } return r.reverse(); }

  function ochkoz(sozlar, bosh, eni, kochir) {                 /* brauzerdagidek: satrma-satr */
    var r = [], i = 0, j = -1, n = sozlar.length;
    while (i < n) {
      var en = 0, bo = 0, k = i, qol = j >= 0 ? sozlar[i].joy[j].ong : sozlar[i].en;
      en = qol; k = i + 1;
      var bj = -1;
      if (en > eni && j >= 0) { r.push({ i1: i, j1: j, i2: k, j2: -1, r: -1 }); i = k; j = -1; continue; }
      while (k < n && en + bosh.en + sozlar[k].en <= eni + 1e-6) { en += bosh.en + sozlar[k].en; bo++; k++; }
      if (kochir && k < n) for (var q = sozlar[k].joy.length - 1; q >= 0; q--) if (en + bosh.en + sozlar[k].joy[q].chap <= eni + 1e-6) { bj = q; en += bosh.en + sozlar[k].joy[q].chap; bo++; break; }
      var x = rnisbat(eni - en, bo * bosh.cho, bo * bosh.qis);
      r.push({ i1: i, j1: j, i2: k, j2: bj, r: k >= n && bj < 0 ? 0 : (isFinite(x) ? x : 99) });
      i = k; j = bj;
    }
    return r;
  }
  return { oqi: oqi, yoz: yoz, bogin: bogin, ruxsat: ruxsat, Morf: Morf, tahlil: tahlil, knuth: knuth, ochkoz: ochkoz, badlik: badlik, unli: unli, AP: APRE };
});
