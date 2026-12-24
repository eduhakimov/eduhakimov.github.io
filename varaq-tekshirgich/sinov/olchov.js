/* bitta sun'iy surat: yasash, JPEG dan o'tkazish, o'qitish, haqiqat bilan solishtirish */
var Olchov = {
  sozla: function (u) {
    var R = Namuna.tasodif(u * 7919 + 13), ns = [10, 15, 20, 25, 30, 40, 50, 60, 75, 80, 90, 100], d = ['oson', 'orta', 'ogir', 'juda'][u % 4];
    return { daraja: d, cfg: { n: ns[Math.floor(R() * ns.length)], k: 3 + Math.floor(R() * 3), idr: 2 + Math.floor(R() * 4), vr: 1 + Math.floor(R() * 4), kod: Math.floor(R() * 1024) }, matn: { nom: 'Informatika oraliq nazorat', fan: 'Kompyuter arxitekturasi', til: 'uz' }, belgi: { yengil: R() < 0.12, xbelgi: R() < 0.15 }, urug: u };
  },
  rasm: async function (u, z) {
    var s = this.sozla(u), t = Namuna.toldir(s), sh = Object.assign(Namuna.sharoit(s.daraja, u), z || {}), c = Namuna.surat(t, sh);
    var bl = await new Promise(function (r) { c.toBlob(r, 'image/jpeg', sh.jpeg); }), bm = await createImageBitmap(bl), x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(bm, 0, 0);
    return { s: s, t: t, sh: sh, c: c, d: x.getImageData(0, 0, c.width, c.height).data };
  },
  bir: async function (u, z) {
    var a = await this.rasm(u, z), t0 = performance.now(), r = OMR.oqi(OMR.kulrang(a.d, a.c.width, a.c.height), a.c.width, a.c.height, { batafsil: true }), ms = performance.now() - t0;
    var o = { u: u, daraja: a.s.daraja, ok: r.ok, ms: ms, sh: a.sh, yengil: a.s.belgi.yengil, n: a.s.cfg.n, k: a.s.cfg.k }; if (!r.ok) { o.sabab = r.sabab; o.burchak = r.burchak; return o; }
    o.ishonch = r.ishonch; o.sabab = r.sabab; o.olchov = r.olchov; o.cfgXato = JSON.stringify([r.cfg.n, r.cfg.k, r.cfg.idr, r.cfg.vr, r.cfg.kod]) !== JSON.stringify([a.s.cfg.n, a.s.cfg.k, a.s.cfg.idr, a.s.cfg.vr, a.s.cfg.kod]) ? 1 : 0;
    o.savol = a.t.haq.length; o.togri = o.bayroq = o.jim = 0; o.xato = []; if (o.cfgXato) { o.jim = o.savol; o.raqamTogri = 0; o.raqamJim = 1; return o; }
    a.t.haq.forEach(function (h, q) {
      var j = r.javob[q], kut = h.t === 'bosh' ? j.h === 'bosh' : h.t === 'ikki' ? j.h === 'ikki' : j.h === 'aniq' && j.j === h.j;
      if (kut) o.togri++;                                                             // holati ham, javobi ham to'g'ri
      else if (j.h === 'shubha' || j.h === 'ikki' || (j.h === 'bosh' && h.t !== 'bosh')) { o.bayroq++; if (j.h !== 'shubha') o.xato.push([q, h.t, h.j, j.h, j.j, r.v[q].map(function (v) { return +v.toFixed(2); })]); }   // o'qituvchiga ko'rsatiladi
      else { o.jim++; o.xato.push(['JIM', q, h.t, h.j, h.j2, j.h, j.j, r.v[q].map(function (v) { return +v.toFixed(2); })]); }
    });
    var rq = r.raqam, bay = rq.some(function (x) { return x.h !== 'aniq'; }) || r.variant.h !== 'aniq', tog = rq.every(function (x, i) { return x.j === a.t.raqam[i]; }) && r.variant.j === a.t.variant;
    o.raqamTogri = !bay && tog ? 1 : 0; o.raqamJim = !bay && !tog ? 1 : 0; return o;
  }
};
