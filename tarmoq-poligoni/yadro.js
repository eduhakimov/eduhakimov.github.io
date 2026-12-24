/* Tarmoq poligoni: simulyatsiya yadrosi. Ko'rinishdan mustaqil (DOM yo'q), Node'da ham ishlaydi. (c) Hakimov B.M.
   Vaqt virtual, millisekundda. Hamma narsa navbatdagi hodisalardan kelib chiqadi: kadr yuborildi -> kabel -> yetib keldi -> qurilma qaror qildi.
   Ko'rinish faqat on() orqali kelgan hodisalarni chizadi. */
(function (root, f) { if (typeof module === 'object' && module.exports) { module.exports = f(); } else { root.Yadro = f(); } })(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  /* ---------- Doimiylar ---------- */
  var KABEL = 10, ISHLOV = 1;                 // kabelda 10 ms, qurilmada 1 ms
  var SIGIM = 8;                              // bir kabelning bir yo'nalishida bir vaqtda ko'pi bilan shuncha kadr: bo'ron shu bilan chegaralanadi
  var ARP_KUT = 1000, ARP_URIN = 3, ARP_UMR = 240000, MAC_UMR = 300000;
  var PING_KUT = 4000, DHCP_KUT = 3000, DHCP_URIN = 3;
  var RIP_DAVR = 30000, RIP_UMR = 180000, RIP_CHEKSIZ = 16;
  var KENG = 'FF:FF:FF:FF:FF:FF', RIP_MAC = '01:00:5E:00:00:09', RIP_IP = '224.0.0.9', HAMMA = '255.255.255.255';
  var CHEK = { qurilma: 60, kabel: 120, marshrut: 40, vlan: 64 };
  var PORT = { pc: 1, server: 1, 'switch': 8, router: 4 }, NOM = { pc: 'PC', server: 'SRV', 'switch': 'SW', router: 'R' };

  /* ---------- IPv4 ---------- */
  function ip2n(s) {
    var m = /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/.exec(String(s == null ? '' : s).trim()), n = 0, i;
    if (!m) { return null; }
    for (i = 1; i < 5; i++) { if (+m[i] > 255 || (m[i].length > 1 && m[i][0] === '0')) { return null; } n = n * 256 + (+m[i]); }
    return n;
  }
  function n2ip(n) { return [n >>> 24, (n >>> 16) & 255, (n >>> 8) & 255, n & 255].join('.'); }
  function p2n(p) { return p ? (0xFFFFFFFF << (32 - p)) >>> 0 : 0; }
  function p2mask(p) { return n2ip(p2n(p)); }
  function mask2p(s) {                        // "/24", "24" yoki "255.255.255.0"
    s = String(s == null ? '' : s).trim();
    var m = /^\/?(\d{1,2})$/.exec(s);
    if (m) { return +m[1] <= 32 ? +m[1] : null; }
    var n = ip2n(s), p; if (n === null) { return null; }
    for (p = 0; p <= 32; p++) { if (p2n(p) === n) { return p; } }
    return null;
  }
  function tarmoq(ip, p) { return n2ip((ip2n(ip) & p2n(p)) >>> 0); }
  function kengIp(ip, p) { return n2ip((ip2n(ip) | (~p2n(p) >>> 0)) >>> 0); }
  function birTarmoq(a, b, p) { var x = ip2n(a), y = ip2n(b), m = p2n(p); return x !== null && y !== null && ((x & m) >>> 0) === ((y & m) >>> 0); }
  function cidr(s) {                          // "10.0.0.1/24" yoki "10.0.0.1 255.255.255.0"
    var a = String(s || '').trim().split(/\s*\/\s*|\s+/);
    if (a.length !== 2) { return null; }
    var p = mask2p(a[1]); if (ip2n(a[0]) === null || p === null) { return null; }
    return { ip: n2ip(ip2n(a[0])), p: p };
  }
  /* Interfeysga beriladigan manzil to'g'rimi: null yoki xato kaliti */
  function manzilXato(ip, p) {
    var n = ip2n(ip); if (n === null) { return 'ip-yaroqsiz'; }
    if (p === null || p === undefined || p < 1 || p > 31) { return 'niqob-yaroqsiz'; }
    var b = n >>> 24; if (b === 0 || b === 127 || b >= 224) { return 'ip-maxsus'; }
    if (p < 31) { if (tarmoq(ip, p) === n2ip(n)) { return 'ip-tarmoq'; } if (kengIp(ip, p) === n2ip(n)) { return 'ip-keng'; } }
    return null;
  }

  /* ---------- Vaqt navbati (ikkilik uyum) ---------- */
  function Uyum() { this.a = []; }
  Uyum.prototype = {
    kichik: function (x, y) { return x.t < y.t || (x.t === y.t && x.s < y.s); },
    qosh: function (e) { var a = this.a, i = a.push(e) - 1, p; while (i && this.kichik(a[i], a[p = (i - 1) >> 1])) { e = a[i]; a[i] = a[p]; a[p] = e; i = p; } },
    ol: function () {
      var a = this.a, r = a[0], x = a.pop(), i = 0, l, m, t;
      if (a.length) { a[0] = x; for (;;) { l = 2 * i + 1; m = i; if (l < a.length && this.kichik(a[l], a[m])) { m = l; } if (l + 1 < a.length && this.kichik(a[l + 1], a[m])) { m = l + 1; } if (m === i) { break; } t = a[i]; a[i] = a[m]; a[m] = t; i = m; } }
      return r;
    }
  };

  function hex(n) { return (n < 16 ? '0' : '') + n.toString(16).toUpperCase(); }
  function mac(num, port) { return '02:1E:' + hex((num >> 8) & 255) + ':' + hex(num & 255) + ':00:' + hex(port + 1); }   // 02: mahalliy tayinlangan manzil, ishlab chiqaruvchiga tegishli emas
  function xost(d) { return d.t === 'pc' || d.t === 'server'; }

  /* ---------- Simulyator ---------- */
  function Sim(json) {
    this.t = 0; this.navbat = new Uyum(); this.s = 0; this.ish = 0; this.q = {}; this.tartib = []; this.k = {}; this.yolda = {};
    this.tinglovchi = []; this.raqam = 0; this.kn = 0; this.oqim = 0; this.pn = 0; this.kadrN = 0; this.ses = {}; this.boron = null; this.oxirgiKadr = {}; this.stat = { kadr: 0, tashlandi: 0, tirband: 0, hodisa: 0 };
    if (json) { this.yukla(json); }
  }
  Sim.prototype = {
    on: function (f) { this.tinglovchi.push(f); return this; },
    ayt: function (e) { e.t = this.t; for (var i = 0; i < this.tinglovchi.length; i++) { this.tinglovchi[i](e); } },
    rejala: function (kech, fn, fon) { var e = { t: this.t + kech, s: ++this.s, fn: fn, fon: !!fon }; this.navbat.qosh(e); if (!fon) { this.ish++; } return e; },
    bekor: function (e) { if (e && e.fn) { e.fn = null; if (!e.fon) { this.ish--; } } },

    /* Vaqtni yurgizish. band(): kadr yo'lda yoki taymer kutmoqda; fon (RIP davri) hisobga kirmaydi */
    keyingi: function () { while (this.navbat.a.length && !this.navbat.a[0].fn) { this.navbat.ol(); } return this.navbat.a.length ? this.navbat.a[0].t : null; },
    band: function () { return this.ish > 0; },
    yoldami: function () { for (var i in this.yolda) { return true; } return false; },
    bir: function () { var t = this.keyingi(); if (t === null) { return false; } var e = this.navbat.ol(), f = e.fn; this.t = Math.max(this.t, e.t); e.fn = null; if (!e.fon) { this.ish--; } this.stat.hodisa++; f(); return true; },
    yurit: function (gacha, chek) { var n = 0, t; chek = chek || 5000; while ((t = this.keyingi()) !== null && t <= gacha) { if (++n > chek) { return false; } this.bir(); } if (gacha > this.t) { this.t = gacha; } return true; },
    tinch: function (ms, chek) { var oxir = this.t + ms, n = 0; chek = chek || 60000; while (this.band() && this.keyingi() <= oxir) { if (++n > chek) { return false; } this.bir(); } return !this.band(); },

    /* ---------- Tuzilma ---------- */
    qosh: function (t, o) {
      o = o || {}; if (!PORT[t] || this.tartib.length >= CHEK.qurilma) { return null; }
      var num = ++this.raqam, id = o.id || 'q' + num, i, d;
      while (this.q[id]) { num = ++this.raqam; id = 'q' + num; }
      d = { id: id, num: num, t: t, nom: o.nom || this.yangiNom(t), x: +o.x || 0, y: +o.y || 0, ul: [], c: null, st: null };
      for (i = 0; i < PORT[t]; i++) { d.ul.push(null); }
      if (xost(d)) { d.c = { ip: '', p: 24, gw: '', dhcp: false }; }
      if (t === 'server') { d.c.dhcpd = { on: false, hovuz: [] }; }
      if (t === 'switch') { d.c = { stp: true, vlan: { 1: 'default' }, port: [] }; for (i = 0; i < 8; i++) { d.c.port.push({ m: 'access', v: 1, ruxsat: null, nv: 1 }); } }
      if (t === 'router') { d.c = { port: [], yol: [], rip: false, dhcpd: { on: false, hovuz: [] } }; for (i = 0; i < 4; i++) { d.c.port.push({ ip: '', p: 24, up: true, sub: [] }); } }
      d.st = this.toza(d); this.q[id] = d; this.tartib.push(id); this.qaytaHisob(); return d;
    },
    toza: function () { return { arp: {}, kut: {}, mac: {}, rip: {}, ijara: {}, manzil: null, dhc: null, blok: {}, ripT: null, eskiUl: '' }; },
    yangiNom: function (t) { for (var i = 1; ; i++) { if (!this.nomdan(NOM[t] + i)) { return NOM[t] + i; } } },
    nomdan: function (n) { n = String(n).toLowerCase(); for (var i = 0; i < this.tartib.length; i++) { var d = this.q[this.tartib[i]]; if (d.nom.toLowerCase() === n) { return d; } } return null; },
    nomla: function (d, n) { n = String(n).replace(/[\u0000-\u001f<>"&\s]+/g, ' ').trim().slice(0, 14); if (!n) { return 'nom-bosh'; } var b = this.nomdan(n); if (b && b !== d) { return 'nom-band'; } d.nom = n; return null; },
    ochir: function (id) { var d = this.q[id], s = this; if (!d) { return; } d.ul.forEach(function (k) { if (k) { s.uz(k); } }); if (d.st.ripT) { this.bekor(d.st.ripT); } if (d.st.dhc) { this.bekor(d.st.dhc.taymer); } delete this.q[id]; this.tartib.splice(this.tartib.indexOf(id), 1); this.qaytaHisob(); },
    bosh: function (d) { for (var i = 0; i < d.ul.length; i++) { if (!d.ul[i]) { return i; } } return -1; },
    ula: function (a, pa, b, pb) {
      a = this.q[a]; b = this.q[b]; if (!a || !b) { return 'qurilma-yoq'; } if (a === b) { return 'ozi-bilan'; }
      if (pa === undefined || pa === null || pa < 0) { pa = this.bosh(a); } if (pb === undefined || pb === null || pb < 0) { pb = this.bosh(b); }
      if (pa < 0 || pb < 0 || pa >= a.ul.length || pb >= b.ul.length) { return 'port-qolmadi'; }
      if (a.ul[pa] || b.ul[pb]) { return 'port-band'; } if (Object.keys(this.k).length >= CHEK.kabel) { return 'port-qolmadi'; }
      var id = 'k' + (++this.kn); this.k[id] = { id: id, a: a.id, pa: pa, b: b.id, pb: pb, n: {} }; a.ul[pa] = id; b.ul[pb] = id;
      this.qaytaHisob(); this.dhcpUygot(a); this.dhcpUygot(b); return null;
    },
    uz: function (id) { var k = this.k[id]; if (!k) { return; } this.q[k.a].ul[k.pa] = null; this.q[k.b].ul[k.pb] = null; delete this.k[id]; this.qaytaHisob(); },
    narigi: function (d, p) { var k = this.k[d.ul[p]]; if (!k) { return null; } return k.a === d.id && k.pa === p ? { d: this.q[k.b], p: k.pb, k: k } : { d: this.q[k.a], p: k.pa, k: k }; },
    portOn: function (d, p) { return d.t !== 'router' || d.c.port[p].up; },
    tirik: function (d, p) { var n = this.narigi(d, p); return !!n && this.portOn(d, p) && this.portOn(n.d, n.p); },
    mac: function (d, p) { return mac(d.num, p || 0); },

    /* Sozlama yoki kabel o'zgarganda: uzilgan portdagi yozuvlar o'chadi, daraxt va RIP yangilanadi */
    qaytaHisob: function () {
      var s = this; this.stpHisob();
      this.tartib.forEach(function (id) {
        var d = s.q[id], bel = d.ul.map(function (k, i) { return s.tirik(d, i) ? k : ''; }).join(','), i, k;
        if (bel === d.st.eskiUl) { return; } d.st.eskiUl = bel;
        for (k in d.st.mac) { if (!s.tirik(d, d.st.mac[k].port)) { delete d.st.mac[k]; } }
        for (k in d.st.arp) { if (!s.tirik(d, d.st.arp[k].port)) { delete d.st.arp[k]; } }
        if (d.t === 'router' && d.c.rip) { for (i in d.st.rip) { if (!s.tirik(d, d.st.rip[i].port)) { d.st.rip[i].m = RIP_CHEKSIZ; } } s.ripTez(d); }
      });
    },
    /* Soddalashtirilgan daraxt: eng kichik raqamli switchdan kengligi bo'yicha yuriladi, ortiqcha bog'lanishning uzoqroq uchi yopiladi */
    stpHisob: function () {
      var s = this, sw = this.tartib.map(function (i) { return s.q[i]; }).filter(function (d) { return d.t === 'switch'; }), kor = {}, yop = {};
      sw.forEach(function (d) { yop[d.id] = {}; });
      sw.slice().sort(function (a, b) { return a.num - b.num; }).forEach(function (ildiz) {
        if (kor[ildiz.id] || !ildiz.c.stp) { return; }
        var nav = [ildiz], bor = {}, tartib = {}, n = 0; kor[ildiz.id] = 1; tartib[ildiz.id] = n++;
        while (nav.length) {
          var d = nav.shift(), i;
          for (i = 0; i < d.ul.length; i++) {
            var x = s.narigi(d, i); if (!x || x.d.t !== 'switch' || !x.d.c.stp || bor[x.k.id]) { continue; } bor[x.k.id] = 1;
            if (!kor[x.d.id]) { kor[x.d.id] = 1; tartib[x.d.id] = n++; nav.push(x.d); } else if (tartib[x.d.id] > tartib[d.id]) { yop[x.d.id][x.p] = true; } else { yop[d.id][i] = true; }
          }
        }
      });
      sw.forEach(function (d) { if (JSON.stringify(d.st.blok) !== JSON.stringify(yop[d.id])) { d.st.blok = yop[d.id]; d.st.mac = {}; } });
    },

    /* ---------- Sozlash (hammasi null yoki xato kaliti qaytaradi) ---------- */
    xostSozla: function (d, o) {
      var c = d.c, y = { ip: 'ip' in o ? String(o.ip || '').trim() : c.ip, p: 'p' in o ? o.p : c.p, gw: 'gw' in o ? String(o.gw || '').trim() : c.gw, dhcp: d.t === 'pc' && ('dhcp' in o ? !!o.dhcp : c.dhcp) }, x;
      if (y.p === null || y.p < 1 || y.p > 31) { return 'niqob-yaroqsiz'; }
      if (y.ip) { x = manzilXato(y.ip, y.p); if (x) { return x; } }
      if (y.gw && ip2n(y.gw) === null) { return 'shlyuz-yaroqsiz'; }
      var eski = c.dhcp; c.ip = y.ip; c.p = y.p; c.gw = y.gw; c.dhcp = y.dhcp; d.st.arp = {}; d.st.kut = {};
      if (!c.dhcp) { this.dhcpToxta(d); d.st.manzil = null; } else if (!eski || 'dhcp' in o) { this.dhcpBoshla(d); }
      return null;
    },
    routerPort: function (d, i, o, v) {       // v berilsa: VLAN uchun ichki interfeys (trunk ustida)
      var pt = d.c.port[i], x, m; if (!pt) { return 'port-yoq'; }
      if ('up' in o) { pt.up = !!o.up; }
      if ('ip' in o) {
        if (o.ip) {
          x = manzilXato(o.ip, o.p); if (x) { return x; }
          var b = this.interfeyslar(d).some(function (f) { return !(f.port === i && f.v === (v || null)) && f.ip && (birTarmoq(f.ip, o.ip, f.p) || birTarmoq(f.ip, o.ip, o.p)); });
          if (b) { return 'tarmoq-band'; }
        }
        if (v) {
          if (!(v >= 1 && v <= 4094)) { return 'vlan-yaroqsiz'; }
          m = pt.sub.filter(function (q) { return q.v === v; })[0];
          if (!o.ip) { pt.sub = pt.sub.filter(function (q) { return q.v !== v; }); } else if (m) { m.ip = o.ip; m.p = o.p; } else { if (pt.sub.length > 15) { return 'chek'; } pt.sub.push({ v: v, ip: o.ip, p: o.p }); pt.sub.sort(function (a, b2) { return a.v - b2.v; }); }
        } else { pt.ip = o.ip || ''; pt.p = o.ip ? o.p : 24; }
        d.st.arp = {}; d.st.kut = {}; if (d.c.rip) { this.ripTez(d); }
      }
      this.qaytaHisob(); return null;
    },
    switchPort: function (d, i, o) {
      var pt = d.c.port[i], k, s; if (!pt) { return 'port-yoq'; }
      function v(n) { return n >= 1 && n <= 4094 && Math.floor(n) === n; }
      if ('v' in o && !v(o.v)) { return 'vlan-yaroqsiz'; } if ('nv' in o && !v(o.nv)) { return 'vlan-yaroqsiz'; }
      if (o.ruxsat && !o.ruxsat.every(v)) { return 'vlan-yaroqsiz'; }
      if ('v' in o && !d.c.vlan[o.v]) { x = this.vlan(d, o.v); if (x) { return x; } }
      var x; for (k in o) { if (k in pt) { pt[k] = o[k]; } }
      s = d.st.mac; for (k in s) { if (s[k].port === i) { delete s[k]; } } return null;
    },
    vlan: function (d, v, nom, ochir) {
      if (!(v >= 1 && v <= 4094) || Math.floor(v) !== v) { return 'vlan-yaroqsiz'; }
      if (ochir) { if (v === 1) { return 'vlan-bir'; } delete d.c.vlan[v]; for (var k in d.st.mac) { if (+k.split('|')[0] === v) { delete d.st.mac[k]; } } return null; }
      if (!d.c.vlan[v] && Object.keys(d.c.vlan).length >= CHEK.vlan) { return 'chek'; }
      d.c.vlan[v] = String(nom || d.c.vlan[v] || 'VLAN' + v).replace(/[^\p{L}\p{N} '-]/gu, '').slice(0, 14) || 'VLAN' + v; return null;
    },
    stp: function (d, on) { d.c.stp = !!on; this.qaytaHisob(); return null; },
    yolQosh: function (d, net, p, via) {
      if (ip2n(net) === null || p === null || p < 0 || p > 32) { return 'yol-yaroqsiz'; } if (tarmoq(net, p) !== n2ip(ip2n(net))) { return 'yol-tarmoq-emas'; } if (ip2n(via) === null) { return 'yol-orqali'; }
      if (!this.interfeyslar(d).some(function (f) { return f.ip && birTarmoq(f.ip, via, f.p) && f.ip !== via; })) { return 'yol-qoshni-emas'; }
      if (d.c.yol.some(function (r) { return r.net === net && r.p === p && r.via === via; })) { return 'yol-bor'; } if (d.c.yol.length >= CHEK.marshrut) { return 'chek'; }
      d.c.yol.push({ net: net, p: p, via: via }); return null;
    },
    yolOchir: function (d, net, p, via) { var n = d.c.yol.length; d.c.yol = d.c.yol.filter(function (r) { return !(r.net === net && r.p === p && (!via || r.via === via)); }); return n === d.c.yol.length ? 'yol-topilmadi' : null; },
    rip: function (d, on) { on = !!on; if (d.c.rip === on) { return null; } d.c.rip = on; if (d.st.ripT) { this.bekor(d.st.ripT); d.st.ripT = null; } d.st.rip = {}; if (on) { this.ripDavr(d); } return null; },
    dhcpd: function (d, o) {
      var c = d.c.dhcpd, h = o.hovuz; if (!c) { return 'dhcpd-yoq'; }
      if (h) {
        var a = ip2n(h.a), b = ip2n(h.b), f; if (a === null || b === null || a > b) { return 'hovuz-yaroqsiz'; } if (b - a > 1023) { return 'hovuz-katta'; } if (h.gw && ip2n(h.gw) === null) { return 'shlyuz-yaroqsiz'; }
        f = this.interfeyslar(d).filter(function (q) { return q.ip && birTarmoq(q.ip, h.a, q.p) && birTarmoq(q.ip, h.b, q.p); })[0]; if (!f) { return 'hovuz-begona'; }
        c.hovuz = c.hovuz.filter(function (q) { return !birTarmoq(q.a, h.a, f.p); }); c.hovuz.push({ a: h.a, b: h.b, gw: h.gw || '' }); d.st.ijara = {};
      }
      if ('ochir' in o) { c.hovuz.splice(o.ochir, 1); } if ('on' in o) { c.on = !!o.on; } return null;
    },
    tozala: function (d, nima) { if (nima === 'arp' || !nima) { d.st.arp = {}; } if (nima === 'mac' || !nima) { d.st.mac = {}; } },

    /* ---------- Interfeyslar va marshrutlar ---------- */
    interfeyslar: function (d) {
      var s = this, r = [];
      if (xost(d)) { var m = d.c.dhcp ? d.st.manzil || {} : d.c; return [{ port: 0, v: null, ip: m.ip || '', p: m.p || 24, gw: m.gw || '', mac: s.mac(d, 0), up: s.tirik(d, 0) }]; }
      if (d.t === 'router') { d.c.port.forEach(function (q, i) { var up = s.tirik(d, i); r.push({ port: i, v: null, ip: q.ip, p: q.p, mac: s.mac(d, i), up: up }); q.sub.forEach(function (b) { r.push({ port: i, v: b.v, ip: b.ip, p: b.p, mac: s.mac(d, i), up: up }); }); }); }
      return r;
    },
    manzil: function (d) { var f = this.interfeyslar(d).filter(function (x) { return x.ip; })[0]; return f ? f.ip : ''; },
    jadval: function (d) {                     // marshrut jadvali: C ulangan, S statik, R RIP
      var s = this, f = this.interfeyslar(d).filter(function (x) { return x.up && x.ip; }), r = [], k, e;
      f.forEach(function (x) { r.push({ tur: 'C', net: tarmoq(x.ip, x.p), p: x.p, via: '', f: x, m: 0, u: 0 }); });
      if (d.t === 'router') {
        d.c.yol.forEach(function (y) { var x = f.filter(function (q) { return birTarmoq(q.ip, y.via, q.p); })[0]; if (x) { r.push({ tur: 'S', net: y.net, p: y.p, via: y.via, f: x, m: 0, u: 1 }); } });
        for (k in d.st.rip) { e = d.st.rip[k]; if (e.m < RIP_CHEKSIZ && s.t - e.t <= RIP_UMR) { var x2 = f.filter(function (q) { return q.port === e.port && q.v === e.v; })[0]; if (x2) { r.push({ tur: 'R', net: e.net, p: e.p, via: e.via, f: x2, m: e.m, u: 120 }); } } }
      } else if (f[0] && f[0].gw && birTarmoq(f[0].ip, f[0].gw, f[0].p)) { r.push({ tur: 'S', net: '0.0.0.0', p: 0, via: f[0].gw, f: f[0], m: 0, u: 1 }); }
      return r.sort(function (a, b) { return b.p - a.p || a.u - b.u || a.m - b.m || ip2n(a.net) - ip2n(b.net); });
    },
    yol: function (d, ip) { var j = this.jadval(d), i; for (i = 0; i < j.length; i++) { if (birTarmoq(j[i].net, ip, j[i].p)) { return j[i]; } } return null; },

    /* ---------- Kanal: kadrni kabelga berish ---------- */
    tashla: function (d, port, nega, kadr, v) { this.stat.tashlandi++; this.ayt({ tur: 'tashlandi', d: d.id, port: port, nega: nega, v: v || {}, kadr: kadr, oq: kadr && kadr.oq }); },
    yubor: function (d, port, kadr) {
      var n = this.narigi(d, port), s = this, yon, f;
      if (!n) { this.tashla(d, port, 'kabel-yoq', kadr); return; }
      if (!this.tirik(d, port)) { this.tashla(d, port, 'port-ochiq-emas', kadr); return; }
      yon = d.id; if ((n.k.n[yon] || 0) >= SIGIM) { this.stat.tirband++; this.tashla(d, port, 'tirband', kadr); return; }
      n.k.n[yon] = (n.k.n[yon] || 0) + 1; this.stat.kadr++;
      f = { id: ++this.kadrN, src: kadr.src, dst: kadr.dst, teg: kadr.teg == null ? null : kadr.teg, tur: kadr.tur, d: kadr.d, oq: kadr.oq, sak: kadr.sak || 0, oldin: null };
      if (f.tur === 'ip') { var o = this.oxirgiKadr[f.d.id]; f.oldin = o || null; this.oxirgiKadr[f.d.id] = { src: f.src, dst: f.dst, teg: f.teg, ttl: f.d.ttl }; if (f.d.id % 400 === 0) { this.supur(f.d.id); } }
      var y = { id: f.id, kadr: f, k: n.k.id, dan: d.id, ga: n.d.id, t0: this.t + ISHLOV, t1: this.t + ISHLOV + KABEL };
      this.yolda[f.id] = y; this.ayt({ tur: 'yuborildi', y: y, kadr: f, d: d.id, port: port, oq: f.oq });
      this.rejala(ISHLOV + KABEL, function () {
        delete s.yolda[f.id]; n.k.n[yon]--;
        if (!s.k[n.k.id] || !s.q[n.d.id]) { s.ayt({ tur: 'tashlandi', d: s.q[d.id] ? d.id : null, port: port, nega: 'kabel-uzildi', v: {}, kadr: f, oq: f.oq }); return; }
        if (!s.tirik(n.d, n.p)) { s.tashla(n.d, n.p, 'port-ochiq-emas', f); return; }
        s.ayt({ tur: 'yetdi', y: y, kadr: f, d: n.d.id, port: n.p, oq: f.oq }); s.qabul(n.d, n.p, f);
      });
    },
    supur: function (id) { for (var k in this.oxirgiKadr) { if (+k < id - 300) { delete this.oxirgiKadr[k]; } } },
    qabul: function (d, p, f) { if (d.t === 'switch') { this.kommutatsiya(d, p, f); } else { this.uchinchi(d, p, f); } },

    /* ---------- Switch: o'rganish, uzatish, VLAN, trunk ---------- */
    kommutatsiya: function (d, p, f) {
      var pt = d.c.port[p], v, k, e, s = this, chiq = [];
      if (d.st.blok[p]) { this.ayt({ tur: 'etiborsiz', d: d.id, port: p, nega: 'stp-yopiq', kadr: f, oq: f.oq, v: {} }); return; }
      if (pt.m === 'access') { if (f.teg !== null) { this.tashla(d, p, 'teg-accessda', f, { v: f.teg }); return; } v = pt.v; } else {
        v = f.teg === null ? pt.nv : f.teg; if (pt.ruxsat && pt.ruxsat.indexOf(v) < 0) { this.tashla(d, p, 'trunk-ruxsatsiz', f, { v: v }); return; } }
      if (!d.c.vlan[v]) { this.tashla(d, p, 'vlan-yoq', f, { v: v }); return; }
      if (f.sak >= 20 && (!this.boron || this.t - this.boron.t > 400)) { this.boron = { t: this.t, d: d.id }; this.ayt({ tur: 'boron', d: d.id }); }
      k = v + '|' + f.src; e = d.st.mac[k];
      if (!e || e.port !== p) { this.ayt({ tur: 'mac', d: d.id, port: p, mac: f.src, vlan: v, eski: e ? e.port : null, kadr: f, oq: f.oq }); }
      d.st.mac[k] = { port: p, t: this.t };
      function teg(i) { var q = d.c.port[i]; return q.m === 'trunk' && q.nv !== v ? v : null; }
      function ruxsat(i) { var q = d.c.port[i]; return i !== p && s.tirik(d, i) && !d.st.blok[i] && (q.m === 'access' ? q.v === v : !q.ruxsat || q.ruxsat.indexOf(v) >= 0); }
      e = d.st.mac[v + '|' + f.dst]; if (e && this.t - e.t > MAC_UMR) { delete d.st.mac[v + '|' + f.dst]; e = null; }
      if (e && f.dst !== KENG) {
        if (e.port === p) { this.ayt({ tur: 'etiborsiz', d: d.id, port: p, nega: 'shu-portda', kadr: f, oq: f.oq, v: {} }); return; }
        if (ruxsat(e.port)) { chiq.push(e.port); this.ayt({ tur: 'uzatdi', d: d.id, port: e.port, kadr: f, oq: f.oq, vlan: v }); }
      } else { for (var i = 0; i < d.ul.length; i++) { if (ruxsat(i)) { chiq.push(i); } } this.ayt({ tur: 'tarqatdi', d: d.id, portlar: chiq, keng: f.dst === KENG || f.dst === RIP_MAC, kadr: f, oq: f.oq, vlan: v }); }
      chiq.forEach(function (i) { s.yubor(d, i, { src: f.src, dst: f.dst, teg: teg(i), tur: f.tur, d: f.d, oq: f.oq, sak: f.sak + 1 }); });
    },

    /* ---------- Uchinchi qatlam: xost va router ---------- */
    uchinchi: function (d, p, f) {
      var F = this.interfeyslar(d), i = F.filter(function (x) { return x.port === p && x.v === f.teg; })[0], pk = f.d, s = this;
      if (!i) { this.tashla(d, p, xost(d) ? 'teg-xostda' : 'interfeys-yoq', f, { v: f.teg }); return; }
      if (f.dst !== KENG && f.dst !== i.mac && !(f.dst === RIP_MAC && d.t === 'router')) { this.ayt({ tur: 'etiborsiz', d: d.id, port: p, nega: 'begona-mac', kadr: f, oq: f.oq, v: {} }); return; }
      if (f.tur === 'arp') { this.arpQabul(d, i, pk, f); return; }
      var meniki = F.some(function (x) { return x.ip && x.ip === pk.dst; }), keng = pk.dst === HAMMA || (pk.dst === RIP_IP && d.t === 'router') || (i.ip && pk.dst === kengIp(i.ip, i.p));
      if (meniki || keng) { this.mahalliy(d, i, pk, f, keng); return; }
      if (d.c.dhcp && pk.udp && pk.udp.dp === 68) { this.mahalliy(d, i, pk, f, true); return; }
      if (d.t !== 'router') { this.tashla(d, p, 'begona-ip', f, { ip: pk.dst }); return; }
      if (f.dst === KENG) { return; }
      /* router: TTL kamayadi, jadvaldan yo'l qidiriladi */
      if (pk.ttl <= 1) { this.tashla(d, p, 'ttl-tugadi', f, { ip: pk.dst }); this.icmpXato(d, i, pk, 'ttl'); return; }
      var y = this.yol(d, pk.dst), n = this.nusxa(pk); n.ttl--;
      if (!y) { this.tashla(d, p, 'yol-yoq', f, { ip: pk.dst }); this.icmpXato(d, i, pk, 'tarmoq'); return; }
      this.ayt({ tur: 'marshrut', d: d.id, ip: pk.dst, net: y.net + '/' + y.p, via: y.via, turi: y.tur, port: y.f.port, kadr: f, oq: f.oq });
      this.chiqar(d, y.f, y.via || pk.dst, n, i);
    },
    nusxa: function (pk) { var o = {}, k; for (k in pk) { o[k] = pk[k]; } return o; },
    paket: function (o) { o.id = ++this.pn; if (!o.ttl) { o.ttl = 64; } return o; },
    chiqar: function (d, f, keyin, pk, kirish) {  // keyin: keyingi qadam manzili, kirish: paket kelgan interfeys (o'ziniki bo'lsa yo'q)
      if (keyin === HAMMA || keyin === kengIp(f.ip || '0.0.0.0', f.p)) { this.yubor(d, f.port, { src: f.mac, dst: KENG, teg: f.v, tur: 'ip', d: pk, oq: pk.oq }); return; }
      var a = d.st.arp[keyin]; if (a && this.t - a.t > ARP_UMR) { delete d.st.arp[keyin]; a = null; }
      if (a) { this.yubor(d, f.port, { src: f.mac, dst: a.mac, teg: f.v, tur: 'ip', d: pk, oq: pk.oq }); return; }
      var k = d.st.kut[keyin], s = this; if (k) { if (k.pk.length < 8) { k.pk.push({ pk: pk, kirish: kirish }); } else { this.tashla(d, f.port, 'tirband', { tur: 'ip', d: pk, oq: pk.oq, src: f.mac, dst: '' }); } return; }
      k = d.st.kut[keyin] = { pk: [{ pk: pk, kirish: kirish }], n: 0 };
      (function sora() {
        if (d.st.kut[keyin] !== k || !s.q[d.id]) { return; }
        if (k.n >= ARP_URIN) {
          delete d.st.kut[keyin];
          k.pk.forEach(function (x) { s.tashla(d, f.port, 'arp-javobsiz', { tur: 'ip', d: x.pk, oq: x.pk.oq, src: f.mac, dst: '' }, { ip: keyin }); if (x.kirish) { s.icmpXato(d, x.kirish, x.pk, 'xost'); } else { s.sesXato(x.pk, 'xost', s.manzil(d)); } });
          return;
        }
        k.n++; s.yubor(d, f.port, { src: f.mac, dst: KENG, teg: f.v, tur: 'arp', oq: pk.oq, d: { op: 'soraydi', sip: f.ip, smac: f.mac, tip: keyin, tmac: '00:00:00:00:00:00' } }); s.rejala(ARP_KUT, sora);
      })();
    },
    arpQabul: function (d, i, a, f) {
      if (i.ip && a.sip === i.ip && a.smac !== i.mac) { this.ayt({ tur: 'takror', d: d.id, ip: i.ip, mac: a.smac, oq: f.oq, kadr: f }); }
      if (!i.ip || a.tip !== i.ip) { this.ayt({ tur: 'etiborsiz', d: d.id, port: i.port, nega: 'arp-meniki-emas', kadr: f, oq: f.oq, v: { ip: a.tip } }); return; }
      if (d.t === 'router' && !birTarmoq(i.ip, a.sip, i.p)) { this.tashla(d, i.port, 'arp-begona', f, { ip: a.sip }); return; }
      d.st.arp[a.sip] = { mac: a.smac, port: i.port, t: this.t }; this.ayt({ tur: 'arp', d: d.id, ip: a.sip, mac: a.smac, kadr: f, oq: f.oq });
      if (a.op === 'soraydi') { this.yubor(d, i.port, { src: i.mac, dst: a.smac, teg: i.v, tur: 'arp', oq: f.oq, d: { op: 'javob', sip: i.ip, smac: i.mac, tip: a.sip, tmac: a.smac } }); }
      var k = d.st.kut[a.sip], s = this; if (k) { delete d.st.kut[a.sip]; k.pk.forEach(function (x) { s.yubor(d, i.port, { src: i.mac, dst: a.smac, teg: i.v, tur: 'ip', d: x.pk, oq: x.pk.oq }); }); }
    },
    /* O'zidan paket chiqarish. Manba manzili chiqish interfeysidan olinadi. false: yo'l topilmadi */
    jonat: function (d, pk) {
      var f = this.interfeyslar(d), a = f[0], y, soxta = { tur: 'ip', d: pk, oq: pk.oq, src: a.mac, dst: '' }, nega;
      if (xost(d)) {
        nega = !a.ip ? 'ip-yoq' : !d.ul[0] ? 'kabel-yoq' : !a.up ? 'port-ochiq-emas' : birTarmoq(a.ip, pk.dst, a.p) ? null : !a.gw ? 'shlyuz-yoq' : !birTarmoq(a.ip, a.gw, a.p) ? 'shlyuz-tashqarida' : null;
        if (nega) { if (!pk.src) { pk.src = a.ip || '0.0.0.0'; } this.tashla(d, 0, nega, soxta, { ip: pk.dst, gw: a.gw }); this.sesXato(pk, nega, a.ip); return false; }
      }
      y = this.yol(d, pk.dst);
      if (!y) { this.tashla(d, 0, 'yol-yoq', soxta, { ip: pk.dst }); this.sesXato(pk, 'yol-yoq', ''); return false; }
      if (!pk.src) { pk.src = y.f.ip; } this.chiqar(d, y.f, y.via || pk.dst, pk, null); return true;
    },
    icmpXato: function (d, i, pk, turi) {
      if ((pk.icmp && pk.icmp.x) || pk.src === '0.0.0.0' || !i.ip || pk.dst === HAMMA) { return; }   // xato haqida xato yuborilmaydi
      this.jonat(d, this.paket({ src: i.ip, dst: pk.src, oq: pk.oq, icmp: { x: turi, id: pk.icmp ? pk.icmp.id : 0, seq: pk.icmp ? pk.icmp.seq : 0, asl: pk.dst } }));
    },
    mahalliy: function (d, i, pk, f, keng) {
      var u = pk.udp, c = pk.icmp;
      if (c && c.tur === 'soraydi') {
        if (keng) { this.ayt({ tur: 'etiborsiz', d: d.id, port: i.port, nega: 'keng-ping', kadr: f, oq: f.oq, v: {} }); return; }
        this.ayt({ tur: 'qabul', d: d.id, nima: 'echo', kadr: f, oq: f.oq, dan: pk.src }); this.jonat(d, this.paket({ src: pk.dst, dst: pk.src, oq: pk.oq, icmp: { tur: 'javob', id: c.id, seq: c.seq } })); return;
      }
      if (c) { this.ayt({ tur: 'qabul', d: d.id, nima: c.x ? 'xato' : 'javob', x: c.x, kadr: f, oq: f.oq, dan: pk.src }); this.sesJavob(d, pk); return; }
      if (u && u.dp === 67 && d.c.dhcpd && d.c.dhcpd.on) { this.dhcpServer(d, i, pk, f); return; }
      if (u && u.dp === 68 && d.c.dhcp) { this.dhcpMijoz(d, pk, f); return; }
      if (u && u.dp === 520 && d.t === 'router' && d.c.rip) { this.ripQabul(d, i, pk, f); return; }
      this.ayt({ tur: 'etiborsiz', d: d.id, port: i.port, nega: 'xizmat-yoq', kadr: f, oq: f.oq, v: {} });
    },

    /* ---------- Ping va traceroute ---------- */
    ping: function (id, dst, o) { return this.sessiya('ping', id, dst, o); },
    iz: function (id, dst, o) { return this.sessiya('iz', id, dst, o); },
    sessiya: function (tur, id, dst, o) {
      o = o || {}; var s = { tur: tur, id: ++this.oqim, d: id, dst: dst, n: Math.min(o.n || 4, 100), ttl: o.ttl || 64, seq: 0, natija: [], tugadi: false, oq: 'o' + this.oqim };
      this.ses[s.id] = s; if (Object.keys(this.ses).length > 60) { delete this.ses[Object.keys(this.ses)[0]]; } this.sesYubor(s); return s;
    },
    sesYubor: function (s) {
      var d = this.q[s.d], z = this; if (!d) { s.tugadi = true; return; }
      if (this.interfeyslar(d).some(function (f) { return f.ip && f.ip === s.dst; })) { s.natija.push({ seq: ++s.seq, ok: true, dan: s.dst, ms: 0, ttl: 64 }); this.sesYana(s, 1); return; }
      s.seq++; s.t0 = this.t; s.kutmoqda = true; s.taymer = this.rejala(PING_KUT, function () { z.sesNatija(s, { ok: false, x: 'vaqt' }); });
      this.jonat(d, this.paket({ dst: s.dst, ttl: s.tur === 'iz' ? s.seq : s.ttl, oq: s.oq, icmp: { tur: 'soraydi', id: s.id, seq: s.seq } }));
    },
    sesNatija: function (s, r) { if (!s.kutmoqda) { return; } s.kutmoqda = false; this.bekor(s.taymer); r.seq = s.seq; r.ms = this.t - s.t0; s.natija.push(r); this.ayt({ tur: 'sessiya', s: s, r: r, d: s.d, oq: s.oq }); this.sesYana(s, 5); },
    sesYana: function (s, kech) {
      var z = this, r = s.natija[s.natija.length - 1], uch = s.natija.slice(-4), tamom;
      tamom = s.tur === 'ping' ? s.natija.length >= s.n : r.ok || (r.x && r.x !== 'ttl' && r.x !== 'vaqt') || s.natija.length >= 20 || (uch.length === 4 && uch.every(function (q) { return q.x === 'vaqt'; }));
      if (tamom || s.toxta) { s.tugadi = true; this.rejala(0, function () { z.ayt({ tur: 'sessiya-tugadi', s: s, d: s.d, oq: s.oq }); }); } else { this.rejala(kech, function () { z.sesYubor(s); }); }
    },
    sesJavob: function (d, pk) { var s = this.ses[pk.icmp.id]; if (!s || s.d !== d.id || s.seq !== pk.icmp.seq) { return; } this.sesNatija(s, pk.icmp.x ? { ok: false, x: pk.icmp.x, dan: pk.src } : { ok: true, dan: pk.src, ttl: pk.ttl }); },
    sesXato: function (pk, x, dan) { var s = pk.icmp && pk.icmp.tur === 'soraydi' ? this.ses[pk.icmp.id] : null, z = this; if (s && s.seq === pk.icmp.seq) { this.rejala(0, function () { z.sesNatija(s, { ok: false, x: x, dan: dan, oz: true }); }); } },

    /* ---------- DHCP ---------- */
    dhcpToxta: function (d) { if (d.st.dhc) { this.bekor(d.st.dhc.taymer); d.st.dhc = null; } },
    dhcpUygot: function (d) { if (d.t === 'pc' && d.c.dhcp && (!d.st.manzil || d.st.manzil.apipa) && this.tirik(d, 0)) { this.dhcpBoshla(d); } },
    dhcpBoshla: function (d) { this.dhcpToxta(d); d.st.manzil = null; d.st.arp = {}; d.st.dhc = { xid: ++this.oqim, hol: 'izlash', n: 0, taymer: null }; if (d.ul[0]) { this.dhcpQadam(d); } else { d.st.dhc = null; } },
    dhcpXabar: function (d, f, o, dst) { this.chiqar(d, f, HAMMA, this.paket({ src: f.ip || '0.0.0.0', dst: HAMMA, oq: 'd' + o.xid, udp: { sp: dst === 67 ? 68 : 67, dp: dst }, dhcp: o }), null); },
    dhcpQadam: function (d) {
      var c = d.st.dhc, s = this, f = this.interfeyslar(d)[0], b; if (!c) { return; }
      if (c.n >= DHCP_URIN) { b = d.num; d.st.dhc = null; d.st.manzil = { ip: '169.254.' + (10 + b % 200) + '.' + (1 + (b * 37) % 250), p: 16, gw: '', apipa: true }; this.ayt({ tur: 'dhcp', d: d.id, hol: 'apipa', ip: d.st.manzil.ip }); return; }
      c.n++; c.hol = 'izlash'; this.dhcpXabar(d, { port: 0, v: null, ip: '', p: 24, mac: f.mac }, { op: 'DISCOVER', xid: c.xid, mac: f.mac }, 67); c.taymer = this.rejala(DHCP_KUT, function () { s.dhcpQadam(d); });
    },
    dhcpMijoz: function (d, pk, f) {
      var m = pk.dhcp, c = d.st.dhc, x = this.interfeyslar(d)[0]; if (!c || m.xid !== c.xid || m.mac !== x.mac) { this.ayt({ tur: 'etiborsiz', d: d.id, port: 0, nega: 'dhcp-begona', kadr: f, oq: f.oq, v: {} }); return; }
      if (m.op === 'OFFER' && c.hol === 'izlash') { c.hol = 'soradi'; this.ayt({ tur: 'dhcp', d: d.id, hol: 'taklif', ip: m.ip, oq: f.oq }); this.dhcpXabar(d, { port: 0, v: null, ip: '', p: 24, mac: x.mac }, { op: 'REQUEST', xid: c.xid, mac: x.mac, ip: m.ip, server: m.server }, 67); return; }
      if (m.op === 'ACK' && c.hol === 'soradi') { this.dhcpToxta(d); d.st.manzil = { ip: m.ip, p: m.p, gw: m.gw, server: m.server }; this.ayt({ tur: 'dhcp', d: d.id, hol: 'oldi', ip: m.ip, p: m.p, oq: f.oq }); }
    },
    dhcpServer: function (d, i, pk, f) {
      var m = pk.dhcp, h, n, b, ij = d.st.ijara, band = {}, k, ip = null; if (!i.ip) { this.tashla(d, i.port, 'dhcp-ipsiz', f); return; }
      h = d.c.dhcpd.hovuz.filter(function (q) { return birTarmoq(q.a, i.ip, i.p); })[0]; if (!h) { this.tashla(d, i.port, 'hovuz-mos-emas', f); return; }
      if (m.op === 'REQUEST') { if (m.server !== i.ip) { if (ij[m.mac]) { delete ij[m.mac]; } return; } ij[m.mac] = { ip: m.ip, t: this.t }; this.dhcpXabar(d, i, { op: 'ACK', xid: m.xid, mac: m.mac, ip: m.ip, p: i.p, gw: h.gw, server: i.ip }, 68); return; }
      if (m.op !== 'DISCOVER') { return; }
      for (k in ij) { if (k !== m.mac) { band[ij[k].ip] = 1; } } this.interfeyslar(d).forEach(function (q) { band[q.ip] = 1; }); if (h.gw) { band[h.gw] = 1; }
      if (ij[m.mac] && birTarmoq(ij[m.mac].ip, i.ip, i.p) && !band[ij[m.mac].ip]) { ip = ij[m.mac].ip; }
      for (n = ip2n(h.a), b = ip2n(h.b); !ip && n <= b; n++) { if (!band[n2ip(n)] && !manzilXato(n2ip(n), i.p)) { ip = n2ip(n); } }
      if (!ip) { this.tashla(d, i.port, 'hovuz-tugadi', f); return; }
      ij[m.mac] = { ip: ip, t: this.t }; this.dhcpXabar(d, i, { op: 'OFFER', xid: m.xid, mac: m.mac, ip: ip, p: i.p, gw: h.gw, server: i.ip }, 68);
    },

    /* ---------- RIP (2-versiyaga o'xshash: niqob yuboriladi, bo'lingan ufq bor) ---------- */
    ripDavr: function (d) { var s = this, k, e; if (!d.c.rip || !this.q[d.id]) { return; } for (k in d.st.rip) { e = d.st.rip[k]; if (this.t - e.t > RIP_UMR) { delete d.st.rip[k]; } } this.ripElon(d); d.st.ripT = this.rejala(RIP_DAVR, function () { s.ripDavr(d); }, true); },
    ripTez: function (d) { var s = this; if (d.st.ripK || !d.c.rip) { return; } d.st.ripK = 1; this.rejala(2, function () { d.st.ripK = 0; if (s.q[d.id] && d.c.rip) { s.ripElon(d); } }); },
    ripElon: function (d) {
      var s = this, F = this.interfeyslar(d).filter(function (x) { return x.up && x.ip; }), oq = 'r' + (++this.oqim), hozir = {}, ketgan = [], k, e;
      F.forEach(function (x) { hozir[tarmoq(x.ip, x.p) + '/' + x.p] = 1; });
      for (k in d.st.rip) { if (d.st.rip[k].m < RIP_CHEKSIZ) { hozir[k] = 1; } else { delete d.st.rip[k]; } }
      for (k in d.st.elon || {}) { if (!hozir[k]) { ketgan.push({ net: k.split('/')[0], p: +k.split('/')[1], m: RIP_CHEKSIZ }); } }   // yo'qolgan tarmoq "cheksiz" masofa bilan e'lon qilinadi
      d.st.elon = hozir;
      F.forEach(function (f) {
        var y = ketgan.slice(); F.forEach(function (x) { if (x !== f) { y.push({ net: tarmoq(x.ip, x.p), p: x.p, m: 1 }); } });
        for (k in d.st.rip) { e = d.st.rip[k]; if (e.port !== f.port || e.v !== f.v) { y.push({ net: e.net, p: e.p, m: Math.min(RIP_CHEKSIZ, e.m + 1) }); } }
        if (y.length) { s.yubor(d, f.port, { src: f.mac, dst: RIP_MAC, teg: f.v, tur: 'ip', oq: oq, d: s.paket({ src: f.ip, dst: RIP_IP, ttl: 1, oq: oq, udp: { sp: 520, dp: 520 }, rip: y }) }); }
      });
    },
    ripQabul: function (d, i, pk, f) {
      var s = this, yangi = false, F = this.interfeyslar(d); if (!i.ip || !birTarmoq(i.ip, pk.src, i.p)) { this.tashla(d, i.port, 'rip-begona', f, { ip: pk.src }); return; }
      pk.rip.forEach(function (r) {
        var k = r.net + '/' + r.p, e = d.st.rip[k], m = Math.min(r.m, RIP_CHEKSIZ);
        if (F.some(function (x) { return x.up && x.ip && x.p === r.p && tarmoq(x.ip, x.p) === r.net; })) { return; }
        if (!e) { if (m < RIP_CHEKSIZ) { d.st.rip[k] = { net: r.net, p: r.p, m: m, via: pk.src, port: i.port, v: i.v, t: s.t }; yangi = true; s.ayt({ tur: 'rip', d: d.id, net: k, via: pk.src, m: m, oq: f.oq, kadr: f }); } return; }
        if (e.via === pk.src) { if (m >= RIP_CHEKSIZ) { if (e.m < RIP_CHEKSIZ) { e.m = RIP_CHEKSIZ; yangi = true; s.ayt({ tur: 'rip-ketdi', d: d.id, net: k, via: pk.src, oq: f.oq, kadr: f }); } } else { if (e.m !== m) { e.m = m; yangi = true; } e.t = s.t; } return; }
        if (m < e.m) { d.st.rip[k] = { net: r.net, p: r.p, m: m, via: pk.src, port: i.port, v: i.v, t: s.t }; yangi = true; s.ayt({ tur: 'rip', d: d.id, net: k, via: pk.src, m: m, oq: f.oq, kadr: f }); }
      });
      /* Qo'shni yo'lni yo'qotgan bo'lsa-yu, bizda boshqasi bo'lsa, unga darrov aytamiz: aks holda 30 soniya kutadi */
      if (pk.rip.some(function (r) { var e = d.st.rip[r.net + '/' + r.p]; return r.m >= RIP_CHEKSIZ && ((e && e.m < RIP_CHEKSIZ && e.via !== pk.src) || F.some(function (x) { return x.up && x.ip && x.p === r.p && tarmoq(x.ip, x.p) === r.net; })); })) { yangi = true; }
      if (yangi) { this.ripTez(d); }
    },

    /* ---------- Saqlash va yuklash ---------- */
    json: function () {
      var s = this; return {
        v: 1, q: this.tartib.map(function (i) { var d = s.q[i]; return { id: d.id, n: d.num, t: d.t, nom: d.nom, x: Math.round(d.x), y: Math.round(d.y), c: JSON.parse(JSON.stringify(d.c)) }; }),
        k: Object.keys(this.k).map(function (i) { var k = s.k[i]; return [k.a, k.pa, k.b, k.pb]; })
      };
    },
    /* Begona fayl yoki havoladan ham o'qiladi: har maydon tekshiriladi, tanilmagani tashlab ketiladi */
    yukla: function (j) {
      if (!j || typeof j !== 'object' || !Array.isArray(j.q) || !Array.isArray(j.k)) { throw new Error('format'); }
      var s = this;
      function int(x, a, b, d) { x = Number(x); return x >= a && x <= b ? Math.round(x) : d; }
      function ip(x) { return typeof x === 'string' && ip2n(x) !== null ? x : ''; }
      function hovuz(h) { return { on: !!(h && h.on), hovuz: (h && Array.isArray(h.hovuz) ? h.hovuz : []).filter(function (q) { return q && ip(q.a) && ip(q.b) && ip2n(q.a) <= ip2n(q.b) && ip2n(q.b) - ip2n(q.a) < 1024; }).slice(0, 8).map(function (q) { return { a: q.a, b: q.b, gw: ip(q.gw) }; }) }; }
      var xar = {}; if (j.q.length > CHEK.qurilma || j.k.length > CHEK.kabel) { throw new Error('katta'); }
      j.q.forEach(function (q) {
        if (!q || !PORT.hasOwnProperty(q.t)) { throw new Error('format'); }
        var c = q.c || {}, d, n = int(q.n, 1, 60000, 0); if (n) { s.raqam = Math.max(s.raqam, n - 1); }
        d = s.qosh(q.t, { x: int(q.x, -5000, 5000, 0), y: int(q.y, -5000, 5000, 0) });
        if (n && !s.tartib.some(function (i) { return s.q[i] !== d && s.q[i].num === n; })) { d.num = n; }
        if (typeof q.id === 'string' && /^[a-z0-9]{1,12}$/i.test(q.id) && !Object.prototype.hasOwnProperty.call(s.q, q.id)) { delete s.q[d.id]; s.tartib[s.tartib.length - 1] = d.id = q.id; s.q[q.id] = d; }
        xar[q.id] = d.id; if (typeof q.nom === 'string') { s.nomla(d, q.nom); }
        if (xost(d)) { d.c.p = int(c.p, 1, 31, 24); d.c.ip = ip(c.ip) && !manzilXato(c.ip, d.c.p) ? c.ip : ''; d.c.gw = ip(c.gw); d.c.dhcp = d.t === 'pc' && !!c.dhcp; }
        if (d.t === 'server') { d.c.dhcpd = hovuz(c.dhcpd); }
        if (d.t === 'switch') {
          d.c.stp = c.stp !== false; Object.keys(c.vlan || {}).slice(0, CHEK.vlan).forEach(function (v) { s.vlan(d, int(v, 1, 4094, 1), String(c.vlan[v])); });
          (Array.isArray(c.port) ? c.port : []).slice(0, 8).forEach(function (q2, i) { if (!q2) { return; } d.c.port[i] = { m: q2.m === 'trunk' ? 'trunk' : 'access', v: int(q2.v, 1, 4094, 1), ruxsat: Array.isArray(q2.ruxsat) ? q2.ruxsat.slice(0, 64).map(function (x) { return int(x, 1, 4094, 1); }) : null, nv: int(q2.nv, 1, 4094, 1) }; });
        }
        if (d.t === 'router') {
          (Array.isArray(c.port) ? c.port : []).slice(0, 4).forEach(function (q2, i) { if (!q2) { return; } var p = int(q2.p, 1, 31, 24); d.c.port[i] = { ip: ip(q2.ip) && !manzilXato(q2.ip, p) ? q2.ip : '', p: p, up: q2.up !== false, sub: (Array.isArray(q2.sub) ? q2.sub : []).slice(0, 16).filter(function (b) { return b && ip(b.ip) && int(b.v, 1, 4094, 0) && !manzilXato(b.ip, int(b.p, 1, 31, 24)); }).map(function (b) { return { v: int(b.v, 1, 4094, 1), ip: b.ip, p: int(b.p, 1, 31, 24) }; }) }; });
          d.c.yol = (Array.isArray(c.yol) ? c.yol : []).slice(0, CHEK.marshrut).filter(function (r) { return r && ip(r.net) && ip(r.via) && int(r.p, 0, 32, -1) >= 0; }).map(function (r) { return { net: tarmoq(r.net, int(r.p, 0, 32, 24)), p: int(r.p, 0, 32, 24), via: r.via }; }); d.c.dhcpd = hovuz(c.dhcpd); d.c.rip = !!c.rip;
        }
      });
      j.k.forEach(function (k) { if (Array.isArray(k) && xar.hasOwnProperty(k[0]) && xar.hasOwnProperty(k[2])) { var a = s.q[xar[k[0]]], b = s.q[xar[k[2]]]; s.ula(a.id, int(k[1], 0, a.ul.length - 1, -1), b.id, int(k[3], 0, b.ul.length - 1, -1)); } });
      s.qaytaHisob(); return this;
    },
    /* Yoqilganda: DHCP mijozlar manzil so'raydi, RIP boshlanadi */
    boshla: function () { var s = this; this.tartib.forEach(function (i) { var d = s.q[i]; if (d.c.dhcp && !d.st.dhc && !d.st.manzil) { s.dhcpBoshla(d); } if (d.c.rip && !d.st.ripT) { s.ripDavr(d); } }); return this; }
  };

  /* ---------- Tashxis: nusxada sinab, paket qayerda uzilganini aytadi ---------- */
  function nusxada(json) {
    var s = new Sim(json); s.boshla(); s.tinch(40000);
    if (json.q.some(function (q) { return q.c && q.c.rip; })) { s.yurit(s.t + 65000, 60000); s.tinch(3000); }
    return s;
  }
  function qidir(s, x) { return s.q[x] || s.nomdan(x); }
  function tashxis(json, dan, ga, sim) {        // dan: qurilma, ga: qurilma yoki IP
    var s = sim || nusxada(json), a = qidir(s, dan), b = qidir(s, ga), dst = b ? s.manzil(b) : ga, iz = [], yol = [], tash = [], bor = false, qayt = false, r, h;
    if (!a) { return { ok: false, nega: 'qurilma-yoq', d: null, v: {} }; }
    if (!s.manzil(a)) { return { ok: false, nega: 'ip-yoq', d: a.id, v: {}, yol: yol }; } if (!dst) { return { ok: false, nega: 'nishon-ipsiz', d: b.id, v: {}, yol: yol }; }
    function T(e) {
      if (!ses || e.oq !== ses.oq) { iz.push(e); return; }
      if (e.tur === 'tashlandi') { tash.push(e); } if (e.tur === 'yetdi' && e.kadr.tur === 'ip' && !e.kadr.d.icmp.x) { yol.push(e.d); }
      if (e.tur === 'qabul' && e.nima === 'echo') { bor = true; } if (e.tur === 'qabul' && e.nima === 'javob') { qayt = true; }
    }
    var ses = null; s.on(T); var oldB = s.boron; ses = s.ping(a.id, dst, { n: 1 });
    iz.forEach(function (e) { if (e.oq === ses.oq && e.tur === 'tashlandi') { tash.push(e); } }); s.tinch(6000, 20000);
    s.tinglovchi.pop(); r = ses.natija[0]; var ok = !!(r && r.ok);
    if (!ok && (s.boron !== oldB || s.boron)) { return { ok: false, nega: 'boron', d: s.boron.d, v: {}, yol: yol, bordi: bor }; }
    if (ok) { return { ok: true, yol: yol, bordi: true, ttl: r.ttl }; }
    function og(e) { return e.kadr && e.kadr.tur === 'ip' && !(e.kadr.d.icmp && e.kadr.d.icmp.x) && e.nega !== 'begona-ip'; }
    h = tash.filter(og)[0] || tash[0]; ses.toxta = true;
    if (!h) { return { ok: false, nega: 'jimjit', d: a.id, v: {}, yol: yol, bordi: bor }; }
    /* ARP so'rovi yo'lda aniq sababga ko'ra tashlangan bo'lsa, o'sha joy ham ko'rsatiladi */
    var ip = h.nega === 'arp-javobsiz' ? tash.filter(function (e) { return e.kadr.tur === 'arp' && /^(trunk-ruxsatsiz|vlan-yoq|teg-accessda|teg-xostda|interfeys-yoq|arp-begona)$/.test(e.nega); })[0] : null;
    return { ok: false, nega: h.nega, d: h.d, v: h.v, port: h.port, yol: yol, bordi: bor, qaytish: bor && !qayt, izi: ip ? { nega: ip.nega, d: ip.d, v: ip.v, port: ip.port } : null };
  }

  return { Sim: Sim, tashxis: tashxis, nusxada: nusxada, ip2n: ip2n, n2ip: n2ip, mask2p: mask2p, p2mask: p2mask, cidr: cidr, tarmoq: tarmoq, kengIp: kengIp, birTarmoq: birTarmoq, manzilXato: manzilXato, xost: xost, KENG: KENG, RIP_MAC: RIP_MAC, KABEL: KABEL, ISHLOV: ISHLOV, SIGIM: SIGIM, PORT: PORT };
});
