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


## Modul: Rasm va obyektlar bilan muammolar

### Rasm joyidan siljimaydi yoki guruhlanmaydi (Picture won't move / group)
**Nima:** Kiritilgan rasm odatda "In line with text" rejimida bo'ladi: u matn belgisi kabi turadi, erkin siljimaydi va boshqa obyektlar bilan guruhlanmaydi.
**Qayerda:** Rasmni tanlang → **Layout Options** belgisi (rasm yonida).
**Qadamlar:**
1. Rasmni tanlang.
2. **Layout Options** belgisini bosing.
3. **With Text Wrapping** ostidan **In Line with Text** dan boshqa variantni tanlang (Square, Tight, Through, Top and Bottom) yoki Behind/In Front of Text.
4. Rasm matn bilan birga siljisin desangiz: **Square** → **Move with text**. Sahifada qotib tursin desangiz: **In Front of Text** → **Fix position on page**.
**Klaviatura yorliqlari:** Windows: Ctrl + strelka (rasmni juda oz siljitish); Ctrl bosib bir necha obyektni tanlash. Mac: manbada ko'rsatilmagan.
**Eslatmalar va cheklovlar:**
- Rasmni tanlay olmasangiz, u boshqa obyekt (masalan matn bloki) ortida: Home → Select → **Selection Pane** orqali tanlang.
- Bir necha obyektni guruhlash: birinchisini tanlab, Ctrl bilan qolganlarini tanlang → o'ng tugma → **Group** → Group.
- Aniq joylashtirish uchun **Layout** oynasi: Layout Options → See more — hoshiya/ustunga nisbatan tekislash, dyuymdagi absolyut yoki foizdagi nisbiy o'rin.
**Versiya farqlari:** Windows va Web bo'limlari mavjud.
**Manba:** https://support.microsoft.com/en-us/word/wrap-text-and-move-pictures-in-word

### Yangi rasmlar doim "matn ichida" tushadi (Default text wrapping)
**Nima:** Word har yangi kiritilgan yoki qo'yilgan rasmga sukut bo'yicha "In line with text" beradi. Buni o'zgartirish mumkin.
**Qayerda:** File → Options → Advanced → Cut, copy, and paste.
**Qadamlar:**
1. File → Options → **Advanced**.
2. **Cut, copy, and paste** bo'limida **Insert/paste pictures as:** ro'yxatidan kerakli o'rash uslubini tanlang.
3. OK.
**Klaviatura yorliqlari:** manbada ko'rsatilmagan.
**Eslatmalar va cheklovlar:**
- Faqat keyin kiritiladigan rasmlarga ta'sir qiladi (manbada ravshan aytilmagan, lekin sozlama "yangi rasm"ga oid).
**Versiya farqlari:** manbada ko'rsatilmagan.
**Manba:** https://support.microsoft.com/en-us/word/change-default-text-wrap-setting-for-images

## Modul: Fayl va dastur holati

### Hujjat sarlavhasida "Compatibility Mode" (Compatibility Mode, Convert)
**Nima:** Yangi Word'da eski versiya (masalan 2007/2010) yaratgan hujjat ochilsa, sarlavhada Compatibility Mode yoziladi: yangi funksiyalar vaqtincha o'chadi, tartib saqlanadi, eski Word egalari ham tahrirlay oladi.
**Qayerda:** File → Info → Check for Issues → Check Compatibility; File → Info → Convert.
**Qadamlar:**

**Qaysi rejim ekanini bilish**
1. File → Info.
2. **Inspect Document** → **Check for Issues** → **Check Compatibility**.
3. **Select versions to show** — belgi hujjat turgan rejim yonida chiqadi.

**Yangi formatga o'tkazish**
1. File tabini oching; **Convert** buyrug'ini tanlang (nusxasiz yoki nusxa saqlab konvertatsiya variantlari bor — sahifaning davomi shu yerda to'liq o'qilmadi).
**Klaviatura yorliqlari:** manbada ko'rsatilmagan.
**Eslatmalar va cheklovlar:**
- Rejimlar: Word 2013–2016 mode, Word 2013 mode, Word 2010 Compatibility Mode, Word 2007 Compatibility Mode.
- Word 2013 hujjati Word 2016'da ochilsa, Compatibility Mode ko'rinmaydi (ular allaqachon mos).
- Convert yangi funksiyalarni ochadi, lekin eski Word'dagi hamkasblaringiz hujjatning yangi qismlarini tahrirlay olmasligi mumkin.
- Sahifa Word 2016 uchun yozilgan; boshqa versiyalardagi nomlar farq qilishi mumkin.
**Versiya farqlari:** Word 2016 misolida yozilgan.
**Manba:** https://support.microsoft.com/en-us/word/converting-documents-to-a-newer-format

