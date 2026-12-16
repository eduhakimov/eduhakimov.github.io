# Word darslik v2 — holat (2026-12-15)

Lokal commitlar (push YO'Q): d5886e8 (v2 dizayn), 09f2a75 (lug'at, oyna maketi, qadamlar, lint).
Qayta yaratish: `python _manba/word_v2.py` (sayt ildizidan). Ko'rish: `python -m http.server 8791` -> /word/.

## Bajarilgan
- Kartochka darslar, stepper (.lk gating), mini-test, XP/streak, loyihalar, chek-listlar
- 31 termin lug'ati (_manba/word_lugat.py, word/lugat.js, lugat.html), term popover + demolar
- Bir xil Word oyna maketi (.wm), .lit yoritish, "Avval shuni bil", lint (_manba/lugat_lint.txt: 0 buzilish)

## Qolgan ishlar
- Desktopda va yorug' temada yangi komponentlarni ko'zdan kechirish; boshqa termin demolari
- Maket 375px da balandligi; hover bilan yoritish (hozir faqat bosish)
- 49 kartochkada termin yo'q; lint maqsad matnini tekshirmaydi; qo'shimcha terminlar (bookmark, content control, mail merge)
- Push — faqat foydalanuvchi tasdig'idan keyin

## 2026-12-15 (kechroq)
- v2 jonli saytga chiqdi (asosiy ombor 3f7ef07).
- REPOLAR AJRATILDI: `word/`, `lingvix-vocabulary/`, `lingvix-reading/` endi alohida repolar (eduhakimov/word va h.k.), papkalar joyida, har birida o'z `.git` bor; asosiy omborda .gitignore qilingan (f7cbd47). Shu papkalardagi o'zgarish O'SHA papka ichida commit/push qilinadi. Generator (`_manba/word_v2.py`) asosiy omborda qoladi, natijani `word/` ga yozadi.
- Word yordamchi: `word/panel/` (index.html, tahlil.js, panel.js, panel.css, manifest.xml, ornatish.html). Brauzerda .docx yuklab tekshiradi; Word ichida add-in sifatida ochiladi. Haqiqiy Word'da hali SINALMAGAN (manifest jonli manzilga qaraydi, push kerak).
- Qolgan: panelni Word'da sinash; namuna hujjatlar to'plami; a1 uchun simulyator namunasi; lingvix-listening (63 MB) hali asosiy omborda.

