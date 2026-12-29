/* Hujjat ustasi: CV dizaynlari. Ma'lumot bitta (rezyume maydonlari), dizayn = shu ma'lumotdan model yasovchi funksiya.
   Yangi dizayn: DIZAYN ga bitta yozuv (nom, izoh, kasb belgilari, rasm, ustun, standart rang va shrift, tuz).
   Yozuvlar oddiy abzas va jadvalda, matn qutisi yo'q: Word'da tahrirlanadi. Rangli fon kolontitulda turadi (docx.js, fon).
   'a' = foydalanuvchining o'zi tuzatgan qolip (katalog.js), u o'zgartirilmaydi. DOM yo'q, Node'da ham ishlaydi. */
(function (G) {
  'use strict';
  const HU = G.HU, T = HU.til, I = HU.ich, K = HU.kat, bilan = I.bilan, { m, uzun, kun, royxat, ODAT } = K;
  const sh = HU.SHABLON.find(s => s.id === 'rezyume'), ASL = sh.tuz;

  /* ---------- ranglar: a to'q, b urg'u, c och tus. b oq qog'ozda kamida 4,5:1 kontrast beradi ---------- */
  const RANG = { kok: ["Ko'k", '17324D', '2B6CA3', 'E6EFF7'], yashil: ["Yashil", '17402F', '2E7D5B', 'E4F1EB'], olcha: ["Olcha", '54172A', 'A63A50', 'F8E9EC'], grafit: ["Grafit", '22262B', '59616C', 'EDEFF1'], binafsha: ["Binafsha", '2E2459', '6450B8', 'EDEAF8'], zarhal: ["Zarhal", '4A3212', '94600F', 'F7EFDF'] };
  const SHRIFT = { kal: ['Calibri', 'Calibri', 'Calibri'], cam: ['Cambria va Calibri', 'Cambria', 'Calibri'], geo: ['Georgia', 'Georgia', 'Georgia'], seg: ['Segoe UI', 'Segoe UI', 'Segoe UI'], ari: ['Arial', 'Arial', 'Arial'] };
  const KOR = { Calibri: 1, Cambria: .96, Georgia: .89, 'Segoe UI': .9, Arial: .91, Consolas: .84 }, MATN = '23272D', XIRA = '58616B';
  /* sig'dirish pog'onalari: [shrift, oraliq] */
  const ZICH = { k2: [1.07, 1.55], k1: [1.03, 1.28], 0: [1, 1], 1: [.97, .84], 2: [.94, .7], 3: [.91, .56], 4: [.88, .44] }, POGONA = ['k2', 'k1', 0, 1, 2, 3, 4];

  const NOM = {
    uz: { ozi: "O'zim haqimda", ish: "Ish tajribasi", talim: "Ta'lim", loyiha: "Loyihalar", nashr: "Nashrlar", sert: "Sertifikat va kurslar", yutuq: "Yutuqlar", konikma: "Ko'nikmalar", taklif: "Nima ish qila olaman", til: "Tillar", dastur: "Dasturlar", qiziqish: "Qiziqishlar", tavsiya: "Tavsiya beruvchilar", shaxsiy: "Shaxsiy ma'lumot", aloqa: "Aloqa", natija: "Asosiy natijalar", tug: "Tug'ilgan sana", millat: "Millati", kasb: "Mutaxassislik", ism: "Ism, familiya" },
    en: { ozi: "Profile", ish: "Experience", talim: "Education", loyiha: "Projects", nashr: "Publications", sert: "Certifications", yutuq: "Achievements", konikma: "Skills", taklif: "What I offer", til: "Languages", dastur: "Software", qiziqish: "Interests", tavsiya: "References", shaxsiy: "Personal details", aloqa: "Contact", natija: "Key results", tug: "Date of birth", millat: "Nationality", kasb: "Profession", ism: "Name" },
    ru: { ozi: "О себе", ish: "Опыт работы", talim: "Образование", loyiha: "Проекты", nashr: "Публикации", sert: "Сертификаты и курсы", yutuq: "Достижения", konikma: "Навыки", taklif: "Чем буду полезен", til: "Языки", dastur: "Программы", qiziqish: "Интересы", tavsiya: "Рекомендатели", shaxsiy: "Личные данные", aloqa: "Контакты", natija: "Ключевые результаты", tug: "Дата рождения", millat: "Национальность", kasb: "Специальность", ism: "Имя, фамилия" }
  };
  /* bo'lim -> formadagi qism */
  const QISM = { ozi: 'haqida', taklif: 'haqida', ish: 'ish', talim: 'oqish', sert: 'oqish', konikma: 'bilim', dastur: 'bilim', til: 'bilim', loyiha: 'qoshimcha', nashr: 'qoshimcha', yutuq: 'qoshimcha', qiziqish: 'qoshimcha', tavsiya: 'qoshimcha', shaxsiy: 'kimdan' };
  const MANBA = { ish: 'ishlagan', talim: 'oqigan', loyiha: 'loyiha', nashr: 'nashr', sert: 'sertifikat', yutuq: 'yutuq', konikma: 'konikma', til: 'tillar', dastur: 'dastur', qiziqish: 'qiziqish', tavsiya: 'tavsiya' };
  const TARTIB = ['ozi', 'ish', 'talim', 'konikma', 'loyiha', 'sert', 'yutuq', 'nashr', 'dastur', 'til', 'taklif', 'qiziqish', 'tavsiya'];
  const QOSH = ['loyiha', 'nashr', 'sert', 'qiziqish', 'tavsiya', 'taklif'];   /* bo'sh shablonda faqat dizayn so'rasa ko'rinadi */

  /* ---------- ma'lumot ---------- */
  const sof = s => String(s || '').replace(/[\ue000\ue001]/g, ''), joymi = s => /[\ue000\ue001]/.test(s || '');
  const tikla = x => /\ue001/.test(x) && !/\ue000/.test(x) ? '\ue000' + x : /\ue000[^\ue001]*$/.test(x) ? x + '\ue001' : x;
  /* "Lavozim, Joy": ilova orasiga U+2060 qo'yadi (lavozimning o'zida vergul bo'lsa ham to'g'ri ajraladi), eski qoralamada birinchi vergul */
  const juft = s => { const i = s.indexOf(',\u2060 '), j = i >= 0 ? i : s.indexOf(', '); return j < 0 ? [s, ''] : [s.slice(0, j), s.slice(j + (i >= 0 ? 3 : 2))].map(x => tikla(T.uchsiz(x))); };
  const bolak = s => { const q = String(s).split(';'), a = q.slice(0, 2).map(x => tikla(T.uchsiz(x))); a[1] = a[1] || ''; a[2] = q.slice(2).join(';').split('\n').map(x => tikla(T.uchsiz(x))).filter(Boolean); return a; };
  const nuqtali = s => T.joy(s) || !s ? s : String(s).split('-').reverse().join('.');
  const ismFam = s => { const j = joymi(s), w = T.toza(sof(s)).split(' '), x = j && w[0].slice(-1) === ',' ? 'Ism Familiya' : w.length > 1 ? w[1] + ' ' + w[0] : w[0]; return j ? '\ue000' + x + '\ue001' : x; };
  function malumot(d, D) {
    const C = { d, rasm: d.rasm, ism: ismFam(d.fish), kasb: T.uchsiz(d.kasb), aloqa: [d.telefon, d.email, d.shahar, d.havola].map(T.uchsiz).filter(Boolean), ozi: d.ozi && T.gap(d.ozi), taklif: d.taklif && T.gap(d.taklif) };
    C.bosh = sof(C.ism).split(' ').slice(0, 2).map(x => (/^(Sh|Ch|[OG]\u2018)/.exec(x) || [x.charAt(0)])[0]).join('');
    const ent = L => (L || []).map(x => { const q = bolak(x), j = juft(q[0]); return { band: T.bosh(j[0]), joy: j[1], davr: q[1], izoh: q[2] }; });
    C.ish = ent(d.ishlagan); C.loyiha = ent(d.loyiha); C.sert = (d.sertifikat || []).map(x => { const q = bolak(x); return { band: q[0], davr: q[1], izoh: [] }; });
    C.talim = (d.oqigan || []).map(x => { const q = bolak(x); return { band: q[0], joy: q[2].join('; '), davr: q[1], izoh: [] }; });
    C.konikma = (d.konikma || []).map(x => { const q = String(x).split(';').map(y => tikla(T.uchsiz(y))); return { nom: q[0], izoh: q.slice(1).filter(Boolean).join('; ') }; });
    C.tavsiya = (d.tavsiya || []).map(x => { const q = String(x).split(';').map(y => tikla(T.uchsiz(y))); return { nom: q[0], izoh: q.slice(1).filter(Boolean).join('; ') }; });
    ['nashr', 'yutuq', 'qiziqish', 'dastur'].forEach(k => { C[k] = (d[k] || []).slice(); }); C.til = (d.tillar || []).slice();
    const L = NOM[(d._ || {}).til || D.til || 'uz'];
    C.shaxsiy = [d.tugilgan && L.tug + ': ' + nuqtali(d.tugilgan), d.millat && L.millat + ': ' + T.past(T.uchsiz(d.millat))].filter(Boolean);
    return C;
  }

  /* ---------- asboblar ---------- */
  function asbob(D, d) {
    const s = d._ || {}, r = RANG[s.rang] || RANG[D.rang], f = SHRIFT[D.shrift.includes(s.shrift) ? s.shrift : D.shrift[0]], z = ZICH[s.z || 0], U = {};
    const X = { D, C: malumot(d, D), L: NOM[s.til || D.til || 'uz'], R: { a: r[1], b: r[2], c: r[3] }, f1: f[1], f2: f[2], z: z[1], zs: z[0], U };
    const pt = n => Math.round(n * z[1] * 2) / 2;
    X.st = (id, nom, kg, o) => { o = o || {}; const font = o.font || f[2]; U[id] = bilan({ nom: 'CV: ' + nom, font, rang: MATN, oraliq: 1.06 }, o); U[id].kg = Math.round(kg * KOR[font] * (kg > 16 ? 1 : z[0]) * 2) / 2; U[id].oldin = pt(o.oldin || 0); U[id].keyin = pt(o.keyin || 0); };
    /* ism: uzun bo'lsa o'zi kichrayadi */
    X.ismKg = (kg, en, qator) => { const n = sof(X.C.ism).length, w = Math.max(...sof(X.C.ism).split(' ').map(x => x.length)), q = qator || 1; return Math.max(15, Math.min(kg, en * 28.35 / (Math.max(n / q, w) * .6), kg)); };
    X.st('KMatn', 'matn', 10.5, { keyin: 3 });
    X.st('KNuqta', "ro'yxat", 10.5, { keyin: 1.5, raqam: 5, chap: .42, birinchi: -.42 });
    X.st('KNashr', 'nashr', 10.5, { keyin: 3, raqam: 2, chap: .7, birinchi: -.7 });
    X.st('KBand', 'band nomi', 11, { qalin: 1, keyingi: 1 });
    X.st('KJoy', 'ish joyi', 10.5, { rang: r[2], keyin: 1.5, keyingi: 1 });
    X.st('KDavr', 'davr', 10, { rang: XIRA, keyin: 1.5 });
    X.st('KDavrO', "davr, o'ngda", 10, { rang: XIRA, tekis: 'right', keyingi: 1 });
    X.st('KBolim', "bo'lim nomi", 13, { font: f[1], qalin: 1, rang: r[1], oldin: 11, keyin: 4, keyingi: 1, daraja: 0 });
    X.st('KYonNom', 'yon sarlavha', 11.5, { font: f[1], qalin: 1, rang: r[1], oldin: 11, keyin: 3, keyingi: 1 });
    X.st('KYon', 'yon matn', 10, { keyin: 2.5 });
    U.KOx = { nom: 'CV: jadval osti', font: 'Calibri', kg: 1, keyingi: 1 };
    return X;
  }
  const P = (uslub, q, matn, o) => bilan({ tur: 'abzas', uslub, q, matn }, o);
  const y = (uslub, matn, o) => bilan({ uslub, matn }, o);
  /* bo'sh katak ham kamida bitta abzas talab qiladi, aks holda Word faylni ochmaydi */
  const kat = (satr, chet, o) => bilan({ satr: satr.some(Boolean) ? satr.filter(Boolean) : [y('KMatn', '\u00a0')], chet: chet || [0, 0, 0, 0] }, o);
  const jad = (q, eni, qator, o) => bilan({ tur: 'jadval', q, eni, qator }, o);

  /* bo'lim bormi, bo'sh shablonda ko'rsatiladimi */
  function bormi(X, id) {
    const v = X.C[id]; if (!v || !v.length || ((X.C.d._ || {}).yashir || []).includes(id)) return false;
    const joy = joymi(Array.isArray(v) ? (typeof v[0] === 'string' ? v[0] : v[0].band || v[0].nom) : v);
    return !joy || !QOSH.includes(id) || (X.D.kor || []).includes(id);
  }
  function tartibla(X, L) { const T0 = (X.C.d._ || {}).tartib; const r = T0 ? L.slice().sort((a, b) => (T0.indexOf(a) + 1 || 99) - (T0.indexOf(b) + 1 || 99)) : L; return r.filter(id => bormi(X, id)); }

  /* ---------- bo'lim mazmuni ----------
     rejim: 'satr' (hammasi abzas), 'ong' (davr o'ngda), 'ustun' (davr chap ustunda) */
  function nuqtalar(q, L) { return L.map(x => P('KNuqta', q, x)); }
  function ent(X, id, L, rejim, o) {
    const q = QISM[id]; o = o || {};
    if (rejim === 'ustun') return [jad(q, [o.en || .19, 1 - (o.en || .19)], L.map((e, i) => [
      kat([y(o.davr || 'KDavr', e.davr || '\u00a0')], [i ? .22 * X.z : 0, .25, 0, 0]),
      kat([y('KBand', e.band), e.joy && y('KJoy', e.joy)].concat(e.izoh.length > 1 ? e.izoh.map(x => y('KNuqta', x)) : e.izoh.map(x => y('KMatn', x))), [i ? .22 * X.z : 0, 0, .08, o.chiz ? .4 : 0], o.chiz ? { chiz: { left: o.chiz } } : null)]))];
    return [].concat(...L.map((e, i) => {
      const iz = e.izoh.length > 1 ? nuqtalar(q, e.izoh) : e.izoh.map(x => P('KMatn', q, x)), U2 = i ? 'KBand2' : 'KBand';
      if (i && !X.U.KBand2) X.U.KBand2 = bilan(X.U.KBand, { nom: 'CV: keyingi band', oldin: Math.round(6 * X.z * 2) / 2 });
      if (rejim === 'ong') {
        if (i && !X.U.KDavrO2) X.U.KDavrO2 = bilan(X.U.KDavrO, { nom: "CV: keyingi davr, o'ngda", oldin: X.U.KBand2.oldin });
        return [jad(q, [.7, .3], [[kat([y(U2, e.band)]), kat([y(i ? 'KDavrO2' : 'KDavrO', e.davr || '\u00a0')])]], { oxiri: 'KOx' })].concat(e.joy ? P('KJoy', q, e.joy) : [], iz);
      }
      const j = [e.joy, e.davr].filter(Boolean).join(o.ajrat || ', ');
      return [P(U2, q, e.band)].concat(j ? P('KDavr', q, j) : [], iz);
    }));
  }
  function mazmun(X, id, rejim, o) {
    const v = X.C[id], q = QISM[id];
    if (id === 'ozi' || id === 'taklif') return v.split('\n').map(x => P('KMatn', q, x));
    if (id === 'ish' || id === 'talim' || id === 'loyiha') return ent(X, id, v, rejim, o);
    if (id === 'sert') return v.map(e => P('KNuqta', q, [e.band, e.davr].filter(Boolean).join(', ')));
    if (id === 'nashr') return v.map(x => P('KNashr', q, x));
    if (id === 'yutuq') return nuqtalar(q, v);
    if (id === 'konikma' || id === 'tavsiya') return v.map(e => e.izoh ? P('KMatn', q, e.izoh, { boshi: e.nom + (id === 'konikma' ? ':' : ',') }) : P('KMatn', q, e.nom));
    return [P('KMatn', q, v.join(id === 'til' || id === 'shaxsiy' ? '; ' : ', '))];
  }
  function oqim(X, L, rejim, o) {
    o = o || {};
    return [].concat(...tartibla(X, L).map(id => [].concat(o.sar ? o.sar(id) : P('KBolim', QISM[id], X.L[id]), mazmun(X, id, o.rejim && o.rejim[id] || rejim, o))));
  }
  /* yon ustun: sig'magan bo'limlar asosiy ustunga o'tadi (balandlik so'zlar sonidan taxmin qilinadi) */
  function yonUstun(X, L, en, boy, oldin) {
    let h = oldin || 0; const satr = [], qoldi = [], harf = en * 28.35 / (10 * X.zs * .5), q1 = .44 * X.zs;
    tartibla(X, L.filter(x => x !== 'aloqa')).concat().forEach(id => {
      const v = X.C[id], S = typeof v === 'string' ? [v] : v.map(e => typeof e === 'string' ? e : [e.nom || e.band, e.izoh || e.davr].filter(x => x && x.length).join(': ')), s = S.map(x => y('KYon', x, { q: QISM[id] }));
      const b = 1.05 * X.z + S.reduce((a, x) => a + Math.ceil(sof(x).length / harf) * q1 + .09 * X.z, 0);
      if (h + b > boy) { qoldi.push(id); return; }
      h += b; satr.push(y('KYonNom', X.L[id], { q: QISM[id] }), ...s);
    });
    return { satr, qoldi };
  }
  const aloqaS = (X, u) => X.C.aloqa.map(x => y(u || 'KYon', x));
  const aloqaY = X => X.C.aloqa.length ? [y('KYonNom', X.L.aloqa)].concat(aloqaS(X)) : [];
  const surat = (X, u, en, bo, shakl) => ({ uslub: u, matn: '', surat: X.C.rasm, en, bo, shakl });
  /* rasm qo'yilmagan bo'lsa: bo'sh shablon va namunada o'rni ko'rinadi, to'ldirilgan CV'da yo'qoladi */
  const rasmBor = X => X.C.rasm || joymi(X.C.ism) || (X.C.d._ || {}).namuna;
  function rasmS(X, en, bo, shakl, tekis) {
    X.st('KRasm', 'rasm', 10, { tekis: tekis || 'left', keyin: 6 });
    if (X.C.rasm) return surat(X, 'KRasm', en, bo, shakl);
    X.st('KOrin', "rasm o'rni", 10, { tekis: 'center', rang: X.D.id === 'ijodiy' ? 'FFFFFF' : XIRA, keyin: 6, quti: 'A9B2BB', chap: .06, ong: .06 });
    const n = Math.max(1, Math.floor((bo * 28.35 / (10 * KOR[X.f2] * X.zs * HU.LH[X.f2] * 1.06) - 2) / 2)), b = Array(n).fill('\u00a0').join('\n');
    return y('KOrin', b + "\n(rasm o'rni,\n3x4 sm)\n" + b);
  }
  function yakun(X, sahifa, M) {   /* faqat ishlatilgan uslublar faylga tushadi */
    const B = (M.suzuvchi || []).concat(M.blok), bor = {}; B.forEach(b => { if (b.tur !== 'jadval') bor[b.uslub] = 1; else { if (b.oxiri) bor[b.oxiri] = 1; b.qator.forEach(q => q.forEach(k => (k.satr || []).forEach(s => { bor[s.uslub] = 1; }))); } });
    const U = {}; Object.keys(X.U).forEach(k => { if (bor[k] || k === 'Footer') U[k] = X.U[k]; });
    M.sahifa = bilan({ qatiq: 1, kegl: 10.5, oraliq: 1, uslub: U }, sahifa); M.cv = 1; M.betMax = X.D.bet || 1; return M;
  }
  const NB = '\u00a0', CH = NB + NB + '|' + NB + ' ', BO5 = NB + NB + ' ' + NB + NB;   /* ajratgich: ketma-ket oddiy probel sahifada yo'qoladi */
  const aloqaQ = (X, ajrat) => X.C.aloqa.length ? [P('KAloqa', 'kimdan', X.C.aloqa.join(ajrat || CH))] : [];

  /* ---------- dizaynlar ---------- */
  const D = [];
  const dizayn = o => D.push(o);

  dizayn({ id: 'ats', nom: "Oddiy", q: "Bir ustun, jadvalsiz. Kompyuter ham xatosiz o'qiydi (ATS).", kasb: ['ofis', 'it', 'muhandis', 'talaba'], ustun: 1, rang: 'grafit', shrift: ['ari', 'kal', 'cam'], shaxs: 'moliya', tuz(X) {
    const { C, R } = X;
    X.st('KIsm', 'ism', X.ismKg(23, 17), { font: X.f1, qalin: 1, rang: R.a }); X.st('KKasb', 'kasb', 12.5, { rang: R.b, keyin: 3 }); X.st('KAloqa', 'aloqa', 10, { keyin: 2 });
    X.st('KBolim', "bo'lim nomi", 11, { font: X.f1, qalin: 1, rang: R.a, katta: 1, oraq: .8, oldin: 12, keyin: 5, keyingi: 1, daraja: 0, chiz: { bottom: [R.b, .75, 2] } });
    return yakun(X, { top: 1.7, bottom: 1.5, left: 2, right: 2 }, { blok: [P('KIsm', 'kimdan', C.ism), P('KKasb', 'kimdan', C.kasb)].concat(aloqaQ(X, ' | '), oqim(X, TARTIB, 'satr', { ajrat: ' | ' })) });
  } });

  dizayn({ id: 'klassik', nom: "Klassik", q: "Markazda ism, ingichka qo'sh chiziq. Bank, davlat idorasi va huquq sohasi uchun.", kasb: ['ofis', 'rahbar', 'ustoz'], ustun: 1, rang: 'olcha', shrift: ['geo', 'cam', 'kal'], shaxs: 'yurist', tuz(X) {
    const { C, R } = X;
    X.st('KIsm', 'ism', X.ismKg(27, 16.6), { font: X.f1, tekis: 'center', rang: R.a, keyin: 1 }); X.st('KKasb', 'kasb', 12, { font: X.f1, kursiv: 1, tekis: 'center', rang: XIRA, keyin: 5 });
    X.st('KAloqa', 'aloqa', 10, { tekis: 'center', keyin: 4, chiz: { bottom: [R.b, .75, 6, 'double'] } });
    X.st('KBolim', "bo'lim nomi", 12.5, { font: X.f1, tekis: 'center', rang: R.b, oraq: 1.2, oldin: 12, keyin: 5, keyingi: 1, daraja: 0 }); X.st('KJoy', 'ish joyi', 10.5, { kursiv: 1, keyin: 1.5, keyingi: 1 });
    return yakun(X, { top: 1.8, bottom: 1.6, left: 2.2, right: 2.2 }, { blok: [P('KIsm', 'kimdan', C.ism), P('KKasb', 'kimdan', C.kasb), P('KAloqa', 'kimdan', C.aloqa.join(CH) || NB)].concat(oqim(X, TARTIB.concat('shaxsiy'), 'ong')) });
  } });

  dizayn({ id: 'yon', nom: "Yon ustun", q: "O'ngda och rangli ustun: dumaloq rasm, aloqa va ko'nikmalar bir joyda.", kasb: ['ofis', 'xizmat', 'ustoz'], ustun: 2, rasm: 1, rang: 'yashil', shrift: ['kal', 'seg', 'cam'], shaxs: 'marketing', tuz(X) {
    const { C, R } = X, EN = 6.7, x0 = 21 - EN, S = ['konikma', 'til', 'dastur', 'sert', 'shaxsiy', 'qiziqish', 'tavsiya'];
    X.st('KIsm', 'ism', X.ismKg(29, 11.2, 2), { font: X.f1, qalin: 1, rang: R.a, oraliq: .95, keyin: 2 }); X.st('KKasb', 'kasb', 13, { rang: R.b, keyin: 7 });
    X.st('KBolim', "bo'lim nomi", 14, { font: X.f1, qalin: 1, rang: R.b, oldin: 11, keyin: 4, keyingi: 1, daraja: 0 }); X.st('KYonNom', 'yon sarlavha', 11.5, { font: X.f1, qalin: 1, rang: R.a, oldin: 10, keyin: 3, keyingi: 1, chiz: { bottom: [R.b, .5, 2] } });
    const rs = rasmBor(X) ? [rasmS(X, 4.1, C.rasm ? 4.1 : 3.4, 'doira', 'center')] : [], Y = yonUstun(X, S, EN - 1.9, 26.8, (rs.length ? 4.6 : 0) + 1 + C.aloqa.length * .56);
    return yakun(X, { top: 1.5, bottom: 1.3, left: 1.7, right: EN + .8 }, { fon: [{ x: x0, y: 0, en: EN, bo: 29.7, rang: R.c }], suzuvchi: [jad('kimdan', [1], [[kat(rs.concat(aloqaY(X), Y.satr), [0, .8, 0, .9], { fon: R.c })]], { suz: [x0, 1.4], en: EN, uzun: 1 })],
      blok: [P('KIsm', 'kimdan', C.ism), P('KKasb', 'kimdan', C.kasb)].concat(oqim(X, TARTIB.filter(i => !S.includes(i) || Y.qoldi.includes(i)), 'satr')) });
  } });

  dizayn({ id: 'minimal', nom: "Minimal", q: "Bo'lim nomi chapda, mazmuni o'ngda, orada keng bo'shliq. Ortiqcha bezak yo'q.", kasb: ['ijod', 'it', 'ofis'], ustun: 1, rang: 'grafit', shrift: ['seg', 'kal', 'geo'], shaxs: 'muharrir', tuz(X) {
    const { C, R } = X, E = .235;
    X.st('KIsm', 'ism', X.ismKg(31, 16.4), { font: X.f1, rang: R.a, keyin: 1 }); X.st('KKasb', 'kasb', 12.5, { rang: R.b, keyin: 9 }); X.st('KAloqa', 'aloqa', 10, { rang: XIRA, keyin: 14 });
    X.st('KYonNom', "bo'lim nomi", 10.5, { font: X.f1, qalin: 1, rang: R.a, daraja: 0 });
    const q1 = id => { const v = X.C[id], q = QISM[id]; return id === 'ish' || id === 'talim' || id === 'loyiha' ? v.map(e => [y('KBand', e.band), (e.joy || e.davr) && y('KDavr', [e.joy, e.davr].filter(Boolean).join(', '))].concat(e.izoh.length > 1 ? e.izoh.map(x => y('KNuqta', x)) : e.izoh.map(x => y('KMatn', x)))) : [mazmun(X, id, 'satr').map(b => y(b.uslub, b.matn, { boshi: b.boshi }))]; };
    const B = tartibla(X, TARTIB).map(id => jad(QISM[id], [E, 1 - E], q1(id).map((s, i) => { const c = i ? null : { chiz: { top: ['C9CED4', .5] } }, t = (i ? .12 : .3) * Math.max(X.z, .6); return [kat([i ? y('KMatn', '\u00a0') : y('KYonNom', X.L[id])], [t, .3, .12, 0], c), kat(s, [t, 0, .14 * X.z, 0], c)]; })));
    return yakun(X, { top: 2.2, bottom: 1.6, left: 2.3, right: 2.3 }, { blok: [P('KIsm', 'kimdan', C.ism), P('KKasb', 'kimdan', C.kasb)].concat(aloqaQ(X, BO5), B) });
  } });

  dizayn({ id: 'ijodiy', nom: "Ijodiy", q: "Katta rangli shapka va yirik ism. Dizayner, fotograf, kontent ustalari uchun.", kasb: ['ijod'], ustun: 2, rasm: 1, rang: 'binafsha', shrift: ['seg', 'kal', 'geo'], kor: ['loyiha'], shaxs: 'dizayner', tuz(X) {
    const { C, R } = X, EN = 6.2, x0 = 21 - EN, BO = 7, S = ['konikma', 'dastur', 'til', 'sert', 'qiziqish', 'tavsiya', 'shaxsiy'], rs = rasmBor(X);
    X.st('KIsm', 'ism', X.ismKg(42, 11.6, 2), { font: X.f1, qalin: 1, rang: 'FFFFFF', yorug: 1, oraliq: .88, keyin: 8 }); X.st('KKasb', 'kasb', 14, { rang: 'FFFFFF', yorug: 1 });
    X.st('KBolim', "bo'lim nomi", 17, { font: X.f1, qalin: 1, rang: R.b, oldin: 10, keyin: 3, keyingi: 1, daraja: 0 }); X.st('KYonNom', 'yon sarlavha', 13, { font: X.f1, qalin: 1, rang: R.b, oldin: 10, keyin: 3, keyingi: 1 });
    const Y = yonUstun(X, S, EN - 1.9, 20.6, 1 + C.aloqa.length * .56);
    return yakun(X, { top: 1, bottom: 1.3, left: 1.6, right: EN + .9 }, { fon: [{ x: 0, y: 0, en: x0, bo: BO, rang: R.a, b1: 1 }, { x: x0, y: 0, en: EN, bo: BO, rang: R.b, b1: 1 }],
      suzuvchi: [jad('kimdan', [1], [[kat(aloqaY(X).concat(Y.satr), [0, .8, 0, .7])]], { suz: [x0, BO + .45], en: EN, uzun: 1 })],
      blok: [jad('kimdan', [x0 / 21, EN / 21], [[kat([y('KIsm', C.ism.replace(' ', '\n')), y('KKasb', C.kasb)], [0, .4, 0, 1.6], { fon: R.a, tik: 'center' }), rs ? kat([rasmS(X, 3.6, 4.8, '', 'center')], [0, 1.3, 0, 1.3], { fon: R.b, tik: 'center' }) : kat([y('KKasb', '\u00a0')], [0, 0, 0, 0], { fon: R.b })]], { chap: 1.6, ong: EN + .9, boy: BO - 1.05 })].concat([P('KBosh', 'kimdan', '\u00a0')], oqim(X, ['ozi', 'loyiha', 'ish', 'talim', 'yutuq', 'nashr', 'taklif'].concat(Y.qoldi), 'satr')) });
  } });

  dizayn({ id: 'akademik', nom: "Akademik", q: "Ta'lim va nashrlar oldinda, nashrlar raqamlangan, ikki betgacha. Olim va tadqiqotchi uchun.", kasb: ['ilm', 'ustoz'], ustun: 1, bet: 2, rang: 'kok', shrift: ['cam', 'geo', 'kal'], kor: ['nashr', 'loyiha', 'sert'], shaxs: 'olim', tuz(X) {
    const { C, R } = X;
    X.st('KIsm', 'ism', X.ismKg(24, 9.6, 2), { font: X.f1, qalin: 1, rang: R.a }); X.st('KKasb', 'kasb', 11.5, { rang: MATN }); X.st('KAloqa', 'aloqa', 10, { tekis: 'right', rang: XIRA, keyin: 1 });
    X.st('KBolim', "bo'lim nomi", 13, { font: X.f1, qalin: 1, rang: R.a, oldin: 13, keyin: 5, keyingi: 1, daraja: 0, chiz: { bottom: [R.a, .5, 1] } }); X.st('KJoy', 'ish joyi', 10.5, { keyin: 1.5 }); X.st('Footer', 'sahifa raqami', 9.5, { tekis: 'center', rang: XIRA, oraliq: 1 });
    return yakun(X, { top: 1.8, bottom: 2, left: 2.2, right: 2.2 }, { raqam: true, blok: [jad('kimdan', [.6, .4], [[kat([y('KIsm', C.ism), y('KKasb', C.kasb)], [0, .3, .25, 0]), kat(aloqaS(X, 'KAloqa'), [0, 0, .25, 0], { tik: 'center' })]])].concat(oqim(X, ['ozi', 'talim', 'ish', 'nashr', 'loyiha', 'sert', 'yutuq', 'konikma', 'dastur', 'til', 'taklif', 'qiziqish', 'tavsiya', 'shaxsiy'], 'ustun', { en: .2 })) });
  } });

  dizayn({ id: 'ustoz', nom: "O'qituvchi", q: "Rasm va och shapka, ta'lim, sertifikat va metodlar oldinda. Maktab va kurslar uchun.", kasb: ['ustoz'], ustun: 1, rasm: 1, rang: 'zarhal', shrift: ['kal', 'cam', 'geo'], kor: ['sert'], shaxs: 'ustoz', tuz(X) {
    const { C, R } = X, rs = rasmBor(X), BO = 5.6;
    X.st('KIsm', 'ism', X.ismKg(27, rs ? 12.4 : 16.4, 1), { font: X.f1, qalin: 1, rang: R.a, keyin: 1 }); X.st('KKasb', 'kasb', 13, { rang: R.b, keyin: 8 }); X.st('KAloqa', 'aloqa', 10.5, { keyin: 2 });
    X.st('KBolim', "bo'lim nomi", 13, { font: X.f1, qalin: 1, rang: R.a, zamin: R.c, chap: .2, oldin: 11, keyin: 5, keyingi: 1, daraja: 0, chiz: { left: [R.b, 4.5, 5] } });
    const al = C.aloqa.concat(C.shaxsiy), yarim = Math.ceil(al.length / 2);
    const bosh = [y('KIsm', C.ism), y('KKasb', C.kasb)], ustun = L => L.map(x => y('KAloqa', x));
    return yakun(X, { top: 1.1, bottom: 1.4, left: 2, right: 2 }, { fon: [{ x: 0, y: 0, en: 21, bo: BO, rang: R.c, b1: 1 }, { x: 0, y: BO, en: 21, bo: .14, rang: R.b, b1: 1 }],
      blok: [jad('kimdan', rs ? [.81, .19] : [1], [[kat(bosh.concat(ustun(al.slice(0, yarim).map((x, i) => [x, al[yarim + i]].filter(Boolean).join(CH)))), [0, .3, 0, 0], { fon: R.c, tik: 'center' })].concat(rs ? kat([rasmS(X, 3, 4, '', 'right')], [0, 0, 0, 0], { fon: R.c, tik: 'center' }) : [])], { boy: BO - 1.2 }), P('KBosh', 'kimdan', '\u00a0')].concat(oqim(X, ['ozi', 'talim', 'ish', 'sert', 'konikma', 'yutuq', 'loyiha', 'nashr', 'dastur', 'til', 'taklif', 'qiziqish', 'tavsiya'], 'ong')) });
  } });

  dizayn({ id: 'it', nom: "IT mutaxassis", q: "Texnologiyalar jadvali tepada, keyin loyihalar va ish tarixi. Dasturchi va tahlilchi uchun.", kasb: ['it'], ustun: 1, rang: 'kok', shrift: ['seg', 'kal', 'ari'], kor: ['loyiha'], shaxs: 'dasturchi', tuz(X) {
    const { C, R } = X, MN = 'Consolas', KQ = tartibla(X, ['konikma', 'dastur', 'til']);
    X.st('KIsm', 'ism', X.ismKg(26, 9.8, 1), { font: X.f1, qalin: 1, rang: R.a, keyin: 1 }); X.st('KKasb', 'kasb', 12, { font: MN, rang: R.b }); X.st('KAloqa', 'aloqa', 10, { font: MN, tekis: 'right', rang: MATN, keyin: 2 });
    X.st('KBolim', "bo'lim nomi", 14, { font: X.f1, qalin: 1, rang: R.a, oldin: 12, keyin: 5, keyingi: 1, daraja: 0 }); X.st('KKalit', 'texnologiya turi', 10.5, { font: MN, rang: R.b, qalin: 1 }); X.st('KQiymat', 'texnologiyalar', 10.5, {}); X.st('KDavrM', 'davr', 9.5, { font: MN, rang: XIRA });
    const qt = [].concat(...KQ.map(id => id === 'konikma' ? C.konikma.map(e => [e.nom, e.izoh, id]) : [[X.L[id], C[id].join(', '), id]])), ch = { chiz: { bottom: ['D3D9DF', .5] } };
    const J = qt.length ? [P('KBolim', 'bilim', X.L.konikma), jad('bilim', [.3, .7], qt.map(e => [kat([y('KKalit', e[0])], [.1, .3, .1, 0], ch), kat([y('KQiymat', e[1] || '\u00a0')], [.1, 0, .1, 0], ch)]))] : [];
    return yakun(X, { top: 1.7, bottom: 1.4, left: 2, right: 2 }, { fon: [{ x: 6, y: 0, en: 15, bo: .4, rang: R.a }, { x: 0, y: 0, en: 6, bo: .4, rang: R.b }],
      blok: [jad('kimdan', [.6, .4], [[kat([y('KIsm', C.ism), y('KKasb', C.kasb)], [0, .3, .1, 0]), kat(aloqaS(X, 'KAloqa'), [0, 0, .1, 0], { tik: 'center' })]])].concat(oqim(X, ['ozi'], 'satr'), J, oqim(X, ['loyiha', 'ish', 'talim', 'sert', 'yutuq', 'nashr', 'taklif', 'qiziqish', 'tavsiya'], 'ustun', { en: .22, davr: 'KDavrM', chiz: [R.b, 1.5] })) });
  } });

  dizayn({ id: 'talaba', nom: "Talaba", q: "Tajriba bo'lmasa ham to'la ko'rinadi: ta'lim, ko'nikma, loyiha va yutuqlar oldinda.", kasb: ['talaba'], ustun: 1, rang: 'binafsha', shrift: ['kal', 'seg', 'ari'], kor: ['loyiha', 'qiziqish'], shaxs: 'talaba', tuz(X) {
    const { C, R } = X, W = 17.4;
    X.st('KHarf', 'bosh harflar', 34, { font: X.f1, qalin: 1, tekis: 'center', rang: 'FFFFFF', yorug: 1 }); X.st('KIsm', 'ism', X.ismKg(27, 12.6), { font: X.f1, qalin: 1, rang: R.a }); X.st('KKasb', 'kasb', 12.5, { rang: R.b, keyin: 4 }); X.st('KAloqa', 'aloqa', 10, { rang: MATN });
    X.st('KBolim', "bo'lim nomi", 12.5, { font: X.f1, qalin: 1, rang: 'FFFFFF', yorug: 1, zamin: R.b, birinchi: .22, oraliq: 1.2, ong: W - 5.6, oldin: 11, keyin: 6, keyingi: 1, daraja: 0 });
    X.st('KKat', 'katak nomi', 11, { qalin: 1, rang: R.a, keyin: 1 }); X.st('KKatM', 'katak matni', 10, {});
    const sar = id => [P('KBolim', QISM[id], X.L[id])], katak = (nom, s, i, n) => kat([y('KKat', nom), s && y('KKatM', s)], [.22, .3, .22, .35], { fon: R.c });
    const panjara = id => { const L = C[id].map(e => [e.nom, e.izoh]), q = []; for (let i = 0; i < L.length; i += 2) q.push([katak(L[i][0], L[i][1]), kat([y('KKatM', '\u00a0')]), L[i + 1] ? katak(L[i + 1][0], L[i + 1][1]) : kat([y('KKatM', '\u00a0')])]); const r = []; q.forEach((z, i) => { r.push(jad(QISM[id], [.49, .02, .49], [z])); if (i < q.length - 1) r.push(P('KOra', QISM[id], '\u00a0')); }); return r; };
    X.st('KOra', 'oraliq', 4, {});
    const uch = tartibla(X, ['til', 'dastur', 'qiziqish']), UJ = uch.length ? [P('KOra', 'bilim', '\u00a0'), P('KOra', 'bilim', '\u00a0'), jad('bilim', uch.map(() => 1 / uch.length), [uch.map(id => kat([y('KKat', X.L[id], { q: QISM[id] })].concat(C[id].map(x => y('KKatM', x, { q: QISM[id] }))), [.15, .3, .1, 0], { chiz: { top: [R.b, 1.5] } }))])] : [];
    const B = [].concat(...tartibla(X, ['ozi', 'talim', 'konikma', 'loyiha', 'yutuq', 'ish', 'sert', 'nashr', 'taklif', 'tavsiya']).map(id => sar(id).concat(id === 'konikma' ? panjara(id) : mazmun(X, id, 'ong'))));
    return yakun(X, { top: 1.5, bottom: 1.4, left: 1.8, right: 1.8 }, { blok: [jad('kimdan', [3.2 / W, .7 / W, (W - 3.9) / W], [[kat([y('KHarf', C.bosh)], [0, 0, 0, 0], { fon: R.b, tik: 'center' }), kat([y('KKatM', '\u00a0')]), kat([y('KIsm', C.ism), y('KKasb', C.kasb), y('KAloqa', C.aloqa.join(CH))], [0, 0, 0, 0], { tik: 'center' })]], { boy: 3.1 })].concat(B, UJ) });
  } });

  dizayn({ id: 'rahbar', nom: "Rahbar", q: "To'q shapka va uchta asosiy natija tepada. Direktor, bo'lim boshlig'i, loyiha rahbari uchun.", kasb: ['rahbar'], ustun: 1, rang: 'grafit', shrift: ['cam', 'geo', 'seg'], shaxs: 'direktor', tuz(X) {
    const { C, R } = X, BO = 5.1, uchta = bormi(X, 'yutuq') ? C.yutuq.slice(0, 3) : [];
    X.st('KIsm', 'ism', X.ismKg(33, 16.6), { font: X.f1, rang: 'FFFFFF', yorug: 1, keyin: 1 }); X.st('KKasb', 'kasb', 14, { rang: R.c, yorug: 1, keyin: 12 }); X.st('KAloqa', 'aloqa', 10.5, { rang: 'FFFFFF', yorug: 1 });
    X.st('KBolim', "bo'lim nomi", 15, { font: X.f1, rang: R.a, oldin: 12, keyin: 5, keyingi: 1, daraja: 0, chiz: { bottom: [R.a, 1, 2] } }); X.st('KNatija', 'asosiy natija', 11.5, { font: X.f1, rang: R.a, oraliq: 1.1 });
    const n = uchta.length, eni = n ? [].concat(...uchta.map((x, i) => i ? [.03, (1 - .03 * (n - 1)) / n] : [(1 - .03 * (n - 1)) / n])) : [];
    const J = n ? [P('KBolim', 'qoshimcha', X.L.natija), jad('qoshimcha', eni, [[].concat(...uchta.map((x, i) => { const k = kat([y('KNatija', x)], [.3, .3, .3, .35], { fon: R.c, chiz: { top: [R.b, 3] } }); return i ? [kat([y('KNatija', '\u00a0')]), k] : [k]; }))])] : [];
    C.yutuq = C.yutuq.slice(3);
    return yakun(X, { top: 1, bottom: 1.4, left: 2.1, right: 2.1 }, { fon: [{ x: 0, y: 0, en: 21, bo: BO, rang: R.a, b1: 1 }],
      blok: [jad('kimdan', [1], [[kat([y('KIsm', C.ism), y('KKasb', C.kasb), y('KAloqa', C.aloqa.join(BO5))], [0, 0, 0, 0], { fon: R.a, tik: 'center' })]], { boy: BO - 1.1 }), P('KBosh', 'kimdan', '\u00a0')].concat(J, oqim(X, TARTIB, 'ong')) });
  } });

  dizayn({ id: 'batafsil', nom: "Batafsil", q: "Ikki betgacha: rasm, to'liq ish tarixi, sertifikat va tavsiyalar. Tajribasi ko'plar uchun.", kasb: ['rahbar', 'muhandis', 'ustoz', 'ofis'], ustun: 1, rasm: 1, bet: 2, rang: 'yashil', shrift: ['kal', 'ari', 'cam'], kor: ['loyiha', 'sert', 'taklif', 'tavsiya'], shaxs: 'boshmuhandis', tuz(X) {
    const { C, R } = X, rs = rasmBor(X), al = C.aloqa.concat(C.shaxsiy);
    X.st('KIsm', 'ism', X.ismKg(28, 12.8), { font: X.f1, qalin: 1, rang: R.a, keyin: 1 }); X.st('KKasb', 'kasb', 13.5, { rang: R.b, keyin: 8 }); X.st('KAloqa', 'aloqa', 10.5, { keyin: 2 });
    X.st('KBolim', "bo'lim nomi", 12, { font: X.f1, qalin: 1, rang: 'FFFFFF', yorug: 1, zamin: R.a, birinchi: .22, oraliq: 1.25, oldin: 14, keyin: 7, keyingi: 1, daraja: 0 }); X.st('KDavrQ', 'davr', 10.5, { qalin: 1, rang: R.b }); X.st('Footer', 'sahifa raqami', 9.5, { tekis: 'center', rang: XIRA, oraliq: 1 });
    const juftA = []; for (let i = 0; i < al.length; i += 2) juftA.push([al[i], al[i + 1]].filter(Boolean).join(CH));
    return yakun(X, { top: 1.7, bottom: 1.9, left: 1.9, right: 1.9 }, { raqam: true, blok: [jad('kimdan', rs ? [.21, .79] : [1], [(rs ? [kat([rasmS(X, 3, 4)], [0, 0, 0, 0])] : []).concat(kat([y('KIsm', C.ism), y('KKasb', C.kasb)].concat(juftA.map(x => y('KAloqa', x))), [0, 0, 0, 0], { tik: 'center' }))])].concat(oqim(X, ['ozi', 'ish', 'loyiha', 'talim', 'sert', 'konikma', 'dastur', 'til', 'yutuq', 'nashr', 'taklif', 'qiziqish', 'tavsiya'], 'ustun', { en: .215, davr: 'KDavrQ' })) });
  } });

  dizayn({ id: 'xalqaro', nom: "Xalqaro", q: "Inglizcha sarlavhalar, rasmsiz, tug'ilgan sanasiz. Chet el ishi, grant va magistratura uchun.", kasb: ['xalqaro', 'ilm', 'it', 'ofis'], ustun: 1, til: 'en', rang: 'grafit', shrift: ['cam', 'geo', 'ari'], shaxs: 'xalqaro', tuz(X) {
    const { C, R } = X;
    X.st('KIsm', 'ism', X.ismKg(25, 9.8, 1), { font: X.f1, qalin: 1, rang: R.a }); X.st('KKasb', 'kasb', 11.5, { rang: XIRA }); X.st('KAloqa', 'aloqa', 10, { tekis: 'right' });
    X.st('KBolim', "bo'lim nomi", 11.5, { font: X.f1, qalin: 1, rang: R.a, oldin: 12, keyin: 4, keyingi: 1, daraja: 0, chiz: { top: [R.a, 1.25, 4] } }); X.st('KJoy', 'ish joyi', 10.5, { kursiv: 1, keyin: 1.5, keyingi: 1 });
    C.ish = C.ish.map(e => e.joy ? bilan(e, { band: e.joy, joy: e.band }) : e);   /* xalqaro odat: avval tashkilot, keyin lavozim */
    return yakun(X, { top: 1.7, bottom: 1.5, left: 2.1, right: 2.1 }, { blok: [jad('kimdan', [.6, .4], [[kat([y('KIsm', C.ism), y('KKasb', C.kasb)], [0, .3, .1, 0]), kat(aloqaS(X, 'KAloqa'), [0, 0, .1, 0], { tik: 'bottom' })]])].concat(oqim(X, ['ozi', 'talim', 'ish', 'loyiha', 'nashr', 'konikma', 'dastur', 'til', 'sert', 'yutuq', 'taklif', 'qiziqish', 'tavsiya'], 'ong')) });
  } });

  dizayn({ id: 'chiziq', nom: "Rangli hoshiya", q: "Chap chetda rangli hoshiya va bosh harflar. Savdo, xizmat va mijoz bilan ishlash uchun.", kasb: ['xizmat', 'ofis', 'talaba'], ustun: 1, rang: 'olcha', shrift: ['seg', 'kal', 'cam'], shaxs: 'savdo', tuz(X) {
    const { C, R } = X, EN = 2.3;
    X.st('KHarf', 'bosh harflar', 26, { font: X.f1, qalin: 1, tekis: 'center', rang: 'FFFFFF', yorug: 1, oraliq: .9 }); X.st('KIsm', 'ism', X.ismKg(30, 15), { font: X.f1, qalin: 1, rang: R.a, keyin: 1 }); X.st('KKasb', 'kasb', 13, { rang: R.b, keyin: 6 }); X.st('KAloqa', 'aloqa', 10.5, { keyin: 4 });
    X.st('KBolim', "bo'lim nomi", 14.5, { font: X.f1, qalin: 1, rang: R.b, oldin: 12, keyin: 4, keyingi: 1, daraja: 0 }); X.st('KJoy', 'ish joyi', 10.5, { rang: MATN, keyin: 1.5, keyingi: 1 });
    const harf = /^(Sh|Ch|[OG]\u2018)?/.exec(C.bosh)[0] || C.bosh.charAt(0);
    return yakun(X, { top: 1.5, bottom: 1.4, left: EN + 1.3, right: 1.9 }, { fon: [{ x: 0, y: 0, en: EN, bo: 29.7, rang: R.b, b2: 1 }, { x: 0, y: 3.9, en: EN, bo: 25.8, rang: R.b, b1: 1 }, { x: 0, y: 0, en: EN, bo: 3.9, rang: R.a, b1: 1 }], suzuvchi: [jad('kimdan', [1], [[kat([y('KHarf', harf + '\n' + C.bosh.slice(harf.length))], [0, 0, 0, 0], { fon: R.a, tik: 'center' })]], { suz: [0, .9], en: EN, boy: 2.4 })],
      blok: [P('KIsm', 'kimdan', C.ism), P('KKasb', 'kimdan', C.kasb)].concat(aloqaQ(X), oqim(X, ['ozi', 'ish', 'konikma', 'yutuq', 'talim', 'loyiha', 'sert', 'nashr', 'til', 'dastur', 'taklif', 'qiziqish', 'tavsiya', 'shaxsiy'], 'ong')) });
  } });

  dizayn({ id: 'muhandis', nom: "Muhandis", q: "Chizma ramkasi va asosiy yozuv jadvali ko'rinishida. Muhandis, quruvchi, arxitektor uchun.", kasb: ['muhandis'], ustun: 1, rang: 'kok', shrift: ['ari', 'kal', 'seg'], kor: ['loyiha'], shaxs: 'muhandis', tuz(X) {
    const { C, R } = X, L1 = [R.a, .75], L2 = [R.a, 1.5], ch = q => bilan({ top: L1, bottom: L1, left: L1, right: L1 }, q);
    X.st('KYorliq', 'katak yorlig\'i', 8.5, { rang: XIRA }); X.st('KIsm', 'ism', X.ismKg(22, 9.6), { font: X.f1, qalin: 1, rang: R.a }); X.st('KKasb', 'kasb', 12, { rang: R.a, qalin: 1 }); X.st('KAloqa', 'aloqa', 10.5, {});
    X.st('KBolim', "bo'lim nomi", 11, { font: X.f1, qalin: 1, rang: R.b, katta: 1, oraq: 1, oldin: 12, keyin: 5, keyingi: 1, daraja: 0 });
    const c4 = [.16, .2, .16, .25], k = (nom, u, x, q) => kat([y('KYorliq', nom), y(u, x || '\u00a0')], c4, { chiz: ch(q), tik: 'center' }), a = C.aloqa, x0 = 2, r = .5, q = .05;
    const S = [[k(X.L.ism, 'KIsm', C.ism), k(X.L.kasb, 'KKasb', C.kasb)]], A = [k(X.L.aloqa, 'KAloqa', a.slice(0, 2).join('\n')), k('\u00a0', 'KAloqa', a.slice(2).join('\n'))];
    return yakun(X, { top: 1.3, bottom: 1.3, left: 2.9, right: 1.4 }, { fon: [{ x: x0, y: r, en: 21 - x0 - r, bo: q, rang: R.a }, { x: x0, y: 29.7 - r - q, en: 21 - x0 - r, bo: q, rang: R.a }, { x: x0, y: r, en: q, bo: 29.7 - 2 * r, rang: R.a }, { x: 21 - r - q, y: r, en: q, bo: 29.7 - 2 * r, rang: R.a }],
      blok: [jad('kimdan', [.62, .38], S.concat(a.length ? [A] : []))].concat(oqim(X, ['ozi', 'ish', 'loyiha', 'talim', 'konikma', 'dastur', 'sert', 'yutuq', 'nashr', 'til', 'taklif', 'qiziqish', 'tavsiya', 'shaxsiy'], 'ustun', { en: .21, chiz: [R.b, .75] })) });
  } });

  /* ---------- maydonlar: hamma dizayn uchun bitta forma ---------- */
  const F = {}; sh.qism.forEach(q => q.maydon.forEach(x => { F[x.id] = x; }));
  const ixt = (x, o) => bilan(bilan(x, { majburiy: 0 }), o), nr = { namuna: undefined };   /* nr: eski qolipning namunasi va bo'sh shabloni o'zgarmasin */
  const karta = (x, o) => bilan(x, bilan({ karta: 1 }, o));
  const KIM = sh.qism[0];
  sh.qism = [
    bilan(KIM, { maydon: [bilan(F.rasm, { yordam: "Rasm faqat shu qurilmada qoladi." }), F.fish, bilan(F.kasb, { profil: 1 }), F.telefon, bilan(F.email, { profil: 1 }), bilan(F.shahar, { profil: 1, majburiy: 0 }), m('havola', "Sayt, LinkedIn yoki portfolio", undefined, { majburiy: 0, yarim: 1, misol: 'linkedin.com/in/ism', qolip: '[sayt yoki LinkedIn]' }), ixt(F.tugilgan), F.millat] }),
    { id: 'haqida', nom: "O'zingiz haqingizda", nega: "Ish beruvchi avval shu ikki-uch gapni o'qiydi: kimsiz, necha yil tajriba, nimada kuchlisiz.", asos: ODAT, maydon: [bilan(F.ozi, { ibora: 'ozi' }), F.taklif] },
    { id: 'ish', nom: "Ish tajribasi", nega: "Eng oxirgi ish joyi birinchi yoziladi. Vazifani emas, natijani yozing: raqam bo'lsa, ishonchliroq.", asos: ODAT, maydon: [karta(ixt(F.ishlagan), { nom: "Ish joylari", birlik: "Ish joyi", qosh: "Ish joyi qo'shish", yordam: "Ishlamagan bo'lsangiz, bo'sh qoldiring: bo'lim CV'da chiqmaydi.", ust: [["Lavozim", "Moliya mutaxassisi"], ["Tashkilot", "\"Zarafshon Savdo\" MCHJ"], ["Davr", "2024-2026-yillar"], ["Nima natija berdingiz, har biri yangi satrdan", "Oylik hisobot tayyorlash vaqtini 5 kundan 2 kunga qisqartirdim", 1]], ibora: 'ish' })] },
    { id: 'oqish', nom: "Ta'lim va kurslar", nega: "Oxirgi o'qigan joyingiz birinchi. Maktab faqat boshqa o'qish bo'lmasa yoziladi.", asos: ODAT, maydon: [karta(F.oqigan, { birlik: "O'quv yurti", qosh: "O'quv yurti qo'shish", yordam: '', ust: [["O'quv yurti", "Zarafshon davlat universiteti"], ["Davr", "2020-2024-yillar"], ["Yo'nalish va daraja", "Iqtisodiyot, bakalavriat"]] }),
      karta(ixt(royxat('sertifikat', "Sertifikat va kurslar", undefined, '')), { birlik: "Sertifikat", qosh: "Sertifikat qo'shish", ust: [["Nomi", "IELTS 7.0"], ["Yil", "2025"]], qolip: ["[sertifikat yoki kurs nomi]; [yil]"] })] },
    { id: 'bilim', nom: "Ko'nikma, til va dasturlar", nega: "Vakansiyada so'ralgan so'zlarni shu yerga yozing, agar ularni haqiqatan bilsangiz.", asos: ODAT, maydon: [karta(ixt(F.konikma), { birlik: "Ko'nikma", qosh: "Ko'nikma qo'shish", yordam: '', ust: [["Ko'nikma", "Moliyaviy tahlil"], ["Aniqrog'i", "Hisobot, byudjet va xarajatlar tahlili"]], ibora: 'konikma' }), bilan(ixt(F.tillar), { yordam: "Darajasi bilan yozing. Masalan: Ingliz tili: B2." }), ixt(F.dastur)] },
    { id: 'qoshimcha', yig: 1, nom: "Qo'shimcha bo'limlar", nega: "Faqat ish uchun ahamiyati borini to'ldiring. Bo'sh qolgani CV'da chiqmaydi.", asos: ODAT, maydon: [
      karta(ixt(royxat('loyiha', "Loyihalar", undefined, '')), { birlik: "Loyiha", qosh: "Loyiha qo'shish", ust: [["Loyiha nomi", "Do'kon uchun ombor hisobi"], ["Rolingiz yoki havola", "github.com/ism"], ["Davr", "2025"], ["Nima qildingiz", "Tovar kirim-chiqimini hisoblaydigan dastur yozdim", 1]], qolip: ["[loyiha nomi], [rolingiz]; [yil]; [nima qildingiz]"] }),
      bilan(F.yutuq, { yordam: "Rahbar dizaynida birinchi uchtasi tepaga chiqadi." }), ixt(royxat('nashr', "Nashrlar", undefined, "Muallif. Maqola nomi // Jurnal. - Yil. - Betlar."), { misol: "Rustamova N.A. Maqola nomi // Jurnal nomi. - 2025. - 3-son.", qolip: ["[muallif. maqola nomi // jurnal, yil, betlar]"] }),
      ixt(royxat('qiziqish', "Qiziqishlar", undefined, ''), { misol: "Shaxmat", qolip: ["[qiziqish]"] }),
      karta(ixt(royxat('tavsiya', "Tavsiya beruvchilar", undefined, "Ismini yozishdan oldin o'sha odamdan ruxsat so'rang.")), { birlik: "Tavsiya beruvchi", qosh: "Tavsiya beruvchi qo'shish", ust: [["Ismi va lavozimi", "O.N.Saidov, bosh direktor"], ["Aloqasi", "+998 90 123 45 67"]], qolip: ["[ismi va lavozimi]; [telefoni]"] })] }
  ];
  /* inglizcha dizaynning bo'sh shabloni ham inglizcha */
  const EN = { kasb: '[job title]', telefon: '[phone]', email: '[email]', shahar: '[city, country]', havola: '[LinkedIn or website]', ozi: '[two or three sentences: who you are, years of experience, your main strength]', konikma: ['[skill]; [details]', '[skill]; [details]'], ishlagan: ['[Job title], [Company]; [from - to]; [what you achieved, with a number]', '[Job title], [Company]; [from - to]; [what you achieved, with a number]'], oqigan: ['[University]; [from - to]; [field and degree]'], yutuq: ['[achievement or award]'], tillar: ['[language: level]', '[language: level]'], dastur: ['[software]', '[software]'] };
  sh.qism.forEach(q => q.maydon.forEach(x => { if (EN[x.id]) x.qolipV = { xalqaro: EN[x.id] }; }));

  const aslTuz = function (d) {   /* eski qolip: yangi bo'limlar faqat to'ldirilsa, oxiriga qo'shiladi */
    const M = ASL(d), C = malumot(d, { til: 'uz' }), L = NOM.uz, S = M.blok[0].qator[0][1].satr, bor = v => v.length && !joymi(typeof v[0] === 'string' ? v[0] : v[0].band || v[0].nom);
    const qoy = (id, F1) => { if (bor(C[id])) S.push(y('CvBolim', L[id]), ...[].concat(...C[id].map(F1))); };
    qoy('loyiha', e => [y('CvBand', [e.band, e.joy].filter(Boolean).join(', ')), e.davr && y('CvDavr', e.davr)].filter(Boolean).concat(e.izoh.map(x => y('CvIzoh', T.gap(x)))));
    qoy('sert', e => [y('CvMatn', [e.band, e.davr].filter(Boolean).join(', '))]); qoy('nashr', x => [y('CvMatn', T.gap(x))]); qoy('qiziqish', x => [y('CvMatn', x)]); qoy('tavsiya', e => [y('CvMatn', [e.nom, e.izoh].filter(Boolean).join(', '))]);
    if (d.havola && !joymi(d.havola)) { const Y = M.blok[0].qator[0][0].satr, i = Y.findIndex(s => s.uslub === 'CvYonNom'), n = [d.telefon, d.email, d.shahar].filter(Boolean).length; if (n) Y.splice(i + 1 + n, 0, y('CvYon', T.uchsiz(d.havola))); }
    return M;
  };
  sh.galereya = 1; sh.nomNega = "Ma'lumot bir marta yoziladi, dizaynni istalgan payt almashtirasiz: yozganingiz yo'qolmaydi.";
  sh.variant = [{ id: 'a', nom: "To'q ustun" }].concat(D.map(x => ({ id: x.id, nom: x.nom })));
  sh.tuz = function (d, v) { const x = D.find(z => z.id === v); if (!x) return aslTuz(d); const X = asbob(x, d); X.st('KBosh', 'shapka osti', 6, {}); return x.tuz(X); };

  /* ---------- CV yonidagi motivatsion xat: ism, kasb va aloqa CV bilan bitta profildan ---------- */
  const b = I.b, S = T.sana;
  K.qosHujjat({ id: 'motivatsiya', b: 'ish', nom: "Motivatsion xat", q: "CV bilan birga: nega aynan shu ish va nega aynan siz.", asos: ODAT, soz: 'cover letter motivatsiya cv', keyin: ["Faylni Word'da oching va bir marta o'qib chiqing.", "Har bir ish joyi uchun alohida moslang, keyin CV bilan birga yuboring."] }, [
    { id: 'kimdan', nom: "Siz haqingizda", nega: "Ism, kasb va aloqa CV'dagi bilan bir xil bo'lsin: ular birga o'qiladi.", asos: ODAT, maydon: [F.fish, bilan(F.kasb, { profil: 1 }), F.telefon, bilan(F.email, { profil: 1 })] },
    { id: 'matn', nom: "Xat matni", nega: "Bir betdan oshmasin: qaysi ish, nima bera olasiz, nega shu joy. CV'ni qayta yozib chiqmang.", asos: ODAT, maydon: [m('kompaniya', "Qaysi tashkilotga", "\"Zarafshon Savdo\" MCHJ"), m('murojaat', "Kimga murojaat qilasiz", "kadrlar bo'limi", { majburiy: 0, yarim: 1, yordam: "Ismini bilsangiz, yozing: Olim Nazarovich." }), m('vakansiya', "Qaysi lavozimga", "moliya mutaxassisi", { yarim: 1 }),
      uzun('tajriba', "Nima bera olasiz, 2-3 gap", "Oxirgi ikki yilda oylik hisobot tayyorlash vaqtini besh kundan ikki kunga qisqartirdim. Byudjet va xarajat tahlilini mustaqil yuritaman."), uzun('nega', "Nega aynan shu joy", "Tashkilotingiz yangi filiallar ochayotganini kuzatib boryapman. O'sayotgan jamoada hisobni boshidan to'g'ri qurishga hissa qo'shmoqchiman."), uzun('taklif', "Yakuniy gap", "Suhbatda batafsil gaplashishga tayyorman. CV ilova qilindi.")] }, K.IMZO],
    d => ({ sahifa: { kegl: 12, oraliq: 1.15 }, blok: [b('OrtaQ', 'kimdan', ismFam(d.fish)), b('Orta', 'kimdan', T.uchsiz(d.kasb)), b('Orta', 'kimdan', [d.telefon, d.email].map(T.uchsiz).filter(Boolean).join(', ') || '\u00a0'), b('Nom', 'nom', "MOTIVATSION XAT"), b('Matn', 'matn', 'Hurmatli ' + (T.uchsiz(d.murojaat) || 'hamkasblar') + '!'), b('Matn', 'matn', `${T.uchsiz(d.kompaniya)} e'lon qilgan ${T.past(T.uchsiz(d.vakansiya))} lavozimiga nomzodimni taklif qilaman.`)].concat(...[d.tajriba, d.nega, d.taklif].map(x => I.abzaslar('Matn', 'matn', T.gap(x))), b('ImzoQ', 'imzo', S(d.sana) + '\t' + d.ism)) }));
  K.A.motivatsiya = ['a']; K.tartib();

  HU.CV = { DIZAYN: [{ id: 'a', nom: "To'q ustun", q: "Chapda to'q ustun, katta rasm. Saytning birinchi CV qolipi.", kasb: ['ofis', 'xizmat', 'ustoz'], ustun: 2, rasm: 1, asl: 1 }].concat(D), RANG, SHRIFT, NOM, ZICH, POGONA, TARTIB, MANBA, juft, bolak, QOSH,
    KASB: [['ofis', "Ofis va moliya"], ['talaba', "Talaba, tajribasiz"], ['ustoz', "O'qituvchi"], ['it', "IT"], ['ijod', "Ijodiy kasb"], ['muhandis', "Muhandis"], ['xizmat', "Savdo va xizmat"], ['rahbar', "Rahbar"], ['ilm', "Olim"], ['xalqaro', "Chet el uchun"]] };
})(typeof globalThis !== 'undefined' ? globalThis : window);
