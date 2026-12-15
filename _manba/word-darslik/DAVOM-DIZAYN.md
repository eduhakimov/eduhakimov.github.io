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
