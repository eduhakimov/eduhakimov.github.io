/* Dissertatsiya hisobi: natija -> hujjat bloklari. Matn qolipi o'zimizniki, neytral; barcha son va xulosa hisob.js dan.
   Blok: {t:'h'|'p'|'f'|'jad'|'rasm'}; matn ichida $...$ formula. */
(function (G) {
  'use strict';
  var TH = G.TH, H = TH.H, A = TH.A, N = H.N, YOQ = H.YOQ, GN = ['Tajriba guruhi', 'Nazorat guruhi'];
  function v(x) { return H.bor(x) ? String(x) : YOQ; }
  /* jadval kataklarida ham tutuq belgisi matndagidek bo'lsin */
  function tt(Q) { return Q.map(function (q) { return q.map(function (c) { return typeof c === 'string' ? TH.tutuq(c) : Object.assign({}, c, { t: TH.tutuq(c.t) }); }); }); }
  function pz(p) { return 'p ' + A.pson(p, .05); }
  function bloklar(R) {
    var st = R.st, b = [], bl = H.kes(st.bolim) || '3.2', jn = 0, rn = 0, kim = H.kes(st.kim) || 'respondent', met = H.kes(st.metodika), mav = H.kes(st.mavzu), M = R.M, Q = R.Q, n = R.n, J = R.J, s1 = R.bosq[0], s2 = R.bosq[1];
    function p(s) { b.push({ t: 'p', s: TH.tutuq(s) }); } function h(s, d) { b.push({ t: 'h', s: TH.tutuq(s), d: d || 1 }); } function f() { [].forEach.call(arguments, function (s) { b.push({ t: 'f', s: s }); }); }
    function jr(k) { return bl + '.' + (jn + (k || 1)) + '-jadval'; }
    function jad(nom, bosh, qat, en, o) { o = o || {}; var dq = 0; if (o.kich) qat = qat.map(function (q) { return q.map(function (c) { if (c !== YOQ) return c; dq = 1; return '—'; }); }); if (dq) o.izoh = TH.tutuq("Chiziqcha: ma'lumot yo'q."); jn++; b.push(Object.assign({ t: 'jad', raq: bl + '.' + jn + '-jadval', nom: TH.tutuq(nom), bosh: tt(bosh), qator: tt(qat), en: en, chap: [0], jami: 0 }, o || {})); }
    function rasm(k, nom) { rn++; b.push({ t: 'rasm', k: k, raq: bl + '.' + rn + '-rasm', nom: TH.tutuq(nom) }); }
    h(bl + '. Tajriba-sinov natijalarining statistik tahlili');
    p((mav ? '«' + mav + '» mavzusidagi tadqiqotda' : 'Tadqiqotda') + ' ishlab chiqilgan ' + (met ? '«' + met + '» samaradorligini' : 'metodikaning samaradorligini') + " tekshirish uchun tajriba-sinov ishlari o'tkazildi." + (M.length ? ' Unda ' + M.length + ' ta muassasa' + (n[0] !== null && n[1] !== null ? ' va ' + (n[0] + n[1]) + ' nafar ' + kim + ' ishtirok etdi: tajriba guruhida ' + n[0] + ', nazorat guruhida ' + n[1] + ' nafar' : ' ishtirok etdi') + ' (' + jr() + ').' : ''));
    /* 1: obyektlar */
    if (M.length) {
      var qt = [], gb = M.every(function (m) { return m.qt.every(function (z) { return z.g === null; }); });
      M.forEach(function (m, i) { m.qt.forEach(function (z, j) { var r = j ? [] : [{ t: String(i + 1), rs: m.qt.length }, { t: m.nom + (m.qis !== m.nom ? ' (' + m.qis + ')' : ''), rs: m.qt.length }]; /* bo'sh yo'nalish: oldingi qatordagining davomi */
        if (!j || z.yon) { var ry = 1; while (m.qt[j + ry] && !m.qt[j + ry].yon) ry++; r.push(ry > 1 ? { t: z.yon || '—', rs: ry } : z.yon || '—'); } r.push(z.kurs || '—'); if (!gb) r.push(v(z.g)); r.push(v(z.n[0]), v(z.n[1]), z.n.every(H.bor) ? String(z.n[0] + z.n[1]) : YOQ); qt.push(r); }); });
      qt.push([{ t: 'Jami', cs: 4 }].concat(gb ? [] : [v(R.gur)], [v(n[0]), v(n[1]), n.every(H.bor) ? String(n[0] + n[1]) : YOQ]));
      jad('Tajriba-sinov obyektlari', [[{ t: '№', rs: 2 }, { t: 'Muassasa', rs: 2 }, { t: "Yo'nalish", rs: 2 }, { t: 'Kurs', rs: 2 }].concat(gb ? [] : [{ t: 'Guruhlar soni', rs: 2 }], [{ t: H.bir(kim) + 'lar soni', cs: 3 }]), ['Tajriba', 'Nazorat', 'Jami']], qt, gb ? [.5, 3.2, 2, 1, 1.1, 1.1, 1] : [.5, 2.7, 1.8, 1, 1.35, 1.1, 1.15, .9], { chap: [1, 2], jami: 1 });
    }
    var B3 = [[{ t: 'Yuqori', cs: 2 }, { t: "O'rta", cs: 2 }, { t: 'Quyi', cs: 2 }, { t: 'Yuqori', cs: 2 }, { t: "O'rta", cs: 2 }, { t: 'Quyi', cs: 2 }], 't.a. t.s. t.a. t.s. t.a. t.s. t.a. t.s. t.a. t.s. t.a. t.s.'.split(' ')], E12 = [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1];
    if (R.xom && !R.xom.xato) p('Har bir ' + kim + ' bahosi ' + N(A.katak(st.yu), 0 + (A.katak(st.yu) % 1 ? 1 : 0)) + " va undan yuqori bo'lsa yuqori, " + N(A.katak(st.or), A.katak(st.or) % 1 ? 1 : 0) + " va undan yuqori bo'lsa o'rta, undan past bo'lsa quyi darajaga kiritildi. Umumiy daraja barcha mezonlar bo'yicha o'rtacha bahodan aniqlandi." + (R.xom.chala ? ' Bahosi to\'liq bo\'lmagan ' + R.xom.chala + ' nafar ' + kim + ' tahlilga kiritilmadi.' : ''));
    /* 2: mezonlar */
    if (Q.length) {
      p('Natijalar ' + Q.length + ' ta mezon' + (Q.every(function (m) { return m.nom; }) ? ' (' + Q.map(function (m) { return m.nom.toLowerCase(); }).join(', ') + ')' : '') + " bo'yicha yuqori, o'rta va quyi darajalarda baholandi. O'lchov ikki marta, tajriba avvalida (t.a.) va tajriba so'ngida (t.s.) o'tkazildi (" + jr() + ').');
      var um = R.xom && R.xom.umum ? R.xom.umum : null;
      jad("Mezonlar bo'yicha natijalar", [[{ t: '№', rs: 3 }, { t: 'Mezonlar', rs: 3 }, { t: 'Tajriba guruhi' + (n[0] !== null ? ' (' + n[0] + ' nafar)' : ''), cs: 6 }, { t: 'Nazorat guruhi' + (n[1] !== null ? ' (' + n[1] + ' nafar)' : ''), cs: 6 }]].concat(B3), Q.map(function (m, i) { return [String(i + 1), m.nom || '—'].concat(m.k.map(v)); }).concat([[{ t: um ? 'Umumiy daraja' : "Mezonlar o'rtachasi", cs: 2 }].concat(um ? um.map(String) : R.O.map(function (x) { return x === null ? YOQ : A.butun(x); }))]), [.6, 3.6].concat(E12), { chap: [1], kich: 1, jami: 1 });
    }
    /* 3: muassasalar kesimi */
    if (M.length) {
      p('Shu natijalar muassasalar kesimida ' + jr() + 'da keltirilgan.');
      jad('Muassasalar kesimidagi natijalar', [[{ t: 'Muassasa', rs: 3 }, { t: 'n', rs: 3 }, { t: 'Tajriba guruhlari', cs: 6 }, { t: 'm', rs: 3 }, { t: 'Nazorat guruhlari', cs: 6 }]].concat(B3), M.map(function (m) { return [m.qis, v(m.n[0])].concat(m.k.slice(0, 6).map(v), [v(m.n[1])], m.k.slice(6).map(v)); }).concat([['Jami', v(n[0])].concat(J.slice(0, 6).map(v), [v(n[1])], J.slice(6).map(v))]), [2.6, 1.1].concat(E12.slice(6), [1.1], E12.slice(6)), { kich: 1, jami: 1 });
    }
    function solish(s) {
      var q = []; [0, 1].forEach(function (g) { M.forEach(function (m, i) { var a = H.ol(m.k, g, s), y = a.every(H.bor) ? a[0] + a[1] + a[2] : null; q.push((i ? [] : [{ t: GN[g], rs: M.length + 1 }]).concat([m.nom], a.map(v), [v(y)])); }); var t = H.ol(J, g, s); q.push([{ t: 'Jami', q: 1 }].concat(t.map(function (x) { return { t: v(x), q: 1 }; }), [{ t: v(t.every(H.bor) ? t[0] + t[1] + t[2] : null), q: 1 }])); });
      jad('Tajriba ' + (s ? "so'ngidagi" : 'avvalidagi') + ' natijalar, muassasalar kesimida', [['Guruh', 'Muassasa', 'Yuqori', "O'rta", 'Quyi', 'Jami']], q, [1.5, 3.8, 1, 1, 1, 1], { chap: [0, 1] });
    }
    function ulush(s, z) {
      jad('Tajriba ' + (s ? "so'ngidagi" : 'avvalidagi') + ' natijalar (son va foizda)', [[{ t: 'Guruhlar', rs: 2 }, { t: 'Soni', rs: 2 }, { t: 'Darajalar', cs: 3 }], ['yuqori', "o'rta", 'quyi']], [z.x, z.y].map(function (g, i) { return [[{ t: GN[i], rs: 2 }, { t: String(g.n), rs: 2 }].concat(g.a.map(String)), g.a.map(function (a) { return H.foiz(a, g.n); })]; }).reduce(function (a, c) { return a.concat(c); }, []), [2.2, 1, 1.4, 1.4, 1.4]);
    }
    function L(x, d) { return N(x, d === undefined ? 3 : d); }
    function qator(z) {
      p("Yuqori darajaga 3, o'rta darajaga 2, quyi darajaga 1 ball berilib, tajriba guruhi uchun $X_i$, nazorat guruhi uchun $Y_j$ variatsion qatorlari tuzildi. Tanlanmalar hajmi $n=" + z.x.n + '$ va $m=' + z.y.n + '$:');
      f('X_i: 3; 2; 1 \\quad n_i: ' + z.x.a.join('; ') + ' \\quad n=\\sum_{i=1}^{3}n_i=' + z.x.n, 'Y_j: 3; 2; 1 \\quad m_j: ' + z.y.a.join('; ') + ' \\quad m=\\sum_{j=1}^{3}m_j=' + z.y.n);
      p('Nisbiy chastotalar:'); f('p_i=\\frac{n_i}{n}: ' + z.x.p.map(function (q) { return L(q); }).join('; ') + ' \\quad q_j=\\frac{m_j}{m}: ' + z.y.p.map(function (q) { return L(q); }).join('; '));
      p("O'rtacha ko'rsatkichlar va ularning eng yuqori ballga nisbatan foizi:");
      [['X', 'p_i X_i', 'i', z.x], ['Y', 'q_j Y_j', 'j', z.y]].forEach(function (a) { var g = a[3]; f('\\bar{' + a[0] + '}=\\sum_{' + a[2] + '=1}^{3}' + a[1] + '=' + g.p.map(function (q, i) { return L(q) + '\\cdot ' + (3 - i); }).join('+') + '\\approx ' + L(g.X), '\\bar{' + a[0] + '}_{\\text{%}}=\\frac{' + L(g.X) + '\\cdot 100\\text{%}}{3}\\approx ' + N(g.f, 1) + '\\text{%}'); });
    }
    function disp(z) {
      p("Tanlanma dispersiyalari va o'rtacha kvadratik chetlanishlar:");
      [['X', 'p_i X_i', z.x], ['Y', 'q_j Y_j', z.y]].forEach(function (a) { var g = a[2], i = a[0] === 'X' ? 'i' : 'j'; f('S_{' + a[0] + '}^2=\\sum_{' + i + '=1}^{3}' + a[1] + '^2-\\bar{' + a[0] + '}^2=' + g.p.map(function (q, k) { return L(q) + '\\cdot ' + [9, 4, 1][k]; }).join('+') + '-' + L(g.X) + '^2\\approx ' + L(g.D), 'S_{' + a[0] + '}=\\sqrt{' + L(g.D) + '}\\approx ' + L(g.S)); });
    }
    function styud(z) {
      if (z.T === null) { p("Har ikki guruhda barcha natijalar bir xil darajada, tarqoqlik nolga teng. Shu sababli Styudent mezonini hisoblab bo'lmaydi."); return; }
      p("O'rtacha ko'rsatkichlar tengligi haqidagi $H_0$ gipoteza Styudent mezoni bilan tekshirildi:");
      f('T=\\frac{\\bar{X}-\\bar{Y}}{\\sqrt{\\frac{S_X^2}{n}+\\frac{S_Y^2}{m}}}=\\frac{' + L(z.x.X) + '-' + L(z.y.X) + '}{\\sqrt{\\frac{' + L(z.x.D) + '}{' + z.x.n + '}+\\frac{' + L(z.y.D) + '}{' + z.y.n + '}}}\\approx ' + L(z.T), 'r=n+m-2=' + z.x.n + '+' + z.y.n + '-2=' + z.r, 't_{\\text{kr}}(0,05; ' + z.r + ')\\approx ' + L(z.tk));
      f('|T|=' + L(Math.abs(z.T)) + (z.ta ? ' > ' : ' \\le ') + L(z.tk) + '=t_{\\text{kr}}');
      p(z.ta ? "Hisoblangan qiymat kritik qiymatdan katta (" + pz(z.pt) + "), $H_0$ gipoteza rad etiladi: o'rtacha ko'rsatkichlar farqi 0,05 darajada statistik ahamiyatli." : 'Hisoblangan qiymat kritik qiymatdan katta emas (' + pz(z.pt) + "), $H_0$ gipotezani rad etishga asos yo'q: o'rtacha ko'rsatkichlar farqi 0,05 darajada statistik ahamiyatli emas.");
    }
    function pirson(z, jadv) {
      if (z.q === null) { p("Barcha natijalar bitta darajada, Pirson mezonini hisoblab bo'lmaydi."); return; }
      p('Darajalar taqsimotining bir xilligi Pirsonning $\\chi^2$ mezoni bilan tekshirildi' + (jadv ? ' (' + jr() + ')' : '') + ':');
      if (jadv) jad('Pirson mezonini hisoblash uchun sonlar', [[{ t: 'Guruhlar', rs: 2 }, { t: 'Ballar', cs: 3 }, { t: 'Jami', rs: 2 }], ['3', '2', '1']], [z.x, z.y].map(function (g, i) { return [GN[i]].concat(g.a.map(String), [String(g.n)]); }), [2.2, 1, 1, 1, 1]);
      var had = []; z.x.a.forEach(function (a, i) { var c = z.y.a[i]; if (a + c) had.push('\\frac{(' + a + '\\cdot ' + z.y.n + '-' + c + '\\cdot ' + z.x.n + ')^2}{' + a + '+' + c + '}'); });
      f('\\chi^2=\\frac{1}{n\\cdot m}\\sum_{i=1}^{3}\\frac{(n_i m-m_i n)^2}{n_i+m_i}', '\\chi^2=\\frac{1}{' + z.x.n + '\\cdot ' + z.y.n + '}\\qavs{' + had.join('+') + '}\\approx ' + L(z.q), 'k=(2-1)\\cdot (' + (z.k + 1) + '-1)=' + z.k + ' \\quad \\chi_{\\text{kr}}^2(0,05; ' + z.k + ')\\approx ' + N(z.qk, 2), '\\chi^2=' + L(z.q) + (z.qa ? ' > ' : ' \\le ') + N(z.qk, 2) + '=\\chi_{\\text{kr}}^2');
      p(z.qa ? 'Hisoblangan qiymat kritik qiymatdan katta (' + pz(z.pq) + '), guruhlarda darajalar taqsimoti 0,05 darajada statistik ahamiyatli farq qiladi.' : 'Hisoblangan qiymat kritik qiymatdan katta emas (' + pz(z.pq) + '), guruhlarda darajalar taqsimoti 0,05 darajada statistik ahamiyatli farq qilmaydi.');
      if (z.mk < 5) p('Kutilgan sonlarning eng kichigi ' + N(z.mk, 1) + " ga teng, ya'ni 5 dan kichik. Shuning uchun $\\chi^2$ natijasi taxminiy hisoblanadi.");
    }
    function farqGap(z, s) { var d = z.x.f - z.y.f, m = Math.abs(d); return "Tajriba " + (s ? "so'ngida" : 'avvalida') + " o'rtacha ko'rsatkich tajriba guruhida " + N(z.x.f, 1) + '%, nazorat guruhida ' + N(z.y.f, 1) + '%. ' + (m < .05 ? 'Farq deyarli yo\'q.' : 'Farq ' + N(m, 1) + ' foiz birlik, ' + (d > 0 ? 'tajriba' : 'nazorat') + ' guruhi foydasiga.'); }
    /* 4, 5: tajriba avvali */
    h('Tajriba avvalidagi holat', 2);
    if (s1) { p('Tajriba avvalidagi natijalar ' + jr() + ' va ' + jr(2) + "da jamlandi, darajalar ulushi " + bl + '.' + (rn + 1) + '-rasmda ko\'rsatilgan.'); solish(0); ulush(0, s1); rasm('avval', 'Tajriba avvalida darajalar ulushi'); qator(s1); p(farqGap(s1, 0)); disp(s1); styud(s1); pirson(s1, false); }
    else p("Tajriba avvalidagi ma'lumot to'liq kiritilmagan. Bu bosqich uchun hisob bajarilmadi va guruhlarning boshlang'ich tengligi tekshirilmadi.");
    /* 6-9: tajriba so'ngi */
    h("Tajriba so'ngidagi natijalar", 2);
    if (!s2) { p("Tajriba so'ngidagi ma'lumot to'liq kiritilmagan, shuning uchun hisob bajarilmadi."); return b; }
    p("Tajriba so'ngidagi natijalar " + jr() + ' va ' + jr(2) + "da jamlandi, darajalar ulushi " + bl + '.' + (rn + 1) + '-rasmda ko\'rsatilgan.'); solish(1); ulush(1, s2); rasm('song', "Tajriba so'ngida darajalar ulushi"); qator(s2); p(farqGap(s2, 1)); disp(s2);
    p("O'rtacha qiymatlarning aniqligi variatsiya koeffitsienti bilan baholandi. Bu yerda u o'rtacha qiymatning nisbiy xatosini bildiradi:");
    f('C_X=\\frac{S_X\\cdot 100\\text{%}}{\\sqrt{n}\\cdot \\bar{X}}=\\frac{' + L(s2.x.S) + '\\cdot 100\\text{%}}{\\sqrt{' + s2.x.n + '}\\cdot ' + L(s2.x.X) + '}\\approx ' + L(s2.x.C) + '\\text{%}', 'C_Y=\\frac{S_Y\\cdot 100\\text{%}}{\\sqrt{m}\\cdot \\bar{Y}}=\\frac{' + L(s2.y.S) + '\\cdot 100\\text{%}}{\\sqrt{' + s2.y.n + '}\\cdot ' + L(s2.y.X) + '}\\approx ' + L(s2.y.C) + '\\text{%}');
    var ck = [s2.x.C, s2.y.C].filter(function (c) { return c > 5; }).length; p(ck ? (ck === 2 ? "Har ikki ko'rsatkich" : (s2.x.C > 5 ? 'Tajriba' : 'Nazorat') + " guruhidagi ko'rsatkich") + " 5% chegaradan katta, ya'ni o'rtacha qiymatni aniqroq baholash uchun tanlanma hajmi yetarli emas." : "Har ikki ko'rsatkich 5% chegaradan oshmaydi.");
    styud(s2); pirson(s2, true);
    h("Ishonchli oraliqlar va sifat ko'rsatkichlari", 2);
    p("O'rtacha ko'rsatkichlarning 95% ishonchli chetlanishlari $t_{\\gamma}=1,96$ qiymatida hisoblandi:");
    f('\\Delta_X=t_{\\gamma}\\cdot \\frac{S_X}{\\sqrt{n}}=1,96\\cdot \\frac{' + L(s2.x.S) + '}{\\sqrt{' + s2.x.n + '}}\\approx ' + L(s2.x.d), '\\Delta_Y=t_{\\gamma}\\cdot \\frac{S_Y}{\\sqrt{m}}=1,96\\cdot \\frac{' + L(s2.y.S) + '}{\\sqrt{' + s2.y.n + '}}\\approx ' + L(s2.y.d), L(s2.xo[0]) + '\\le a_X\\le ' + L(s2.xo[1]) + ' \\quad ' + L(s2.yo[0]) + '\\le a_Y\\le ' + L(s2.yo[1]));
    p(s2.kesish ? "Bu oraliqlar o'zaro kesishadi (" + bl + '.' + (rn + 1) + '-rasm).' + (s2.ta ? " Oraliqlar qisman kesishganda ham o'rtachalar farqi ahamiyatli bo'lishi mumkin, qaror Styudent mezoni bo'yicha qabul qilinadi." : '') : "Bu oraliqlar o'zaro kesishmaydi (" + bl + '.' + (rn + 1) + '-rasm): ' + (s2.farq > 0 ? 'tajriba' : 'nazorat') + ' guruhi oralig\'i to\'liq yuqorida joylashgan.');
    rasm('oraliq', "O'rtacha ko'rsatkichlarning 95% ishonchli oraliqlari");
    p("Hisoblangan ko'rsatkichlar " + jr() + 'da jamlandi.');
    jad("Tajriba so'ngidagi statistik ko'rsatkichlar", [['$\\bar{X}$', '$\\bar{Y}$', '$S_X^2$', '$S_Y^2$', '$C_X$, %', '$C_Y$, %', '$T$', '$r$', '$\\chi^2$', '$\\Delta_X$', '$\\Delta_Y$']], [[L(s2.x.X), L(s2.y.X), L(s2.x.D), L(s2.y.D), L(s2.x.C), L(s2.y.C), L(s2.T), String(s2.r), L(s2.q), L(s2.x.d), L(s2.y.d)]], [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1], { chap: [], kich: 1 });
    p("Shu qiymatlardan o'qitish samaradorligi $K_{\\text{s}}$ va bilish darajasi $K_{\\text{b}}$ ko'rsatkichlari topildi:");
    f('K_{\\text{s}}=\\frac{\\bar{X}-\\Delta_X}{\\bar{Y}+\\Delta_Y}=\\frac{' + L(s2.x.X) + '-' + L(s2.x.d) + '}{' + L(s2.y.X) + '+' + L(s2.y.d) + '}\\approx ' + L(s2.sam), 'K_{\\text{b}}=(\\bar{X}-\\Delta_X)-(\\bar{Y}-\\Delta_Y)=' + L(s2.xo[0]) + '-' + (s2.yo[0] < 0 ? '(' + L(s2.yo[0]) + ')' : L(s2.yo[0])) + '\\approx ' + L(s2.bil));
    p(s2.sam > 1 ? "Samaradorlik ko'rsatkichi birdan katta: tajriba guruhi oralig'ining quyi chegarasi ham nazorat guruhi oralig'ining yuqori chegarasidan baland." : "Samaradorlik ko'rsatkichi birdan katta emas: tajriba guruhi oralig'ining quyi chegarasi nazorat guruhi oralig'ining yuqori chegarasidan baland emas, ya'ni ustunlik bu ko'rsatkich bo'yicha tasdiqlanmadi.");
    p(s2.bil > 0 ? "Bilish darajasi ko'rsatkichi noldan katta: tajriba guruhining quyi chegarasi nazorat guruhinikidan yuqori." : "Bilish darajasi ko'rsatkichi noldan katta emas: tajriba guruhining quyi chegarasi nazorat guruhinikidan yuqori emas.");
    h('Xulosa', 2); H.xulosa(R).forEach(p);
    b.push({ t: 'izoh', s: TH.tutuq("Izoh. Formulalarda yaxlitlangan sonlar yozilgan, hisobning o'zi to'liq aniqlikda bajarilgan.") });
    return b;
  }
  TH.B = bloklar;
})(typeof window !== 'undefined' ? window : globalThis);