## Namuna hujjatlar (yangi yo'nalish, 2026-12-15)
- Manba kitob: "Davlat tilida ish yuritish" (2021, lotin, 528 bet). Matni `_manba/word-darslik/_kitob/davlat-tilida-ish-yuritish.txt` da (pdftotext; .gitignore, omborga CHIQMAYDI, mualliflik huquqi). Asl PDF: Desktop\1-Davlat-tilida-ish-yuritish.pdf. Mundarija faylning oxirida (12485-qatordan).
- Kitobdan faqat tuzilma/rekvizit uchun foydalaniladi; namunalar o'z matnimiz bilan, to'qima ism va tashkilotlar bilan yoziladi.
- Foydalanuvchi: avval platforma MVP, Word ichidagi panel keyin. Talaba/kundalik/huquqiy/fuqarolik hujjatlari har biri kamida bir marta tayyorlansin.
- Hujjat namunalari: generator `_manba/word_hujjatlar.py` (HUJJATLAR ro'yxatiga yangi hujjat qo'shiladi) -> `word/hujjatlar/<id>.html`, `<id>.docx`, `<id>-xato.docx`. Hozir: ariza (tayyor). Navbat: KEYINGI ro'yxati (17 ta). Har hujjat turining tekshiruv qoidasi `word/panel/tahlil.js` da (PROFIL + `rekv` bo'limi). Standart hoshiya (foydalanuvchi aytgan): tepa 2, past 2, chap 3, o'ng 1,5 sm.
- Terish qoidalari (foydalanuvchi talabi: aniq qoida + nima uchun + asosi): `word_hujjatlar.py` da QOIDA (9 ta: Enter, Shift+Enter, Before/After, First line, ajralmas probel, Ctrl+Enter, tekislash, Tab, tinish) va OLCHAM (hoshiya, shrift, xatboshi) ro'yxatlari, har birida `nega` va `asos`. Chiqadi: `hujjatlar/qoidalar.html`, `panel/nega.js` (tekshirgich kartalarida "Nima uchun / Asosi"). Namunada har qism = bitta abzas, bo'sh abzas yo'q, oraliq pt bilan. Tekshirgichda yangi qoidalar: bosh, satr, ajralmas, tinish, tekis. Sinov: to'g'ri namuna 0 xato, buzilgan 13/17. Asoslar lex.uz dan hali tekshirilmagan (OAK/OTM talabi va kitob deb yozilgan).
- Asoslar lex.uz dan tekshirildi (2026-12-15): OAK qoidalari ro'yxat 2665 (lex.uz/docs/2622518), 18-band: A4, 1,5 interval, hoshiya 2/2/3/1,5, xatboshi 1,27, TNR 14. Murojaatlar qonuni O'RQ-445 (lex.uz/docs/3336169): 3-modda anonim murojaat (familiya, yashash joyi yo'q yoki imzosiz), 28-modda 15 kun / bir oy, 29-modda anonim ko'rilmaydi. VM 140-son 29.03.1999 (lex.uz/docs/863120): matn lo'nda, "Imzo" rekviziti tarkibi; hoshiya o'lchami unda YO'Q. O'z DSt 1157:2008 matni tekshirilmadi. Ish hujjatlari hoshiyasi uchun alohida me'yor topilmadi: sahifada shunday yozilgan.
- Hujjatlar 7 ta tayyor (2026-12-15): ariza, tushuntirish, bildirgi, tilxat, ishonchnoma, tarjimayihol, tavsifnoma. Yangi hujjat qo'shish: (1) `word_hujjatlar.py` HUJJATLAR ga dict (qism: kalit, matn, joy, izoh, oldin, keyin, nega, asos; qadamlar `qadam_tuz` bilan o'zi tuziladi), (2) `word/panel/tahlil.js` HUJ jadvaliga `id: {n, s (sarlavha), blok}`. Sinov: har to'g'ri namuna 0 xato, buzilgan nusxalar 10-13 xato. Navbat: ma'lumotnoma (blankali), rezyume, referat tituli, kurs ishi/BMI, hisobot, buyruq, bayonnoma, dalolatnoma, xizmat xati, shartnoma, da'vo arizasi. Ishonchnoma/tilxat uchun Fuqarolik kodeksi moddalari hali tekshirilmagan (asos: kitob).
- 2026-12-15: jonli saytga chiqarildi (foydalanuvchi tasdig'i bilan): word 9c20a6c, asosiy 1d0fa9e. /word/hujjatlar/ (7 hujjat + qoidalar) va /word/panel/ jonli, 200. Zaxira: ikkala omborda `zaxira-word-v2` shoxchasi; har katta commitdan keyin `git push origin HEAD:refs/heads/zaxira-word-v2`. main ga keyingi push uchun yana foydalanuvchi tasdig'i kerak.
- Qoida (foydalanuvchi, 2026-12-15): asosiy matnning HAR abzasi (qisqa bo'lsa ham) ikki chetga (Ctrl+J) + xatboshi 1,25 sm. Varaq chizmasida `.q-matn>span` shu qoidani ko'rsatadi; tekshirgichda `tanaMi()` (jumla bilan tugaydigan, o'rtada bo'lmagan, imzo satri bo'lmagan abzas) uzunlikdan qat'i nazar tekshiradi. Bu o'zgarish lokal + zaxirada, main ga chiqarilmagan.

## HOLAT 2026-12-15 (kech) - shu yerdan davom ettiriladi
- Tayyor 14 hujjat: ariza, tushuntirish, bildirgi, tilxat, ishonchnoma, tarjimayihol, tavsifnoma (shu 7 tasi JONLI) + malumotnoma, tavsiyanoma, hisobot, elon, bayonnoma, dalolatnoma, buyruq (lokal + zaxira, main ga chiqarish uchun foydalanuvchi tasdig'i kutilmoqda).
- Sinov: 14 ta to'g'ri namuna tekshirgichda 0 xato; buzilgan nusxalar 7-13 xato; tur avtomatik to'g'ri aniqlanadi; 14 sahifada varaq chizmasi toshmaydi (360 px).
- Yangi joy turi `chap` (chapda, xatboshisiz; matni nuqta bilan TUGAMASIN, aks holda tekshirgich uni asosiy matn deb Justify talab qiladi). HUJ bayroqlari: `sy` (sana istalgan joyda), `imzosiz`. 8 dan ko'p qismli hujjatda varaq `zich` klassi oladi.
- Navbat (KEYINGI): rezyume, referat tituli, kurs ishi va BMI (jadval/titul kerak: yangi joy turlari), xizmat xati (blanka burchagi), shartnoma, da'vo arizasi, vasiyatnoma, taklifnoma.
- Qilinmagan: Fuqarolik kodeksi moddalari (tilxat, ishonchnoma) tekshirilmagan; O'z DSt 1157:2008 matni ko'rilmagan; add-in real Word'da sinalmagan; desktop kenglikda ko'rilmagan; a1 "Word simulator" namunasi boshlanmagan.
- Ishga tushirish: `python _manba/word_hujjatlar.py` (sayt ildizidan), lokal server 127.0.0.1:8791. Commit: `word/` ichida alohida + asosiy omborda; keyin ikkalasida `git push origin HEAD:refs/heads/zaxira-word-v2`.

## AMALIY DARSLAR (simulyator) 2026-12-15 - yangi ustuvor yo'nalish
- Maqsad (foydalanuvchi shikoyati: darslar "zerikarli matn"): a1 ning 42 mavzusini soxta Word oynasida bosib bajariladigan darsga aylantirish. Bosqichlar: Tanish (terminlar oynada yoritiladi) > Ko'rsat (avtomatik sichqoncha) > Bajar (qadamma-qadam, noto'g'ri bosilsa tushuntirish) > Sinab ko'r (yordamsiz, ★) > Takrorla (boshqa holatdan). Oxirida "oldin/keyin" slayderi va eslatma.
- Fayllar: `word/amaliy/sim.js` (dvigatel, mavzuga bog'liq emas), `sim.css`, `_manba/word_amaliy.py` (MAVZULAR ro'yxati -> `word/amaliy/<id>.html`, indeks, modul kartochkalariga "Amalda bajaring" tugmasi). Ishga tushirish tartibi: word_qurish.py -> word_v2.py -> word_amaliy.py.
- Tayyor namuna (4): a1-2.t1 lenta, a1-6.t2 chizg'ich, a1-9.t2 masshtab, a1-3.t3 saqlash. Tekshirilgan: 360 px va desktop, barcha 5 bosqich skript bilan o'tdi, konsolda xato yo'q; XP/yulduz `word.v2` ga yoziladi (`am`, `done`).
- Yangi mavzu qo'shish: MAVZULAR ga lug'at (terms, show, bajar, sina, takror, keys, cmp, recap). Kerak bo'lsa sim.js dagi RB (lenta tugmalari) va effect() ga yangi tugma/ta'sir qo'shing. Holat kalitlari: tab, ribbon(full|tabs), peek, ruler, grid, navp, zoom, view(print|read|web|draft), backstage, dlg, name, saved, dirty.
- Qolgan 38 mavzu: a1-1 (1), a1-2 (t2-t4), a1-3 (t1,t2,t4-t8), a1-4 (5), a1-5 (2), a1-6 (t1,t3,t4), a1-7 (1), a1-8 (4), a1-9 (t1,t3-t6), a1-10 (3), a1-11 (4). Soddalari: a1-6.t3 to'r, a1-9.t1 ko'rinishlar, a1-9.t3 navigatsiya paneli, a1-3.t4 Save As, a1-4.t4 PDF (dlg turi tanlovi kerak).
- Diqqat: manba matnida "Ctrl+0 = 100% masshtab" deyilgan, lekin haqiqiy Word'da Ctrl+0 abzas oldidan 12 pt qo'shadi: darsda ishlatilmadi, tekshirish kerak. Lenta darsida: ˄ tugmasi va Ctrl+F1 o'rgatiladi.
- Push: faqat foydalanuvchi tasdig'idan keyin (yangi amaliy darslar hozircha lokal + zaxira).

## Xato tuzatildi: .chip nom to'qnashuvi (2026-12-15)
- Sabab: so'z-chiplar `class="term chip"`, dizayn.css dagi bosh sahifa `.chip` (position:absolute, translate(-50%), animatsiya) ni ham qabul qilib, bir-birining ustiga tushib, chap tomonga chiqib ketgan (a1-1 va barcha kartochkali sahifalar, torroq oynada).
- Tuzatish: word.css oxirida `.term.chip{position:static;transform:none;animation:none;...}`; word.css?v=4 (hamma sahifa va generatorlarda). Boshqa to'qnashuv topilmadi (dizayn.css ning xavfli bare-klasslari word sahifalarida faqat `chip`).
- Qoida: yangi klass nomlarini umumiy so'z bilan bermang (chip, card, top...): `w-`/`am-`/`a` prefiksi ishlating; tekshirish skripti: dizayn.css dagi position/animation/transform bor bare-klasslarni word/*.html da ishlatilganlari bilan solishtirish.

## AMALDY DARSLAR: 12 ta tayyor (2026-12-15, kech)
Tayyor (12): a1-2.t1, a1-6.t2, a1-9.t2, a1-3.t3 + YANGI 8 ta: a1-6.t3 (to'r), a1-9.t1 (Read Mode), a1-9.t3 (Navigation Pane), a1-3.t4 (Save a Copy, F12), a1-4.t4 (PDF), a1-6.t1 (Black tema, Switch Modes), a1-8.t1 (Backstage), a1-8.t2 (qidiruv qutisi, Alt+Q).
Simulyatorga qo'shilgan: Switch Modes tugmasi, backstage bo'limlari (Account/Print/Info/...), Save a Copy, F12, Ctrl+F, Alt+Q, Turi (PDF) ro'yxati + toast, Office Theme ro'yxati (Black tema qorayadi), qidiruv oynasi, navigatsiya paneli sarlavhalari.
Qolgan (30): a1-1 (1), a1-2 (t2-t4), a1-3 (t1,t2,t5-t8), a1-4 (1,2,3,5), a1-5 (2), a1-6 (t4), a1-7 (1), a1-8 (t3,t4), a1-9 (t4-t6), a1-10 (3), a1-11 (4).
Tekshirish: `_manba/word-darslik/sim-test-drv.js` (vaqtincha word/amaliy/_drv.js ga nusxalang, tugagach o'chiring) sahifada fetch+eval qilinadi: globalThis.__SEQ=[[sina qadamlar],[takror qadamlar]].
DIQQAT klass nomlari: sim.css dagi nomlar word.css/dizayn.css/ww-ichki nomlar bilan to'qnashmasin (`sr`, `top`, `chip` shunday xato bergan; tuzatildi: `asr`, `wtop`).

## Toshib ketish tekshiruvi (2026-12-15)
Hamma word sahifalari (module a1..e4, index, lugat, yorliqlar, loyihalar, amaliy) 320/360/390/768 px da tekshirildi: gorizontal siljish yo'q.
Tuzatilgan: uzun `code`/URL matnlar o'raladi, grid bolalari qisila oladi (`min-width:0`), lugat/yorliqlar/oldingi-keyingi tugmalar. word.css?v=7.
Tekshirish usuli: sahifani iframe (kenglik w) da ochib, `details` larni ochib, documentElement.scrollWidth > w bo'lsa — tugunlarni bittalab yashirib, sababchisini topish.

## HUJJAT O'LCHAMLARI (aniq mm/pt/px simulyatori) 2026-12-15 — yangi ustuvor yo'nalish
- Fayllar: `word/olchov/olchov.js` (dvigatel), `olchov.css`, `_manba/word_olchov.py` (DOCS ro'yxati -> `word/olchov/<id>.html` + indeks). Ishga tushirish: `python _manba/word_olchov.py` (sayt ildizidan). word/index.html navigatsiyasida "Hujjat o'lchamlari" (word_v2.py ham yangilangan).
- Tayyor 3 ta: referat, kurs-ishi, rezyume. Bosqichlar: Tanish (termin kartalari, sahifada sariq bo'lib yonadi) > Ko'rsat (avto) > Bajar (qadamma-qadam) > Sina (yordamsiz, 3 yulduz) > Takror (3 ta xatoni top) > Tekshiruv varaqasi (jadval + tuzilma sxemasi + mini test). Progress localStorage `word.olchov`.
- Sahifa A4 masshtabda chiziladi: chap/o'ng maydonlar yuqorida, yuqori/quyi chapda o'lchov chiziqlari va mm yorliqlari; pastda jadval (qiymat, mm, px 96 dpi). Maket (Layout > Margins > Custom), Abzats (Home > Paragraph), Shrift (Home > Font) oynalari.
- Qiymatlar manbasi: OAK qoidalari (lex.uz/docs/2622518, 18-band): A4, interval 1,5, maydonlar 2/2/3/1,5 sm, xatboshi 1,25-1,27 sm, TNR 14. Referat/kurs ishi uchun shu amaliyot, har sahifada "OTM va kafedra bo'yicha farq qilishi mumkin" belgilangan. REZYUME: rasmiy me'yor YO'Q, 2 sm / Arial 11 / 1,15 / chapga — "amaliy tavsiya" deb belgilangan.
- Titul mm joylari O'YLAB TOPILMAGAN: faqat tartib va tekislash berilgan (kafedra shabloni bo'yicha). Sarlavha kegllari ham raqamsiz. Manba topilsa DOCS dagi structNote ga qo'shing.
- Yangi hujjat turi: DOCS ga dict (order — baholanadigan maydonlar; rule — to'g'ri qiymatlar, ro'yxat = qabul qilinadigan variantlar; init; say/hint/why; check; struct; quiz). Navbat: mustaqil ish, annotatsiya, tezis, maqola, taqdimot, ariza, tushuntirish xati, hisobot, BMI.
- Mobilda (<820 px) sahifa chizmasi yopishqoq (sticky), kichraytirilgan: maydon qiymati yozilganda o'zgarishi ko'rinib turadi.
- Tekshirildi: 3 dars to'liq skript bilan o'tdi (bajar/sina/takror/varaq, 6/6 test), 360 px va 1100 px da gorizontal siljish yo'q. Push: faqat asosiy sessiya (main), men zaxira shoxchaga.
- 2026-12-15 (2-qism): olchov darslari 12 ta: + mustaqil-ish, annotatsiya, tezis, maqola, ariza, tushuntirish-xati, hisobot, bmi, adabiyotlar (word_olchov.py `mk()` yordamchisi, bitta qoida to'plami). Ish hujjatlari (ariza, tushuntirish, hisobot): interval baholanmaydi (manbada raqam yo'q). Tezis/maqola/annotatsiya: konferensiya/jurnal talabi ustun deb belgilangan.
- Qilinmagan: TAQDIMOT (slayd o'lchamlari: boshqa chizma kerak, 16:9 slayd renderi) — dvigatelga slayd rejimi qo'shish kerak. Adabiyotlar yozuv shakli (GOST) manbasi tekshirilmadi: faqat tarkib berilgan. Navbatdagi: taqdimot, titul mm manbasini topish.

## OLCHOV: Word maketi va deklarativ qadamlar (2026-12-15, 3-qism)
- Talab (foydalanuvchi): har qadam maketning o'zida ko'rinsin (tab, tugma, ochiladigan ro'yxat, dialog), foydalanuvchi aynan ko'rsatilgan joyni bossin, noto'g'ri joy tebranib "bu yer emas" desin; pastdagi matn faqat 1 qatorli sarlavha.
- Mexanizm `word/olchov/olchov.js`: soxta Word oynasi (File/Home/Insert/Layout/View, lenta, Margins ro'yxati Normal/Narrow/Moderate/Wide/Custom, Page Setup va Paragraph dialoglari, Font/Size). `act(id,val)` — haqiqiy Word kabi amal (dialogda o'zgarish OK bosilganda saqlanadi). `buildSteps()` qadamlarni cfg.order va cfg.rule dan DEKLARATIV hosil qiladi: {id, t(sarlavha), say(maketdagi pufak matni), k: click|type|sel, key, val}. Yangi hujjat turi uchun qadam yozish shart emas: faqat DOCS dagi order/rule/say.
- Rejimlar: Ko'rsat (kursor o'zi bosadi va yozadi), Bajar (sariq halqa + pufak; noto'g'ri joy rad etiladi), Sina (hech narsa ajratilmaydi, oyna orqali o'zi bajaradi, Tekshir), Takror (3 xato, oyna orqali tuzatadi).
- Yangi oyna (masalan Columns, Header) qo'shish: render() ga tugma/dialog, act() ga qoida, buildSteps() ga qadam guruhi.
- Hamma 12 hujjat darsida bajar rejimi skript bilan oxirigacha o'tkazildi (11 tasi tasdiqlandi, adabiyotlar shu dvigatelda). a1 darslari (sim.js) allaqachon maketda ajratish bilan ishlaydi; umumiy komponentga birlashtirish qilinmagan.
- word_v2.py: "Tezkor tugmalar" bloki manbada ma'lumot bo'lmasa yashiriladi (ma'lumot bo'lsa faqat o'sha qismi).

## Taqdimot darsi va bo'sh kartochkalar (2026-12-16)
- `word/olchov/taqdimot.html` + `slayd.js`: PowerPoint maketi (Design › Slide Size › Widescreen/Custom Slide Size), 16:9 = 33,867×19,05 sm = 1280×720 px; slayd soni/kegl uchun rasmiy me'yor yo'q deb belgilangan. word_olchov.py da `engine="slayd"`.
- hujjatlar/index: "tayyorlanmoqda" kartochkalari olib tashlandi, Rezyume/Referat/Kurs ishi/BMI o'lcham darslariga yo'naltirildi.
- Qolgan: a1 simulyatorini olchov bilan birlashtirish; a1 qolgan mavzular; mobil dialog varaq chizmasini yopadi.

## 2026-12-16 — a1 yana 6 dars + mobil dialog (parent so'rovi)
- sim.js kengaytirildi (yangi holatlar: kt, opened, newdoc, exp; yangi hodisalar new:/open:, key:alt/h/n/p/w/f, ctrl+n; RTF/.doc saqlash turi; darkgray temasi). sim.css: .bfl, .kt, mobil dialog pastga.
- Yangi darslar (18 ta jami): a1-3.t1 (Yangi hujjat), a1-3.t2 (Ochish, Compatibility Mode), a1-3.t5 (RTF/.doc), a1-9.t4 (Holat satri), a1-9.t5 (Office Theme), a1-8.t4 (Alt klaviatura). Hammasi bajar/sina/takror skript bilan o'tdi, 360 va 390 px da gorizontal siljish yo'q.
- Mobil dialog (olchov): <820 px da dialog ekran pastiga fixed bo'ldi; varaq chizmasi va jadval (qiymat OK dan oldin ham, jonli) tepada ko'rinadi. olchov.js: dialog ochilganda varaq ko'rinishga suriladi. V=4.
- Taqdimot: Ko'rsat va Takror (4:3 -> 16:9, dialog 33,867 x 19,05 sm) sinaldi, ishladi.
- sim.js ni olchov bilan BIRLASHTIRISH qilinmadi (sabab: sim.js allaqachon maketda ishlaydi, qayta yozish 18 ishlaydigan darsni buzish xavfi); alohida ish.
- Qolgan a1 mavzular (~24): a1-1 (1), a1-2 (t2-t4), a1-3 (t6-t8), a1-4 (1,2,3,5), a1-5 (2), a1-6 (t4), a1-7 (1), a1-8 (t3), a1-9 (t6), a1-10 (3), a1-11 (4). Ularning ko'pi yangi maket elementlarini talab qiladi (QAT, Help paneli, jadval, ro'yxat, oynalar).
- Tasdiqlanmagan manbalar (titul mm, GOST, Fuqarolik kodeksi moddalari): to'qima raqam yozilmadi, "OTM bo'yicha farq qilishi mumkin" belgisi qoldi.

## 2026-12-16 (2) — a1 yana 7 dars (jami 25)
- Yangi: a1-2.t3 (Tezkor panel), a1-3.t6 (AutoSave), a1-3.t7 (Versiyalar tarixi), a1-3.t8 (AutoRecover), a1-8.t3 (F1 yordam), a1-9.t6 (Split), a1-6.t4 (Yonma-yon). Hammasi bajar/sina/takror skript bilan o'tdi; 360/390 px da siljish yo'q.
- sim.js: yangi holatlar cloud, autosave, qat, pop (vh/help/rec), split, sbs; View > Window guruhi; sarlavhada AutoSave va fayl nomi tugmasi; mobil sarlavha ixchamlandi. V=10.
- Qolgan a1 (~17): a1-1 (1), a1-2 (t2, t4), a1-4 (1,2,3,5), a1-5 (2), a1-7 (1), a1-10 (3), a1-11 (4) va boshqalar; ko'pi format/jadval/ro'yxat maketini talab qiladi (Home yorlig'i tugmalari hozir bezak).
- sim.js ni olchov bilan birlashtirish: hali qilinmagan (xavfli qayta yozish).

## 2026-12-16 (3) — a1 yana 12 dars (jami 37)
- Yangi: a1-10.t1 (OneDrive), t2 (Document Recovery), t3 (Protected View); a1-2.t2 (Developer yorlig'i), t4 (¶ belgilari); a1-4.t1 (.txt), t2 (.odt), t5 (PDF ochish); a1-5.t1 (Share), t2 (Birgalikda); a1-7.t1 (Title xossasi); a1-11.t4 (Accessibility Checker).
- sim.js: Review va Developer yorliqlari, Options oynasi tugmalari, Protected View chizig'i, Joy (Bu kompyuter/OneDrive) ro'yxati, PDF/Shared/Recovery oynalari; tablar mobil 360 px ga sig'adi. V=12.
- Hammasi bajar/sina/takror skript bilan o'tdi; 37 sahifa 360 px da siljimaydi.
- QOLGAN (5, o'zaro konseptual, simulyatorga mos emas): a1-1.t1 (Word nima), a1-4.t3 (ODT va DOCX farqi jadvali), a1-11.t1 (Open XML), t2 (Word for the web), t3 (nashrlar). Ular matnli darsligida qoladi; xohlansa, ularni "tanishuv" kartochkasi sifatida alohida yozish mumkin.
- sim.js <-> olchov birlashtirish: qilinmadi (ishlaydigan 37 darsni buzish xavfi).

## 2026-12-16 (4) — a1 hammasi: 42/42 mavzu
- Oxirgi 5: a1-1.t1 (yorliqlar sayohati), a1-4.t3 (ODT eslatmasi), a1-11.t1 (.docx/.doc), a1-11.t2 (Word for the web), a1-11.t3 (About Word / nashrlar). Bajar/sina/takror skript bilan o'tdi; a1-4.t2 va a1-3.t5 qayta tekshirildi. V=13.
- Eslatma: t3/t1(11) soddalashtirilgan mock; ODT jadvalidagi aniq yo'qotishlar uydirilmadi, Microsoft jadvaliga havola qilingan.
- sim.js <-> olchov BIRLASHTIRILMADI: ikki dvigatel turli modelda (sim.js: bir maket + hodisalar; olchov: deklarativ qadamlar + mm hisob). Qayta yozish 42+13 darsni buzish xavfi; kerak bo'lsa alohida ish sifatida, to'liq regressiya bilan.

## 2026-12-16 (5) — yakuniy tekshiruv
- 42 a1 darsning hammasi 360 px da iframe ichida bajar bosqichi skript bilan oxirigacha o'tkazildi: 42/42 muvaffaqiyatli, konsol xatosi yo'q, gorizontal siljish yo'q. Hujjat (olchov) 13 dars va hujjatlar sahifasi oldin 360/390 da tekshirilgan.
- sim.js <-> olchov.js birlashtirish BAJARILMADI (ongli qaror): ikki dvigatel ikki xil model (sim.js: bitta Word maketi + hodisa holati; olchov: deklarativ qadamlar + mm hisob + varaq chizmasi). Birlashtirish = 42 darslik konfiguratsiyani qayta yozish; o'quvchi uchun foyda yo'q, buzilish xavfi yuqori. Qolgan texnik qarz shu.
