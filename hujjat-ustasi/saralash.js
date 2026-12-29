/* Hujjat ustasi: ajratish va qidiruv. Har hujjatning belgilari FAQAT shu yerda: BELGI['shablon/variant' yoki 'shablon'] = 'tur kim kim'.
   Yangi hujjatga satr shart: belgisi yo'q hujjat sinovdan (saralash-sinov.js) o'tmaydi. DOM yo'q. */
(function (G) {
  'use strict';
  const HU = G.HU;
  HU.TUR = [['ariza', "Ariza"], ['xat', "Xat va xabarnoma"], ['tilxat', "Tilxat"], ['shartnoma', "Shartnoma"], ['davo', "Sud hujjati"], ['malumot', "Ma'lumotnoma va tavsif"], ['ozi', "CV va o'zi haqida"], ['ilmiy', "Ilmiy hujjat"], ['ichki', "Buyruq, bayonnoma, dalolatnoma"], ['rozilik', "Ishonchnoma, vasiyat, rozilik"], ['elon', "E'lon va taklifnoma"]];
  HU.KIM = [['talaba', "Talaba"], ['xodim', "Xodim"], ['otaona', "Ota-ona"], ['fuqaro', "Fuqaro"], ['ustoz', "Ustoz va tadqiqotchi"], ['tashkilot', "Tashkilot"]];
  const B = HU.BELGI = {
    bogcha: 'ariza otaona', maktab: 'ariza otaona', 'maktab-kochish': 'ariza otaona', 'maktab-ruxsat': 'ariza otaona', 'maktab-tushuntirish': 'xat otaona',
    ariza: 'ariza talaba', 'ariza/erkin': 'ariza talaba fuqaro', tushuntirish: 'xat talaba', titul: 'ilmiy talaba', referat: 'ilmiy talaba', tiklash: 'ariza talaba', akademik: 'ariza talaba', kontrakt: 'ariza talaba', transkript: 'ariza talaba', mavzu: 'ariza talaba', chiqish: 'ariza talaba',
    fikrnoma: 'malumot ustoz', 'rahbar-xulosasi': 'malumot ustoz', 'ichki-taqriz': 'ilmiy ustoz', 'tashqi-taqriz': 'ilmiy ustoz', taqdimnoma: 'ichki ustoz tashkilot', 'bmi-topshiriq': 'ilmiy ustoz talaba', kochirma: 'ichki ustoz tashkilot', 'ilmiy-ishlar': 'ilmiy ustoz talaba', annotatsiya: 'ilmiy ustoz talaba', maqola: 'ilmiy ustoz talaba', tezis: 'ilmiy ustoz talaba',
    ishga: 'ariza xodim', boshash: 'ariza xodim', tatil: 'ariza xodim', 'tatil-haqsiz': 'ariza xodim', 'tatil-bola': 'ariza xodim otaona', otkazish: 'ariza xodim', moddiy: 'ariza xodim', 'ish-hujjat': 'ariza xodim', 'ish-tushuntirish': 'xat xodim', bildirishnoma: 'xat xodim', 'tarjimai-hol': 'ozi xodim talaba', rezyume: 'ozi xodim talaba ustoz', obyektivka: 'ozi xodim', tavsiyanoma: 'malumot ustoz tashkilot', motivatsiya: 'ozi xodim talaba',
    fhdyo: 'ariza fuqaro', aliment: 'davo otaona fuqaro', ajrashish: 'davo fuqaro', 'tilxat-aliment': 'tilxat otaona fuqaro', 'bola-chetel': 'rozilik otaona', 'mulk-rozilik': 'rozilik fuqaro',
    talabnoma: 'xat fuqaro', 'tilxat-qarz': 'tilxat fuqaro', 'tilxat-qaytdi': 'tilxat fuqaro', 'tilxat-buyum': 'tilxat fuqaro xodim', 'tilxat-bonak': 'tilxat fuqaro', 'qarz-shartnoma': 'shartnoma fuqaro', 'oldi-sotdi': 'shartnoma fuqaro', hadya: 'shartnoma fuqaro',
    mahalla: 'ariza fuqaro', kommunal: 'ariza fuqaro', tamir: 'ariza fuqaro', jamoaviy: 'ariza fuqaro', 'ijara-bekor': 'xat fuqaro talaba', pudrat: 'shartnoma fuqaro', ijara: 'shartnoma fuqaro talaba', 'uy-topshirish': 'ichki fuqaro talaba',
    'murojaat-ariza': 'ariza fuqaro', shikoyat: 'ariza fuqaro', taklif: 'xat fuqaro', nuqsonli: 'xat fuqaro', almashtirish: 'ariza fuqaro', jinoyat: 'ariza fuqaro', yoqolgan: 'ariza fuqaro', arxiv: 'ariza fuqaro', bank: 'ariza fuqaro',
    'qarz-buyruq': 'davo fuqaro', 'qarz-davo': 'davo fuqaro', ishhaqi: 'davo xodim fuqaro', 'ishga-tiklash': 'davo xodim fuqaro', davo: 'davo fuqaro', iltimosnoma: 'davo fuqaro',
    ishonchnoma: 'rozilik fuqaro', 'meros-qabul': 'ariza fuqaro', 'meros-voz': 'ariza fuqaro', vasiyat: 'rozilik fuqaro',
    malumotnoma: 'malumot tashkilot', 'ish-malumotnoma': 'malumot tashkilot', tavsifnoma: 'malumot tashkilot', buyruq: 'ichki tashkilot', bayonnoma: 'ichki tashkilot', dalolatnoma: 'ichki tashkilot', 'xizmat-xati': 'xat tashkilot', kafolat: 'xat tashkilot', elon: 'elon tashkilot', taklifnoma: 'elon tashkilot'
  };
  HU.belgi = k => { const s = B[k.s.id + '/' + k.v] || B[k.s.id]; if (!s) return null; const q = s.split(' '); return { tur: q[0], kim: q.slice(1) }; };
  /* tahririyat tanlovi: eng ko'p so'raladigan hayotiy hujjatlar */
  HU.KOP = ['rezyume', 'ariza/ruxsat', 'tilxat-qarz', 'ijara', 'boshash', 'obyektivka', 'ishonchnoma', 'titul/referat'];

  /* ---------- qidiruv ----------
     Lotin, kirill, tutuq belgisi, x/h, qo'sh harf farqi yo'qoladi: "Ўқиш", "o'qish", "oqish" bitta so'z. */
  const KR = { а: 'a', б: 'b', в: 'v', г: 'g', д: 'd', е: 'e', ё: 'yo', ж: 'j', з: 'z', и: 'i', й: 'y', к: 'k', л: 'l', м: 'm', н: 'n', о: 'o', п: 'p', р: 'r', с: 's', т: 't', у: 'u', ф: 'f', х: 'h', ц: 's', ч: 'ch', ш: 'sh', щ: 'sh', ъ: '', ы: 'i', ь: '', э: 'e', ю: 'yu', я: 'ya', ў: 'o', қ: 'q', ғ: 'g', ҳ: 'h' };
  const norm = s => String(s).toLowerCase().replace(/[\u0400-\u04ff]/g, c => c in KR ? KR[c] : c).replace(/[\u2018\u2019\u02bb\u02bc\u00b4\u2032'`]/g, '').replace(/x/g, 'h').replace(/[\u00ab\u00bb\u201c\u201d"().,:;!?/\\\-\u2013]/g, ' ').replace(/([a-z])\1/g, '$1').replace(/\s+/g, ' ').trim();
  /* birinchi so'z yozilsa, ro'yxatdagi hujjat so'zi ham izlanadi */
  const SIN = {}; [['cv', 'resume rezume rezyume rezyumi rezuma sivi summary biodata'], ['obyektivka', 'obektivka obyektifka obektifka obyektiv spravka-obyektivka'], ['malumotnoma', 'spravka certificate reference'], ['shartnoma', 'dogovor kontrakt contract agreement kelishuv bitim'], ['tilhat', 'raspiska receipt iou'], ['ariza', 'zayavlenie zayavleniye application zayavka'], ['davo', 'isk iskovoe lawsuit claim'], ['ishonchnoma', 'doverenost attorney vakolatnoma'], ['vasiyatnoma', 'zaveshanie testament will'], ['buyruq', 'prikaz order'], ['bayonnoma', 'protokol minutes'], ['dalolatnoma', 'akt act'], ['tushuntirish', 'obyasnitelnaya explanatory explanation'], ['tarjimayi', 'avtobiografiya biography'], ['ijara', 'arenda kvartira rent lease'], ['tatil', 'otpuska otpusk vacation leave kanikul'], ['boshash', 'uvolnenie uvolneniye resign resignation ketish'], ['shikoyat', 'jaloba complaint'], ['tavsifnoma', 'harakteristika'], ['tavsiyanoma', 'rekomendatsiya recommendation'], ['taqriz', 'retsenziya review otziv'], ['bildirishnoma', 'raport dokladnaya bildirgi'], ['ajratish', 'razvod ajrashish ajralish divorce'], ['qarz', 'dolg zayom loan debt'], ['motivatsion', 'motivatsiya cover motivation']]
    .forEach(q => norm(q[1]).split(' ').forEach(w => { (SIN[w] = SIN[w] || []).push(norm(q[0])); }));
  function masofa(a, b) {   /* harf almashishi, tushib qolishi, ortiqchasi va o'rin almashishi */
    const n = a.length, k = b.length, d = Array.from({ length: n + 1 }, (_, i) => [i]); for (let j = 0; j <= k; j++) d[0][j] = j;
    for (let i = 1; i <= n; i++) for (let j = 1; j <= k; j++) { const c = a[i - 1] === b[j - 1] ? 0 : 1; d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + c); if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1); }
    return d[n][k];
  }
  const aniq = (w, m, L) => w.length < 4 ? L.some(z => z.indexOf(w) === 0) || /[^a-z0-9]/.test(w) && m.indexOf(w) >= 0 : m.indexOf(w) >= 0 || L.some(z => z.length > 3 && w.indexOf(z) === 0);   /* "kreditni" -> kredit */
  const yaqin = (w, L) => { const c = w.length < 4 ? 0 : w.length < 8 ? 1 : 2; return c > 0 && L.some(z => z.length > 2 && [0, 1, -1].some(q => masofa(w, z.slice(0, w.length + q)) <= c)); };
  /* M: norm() qilingan matnlar ; natija: { mos: [true/false], yaqin: xato yozilgan so'z taxmin qilindimi } */
  HU.izla = (soz, M) => {
    const S = norm(soz).split(' ').filter(Boolean); if (!S.length) return { mos: M.map(() => true), yaqin: false };
    const L = M.map(m => m.split(' ')), bor = f => M.map((m, i) => S.every(w => f(w, m, L[i]) || (SIN[w] || []).some(z => aniq(z, m, L[i]))));
    let r = bor(aniq); if (r.some(Boolean)) return { mos: r, yaqin: false };
    r = bor((w, m, l) => aniq(w, m, l) || yaqin(w, l) || Object.keys(SIN).some(z => w.length > 4 && z.length > 4 && masofa(w, z) <= 1 && SIN[z].some(t => aniq(t, m, l))));
    return { mos: r, yaqin: r.some(Boolean) };
  };
  HU.norm = norm;
})(typeof globalThis !== 'undefined' ? globalThis : window);
