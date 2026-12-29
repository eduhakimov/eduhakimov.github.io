/* Hujjat ustasi: hujjat ta'riflari. Yangi hujjat = SHABLON ga bitta yozuv. DOM va XML yo'q.
   qism  - forma bo'limi va varaqdagi blok (bir xil id bilan bog'lanadi), sababi va manbasi bilan
   maydon - tur: matn | uzun | sana | tanlov | takror ; v: qaysi variantlarda ko'rinadi ; profil: qurilmada eslab qolinadi
   hosila - boshqa maydonlardan yasaladigan yozuv; foydalanuvchi qo'lda o'zgartira oladi
   tuz    - (d, v) => Model */
(function (G) {
  'use strict';
  var HU = G.HU = G.HU || {}, T = HU.til, NB = T.NB;

  /* ---------- manbalar ---------- */
  var KITOB = ["qollanma", "\"Davlat tilida ish yuritish\" amaliy qo'llanmasi (2021)."];
  var QONUN = ["rasmiy", "\"Jismoniy va yuridik shaxslarning murojaatlari to'g'risida\"gi Qonun (O'RQ-445, 11.09.2017), 3-, 28- va 29-moddalar."];
  var VM140 = ["rasmiy", "Vazirlar Mahkamasining 29.03.1999 yildagi 140-son qarori bilan tasdiqlangan ish yuritish yo'riqnomasi."];
  var KAFEDRA = ["kafedra", "Titul uchun yagona rasmiy o'lcham topilmadi. Kafedrangiz namunasi bilan solishtiring."];
  var OAK = ["rasmiy", "OAK dissertatsiya rasmiylashtirish qoidalari (ro'yxat raqami 2665), 19-23-bandlar. Referatda odat bo'yicha qo'llanadi, kafedra talabi ustun."];

  var DISS = ["amaliyot", "Qoidalar bo'yicha tayyorlangan magistrlik dissertatsiyasining formati. Kafedra talabi ustun."];

  /* ---------- takrorlanadigan maydonlar ---------- */
  var FISH = { id: 'fish', nom: "Familiya, ism, otangizning ismi", tur: 'matn', majburiy: 1, namuna: "Rustamova Nodira Anvar qizi", profil: 1, avto: 'name' };
  var FAK = { id: 'fakultet', nom: "Fakultet", tur: 'matn', majburiy: 1, namuna: "Iqtisodiyot fakulteti", profil: 1 };
  var KURS = { id: 'kurs', nom: "Kurs", tur: 'tanlov', majburiy: 1, namuna: '2', profil: 1, tanlov: [['1', '1-kurs'], ['2', '2-kurs'], ['3', '3-kurs'], ['4', '4-kurs'], ['5', '5-kurs']], yarim: 1, qolip: '[raqam]' };
  var GURUH = { id: 'guruh', nom: "Guruh", tur: 'matn', majburiy: 1, namuna: '204', qolip: '[guruh raqami]', profil: 1, yarim: 1 };
  var SANA = { id: 'sana', nom: "Yozilgan sana", tur: 'sana', majburiy: 1, bugun: 1, qolip: '[yil, kun, oy]' };
  var OTM = { id: 'otm', nom: "Universitet yoki institut", tur: 'matn', majburiy: 1, namuna: "Zarafshon davlat universiteti", profil: 1 };
  function bilan(m, q) { var r = {}, k; for (k in m) r[k] = m[k]; for (k in q) r[k] = q[k]; return r; }

  function fakultet(s) { return s && !/fakultet|institut|bo\u2018lim|maktab|markaz/i.test(s) ? s + ' fakulteti' : s; }
  function kafedra(s) { return s && !/kafedra|bo\u2018lim/i.test(s) ? s + ' kafedrasi' : s; }
  function guruh(s) { return !s ? '' : /guruh/i.test(s) ? s : s + '-guruh'; }
  function talaba(d) { return [fakultet(d.fakultet), d.kurs && d.kurs + '-bosqich', guruh(d.guruh)].filter(Boolean).join(' '); }
  function qosh() { return [].filter.call(arguments, Boolean).join(' '); }
  function sababsiz(s) { return T.bosh(T.uchsiz(s).replace(/\s+(tufayli|sababli|uchun)$/i, '')); }
  function tirnoq(s) { return '\u201c' + T.uchsiz(s).replace(/^[\u00ab\u201c"]+|[\u00bb\u201d"]+$/g, '') + '\u201d'; }

  /* imzo satri. Lavozimsiz: imzo chizig'i va ism. Lavozim bilan: lavozim chapda, o'rtada imzo va muhrga joy, ism o'ng chetda, qalin */
  function imzo(chap, ism, muhr) {
    var q = [], s = '', uz = ism.replace(/[\ue000\ue001]/g, '').length;
    if (!chap) return uz > 22 ? [b('Imzo', 'imzo', '\t\t'), b('ImzoIsm', 'imzo', ism)] : [b('Imzo', 'imzo', '\t\t\t' + ism)];
    chap.split('\n').forEach(function (satr) { satr.split(/ (?![^\ue000]*\ue001)/).forEach(function (w) { if (s && (s + ' ' + w).length > 26) { q.push(s); s = w; } else s = s ? s + ' ' + w : w; }); if (s) q.push(s); s = ''; });
    s = q.join('\n') + ':';
    if (muhr && uz > 16) return [b('ImzoM', 'imzo', s + '\t' + muhr), b('ImzoIsmQ', 'imzo', ism)];
    return uz > 32 ? [b('ImzoQ', 'imzo', s), b('ImzoIsmQ', 'imzo', ism)] : [muhr ? b('ImzoM', 'imzo', s + '\t' + muhr + '\t' + ism) : b('ImzoQ', 'imzo', s + '\t' + ism)];
  }
  function b(uslub, qism, matn, q) { return bilan({ tur: 'abzas', uslub: uslub, q: qism, matn: matn }, q || {}); }
  function abzaslar(uslub, qism, matn) { return T.toza(matn).split('\n').filter(Boolean).map(function (m) { return b(uslub, qism, m); }); }

  /* ---------- umumiy qismlar ---------- */
  var KIMGA = {
    id: 'kimga', nom: "Kimga", nega: "Hujjat aniq bir rahbarga yoziladi: usiz uni kim hal qilishi noma'lum bo'ladi.", asos: KITOB,
    maydon: [
      { id: 'lavozim', nom: "Muassasa va lavozim", tur: 'matn', majburiy: 1, namuna: "Zarafshon davlat universiteti rektori", profil: 1, taklif: ["Andijon davlat universiteti rektori", "Fakultet dekani", "Kafedra mudiri"] },
      { id: 'rahbar', nom: "Rahbarning ismi", tur: 'matn', majburiy: 1, namuna: "A.B.Karimov", yordam: "Qo'shimchasiz yozing: \"-ga\" o'zi qo'shiladi.", profil: 1 },
      { id: 'kimga', nom: "Varaqda shunday chiqadi", tur: 'uzun', hosila: function (d) { return T.ga(qosh(T.uchsiz(d.lavozim), T.ajralmas(d.rahbar))); } }
    ]
  };
  function kimdan(asos, nega) {
    return {
      id: 'kimdan', nom: "Kimdan", nega: nega, asos: asos,
      maydon: [FISH, FAK, KURS, GURUH,
        { id: 'kimdan', nom: "Varaqda shunday chiqadi", tur: 'uzun', hosila: function (d) { return T.dan(qosh(talaba(d), 'talabasi', T.ismOldin(d.fish))); } }]
    };
  }
  function sanaImzo(nega, asos) {
    return {
      id: 'imzo', nom: "Sana va imzo", nega: nega, asos: asos,
      maydon: [SANA, { id: 'ism', nom: "Imzo yonidagi ism", tur: 'matn', hosila: function (d) { return T.qisqa(d.fish); } }]
    };
  }
  var ILOVA = {
    id: 'ilova', nom: "Ilova", nega: "Qo'shilgan hujjat yo'qolsa, nima topshirilgani shu satrdan ko'rinadi.", asos: KITOB,
    maydon: [{ id: 'ilova', nom: "Qo'shiladigan hujjat (bo'lsa)", tur: 'matn', namuna: "ota-onam arizasi, 1 varaq", yordam: "Hujjat qo'shmasangiz, bo'sh qoldiring. Bir nechta bo'lsa, nuqtali vergul bilan ajrating: o'zi raqamlanadi." }]
  };
  function ilovaBlok(d) {
    var L = T.toza(d.ilova).replace(/^ilova\s*:\s*/i, '').split(';').map(T.uchsiz).filter(Boolean);
    return L.map(function (s, i) { return b('Izoh', 'ilova', (i ? '' : 'Ilova: ') + (L.length > 1 ? i + 1 + '. ' + T.bosh(s) : s) + '.'); });
  }
  function nomBlok(m) { return b('Nom', 'nom', m); }
  /* ariza qolipi (foydalanuvchi tuzatgan namuna, 2026-12-25): kimga va kimdan bitta abzasda, 1,15 oraliq, oxirida sana chapda, ism o'ngda */
  function xatNomi(nom, osti) { return osti ? [b('ArizaNomiO', 'nom', nom), b('ArizaOsti', 'nom', osti)] : [b('ArizaNomi', 'nom', nom)]; }
  function xatOxiri(d) {
    var ism = d.ism.replace('I.Familiya', 'F.I.Sh.');
    return [b(ism.replace(/[\ue000\ue001]/g, '').length > 17 ? 'SanaImzoU' : 'SanaImzo', 'imzo', T.sana(d.sana) + '\t' + ism)];
  }
  function xatBoshi(d) { return [b('Manzil', 'kimga', d.kimga + ' \ue002' + d.kimdan, { bolak: ['kimga', 'kimdan'] })]; }
  function xat(d, nom, matn) { return { sahifa: { oraliq: 1.15 }, blok: xatBoshi(d).concat(xatNomi(nom), abzaslar('Matn', 'matn', T.gap(matn)), ilovaBlok(d), xatOxiri(d)) }; }

  var ARIZA = {
    id: 'ariza', nom: "Ariza", kim: 'talaba',
    variant: [
      { id: 'ruxsat', nom: "Darsdan ruxsat" }, { id: 'yotoqxona', nom: "Yotoqxona" },
      { id: 'qayta', nom: "Qayta topshirish" }, { id: 'erkin', nom: "Boshqa mavzu" }],
    nomNega: "Hujjat turi bir qarashda ko'rinishi kerak: ish yurituvchi uni shu nom bo'yicha ro'yxatga oladi.", nomAsos: KITOB,
    keyin: ["Faylni Word'da oching va bir marta o'qib chiqing.", "Chop eting va ismingiz yoniga imzo qo'ying."],
    qism: [
      KIMGA,
      kimdan(QONUN, "Javob aynan sizga qaytishi kerak. Familiyasi ko'rsatilmagan murojaat anonim hisoblanadi va ko'rib chiqilmaydi."),
      {
        id: 'matn', nom: "Nima so'raysiz", nega: "Rahbar bir o'qishda qaror qila olishi uchun: aniq iltimos, muddat va sabab. Ortiqcha gap qarorni kechiktiradi.", asos: VM140,
        maydon: [
          { id: 'sabab', nom: "Sababi", tur: 'matn', majburiy: 1, v: ['ruxsat', 'qayta'], namuna: "Oilaviy sharoitim", yordam: "Qisqa yozing, \"tufayli\" o'zi qo'shiladi. Masalan: Sog'lig'im." },
          { id: 'boshlanish', nom: "Qachondan", tur: 'sana', majburiy: 1, v: ['ruxsat'], namunaKun: { ruxsat: 3 }, yarim: 1 },
          { id: 'tugash', nom: "Qachongacha", tur: 'sana', majburiy: 1, v: ['ruxsat'], namunaKun: { ruxsat: 7 }, yarim: 1 },
          { id: 'qayerdan', nom: "Qayerdan kelgansiz", tur: 'matn', majburiy: 1, v: ['yotoqxona'], namuna: "Zarafshon shahri", yordam: "Viloyat, tuman yoki shahar." },
          { id: 'oquvyili', nom: "Qaysi o'quv yili uchun", tur: 'matn', majburiy: 1, v: ['yotoqxona'], namuna: "2026/2027" },
          { id: 'fan', nom: "Fan nomi", tur: 'matn', majburiy: 1, v: ['qayta'], namuna: "Iqtisodiyot nazariyasi" },
          { id: 'nazorat', nom: "Qaysi nazorat", tur: 'tanlov', majburiy: 1, v: ['qayta'], namuna: 'yakuniy', tanlov: [['yakuniy', 'Yakuniy nazorat'], ['oraliq', 'Oraliq nazorat']] },
          { id: 'erkin', nom: "Ariza matni", tur: 'uzun', majburiy: 1, v: ['erkin'], namuna: "Menga o'qish joyimdan ma'lumotnoma berishingizni so'rayman.", yordam: "Bir-ikki gap yetadi. Oxirini \"so'rayman\" bilan tugating." },
          {
            id: 'matn', nom: "Varaqda shunday chiqadi", tur: 'uzun', v: ['ruxsat', 'yotoqxona', 'qayta'], hosila: function (d, v) {
              var s = sababsiz(d.sabab), y = T.uchsiz(d.oquvyili).replace(/-?\s*o\u2018quv yili$/i, '');
              return v === 'ruxsat' ? s + " tufayli menga " + T.oraliq(d.boshlanish, d.tugash) + " darslardan ruxsat berishingizni so'rayman."
                : v === 'yotoqxona' ? "Men " + T.dan(d.qayerdan) + " kelib o'qiyman. Menga " + y + "-o'quv yili uchun talabalar turar joyidan o'rin ajratishingizni so'rayman."
                : s + " tufayli " + tirnoq(d.fan) + " fanidan " + d.nazorat + " nazoratda qatnasha olmadim. Menga ushbu nazoratni qayta topshirishga ruxsat berishingizni so'rayman.";
            }
          }]
      },
      bilan(ILOVA, { maydon: [bilan(ILOVA.maydon[0], { namunaV: { ruxsat: "ota-onam arizasi, 1 varaq", yotoqxona: "yashash joyidan ma'lumotnoma, 1 varaq", qayta: "tibbiy ma'lumotnoma, 1 varaq" } })] }),
      sanaImzo("Imzosiz ariza anonim hisoblanadi va ko'rib chiqilmaydi. Ko'rib chiqish muddati ariza kelib tushgan kundan sanaladi. Chop etgach, ismingiz yoniga qo'lda imzo qo'ying.", QONUN)
    ],
    tekshir: [{ v: ['ruxsat'], maydon: 'tugash', kerak: ['boshlanish', 'tugash'], shart: function (d) { return d.tugash >= d.boshlanish; }, xabar: "Tugash sanasi boshlanishdan oldin. Sanani tekshiring." }],
    tuz: function (d, v) {
      return xat(d, 'ARIZA', v === 'erkin' ? d.erkin : d.matn);
    }
  };

  var TUSHUNTIRISH = {
    id: 'tushuntirish', nom: "Tushuntirish xati", kim: 'talaba',
    variant: [{ id: 'qoldirish', nom: "Dars qoldirish" }, { id: 'kechikish', nom: "Kechikish" }, { id: 'erkin', nom: "Boshqa holat" }],
    nomNega: "Arizadan farqi shu nomda: bu iltimos emas, sabab bayoni.", nomAsos: KITOB, keyin: ARIZA.keyin,
    qism: [
      KIMGA,
      kimdan(KITOB, "Rahbar xat kimdan kelganini, qaysi kurs va guruh ekanini bir qarashda ko'rishi kerak."),
      {
        id: 'matn', nom: "Nima bo'ldi", nega: "Rahbar qarorni shu matnga qarab qabul qiladi: voqea, sana va sabab aniq bo'lsin.", asos: KITOB,
        maydon: [
          { id: 'kun', nom: "Qaysi kuni", tur: 'sana', majburiy: 1, v: ['qoldirish', 'kechikish'], namunaKun: { qoldirish: -1, kechikish: -1 }, yarim: 1 },
          { id: 'daqiqa', nom: "Necha daqiqa", tur: 'matn', majburiy: 1, v: ['kechikish'], namuna: '30', yarim: 1, son: 1 },
          { id: 'fan', nom: "Fan nomi", tur: 'matn', majburiy: 1, v: ['qoldirish', 'kechikish'], namuna: "Iqtisodiyot nazariyasi" },
          { id: 'sabab', nom: "Sababi, to'liq gap bilan", tur: 'uzun', majburiy: 1, v: ['qoldirish', 'kechikish'], namuna: "Bunga yo'lda avtobusning buzilib qolgani sabab bo'ldi.", yordam: "Bo'lgan voqeani o'zingiz yozing." },
          { id: 'keyin', nom: "Bundan keyin nima qilasiz", tur: 'uzun', v: ['qoldirish', 'kechikish'], namuna: "Kelgusida bunday holatga yo'l qo'ymaslikka harakat qilaman." },
          { id: 'erkin', nom: "Xat matni", tur: 'uzun', majburiy: 1, v: ['erkin'], namuna: "Men 7-dekabr kuni topshirishim kerak bo'lgan mustaqil ishni vaqtida topshira olmadim.", yordam: "Uch narsa: nima bo'ldi, sababi, bundan keyin nima qilasiz." },
          {
            id: 'matn', nom: "Varaqda shunday chiqadi", tur: 'uzun', v: ['qoldirish', 'kechikish'], hosila: function (d, v) {
              var n = parseInt(d.daqiqa, 10);
              return qosh("Men " + T.sana(d.kun) + " kuni " + tirnoq(d.fan) + (v === 'kechikish' ? " darsiga " + (n || d.daqiqa) + " daqiqa kechikib keldim." : " darsida qatnasha olmadim."), T.gap(d.sabab), T.gap(d.keyin));
            }
          }]
      },
      bilan(ILOVA, { maydon: [bilan(ILOVA.maydon[0], { namuna: '' })] }),
      sanaImzo("Imzo matn sizniki ekanini tasdiqlaydi, sana esa xat qachon berilganini ko'rsatadi. Chop etgach, ismingiz yoniga qo'lda imzo qo'ying.", KITOB)
    ],
    tekshir: [
      { v: ['kechikish'], maydon: 'daqiqa', kerak: ['daqiqa'], shart: function (d) { return parseInt(d.daqiqa, 10) > 0; }, xabar: "Faqat son yozing, masalan 30." },
      { v: ['qoldirish', 'kechikish'], maydon: 'kun', kerak: ['kun', 'sana'], shart: function (d) { return d.kun <= d.sana; }, xabar: "Dars kuni xat yozilgan sanadan keyin. Sanani tekshiring." }],
    tuz: function (d, v) { return xat(d, 'TUSHUNTIRISH XATI', v === 'erkin' ? d.erkin : d.matn); }
  };

  var MALUMOTNOMA = {
    id: 'malumotnoma', nom: "Ma'lumotnoma", kim: 'tashkilot',
    ogoh: "Ma'lumotnomani dekanat yoki o'quv bo'limi beradi. Bu faqat matn qolipi: raqam, imzo va muhrni vakolatli shaxs qo'yadi, ularsiz hujjat hech narsani tasdiqlamaydi.",
    variant: [{ id: 'oqish', nom: "O'qiyotgani haqida" }, { id: 'erkin', nom: "Boshqa fakt" }],
    nomNega: "Ma'lumotnoma muassasa nomidan bitta faktni tasdiqlaydi.", nomAsos: KITOB,
    keyin: ["Faylni dekanat yoki o'quv bo'limiga bering.", "Vakolatli xodim ma'lumotni tekshiradi, raqam, imzo va muhr qo'yadi."],
    qism: [
      { id: 'tashkilot', nom: "Kim beradi", nega: "Faktni kim tasdiqlayotgani birinchi qarashda ko'rinishi kerak. Odatda blankada tayyor turadi.", asos: KITOB, maydon: [OTM, FAK] },
      { id: 'raqam', nom: "Raqam va sana", nega: "Raqam bo'yicha hujjat muassasa daftaridan topiladi. Raqamni ish yurituvchi beradi, shuning uchun joyi bo'sh turadi.", asos: KITOB, maydon: [SANA] },
      {
        id: 'matn', nom: "Nima tasdiqlanadi", nega: "Faqat bitta fakt yoziladi: ortiqcha ma'lumot kerak emas.", asos: KITOB,
        maydon: [bilan(FISH, { nom: "Kim haqida: familiya, ism, otasining ismi" }), bilan(KURS, { v: ['oqish'] }),
          { id: 'shakl', nom: "Ta'lim shakli", tur: 'tanlov', majburiy: 1, v: ['oqish'], namuna: 'kunduzgi', profil: 1, yarim: 1, tanlov: [['kunduzgi', 'Kunduzgi'], ['kechki', 'Kechki'], ['sirtqi', 'Sirtqi'], ['masofaviy', 'Masofaviy']] },
          { id: 'fakt', nom: "Fakt", tur: 'uzun', majburiy: 1, v: ['erkin'], namuna: "2025/2026-o'quv yilida talabalar turar joyida yashagan.", yordam: "Ismdan keyin davom etadigan qilib yozing." },
          {
            id: 'matn', nom: "Varaqda shunday chiqadi", tur: 'uzun', hosila: function (d, v) {
              return v === 'erkin' ? qosh(T.ismOldin(d.fish), T.past(T.gap(d.fakt))) : qosh(T.ismOldin(d.fish), "haqiqatan ham", d.otm, T.ning(fakultet(d.fakultet)), d.kurs + '-bosqich', d.shakl, "ta'lim shakli talabasi hisoblanadi.");
            }
          }]
      },
      { id: 'maqsad', nom: "Qayerga beriladi", nega: "Shaxsiy ma'lumotnomada kimga yo'llangani tepada emas, matn oxirida yoziladi.", asos: KITOB, maydon: [{ id: 'joy', nom: "Tashkilot nomi", tur: 'matn', majburiy: 1, namuna: "yashash joyidagi mahalla fuqarolar yig'ini", yordam: "Qo'shimchasiz yozing: \"-ga\" o'zi qo'shiladi." }] },
      { id: 'imzo', nom: "Kim imzolaydi", nega: "Imzo va muhrsiz ma'lumotnoma hech narsani tasdiqlamaydi. Dastur ularni qo'ymaydi.", asos: KITOB,
        maydon: [{ id: 'imzolavozim', nom: "Lavozimi", tur: 'matn', majburiy: 1, namuna: "Fakultet dekani" }, { id: 'imzoism', nom: "Ismi", tur: 'matn', majburiy: 1, namuna: "S.T.Qodirov" }] }
    ],
    tuz: function (d) {
      return { blok: [b('Tashkilot', 'tashkilot', T.katta(d.otm) + '\n' + T.katta(fakultet(d.fakultet))), b('SanaRaqam', 'raqam', "_________-son\t" + T.sana(d.sana)), nomBlok("MA'LUMOTNOMA")]
        .concat(abzaslar('Matn', 'matn', T.gap(d.matn)), [b('Matn', 'maqsad', "Ma'lumotnoma " + T.ga(d.joy) + " taqdim etish uchun berildi.")], imzo(T.uchsiz(d.imzolavozim), T.ajralmas(d.imzoism), "(muhr o'rni)")) };
    }
  };

  /* ---------- titul: alohida hujjat va referatning birinchi beti ---------- */
  var ISH = ['referat', 'mustaqil', 'kurs'], TUR = { referat: 'REFERAT', mustaqil: "MUSTAQIL ISH", kurs: "KURS ISHI", bmi: "BITIRUV MALAKAVIY ISHI", amaliyot: "AMALIYOT HISOBOTI" };
  var TITULQISM = [
    { id: 'muassasa', nom: "Universitet", nega: "Ish qayerda bajarilgani yuqoridan pastga aniqlashadi: vazirlik, universitet, fakultet, kafedra.", asos: KAFEDRA,
      maydon: [{ id: 'vazirlik', nom: "Vazirlik", tur: 'uzun', profil: 1, boshlangich: "O'zbekiston Respublikasi Ta'lim va ilm-fan vazirligi", yordam: "Titulda kerak bo'lmasa, o'chiring." }, OTM, FAK,
        { id: 'kafedra', nom: "Kafedra", tur: 'matn', majburiy: 1, namuna: "Iqtisodiyot nazariyasi kafedrasi", profil: 1 }] },
    { id: 'ish', nom: "Ish", nega: "Mavzu, fan va ish turi titulning markazida turadi: o'qituvchi ishni shu uch satrdan taniydi.", asos: KAFEDRA,
      maydon: [{ id: 'fan', nom: "Fan nomi", tur: 'matn', majburiy: 1, v: ISH, namuna: "Iqtisodiyot nazariyasi" },
        { id: 'yonalish', nom: "Ta'lim yo'nalishi", tur: 'matn', majburiy: 1, v: ['bmi'], namuna: "Iqtisodiyot (tarmoqlar va sohalar bo'yicha)" },
        { id: 'amaliyot', nom: "Amaliyot turi", tur: 'matn', majburiy: 1, v: ['amaliyot'], namuna: "Ishlab chiqarish amaliyoti" },
        { id: 'mavzu', nom: "Mavzu", tur: 'uzun', majburiy: 1, v: ISH.concat('bmi'), namuna: "Bozor iqtisodiyotida narxning shakllanishi" },
        { id: 'manzil', nom: "Amaliyot o'tilgan joy", tur: 'uzun', majburiy: 1, v: ['amaliyot'], namuna: "Zarafshon shahar hokimligi, iqtisodiyot bo'limi" }] },
    { id: 'shaxslar', nom: "Kim bajardi, kim tekshirdi", nega: "Ish kimga tegishli va uni kim baholashi shu yerdan ko'rinadi.", asos: KAFEDRA,
      maydon: [FISH, KURS, GURUH, { id: 'ustoz', nom: "O'qituvchi yoki rahbarning ismi", tur: 'matn', majburiy: 1, namuna: "S.T.Qodirov" }, { id: 'unvon', nom: "Uning lavozimi", tur: 'matn', namuna: "dotsent" }] },
    { id: 'joy', nom: "Shahar va yil", nega: "Varaqning eng pastida, o'rtada turadi. Mavzu uzun bo'lsa ham joyidan siljimaydi.", asos: KAFEDRA,
      maydon: [{ id: 'shahar', nom: "Shahar", tur: 'matn', majburiy: 1, namuna: "Zarafshon", profil: 1, yarim: 1 }, { id: 'yil', nom: "Yil", tur: 'matn', majburiy: 1, boshlangich: bugun().slice(0, 4), namuna: bugun().slice(0, 4), yarim: 1 }] }
  ];
  /* tartib va oraliqlar dissertatsiya titulidan: muassasa, muallif, mavzu, fan, ish turi, shaxslar, shahar va yil */
  function titul(d, v) {
    var t = { titul: 1 }, yil = T.uchsiz(d.yil).replace(/\D+$/, ''), kod = /^(\d{6,9})[\s.\u2013\u2014-]*(.+)$/.exec(T.toza(d.yonalish || ''));
    function q(u, m, qism) { return b(u, qism, m, t); }
    function ajrat(s) { return T.katta(s).replace(/(RESPUBLIKASI|NOMIDAGI) (?=\S)/, '$1\n'); }   /* titulda ikki satr */
    var B = [q('TitulTashkilot', ajrat(d.otm), 'muassasa'), q('TitulKafedra', T.katta(fakultet(d.fakultet)) + '\n' + T.katta(kafedra(d.kafedra)), 'muassasa'), q('TitulMuallif', T.katta(d.fish), 'shaxslar'),
      q('TitulMavzu', T.katta(T.uchsiz(v === 'amaliyot' ? d.amaliyot : d.mavzu)), 'ish'),
      q('TitulFan', v === 'amaliyot' ? "Amaliyot joyi: " + T.uchsiz(d.manzil) : v === 'bmi' ? (kod ? kod[1] + ' \u2013 ' : '') + tirnoq(kod ? kod[2] : d.yonalish) + " ta'lim yo'nalishi bo'yicha bakalavr darajasini olish uchun yozilgan" : tirnoq(d.fan) + " fanidan", 'ish'),
      q('TitulTur', TUR[v], v === 'referat' && d.reja ? 'ish' : 'nom'),
      q('TitulShaxsNomi', "Bajardi:", 'shaxslar'), q('TitulShaxs', qosh(d.kurs + '-bosqich', guruh(d.guruh), 'talabasi') + '\n' + T.qisqa(d.fish), 'shaxslar'),
      q('TitulShaxsNomi', (v === 'amaliyot' ? "Amaliyot rahbari" : v === 'kurs' || v === 'bmi' ? "Ilmiy rahbar" : "Tekshirdi") + ':', 'shaxslar'), q('TitulShaxs', qosh(d.unvon && T.past(T.uchsiz(d.unvon)), T.ajralmas(d.ustoz)), 'shaxslar')];
    if (d.vazirlik) B.unshift(q('TitulTashkilot', ajrat(d.vazirlik), 'muassasa'));
    if (v === 'bmi') B.push(q('TitulShaxsNomi', "\u201cHimoyaga ruxsat etildi\u201d", 'shaxslar'), q('TitulShaxs', "Kafedra mudiri: ______________\n\u201c____\u201d ______________ " + yil + "-yil", 'shaxslar'));
    return B;
  }
  function joyi(d) { return T.uchsiz(d.shahar) + ' \u2013 ' + T.uchsiz(d.yil).replace(/\D+$/, ''); }
  var YIL = [{ maydon: 'yil', kerak: ['yil'], shart: function (d) { return /^20\d\d$/.test(joyi(d).slice(-4)); }, xabar: "Yilni to'rt xonali son bilan yozing." }];
  var TITUL = {
    id: 'titul', nom: "Titul varaq", kim: 'talaba',
    variant: [{ id: 'referat', nom: "Referat" }, { id: 'mustaqil', nom: "Mustaqil ish" }, { id: 'kurs', nom: "Kurs ishi" }, { id: 'bmi', nom: "Bitiruv ishi" }, { id: 'amaliyot', nom: "Amaliyot hisoboti" }],
    nomNega: "Mavzu va ish turi eng katta harfda turadi. Kafedralar joylashuvni turlicha so'raydi, topshirishdan oldin namuna bilan solishtiring.", nomAsos: KAFEDRA,
    keyin: ["Titulni kafedrangiz namunasi bilan solishtiring.", "Ishingiz matnini shu faylning davomiga yozing yoki titulni alohida chop eting."],
    qism: TITULQISM, tekshir: YIL,
    tuz: function (d, v) { return { blok: titul(d, v), joy: joyi(d), joyq: 'joy' }; }
  };

  var REFERAT = {
    id: 'referat', nom: "Referat qolipi", kim: 'talaba', variant: [{ id: 'referat', nom: "Referat" }, { id: 'mustaqil', nom: "Mustaqil ish" }],
    nomNega: "Titul, mundarija, sahifa raqami va sarlavhalar tayyor turadi, matnni o'zingiz yozasiz.", nomAsos: DISS,
    keyin: ["Faylni Word'da oching va kulrang yozuvlar o'rniga o'z matningizni yozing.", "Tugatgach, mundarijani o'ng tugma bilan bosing va \"Update Field\" ni tanlang: betlar o'zi yangilanadi."],
    qism: [bilan(TITULQISM[1], { maydon: TITULQISM[1].maydon.filter(function (m) { return /^(fan|mavzu)$/.test(m.id); }) }), {
      id: 'reja', nom: "Reja", nega: "Har band yangi betdan, bitta uslubdagi sarlavha bilan boshlanadi. Shuning uchun mundarija o'zi yig'iladi. Bosh sarlavhalar bosh harflarda, markazda turadi.", asos: OAK,
      maydon: [{ id: 'reja', nom: "Bandlar", birlik: "Band", tur: 'takror', majburiy: 1, eng: 12, qosh: "Band qo'shish", namuna: ["Narx tushunchasi va uning turlari", "Talab va taklifning narxga ta'siri", "Narxni davlat tomonidan tartibga solish"], yordam: "Kirish, xulosa va adabiyotlar ro'yxati o'zi qo'shiladi." }]
    }, TITULQISM[0], TITULQISM[2], TITULQISM[3]], tekshir: YIL,
    tuz: function (d, v) {
      function sar(m) { return b('Heading1', 'reja', m, { nishon: 1 }); }
      function orin(m, u, boshi) { return b(u || 'Matn', 'reja', m, { orin: 1, boshi: boshi }); }
      function guruhi(m) { return b('AdabiyotGuruhi', 'reja', m); }
      var B = titul(d, v).concat([b('MundarijaNomi', 'reja', 'MUNDARIJA'), { tur: 'mundarija', q: 'reja' }, sar('KIRISH'),
        orin("Mavzu bugun nima uchun muhimligi yoziladi.", 'Matn', "Mavzuning dolzarbligi."),
        orin("Ishda nima aniqlanishi bitta gapda yoziladi.", 'Matn', "Ishning maqsadi."),
        b('Matn', 'reja', "quyidagilardan iborat:", { boshi: "Ishning vazifalari" }), orin("birinchi vazifa;", 'Vazifa'), orin("ikkinchi vazifa.", 'Vazifa')]);
      d.reja.forEach(function (x, i) { B.push(b('Band', 'reja', T.katta(x), { nishon: 1, raqam: i + 1 }), orin("Shu band matni yoziladi. Manbaga havola sahifa ostida beriladi: Word'da References, Insert Footnote.")); });
      B.push(sar('XULOSA'), orin("Har band bo'yicha asosiy natija va o'z xulosangiz yoziladi."), sar("FOYDALANILGAN ADABIYOTLAR RO'YXATI"),
        guruhi("I. Normativ-huquqiy hujjatlar"), orin("Hujjatning sanasi, raqami va nomi. \u2013 URL: manzil (murojaat sanasi: kun.oy.yil).", 'Royxat'),
        guruhi("II. Monografiya, darslik va o'quv qo'llanmalar"), orin("Muallif. Asar nomi. \u2013 Shahar: Nashriyot, yil. \u2013 Betlar soni.", 'Royxat'),
        guruhi("III. Ilmiy maqolalar va internet resurslari"), orin("Muallif. Maqola nomi // Jurnal nomi. \u2013 Yil. \u2013 Son. \u2013 Betlar.", 'Royxat'));
      return { blok: B, joy: joyi(d), joyq: 'joy', raqam: true, betlar: d.reja.length + 5 };
    }
  };

  HU.SHABLON = [ARIZA, TUSHUNTIRISH, MALUMOTNOMA, TITUL, REFERAT];

  /* ---------- forma qiymatlari -> model ---------- */
  function bugun(n) { var t = new Date(); t.setDate(t.getDate() + (n || 0)); return t.getFullYear() + '-' + ('0' + (t.getMonth() + 1)).slice(-2) + '-' + ('0' + t.getDate()).slice(-2); }
  function maydonlar(sh, v) {
    var r = [];
    sh.qism.forEach(function (q) { q.maydon.forEach(function (m) { if (!m.v || m.v.indexOf(v) >= 0) r.push(m); }); });
    return r;
  }
  function namuna(m, v) { return m.namunaV ? m.namunaV[v] || '' : m.namunaKun ? bugun(m.namunaKun[v]) : m.namuna; }
  function bosh(x) { return Array.isArray(x) ? !x.some(function (y) { return T.toza(y); }) : !T.toza(x); }

  /* raw: {maydon: qiymat} ; qolda: {hosila: qo'lda yozilgan matn}
     natija: { d, model, xato:{maydon: xabar}, bosh:{maydon: ko'rsatilgan namuna} } */
  /* bo'sh shablon: har maydon o'rnida nima yozilishi turadi. m.qolip bo'lsa shu yozuv, bo'lmasa maydon nomi */
  function belgila(s) { return T.tutuq(s).replace(/\[([^\]]+)\]/g, '\ue000$1\ue001'); }
  function qolip(m) {
    if (m.boshlangich) return m.boshlangich;
    if (m.qolip) return Array.isArray(m.qolip) ? m.qolip.map(belgila) : belgila(m.qolip);
    var n = m.nom.replace(/\s*\(.*?\)/g, '').replace(/[\[\]]/g, '');
    if (m.tur === 'tanlov') return m.tanlov.every(function (t) { return t[0].toLowerCase() === t[1].toLowerCase(); }) ? belgila('[' + m.tanlov.map(function (t) { return T.past(t[1]); }).join(' yoki ') + ']') : m.namuna;
    if (m.tur === 'takror') return m.namuna.map(function (x, i) { return belgila('[' + n + ', ' + (i + 1) + ']'); });
    return belgila('[' + n + (m.tur === 'sana' ? ': yil, kun, oy' : '') + ']');
  }
/* xira ko'rinish uchun: yozuv o'rnida to'qima namuna turadi va u ham belgilanadi, shunda faqat o'zgaradigan joy xiralashadi */
  function xiraQ(m, v) {
    var n = namuna(m, v), o = function (x) { return '\ue000' + T.toza(x) + '\ue001'; };
    if (n == null || !n.length) return m.boshlangich || '';
    if (m.tur === 'tanlov' || m.boshlangich) return m.boshlangich || n;
    if (m.tur === 'sana') return o(T.sana(n));
    if (Array.isArray(n)) return n.map(function (x) { return Array.isArray(m.qolip) && m.qolip[0].indexOf(';') > 0 ? x.split(';').map(function (y) { return T.toza(y) ? o(y) : ''; }).join('; ') : o(x); });
    return String(n).split('\n').map(o).join('\n');
  }
  /* bor: foydalanuvchi yozganlari, ular belgilanmaydi */
  function shablon(sh, v, bor, xira, qolda) {
    var r = {};
    if (bor) r._ = bor._;
    maydonlar(sh, v).forEach(function (m) { if (!m.hosila) r[m.id] = bor && !bosh(bor[m.id]) ? bor[m.id] : bor && bor._ && bor._.qisqa && !m.majburiy ? null : bor && m.bugun ? bugun() : xira ? xiraQ(m, v) : qolip(m.qolipV && m.qolipV[v] ? bilan(m, { qolip: m.qolipV[v] }) : m); });
    return tayyorla(sh, v, r, qolda);
  }

  /* hujjat matnining yakuniy imlosi: tutuq belgisi, \u201c \u201d qo'shtirnoq, uzilmas defis */
  function butun(s) {   /* matn bo'laklarga bo'linganda belgilangan joy ochiq qolmasin */
    if (/^[^\ue000]*\ue001/.test(s)) s = '\ue000' + s;
    return /\ue000[^\ue001]*$/.test(s) ? s + '\ue001' : s;
  }
  function imlo(s) { return T.tutuq(butun(s)).replace(/\u2060/g, '').replace(/"([^"\n]*)"/g, '\u201c$1\u201d').replace(/\u00ab([^\u00bb\n]*)\u00bb/g, '\u201c$1\u201d').replace(/(\d)-(?=[a-z])/g, '$1\u2011').replace(/(\b\d{1,4})-(?=\d{1,4}\b)/g, /https?:|\+\d/.test(s) ? '$1-' : '$1\u2011'); }
  function tayyorla(sh, v, raw, qolda) {
    var d = {}, xato = {}, yoq = {}, M = maydonlar(sh, v);
    raw = raw || {}; qolda = qolda || {}; d._ = raw._ || {};   /* _: dizayn sozlamalari (cv.js), hujjat matni emas */
    M.forEach(function (m) {
      if (m.hosila) return;
      var x = raw[m.id];
      if (m.tur === 'rasm') { d[m.id] = /^data:image\/jpeg;base64,/.test(x) ? x : ''; return; }
      if (x == null) x = m.bugun ? bugun() : m.boshlangich;
      if (m.tur === 'takror') { x = (Array.isArray(x) ? x : []).map(T.uchsiz); d[m.id] = x.filter(Boolean); if (!d[m.id].length && m.majburiy) { xato[m.id] = 1; d[m.id] = m.namuna.map(T.toza); yoq[m.id] = d[m.id]; } return; }
      if (bosh(x)) { if (m.majburiy) { xato[m.id] = 1; d[m.id] = T.toza(namuna(m, v) || ''); yoq[m.id] = d[m.id]; } else d[m.id] = ''; }
      else d[m.id] = T.toza(String(x).replace(/\u00a0/g, ' '));
    });
    M.forEach(function (m) { if (m.hosila) d[m.id] = bosh(qolda[m.id]) ? T.tutuq(m.hosila(d, v)) : T.ajralmas(qolda[m.id]); });
    (sh.tekshir || []).forEach(function (t) { if ((!t.v || t.v.indexOf(v) >= 0) && !t.kerak.some(function (k) { return xato[k]; }) && !t.shart(d, v)) xato[t.maydon] = t.xabar; });
    var model = sh.tuz(d, v);
    model.nom = model.nom || sh.nom + (d.fish ? ': ' + d.fish : '');
    function tozala(q) { if (q.boshi) q.boshi = imlo(q.boshi); if (q.matn) q.matn = imlo(q.matn); }
    (model.suzuvchi || []).concat(model.blok).forEach(function (q) { if (q.qator) q.qator.forEach(function (s) { s.forEach(function (k) { tozala(k); (k.satr || []).forEach(tozala); }); }); tozala(q); });
    if (model.joy) model.joy = T.tutuq(model.joy);
    return { d: d, model: model, xato: xato, yoq: yoq };
  }
  /* fayl nomida ham o\u2018 va g\u2018 to'g'ri yoziladi */
  function nomdan(s) { return T.tutuq(s).replace(/[^\p{L}\p{N}\u2018\u2019]+/gu, '-').replace(/^-|-$/g, ''); }
  function faylNomi(sh, d) { var s = nomdan((d.fish || '').split(' ')[0]).slice(0, 40); return nomdan(sh.nom) + (s ? '-' + s : ''); }
  HU.ich = { xatBoshi: xatBoshi, xatNomi: xatNomi, xatOxiri: xatOxiri, fakultet: fakultet, kafedra: kafedra, OTM: OTM, FAK: FAK, KURS: KURS, KAFEDRA: KAFEDRA, OAK: OAK, belgila: belgila, b: b, bilan: bilan, imzo: imzo, abzaslar: abzaslar, qosh: qosh, tirnoq: tirnoq, talaba: talaba, sababsiz: sababsiz, ilovaBlok: ilovaBlok, nomBlok: nomBlok, kimdan: kimdan, KITOB: KITOB, QONUN: QONUN, VM140: VM140, FISH: FISH, SANA: SANA, ILOVA: ILOVA, KIMGA: KIMGA };
  HU.shablon = shablon; HU.tayyorla = tayyorla; HU.maydonlar = maydonlar; HU.faylNomi = faylNomi; HU.nomdan = nomdan; HU.bugun = bugun; HU.namuna = namuna;
})(typeof globalThis !== 'undefined' ? globalThis : window);
