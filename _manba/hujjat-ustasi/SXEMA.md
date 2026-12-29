# Hujjat ustasi: sxema va prinsiplar

Holat: 2026-12-24, A-E bosqichlar tugadi, saytda ochiq. Haqiqiy telefonda sinov va arizani 2 daqiqada to'ldirish hali odam bilan tekshirilmagan. Manzil: `/hujjat-ustasi/`.

**Bir gapda:** talaba hujjat turini tanlaydi, 4-10 ta maydonni to'ldiradi, yonida haqiqiy varaq ko'rinib turadi va tayyor, tahrirlanadigan Word faylni oladi.

## 1. Prinsiplar

1. **Bitta model, ikki natija.** Ekrandagi varaq ham, Word fayl ham bitta hujjat modelidan chiqadi. Alohida-alohida yozilsa, ular farq qilib qoladi.
2. **Uslub bilan formatlash.** Faylda qo'lda berilgan format, bo'sh Enter, probel bilan surish bo'lmaydi. Oraliq, chekinish va tekislash Word uslublarida. Talaba faylni ochib, to'g'ri hujjat qanday tuzilishini ko'radi.
3. **Hammasi qurilmada.** Ism, manzil, telefon hech qayerga yuborilmaydi, URL'ga ham yozilmaydi. Statistika sahifa ochilganini sanasa ham, maydon qiymatini hech qachon olmaydi.
4. **Qoidaning manbasi ko'rinadi.** Rasmiy me'yor, amaliyot va "kafedradan aniqlang" bir-biridan ajratib ko'rsatiladi. Taxmin rasmiy talab qilib yozilmaydi.
5. **Soxtalashtirishga yordam bermaydi.** Muhr, imzo, ro'yxat raqami, gerbli blanka qo'yilmaydi. Tashkilot beradigan hujjatda (ma'lumotnoma) raqam va imzo joyi bo'sh qoladi va "vakolatli shaxs tasdiqlaydi" eslatmasi chiqadi.
6. **Birinchi ekranda ish boshlanadi.** Ro'yxatdan o'tish, uzun kirish matni yo'q.
7. **Kutubxonasiz va yengil.** Umumiy qobiqdan tashqari JS 60 KB dan oshmasin (tarmoqdan siqilgan holda: hozir 22 KB, siqilmagani 67 KB). Sekin internet va telefonda ishlaydi.

## 2. Umumiy oqim

```mermaid
flowchart LR
  A[Hujjat tanlash] --> B[Maydonlar]
  B --> C{Tekshiruv}
  C -->|xato| B
  C --> D[Hujjat modeli]
  P[(Profil, qurilmada)] <--> B
  Q[(Qoralama, qurilmada)] <--> B
  D --> E[Varaq ko'rinishi, HTML]
  D --> F[OpenXML]
  F --> G[ZIP]
  G --> H[.docx yuklanadi]
  D --> I[Chop etish]
```

Maydon o'zgarganda faqat model va varaq yangilanadi. Word fayl tugma bosilganda yig'iladi.

## 3. Fayllar

| Fayl | Vazifasi | Nimaga tegmaydi |
|---|---|---|
| `hujjat-ustasi/index.html` | Sahifa, qobiq (`i18n.js`, `mavzu.js`) | Hujjat matni yo'q |
| `hujjat-ustasi/uslub.css` | Interfeys va varaq ko'rinishi | |
| `hujjat-ustasi/shablonlar.js` | Hujjat ta'riflari: maydonlar va model yasovchi funksiya | DOM, XML |
| `hujjat-ustasi/til.js` | Sana, kelishik, ism qisqartirish, tutuq belgisi | DOM |
| `hujjat-ustasi/docx.js` | Model -> .docx (sof funksiya, Node'da ham ishlaydi) | DOM |
| `hujjat-ustasi/ilova.js` | Forma, varaq, saqlash, tugmalar | XML |
| `_manba/hujjat-ustasi/sinov-docx.js` | Isbotlangan namuna: kutubxonasiz ZIP va OpenXML | |
| `_manba/hujjat-ustasi/sinov.py` | Avtomatik sinov (9-bo'lim) | |

Yangi hujjat qo'shish = `shablonlar.js` ga bitta yozuv. Boshqa faylga tegish kerak bo'lsa, tuzilma noto'g'ri qilingan.

## 4. Ma'lumot modeli

```js
// Shablon
{ id:'ariza', nom:'Ariza', guruh:'Talaba', kim:'talaba'|'tashkilot',
  variantlar:[{id:'ruxsat', nom:'Darsdan ruxsat', matn:"..."}],
  maydon:[{ id:'kimga', nom:'Kimga', tur:'matn'|'uzun'|'sana'|'tanlov'|'takror',
            majburiy:true, namuna:'...', yordam:'...', profil:'rahbar' }],
  tekshir:[{ shart:d=>d.tugash>=d.boshlash, xabar:'...' }],
  tuz: d => Model }

// Model (ekran ham, Word ham shuni o'qiydi)
{ sahifa:{ top:2, bottom:2, left:3, right:2 },          // sm
  raqam:{ bor:true, joy:'past-orta', titulda:false },
  blok:[ { tur:'abzas', uslub:'Matn', parcha:[{m:'...', qalin:true}] },
         { tur:'jadval', ... }, { tur:'mundarija' }, { tur:'bet' } ] }
```

Uslublar to'plami yopiq: `Manzil`, `Nom`, `Matn`, `Imzo`, `Izoh`, `TitulTashkilot`, `TitulTur`, `TitulMavzu`, `TitulShaxs`, `TitulJoy`, `Heading1`, `Heading2`, `Royxat`. Har uslubning o'lchami bitta jadvalda (`USLUB`) turadi; CSS va `styles.xml` shundan hosil bo'ladi.

## 5. Birinchi versiyadagi 5 hujjat

| Hujjat | Variantlar | Asosiy maydonlar | E'tibor |
|---|---|---|---|
| Ariza | darsdan ruxsat, yotoqxona, akademik ta'til, qayta topshirish, erkin | kimga, kimdan, sabab, muddat, ilova | Ilova bo'sh bo'lsa, satr chiqmaydi |
| Tushuntirish xati | dars qoldirish, kechikish, erkin | kimga, kimdan, sana, sabab | Ayblovchi yoki to'qima sabab taklif qilinmaydi |
| Ma'lumotnoma | o'qiyotgani haqida, erkin | tashkilot, shaxs, mazmun, qayerga | `kim:'tashkilot'`, raqam va imzo bo'sh |
| Titul varaq | referat, mustaqil ish, kurs ishi, BMI, amaliyot hisoboti | vazirlik, OTM, fakultet, kafedra, fan, mavzu, bajardi, tekshirdi, shahar, yil | Joylashuv kafedra namunasiga bog'liq, eslatma chiqadi |
| Referat qolipi | rejadagi bandlar soni o'zgaradi | titul maydonlari va reja bandlari | Titul, mundarija, kirish, bandlar, xulosa, adabiyotlar tayyor turadi; matnni talaba yozadi |

Matn asosi: `_manba/word_hujjatlar.py` (`HUJJATLAR`, qismlar, `nega`, `asos`) va `_manba/word_olchov.py` (`DOCS`). Faktlar o'sha yerdan va `_manba/word-darslik/_qismlar/e1-*.md`, `e2-*.md` dan olinadi, yangidan to'qilmaydi.

## 6. O'lchamlar va ularning maqomi

2026-12-24 da foydalanuvchi talabi bilan qayta yozildi. Asos: uning qoidalar bo'yicha tayyorlagan magistrlik dissertatsiyasi (`v3.docx`, faqat o'qiladi). Hamma son `olcham-tekshir.py` dagi `JADVAL` da, twip birligida; `--manba` kaliti jadvalning o'zini dissertatsiya bilan solishtiradi.

| O'lcham | Qiymat | Manba |
|---|---|---|
| Varaq | A4, 11907×16839 | dissertatsiya |
| Hoshiya | yuqori 2, pastki 2, chap 3, o'ng 1,5 sm | foydalanuvchining 93 hujjatidan 72 tasi |
| Asosiy matn | Times New Roman 14, oraliq 1,5, xatboshi 1,25 sm, ikki tomonga | dissertatsiya |
| Bosh sarlavha | bosh harf, qalin, markaz, keyin 12 pt, yangi betdan | dissertatsiya |
| Kichik sarlavha | qalin, markaz, oldin 12, keyin 6 pt | dissertatsiya |
| Mundarija | oraliq 1, keyin 2 pt, bosh sarlavhalar qalin, raqam tabi 9062 | dissertatsiya |
| Adabiyotlar | guruhlab, umumiy raqam, xatboshidan, tab 2 sm | dissertatsiya |
| Sahifa raqami | pastda o'rtada, titulda yo'q | dissertatsiya; OAK 19-band o'ngni aytadi, foydalanuvchi tanlay oladi |
| Titul | tartib va oraliqlar dissertatsiya titulidan | dissertatsiya; "Bajardi" bloki talaba ishi uchun qo'shilgan |
| Ariza, xat, ma'lumotnoma | kitob ular uchun shrift va hoshiya aytmaydi, shuning uchun yuqoridagi sonlar | dissertatsiya |

"Davlat tilida ish yuritish" kitobidagi boshqa sonlar ko'chirilmagan, chunki ular boshqa hujjat turiga tegishli: 12 shrift, 1,2 oraliq, o'ng 1,5 sm idoraviy normativ hujjatga (46-bet); 11 shrift va 1,5/1/1/2 sm obyektivkaga.

Kitobdan olingan tuzilma (matn ko'chirilmagan):

- **Ariza, tushuntirish xati:** o'ngda kimga va kimdan bitta blokda, nom bosh harfda, matn birinchi shaxsda, ilova alohida satr, imzo va ism, eng oxirida ism ostida sana.
- **Ma'lumotnoma:** tepada beruvchi tashkilot, raqam va sana, nom, shaxs va fakt, "... uchun berildi" alohida abzas, lavozim, imzo, ism, muhr o'rni. Kimga yo'llangani tepada yozilmaydi.
- "Kurs" hujjatda "bosqich" deb yoziladi.
- Ism tartibi: ism, ota ismi, familiya. "o'g'li, qizi" bilan yozilganda kitob namunasidagidek familiya oldin qoladi.
- Kitob xat muallifini "-ning" bilan yozishni ma'qul ko'radi, lekin o'z namunalarining hammasida "-dan" turibdi: "-dan" olindi.

Vazirlik nomi: "Ta'lim va ilm-fan vazirligi" (PF-213, 2026-yil 3-oktabr, lex.uz/docs/-8519155).

O'z DSt 1157:2008 matni ochilmagan: unga tayanib son yozilmaydi. Foydalanuvchi "Kafedram boshqacha so'raydi" bo'limida hoshiya, shrift o'lchami, oraliq, xatboshi va sahifa raqami joyini o'zgartira oladi; qiymat profilda saqlanadi.

### 2026-12-25 qoidalari (foydalanuvchi tasdiqlagan, uning o'z hujjatlaridan o'lchangan)

- Hujjat nomi 12/12 pt. Imzo: qalin, lavozim chapda ikki satrda va ikki nuqta bilan, muhr o'rtada, ism o'ng chetda bitta Tab bilan.
- Ism `A.B.Karimov`, qo'shtirnoq “ ”, o‘ va g‘ U+2018, tutuq belgisi U+2019. Fayl nomida ham shunday.
- Jadval: chiziq 0,5 pt, bosh qator qalin, markazda va keyingi betda takrorlanadi; ichi vertikal markazda. Fon faqat ilmiy ishlar ro'yxati va maqolada (`C1E4F5`).
- Rasm nomi o'rtada, qalin; maqolada kursiv. Ro'yxat bandi `;`, oxirgisi `.` bilan.
- Hujjat turining o'z varag'i bo'lsa, model `sahifa` beradi: `{ yotiq, top, bottom, left, right, kegl, oraliq }`.
- Bo'sh shablon: `HU.shablon(sh, v, bor, xira)`. To'ldiriladigan joy U+E000 ... U+E001 orasida; Word'da bosilganda belgilanadigan maydon, varaqda qavsli kulrang yozuv, kartochkada xira.
- Kartochkadagi xira yozuv ham to'qima. Haqiqiy hujjat matni, imzosi yoki rasmi saytga qo'yilmaydi.
- Word ikki tomonga tekislaganda probelni 75% gacha siqadi: varaqda `word-spacing:-.06em`.

### Ariza qolipi (foydalanuvchi Word'da tuzatib bergan, 2026-12-25)

Ariza, tushuntirish xati, murojaat va sud arizalari uchun. Kimga va kimdan bitta abzas: chapdan 8 sm, birinchi satr 0,75 sm, ikki cheti tekis. Oraliq 1,15. Nom 24/24 pt. Oxirida bitta qalin satr: sana 1,25 sm dan, ism 11,43 sm dan (uzun ism o'ng chetda), oldida 60 pt; imzo ular orasiga qo'yiladi. Namunadagi bo'sh Enter va Tablar uslub oralig'iga aylantirilgan. Telefon Shift+Enter bilan; `doNotExpandShiftReturn` undan oldingi satrni cho'zmaydi.

### Ma'lumotnoma va CV (foydalanuvchi fayllaridan, 2026-12-25)

- Ma'lumotnoma: 12 pt, nomi va ism 14 pt; rasm o'rni 3x4 sm o'ngda; juft ustun 46/54; qarindoshlar yangi betda, oxirida pasport, JSHSHIR, telefon.
- CV: A4, hoshiyasiz (`sahifa.qatiq`), chap ustun 6,6 sm `1B2A41`, Calibri 10,5 pt. Jadval katagi: `fon`, `chet` (sm), `rasm`; qator balandligi `boy` (Word katak hoshiyasini unga qo'shadi).
- Shapka: bitta abzas, `bolak: ['kimga', 'kimdan']` va matnda U+E002; ekranda har bo'lak o'z maydonini ochadi, Word'ga belgi yozilmaydi.

- Rasm: maydon turi `rasm` (`RASM`), 540x720 JPEG, `__hu-profil` ichida faqat shu qurilmada. Satrda `{ surat, en, bo }` (sm); docx.js uni `word/media` ga qo'yadi. Namuna va bo'sh shablonga tushmaydi.

## 7. Til qoidalari (`til.js`)

- Tutuq belgisi: `o'`, `g'` -> `o‘`, `g‘`; boshqa joyda `’`. Foydalanuvchi qaysi belgi bilan yozsa ham, natija bir xil.
- Sana: `2027-yil 8-yanvar`. Kelishik bilan: `11-yanvardan 15-yanvargacha`.
- Jo'nalish: `-ga`; faqat k bilan tugasa `-ka`, q bilan tugasa `-qa`; g va g‘ dan keyin ham `-ga` (pedagogga, Ulug‘ga). Chiqish: `-dan`.
- Natija doim maydonda ko'rinadi va qo'lda o'zgartiriladi. Avtomat xato qilsa, foydalanuvchi qamalib qolmasin.
- Ism: `Rustamova Nodira Anvar qizi` -> `N.Rustamova`: bosh harflar familiyaga probelsiz qo'shiladi.
- Birinchi versiyada hujjat tili lotin yozuvidagi o'zbekcha. Interfeys 4 tilda (`i18n`). Kirill va boshqa tillardagi hujjat keyingi bosqich.

## 8. Ekran

- Kompyuter: chapda forma, o'ngda varaq (yopishib turadi). Telefon: "To'ldirish" va "Varaq" almashtirgichi, pastda bitta asosiy tugma: **Word faylni olish**.
- Varaq A4 nisbatida, oq qog'oz, dark fonda. Maydon tanlanganda varaqdagi o'sha joy yonadi; varaqdagi joy bosilsa, maydon ochiladi. Bu sahifaning esda qoladigan elementi, qolgani sokin.
- Har qism yonida "Nega shunday?" ochilganda sabab va manba chiqadi.
- Xato maydon yonida, nima qilishni aytadi: "Tugash sanasi boshlanishdan oldin. Sanani tekshiring."
- Dark, minimalistik, gradientli, kenglik 1180px, tugma kamida 44px, 360px da gorizontal siljish yo'q, klaviatura fokusi ko'rinadi. Shrift mayda emas.
- `himoya.js` saqlanadi. `blob:` orqali yuklash unga to'g'ri keladi, `window.print` ruxsat etilgan. Himoya boshqacha o'zgartirilmaydi.

## 9. Word faylga talab va sinov

Isbotlangan: `sinov-docx.js` kutubxonasiz 4 KB fayl yasadi, `python-docx` o'qidi, Word 2013 ochdi (1 bet).
Topilgan kamchilik: `word/settings.xml` yo'q, shuning uchun Word uni moslik rejimida (12) ochdi. `compatibilityMode` 15 qilib qo'shiladi.

Har shablon va variant uchun `sinov.py`:
1. ZIP butun, XML to'g'ri; `python-docx` ochadi; hoshiya va uslublar kutilgandek.
2. Bo'sh abzas, ketma-ket probel, `undefined`, to'ldirilmagan belgi yo'q.
3. Haqiqiy Word (COM) ochadi, tuzatish oynasi chiqmaydi, moslik 15, bet soni kutilgandek.
4. PDF qilib, ekrandagi varaq bilan ko'z bilan solishtiriladi.
5. Chegaraviy holat: juda uzun ism va mavzu, `<`, `&`, qo'shtirnoq, emoji, 3 qatorli lavozim, 1 va 12 bandli reja.
6. Brauzer: 1280 va 390 px, konsol toza, yuklash haqiqatan ishlaydi, sahifa yangilanganda qoralama turadi, oflayn holatda ham fayl chiqadi.

Word (COM) sinovidan oldin foydalanuvchining Word'i ochiq emasligi tekshiriladi, faqat sinov ochgan jarayon yopiladi.

## 10. Saqlash

`localStorage`: `__hu-profil` (F.I.Sh., OTM, fakultet, kurs, guruh, kafedra o'lchamlari), `__hu-qoralama-<id>`. Kalit boshidagi `__` shart: `sso.js` Google bilan kirganlarda sahifa kalitlarini bulutga ko'chiradi, faqat `__` bilan boshlanganini o'tkazib yuboradi. Umumiy kompyuter uchun "Ma'lumotlarimni o'chirish" tugmasi ko'rinib turadi; yonida "Ma'lumot faqat shu qurilmada" yozuvi.

## 11. Xavflar

| Xavf | Chora |
|---|---|
| Ekran bilan Word farq qiladi | Bitta model, bitta `USLUB` jadvali, 9.4-sinov |
| Kelishik noto'g'ri | Natija tahrirlanadi, misollar jadvali sinovda |
| Telefonda yuklash ishlamaydi | Android Chrome va iOS Safari uchun `navigator.share` zaxira yo'li |
| Talab OTMda boshqacha | O'lchamni o'zgartirish bo'limi va eslatma |
| Soxta ma'lumotnoma | 5-prinsip |

## 12. Bosqichlar

- **A. Yadro:** `docx.js`, `til.js`, `USLUB`, Ariza to'liq; `sinov.py` 1-3 yashil.
- **B. Ekran:** forma, varaq, bog'lanish, saqlash, telefon ko'rinishi.
- **C. Qolgan 4 hujjat.** Referatda haqiqiy mundarija maydoni va sahifa raqami.
- **D. Tekshiruv:** 9-bo'lim to'liq, qobiq tekshiruvi, 4 til.
- **E. Ko'rsatish:** foydalanuvchiga rasm va namuna fayllar. **Uning tasdig'idan keyin** bosh sahifadagi `#dasturlar` ga kartochka, `word/hujjatlar/` dan havola, sitemap, qidiruv va push.

Keyingi versiya (hozir qilinmaydi): bildirgi, tarjimayi hol, tavsifnoma, hisobot, bayonnoma, tilxat; kirill; Hujjat tekshiruvchi (shu `USLUB` jadvalidan foydalanadi).

## 13. Tayyor degani

5 hujjatning hamma varianti sinovdan o'tgan, Word'da tuzatish oynasiz ochiladi, telefonda bir qo'l bilan to'ldiriladi, talaba arizani 2 daqiqadan kam vaqtda oladi, brauzer konsoli toza.

## 14. Qurishda aniqlashgan farqlar (kod ustun)

- Shablon kalitlari: `variant`, `qism:[{id,nom,nega,asos,maydon}]`, `tekshir:[{v,maydon,kerak,shart,xabar}]`, `keyin`, `tuz(d,v)`. Varaqdagi blok `q` orqali formadagi qismga bog'lanadi.
- Qo'shilgan uslublar: `Kimdan`, `Tashkilot`, `SanaRaqam`, `ImzoIsm`, `Sana`, `Muhr`, `TitulKafedra`, `TitulMuallif`, `TitulFan`, `TitulShaxsNomi`, `Vazifa`, `AdabiyotGuruhi`, faqat ilmiy ishda `JadvalRaqami`, `JadvalNomi`, `Rasm`, `RasmNomi`, `Formula`, `Kod`, `IlovaRaqami`, `IlovaNomi`, `FootnoteText`, `Band` (raqamli bosh sarlavha), `MundarijaNomi`, `TOC1`, `TOC2`, `Footer`.
- Titul alohida Word bo'limida, shahar va yil uning kolontitulida: mavzu uzaysa ham pastda turadi.
- Mundarija haqiqiy TOC maydoni, yozuvlari oldindan hisoblanadi (`HU.betdan`). `updateFields` ishlatilmaydi, chunki Word ochilganda oyna chiqaradi.
- Referatdagi kulrang matn: vaqtinchalik `w:sdt`, yozilishi bilan yo'qoladi.
- Tarjima: `i18n/hujjat-ustasi.js`, kalit o'zbekcha matnning o'zi. Matn o'zgarsa, `node _manba/hujjat-ustasi/tarjima-tekshir.js` ni ishga tushiring.
- `dizayn.css` da ham `.hu` klassi bor (bosh sahifa), shuning uchun `uslub.css` padding'ni to'liq beradi.

Sinov: `sinov.py <papka> --word` (51 fayl, haqiqiy Word), `brauzer.py <papka>` (haqiqiy Chrome, yuklash, 6 kenglik, 4 til), `word-pdf.py`, `yonma.py`, `pdf-rasm.py` (ko'z bilan solishtirish), `olcham-tekshir.py <papka> --manba` (sonlar), `varaq-pdf.py` va `solishtir.py` (Word bilan sahifadagi varaqni satrma-satr solishtiradi).

Ma'lum farq: ikki tomonga tekislangan satrda Word so'z oralig'ini biroz siqib, yana bitta so'z sig'diradi, brauzer sig'dirmaydi. Shuning uchun `solishtir.py` ikki ma'lumotnomada satr farqini ko'rsatadi; fayl to'g'ri, faqat ekrandagi varaqda satr boshqacha bo'linadi.

## 15. Muallifning mavjud dasturlari bilan solishtirish (2026-12-24)

Manba (faqat o'qildi): `D:\4. Loyihalar\2. Dasturlar\Yangi dasturiy loyihalar\` dagi `Ariza va shablon to'ldirgich` (`README.md`, `tools/make_templates.py`, `fields.py`) va `BMI formatlovchi` (`README.md`, `bmi_formatlovchi/presets.py`, `formatter.py`), ikkalasi 1.0.2.

| | Hujjat ustasi | Ariza va shablon to'ldirgich | BMI formatlovchi |
|---|---|---|---|
| Qayerda | brauzer, telefon, o'rnatishsiz | Windows | Windows |
| Nima uchun | talaba bitta hujjatni noldan tayyorlaydi va sababini o'rganadi | shaxsiy va ish hujjatlari, o'z shabloni, Excel'dan ko'p nusxa | yozib bo'lingan ishni tekshirish va formatlash |

- Mos keldi: Times New Roman 14, ilmiy ishda oraliq 1,5, xatboshi 1,25 sm, qisqa ism va sana ko'rinishi.
- Olindi: tushuntirish xatining yakuniy jumlasi (`make_templates.py`, `t_tushuntirish`), `keyin` maydonining namunasi sifatida.
- Farq: o'ng hoshiya bizda endi 2 sm (dissertatsiya), ularda 1,5 sm. Sahifa raqami BMI formatlovchidagidek pastda markazda.
- Farq qoldi: tutuq belgisi bizda U+2018 va U+2019, BMI formatlovchida U+02BB va U+02BC. Shu amal yoqilsa, u bizning faylni o'z belgisiga o'tkazadi, matn buzilmaydi.
- Ataylab olinmadi: pasport, JSHSHIR, telefon, Excel, ishonchnoma, rezyume, obyektivka va boshqa shablonlar. Ular o'sha dasturning vazifasi.

## 16. Katalog va manbalar (2026-12-24)
- `katalog.js`: 10 bo'lim, 84 kartochka. Yangi hujjat tegishli quruvchi bilan bitta yozuvda qo'shiladi: `xat` (ariza, xat), `sud`, `tilxat`, `notar`, `bitim` (shartnoma), `tashkilot`, `elon`. Keyin fayl oxiridagi `A` ro'yxatiga manbasi yoziladi: manbasiz hujjat sinovdan o'tmaydi.
- `manba.js` qo'lda yozilmaydi. `manba-yasa.py <kesh>` lex.uz dagi amaldagi matnni oladi, har modda yoki band borligini, bekor bo'lmaganini va kalit so'zini tekshiradi, oxirgi tahrir sanasini yozadi. Yangi kesh papkasi bilan ishga tushirilsa, matni o'zgargan moddalar "DIQQAT" bo'lib chiqadi: izohi va tegishli hujjat qayta o'qiladi.
- Qonunda yagona shakli topilmagan hujjat "Amaliyot" deb ochiq yoziladi (obyektivka, rezyume, titul va b.).
- Kartochkadagi varaqcha rasm emas: `kichik()` haqiqiy varaqni ekranga yaqinlashganda chizadi.
- Manzillar: `#ijara`, `#ariza/yotoqxona`; bo'sh yoki noma'lum bo'lsa, katalog.

## Google uchun alohida sahifalar (2026-12-25)

- `node sahifa-yasa.js`: 95 sahifa, `manzil.js`, `royxat.json`, `index.html` dagi skriptsiz ro'yxat va `sitemap-asosiy.xml`. Hujjat yoki manba o'zgarsa, qayta yasang; qo'lda tuzatmang.
- Yangi hujjat: `sahifa-matn.txt` ga satr shart (manzil keyin o'zgarmaydi). `sahifa-variant.txt` ixtiyoriy: juda o'xshash sahifalarni farqlaydi.
- Skript oxirida o'xshashlik foizi chiqadi: 60% dan yuqori juftlik ko'paysa, variant qo'shing.
- Keyin `python _manba/qidiruv_qurish.py`, `python _manba/qidiruv_matn.py`, sinov: `python sahifa-sinov.py <papka> [--asos https://eduhakimov.github.io/]`.
- Sahifalar faqat o'zbekcha, hreflang yo'q; boshqa tilda `#` li ustaxona taklif qilinadi.
- Hamma yuklash `ilova.js` dagi `ol(format)` dan o'tadi.

## 17. Ajratish va qidiruv (2026-12-29)

- `saralash.js`: hujjat turi, kim uchun, sinonimlar, `HU.KOP` (ko'p kerak bo'ladiganlar) va `HU.izla`. Har hujjatning belgisi FAQAT shu yerdagi `BELGI` da: `id: 'tur kim kim'`. Yangi hujjatga satr shart, `node saralash-sinov.js` tekshiradi (belgilar va 40 ga yaqin qidiruv misoli).
- Qidiruv kirill, tutuq belgisi, x/h va qo'sh harfni tenglashtiradi. Avval aniq moslik; topilmasa 1-2 harf xatosi bilan yaqini, bu ekranda aytiladi.
- Tanlov manzilda: `?b=ish&t=ariza&k=xodim&s=...`, galereyada `cv-rasm`, `cv-ustun`, `cv-kasb`. Oxirgi ochilganlar `__hu-oxirgi` da, faqat hujjat nomi.
- Bo'limda 4 ta (telefonda 2 ta) karta, qolgani "Hammasini ko'rish". Telefonda filtr bitta qator va pastki panel.

## 18. CV dizaynlari (2026-12-29)

| Fayl | Vazifasi |
|---|---|
| `cv.js` | 15 dizayn, rang, shrift, bo'lim nomlari (uz, en, ru), CV maydonlari, motivatsion xat |
| `cv-namuna.js` | galereyadagi to'qima odamlar |
| `cv-ilova.js` | galereya (`#cv`), dizayn tanlash, taklif, tayyorlik, iboralar, bo'lim tartibi, sig'dirish |

- Hamma dizayn bitta `rezyume` shablonining varianti: `#rezyume/ats`. Shuning uchun ma'lumot almashganda yo'qolmaydi. `a` = foydalanuvchi tuzatgan qolip, o'zgartirilmaydi (faqat yangi bo'limlar to'ldirilsa oxiriga qo'shiladi).
- Dizayn sozlamasi qoralamadagi `d._` da: `rang, shrift, til, tartib, yashir, sig`. Hujjat matni emas.
- Uslub: model `sahifa.uslub` beradi, `docx.js` faqat shularni `styles.xml` ga yozadi. Rangli fon `model.fon` (kolontitulda, matn ortida; ustma-ust qo'yilmaydi), yon ustun `model.suzuvchi` (varaqqa bog'langan jadval). Matn qutisi yo'q. Bo'sh katak ham abzas talab qiladi, aks holda Word faylni ochmaydi.
- Yon ustunga sig'magan bo'lim asosiy ustunga o'zi o'tadi (`yonUstun`).
- Sig'dirish: `POGONA` da 7 pog'ona, eng yirigidan boshlab bet soni eng kam bo'lgani olinadi (`sigdir`, 0,45 sm zaxira bilan). `bet: 2` dizaynlar maydalashtirilmaydi.
- Ish joyi satri: `Lavozim,<U+2060> Joy; davr; natijalar` (natijalar `\n` bilan). Eski uch bo'lakli qoralama ham ochiladi.
- Yangi dizayn: `cv.js` da `dizayn({...})`, `cv-namuna.js` da `shaxs`, `i18n/hujjat-ustasi.js` da nom va izoh, keyin `cv-sinov.py`.
- Sinov: `python cv-sinov.py <papka>`: 15 dizayn x 5 holat sahifadan yuklanadi, Word'da ochiladi, bet soni solishtiriladi, yonma-yon rasm chiqadi. `cv-yasa.js` brauzersiz tez yasaydi, `kor.py` sahifani rasmga oladi.
- PDF: `huquq.js` pastki qismi `display:block!important` bo'lgani uchun birinchi bet bo'lib chiqardi (hamma hujjatda), `uslub.css` dagi `#eh-huquq` qoidasi buni yopadi. Olib tashlamang.
- Kuzatuv: `cv-kuzatuv.md`. Pinterest kirish so'ragani uchun ko'rilmagan.
