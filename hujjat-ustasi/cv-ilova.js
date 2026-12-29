/* Hujjat ustasi: CV oynasi. Dizayn tanlash, galereya, bo'lim tartibi, tayyorlik, iboralar, avtomatik sig'dirish.
   ilova.js HU.cvUI(X) orqali ulaydi; X: umumiy yordamchilar va joriy holat. Hech narsa tarmoqqa yuborilmaydi. */
(function () {
  'use strict';
  const HU = window.HU, CV = HU.CV, D = CV.DIZAYN, SEP = ',\u2060 ';
  const YIL = new Date().getFullYear();

  /* ---------- kasbni so'zdan taxmin qilish va mos dizayn ---------- */
  const SOZ = { ustoz: /oqituv|ustoz|pedagog|tarbiyachi|repetitor|muallim|teacher|tutor/, it: /dasturchi|developer|programmist|backend|frontend|\bit\b|tester|\bqa\b|analyst|devops|software|kiberhavf/, ijod: /dizayn|design|fotograf|rasom|montaj|video|kontent|muharir|kopirayt|\bsm\b|\bsmm\b|ilyustr/, muhandis: /muhandis|injener|engineer|arhitekt|konstruktor|quruv|energet|tehnolog|elektrik/, rahbar: /direktor|rahbar|boshlig|mudir|menejer|manager|head of|prorektor/, ilm: /\bolim\b|tadqiqot|\bphd\b|profes|dotsent|ilmiy|doktorant|magistrant|research/, xizmat: /sotuv|savdo|kasir|administrator|ofitsiant|oshpaz|operator|haydovchi|hizmat|logist|sales|mijoz/, talaba: /talaba|student|bitiruvchi|amaliyotchi|stajyor|intern/, ofis: /moliya|hisob|buhgalter|yurist|iqtisod|bank|marketing|kadr|kotib|ofis|acount|finance/ };
  const matnmi = x => typeof x === 'string' && x.trim() !== '', bor = L => Array.isArray(L) ? L.filter(matnmi) : [];
  function kasbi(d) { const s = HU.norm(d.kasb || ''), r = Object.keys(SOZ).filter(k => SOZ[k].test(s)); return r; }
  function yillar(L) {   /* "2019-2024-yillar", "2021-yildan hozirgacha", "2020 – present" */
    let bosh = 9999, oxir = 0; bor(L).forEach(x => { const q = CV.bolak(x)[1], y = (q.match(/(19|20)\d\d/g) || []).map(Number); if (!y.length) return; bosh = Math.min(bosh, ...y); oxir = Math.max(oxir, /hozir|present|now|настоящ/i.test(q) ? YIL : Math.max(...y)); });
    return oxir ? Math.max(0, oxir - bosh) : 0;
  }
  function mos(d) {   /* [[dizayn, sabab]] uchta: ball bo'yicha */
    const K = kasbi(d), y = yillar(d.ishlagan), ish = bor(d.ishlagan).length, nashr = bor(d.nashr).length, ing = /\b(the|and|with|years|experience)\b/i.test(d.ozi || '');
    return D.map((x, i) => {
      const b = []; x.kasb.forEach((k, j) => { if (K.includes(k)) b.push([5 - j * .8 + 1.5 / x.kasb.length, "Kasbingizga mos"]); });
      if (x.id === 'talaba' && !ish && (d.ozi || bor(d.oqigan).length)) b.push([6, "Tajribasiz ham to'la ko'rinadi"]);
      if (x.id === 'batafsil' && (y >= 10 || ish >= 4)) b.push([5.5, "Uzoq ish tarixi sig'adi"]);
      if (x.id === 'akademik' && nashr > 1) b.push([7, "Nashrlaringiz oldinga chiqadi"]);
      if (x.id === 'xalqaro' && ing) b.push([8, "Matningiz inglizcha"]);
      if (x.rasm && d.rasm) b.push([1.5, "Rasmingiz ko'rinadi"]);
      if (x.id === 'ats') b.push([3, "Kompyuter ham xatosiz o'qiydi"]);
      if (x.id === 'yon' || x.id === 'a') b.push([1.2 - i / 100, "Ko'pchilikka ma'qul ko'rinish"]);
      b.sort((p, q) => q[0] - p[0]); return [x, b.length ? b[0][1] : x.q, b.reduce((a, q) => a + q[0], 0) - i / 1000];
    }).sort((p, q) => q[2] - p[2]).slice(0, 3);
  }

  /* ---------- tayyorlik: yetishmagan muhim joylar ---------- */
  function tekshir(d, dz, bet) {
    const ish = bor(d.ishlagan).map(CV.bolak), r = [], q = (shart, matn, m) => r.push({ ok: !!shart, matn, m });
    const hammasi = JSON.stringify(Object.keys(d).filter(k => k !== 'rasm' && k !== '_').map(k => d[k]));
    q(matnmi(d.telefon) || matnmi(d.email), "Telefon yoki pochta yo'q: siz bilan bog'lana olishmaydi.", 'telefon');
    q(!matnmi(d.email) || /^\S+@\S+\.\S{2,}$/.test(d.email.trim()), "Elektron pochta manzilida xato bor.", 'email');
    q((d.ozi || '').trim().length >= 60, "O'zingiz haqingizda kamida ikki gap yozing.", 'ozi'); q((d.ozi || '').length <= 450, "O'zingiz haqingizdagi matn uzun: uch gapgacha qisqartiring.", 'ozi');
    q(ish.length || bor(d.loyiha).length, "Ish tajribasi ham, loyiha ham yo'q. Amaliyot yoki o'quv loyihasini qo'shing.", 'loyiha');
    q(ish.every(x => x[1]), "Ish joyining davri yozilmagan.", 'ishlagan'); q(ish.every(x => x[2].length), "Ish joyida nima natija berganingiz yozilmagan.", 'ishlagan');
    q(!ish.length || ish.some(x => /\d/.test(x[2].join(' '))), "Kamida bitta natijani raqam bilan yozing, agar aniq bilsangiz.", 'ishlagan');
    q(bor(d.oqigan).length && bor(d.oqigan).every(x => CV.bolak(x)[1]), "Ta'lim davri yozilmagan.", 'oqigan');
    q(bor(d.konikma).length >= 3, "Kamida uchta ko'nikma yozing.", 'konikma'); q(bor(d.tillar).length, "Til bilish darajangizni yozing.", 'tillar');
    q(!/\[[^\]"]*\]/.test(hammasi.replace(/\["|"\]|\],\[|\[\]/g, '')), "Matnda to'ldirilmagan [qavsli] joy qolgan.", 'ozi');
    if (dz.rasm) q(d.rasm, "Bu dizaynda rasm o'rni bor: rasm qo'ying yoki rasmsiz dizayn tanlang.", 'rasm');
    q(bet <= (dz.bet || 1), "CV uzun chiqdi. Eski yoki ishga aloqasiz joylarini qisqartiring.", 'ishlagan');
    return r;
  }

  /* ---------- namunaviy iboralar: qavs ichini foydalanuvchi o'zi to'ldiradi ---------- */
  const OZI = { ofis: ["[Soha] sohasida [necha] yil ishlaganman. [Nima]da kuchliman."], talaba: ["[Yo'nalish] talabasiman. [Soha]da amaliyot izlayapman.", "Vazifani muddatida topshiraman, yangi dasturni tez o'rganaman."], ustoz: ["[Necha] yildan beri [fan]dan dars beraman. Mavzuni [qanday usul] bilan tushuntiraman."], it: ["[Qanday tizim]larning [qaysi] qismini yozaman. Asosiy vositalarim: [til va freymvork]."], ijod: ["[Qanday ish] bilan shug'ullanaman. Oxirgi loyiham: [nomi]."], muhandis: ["[Obyekt turi] loyihalarida [necha] yil qatnashganman."], xizmat: ["Mijozlar bilan [necha] yil ishlaganman. [Kassa, telefon yoki savdo zali]da tajribam bor."], rahbar: ["[Necha] kishilik jamoani boshqarganman. Asosiy natijam: [natija]."], ilm: ["[Mavzu] bo'yicha tadqiqot olib boraman. [Nechta] ilmiy ishim chop etilgan."], xalqaro: ["[Job title] with [number] years of experience in [field]. I am strongest in [skill]."] };
  const ISH = ["[Nima]ni [qancha]ga oshirdim", "[Nima] vaqtini [qancha]dan [qancha]ga qisqartirdim", "[Necha] kishilik guruhni boshqardim", "[Nima]ni noldan yo'lga qo'ydim", "Har oy [nima]ni tayyorladim", "Yangi xodimlarni [nima]ga o'rgatdim"];
  const KON = { ofis: ["Hisobot tayyorlash", "Hujjat yuritish", "Moliyaviy tahlil", "Muzokara"], talaba: ["Taqdimot", "Jamoada ishlash", "Ma'lumot izlash", "Vaqtni rejalash"], ustoz: ["Dars rejalash", "O'quvchini baholash", "Ota-onalar bilan ishlash", "Onlayn dars"], it: ["Dasturlash", "Ma'lumotlar bazasi", "Sinov yozish", "Git"], ijod: ["Tipografika", "Rang bilan ishlash", "Suratga olish", "Montaj"], muhandis: ["Chizma o'qish", "Hisob-kitob", "Texnik nazorat", "Mehnat muhofazasi"], xizmat: ["Mijoz bilan muloqot", "Kassa", "Telefon orqali savdo", "Inventarizatsiya"], rahbar: ["Jamoa boshqarish", "Byudjet", "Strategik rejalash", "Muzokara"], ilm: ["Tajriba o'tkazish", "Statistik tahlil", "Maqola yozish", "Grant arizasi"], xalqaro: ["Teamwork", "Data analysis", "Project planning", "Public speaking"] };

  HU.cvUI = function (X) {
    const { el, T, $ } = X, U = {};
    const dz = v => D.find(x => x.id === v) || D[0], soz = () => (X.qor().d._ = X.qor().d._ || {});
    /* ---------- rasm o'rnidagi soya ---------- */
    let soya = null;
    U.soya = () => { if (soya) return soya; const c = document.createElement('canvas'), g = c.getContext('2d'); c.width = 270; c.height = 360; const q = g.createLinearGradient(0, 0, 270, 360); q.addColorStop(0, '#dfe5ea'); q.addColorStop(1, '#b9c4ce'); g.fillStyle = q; g.fillRect(0, 0, 270, 360); g.fillStyle = '#8495a4'; g.beginPath(); g.ellipse(135, 390, 112, 130, 0, 0, 7); g.fill(); g.fillStyle = '#95a5b2'; g.fillRect(112, 215, 46, 60); g.beginPath(); g.ellipse(135, 160, 58, 74, 0, 0, 7); g.fill(); return soya = c.toDataURL('image/jpeg', .9); };
    U.namuna = (v, s) => { const x = dz(v), n = CV.namuna(v); return n ? Object.assign({}, n, x.rasm ? { rasm: U.soya() } : {}, { _: Object.assign({}, s || {}, n._) }) : null; };

    /* ---------- sig'dirish: eng yirik pog'onadan boshlab, bet soni eng kam bo'lgani tanlanadi ---------- */
    let olchov = null;
    U.sigdir = function (v, f, yoq) {   /* f(z) -> model */
      const x = dz(v); U.bet = 1; if (x.asl) return f(0);
      const L = yoq ? [0] : x.bet === 2 ? ['k1', 0] : CV.POGONA;       if (!olchov) olchov = document.body.appendChild(el('div', { id: 'hu-olchov', 'aria-hidden': 'true' }));
      const son = z => { const M = f(z); M.zaxira = .45; const n = X.betlar(olchov, false, M); return n; };
      let a = 0, b = L.length - 1; const eng = son(L[b]);
      while (a < b) { const o = a + b >> 1; if (son(L[o]) <= eng) b = o; else a = o + 1; }
      olchov.textContent = ''; U.bet = eng; return f(L[a]);
    };

    /* ---------- bandli maydon: ish joyi, o'quv yurti, ko'nikma... ---------- */
    const yigq = (m, q) => { const t = q.map((s, i) => i < q.length - 1 ? String(s || '').replace(/;/g, ',').replace(/\n/g, ' ') : String(s || '')); if (!t.some(s => s.trim())) return ''; return m.ust.length === 4 ? (t[1].trim() ? t[0] + SEP + t[1] : t[0]) + '; ' + t[2] + '; ' + t[3] : t.join('; '); };
    const ajrat = (m, s) => { const q = String(s || '').split(';'), k = m.ust.length === 4 ? CV.juft(q[0] || '').concat((q[1] || '').trim(), q.slice(2).join(';').replace(/^ /, '')) : q.slice(0, m.ust.length - 1).map(x => x.trim()).concat(q.slice(m.ust.length - 1).join(';').trim()); while (k.length < m.ust.length) k.push(''); return k; };
    let oxirgiMatn = {};
    U.karta = function (m, x) {
      let L = (x && x.length ? x : ['']).map(s => ajrat(m, s)); const id = X.idsi(m), r = el('div', { 'class': 'hu-kr' });
      const saqla = () => X.qoy(m, L.map(q => yigq(m, q)));
      function chiz(fokus) {
        r.textContent = '';
        L.forEach((q, i) => {
          const t = (belgi, nom, yoq, f) => el('button', { type: 'button', 'class': 'hu-kt2', 'aria-label': T(nom) + ': ' + (i + 1), title: T(nom), disabled: yoq, onclick: f }, [svg(belgi)]);
          const kocir = n => { const z = L.splice(i, 1)[0]; L.splice(i + n, 0, z); saqla(); chiz(i + n); };
          r.appendChild(el('fieldset', { 'class': 'hu-kb' }, [el('legend', { text: T(m.birlik) + ' ' + (i + 1) }), el('div', { 'class': 'hu-kbt' }, [t('M6 14l6-6 6 6', "Yuqoriga", !i, () => kocir(-1)), t('M6 10l6 6 6-6', "Pastga", i === L.length - 1, () => kocir(1)), t('M6 6l12 12M18 6 6 18', "O'chirish", L.length < 2 && !q.some(s => s), () => { L.splice(i, 1); if (!L.length) L = [m.ust.map(() => '')]; saqla(); chiz(Math.max(0, i - 1)); })])]
            .concat(m.ust.map((u, j) => { const inp = el(u[2] ? 'textarea' : 'input', { id: i || j ? id + '-' + i + '-' + j : id, type: u[2] ? null : 'text', rows: u[2] ? 3 : null, placeholder: u[1], maxlength: u[2] ? 1200 : 200, autocomplete: 'off', oninput: () => { q[j] = inp.value; saqla(); }, onfocus: () => { if (u[2]) oxirgiMatn[m.id] = i; } }); inp.value = q[j]; return el('div', { 'class': 'hu-m' + (u[2] || m.ust.length === 2 || j === 0 && m.ust.length === 3 ? '' : ' yarim') }, [el('label', { 'for': inp.id, text: T(u[0]) }), inp]); }))));
        });
        yana.hidden = L.length >= m.eng; if (fokus != null && r.children[fokus]) r.children[fokus].querySelector('input,textarea').focus();
      }
      const yana = el('button', { type: 'button', 'class': 'hu-ikki', text: T(m.qosh), onclick: () => { L.push(m.ust.map(() => '')); chiz(L.length - 1); } });
      chiz();
      const qoshIbora = s => { if (m.ibora === 'ish') { const i = Math.min(oxirgiMatn[m.id] || 0, L.length - 1), j = m.ust.length - 1; L[i][j] = (L[i][j] ? L[i][j].replace(/\s+$/, '') + '\n' : '') + s; saqla(); chiz(); belgila(r.children[i].querySelector('textarea')); } else { let i = L.findIndex(q => !q.some(z => z)); if (i < 0) { L.push(m.ust.map(() => '')); i = L.length - 1; } L[i][0] = s; saqla(); chiz(); r.children[i].querySelectorAll('input')[1].focus(); } };
      return el('div', { 'class': 'hu-m' }, [el('span', { 'class': 'hu-lb' }, [document.createTextNode(T(m.nom)), m.majburiy ? null : el('i', { text: ' (' + T("ixtiyoriy") + ')' })].filter(Boolean)), r, yana, m.ibora ? ibora(m, qoshIbora) : null, m.yordam ? el('p', { 'class': 'hu-y', text: T(m.yordam) }) : null, el('p', { 'class': 'hu-x', id: id + '-x', hidden: true })]);
    };
    const svg = d => { const g = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); g.setAttribute('viewBox', '0 0 24 24'); g.setAttribute('aria-hidden', 'true'); const p = document.createElementNS('http://www.w3.org/2000/svg', 'path'); p.setAttribute('d', d); g.appendChild(p); return g; };
    function belgila(t) { const i = t.value.lastIndexOf('\n') + 1, a = t.value.indexOf('[', i), b = t.value.indexOf(']', a); t.focus(); if (a >= 0 && b > a) t.setSelectionRange(a, b + 1); }
    function ibora(m, f) {   /* kasb o'zgarsa, ochilganda yangilanadi */
      const q = el('div', { 'class': 'hu-ib' }), d = el('details', { 'class': 'hu-qol', ontoggle: () => { if (!d.open) return; q.textContent = ''; const K = kasbi(X.xom()), k = X.v() === 'xalqaro' ? 'xalqaro' : K[0] || 'ofis', L = m.ibora === 'ish' ? ISH : (m.ibora === 'ozi' ? OZI : KON)[k]; L.forEach(s => q.appendChild(el('button', { type: 'button', text: s, onclick: () => f(s) }))); } }, [el('summary', { text: T("Namunaviy iboralar") }), el('p', { 'class': 'hu-y', text: T(m.ibora === 'konikma' ? "Faqat haqiqatan biladiganingizni qo'shing." : "Bosing va [qavs] ichini o'z ma'lumotingiz bilan almashtiring.") }), q]);
      return d;
    }
    U.iboraMatn = (m, o) => ibora(m, s => { const bosh = o.value.trim(); o.value = (bosh ? bosh + '\n' : '') + s; o.dispatchEvent(new Event('input')); belgila(o); if (!bosh) return; o.value = o.value.replace('\n' + s, ' ' + s); o.dispatchEvent(new Event('input')); belgila(o); });

    /* ---------- forma tepasi: dizayn, rang, shrift ---------- */
    let mj = null, kut = 0;
    function almash(v) { X.almash(v); }
    function tanlov(nom, L, joriy, f, sinf) { return el('div', { 'class': 'hu-cs ' + (sinf || ''), role: 'group', 'aria-label': T(nom) }, [el('span', { text: T(nom) })].concat(el('div', {}, L.map(x => el('button', { type: 'button', 'aria-pressed': String(x[0] === joriy), 'aria-label': x[2] ? T(nom) + ': ' + T(x[1]) : null, title: x[2] ? T(x[1]) : null, style: x[2] ? '--r:#' + x[2] + ';--r2:#' + x[3] : null, text: x[2] ? '' : x[4] ? x[1] : T(x[1]), onclick: e => { f(x[0]); e.currentTarget.parentNode.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b === e.currentTarget))); } }))))); }
    U.tepa = function (J) {
      const x = dz(X.v()), s = soz(), qoy = (k, z) => { soz()[k] = z; X.saqla(); X.yangila(); taklif(true); };
      mj = el('div', { 'class': 'hu-mj3' });
      const Q = el('section', { 'class': 'hu-q hu-dz', 'data-q': 'nom', 'aria-labelledby': 'h-nom' }, [
        el('div', { 'class': 'hu-qb' }, [el('h2', { id: 'h-nom', text: T("Dizayn") + ': ' + T(x.nom) }), el('a', { 'class': 'hu-ikki', href: '#cv', text: T("Hamma dizaynlar ({n})", { n: D.length }) })]),
        el('p', { 'class': 'hu-y', text: T(x.asl ? "Bu qolipning rangi va shrifti o'zgarmaydi. Boshqa dizaynlarda tanlasa bo'ladi." : x.q) }),
        x.asl ? null : el('div', { 'class': 'hu-csq' }, [
          tanlov("Rang", Object.keys(CV.RANG).map(k => [k, CV.RANG[k][0], CV.RANG[k][1], CV.RANG[k][2]]), s.rang || x.rang, z => qoy('rang', z), 'rang'),
          tanlov("Shrift", x.shrift.map(k => [k, CV.SHRIFT[k][0], 0, 0, 1]), x.shrift.includes(s.shrift) ? s.shrift : x.shrift[0], z => qoy('shrift', z)),
          tanlov("Sarlavhalar tili", [['uz', "O'zbekcha", 0, 0, 1], ['en', "English", 0, 0, 1], ['ru', "Русский", 0, 0, 1]], s.til || x.til || 'uz', z => qoy('til', z)),
          el('label', { 'class': 'hu-bel' }, [(() => { const c = el('input', { type: 'checkbox', onchange: () => qoy('sig', c.checked ? 1 : 0) }); c.checked = s.sig !== 0; return c; })(), el('span', { text: T("Shrift va oraliqni o'zi moslasin") })])]),
        el('h3', { text: T("Sizga mos uchta dizayn") }), mj]);
      J.appendChild(Q);
      const M = manba(); if (M) J.appendChild(M);
      taklif();
    };
    function taklif(tez) {   /* uch dizayn foydalanuvchining o'z ma'lumoti bilan chiziladi; yozish to'xtaganda yangilanadi */
      clearTimeout(kut); kut = setTimeout(() => {
        if (!mj || !mj.isConnected || !mj.clientWidth) return; const d = X.xom(), L = mos(d); mj.textContent = '';
        L.forEach(q => { const v = el('div', { 'class': 'hu-kv', 'aria-hidden': 'true' }), b = el('button', { type: 'button', 'aria-pressed': String(q[0].id === X.v()), onclick: () => almash(q[0].id) }, [v, el('b', { text: T(q[0].nom) }), el('span', { text: T(q[1]) })]); mj.appendChild(b); X.betlar(v, true, X.quruvchi(q[0].id, d, 0)); });
      }, tez ? 60 : 450);
    }
    U.taklif = taklif;

    /* ---------- boshqa hujjatlarda yozilganini olish ---------- */
    function manba() {
      const d = X.xom(), P = X.profil(), A = X.oqi('tarjimai-hol').d || {}, O = X.oqi('obyektivka').d || {}, r = {};
      const ish = s => { const q = s.split(/\s+[\u2013-]\s+|,\s+/).map(z => z.trim()).filter(Boolean); if (q.length < 2) return ''; let k = 1; while (k < q.length - 2 && !/[a-z]/i.test(q[k])) k++; const davr = q.slice(0, k).join(' \u2013 '), oxir = q.length > k + 1 ? q.pop() : ''; return (oxir ? oxir + SEP + q.slice(k).join(', ') : q.slice(k).join(', ')) + '; ' + davr + '; '; };
      const oq = s => { const q = s.split(/,\s+/); return q.length < 2 ? s + '; ; ' : q[1] + '; ' + q[0] + '; ' + q.slice(2).join(', '); };
      if (!matnmi(d.kasb) && matnmi(P.ishlavozim)) r.kasb = P.ishlavozim;
      if (!bor(d.ishlagan).length) { const L = bor(A.ishlagan).length ? bor(A.ishlagan) : bor(O.ishlagan); const z = L.filter(s => !/ishlamagan/i.test(s)).map(ish).filter(Boolean).reverse(); if (z.length) r.ishlagan = z; }
      if (!bor(d.oqigan).length) { if (bor(A.oqigan).length) r.oqigan = bor(A.oqigan).map(oq).reverse(); else if (matnmi(P.otm)) r.oqigan = [P.otm + '; ; ' + (P.fakultet || '')]; }
      if (!matnmi(d.tugilgan) && matnmi(A.tugilgan || O.tugilgan)) r.tugilgan = A.tugilgan || O.tugilgan;
      const N = { kasb: "kasb", ishlagan: "ish joylari", oqigan: "ta'lim", tugilgan: "tug'ilgan sana" }, K = Object.keys(r); if (!K.length) return null;
      const e = el('div', { 'class': 'hu-olib' }, [el('p', { text: T("Boshqa hujjatlarda yozganingiz bor: {n}.", { n: K.map(k => T(N[k])).join(', ') }) }), el('button', { type: 'button', 'class': 'hu-ikki', text: T("CV'ga qo'shish"), onclick: () => { X.toldir(r); } })]);
      return e;
    }

    /* ---------- bo'limlar tartibi ---------- */
    U.tartib = function (J) {
      const x = dz(X.v()); if (x.asl) return; const r = el('ul', { 'class': 'hu-tr' });
      const chiz = (f, n) => {
        const s = soz(), d = X.xom(), L0 = s.tartib || CV.TARTIB, L = CV.TARTIB.slice().sort((a, b) => (L0.indexOf(a) + 1 || 99) - (L0.indexOf(b) + 1 || 99)), y = s.yashir || [], tola = L.filter(k => k === 'ozi' || k === 'taklif' ? matnmi(d[k]) : bor(d[CV.MANBA[k]]).length);
        r.textContent = ''; if (!tola.length) { r.appendChild(el('li', { text: T("Bo'limlar to'ldirilgach, shu yerda ko'rinadi.") })); return; }
        tola.forEach((k, i) => { const kocir = q => { const z = tola[i + q], t = L.filter(e => e !== k); t.splice(t.indexOf(z) + (q > 0 ? 1 : 0), 0, k); soz().tartib = t; X.saqla(); X.yangila(); chiz(k, q); };
          const yb = (dd, nom, yoq, q) => el('button', { type: 'button', 'class': 'hu-kt2', 'data-y': q, 'aria-label': T(nom) + ': ' + T(CV.NOM.uz[k]), disabled: yoq, onclick: () => kocir(q) }, [svg(dd)]);
          const c = el('input', { type: 'checkbox', onchange: () => { soz().yashir = c.checked ? y.filter(e => e !== k) : y.concat(k); X.saqla(); X.yangila(); chiz(); } }); c.checked = !y.includes(k);
          const li = el('li', {}, [el('label', { 'class': 'hu-bel' }, [c, el('span', { text: T(CV.NOM.uz[k]) })]), yb('M6 14l6-6 6 6', "Yuqoriga", !i, -1), yb('M6 10l6 6 6-6', "Pastga", i === tola.length - 1, 1)]); r.appendChild(li);
          if (f === k) { const b = li.querySelector('[data-y="' + n + '"]'); (b.disabled ? li.querySelector('.hu-kt2:not(:disabled)') : b).focus(); } });
      };
      J.appendChild(el('details', { 'class': 'hu-soz hu-trq', ontoggle: e => { if (e.currentTarget.open) chiz(); } }, [el('summary', { text: T("Bo'limlar tartibi") }), el('p', { text: T("Yuqoriga yoki pastga suring. Belgisi olingan bo'lim CV'da chiqmaydi, yozganingiz saqlanadi.") + (x.ustun === 2 ? ' ' + T("Bu dizaynda tartib har ustunning o'z ichida ishlaydi.") : '') }), r]));
    };

    /* ---------- tayyorlik ---------- */
    let tay = null;
    U.tayyorlik = function (J) { tay = el('section', { 'class': 'hu-tay', 'aria-live': 'polite' }); J.appendChild(tay); };
    U.baho = function (bet) {
      if (!tay || !tay.isConnected) return; const L = tekshir(X.xom(), dz(X.v()), bet), y = L.filter(q => !q.ok), n = L.length - y.length, ochiq = tay.querySelector('details') && tay.querySelector('details').open;
      tay.textContent = ''; tay.appendChild(el('div', { 'class': 'hu-tb2' }, [el('h2', { text: y.length ? T("Tayyorlik: {n} / {j}", { n, j: L.length }) : T("CV yuborishga tayyor") }), el('i', { style: '--f:' + n / L.length, 'aria-hidden': 'true' })]));
      const li = q => el('li', {}, [el('button', { type: 'button', text: T(q.matn), onclick: () => X.och(q.m) })]);
      if (y.length) { tay.appendChild(el('ul', {}, y.slice(0, 3).map(li))); if (y.length > 3) { const d = el('details', {}, [el('summary', { text: T("Yana {n} ta", { n: y.length - 3 }) }), el('ul', {}, y.slice(3).map(li))]); d.open = !!ochiq; tay.appendChild(d); } }
    };

    /* ---------- galereya: #cv ---------- */
    const G = { rasm: '', ustun: '', kasb: '', men: 0 }; let kuzat = null;
    U.galereya = function () {
      const p = new URLSearchParams(location.search); ['rasm', 'ustun', 'kasb'].forEach(k => { G[k] = p.get('cv-' + k) || ''; });
      const d = X.xomCV(), yozgan = ['kasb', 'ozi'].some(k => matnmi(d[k])) || bor(d.ishlagan).length || bor(d.oqigan).length; G.men = yozgan ? 1 : 0;
      const F = $('cvf'), J = $('cvg'); F.textContent = ''; J.textContent = '';
      if (kuzat) kuzat.disconnect(); kuzat = new IntersectionObserver(E => E.forEach(e => { if (e.isIntersecting) { kuzat.unobserve(e.target); X.navbat(() => rasm(e.target)); } }), { rootMargin: '400px' });
      const MR = { rasm: [['', "Hammasi"], ['1', "Rasmli"], ['0', "Rasmsiz"]], ustun: [['', "Hammasi"], ['1', "Bir ustun"], ['2', "Ikki ustun"]], kasb: [['', "Hammasi"]].concat(CV.KASB) }, NM = { rasm: "Rasm", ustun: "Ustun", kasb: "Kasb" };
      const mosmi = (x, k, z) => z === '' || (k === 'rasm' ? String(x.rasm || 0) === z : k === 'ustun' ? String(x.ustun) === z : x.kasb.includes(z));
      function suz(yoz) {
        const K = D.filter(x => ['rasm', 'ustun', 'kasb'].every(k => mosmi(x, k, G[k])));
        J.querySelectorAll('article').forEach(a => { a.hidden = !K.some(x => x.id === a.dataset.v); });
        F.querySelectorAll('button[data-k]').forEach(b => { const k = b.dataset.k, z = b.dataset.z, n = D.filter(x => ['rasm', 'ustun', 'kasb'].every(q => mosmi(x, q, q === k ? z : G[q]))).length; b.setAttribute('aria-pressed', String(G[k] === z)); b.disabled = !n && G[k] !== z; b.querySelector('i').textContent = n; });
        $('cvson').textContent = T("{n} ta dizayn", { n: K.length });
        if (yoz) { const q = new URLSearchParams(location.search); ['rasm', 'ustun', 'kasb'].forEach(k => { if (G[k]) q.set('cv-' + k, G[k]); else q.delete('cv-' + k); }); const s = q.toString(); history.replaceState(null, '', location.pathname + (s ? '?' + s : '') + location.hash); }
      }
      Object.keys(MR).forEach(k => F.appendChild(el('div', { 'class': 'hu-cvq', role: 'group', 'aria-label': T(NM[k]) }, [el('span', { text: T(NM[k]) }), el('div', { 'class': 'hu-chip' }, MR[k].map(z => el('button', { type: 'button', 'data-k': k, 'data-z': z[0], onclick: () => { G[k] = z[0]; suz(true); } }, [document.createTextNode(T(z[1]) + ' '), el('i')])))])));
      if (yozgan) F.appendChild(el('label', { 'class': 'hu-bel' }, [(() => { const c = el('input', { type: 'checkbox', onchange: () => { G.men = c.checked ? 1 : 0; J.querySelectorAll('.hu-kv').forEach(v => { v.textContent = ''; kuzat.observe(v); }); } }); c.checked = true; return c; })(), el('span', { text: T("Mening ma'lumotim bilan ko'rsatish") })]));
      function rasm(v) { const x = v.x, s = X.xomCV(); X.betlar(v, true, G.men ? X.quruvchi(x.id, s, 0) : x.asl ? X.quruvchi('a', Object.assign(X.namunaA(), { rasm: U.soya(), _: { namuna: 1 } }), 0) : U.sigdir(x.id, z => { const n = U.namuna(x.id); n._ = Object.assign({}, n._, { z }); return X.quruvchi(x.id, n); })); }
      const sara = yozgan ? mos(d).map(q => q[0].id) : [];
      D.slice().sort((a, b) => (sara.indexOf(a.id) + 1 || 9) - (sara.indexOf(b.id) + 1 || 9)).forEach(x => { const v = el('div', { 'class': 'hu-kv', 'aria-hidden': 'true' }); v.x = x; kuzat.observe(v);
        J.appendChild(el('article', { 'class': 'hu-cvk', 'data-v': x.id }, [v, el('div', {}, [el('h3', {}, [el('a', { href: '#rezyume/' + x.id, text: T(x.nom) })]), sara.includes(x.id) ? el('b', { text: T("Sizga mos") }) : null, el('p', { text: T(x.q) }), el('p', { 'class': 'hu-cvt', text: [T(x.rasm ? "Rasmli" : "Rasmsiz"), T(x.ustun === 2 ? "Ikki ustun" : "Bir ustun").toLowerCase(), x.bet === 2 ? T("Ikki betgacha").toLowerCase() : ''].filter(Boolean).join(', ') })])])); });
      suz();
    };
    return U;
  };
  HU.cvUI.mos = mos; HU.cvUI.tekshir = tekshir;
})();
