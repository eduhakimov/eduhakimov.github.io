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
{ sahifa:{ top:2, bottom:2, left:3, right:1.5 },          // sm
  raqam:{ bor:true, joy:'past-ong', titulda:false },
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

| O'lcham | Qiymat | Maqomi |
|---|---|---|
| Qog'oz | A4 | OAK qoidalari, 18-band (dissertatsiya uchun) |
| Hoshiya | yuqori 2, pastki 2, chap 3, o'ng 1,5 sm | OAK 18-band; ariza kabi ish hujjatida amaliyot |
| Shrift | Times New Roman 14 | OAK 18-band, tavsiya |
| Oraliq | ilmiy ishda 1,5; manzil blokida 1 | 1,5 OAK 18-band; qolgani amaliyot |
| Xatboshi | 1,25 sm; dissertatsiyada 1,27 sm | 1,27 OAK; 1,25 amaliyot |
| Sahifa raqami | pastki o'ng, titulda yo'q, keyingi bet 2; "Kafedram boshqacha so'raydi" bo'limida pastki o'rta ham tanlanadi | OAK 19-band; o'rta: amaliyot |
| Titul joylashuvi | kafedra namunasi bo'yicha | rasmiy yagona o'lcham topilmagan |

O'z DSt 1157:2008 matni ochilmagan: unga tayanib son yozilmaydi. Foydalanuvchi "Kafedram boshqacha so'raydi" bo'limida hoshiya, shrift o'lchami, oraliq, xatboshi va sahifa raqami joyini o'zgartira oladi; qiymat profilda saqlanadi.

## 7. Til qoidalari (`til.js`)

- Tutuq belgisi: `o'`, `g'` -> `o‘`, `g‘`; boshqa joyda `’`. Foydalanuvchi qaysi belgi bilan yozsa ham, natija bir xil.
- Sana: `2027-yil 8-yanvar`. Kelishik bilan: `11-yanvardan 15-yanvargacha`.
- Jo'nalish: `-ga`; faqat k bilan tugasa `-ka`, q bilan tugasa `-qa`; g va g‘ dan keyin ham `-ga` (pedagogga, Ulug‘ga). Chiqish: `-dan`.
- Natija doim maydonda ko'rinadi va qo'lda o'zgartiriladi. Avtomat xato qilsa, foydalanuvchi qamalib qolmasin.
- Ism: `Rustamova Nodira Anvar qizi` -> `N. Rustamova`; bosh harf va familiya orasida ajralmas probel (U+00A0).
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
- Qo'shilgan uslublar: `Kimdan`, `Tashkilot`, `SanaRaqam`, `ImzoIsm`, `TitulFan`, `Band` (raqamli bosh sarlavha), `MundarijaNomi`, `TOC1`, `TOC2`, `Footer`.
- Titul alohida Word bo'limida, shahar va yil uning kolontitulida: mavzu uzaysa ham pastda turadi.
- Mundarija haqiqiy TOC maydoni, yozuvlari oldindan hisoblanadi (`HU.betdan`). `updateFields` ishlatilmaydi, chunki Word ochilganda oyna chiqaradi.
- Referatdagi kulrang matn: vaqtinchalik `w:sdt`, yozilishi bilan yo'qoladi.
- Tarjima: `i18n/hujjat-ustasi.js`, kalit o'zbekcha matnning o'zi. Matn o'zgarsa, `node _manba/hujjat-ustasi/tarjima-tekshir.js` ni ishga tushiring.
- `dizayn.css` da ham `.hu` klassi bor (bosh sahifa), shuning uchun `uslub.css` padding'ni to'liq beradi.

Sinov: `sinov.py <papka> --word` (51 fayl, haqiqiy Word), `brauzer.py <papka>` (haqiqiy Chrome, yuklash, 6 kenglik, 4 til), `word-pdf.py`, `yonma.py`, `pdf-rasm.py` (ko'z bilan solishtirish).

## 15. Muallifning mavjud dasturlari bilan solishtirish (2026-12-24)

Manba (faqat o'qildi): `D:\4. Loyihalar\2. Dasturlar\Yangi dasturiy loyihalar\` dagi `Ariza va shablon to'ldirgich` (`README.md`, `tools/make_templates.py`, `fields.py`) va `BMI formatlovchi` (`README.md`, `bmi_formatlovchi/presets.py`, `formatter.py`), ikkalasi 1.0.2.

| | Hujjat ustasi | Ariza va shablon to'ldirgich | BMI formatlovchi |
|---|---|---|---|
| Qayerda | brauzer, telefon, o'rnatishsiz | Windows | Windows |
| Nima uchun | talaba bitta hujjatni noldan tayyorlaydi va sababini o'rganadi | shaxsiy va ish hujjatlari, o'z shabloni, Excel'dan ko'p nusxa | yozib bo'lingan ishni tekshirish va formatlash |

- Mos keldi: hoshiya 3/1,5/2/2 sm, Times New Roman 14, ilmiy ishda oraliq 1,5, xatboshi 1,25 sm, qisqa ism va sana ko'rinishi.
- Olindi: tushuntirish xatining yakuniy jumlasi (`make_templates.py`, `t_tushuntirish`), `keyin` maydonining namunasi sifatida.
- Farq qoldi: sahifa raqami bizda pastki o'ngda (OAK 19-band), BMI formatlovchida pastda markazda (dastur andozasi, rasmiy manbasi ko'rsatilmagan). Foydalanuvchi ikkalasidan birini tanlaydi.
- Farq qoldi: tutuq belgisi bizda U+2018 va U+2019, BMI formatlovchida U+02BB va U+02BC. Shu amal yoqilsa, u bizning faylni o'z belgisiga o'tkazadi, matn buzilmaydi.
- Ataylab olinmadi: pasport, JSHSHIR, telefon, Excel, ishonchnoma, rezyume, obyektivka va boshqa shablonlar. Ular o'sha dasturning vazifasi.