### Hujjatni tahrirlab bo'lmaydi: Viewing/Reviewing/Editing (Document modes)
**Nima:** Windows va Mac'dagi Word'da hujjat uch rejimda ochilishi mumkin: Viewing (faqat o'qish), Reviewing (izoh va taklif) va Editing (to'liq tahrir). Viewing hammaga doim ochiq; qolganlari ruxsat talab qiladi.
**Qayerda:** Lenta o'ng yuqorida, **Share** tugmasi yonidagi rejim tanlash tugmasi.
**Qadamlar:**
1. Ochilgan hujjatda rejim tugmasini toping (nomi hozirgi rejimni ko'rsatadi).
2. Menyuni oching; ruxsat etilgan rejimni tanlang: Editing, Reviewing yoki Viewing.
3. Tugma nomi o'zgarganini tekshiring.
**Klaviatura yorliqlari:** manbada ko'rsatilmagan.
**Eslatmalar va cheklovlar:**
- **Viewing:** faqat o'qish, tahrir yo'q (tasodifan yozib yubormaslik uchun).
- **Reviewing:** izoh va tahrir taklifi; avtomatik **Track Changes — Just Mine** yoqiladi.
- **Editing:** faqat ruxsat berilgan bo'lsa; qolgan ikki rejim ham mavjud bo'ladi.
- Tahrir tugmasi bo'lmasa — sizda tahrir ruxsati yo'q yoki fayl boshqa sabab bilan bloklangan (boshqa sabablar bu sahifada yo'q).
**Versiya farqlari:** Word for Windows va Mac.
**Manba:** https://support.microsoft.com/en-us/word/document-modes-in-word

### Word ishga tushmayapti yoki qotib qolyapti: Safe Mode (Office Safe Mode)
**Nima:** Safe Mode — Word'ni add-in va kengaytmalarsiz ishga tushirish; ilova qulayotganda faylni ochish yoki xato sababchisi add-in'ni aniqlash uchun.
**Qayerda:** Ctrl bosib ochish yoki Run oynasida `winword /safe`.
**Qadamlar:**

**Ctrl usuli**
1. Word yorlig'ini toping.
2. **Ctrl** ni bosib turib yorliqni ikki marta bosing.
3. "Safe Mode'da ochilsinmi" oynasida **Yes**.

**/safe usuli**
1. Windows tugmasi + R (yoki Start ustida o'ng tugma → Run).
2. `winword /safe` yozing, OK. (Excel: `excel /safe`; PowerPoint: `powerpnt /safe`; Outlook: `outlook /safe`.)
**Klaviatura yorliqlari:** Windows: Win+R (Run); Ctrl (yorliqni ochayotganda bosib turish).
**Eslatmalar va cheklovlar:**
- Safe Mode'dan chiqish: dasturni yopib qayta oching — muammo bo'lmasa oddiy rejimda ochiladi.
- Safe Mode'da ham ocholmasangiz yoki muammo takrorlansa, sahifa Office'ni ta'mirlashni (repair) tavsiya etadi (batafsil ochilgan qismda kesilgan).
- Add-in sababchi ekanini aniqlash: bir-bir o'chirib ko'rish (e3'dagi COM add-ins mavzusiga qarang).
**Versiya farqlari:** Windows PC uchun (Mac uchun emas).
**Manba:** https://support.microsoft.com/en-us/office/lifecycle/open-office-apps-in-safe-mode-on-a-windows-pc

## Modul: Xatoni topish tartibi (umumlashtirma)

### Muammo ko'rinishidan tuzatish yo'lini topish jadvali (Troubleshooting map)
**Nima:** Bu mavzu rasmiy sahifa emas, balki shu qism (e4) hamda c3 mavzulari asosida tuzilgan o'quv xaritasi: belgidan qaysi mavzuga o'tishni ko'rsatadi. Yangi fakt kiritilmaydi.
**Qayerda:** Shu faylning boshqa mavzulari; c3 (tiklash).
**Qadamlar:**
1. Avval **Show/Hide ¶** ni yoqing — ko'rinmas belgilar (bo'sh abzas, uzilish) ko'rinadi (e4: Diagnostika vositalari).
2. Ortiqcha bo'sh sahifa/uzilish → "Sahifa va bo'lim uzilishlari" mavzulari.
3. Kolontitul "o'zgarmayapti/hammasiga o'zgarib ketdi" → Link to Previous mavzusi.
4. Jadval buzilishi → "Jadval muammolari" mavzulari.
5. Rasm siljimasa → "Rasm joyidan siljimaydi" mavzusi.
6. Sarlavhada Compatibility Mode → Convert mavzusi.
7. Tahrir qilib bo'lmasa → Document modes mavzusi.
8. Word qotib/qulab qolsa → Safe Mode; fayl ochilmasa → c3: Open and Repair; saqlanmay qolsa → c3: Document Recovery.
**Klaviatura yorliqlari:** yuqoridagi mavzularga qarang.
**Eslatmalar va cheklovlar:**
- Bu xarita rasmiy manbaga tayanmaydi; faqat yo'naltiruvchi.
**Versiya farqlari:** yuqoridagi mavzularga qarang.
**Manba:** manbada yo'q (shu fayl va c3 mavzulariga yo'naltiruvchi o'z umumlashtirmamiz)

## Modul: Maydonlar, mundarija va til

### Maydonlar yangilanmayapti (Update fields, F9)
**Nima:** Mundarija, sahifa raqami, o'zaro havola (cross-reference), xatcho'p va jadval formulalari kabi maydonlar ba'zan qo'lda yangilanishi kerak.
**Qayerda:** Maydon ustida o'ng tugma → **Update Field**; butun hujjat uchun Ctrl+A, F9.
**Qadamlar:**

**Bitta maydon**
1. Maydon (mundarija, sahifa raqami, havola) ustida o'ng tugma → **Update Field**.
2. Mundarija bo'lsa, **Update Table of Contents** oynasida: **Update page numbers only** (faqat raqamlar; yangi bo'limlar qo'shilmaydi) yoki **Update entire table** (yangi sarlavhalar ham kiradi).

**Hammasi**
1. Ctrl+A, so'ng F9.
2. Jadvallarda formula/maydon bo'lsa, har bir jadvalni alohida tanlab F9 bosing.

**Maydonlarni ko'rinadigan qilish**
1. File → Options → Advanced → Show document content → **Field shading** → **Always** (maydonlar kulrang fonda).

**Chop etishdan oldin avtomatik yangilash**
1. File → Options → Display → Printing options → **Update fields before printing**.
**Klaviatura yorliqlari:** Windows: Ctrl+A, F9. Mac: manbada ko'rsatilmagan.
**Eslatmalar va cheklovlar:**
- Maydon yangilanmasa, sabab: u ishora qilgan element endi yo'q, yoki havola/xatcho'p buzilgan (sahifada shunday deyilgan; davomi o'qilmadi).
**Versiya farqlari:** manbada ko'rsatilmagan.
**Manba:** https://support.microsoft.com/en-us/word/update-fields

### Mundarijada sarlavha yo'q (Table of contents missing entries)
**Nima:** Mundarija sarlavhalardan avtomatik tuziladi; yetishmayotgan qatorlarning odatiy sababi — sarlavha Heading uslubida emasligi.
**Qayerda:** Home → Styles; References → Table of Contents / Update Table.
**Qadamlar:**
1. Mundarijada bo'lishi kerak sarlavha matnini tanlang.
2. Home → Styles → mos Heading uslubini qo'llang.
3. References → **Update Table** → **Update entire table** → OK.
4. Yangi mundarija: kursorni qo'ying → References → **Table of Contents** → avtomatik uslub. O'zgarishdan keyin mundarija ustida o'ng tugma → **Update Field**.
**Klaviatura yorliqlari:** manbada ko'rsatilmagan.
**Eslatmalar va cheklovlar:**
- Mundarijadan oldin yoki keyin Heading uslublari qo'llanishi shart.
**Versiya farqlari:** Windows, macOS va Web bo'limlari bor.
**Manba:** https://support.microsoft.com/en-us/office/insert-a-table-of-contents-882e8564-0edb-435e-84b5-1d8552ccf0c0

### Imlo xato belgilanadi yoki til noto'g'ri (Proofing language)
**Nima:** To'g'ri yozilgan so'z xato ko'rsatilsa yoki xato so'z belgilanmasa, odatda matnga noto'g'ri til biriktirilgan.
**Qayerda:** Review → Language → Language preferences / Mark selected text as.
**Qadamlar:**

**Tilni qo'shish**
1. Review → Language → **Language preferences**.
2. Til o'rnatilgan, lekin qo'shilmagan bo'lsa — nomi yonidagi **Proofing available** ni bosing; o'rnatilmagan bo'lsa **Add a language** → tilni tanlang → **Get proofing tools** → Add.
3. Standart qilish: **Preferred language** → OK.

**Muammo bo'lsa tekshiring**
1. Kerakli til yoqilganmi; matnga to'g'ri til qo'llanganmi; to'g'ri lug'at ishlatilyaptimi.
2. **Detect Language Automatically** belgilanganmi.
3. **Automatically switch keyboard to match language of surrounding text** belgilanganmi.
4. **Do not check spelling and grammar** belgisi olib tashlanganmi.
5. So'z tasodifan maxsus lug'atga (custom dictionary) qo'shib yuborilmaganmi.
**Klaviatura yorliqlari:** manbada ko'rsatilmagan.
**Eslatmalar va cheklovlar:**
- Til paketini qo'shishdan oldin u o'rnatilgan bo'lishi kerak ("Proofing installed" belgisi).
- Til ro'yxati o'zgarishi hisobingizdagi boshqa Microsoft mahsulotlariga ham ta'sir qiladi.
- Bir necha belgi boshqa tilda kerak bo'lsa, belgi/simvol qo'yish ishlatiladi.
**Versiya farqlari:** manbada ko'rsatilmagan.
**Manba:** https://support.microsoft.com/en-us/word/set-up-or-change-the-languages-used-to-check-spelling-and-grammar ; https://support.microsoft.com/en-us/word/troubleshoot-checking-spelling-and-grammar-in-multiple-languages

### Tilni avtomatik aniqlash (Detect language automatically)
**Nima:** Word va Outlook (Windows) yozilayotgan tilni aniqlab, o'sha til uchun imlo vositalarini yoqadi. Til o'rnatilmagan bo'lsa, bepul Language Accessory Pack kerak.
**Qayerda:** Review → Language.
**Qadamlar:**
1. Review → **Language** → **Set Proofing Language**.
2. **Mark selected text as** ro'yxatida qo'sh chiziqdan yuqoridagi tillarni ko'ring: Office faqat shularni avtomatik aniqlay oladi.
3. Tilingiz chiziqdan pastda bo'lsa, tahrir tilini (editing language) yoqing.
4. **Detect language automatically** ni belgilab OK.
**Klaviatura yorliqlari:** manbada ko'rsatilmagan.
**Eslatmalar va cheklovlar:**
- Mac Outlook'da bu parametr yo'q (sahifa Mac/Web/Office 2016 tablarini ham o'z ichiga oladi; shu yerda o'qilmadi).
**Versiya farqlari:** Newer versions, Office 2016, macOS, Web tablari.
**Manba:** https://support.microsoft.com/en-us/office/languages/turn-on-automatic-language-detection

## Modul: Tahrirlar va izlar

### Kuzatilgan tahrirlar hujjatda qolib ketgan (Accept or reject tracked changes)
**Nima:** Hujjatni yuborishdan oldin Track Changes izlarini qabul qilish yoki rad etish bilan olib tashlash kerak. "No Markup" ko'rinishi izlarni faqat vaqtincha yashiradi — hujjat keyingi safar ochilganda ular yana ko'rinadi.
**Qayerda:** Review → Tracking → Accept / Reject; Next / Previous.
**Qadamlar:**

**Birma-bir**
1. Hujjat boshiga bosing.
2. Review → Tracking → **Accept** yoki **Reject**; Word keyingi o'zgarishga o'tadi.
3. Hammasi ko'rib chiqilguncha takrorlang. Qabul/rad qilmasdan ko'rish uchun **Next/Previous**.

**Hammasi bir yo'la**
1. Review → Tracking → **Accept** ro'yxati → **Accept All Changes** yoki **Reject** ro'yxati → **Reject All Changes**.

**Yakuniy tekshiruv**
1. File → Info → **Check for Issues** → **Inspect Document** (Document Inspector): kuzatilgan o'zgarishlar va izohlar, yashirin matn, xossalardagi shaxsiy ismlar va boshqa ma'lumotni tekshiradi.
**Klaviatura yorliqlari:** manbada ko'rsatilmagan (Track Changes'ni yoqish yorlig'i Ctrl+Shift+E qidiruv xulosasida bor, ochilgan sahifada tasdiqlanmadi).
**Eslatmalar va cheklovlar:**
- Sahifada Windows, macOS, Web va iOS tablari bor; qadamlar Windows tabidan.
**Versiya farqlari:** manbada ko'rsatilmagan.
**Manba:** https://support.microsoft.com/en-us/word/accept-or-reject-tracked-changes-in-word

### Telefonda tahrir va izohlar (Track changes on iPad/iPhone)
**Nima:** iPad/iPhone'da ham o'zgarishlar va izohlarni ko'rish, qo'shish, qabul qilish mumkin; har muallif o'z rangida.
**Qayerda:** Edit belgisi → Review.
**Qadamlar:**
1. Edit belgisini bosing → **Review** → Track Changes yoniga surgichni suring (ko'rsatish/yashirish).
2. Ko'rinish: Review → **Display for Review**.
3. O'zgargan matnni bosing → review panelida strelkalar bilan oldingi/keyingisiga o'ting; **Accept/Reject** tugmalari.
4. Izoh: qo'sh bosing → **New Comment**; o'qish — belgilangan matnni bosing; **Reply**, **Delete**.
**Klaviatura yorliqlari:** yo'q.
**Eslatmalar va cheklovlar:**
- Yangi/o'zgargan matn tagiga chiziladi, o'chirilgani chizib tashlanadi.
**Versiya farqlari:** iPad/iPhone.
**Manba:** https://support.microsoft.com/en-us/word/track-changes-and-view-add-or-edit-comments

## Modul: Ro'yxat, format va yashirin narsalar

### Raqamlangan ro'yxatda raqamni o'zgartirish yoki 1 dan qayta boshlash (Set Numbering Value, Restart at 1)
**Nima:** Ro'yxat raqamlari noto'g'ri davom etsa (masalan, yangi bo'lim 7 dan boshlansa), buyruq orqali raqamni qo'lda belgilash yoki ro'yxatni 1 dan qayta boshlash mumkin. Raqamni klaviaturadan o'zingiz yozib o'zgartirmang.
**Qayerda:** Ro'yxat raqamiga o'ng tugma → Set Numbering Value / Restart at 1.
**Qadamlar:**

**Raqamni o'zgartirish**
1. Ro'yxatdagi raqamlarni ikki marta bosing (matn tanlanmaydi, raqamlar belgilanadi).
2. O'zgartirmoqchi bo'lgan raqamga o'ng tugmani bosing.
3. **Set Numbering Value** ni tanlang.
4. **Set value to:** maydonida strelkalar bilan kerakli qiymatni qo'ying.

**1 dan qayta boshlash**
1. Raqamlarni ikki marta bosing.
2. Yangi ro'yxat boshlanadigan raqamga o'ng tugma bosing.
3. **Restart at 1** ni tanlang.
**Klaviatura yorliqlari:** manbada ko'rsatilmagan.
**Eslatmalar va cheklovlar:**
- Manba maslahati: raqamlarni qo'lda yozib o'zgartirmang; Word nima qilganingizni "yo'qotib qo'ysa", keyingi ro'yxat o'zgarishlarida muammo chiqadi.
**Versiya farqlari:** Microsoft 365, Word 2024, 2021, 2019, 2016 (sahifaning "Applies To" qismi).
**Manba:** https://support.microsoft.com/en-us/word/change-the-numbering-in-a-numbered-list

### Barcha formatni tozalash (Clear All Formatting)
**Nima:** Tanlangan matndan qo'lda berilgan format (qalin, tagiga chizish, kursiv, rang, yuqori/pastki indeks va h.k.) olib tashlanadi va matn sukut bo'yicha ko'rinishga qaytadi. Boshqa joydan nusxalangan "begona" format bilan kurashishda foydali.
**Qayerda:** Home → Font → **Clear All Formatting**.
**Qadamlar:**
1. Standart ko'rinishga qaytarmoqchi bo'lgan matnni belgilang.
2. Home → Font guruhida **Clear All Formatting** tugmasini bosing.
**Klaviatura yorliqlari:** bu sahifada ko'rsatilmagan.
**Eslatmalar va cheklovlar:**
- Amal faqat siz qo'shgan yoki o'zgartirgan formatga ta'sir qiladi; o'zgartirilmagan sukut bo'yicha sahifa maketi uslublariga (masalan, slayd sarlavhalari yoki markerlar) tegmaydi.
- Bu formatni tozalash; oxirgi amalni bekor qilish (Undo) boshqa narsa.
- Veb versiyada tugma "Clear Formatting" deb ataladi va shrift sozlamalari yonida turadi; ekran kichik bo'lsa More (...) ichida bo'lishi mumkin.
**Versiya farqlari:** Word 365 (Windows, Mac, Web), 2024, 2021, 2019 (Windows va Mac), 2016.
**Manba:** https://support.microsoft.com/en-us/office/clear-all-text-formatting-c094c4da-7f09-4cea-9a8d-c166949c9c80

### Yashirin matn: ko'rsatish va chop etish (Hidden text)
**Nima:** Shrift effekti sifatida "Hidden" berilgan matn ekranda ko'rinmaydi, lekin hujjatda turadi. Uni topish va nazorat qilish uchun ekran va chop etish parametrlari bor.
**Qayerda:** File → Options → Display.
**Qadamlar:**

**Ekranda ko'rsatish**
1. File → Options → Display.
2. "Always show these formatting marks on the screen" bo'limida **Hidden text** ni belgilang: yashirin matn tagiga nuqtali chiziq bilan ko'rinadi.

**Chop etish**
1. Xuddi shu oynada "Printing options" bo'limida **Print hidden text** ni belgilang: yashirin matn chop etiladi (nuqtali chiziqsiz). Belgilanmasa, chop etilmaydi.

**Qidirib topish**
1. Document Inspector (alohida mavzu) → **Hidden Text** inspektori yashirin matnni topadi.
**Klaviatura yorliqlari:** manbada ko'rsatilmagan.
**Eslatmalar va cheklovlar:**
- Document Inspector faqat shrift effekti sifatida yashirilgan matnni topadi; oq fonda oq rangli matn kabi boshqa usullarni aniqlay olmaydi.
**Versiya farqlari:** Display sahifasi versiyani ko'rsatmaydi; Inspector sahifasi Word 365, 2021, 2019, 2016 ni ko'rsatadi.
**Manba:** https://support.microsoft.com/en-us/word/word-options-display ; https://support.microsoft.com/en-us/office/remove-hidden-data-and-personal-information-by-inspecting-documents-presentations-or-workbooks-356b7b5d-77af-44fe-a07f-9aa4d085966f

### Yuborishdan oldin yashirin ma'lumotni tekshirish (Document Inspector)
**Nima:** Document Inspector hujjatdagi izohlar, tahrir izlari, xossalardagi shaxsiy ma'lumot, kolontitul/watermark, yashirin matn, custom XML va ko'rinmas obyektlarni topib, o'chirishga yordam beradi. Hujjatni boshqalarga jo'natishdan oldin ishlatiladi.
**Qayerda:** File → Info → Check for Issues → Inspect Document.
**Qadamlar:**
1. Asl hujjatning NUSXASINI saqlang (File → Save As) — Inspector o'chirgan ma'lumotni qaytarib bo'lmasligi mumkin.
2. Nusxada File → Info → Check for Issues → **Inspect Document**.
3. Dialogda tekshirmoqchi bo'lgan turlarni belgilang → **Inspect**.
4. Natijada kerakli turlar yonidagi **Remove All** ni bosing.
5. **Reinspect** yoki **Close**.

**Word'dagi inspektorlar**
- Comments, Revisions, Versions, and Annotations: izohlar, tahrir izlari, versiyalar, siyoh yozuvlari.
- Document Properties and Personal Information: xossalar (Summary, Statistics, Custom), e-pochta sarlavhalari, routing slip, send-for-review ma'lumoti, server xossalari, boshqaruv siyosati, content type, databinding havolasi, foydalanuvchi nomi, shablon nomi.
- Headers, Footers, and Watermarks.
- Hidden Text.
- Custom XML Data.
- Invisible Content: ko'rinmas deb belgilangan obyektlar.
**Klaviatura yorliqlari:** manbada ko'rsatilmagan.
**Eslatmalar va cheklovlar:**
- O'chirilgan ma'lumotni Undo bilan tiklab bo'lmasligi mumkin.
- Boshqa obyekt tagida yashirin turgan obyektni Inspector topa olmaydi.
- .odt formatida saqlasangiz, har saqlashda Inspector'ni qayta ishga tushirish kerak.
- Faqat izohlarsiz chop etish kerak bo'lsa: File → Print → Print All Pages → Print Markup belgisini oling.
- Tashkilot qo'shimcha inspektor modullari qo'shgan bo'lishi mumkin.
**Versiya farqlari:** Word 365, 2021, 2019, 2016 (sahifa Excel, PowerPoint, Visio ni ham qamraydi).
**Manba:** https://support.microsoft.com/en-us/office/remove-hidden-data-and-personal-information-by-inspecting-documents-presentations-or-workbooks-356b7b5d-77af-44fe-a07f-9aa4d085966f

## Modul: Himoya va tahrirlash cheklovlari

### Himoyalangan hujjatni ochish: Stop Protection (Restrict Editing → Stop Protection)
**Nima:** Muallif Restrict Editing bilan hujjatni "faqat o'qish" qilib, ayrim qismlarni tahrirga ochishi mumkin. Cheklovni olib tashlash uchun parol yoki autentifikatsiyalangan egasi bo'lish kerak.
**Qayerda:** Review → Protect → Restrict Editing → Stop Protection.
**Qadamlar:**

**Cheklovni olib tashlash**
1. Review → Protect → **Restrict Editing**.
2. Panelda **Stop Protection**.
3. Parol so'ralsa, kiriting.

**Tahrirlash mumkin qismlarni topish**
1. Panelni oching → **Find Next Region I Can Edit** yoki **Show All Regions I Can Edit**.
2. Ruxsatsiz joyda yozsangiz, holat satrida "This modification is not allowed because the selection is locked." chiqadi.

**Himoyani o'rnatish (qisqacha)**
1. Restrict Editing → "Allow only this type of editing" → **No changes (Read only)**.
2. Tahrirga ochiladigan qismni tanlang (bir nechta uchun Ctrl) → Exceptions: **Everyone** yoki **More users**.
3. **Yes, Start Enforcing Protection** → parol yoki **User authentication**.
**Klaviatura yorliqlari:** manbada ko'rsatilmagan.
**Eslatmalar va cheklovlar:**
- Parol bo'lmasa, istalgan kishi Stop Protection bosib tahrirlay oladi.
- Parol unutilsa, Microsoft uni tiklab bera olmaydi.
- User authentication hujjatni shifrlaydi va bir vaqtda ishlashga yo'l qo'ymaydi; parol bilan esa bir vaqtda ishlash mumkin.
- Parol tavsiyasi: katta-kichik harf, raqam, belgi; 8+ belgi, yaxshisi 14+ belgili ibora.
**Versiya farqlari:** Microsoft 365, Word 2024, 2021, 2019, 2016.
**Manba:** https://support.microsoft.com/en-us/word/allow-changes-to-parts-of-a-protected-word-document

### Hujjat "faqat o'qish" yoki Protected View'da ochilsa (Enable editing, Always Open Read-Only)
**Nima:** Qabul qilingan yoki yuklab olingan hujjat Protected View'da "faqat ko'rish" rejimida ochilishi mumkin; ba'zi cheklovlar esa hujjat egasi yoki tashkilot tomonidan qo'yilgan bo'ladi.
**Qayerda:** File → Info → Protect Document; yuqori o'ng burchakdagi rejim ro'yxati.
**Qadamlar:**

**Windows**
1. File → Info → **Protect Document** → **Always Open Read-Only** belgisini olib tashlang.
2. Hali ham tahrirlanmasa, yuqori o'ngdagi ro'yxatdan **Viewing** yoki **Reviewing** o'rniga **Editing** ni tanlang.

**Web**
1. Yuqori o'ngdagi rejim menyusidan **Editing** ni tanlang.
2. Editing yo'q bo'lsa, tahrir ruxsatini so'rang yoki hujjatni Word desktop'da oching.
**Klaviatura yorliqlari:** manbada ko'rsatilmagan.
**Eslatmalar va cheklovlar:**
- Protected View'dan chiqa olmasangiz, muallif yoki administrator qoidasi to'sqinlik qilayotgan bo'lishi mumkin.
- "Always open read-only" faqat ochilish usulini boshqaradi; tahrir huquqi ulashish ruxsatlari va hujjat cheklovlariga bog'liq.
**Versiya farqlari:** Microsoft 365, Word for the web, 2024, 2021, 2019, 2016.
**Manba:** https://support.microsoft.com/en-us/word/enable-editing-in-your-document

### Fayl "tahrirlash uchun qulflangan" (Locked for editing, Marked as Final) — mobil qurilmada
**Nima:** Telefon/planshetda hujjat ochilganda "boshqa foydalanuvchi tahrirlayapti" xabari chiqib, faqat o'qishga ochilishi mumkin.
**Qayerda:** Mobil Word (iOS, Android) → fayl belgisi → nusxa yaratish.
**Qadamlar:**
1. Sababni aniqlang: (a) fayl ulashilgan va boshqa kishi tahrirlayapti; (b) ilova fonda shu fayl bilan ochiq; (c) fayl Marked as Final.
2. (a) uchun: kutib turing yoki nusxa yarating va o'zgarishlarni Track Changes bilan kiriting (keyin asl faylga ko'chirish oson bo'ladi).
3. Nusxa (iOS): faylni oching → fayl belgisini bosing → Name yoki Duplicate → yangi nom va joy → Save/Duplicate.
4. (b) uchun: ilovani va fon jarayonini yoping.
5. (c) uchun: mobilda Final belgisini olib bo'lmaydi — nusxa yarating (Microsoft 365 desktopda belgini o'chirish mumkin).
**Klaviatura yorliqlari:** yo'q.
**Eslatmalar va cheklovlar:**
- Parol bilan himoyalangan faylni parolsiz ochib bo'lmaydi; parolni aylanib o'tish yo'li yo'q.
- Android va boshqa platformalar uchun qadamlar sahifaning boshqa tablarida; ular shu yerda o'qilmadi.
**Versiya farqlari:** Word for iPad/iPhone/Android tablets/phones, Word Mobile.
**Manba:** https://support.microsoft.com/en-us/word/unlock-a-file-that-has-been-locked-for-editing

## Modul: Hujjat versiyalarini solishtirish

### Ikki versiyani solishtirish va birlashtirish (Compare, Combine Documents)
**Nima:** Ikki versiya orasidagi farqni tahrir izlari bilan ko'rish yoki ikkalasini bitta yangi hujjatga birlashtirish. Asl fayl o'zgarmaydi.
**Qayerda:** Review → Compare → Compare Documents / Combine Documents.
**Qadamlar:**

**Solishtirish**
1. Versiyalardan birini oching.
2. Review → **Compare** → **Compare Documents**.
3. **Original document** ro'yxatida asl hujjatni tanlang.
4. **Revised document** ro'yxatida ikkinchi versiyani toping → OK.
5. Natija: asl hujjatga asoslangan yangi nusxada o'zgarishlar tahrir belgilari bilan ko'rinadi.

**Birlashtirish**
1. Review → Compare → **Combine Documents**.
2. Original va Revised ni xuddi shunday tanlang → OK.
**Klaviatura yorliqlari:** manbada ko'rsatilmagan.
**Eslatmalar va cheklovlar:**
- Mac: solishtirish sozlamalari — Tools → Track Changes → Compare Documents.
- Ochilgan sahifa faqat Word 2019 for Mac uchun; Windows uchun alohida rasmiy sahifa topilmadi (OCHIQ SAVOLLAR).
**Versiya farqlari:** Word 2019 for Mac (sahifa "Applies To").
**Manba:** https://support.microsoft.com/en-us/word/compare-and-merge-two-versions-of-a-document

## REJA
| Modul | Mavzu | Qisqa tavsif | Manba |
|---|---|---|---|
| Diagnostika vositalari | Formatlash belgilarini ko'rsatish/yashirish (Show/Hide ¶) | Simptom: hujjatda "ko'rinmaydigan" narsa formatni buzyapti (ortiqcha bo'sh joy, bo'sh sahifa, matn siljishi), lekin sababi ko'rinmaydi | https://support.microsoft.com/en-us/word/show-or-hide-tab-marks-in-word |
| Diagnostika vositalari | Formatlash belgilarining ma'nosi (Formatting marks reference) | Simptom: ¶ yoqilgach ekranda nuqta, strelka va boshqa belgilar paydo bo'ladi — ularni "o'qiy olish" kerak | https://support.microsoft.com/en-us/word/word-options-display |
| Sahifa va bo'lim uzilishlari, bo'sh sahifalar | Hujjat oxiridagi keraksiz bo'sh sahifa (Remove a blank final page) | Simptom: hujjat oxirida o'chmaydigan bo'sh sahifa (ko'pincha sahifani to'ldirgan jadvaldan keyin) | https://support.microsoft.com/en-us/word/remove-blank-page-section-break |
| Sahifa va bo'lim uzilishlari, bo'sh sahifalar | Ortiqcha sahifa va bo'lim uzilishlarini topish va o'chirish (Remove page or section breaks) | Simptom: hujjat o'rtasida yoki oxirida bo'sh sahifa, matn sababsiz yangi sahifadan boshlanadi | https://support.microsoft.com/en-us/word/remove-blank-page-section-break |
| Sahifa va bo'lim uzilishlari, bo'sh sahifalar | Butun sahifani tanlab o'chirish (Delete a page) | Simptom: hujjat o'rtasidagi keraksiz sahifani (matn, rasm yoki bo'sh abzaslar bilan) olib tashlash kerak | https://support.microsoft.com/en-us/word/delete-a-page-in-word |
| Kolontitul va bo'limlar | Kolontitul keyingi bo'limda ham takrorlanadi yoki o'zgartirsam hammasi o'zgaradi (Link to Previous) | Simptom: bir bo'limdagi kolontitul/sahifa raqamini o'zgartirsangiz, boshqa bo'limlarda ham o'zgaradi; yoki bob uchun alohida kolontitul qili | https://support.microsoft.com/en-us/word/link-to-previous |
| Jadval muammolari | Jadval sarlavha qatori keyingi sahifalarda takrorlanmaydi (Repeat Header Rows) | Simptom: uzun jadval bir necha sahifaga cho'zilgan, lekin ustun sarlavhalari faqat birinchi sahifada | https://support.microsoft.com/en-us/word/repeat-table-header-on-subsequent-pages |
| Jadval muammolari | Katakdagi matn kesilib qoladi, qator kengaymaydi (Row height: Exactly → At least) | Simptom: katakka yozilgan matnning bir qismi ko'rinmaydi, qator balandligi o'smaydi | https://support.microsoft.com/en-us/word/set-table-cells-to-expand-with-contents-in-word |
| Jadval muammolari | Jadval sahifadan chiqib ketgan yoki ustunlar o'z-o'zidan kengayadi (AutoFit, Preferred width) | Simptom: jadval o'ng hoshiyadan tashqariga chiqadi, yoki matn yozganda ustun kengligi o'zgarib ketadi | https://support.microsoft.com/en-us/word/resize-a-table-column-or-row |
| Jadval muammolari | Katak ichidagi ortiqcha bo'shliq (Cell margins, cell spacing) | Simptom: katakdagi matn atrofida juda katta (yoki juda kichik) bo'shliq; kataklar orasida oraliq bor | https://support.microsoft.com/en-us/word/resize-a-table-column-or-row |
| Jadval muammolari | Qator sahifalar orasida bo'linib ketadi (Table Properties → Row options) | Simptom: bitta jadval qatori sahifa oxirida ikkiga bo'linib, yarmi keyingi sahifaga o'tadi | https://support.microsoft.com/en-us/office/security-privacy/set-or-change-table-properties |
| Rasm va obyektlar bilan muammolar | Rasm joyidan siljimaydi yoki guruhlanmaydi (Picture won't move / group) | Kiritilgan rasm odatda "In line with text" rejimida bo'ladi: u matn belgisi kabi turadi, erkin siljimaydi va boshqa obyektlar bilan guruhlan | https://support.microsoft.com/en-us/word/wrap-text-and-move-pictures-in-word |
| Rasm va obyektlar bilan muammolar | Yangi rasmlar doim "matn ichida" tushadi (Default text wrapping) | Word har yangi kiritilgan yoki qo'yilgan rasmga sukut bo'yicha "In line with text" beradi | https://support.microsoft.com/en-us/word/change-default-text-wrap-setting-for-images |
| Fayl va dastur holati | Hujjat sarlavhasida "Compatibility Mode" (Compatibility Mode, Convert) | Yangi Word'da eski versiya (masalan 2007/2010) yaratgan hujjat ochilsa, sarlavhada Compatibility Mode yoziladi: yangi funksiyalar vaqtincha  | https://support.microsoft.com/en-us/word/converting-documents-to-a-newer-format |
| Fayl va dastur holati | Hujjatni tahrirlab bo'lmaydi: Viewing/Reviewing/Editing (Document modes) | Windows va Mac'dagi Word'da hujjat uch rejimda ochilishi mumkin: Viewing (faqat o'qish), Reviewing (izoh va taklif) va Editing (to'liq tahri | https://support.microsoft.com/en-us/word/document-modes-in-word |
| Fayl va dastur holati | Word ishga tushmayapti yoki qotib qolyapti: Safe Mode (Office Safe Mode) | Safe Mode — Word'ni add-in va kengaytmalarsiz ishga tushirish; ilova qulayotganda faylni ochish yoki xato sababchisi add-in'ni aniqlash uchu | https://support.microsoft.com/en-us/office/lifecycle/open-office-apps-in-safe-mode-on-a-windows-pc |
| Xatoni topish tartibi (umumlashtirma) | Muammo ko'rinishidan tuzatish yo'lini topish jadvali (Troubleshooting map) | Bu mavzu rasmiy sahifa emas, balki shu qism (e4) hamda c3 mavzulari asosida tuzilgan o'quv xaritasi: belgidan qaysi mavzuga o'tishni ko'rsat | manbada yo'q |
| Maydonlar, mundarija va til | Maydonlar yangilanmayapti (Update fields, F9) | Mundarija, sahifa raqami, o'zaro havola (cross-reference), xatcho'p va jadval formulalari kabi maydonlar ba'zan qo'lda yangilanishi kerak. | https://support.microsoft.com/en-us/word/update-fields |
| Maydonlar, mundarija va til | Mundarijada sarlavha yo'q (Table of contents missing entries) | Mundarija sarlavhalardan avtomatik tuziladi; yetishmayotgan qatorlarning odatiy sababi — sarlavha Heading uslubida emasligi. | https://support.microsoft.com/en-us/office/insert-a-table-of-contents-882e8564-0edb-435e-84b5-1d8552ccf0c0 |
| Maydonlar, mundarija va til | Imlo xato belgilanadi yoki til noto'g'ri (Proofing language) | To'g'ri yozilgan so'z xato ko'rsatilsa yoki xato so'z belgilanmasa, odatda matnga noto'g'ri til biriktirilgan. | https://support.microsoft.com/en-us/word/set-up-or-change-the-languages-used-to-check-spelling-and-grammar |
| Maydonlar, mundarija va til | Tilni avtomatik aniqlash (Detect language automatically) | Word va Outlook (Windows) yozilayotgan tilni aniqlab, o'sha til uchun imlo vositalarini yoqadi | https://support.microsoft.com/en-us/office/languages/turn-on-automatic-language-detection |
| Tahrirlar va izlar | Kuzatilgan tahrirlar hujjatda qolib ketgan (Accept or reject tracked changes) | Hujjatni yuborishdan oldin Track Changes izlarini qabul qilish yoki rad etish bilan olib tashlash kerak | https://support.microsoft.com/en-us/word/accept-or-reject-tracked-changes-in-word |
| Tahrirlar va izlar | Telefonda tahrir va izohlar (Track changes on iPad/iPhone) | iPad/iPhone'da ham o'zgarishlar va izohlarni ko'rish, qo'shish, qabul qilish mumkin; har muallif o'z rangida. | https://support.microsoft.com/en-us/word/track-changes-and-view-add-or-edit-comments |
| Ro'yxat, format va yashirin narsalar | Raqamlangan ro'yxatda raqamni o'zgartirish yoki 1 dan qayta boshlash (Set Numbering Value, Restart at 1) | Simptom: ro'yxat raqami noto'g'ri davom etadi; buyruq bilan qiymat qo'yish yoki 1 dan boshlash | https://support.microsoft.com/en-us/word/change-the-numbering-in-a-numbered-list |
| Ro'yxat, format va yashirin narsalar | Barcha formatni tozalash (Clear All Formatting) | Simptom: nusxalangan matnda begona format; Home → Font → Clear All Formatting | https://support.microsoft.com/en-us/office/clear-all-text-formatting-c094c4da-7f09-4cea-9a8d-c166949c9c80 |
| Ro'yxat, format va yashirin narsalar | Yashirin matn: ko'rsatish va chop etish (Hidden text) | Simptom: hujjatda ko'rinmas matn bor; Display/Print parametrlari va Inspector | https://support.microsoft.com/en-us/word/word-options-display |
| Ro'yxat, format va yashirin narsalar | Yuborishdan oldin yashirin ma'lumotni tekshirish (Document Inspector) | Izoh, tahrir izi, xossa, yashirin matn, custom XML ni topish va o'chirish | https://support.microsoft.com/en-us/office/remove-hidden-data-and-personal-information-by-inspecting-documents-presentations-or-workbooks-356b7b5d-77af-44fe-a07f-9aa4d085966f |
| Himoya va tahrirlash cheklovlari | Himoyalangan hujjatni ochish: Stop Protection (Restrict Editing) | Simptom: hujjatni tahrirlab bo'lmaydi, qismlar qulflangan | https://support.microsoft.com/en-us/word/allow-changes-to-parts-of-a-protected-word-document |
| Himoya va tahrirlash cheklovlari | Hujjat "faqat o'qish" yoki Protected View'da ochilsa (Enable editing) | Always Open Read-Only, Viewing/Editing rejimi, Web | https://support.microsoft.com/en-us/word/enable-editing-in-your-document |
| Himoya va tahrirlash cheklovlari | Fayl "tahrirlash uchun qulflangan" (mobil, Marked as Final) | Mobilda qulf sabablari va nusxa yaratish | https://support.microsoft.com/en-us/word/unlock-a-file-that-has-been-locked-for-editing |
| Hujjat versiyalarini solishtirish | Ikki versiyani solishtirish va birlashtirish (Compare, Combine Documents) | Review → Compare; sahifa Word 2019 for Mac uchun | https://support.microsoft.com/en-us/word/compare-and-merge-two-versions-of-a-document |

## MANBALAR
| URL | Sahifa nomi | Ko'rilgan sana |
|---|---|---|
| https://support.microsoft.com/en-us/word/show-or-hide-tab-marks-in-word | show or hide tab marks in word | 2026-12-15 |
| https://support.microsoft.com/en-us/word/word-options-display | word options display | 2026-12-15 |
| https://support.microsoft.com/en-us/word/remove-blank-page-section-break | remove blank page section break | 2026-12-15 |
| https://support.microsoft.com/en-us/word/wrap-text-and-move-pictures-in-word | wrap text and move pictures in word | 2026-12-15 |
| https://support.microsoft.com/en-us/word/insert-delete-or-change-a-section-break | insert delete or change a section break | 2026-12-15 |
| https://support.microsoft.com/en-us/word/delete-a-page-in-word | delete a page in word | 2026-12-15 |
| https://support.microsoft.com/en-us/word/link-to-previous | link to previous | 2026-12-15 |
| https://support.microsoft.com/en-us/word/configure-headers-and-footers-for-different-sections-of-a-word-document | configure headers and footers for different sections of a word document | 2026-12-15 |
| https://support.microsoft.com/en-us/word/repeat-table-header-on-subsequent-pages | repeat table header on subsequent pages | 2026-12-15 |
| https://support.microsoft.com/en-us/word/set-table-cells-to-expand-with-contents-in-word | set table cells to expand with contents in word | 2026-12-15 |
| https://support.microsoft.com/en-us/word/resize-a-table-column-or-row | resize a table column or row | 2026-12-15 |
| https://support.microsoft.com/en-us/office/security-privacy/set-or-change-table-properties | set or change table properties | 2026-12-15 |
| https://support.microsoft.com/en-us/word/change-default-text-wrap-setting-for-images | change default text wrap setting for images | 2026-12-15 |
| https://support.microsoft.com/en-us/word/converting-documents-to-a-newer-format | converting documents to a newer format | 2026-12-15 |
| https://support.microsoft.com/en-us/word/document-modes-in-word | document modes in word | 2026-12-15 |
| https://support.microsoft.com/en-us/office/lifecycle/open-office-apps-in-safe-mode-on-a-windows-pc | open office apps in safe mode on a windows pc | 2026-12-15 |
| https://support.microsoft.com/en-us/word/update-fields | update fields | 2026-12-15 |
| https://support.microsoft.com/en-us/office/insert-a-table-of-contents-882e8564-0edb-435e-84b5-1d8552ccf0c0 | insert a table of contents 882e8564 0edb 435e 84b5 1d8552ccf0c0 | 2026-12-15 |
| https://support.microsoft.com/en-us/word/set-up-or-change-the-languages-used-to-check-spelling-and-grammar | set up or change the languages used to check spelling and grammar | 2026-12-15 |
| https://support.microsoft.com/en-us/word/troubleshoot-checking-spelling-and-grammar-in-multiple-languages | troubleshoot checking spelling and grammar in multiple languages | 2026-12-15 |
| https://support.microsoft.com/en-us/office/languages/turn-on-automatic-language-detection | turn on automatic language detection | 2026-12-15 |
| https://support.microsoft.com/en-us/word/accept-or-reject-tracked-changes-in-word | accept or reject tracked changes in word | 2026-12-15 |
| https://support.microsoft.com/en-us/word/track-changes-and-view-add-or-edit-comments | track changes and view add or edit comments | 2026-12-15 |
| https://support.microsoft.com/en-us/word/change-the-numbering-in-a-numbered-list | change the numbering in a numbered list | 2026-12-15 |
| https://support.microsoft.com/en-us/office/clear-all-text-formatting-c094c4da-7f09-4cea-9a8d-c166949c9c80 | clear all text formatting | 2026-12-15 |
| https://support.microsoft.com/en-us/office/remove-hidden-data-and-personal-information-by-inspecting-documents-presentations-or-workbooks-356b7b5d-77af-44fe-a07f-9aa4d085966f | remove hidden data and personal information by inspecting documents | 2026-12-15 |
| https://support.microsoft.com/en-us/word/allow-changes-to-parts-of-a-protected-word-document | allow changes to parts of a protected word document | 2026-12-15 |
| https://support.microsoft.com/en-us/word/enable-editing-in-your-document | enable editing in your document | 2026-12-15 |
| https://support.microsoft.com/en-us/word/unlock-a-file-that-has-been-locked-for-editing | unlock a file that has been locked for editing | 2026-12-15 |
| https://support.microsoft.com/en-us/word/compare-and-merge-two-versions-of-a-document | compare and merge two versions of a document | 2026-12-15 |

## OCHIQ SAVOLLAR
- Mavzu soni 31 (maqsad ≥30 bajarildi; ulardan 1 tasi o'z umumlashtirmamiz). Hali topilmagan: Reveal Formatting (Shift+F1) alohida sahifasi, Find & Replace maxsus belgilari alohida e4 mavzusi sifatida.
- Compare/Combine: ochilgan sahifa faqat Word 2019 for Mac uchun; Windows sahifasi topilmadi (taxminiy slug 404 berdi).
- Document Inspector va Display sahifalari 2026-12-15 da o'qildi; Mark as Final'ni olib tashlash bosqichlari alohida o'qilmadi.
- Compatibility Mode sahifasida Convert qadamlarining davomi kesilgan; sahifa Word 2016 uchun.
- "Troubleshooting map" mavzusi rasmiy manbaga tayanmaydi (o'z umumlashtirmamiz).
- Ko'p sahifalarning to'liq matni emas, boshi o'qilgan (Update fields, Set languages, Troubleshoot languages).
- Eski mavzular sanalari taxminiy.
