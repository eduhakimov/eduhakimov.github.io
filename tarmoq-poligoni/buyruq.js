/* Tarmoq poligoni: soddalashtirilgan buyruq oynasi. DOM yo'q; t(kalit, qiymatlar) tarjima funksiyasi tashqaridan beriladi. (c) Hakimov B.M. */
(function (root, f) { if (typeof module === 'object' && module.exports) { module.exports = f(require('./yadro.js')); } else { root.Buyruq = f(root.Yadro); } })(typeof self !== 'undefined' ? self : this, function (Y) {
  'use strict';
  function tol(s, n) { s = String(s); while (s.length < n) { s += ' '; } return s; }
  function jadval(bosh, qat) { var en = bosh.map(function (b, i) { return Math.max.apply(null, [b.length].concat(qat.map(function (q) { return String(q[i]).length; }))) + 2; }); return [bosh].concat(qat).map(function (q) { return q.map(function (x, i) { return tol(x, en[i]); }).join('').replace(/\s+$/, ''); }); }
  function vr(s) { if (!s || /^(all|hammasi)$/i.test(s)) { return null; } var r = s.split(',').map(Number); return r.every(function (n) { return n >= 1 && n <= 4094 && n % 1 === 0; }) ? r.filter(function (x, i) { return r.indexOf(x) === i; }) : undefined; }
  function port(d, s) { var n = +String(s || '').replace(/^p(ort)?/i, ''); return n >= 1 && n <= d.ul.length && n % 1 === 0 ? n - 1 : -1; }

  var YORDAM = {
    pc: ['ipconfig', 'ip 192.168.1.10/24 gw 192.168.1.1', 'ip dhcp', 'ping 192.168.1.20', 'ping PC2 -n 2 -i 5', 'tracert 10.0.2.10', 'arp -a', 'arp -d', 'route'],
    server: ['ipconfig', 'ip 192.168.1.2/24 gw 192.168.1.1', 'dhcp pool 192.168.1.100 192.168.1.150 gw 192.168.1.1', 'dhcp on', 'dhcp', 'ping 192.168.1.20', 'tracert 10.0.2.10', 'arp -a', 'route'],
    'switch': ['show mac', 'show vlan', 'show port', 'vlan 10 IT', 'no vlan 10', 'port 1 access 10', 'port 8 trunk', 'port 8 trunk 10,20', 'port 8 native 1', 'stp on', 'clear mac'],
    router: ['show route', 'show port', 'show arp', 'port 1 ip 10.0.0.1/24', 'port 1 vlan 10 ip 10.0.10.1/24', 'port 1 no ip', 'port 1 down', 'port 1 up', 'route add 10.0.2.0/24 via 10.0.12.2', 'route del 10.0.2.0/24', 'rip on', 'dhcp pool 10.0.0.100 10.0.0.150 gw 10.0.0.1', 'dhcp on', 'ping 10.0.2.10', 'tracert 10.0.2.10', 'clear arp']
  };

  /* Natija: { q: [qatorlar], xato: bool, ses: sessiya (javoblari keyin keladi), oz: sozlama o'zgardimi, tozala: ekranni tozalash } */
  function bajar(sim, d, satr, t) {
    var asl = String(satr || '').trim(), a = asl.split(/\s+/), l = asl.toLowerCase().split(/\s+/), c = l[0], X = Y.xost(d), x, i, p, m;
    function q(s) { return { q: [].concat(s) }; } function xato(k, v) { return { q: [t('x.' + k, v || {})], xato: true }; }
    function soz(k) { return k ? xato(k) : { q: [t('b.ok')], oz: true }; } function notanish() { return { q: [t('b.notanish', { b: asl })], xato: true }; }
    function gwOl(j) { var g = l.indexOf('gw', j); if (g < 0) { g = l.indexOf('gateway', j); } return g < 0 ? null : a[g + 1] || 'x'; }
    if (!asl) { return q([]); }
    if (c === 'help' || c === '?' || c === 'yordam') { return q([t('b.yordam')].concat(YORDAM[d.t].map(function (s) { return '  ' + s; }))); }
    if (c === 'cls') { return { q: [], tozala: true }; }
    if (c === 'clear' && d.t !== 'pc' && d.t !== 'server') { sim.tozala(d, /mac/.test(l[1]) ? 'mac' : /arp/.test(l[1]) ? 'arp' : null); return { q: [t('b.ok')] }; }
    if (c === 'clear') { return { q: [], tozala: true }; }
    if (l[1] === 'help' || l[1] === '?') { return bajar(sim, d, 'help', t); }

    /* ping va traceroute: xost va router */
    if ((c === 'ping' || /^trace(rt|route)$/.test(c)) && d.t !== 'switch') {
      m = a[1]; if (!m) { return xato('manzil-kerak'); } x = Y.ip2n(m) !== null ? Y.n2ip(Y.ip2n(m)) : null;
      if (!x) { i = sim.nomdan(m); if (!i) { return xato('topilmadi', { n: m }); } x = sim.manzil(i); if (!x) { return xato('nishon-ipsiz', { d: i.nom }); } }
      i = l.indexOf('-n'); p = l.indexOf('-i'); m = c === 'ping' ? sim.ping(d.id, x, { n: i > 0 ? Math.max(1, Math.min(20, +l[i + 1] || 4)) : 4, ttl: p > 0 ? Math.max(1, Math.min(255, +l[p + 1] || 64)) : 64 }) : sim.iz(d.id, x);
      return { q: [t(c === 'ping' ? 'b.pingB' : 'b.izB', { ip: x })], ses: m };
    }
    if (c === 'arp' || (c === 'show' && l.indexOf('arp') > 0)) {
      if (l[1] === '-d') { sim.tozala(d, 'arp'); return q(t('b.ok')); } if (d.t === 'switch') { return notanish(); }
      x = Object.keys(d.st.arp); return q(x.length ? jadval([t('u.ip'), 'MAC', t('u.port')], x.map(function (k) { return [k, d.st.arp[k].mac, d.st.arp[k].port + 1]; })) : t('b.bosh'));
    }
    if ((c === 'route' && (!l[1] || l[1] === 'print')) || (c === 'show' && l.indexOf('route') > 0)) {
      if (d.t === 'switch') { return notanish(); } x = sim.jadval(d);
      return q(x.length ? jadval(['', t('u.tarmoq'), t('u.orqali'), t('u.port'), t('u.masofa')], x.map(function (r) { return [r.tur, r.net + '/' + r.p, r.via || t('u.ulangan'), (r.f.port + 1) + (r.f.v ? '.' + r.f.v : ''), r.tur === 'R' ? r.m : '']; })).concat(d.t === 'router' ? [t('b.rtur')] : []) : t('b.bosh'));
    }
    if (c === 'dhcp' && d.c.dhcpd) {
      if (l[1] === 'on' || l[1] === 'off') { return soz(sim.dhcpd(d, { on: l[1] === 'on' })); }
      if (l[1] === 'pool') { return soz(sim.dhcpd(d, { hovuz: { a: a[2], b: a[3], gw: gwOl(4) || '' } })); }
      if (l[1]) { return notanish(); }
      x = d.c.dhcpd; return q(['DHCP: ' + (x.on ? 'on' : 'off')].concat(x.hovuz.map(function (h) { return h.a + ' - ' + h.b + (h.gw ? '  gw ' + h.gw : ''); }), Object.keys(d.st.ijara).map(function (k) { return '  ' + k + '  ' + d.st.ijara[k].ip; })));
    }

    if (X) {
      if (c === 'ipconfig' || c === 'ifconfig' || (c === 'ip' && (!l[1] || l[1] === 'a'))) {
        if (/renew/.test(l[1] || '')) { if (!d.c.dhcp) { return xato('dhcp-ochiq'); } sim.dhcpBoshla(d); return { q: [t('b.dhcpS')], oz: true }; }
        i = sim.interfeyslar(d)[0]; return q(['  MAC        ' + i.mac, '  IPv4       ' + (i.ip || '-'), '  ' + tol(t('u.niqob'), 10) + ' ' + (i.ip ? Y.p2mask(i.p) + '  /' + i.p : '-'), '  ' + tol(t('u.shlyuz'), 10) + ' ' + (i.gw || '-'), '  DHCP       ' + (d.c.dhcp ? 'on' : 'off')]);
      }
      if (c === 'ip' && l[1] === 'dhcp' && d.t === 'pc') { return soz(sim.xostSozla(d, { dhcp: true })); }
      if (c === 'ip') { i = a[1].indexOf('/') > 0 ? a[1] : a[1] + ' ' + (a[2] || ''); m = Y.cidr(i); if (!m) { return xato('cidr'); } x = { ip: m.ip, p: m.p, dhcp: false }; if (gwOl(1) !== null) { x.gw = gwOl(1); } return soz(sim.xostSozla(d, x)); }
      if (c === 'gw' || c === 'gateway') { return soz(sim.xostSozla(d, { gw: a[1] || '' })); }
      return notanish();
    }

    if (d.t === 'switch') {
      if (c === 'show') {
        if (/^mac/.test(l[1])) { x = Object.keys(d.st.mac); return q(x.length ? jadval(['VLAN', 'MAC', t('u.port')], x.map(function (k) { return k.split('|').concat(d.st.mac[k].port + 1); })) : t('b.bosh')); }
        if (/^vlan/.test(l[1])) { return q(jadval(['VLAN', t('u.nom'), t('u.port')], Object.keys(d.c.vlan).map(function (v) { return [v, d.c.vlan[v], d.c.port.map(function (r, j) { return r.m === 'access' && r.v === +v ? j + 1 : 0; }).filter(Boolean).join(',')]; }))); }
        if (/^(port|int|stp|trunk)/.test(l[1] || '')) { return q(jadval([t('u.port'), t('u.holat'), t('u.rejim'), 'VLAN'], d.c.port.map(function (r, j) { return [j + 1, !sim.tirik(d, j) ? '-' : d.st.blok[j] ? 'STP x' : 'up', r.m, r.m === 'access' ? r.v : (r.ruxsat ? r.ruxsat.join(',') : t('u.hammasi')) + ' (native ' + r.nv + ')']; })).concat('STP: ' + (d.c.stp ? 'on' : 'off'))); }
        return notanish();
      }
      if (c === 'vlan') { return soz(sim.vlan(d, +l[1], a.slice(2).join(' '))); } if (c === 'no' && l[1] === 'vlan') { return soz(sim.vlan(d, +l[2], null, true)); }
      if (c === 'stp' && /^(on|off)$/.test(l[1] || '')) { return soz(sim.stp(d, l[1] === 'on')); }
      if (c === 'port') {
        p = port(d, l[1]); if (p < 0) { return xato('port-yoq'); }
        if (l[2] === 'access') { return soz(sim.switchPort(d, p, { m: 'access', v: +(l[3] || 1) })); }
        if (l[2] === 'trunk') { x = vr(l[3]); if (x === undefined) { return xato('vlan-yaroqsiz'); } return soz(sim.switchPort(d, p, { m: 'trunk', ruxsat: x })); }
        if (l[2] === 'native') { return soz(sim.switchPort(d, p, { nv: +l[3] })); }
      }
      return notanish();
    }

    if (d.t === 'router') {
      if (c === 'show' && /^(port|int|ip)/.test(l[1] || '')) { return q(jadval([t('u.port'), t('u.holat'), t('u.ip'), 'VLAN'], [].concat.apply([], d.c.port.map(function (r, j) { var h = !r.up ? 'down' : sim.tirik(d, j) ? 'up' : '-'; return [[j + 1, h, r.ip ? r.ip + '/' + r.p : '-', '']].concat(r.sub.map(function (b) { return [(j + 1) + '.' + b.v, h, b.ip + '/' + b.p, b.v]; })); }))).concat('RIP: ' + (d.c.rip ? 'on' : 'off'))); }
      if (c === 'rip' && /^(on|off)$/.test(l[1] || '')) { return soz(sim.rip(d, l[1] === 'on')); }
      if (c === 'route') {
        m = String(a[2] || ''); i = l.indexOf('via'); x = m.indexOf('/') > 0 ? m.split('/') : [m, a[3]]; if (m === 'default') { x = ['0.0.0.0', '0']; } p = Y.mask2p(x[1]);
        if (Y.ip2n(x[0]) === null || p === null) { return xato('yol-yaroqsiz'); }
        if (l[1] === 'add') { return soz(sim.yolQosh(d, x[0], p, i > 0 ? a[i + 1] : '')); } if (l[1] === 'del') { return soz(sim.yolOchir(d, x[0], p, i > 0 ? a[i + 1] : null)); }
      }
      if (c === 'port') {
        p = port(d, l[1]); if (p < 0) { return xato('port-yoq'); }
        if (l[2] === 'up' || l[2] === 'down') { return soz(sim.routerPort(d, p, { up: l[2] === 'up' })); }
        if (l[2] === 'no' && l[3] === 'ip') { return soz(sim.routerPort(d, p, { ip: '' })); }
        x = null; i = 2; if (l[2] === 'vlan') { x = +l[3]; i = 4; if (l[4] === 'no') { return soz(sim.routerPort(d, p, { ip: '' }, x)); } }
        if (l[i] === 'ip') { m = Y.cidr(a[i + 1] && a[i + 1].indexOf('/') > 0 ? a[i + 1] : a.slice(i + 1, i + 3).join(' ')); if (!m) { return xato('cidr'); } return soz(sim.routerPort(d, p, { ip: m.ip, p: m.p }, x)); }
      }
    }
    return notanish();
  }

  /* Ping yoki traceroute natijasining bitta qatori */
  function sesQator(s, r, t) {
    if (s.tur === 'iz') { return tol(r.seq, 4) + (r.x === 'vaqt' ? '*' : tol(r.ms + ' ms', 9) + (r.dan || '')) + (r.x && r.x !== 'ttl' && r.x !== 'vaqt' ? '  ' + t('n.' + r.x, { ip: s.dst }) : ''); }
    return r.ok ? t('b.javob', { ip: r.dan, ms: r.ms, ttl: r.ttl }) : r.x === 'vaqt' ? t('b.vaqt') : (r.dan && !r.oz ? r.dan + ': ' : '') + t('n.' + (r.x === 'ttl' ? 'ttl-tugadi' : r.x), { ip: s.dst });
  }
  function sesYakun(s, t) { var ok = s.natija.filter(function (r) { return r.ok; }).length; return s.tur === 'iz' ? t(ok ? 'b.izT' : 'b.izU') : t('b.yakun', { y: s.natija.length, q: ok, f: Math.round(100 * (s.natija.length - ok) / Math.max(1, s.natija.length)) }); }
  return { bajar: bajar, sesQator: sesQator, sesYakun: sesYakun, YORDAM: YORDAM };
});
