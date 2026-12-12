# E4. Hujjat diagnostikasi: formatlash xatolarini topish va tuzatish

> Bu qism "belgi (simptom) → sabab → tuzatish" ko'rinishida yozilgan. Har bir mavzudagi **Nima** bandi simptom va sababni, **Qadamlar** bandi rasmiy manbada tasdiqlangan tuzatishni beradi. Rasmiy manbada tasdiqlanmagan narsalar "rasmiy manbada topilmadi" deb belgilangan. Barcha sahifalar 2026-12-12 kuni ochib o'qilgan.

## Modul: Diagnostika vositalari

### Formatlash belgilarini ko'rsatish/yashirish (Show/Hide ¶)
**Nima:** Simptom: hujjatda "ko'rinmaydigan" narsa formatni buzyapti (ortiqcha bo'sh joy, bo'sh sahifa, matn siljishi), lekin sababi ko'rinmaydi. Sabab: probel, abzas belgisi, tabulyatsiya, uzilishlar kabi belgilar odatda ekranda yashirin turadi. **Show/Hide ¶** tugmasi ularni ko'rsatadi/yashiradi — har qanday diagnostikaning birinchi qadami.
**Qayerda:** **Home → Paragraph → Show/Hide ¶** (formatlash belgilarini ko'rsatish). Doimiy ko'rsatish: Windows — **File → Options → Display → Always show these formatting marks on the screen**; Mac — **Word → Preferences → View → Show Non-Printing Characters**.
**Qadamlar:**
**Vaqtincha yoqish/o'chirish**
1. **Home** tabida **Paragraph** guruhidagi **¶** tugmasini bosing.
2. Tekshirib bo'lgach, shu tugmani yana bosib yashiring.

**Ayrim belgilarni doim ko'rinadigan qilish (Windows)**
1. **File → Options → Display** ni oching.
2. **Always show these formatting marks on the screen** bo'limida kerakli belgilar katagini belgilang (¶ tugmasi yoqilgan-yoqilmaganidan qat'i nazar ko'rinadi); keraksizlarini olib tashlang.

**Mac**
1. **Word → Preferences → View**.
2. **Show Non-Printing Characters** ostida kerakli kataklarni belgilang.
**Klaviatura yorliqlari:** Windows: Ctrl+Shift+8; Mac: ⌘+8 ("Remove a blank page or section break in Word" maqolasida abzas belgilarini ko'rsatish uchun berilgan).
**Eslatmalar va cheklovlar:**
- ¶ tugmasi aslida **Show all formatting marks** parametrini yoqib-o'chiradi: yoqilganda ro'yxatdagi barcha belgilar ko'rinadi; o'chirilganda faqat katagi belgilangan belgilar qoladi.
**Versiya farqlari:** Maqola Word for Microsoft 365, Microsoft 365 for Mac, Word 2024, 2024 for Mac, 2021, 2021 for Mac, 2019, 2019 for Mac, 2016 uchun.
**Manba:** https://support.microsoft.com/en-us/word/show-or-hide-tab-marks-in-word ; https://support.microsoft.com/en-us/word/word-options-display

### Formatlash belgilarining ma'nosi (Formatting marks reference)
**Nima:** Simptom: ¶ yoqilgach ekranda nuqta, strelka va boshqa belgilar paydo bo'ladi — ularni "o'qiy olish" kerak. Har bir belgi hujjatdagi muayyan yashirin elementni bildiradi; ular chop etilmaydi.
**Qayerda:** **File → Options → Display → Always show these formatting marks on the screen**.
**Qadamlar:**
Rasmiy "Word Options (Display)" sahifasidagi belgilar ro'yxati:

| Parametr | Ekranda qanday ko'rinadi | Nimani bildiradi |
|---|---|---|
| **Tab characters** | strelka (→) | tabulyatsiya belgisi |
| **Spaces** | so'zlar orasidagi nuqta (·) | probel |
| **Paragraph marks** | abzas belgisi (¶) | abzas oxiri |
| **Hidden text** | matn ostida nuqtali chiziq | yashirin (Hidden) formatdagi matn |
| **Optional hyphens** | defis belgisi | so'z satr oxirida qayerdan bo'linishi mumkinligi; so'z haqiqatan bo'linmasa chop etilmaydi, bo'linsa oddiy defis bo'lib chiqadi |
| **Object anchors** | langar belgisi | obyekt muayyan abzasga biriktirilganini ko'rsatadi |
| **Optional breaks** | — | satr oxiriga tushgan so'z/ibora qayerda bo'linishini boshqaradi (faqat Sharqiy Osiyo tili tahrir uchun yoqilgan bo'lsa mavjud) |
| **Show all formatting marks** | — | yuqoridagilarning barchasini katakdan qat'i nazar ko'rsatadi |

Boshqa rasmiy sahifalarda tasdiqlangan belgilar:
- Qo'lda qo'yilgan sahifa uzilishi (**Page Break**) va bo'lim uzilishi (**Section Break**) ¶ yoqilganda ko'rinadi; bo'lim uzilishi ikki qatorli nuqtali chiziq sifatida tasvirlangan.
- Abzas belgisi yonidagi kichik kvadrat nuqta — abzasda **Page break before** (yoki shunga o'xshash sahifalash) parametri yoqilgan bo'lishi mumkinligini bildiradi.
- Langar (anchor) faqat matn bilan o'raladigan obyektlarda bo'ladi; **In Line with Text** rasmda langar bo'lmaydi.
**Klaviatura yorliqlari:** Windows: Ctrl+Shift+8; Mac: ⌘+8.
**Eslatmalar va cheklovlar:**
- Ajralmas probel (°) va qo'lda qator uzilishi (↵) belgilarining tashqi ko'rinishi tavsifi ochilgan rasmiy sahifalarda topilmadi (OCHIQ SAVOLLAR ga qarang).
- Yashirin matnni chop etish alohida parametr: **File → Options → Display → Printing options → Print hidden text** (nuqtali chiziq chop etilmaydi).
**Versiya farqlari:** "Word Options (Display)" — Word for Microsoft 365, 2024, 2021, 2019, 2016 (Windows).
**Manba:** https://support.microsoft.com/en-us/word/word-options-display ; https://support.microsoft.com/en-us/word/remove-blank-page-section-break ; https://support.microsoft.com/en-us/word/wrap-text-and-move-pictures-in-word ; https://support.microsoft.com/en-us/word/insert-delete-or-change-a-section-break

## Modul: Sahifa va bo'lim uzilishlari, bo'sh sahifalar

### Hujjat oxiridagi keraksiz bo'sh sahifa (Remove a blank final page)
**Nima:** Simptom: hujjat oxirida o'chmaydigan bo'sh sahifa (ko'pincha sahifani to'ldirgan jadvaldan keyin). Sabab: Word har bir hujjat oxirida majburiy yakuniy abzas saqlaydi; u yangi sahifaga surilib ketgan. Bu abzasni o'chirib bo'lmaydi — uni oldingi sahifaga sig'diriladi.
**Qayerda:** **Home → Font → Font Size**; zarur bo'lsa **Layout → Margins → Custom Margins**.
**Qadamlar:**
1. Ctrl+Shift+8 (Mac: ⌘+8) bilan abzas belgilarini ko'rsating.
2. Bo'sh sahifadagi abzas belgisini (¶) belgilang.
3. **Font size** maydoniga bosib, `01` yozing va Enter bosing — abzas 1 punktga kichrayib, oldingi sahifaga sig'adi.
4. Ctrl+Shift+8 ni yana bosib belgilarni yashiring.
5. Hali ham sig'masa: **Layout → Margins → Custom Margins** orqali pastki hoshiyani kichraytiring (masalan, 0.3 dyuym).

**Agar abzas belgisi yonida kvadrat nuqta bo'lsa**
1. Bo'sh abzasga o'ng tugma → **Paragraph Settings** (yoki Home tabidan Paragraph dialogi).
2. **Line and Page Breaks** tabida **Page break before** katagini olib tashlang.
**Klaviatura yorliqlari:** Windows: Ctrl+Shift+8; Mac: ⌘+8.
**Eslatmalar va cheklovlar:**
- Rasmiy manba 1 punktli shriftni "eng ishonchli usul" deb ataydi.
- Bo'sh sahifa oxirida bo'lim uzilishi turgan bo'lsa — keyingi mavzuga qarang.
**Versiya farqlari:** Word for Microsoft 365, Microsoft 365 for Mac, Word 2024, Word 2024 for Mac.
**Manba:** https://support.microsoft.com/en-us/word/remove-blank-page-section-break

### Ortiqcha sahifa va bo'lim uzilishlarini topish va o'chirish (Remove page or section breaks)
**Nima:** Simptom: hujjat o'rtasida yoki oxirida bo'sh sahifa, matn sababsiz yangi sahifadan boshlanadi. Sabab: qo'lda qo'yilgan **Page Break** yoki **Next Page / Odd Page / Even Page** turidagi bo'lim uzilishi. Bo'lim uzilishini o'chirish formatni buzishi mumkin, chunki uzilish o'zidan OLDINGI bo'lim formatini saqlaydi.
**Qayerda:** **Home → Show/Hide ¶**; **View → Draft**; **Layout → Breaks**.
**Qadamlar:**
**Qo'lda sahifa uzilishini o'chirish**
1. Ctrl+Shift+8 (Mac: ⌘+8) bilan belgilarni ko'rsating.
2. **Page Break** yozuvli chiziqni belgilab, Delete bosing.

**Hujjat oxiridagi bo'lim uzilishi bo'sh sahifa bergan bo'lsa**
1. Kursorni bo'lim uzilishidan bevosita oldinga qo'ying.
2. Delete bosing.

**Hujjat o'rtasidagi bo'lim uzilishi (o'chirmasdan tuzatish)**
1. Bo'lim uzilishini belgilang.
2. **Layout → Breaks** ro'yxatidan **Continuous** ni tanlang (yangi sahifa hosil qilmaydigan tur).
3. **OK**.

**Bo'lim uzilishlarini tezroq topish**
1. **View → Draft** ko'rinishiga o'ting — uzilishlar aniq ko'rinadi.
**Klaviatura yorliqlari:** Windows: Ctrl+Shift+8; Mac: ⌘+8.
**Eslatmalar va cheklovlar:**
- Bo'lim uzilishi o'chirilganda oldingi va keyingi matn bitta bo'limga birlashadi va IKKINCHI (uzilishdan keyingi) bo'lim formatini oladi: hoshiyalar, ustunlar, kolontitullar, sahifa raqamlash.
- Hujjatdagi oxirgi abzas belgisi oxirgi bo'limning (bo'limlar bo'lmasa — butun hujjatning) sahifa formatini saqlaydi.
- **Odd Page**/**Even Page** uzilishlari keyingi toq/juft sahifadan boshlagani uchun oraliqda bo'sh sahifa hosil qilishi mumkin (masalan, 3-sahifa oxiridagi Odd Page keyingi bo'limni 5-sahifadan boshlaydi).
**Versiya farqlari:** "Remove a blank page..." — Microsoft 365, 365 for Mac, 2024, 2024 for Mac. Bo'lim uzilishi mexanikasi tavsifi ("Insert, delete, or change a section break") sahifasi Word 2016 for Mac / Word for Mac 2011 uchun belgilangan.
**Manba:** https://support.microsoft.com/en-us/word/remove-blank-page-section-break ; https://support.microsoft.com/en-us/word/insert-delete-or-change-a-section-break

### Butun sahifani tanlab o'chirish (Delete a page)
**Nima:** Simptom: hujjat o'rtasidagi keraksiz sahifani (matn, rasm yoki bo'sh abzaslar bilan) olib tashlash kerak. Word'da "sahifani o'chirish" buyrug'i yo'q — sahifadagi tarkib tanlanib o'chiriladi.
**Qayerda:** **Find and Replace → Go To** oynasi.
**Qadamlar:**
1. O'chiriladigan sahifaning istalgan joyiga bosing.
2. Ctrl+G (Mac: Option+⌘+G) bosing.
3. **Enter page number** maydoniga `\page` yozib Enter bosing — shu sahifadagi barcha tarkib tanlanadi.
4. **Close** ni bosing.
5. Tanlov to'g'riligini tekshirib, Delete bosing.
**Klaviatura yorliqlari:** Windows: Ctrl+G; Mac: Option+⌘+G.
**Eslatmalar va cheklovlar:**
- Oxirgi bo'sh sahifa bu usul bilan o'chmasa, sabab yakuniy abzas yoki uzilishdir (yuqoridagi ikki mavzu).
**Versiya farqlari:** Word for Microsoft 365, 365 for Mac, Word 2024, 2024 for Mac.
**Manba:** https://support.microsoft.com/en-us/word/delete-a-page-in-word

## Modul: Kolontitul va bo'limlar

### Kolontitul keyingi bo'limda ham takrorlanadi yoki o'zgartirsam hammasi o'zgaradi (Link to Previous)
**Nima:** Simptom: bir bo'limdagi kolontitul/sahifa raqamini o'zgartirsangiz, boshqa bo'limlarda ham o'zgaradi; yoki bob uchun alohida kolontitul qilib bo'lmaydi. Sabab: sukut bo'yicha bo'limlar kolontitullari bir-biriga bog'langan — **Link to Previous** joriy kolontitulni oldingi bo'limdagi xuddi shu turdagi kolontitulga ulaydi.
**Qayerda:** kolontitulga ikki marta bosing → **Header & Footer** tabi → **Link to Previous**; bo'lim uzilishi: **Layout → Breaks → Next Page**.
**Qadamlar:**
1. Yangi kolontitul boshlanishi kerak bo'lgan joyga **Layout → Breaks → Next Page** bilan bo'lim uzilishi qo'ying.
2. Uzilishlarni ko'rish uchun **Home → Show/Hide ¶** ni yoqing.
3. Yangi bo'limning birinchi sahifasidagi kolontitulga ikki marta bosing.
4. **Link to Previous** ni bosib o'chiring (bog'lanishni uzing).
5. Yuqori va pastki kolontitul alohida bog'lanadi — ikkalasi uchun ham alohida o'chiring.
6. Har bir bo'limni kerakli tarzda formatlang.
7. **Close Header and Footer** yoki Esc.
**Klaviatura yorliqlari:** Esc — kolontituldan chiqish; qolganlari manbada ko'rsatilmagan.
**Eslatmalar va cheklovlar:**
- **Link to Previous** xira (bosilmaydigan) bo'lsa — bo'lim uzilishi yaratilmagan; uzilish borligini tekshiring.
- **Different First Page** yoki **Different Odd & Even Pages** yoqilgan bo'lsa, har bir kolontitul turi (birinchi sahifa, toq, juft) oldingi bo'limdagi O'Z turiga alohida bog'lanadi — har biri uchun alohida uzish kerak.
- Bog'lanish uzilgach, masalan, 1-bobning birinchi sahifasi 1-1, 3-bobniki 3-1 kabi raqamlanishi mumkin.
**Versiya farqlari:** Word for Microsoft 365, 2024, 2021, 2019, 2016.
**Manba:** https://support.microsoft.com/en-us/word/link-to-previous ; https://support.microsoft.com/en-us/word/configure-headers-and-footers-for-different-sections-of-a-word-document

## Modul: Jadval muammolari

### Jadval sarlavha qatori keyingi sahifalarda takrorlanmaydi (Repeat Header Rows)
**Nima:** Simptom: uzun jadval bir necha sahifaga cho'zilgan, lekin ustun sarlavhalari faqat birinchi sahifada. Sabab: sarlavha qatori "takrorlanadigan" deb belgilanmagan, yoki jadval ichiga qo'lda sahifa uzilishi qo'yilgan, yoki ko'rinish Print Layout emas.
**Qayerda:** **Table Layout → Data → Repeat Header Rows**; yoki o'ng tugma → **Table Properties → Row → Repeat as header row at the top of each page**.
**Qadamlar:**
**1-usul**
1. Takrorlanishi kerak bo'lgan sarlavha qator(lar)ini belgilang — tanlov jadvalning BIRINCHI qatorini o'z ichiga olishi shart.
2. **Table Layout** tabida **Data** guruhidan **Repeat Header Rows** ni bosing.

**2-usul**
1. Takrorlanadigan qatorga o'ng tugma → **Table Properties**.
2. **Row** tabida **Repeat as header row at the top of each page** katagini belgilang.
3. **OK**.
**Klaviatura yorliqlari:** manbada ko'rsatilmagan.
**Eslatmalar va cheklovlar:**
- Takrorlangan sarlavhalar faqat **Print Layout** ko'rinishida yoki chop etilganda ko'rinadi.
- Sarlavhani faqat birinchi sahifada tahrirlash mumkin; keyingi sahifalardagi nusxalar qulflangan va avtomatik o'zgaradi.
- Word sarlavhani faqat AVTOMATIK sahifa uzilishlarida takrorlaydi; jadval ichiga qo'lda sahifa uzilishi qo'yilsa — takrorlamaydi.
**Versiya farqlari:** Word for Microsoft 365, 2024, 2021, 2019, 2016.
**Manba:** https://support.microsoft.com/en-us/word/repeat-table-header-on-subsequent-pages

### Katakdagi matn kesilib qoladi, qator kengaymaydi (Row height: Exactly → At least)
**Nima:** Simptom: katakka yozilgan matnning bir qismi ko'rinmaydi, qator balandligi o'smaydi. Sabab: qator balandligi aniq (exact) qiymatga qotirilgan — bunda katak tarkibga qarab kengaymaydi.
**Qayerda:** o'ng tugma → **Table Properties → Row → Specify height → Row height is**.
**Qadamlar:**
1. Jadvalni tanlang (jadval ko'chirish tutqichini — move handle — bosing).
2. Jadvalga o'ng tugma → **Table Properties** → **Row** tabi.
3. **Specify height** katagini belgilang.
4. **Row height is** ro'yxatidan **At least** ni tanlang.
5. **OK**.
6. Matn ko'rinishi uchun tanlangan jadvalga o'ng tugma → **Distribute Rows Evenly**.
**Klaviatura yorliqlari:** manbada ko'rsatilmagan.
**Eslatmalar va cheklovlar:**
- Odatda Word katakdagi matnni avtomatik o'raydi; muammo faqat aniq balandlik berilganda chiqadi.
**Versiya farqlari:** Word for Microsoft 365, 2024, 2021 (Windows); Mac va Web'da qadamlar farq qilishi mumkin deb yozilgan.
**Manba:** https://support.microsoft.com/en-us/word/set-table-cells-to-expand-with-contents-in-word

### Jadval sahifadan chiqib ketgan yoki ustunlar o'z-o'zidan kengayadi (AutoFit, Preferred width)
**Nima:** Simptom: jadval o'ng hoshiyadan tashqariga chiqadi, yoki matn yozganda ustun kengligi o'zgarib ketadi. Sabab: jadval kengligi sahifaga moslanmagan yoki **AutoFit** tarkibga qarab ustunlarni o'zgartirmoqda.
**Qayerda:** **Table Layout → Cell Size → AutoFit**; **Table Properties → Table → Preferred width**.
**Qadamlar:**
**Jadvalni sahifa kengligiga sig'dirish**
1. Jadvalni tanlang.
2. **Table Layout → Cell Size → AutoFit → AutoFit Window** (jadval kengligi avtomatik moslanadi).

**Ustunlarni tarkibga moslash**
1. Jadvalni tanlang → **AutoFit → AutoFit Contents**.

**Ustunlar "o'ynab ketmasligi" uchun AutoFit'ni o'chirish**
1. Jadvalni tanlang → **AutoFit → Fixed Column Width**.

**Aniq kenglik berish**
1. Jadvalga o'ng tugma → **Table Properties → Table** tabi.
2. **Size** ostida **Preferred width** ni belgilab qiymat kiriting; **Measure in** da dyuym yoki sahifa foizini (percent) tanlang.
3. **Alignment** da Left/Center/Right; Left tanlansa **Indent from Left** bilan chekinish berish mumkin.

**Ustun/qatorlarni tenglashtirish**
1. Ustun yoki qatorlarni belgilang (Ctrl bilan yonma-yon bo'lmaganlarini ham).
2. **Table Layout → Cell Size → Distribute Columns** yoki **Distribute Rows**.

**Butun jadvalni qo'lda o'lchamlash**
1. Kursorni jadval ustida ushlab, pastki burchakdagi o'lcham tutqichi (resize handle) chiqishini kuting.
2. Ikki boshli strelka paydo bo'lgach, kerakli o'lchamgacha torting.
**Klaviatura yorliqlari:** chizg'ichda marker tortayotganda Alt bosib tursangiz, aniq o'lcham ko'rinadi.
**Eslatmalar va cheklovlar:**
- Qator balandligi qo'lda o'zgartirilmaguncha tarkibga avtomatik moslashadi.
- **Table Properties → Table → Text wrapping**: **Around** — atrofdagi matn jadvalni o'rab o'tadi (aniqroq sozlash: **Positioning**); **None** — o'rash yo'q. Jadval kutilmagan joyga "suzib" ketgan bo'lsa shu parametrni tekshiring (bu xulosa parametr tavsifidan kelib chiqadi; alohida troubleshoot maqolasi topilmadi).
**Versiya farqlari:** Word (va Outlook) for Microsoft 365, 2024, 2021, 2019, 2016.
**Manba:** https://support.microsoft.com/en-us/word/resize-a-table-column-or-row ; https://support.microsoft.com/en-us/office/security-privacy/set-or-change-table-properties

### Katak ichidagi ortiqcha bo'shliq (Cell margins, cell spacing)
**Nima:** Simptom: katakdagi matn atrofida juda katta (yoki juda kichik) bo'shliq; kataklar orasida oraliq bor. Sabab: jadvalning katak hoshiyalari (cell margins) yoki kataklararo oraliq (cell spacing) o'zgartirilgan.
**Qayerda:** **Table Layout → Alignment → Cell Margins** → **Table Options** dialogi; yoki **Table Properties → Table → Options**, bitta katak uchun **Table Properties → Cell → Options**.
**Qadamlar:**
1. Jadvalni tanlang.
2. **Table Layout → Alignment → Cell Margins** ni bosing.
3. **Default cell margins** ostida **Top**, **Bottom**, **Left**, **Right** qiymatlarini kiriting.
4. Kataklar orasidagi oraliq uchun **Default cell spacing** ostida **Allow spacing between cells** katagini belgilang/olib tashlang va qiymat kiriting.
**Klaviatura yorliqlari:** manbada ko'rsatilmagan.
**Eslatmalar va cheklovlar:**
- Cell margins — katak ICHIDAGI bo'shliq; cell spacing — kataklar ORASIDAGI bo'shliq.
- Sozlama faqat faol jadvalga tegishli; yangi jadvallar asl standart qiymatlarni oladi.
- Katakdagi bo'shliq abzas oralig'i (Before/After) yoki qator balandligidan ham bo'lishi mumkin — "Qator va abzas oralig'i" mavzusiga qarang.
**Versiya farqlari:** Word for Microsoft 365, 2024, 2021, 2019, 2016.
**Manba:** https://support.microsoft.com/en-us/word/resize-a-table-column-or-row ; https://support.microsoft.com/en-us/office/security-privacy/set-or-change-table-properties

### Qator sahifalar orasida bo'linib ketadi (Table Properties → Row options)
**Nima:** Simptom: bitta jadval qatori sahifa oxirida ikkiga bo'linib, yarmi keyingi sahifaga o'tadi. Sabab: qator uchun sahifalararo bo'linishga ruxsat berilgan.
**Qayerda:** o'ng tugma → **Table Properties → Row → Options**.
**Qadamlar:**
1. Qatorga bosing yoki kerakli qatorlarni belgilang.
2. O'ng tugma → **Table Properties** → **Row** tabi.
3. **Options** ostida qatorning sahifalar orasida bo'linishi parametrini (rasmiy matnda: "options for breaking rows across pages") o'zgartiring.
4. **Previous Row** / **Next Row** tugmalari bilan dialogdan chiqmasdan boshqa qatorlarga o'ting.
**Klaviatura yorliqlari:** manbada ko'rsatilmagan.
**Eslatmalar va cheklovlar:**
- Ochilgan rasmiy sahifada katak nomi so'zma-so'z ("Allow row to break across pages") keltirilmagan — faqat "qatorlarni sahifalar orasida bo'lish parametrlari" Row tabining Options qismida ekani aytilgan. Katakning aniq nomi rasmiy manbada tasdiqlanmadi.
**Versiya farqlari:** Word for Microsoft 365, 2021, 2019, 2016.
**Manba:** https://support.microsoft.com/en-us/office/security-privacy/set-or-change-table-properties

