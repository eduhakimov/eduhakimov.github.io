# 3-daraja: Ekspert — yig'ilgan rasmiy material
> Holat: qismlar `_qismlar/` dan `yig.py` skripti bilan yig'ilgan. Manba: faqat rasmiy. Mavzu soni yetarli bo'lmagan qismlar OCHIQ SAVOLLAR da qayd etilgan.

---

## Qism C1: Maydon kodlari (Field codes) — to'liq ma'lumotnoma

> Daraja: 3 (Ekspert). Manbalar: support.microsoft.com (Word), learn.microsoft.com (VBA, Open XML). Ko'rilgan sana: 2026-12-12.
> Yozuv qoidasi: maydon kodidagi jingalak qavslar `{ }` klaviaturadan oddiy belgi sifatida terilmaydi — ular **Ctrl+F9** bilan qo'yiladi. Quyidagi barcha misollarda `{ }` shu maxsus maydon qavslarini bildiradi.
> Umumiy izoh (deyarli har bir "Field codes: ..." sahifasida takrorlanadi): maydon oynasi Windows'da **Insert → Text → Quick Parts → Field**, Mac'da **Insert → Field** (ko'rinmasa avval **Text**) orqali ochiladi; kod/natija ko'rinishi Windows'da **Alt+F9**, Mac'da **fn+Option+F9** (ba'zi sahifalarda **Option+F9**) bilan almashtiriladi; mazmun Windows va Mac ish stoli versiyalariga tegishli, Word for the web va mobil ilovalarda ayrim imkoniyatlar bo'lmasligi mumkin.

## Modul: Maydon asoslari

### Maydon nima va uning tuzilishi (Field, field code, field result)
**Nima:** Maydon — hujjatda o'zgarishi mumkin bo'lgan ma'lumot uchun o'rinbosar (placeholder) va hujjatning ayrim qismlarini avtomatlashtirish vositasi. Maydon ikki qismdan iborat: **maydon kodi** (field code) — Word uchun ko'rsatma, va **maydon natijasi** (field result) — hujjatda ko'rinadigan qiymat (masalan, bugungi sana yoki sahifalar soni). Sahifa raqami yoki mundarija kabi vositalardan foydalanganda Word maydonni o'zi qo'yadi; hisob-kitob yoki ma'lumot manbasidan matn to'ldirish kabi ishlar uchun maydonni qo'lda qo'yish mumkin.
**Qayerda:** **Insert → Text → Quick Parts → Field** (maydon oynasi).
**Qadamlar:**
**Sintaksis** (kod ko'rinishida):
`{ FIELD NAME Properties Optional switches }`
1. **FIELD NAME** — maydon nomi; **Field** oynasidagi **Field names** ro'yxatida ko'rinadigan nom.
2. **Instructions** (ko'rsatmalar) — shu maydonda ishlatiladigan ko'rsatma yoki o'zgaruvchilar. Hamma maydonda ham bo'lmaydi. **Field** oynasida ular **Field properties** deb ko'rsatiladi.
3. **Field-specific switches** (maydonga xos kalitlar) — aynan shu maydon uchun yoqib-o'chiriladigan sozlamalar. Hamma maydonda ham bo'lmaydi. Oynada **Field options** deb ko'rsatiladi.
4. **General switches** (umumiy kalitlar) — natijaning formatini (harflar registri, sana/vaqt formati va h.k.) boshqaradi. Oynada **Format** tanlovlari sifatida ko'rinadi (batafsil: "Umumiy kalitlar" moduli).
**Klaviatura yorliqlari:** Windows: **Alt+F9** — hujjatda kod va natija ko'rinishini almashtirish; Mac: fn+Option+F9 (alohida maydon sahifalarida shunday ko'rsatilgan).
**Eslatmalar va cheklovlar:**
- Maydon kodlari hujjatni o'qigan har kimga ko'rinishi mumkin, shuning uchun kod ichiga maxfiy bo'lishi kerak bo'lgan ma'lumotni yozmang.
- Maydon imkoniyatlari platformaga qarab farq qiladi: ayrim maydonlarni Word for Mac yoki Word for the web'da ko'rish yoki yangilash mumkin, lekin to'liq qo'yish va tahrirlash faqat Word for Windows (ish stoli) da qo'llab-quvvatlanadi.
**Versiya farqlari:** Sahifa quyidagilarga tegishli: Word for Microsoft 365, Word for Microsoft 365 for Mac, Word 2024, Word 2024 for Mac, Word 2021, Word 2021 for Mac, Word 2019, Word 2016.
**Manba:** https://support.microsoft.com/en-us/word/insert-edit-and-view-fields-in-word ; https://support.microsoft.com/en-us/word/format-field-results

### Maydon qo'yish (Insert a field)
**Nima:** Istalgan maydon kodini hujjatga qo'yishning umumiy usuli — **Field** oynasi orqali yoki kodni bevosita terib.
**Qayerda:** **Insert → Quick Parts → Field**.
**Qadamlar:**
**Field oynasi orqali:**
1. Maydon qo'yiladigan joyni bosing.
2. **Insert → Quick Parts → Field** ni bosing.
3. **Field names** ro'yxatidan maydon nomini tanlang. (Ro'yxatni **Categories** ro'yxatidagi pastga strelka orqali toifa bo'yicha filtrlash mumkin.)
4. **Field properties** ostida kerakli xossa va variantlarni tanlab, **OK** ni bosing.
**Kodni qo'lda terish:**
1. Maydon kodini bilsangiz, **Ctrl+F9** ni bosing — maxsus qavslar paydo bo'ladi.
2. Kodni shu qavslar ichiga tering. (Qavs belgilarini klaviaturadan terish bilan maydon hosil bo'lmaydi.)
**Ichma-ich (nested) maydon qo'yish:**
1. Avval tashqi (konteyner) maydonni yuqoridagi 1–4-qadamlar bilan qo'ying.
2. Kursorni maydon kodi ichida ichki maydon turishi kerak bo'lgan joyga qo'ying.
3. 2–4-qadamlarni takrorlang.
**Klaviatura yorliqlari:** Windows: **Ctrl+F9** — bo'sh maydon qavslarini qo'yish; Mac: **⌘+F9**.
**Eslatmalar va cheklovlar:**
- **Field** oynasida muayyan maydonning kodlarini ko'rish uchun **Field Codes** tugmasini bosing; ayrim maydonlarda bu tugma sukut bo'yicha bosilgan bo'ladi.
- **Field** oynasi orqali qo'yilgan maydonga `\* MERGEFORMAT` kaliti sukut bo'yicha qo'shiladi; uni oynadagi **Preserve formatting during updates** belgisini olib tashlab o'chirish mumkin.
- VBA ma'lumotnomasiga ko'ra, Ctrl+F9 bilan qo'yilgan maydon dastlab "Empty" (bo'sh) turidagi maydon hisoblanadi (wdFieldEmpty = −1).
**Versiya farqlari:** To'liq qo'yish va tahrirlash faqat Word for Windows ish stoli versiyasida; Mac va Web'da cheklangan. Mac'da **Quick Parts** buyrug'i yo'q — **Insert → Field** ishlatiladi (alohida maydon sahifalarida aytilgan).
**Manba:** https://support.microsoft.com/en-us/word/insert-edit-and-view-fields-in-word ; https://learn.microsoft.com/en-us/office/vba/api/word.wdfieldtype

### Maydonni tahrirlash (Edit a field)
**Nima:** Mavjud maydonning xossa va kalitlarini o'zgartirish.
**Qayerda:** Maydon ustida o'ng tugma → **Edit Field**.
**Qadamlar:**
1. Maydon ichida sichqonchaning o'ng tugmasini bosing va **Edit Field** ni tanlang.
2. Maydon xossalari va variantlarini o'zgartiring.
**Klaviatura yorliqlari:** Windows: **Alt+F9** (ayrim maydonlarni tahrirlash uchun avval kodni ko'rsatish kerak); Mac: manbada ko'rsatilmagan.
**Eslatmalar va cheklovlar:**
- Ba'zi maydonlar **Field** oynasida emas, o'z dialog oynasida tahrirlanadi. Masalan, giperhavolada o'ng tugma → **Edit Hyperlink** bosilsa, **Edit Hyperlink** oynasi ochiladi.
**Versiya farqlari:** manbada ko'rsatilmagan (umumiy sahifa doirasi: Microsoft 365, 2024, 2021, 2019, 2016, Mac).
**Manba:** https://support.microsoft.com/en-us/word/insert-edit-and-view-fields-in-word

### Kod va natija ko'rinishini almashtirish (Toggle field codes)
**Nima:** Hujjatda maydonlarning kodi yoki natijasi ko'rsatilishini almashtirish.
**Qayerda:** Klaviatura; yoki **File → Options → Advanced → Show document content → Show field codes instead of their values**.
**Qadamlar:**
1. Butun hujjat bo'yicha almashtirish: **Alt+F9** ni bosing.
2. Doimiy sozlama sifatida: **File → Options → Advanced** ni oching va **Show document content** ostidagi **Show field codes instead of their values** belgisini qo'ying yoki olib tashlang.
**Klaviatura yorliqlari:** Windows: **Alt+F9** (barchasi), **Shift+F9** (tanlangan maydon); Mac: **fn+Option+F9** yoki **Option+F9** (maydon sahifalarida ikkalasi ham uchraydi; Citation sahifasida: "Option+F9, ba'zi Mac klaviaturalarida fn+Option+F9").
**Eslatmalar va cheklovlar:**
- Faqat tanlangan maydonning kodi/natijasini almashtirish: **Shift+F9** (Windows va Mac; Mac'da macOS yorlig'i bilan to'qnashishi mumkin).
**Versiya farqlari:** Windows va Mac yorliqlari farq qiladi (yuqorida).
**Manba:** https://support.microsoft.com/en-us/word/insert-edit-and-view-fields-in-word ; https://support.microsoft.com/en-us/word/field-codes-fill-in-field ; https://support.microsoft.com/en-us/word/field-codes-citation-field

### Maydon soyalanishi (Field shading)
**Nima:** Sukut bo'yicha maydon natijasi oddiy matndan farq qilmaydi. Maydonlarni ko'zga tashlanadigan qilish uchun ularni kulrang fon bilan ko'rsatish mumkin.
**Qayerda:** **File → Options → Advanced → Show document content → Field shading**.
**Qadamlar:**
1. **File → Options** ni bosing.
2. **Advanced** ni bosing.
3. **Show document content** ostidagi **Field shading** ro'yxatidan tanlang:
   - **Always** — maydonlar har doim ajralib turadi;
   - **Never** — maydonlar matn bilan qo'shilib ketadi;
   - **When selected** — foydalanuvchi maydon ichiga bosganini bildirish uchun.
**Klaviatura yorliqlari:** manbada ko'rsatilmagan.
**Eslatmalar va cheklovlar:**
- **When selected** rejimida maydon ichiga bosilganda kulrang fon chiqadi, lekin bu maydon *tanlangan* degani emas. Maydon ikki marta bosib yoki sichqoncha bilan sudrab tanlanganda, kulrang fon ustiga tanlov belgilanishi (highlight) qo'shiladi.
- VBA'da bu sozlama `View.FieldShading` xossasi; qiymatlari (WdFieldShading): `wdFieldShadingNever` = 0, `wdFieldShadingAlways` = 1, `wdFieldShadingWhenSelected` = 2.
**Versiya farqlari:** manbada ko'rsatilmagan.
**Manba:** https://support.microsoft.com/en-us/word/insert-edit-and-view-fields-in-word ; https://learn.microsoft.com/en-us/office/vba/api/word.view.fieldshading ; https://learn.microsoft.com/en-us/office/vba/api/word.wdfieldshading

### Maydonlarni yangilash (Update fields)
**Nima:** Sukut bo'yicha Word hujjat ochilganda maydonlarni avtomatik yangilaydi. Maydonni qo'lda ham yangilash mumkin.
**Qayerda:** Maydon ustida o'ng tugma → **Update Field**; yoki klaviatura.
**Qadamlar:**
**Bitta maydon:**
1. Maydonda o'ng tugma → **Update Field**; yoki maydon ichiga bosib **F9** ni bosing.
**Asosiy matndagi barcha maydonlar:**
1. **Ctrl+A** ni bosing.
2. **F9** ni bosing.
**Kolontitul, izoh maydoni (text box) ichidagi maydonlar:**
1. Header, footer yoki text box ichiga bosing.
2. **Ctrl+A**, so'ng **F9** ni bosing. (Ular asosiy matndan alohida yangilanadi.)
**Klaviatura yorliqlari:** Windows: **F9**; Mac: **F9** (klaviatura yorliqlari sahifasi; macOS yorlig'i bilan to'qnashishi mumkin) yoki **Shift+Option+⌘+U** (Ask maydoni sahifasi).
**Eslatmalar va cheklovlar:**
- Ba'zida avtomatik yangilanish kerak emas — masalan, kolontituldagi sana muayyan kunni ko'rsatib turishi kerak bo'lsa. Bunday holda maydonni qulflang (keyingi mavzu).
- AutoNum, AutoNumLgl, AutoNumOut maydonlarini qo'lda yangilab bo'lmaydi.
- Chop etishdan oldin yangilash: VBA'da `Options.UpdateFieldsAtPrint` xossasi (True bo'lsa, Word chop etishdan oldin maydonlarni avtomatik yangilaydi). Interfeysdagi tegishli belgining aniq nomi va joyi support sahifalarida topilmadi (OCHIQ SAVOLLAR).
- VBA: `Fields.Update` usuli xato bo'lmasa 0, aks holda xatoli birinchi maydon indeksini qaytaradi.
**Versiya farqlari:** manbada ko'rsatilmagan.
**Manba:** https://support.microsoft.com/en-us/word/insert-edit-and-view-fields-in-word ; https://support.microsoft.com/en-us/word/field-codes-ask-field ; https://learn.microsoft.com/en-us/office/vba/api/word.options.updatefieldsatprint ; https://learn.microsoft.com/en-us/office/vba/api/word.fields.update

### Maydonni qulflash va qulfdan chiqarish (Lock / unlock a field)
**Nima:** Qulflangan maydon natijasi avtomatik yoki tasodifiy yangilanmaydi.
**Qayerda:** Klaviatura (maydon ichiga bosib).
**Qadamlar:**
1. Qulflash: maydonni bosing va **Ctrl+F11** ni bosing.
2. Qulfni ochish: maydonni bosing va **Ctrl+Shift+F11** ni bosing.
**Klaviatura yorliqlari:** Windows: **Ctrl+F11** (qulflash), **Ctrl+Shift+F11** (ochish); Mac: **⌘+F11** (qulflash), **⌘+Shift+F11** (ochish).
**Eslatmalar va cheklovlar:**
- VBA'da `Field.Locked` xossasi (True — qulflangan; qulflangan maydon natijasini yangilab bo'lmaydi).
- Open XML'da oddiy maydon elementi `w:fldSimple` ning `w:fldLock` atributi shu holatni saqlaydi.
**Versiya farqlari:** manbada ko'rsatilmagan.
**Manba:** https://support.microsoft.com/en-us/word/insert-edit-and-view-fields-in-word ; https://learn.microsoft.com/en-us/office/vba/api/word.field.locked ; https://learn.microsoft.com/en-us/dotnet/api/documentformat.openxml.wordprocessing.simplefield

### Maydonni oddiy matnga aylantirish (Unlink a field)
**Nima:** Maydonni uning oxirgi natijasi bilan almashtirish; shundan keyin u maydon emas va yangilanmaydi.
**Qayerda:** Klaviatura: **Ctrl+Shift+F9**; VBA: `Field.Unlink`.
**Qadamlar:**
1. Maydonni tanlang (yoki ichiga bosing) va **Ctrl+Shift+F9** ni bosing — maydon joriy natijasiga aylanadi.
2. VBA misoli (manbadan): `Documents("Sales.doc").Fields(1).Unlink` — "Sales.doc" hujjatidagi birinchi maydonni natijasiga aylantiradi.
**Klaviatura yorliqlari:** Windows: **Ctrl+Shift+F9**; Mac: manbada ko'rsatilmagan.
**Eslatmalar va cheklovlar:**
- Unlink qilinganda joriy natija matn yoki grafikaga aylanadi va endi avtomatik yangilanmaydi.
- Ayrim maydonlarni unlink qilib bo'lmaydi — masalan, XE (Index Entry) va SEQ (Sequence).
**Versiya farqlari:** manbada ko'rsatilmagan.
**Manba:** https://learn.microsoft.com/en-us/office/vba/api/word.field.unlink ; https://support.microsoft.com/en-us/accessibility/word/keyboard-shortcuts-in-word

### Maydonlar bilan VBA orqali ishlash (Field object, Fields collection, WdFieldType)
**Nima:** `Field` obyekti bitta maydonni, `Fields` to'plami tanlov, diapazon yoki hujjatdagi maydonlarni ifodalaydi. `WdFieldType` sanog'i barcha maydon turlarining konstantalarini beradi.
**Qayerda:** **Developer → Visual Basic** (VBA muharriri).
**Qadamlar:**
1. Bitta maydonni olish: `Fields(Index)` — indeks maydonning tanlov/diapazon/hujjatdagi o'rnini bildiradi.
2. Kod va natijani o'qish (manbadagi misol): `ActiveDocument.Fields(1).Code` va `ActiveDocument.Fields(1).Result`.
3. Maydon qo'shish: `ActiveDocument.Fields.Add(Range:=Selection.Range, Type:=wdFieldDate)` — tanlov boshiga DATE maydonini qo'yadi.
**Klaviatura yorliqlari:** manbada ko'rsatilmagan.
**Eslatmalar va cheklovlar:**
- WdFieldType'dan ayrim qiymatlar (nom = qiymat): wdFieldEmpty = −1; wdFieldIndexEntry (XE) = 4; wdFieldIf = 7; wdFieldIndex = 8; wdFieldInfo = 14; wdFieldAuthor = 17; wdFieldKeyWord = 18; wdFieldComments = 19; wdFieldLastSavedBy = 20; wdFieldCreateDate = 21; wdFieldEditTime = 25; wdFieldFileName = 29; wdFieldDate = 31; wdFieldExpression (= Formula) = 34; wdFieldAsk = 38; wdFieldFillIn = 39; wdFieldMergeRec = 44; wdFieldFormula (EQ) = 49; wdFieldGoToButton = 50; wdFieldMacroButton = 51; wdFieldAutoNumOutline = 52; wdFieldAutoNumLegal = 53; wdFieldAutoNum = 54; wdFieldLink = 56; wdFieldEmbed = 58; wdFieldMergeField = 59; wdFieldDocVariable = 64; wdFieldIncludePicture = 67; wdFieldIncludeText = 68; wdFieldFileSize = 69; wdFieldMergeSeq = 75; wdFieldDatabase = 78; wdFieldAutoText = 79; wdFieldCompare = 80; wdFieldAdvance = 84; wdFieldDocProperty = 85; wdFieldHyperlink = 88; wdFieldAutoTextList = 89; wdFieldListNum = 90; wdFieldAddressBlock = 93; wdFieldGreetingLine = 94.
- Sanoqda support ro'yxatida yo'q turlar ham bor: BarCode (63), BidiOutline (92), Data (40), DDE (45) va DDEAuto (46) — Field oynasida endi yo'q, eski hujjatlar uchun qo'llab-quvvatlanadi; DisplayBarcode (99), MergeBarcode (98), EditTime (25), FormCheckBox (71), FormDropDown (83), FormText (70), Glossary (47, endi qo'llab-quvvatlanmaydi), HTMLActiveX (91, qo'llab-quvvatlanmaydi), Import (55) va Include (36) — Field oynasidan qo'shib bo'lmaydi; Addin (81) — interfeysda ko'rinmaydigan ma'lumot saqlaydi; FootnoteRef (5).
**Versiya farqlari:** manbada ko'rsatilmagan.
**Manba:** https://learn.microsoft.com/en-us/office/vba/api/word.field ; https://learn.microsoft.com/en-us/office/vba/api/word.wdfieldtype

### Maydonlarning Open XML'dagi ko'rinishi (fldSimple, fldChar, instrText)
**Nima:** .docx fayl ichida maydon ikki usulda saqlanadi: oddiy maydon (`w:fldSimple`) va murakkab maydon (`w:fldChar` belgilar bilan chegaralangan).
**Qayerda:** .docx paketidagi WordprocessingML (document.xml).
**Qadamlar:**
1. **Oddiy maydon:** `<w:fldSimple w:instr="FILENAME"> … </w:fldSimple>` — `w:instr` atributida maydon kodi, element ichida joriy natija turadi. Atributlari orasida `w:fldLock` va `w:dirty` bor.
2. **Murakkab maydon:** uchta belgi bilan quriladi — `<w:fldChar w:fldCharType="begin"/>` (boshlanishi), `<w:fldChar w:fldCharType="separate"/>` (kod va natijani ajratuvchi, ixtiyoriy) va `<w:fldChar w:fldCharType="end"/>` (tugashi). Kod matni `w:instrText` elementida yoziladi.
**Klaviatura yorliqlari:** manbada ko'rsatilmagan.
**Eslatmalar va cheklovlar:**
- Murakkab maydon sintaksisi maydonlarni bir-birining ichiga joylash (nesting) imkonini beradi.
- Ajratuvchi (separate) belgisi tushirib qoldirilsa, maydon mazmuni to'liq koddan iborat, ya'ni natijasi yo'q deb tushuniladi.
- Maydon belgisi noto'g'ri joyda tursa, u e'tiborga olinmaydi; maydon hujjat qismi (story) oxirigacha yopilmasa, maydon hosil bo'lmaydi — kod matni ko'rsatilmaydi, natija oddiy matn sifatida ko'rsatiladi.
**Versiya farqlari:** manbada ko'rsatilmagan.
**Manba:** https://learn.microsoft.com/en-us/dotnet/api/documentformat.openxml.wordprocessing.simplefield ; https://learn.microsoft.com/en-us/dotnet/api/documentformat.openxml.wordprocessing.fieldchar ; https://learn.microsoft.com/en-us/dotnet/api/documentformat.openxml.wordprocessing.fieldcode

### Maydonlar uchun klaviatura yorliqlari (Keyboard shortcuts for fields)
**Nima:** Maydon qo'yish, yangilash, kod/natijani almashtirish, qulflash, matnga aylantirish va maydonlar orasida yurish uchun rasmiy yorliqlar to'plami.
**Qayerda:** Klaviatura (hujjat ichida). Mail merge yorliqlari uchun avval **Mailings** yorlig'i tanlangan bo'lishi kerak (**Alt+M**).
**Qadamlar:**
**Windows — maydonlar bilan ishlash (Work with fields):**

| Amal | Yorliq |
|---|---|
| DATE maydonini qo'yish | Alt+Shift+D |
| LISTNUM maydonini qo'yish | Ctrl+Alt+L |
| PAGE maydonini qo'yish | Alt+Shift+P |
| TIME maydonini qo'yish | Alt+Shift+T |
| Bo'sh maydon qo'yish | Ctrl+F9 |
| Word manba hujjatidagi bog'langan ma'lumotni yangilash | Ctrl+Shift+F7 |
| Tanlangan maydonlarni yangilash | F9 |
| Maydonni unlink qilish (matnga aylantirish) | Ctrl+Shift+F9 |
| Tanlangan maydon kodi va natijasini almashtirish | Shift+F9 |
| Barcha maydon kodlari va natijalarini almashtirish | Alt+F9 |
| Natija ko'rinishidagi maydondan GOTOBUTTON yoki MACROBUTTON ni ishga tushirish | Alt+Shift+F9 |
| Keyingi maydonga o'tish | F11 |
| Oldingi maydonga o'tish | Shift+F11 |
| Maydonni qulflash | Ctrl+F11 |
| Maydon qulfini ochish | Ctrl+Shift+F11 |

**Windows — mail merge (Mailings yorlig'i tanlangan holda):**

| Amal | Yorliq |
|---|---|
| Birlashtirishni oldindan ko'rish | Alt+Shift+K |
| Hujjatni birlashtirish | Alt+Shift+N |
| Birlashtirilgan hujjatni chop etish | Alt+Shift+M |
| Mail merge ma'lumot hujjatini tahrirlash | Alt+Shift+E |
| Birlashtirish maydonini qo'yish | Alt+Shift+F |

**Mac — maydonlar bilan ishlash:**

| Amal | Yorliq |
|---|---|
| DATE maydonini qo'yish | Control+Shift+D |
| LISTNUM maydonini qo'yish | ⌘+Option+Shift+L |
| PAGE maydonini qo'yish | Control+Shift+P |
| TIME maydonini qo'yish | Control+Shift+T |
| Bo'sh maydon qo'yish | ⌘+F9 |
| Tanlangan maydonlarni yangilash | F9 * |
| Maydon kodi va natijasini almashtirish | Shift+F9 * |
| Barcha maydon kodlari va natijalarini almashtirish | Option+F9 |
| GOTOBUTTON yoki MACROBUTTON ni ishga tushirish | Option+Shift+F9 |
| Maydonni qulflash | ⌘+F11 |
| Maydon qulfini ochish | ⌘+Shift+F11 |

**Klaviatura yorliqlari:** Windows va Mac: yuqoridagi jadvallar.
**Eslatmalar va cheklovlar:**
- Mac'da yulduzcha (*) bilan belgilangan yorliqlar macOS'ning sukut yorliqlari bilan to'qnashadi; ulardan foydalanish uchun Mac klaviatura sozlamalarida tegishli tugma yorlig'ini o'zgartirish kerak bo'lishi mumkin.
- Shu sahifaning funksional tugmalar bo'limida qo'shimcha: **Alt+F1** — keyingi maydonga, **Alt+Shift+F1** — oldingi maydonga o'tish; **Alt+F11** — VBA muharririni ochish.
- Mac jadvalida unlink (Ctrl+Shift+F9 muqobili) va keyingi/oldingi maydonga o'tish yorliqlari keltirilmagan.
**Versiya farqlari:** Sahifa: Word for Microsoft 365, Microsoft 365 for Mac, Word for the web, Word 2024, 2024 for Mac, 2021, 2021 for Mac, 2019, 2016, iPad, iPhone, Android, Word Mobile. Yuqoridagi jadvallar sahifaning Windows va macOS bo'limlaridan.
**Manba:** https://support.microsoft.com/en-us/accessibility/word/keyboard-shortcuts-in-word

## Modul: Umumiy kalitlar (General switches)

### Natijani oddiy formatlash va MERGEFORMAT (Formatting field results)
**Nima:** Maydon natijasiga oddiy matn kabi format berish mumkin. Lekin maydon yangilanganda bu format yo'qolishi mumkin; saqlab qolish uchun kodga `\* MERGEFORMAT` qo'shiladi. Bundan tashqari natija formati uch turdagi umumiy kalit bilan boshqariladi: format kaliti `\*`, raqam formati kaliti `\#`, sana-vaqt formati kaliti `\@`.
**Qayerda:** **Insert → Quick Parts → Field** → **Format** ro'yxati, **Preserve formatting during updates** belgisi; yoki kodni qo'lda tahrirlash.
**Qadamlar:**
1. Maydon kodini yoki natijasini tanlang.
2. Kerakli formatni (qalin, shrift va h.k.) qo'llang.
3. Yangilanganda saqlanishi uchun kodda `\* MERGEFORMAT` borligiga ishonch hosil qiling.
**Klaviatura yorliqlari:** Windows: Alt+F9 (kod/natija); Mac: manbada ko'rsatilmagan.
**Eslatmalar va cheklovlar:**
- **Field** oynasidan qo'yilgan maydonlarda `\* MERGEFORMAT` sukut bo'yicha bo'ladi.
**Versiya farqlari:** Sahifa: Microsoft 365, 365 for Mac, 2024, 2024 for Mac, 2021, 2021 for Mac, 2019, 2016.
**Manba:** https://support.microsoft.com/en-us/word/format-field-results

### Format kaliti \* (Format switch)
**Nima:** `\*` kaliti natijani qanday ko'rsatishni belgilaydi: katta-kichik harflar, son formati (masalan, 9 ni ix yoki ninth ko'rinishida), belgi formati. Format kalitlari maydon yangilanganda natija formatini ham saqlaydi.
**Qayerda:** **Field** oynasi → **Field Options** / **Format**; yoki kodda qo'lda.
**Qadamlar:**
**Harflar registri (Capitalization formats):**

| Kalit | Ta'siri | Misol (manbadan) | Field Options'dagi nomi |
|---|---|---|---|
| `\* Caps` | Har bir so'zning birinchi harfi katta | `{ FILLIN "Type your name:" \* Caps }` → Luis Alverca (kichik harfda terilgan bo'lsa ham) | Title case |
| `\* FirstCap` | Faqat birinchi so'zning birinchi harfi katta | `{ COMMENTS \* FirstCap }` → Weekly report on sales | First capital |
| `\* Upper` | Barcha harflar katta | `{ QUOTE "word" \* Upper }` → WORD | Uppercase |
| `\* Lower` | Barcha harflar kichik | `{ FILENAME \* Lower }` → weekly sales report.doc | Lowercase |

**Son formatlari (Number formats):**

| Kalit | Ta'siri | Misol (manbadan) | Field Options'dagi nomi |
|---|---|---|---|
| `\* alphabetic` | Natija harf bilan; registr koddagi "alphabetic" so'zi registriga mos | `{ SEQ appendix \* ALPHABETIC }` → B (2 o'rniga); `\* alphabetic` → b | a, b, c, |
| `\* Arabic` | Arab raqamlari (sanoq son) | `{ PAGE \* Arabic }` → 31 | 1, 2, 3, ... |
| `\* ArabicDash` | Faqat sahifa raqamlari uchun: raqam ikki tomonida chiziqcha | `{ PAGE \* ArabicDash }` → - 31 - | — |
| `\* CardText` | Sanoq son so'z bilan (kichik harfda) | `{ = SUM(A1:B2) \* CardText }` → seven hundred ninety; `\* CardText \* Caps` → Seven Hundred Ninety | One, Two, Three |
| `\* DollarText` | Sanoq son so'z bilan; o'nlik joyida "and", birinchi ikki o'nlik xona (yaxlitlangan) 100 ga kasr sifatida | `{ = 9.20 + 5.35 \* DollarText \* Upper }` → FOURTEEN AND 55/100 | Dollar Text |
| `\* Hex` | O'n oltilik son | `{ QUOTE "458" \* Hex }` → 1CA | hex ... |
| `\* OrdText` | Tartib son so'z bilan (kichik harfda) | `{ DATE \@ "d" \* OrdText }` → twenty-first; `\* OrdText \* FirstCap` → Twenty-first | First, Second, Third, ... |
| `\* Ordinal` | Tartib son arab raqami bilan | `{ DATE \@ "d" \* Ordinal }` → 30th | 1st, 2nd, 3rd |
| `\* roman` | Rim raqamlari; registr koddagi "roman" so'zi registriga mos | `{ SEQ CHAPTER \* roman }` → xi; `\* ROMAN` → XI | I, II, III, |

**Belgi formatlari (Character formats):**

| Kalit | Ta'siri | Misol |
|---|---|---|
| `\* Charformat` | Maydon nomining birinchi harfi formatini butun natijaga qo'llaydi | `{ REF chapter2_title \* Charformat }` — REF dagi R qalin bo'lsa, natija (Whales of the Pacific) qalin chiqadi |
| `\* MERGEFORMAT` | Oldingi natija formatini yangi natijaga qo'llaydi | `{ AUTHOR \* MERGEFORMAT }` — ismga qalin format berilsa, muallif nomi yangilanganda ham qalin qoladi |

**Klaviatura yorliqlari:** manbada ko'rsatilmagan.
**Eslatmalar va cheklovlar:**
- `\* Lower` — kalit turgan butun maydon kichik bosh harflar (small caps) bilan formatlangan bo'lsa, ta'sir qilmaydi.
- `\* Arabic` — **Page Number Format** oynasidagi **Number format** arabcha bo'lmasa, kalit shu sozlamani bekor qiladi.
- CardText, DollarText, OrdText natijasi kichik harfda; boshqa registr uchun qo'shimcha format kaliti (`\* Caps`, `\* Upper`, `\* FirstCap`) qo'shiladi — bir maydonda bir nechta `\*` kaliti bo'lishi mumkin.
- `\* Charformat` oynada tanlanmaydi: uni kodga yoki **Field** oynasidagi **Field codes** qutisiga qo'lda yozish kerak.
- `\* MERGEFORMAT` **Preserve formatting during updates** belgisi orqali boshqariladi. Embed maydonida bu kalit oldingi natijaning o'lcham va qirqimini (sizing, cropping) saqlaydi.
**Versiya farqlari:** manbada ko'rsatilmagan.
**Manba:** https://support.microsoft.com/en-us/word/format-field-results

### Raqam formati kaliti \# (Numeric format / numeric picture switch)
**Nima:** `\#` kaliti sonli natijaning ko'rinishini belgilaydi ("rasm" kaliti — format belgilar bilan "chiziladi"). Natija son bo'lmasa, kalit ta'sir qilmaydi.
**Qayerda:** Maydon kodida; **Field** oynasi yoki jadvaldagi **Layout → Formula** oynasidagi **Number format**.
**Qadamlar:**
Quyidagi elementlarni birlashtirib format tuziladi:

| Element | Ma'nosi | Misol (manbadan) |
|---|---|---|
| `0` (nol) | Majburiy raqam xonasi; raqam bo'lmasa 0 ko'rsatiladi | `{ = 4 + 5 \# 00.00 }` → 09.00 |
| `#` | Majburiy raqam xonasi; raqam bo'lmasa bo'sh joy ko'rsatiladi | `{ = 9 + 6 \# $### }` → $ 15 |
| `x` | "x" dan chapdagi raqamlarni tashlaydi; kasr qismida bo'lsa, shu xonagacha yaxlitlaydi | `{ = 111053 + 111439 \# x## }` → 492; `{ = 1/8 \# 0.00x }` → 0.125; `{ = 3/4 \# .x }` → .8 |
| `.` (o'nlik nuqta) | O'nlik ajratgich o'rni | `{ = SUM(ABOVE) \# $###.00 }` → $495.47 |
| `,` (guruh ajratgich) | Uch xonali guruhlarni ajratadi | `{ = NetProfit \# $#,###,### }` → $2,456,800 |
| `-` (minus) | Manfiy natijaga minus qo'yadi; musbat yoki 0 bo'lsa bo'sh joy | `{ = 10 - 90 \# -## }` → -80 |
| `+` (plus) | Musbatga plus, manfiyga minus, 0 ga bo'sh joy | `{ = 100 - 90 \# +## }` → +10; `{ = 90 - 100 \# +## }` → -10 |
| `%`, `$`, `*` va b. | Ko'rsatilgan belgini natijaga qo'shadi | `{ = netprofit \# "##%" }` → 33% |
| `"musbat; manfiy"` | Musbat va manfiy uchun alohida format (nuqtali vergul bilan) | `{ Sales95 \# "$#,##0.00;-$#,##0.00" }` → $1,245.65 yoki -$ 345.56 |
| `"musbat; manfiy; nol"` | Musbat, manfiy va 0 uchun alohida format | `{ Sales95 \# "$#,##0.00;($#,##0.00);$0" }` → $1,245.65, ($ 345.56), $0 |
| `'matn'` | Natijaga matn qo'shadi (bittalik qo'shtirnoqda) | `{ = { Price } *8.1% \# "$##0.00 'is sales tax' " }` → $347.44 is sales tax |
| `` `raqamlangan element` `` | Caption buyrug'i yoki SEQ maydoni bilan raqamlangan oldingi elementning raqami (arab raqamida); identifikator (masalan, table, figure) teskari apostrof (`) ichida | ``{ = SUM(A1:D4) \# "##0.00 'is the total of Table' `table`" }`` → 456.34 is the total of Table 2 |

**Klaviatura yorliqlari:** manbada ko'rsatilmagan.
**Eslatmalar va cheklovlar:**
- Bo'sh joysiz oddiy format qo'shtirnoqsiz yozilishi mumkin: `{ MarchSales \# $,0.00 }`. Matn yoki bo'sh joy bo'lsa, formatni qo'shtirnoqqa oling. **Field** yoki **Formula** buyrug'i orqali qo'yilganda Word qo'shtirnoqni o'zi qo'shadi.
- O'nlik va guruh ajratgich sifatida Windows **Control Panel** mintaqaviy sozlamalarida (regional settings) belgilangan belgilarni ishlating.
- Umumiy misol: `{ = SUM(ABOVE) \# $,0.00 }` → $4,455.70 kabi natija.
**Versiya farqlari:** manbada ko'rsatilmagan.
**Manba:** https://support.microsoft.com/en-us/word/format-field-results ; https://support.microsoft.com/en-us/word/field-codes-formula-field

### Sana-vaqt formati kaliti \@ (Date-Time format / date-time picture switch)
**Nima:** `\@` kaliti sana yoki vaqtning ko'rinishini belgilaydi. Masalan, DATE maydonida `\@ "dddd, MMMM d, yyyy"` hafta kuni to'liq nomi, oy nomi, kun va to'rt xonali yilni ko'rsatadi. Format ichiga matn, tinish belgisi va bo'sh joy ham qo'shish mumkin.
**Qayerda:** Maydon kodida; **Field** oynasi → **Date formats**; **Insert → Text → Date & Time**.
**Qadamlar:**
**Sana elementlari:**

| Element | Ma'nosi |
|---|---|
| `M` | Oy raqami, bosh nolsiz (iyul — 7) |
| `MM` | Oy raqami, bosh nol bilan (07) |
| `MMM` | Oyning uch harfli qisqartmasi (Jul) |
| `MMMM` | Oyning to'liq nomi |
| `d` | Kun raqami, bosh nolsiz (6) |
| `dd` | Kun raqami, bosh nol bilan (06) |
| `ddd` | Hafta kunining uch harfli qisqartmasi (Tue) |
| `dddd` | Hafta kunining to'liq nomi |
| `yy` | Yil ikki xonali, 01–09 uchun bosh nol bilan (1999 → 99, 2006 → 06) |
| `yyyy` | Yil to'rt xonali |

**Vaqt elementlari:**

| Element | Ma'nosi |
|---|---|
| `h` / `H` | Soat, bosh nolsiz (9). Kichik h — 12 soatlik, katta H — 24 soatlik format (17:00 → 17) |
| `hh` / `HH` | Soat, bosh nol bilan (09) |
| `m` | Daqiqa, bosh nolsiz: `{ TIME \@ "m" }` → 2 |
| `mm` | Daqiqa, bosh nol bilan: `{ TIME \@ "mm" }` → 02 |
| `s` | Soniya, bosh nolsiz (5) |
| `ss` | Soniya, bosh nol bilan (05) |
| `am/pm` yoki `AM/PM` | A.M./P.M. belgisi (katta harfda): `{ TIME \@ "h AM/PM" }` → 9 AM yoki 5 PM |

**Boshqa matn va tinish belgilari:**

| Element | Ma'nosi | Misol |
|---|---|---|
| `'matn'` | Sana/vaqt ichida matn (bittalik qo'shtirnoqda) | `{ TIME \@ "HH:mm 'Greenwich mean time' " }` → 12:45 Greenwich mean time |
| belgi | `:`, `-`, `*`, bo'sh joy kabi belgini qo'shadi | `{ DATE \@ "HH:mm MMM-d, 'yy" }` → 11:15 Nov-6, '99 |
| `` `raqamlangan element` `` | Caption yoki SEQ bilan raqamlangan oldingi element raqami | ``{ PRINTDATE \@ "'Table' `table` 'was printed on' M/d/yy" }`` → Table 2 was printed on 9/25/02 |

**Klaviatura yorliqlari:** manbada ko'rsatilmagan.
**Eslatmalar va cheklovlar:**
- **M katta** bo'lishi shart (oy), **m kichik** bo'lishi shart (daqiqa) — shu bilan ular farqlanadi. `d` va `y` katta yoki kichik bo'lishi mumkin.
- AM/PM belgilarini o'zgartirish uchun Windows mintaqaviy sozlamalari o'zgartiriladi.
- Bo'sh joy va matnsiz oddiy format qo'shtirnoqsiz yozilishi mumkin: `{ DATE \@ MM/yy }`. Murakkabroq formatni to'liq qo'shtirnoqqa oling: `{ DATE \@ "dddd MMMM d, yyyy', at' h:mm" }`. **Date and Time** buyrug'i yoki **Field** oynasi orqali qo'yilganda qo'shtirnoqni Word qo'shadi.
- Ro'yxatda yo'q formatni ishlatish uchun **Field** oynasida **Field Codes** ni bosib, kalitni **Field codes** qutisiga qo'lda yozing.
- Sana maydonlarida qo'shimcha: `\h` — Hijriy/Oy taqvimi, `\s` — Saka Era taqvimi (har bir maydon sahifasida ko'rsatilgan).
**Versiya farqlari:** manbada ko'rsatilmagan.
**Manba:** https://support.microsoft.com/en-us/word/format-field-results ; https://support.microsoft.com/en-us/word/field-codes-date-field

### Natijani qulflash kaliti \! (Lock Result switch)
**Nima:** `\!` kaliti BOOKMARK, INCLUDETEXT yoki REF maydoni natijasi ichiga kirgan maydonlarning yangilanishini to'xtatadi — ular faqat asl joyidagi natija o'zgargan bo'lsa yangilanadi. Kalitsiz Word BOOKMARK, INCLUDETEXT yoki REF maydoni har yangilanganda uning natijasidagi ichki maydonlarni ham yangilaydi.
**Qayerda:** Maydon kodida (qo'lda).
**Qadamlar:**
1. Misol (manbadan): `{ INCLUDETEXT C:\\Sales\Qtr4 Sales.doc \! }` — "Qtr4 Sales.doc" hujjati mazmunini qo'yadi; unda DATE va EMBED maydonlari bor.
2. INCLUDETEXT yangilanganda `\!` kaliti qo'yilgan matndagi DATE va EMBED maydonlarini yangilatmaydi — ular avval asl hujjatda yangilangan bo'lishi kerak.
3. Ikkala joyda ham yangilash uchun: avval asl hujjatdagi maydonlarni yangilang, so'ng INCLUDETEXT maydonini yangilang.
**Klaviatura yorliqlari:** manbada ko'rsatilmagan.
**Eslatmalar va cheklovlar:**
- Kalit qo'yilgan matn asl hujjatdagi matn bilan bir xil bo'lishini ta'minlaydi.
**Versiya farqlari:** manbada ko'rsatilmagan.
**Manba:** https://support.microsoft.com/en-us/word/insert-edit-and-view-fields-in-word ; https://support.microsoft.com/en-us/word/field-codes-includetext-field

## Modul: Hujjat ma'lumoti maydonlari (Document information)

### AUTHOR maydoni — hujjat muallifi (Author field)
**Nima:** **Properties** oynasining **Summary** yorlig'idagi muallif nomini hujjatga qo'yadi. Yangi hujjat yaratilganda Word foydalanuvchi nomini avtomatik ravishda muallif sifatida yozadi.
**Qayerda:** **Insert → Quick Parts → Field → Author**. Xossani ko'rish: Windows — **File → Info → Properties → Advanced Properties**; Mac — **File → Properties**.
**Qadamlar:**
**Sintaksis:** `{ AUTHOR [ "NewName" ] }`
1. `"NewName"` — ixtiyoriy matn; faol hujjat yoki shablon xossalaridagi muallif nomini almashtiradi. Uzunligi 255 belgigacha, qo'shtirnoq ichida bo'lishi shart.
**Misollar:**
1. Har sahifada bir xil ma'lumot chiqarish uchun kolontitulga: `Document: { FILENAME }, printed by { AUTHOR } on { PRINTDATE }` (natija namunasi: "Document: October 99 Sales Report, printed by A. Gabor on 11/8/1999 4:20 PM").
2. Ichma-ich maydon: `{ AUTHOR " { FILLIN "Author name?" } " }` — Fill-In muallif nomini so'raydi; nom hujjatda chiqadi va hujjat xossalariga yoziladi.
**Klaviatura yorliqlari:** Windows: Alt+F9 — kod/natija ko'rinishini almashtirish, F9 — yangilash; Mac: fn+Option+F9 (kod/natija)
**Eslatmalar va cheklovlar:**
- Foydalanuvchi nomi Windows'da **File → Options → General → Personalize your copy of Microsoft Office → User name** da; Mac'da **Word → Preferences → Personal Settings → User Information** da turadi. Nomni shu joylarda ham, hujjat xossalarida ham o'zgartirish mumkin.
- Sahifa Windows va Mac ish stoli uchun; web va mobil ilovada maydon kodlari to'liq qo'llab-quvvatlanmaydi.
**Versiya farqlari:** "Applies To": Word for Microsoft 365, Microsoft 365 for Mac, Word 2021, 2021 for Mac, 2019, 2019 for Mac, 2016 (ro'yxatda Word 2024 yo'q).
**Manba:** https://support.microsoft.com/en-us/word/field-codes-author-field

### COMMENTS maydoni — hujjat izohi xossasi (Comments field)
**Nima:** **Properties** oynasi **Summary** yorlig'idagi **Comments** qutisi mazmunini qo'yadi.
**Qayerda:** **Insert → Quick Parts → Field → Comments**. Xossa: Windows — **File → Info → Properties → Advanced Properties → Summary**; Mac — **File → Properties → Summary**.
**Qadamlar:**
**Sintaksis:** `{ COMMENTS ["NewComments" ] }`
1. `"NewComments"` — ixtiyoriy; Comments qutisining joriy mazmunini almashtiradi. 255 belgidan oshmasligi va qo'shtirnoqda bo'lishi kerak.
**Misol:**
1. `Revision activity: { COMMENTS " { FILLIN "Update Comments property for this revision:" } " }` — Fill-In yangi izoh so'raydi; javob (masalan, "Revisions resulting from management review") maydon o'rnida chiqadi va Properties oynasidagi Comments qutisiga yoziladi.
**Klaviatura yorliqlari:** Windows: Alt+F9 — kod/natija ko'rinishini almashtirish, F9 — yangilash; Mac: fn+Option+F9 (kod/natija)
**Eslatmalar va cheklovlar:**
- manbada qo'shimcha eslatma yo'q.
**Versiya farqlari:** "Applies To": Word for Microsoft 365, Microsoft 365 for Mac, Word 2024, 2024 for Mac, 2021, 2021 for Mac, 2019, 2019 for Mac, 2016.
**Manba:** https://support.microsoft.com/en-us/word/field-codes-comments-field

### DOCPROPERTY maydoni — istalgan hujjat xossasi (DocProperty field)
**Nima:** **Properties** oynasida hozir kiritilgan, nomi ko'rsatilgan hujjat ma'lumotini qo'yadi.
**Qayerda:** **Insert → Quick Parts → Field → DocProperty** → **Property** qutisidan xossa nomini tanlash. Xossalar: **File → Info → Properties → Advanced Properties**.
**Qadamlar:**
**Sintaksis:** `{ DOCPROPERTY "Name" }`
1. `"Name"` — Properties oynasidagi xossa nomi.
**Misol:**
1. `Contact: {DOCPROPERTY Manager \* Upper}` — "Contact:" oldingi matn, DOCPROPERTY — maydon nomi, Manager — majburiy ko'rsatma, `\* Upper` — nomni bosh harflarda chiqaruvchi ixtiyoriy kalit.
2. Properties oynasidagi Manager maydonida Christa Geller yozilgan bo'lsa, natija: `Contact: CHRISTA GELLER`.
**Klaviatura yorliqlari:** Windows: Alt+F9 — kod/natija ko'rinishini almashtirish, F9 — yangilash; Mac: fn+Option+F9 (kod/natija)
**Eslatmalar va cheklovlar:**
- manbada qo'shimcha eslatma yo'q.
**Versiya farqlari:** "Applies To": Word for Microsoft 365, Microsoft 365 for Mac, Word 2024, 2024 for Mac, 2021, 2021 for Mac, 2019, 2016.
**Manba:** https://support.microsoft.com/en-us/word/field-codes-docproperty-field

### DOCVARIABLE maydoni — hujjat o'zgaruvchisi (DocVariable field)
**Nima:** Hujjat o'zgaruvchisiga (document variable) biriktirilgan satrni qo'yadi. Har bir hujjatda VBA orqali qo'shiladigan va o'qiladigan o'zgaruvchilar to'plami bor; bu maydon ularning mazmunini hujjatda ko'rsatish yo'li.
**Qayerda:** **Insert → Quick Parts → Field → DocVariable**.
**Qadamlar:**
**Sintaksis:** `{ DOCVARIABLE "Name" }`
1. `"Name"` — hujjat o'zgaruvchisining nomi.
**Klaviatura yorliqlari:** Windows: Alt+F9 — kod/natija ko'rinishini almashtirish, F9 — yangilash; Mac: fn+Option+F9 (kod/natija)
**Eslatmalar va cheklovlar:**
- Hujjat o'zgaruvchilari haqida ko'proq ma'lumot uchun manba VBA Help'dagi **Variables** xossasini ko'rishni tavsiya qiladi.
- Sahifada misol berilmagan.
**Versiya farqlari:** "Applies To": Word for Microsoft 365, Microsoft 365 for Mac, Word 2024, 2024 for Mac, 2021, 2021 for Mac, 2019, 2016.
**Manba:** https://support.microsoft.com/en-us/word/field-codes-docvariable-field

### FILENAME maydoni — fayl nomi (FileName field)
**Nima:** Hujjatning fayl nomini, **Properties** oynasi **General** yorlig'ida qayd etilganidek, qo'yadi.
**Qayerda:** **Insert → Quick Parts → Field → FileName**.
**Qadamlar:**
**Sintaksis:** `{ FILENAME [Switches] }`
1. `\p` — fayl nomiga joylashuvini (yo'lini) ham qo'shadi.
**Misol:**
1. Har sahifada fayl nomi va yo'lini chiqarish uchun kolontitulga: `Document: { FILENAME \p }`.
**Klaviatura yorliqlari:** Windows: Alt+F9 — kod/natija ko'rinishini almashtirish, F9 — yangilash; Mac: fn+Option+F9 (kod/natija)
**Eslatmalar va cheklovlar:**
- Maydon imkoniyatlari platformaga qarab farq qiladi: ayrim kodlarni Mac'da ko'rish/yangilash mumkin, to'liq qo'yish va tahrirlash uchun Windows ish stoli versiyasi kerak bo'lishi mumkin.
- Kodlar hujjat o'quvchisiga ko'rinishi mumkin — maxfiy ma'lumot (masalan, yo'l) yozishda ehtiyot bo'ling.
**Versiya farqlari:** "Applies To": Word for Microsoft 365, Microsoft 365 for Mac, Word 2024, 2024 for Mac, 2021, 2021 for Mac, 2019, 2016.
**Manba:** https://support.microsoft.com/en-us/word/field-codes-filename-field

### FILESIZE maydoni — fayl hajmi (FileSize field)
**Nima:** Hujjat hajmini baytlarda, **Properties** oynasi **General** yorlig'idagi ma'lumot asosida qo'yadi.
**Qayerda:** **Insert → Quick Parts → Field → FileSize**. Xossa: **File → Info → Properties → Advanced Properties**.
**Qadamlar:**
**Sintaksis:** `{ FILESIZE [Switches ] }`
1. `\k` — natijani kilobaytda (K), butun songacha yaxlitlab ko'rsatadi.
2. `\m` — natijani megabaytda (MB), butun songacha yaxlitlab ko'rsatadi.
**Misol (2 084 228 baytli hujjat):**
1. `{ FILESIZE \k }K` → 2084K
2. `{ FILESIZE \m } MB` → 2 MB
**Klaviatura yorliqlari:** Windows: Alt+F9 — kod/natija ko'rinishini almashtirish, F9 — yangilash; Mac: fn+Option+F9 (kod/natija)
**Eslatmalar va cheklovlar:**
- manbada qo'shimcha eslatma yo'q.
**Versiya farqlari:** "Applies To": Word for Microsoft 365, Microsoft 365 for Mac, Word 2021, 2021 for Mac, 2019, 2019 for Mac, 2016, 2013 (ro'yxatda Word 2024 yo'q).
**Manba:** https://support.microsoft.com/en-us/word/field-codes-filesize-field

### INFO maydoni — hujjat xossasi (umumiy) (Info field)
**Nima:** Faol hujjat yoki shablon haqidagi **Properties** oynasida qayd etilgan ma'lumotni qo'yadi.
**Qayerda:** **Insert → Quick Parts → Field → Info**. Xossalar: **File → Info → Properties → Advanced Properties**.
**Qadamlar:**
**Sintaksis:** `{ [ INFO ] InfoType ["NewValue"] }`
1. `InfoType` — xossa turi; **Field** oynasida tanlanadi. Bu xossalar alohida Word maydonlari sifatida ham mavjud (shuning uchun INFO so'zi ixtiyoriy).
2. `"NewValue"` — ixtiyoriy; Properties oynasini yangilaydi. Yangi qiymat faqat shu xossalar uchun berilishi mumkin: Author, Comments, Keywords, Subject, Title.
**Klaviatura yorliqlari:** Windows: Alt+F9 — kod/natija ko'rinishini almashtirish, F9 — yangilash; Mac: fn+Option+F9 (kod/natija)
**Eslatmalar va cheklovlar:**
- Sahifada misol berilmagan.
**Versiya farqlari:** "Applies To": Word for Microsoft 365, Microsoft 365 for Mac, Word 2024, 2024 for Mac, 2021, 2021 for Mac, 2019, 2019 for Mac, 2016.
**Manba:** https://support.microsoft.com/en-us/word/field-codes-info-field

### KEYWORDS maydoni — kalit so'zlar (Keywords field)
**Nima:** Faol hujjat yoki shablonning **Properties → Summary** yorlig'idagi **Keywords** qutisi mazmunini qo'yadi.
**Qayerda:** **Insert → Quick Parts → Field → Keywords**.
**Qadamlar:**
**Sintaksis:** `{ KEYWORDS ["NewKeywords" ] }`
1. `"NewKeywords"` — ixtiyoriy; Keywords qutisi mazmunini almashtiradi. 255 belgidan uzun bo'lmasligi va qo'shtirnoqda bo'lishi kerak.
**Klaviatura yorliqlari:** Windows: Alt+F9 — kod/natija ko'rinishini almashtirish, F9 — yangilash; Mac: fn+Option+F9 (kod/natija)
**Eslatmalar va cheklovlar:**
- Sahifada misol berilmagan.
**Versiya farqlari:** "Applies To": Word for Microsoft 365, Microsoft 365 for Mac, Word 2024, 2024 for Mac, 2021, 2021 for Mac, 2019, 2019 for Mac, 2016.
**Manba:** https://support.microsoft.com/en-us/word/field-codes-keywords-field

### LASTSAVEDBY maydoni — oxirgi saqlagan shaxs (LastSavedBy field)
**Nima:** Hujjatni oxirgi marta o'zgartirib saqlagan kishining nomini qo'yadi; nom **Properties → Statistics** yorlig'idan olinadi.
**Qayerda:** **Insert → Quick Parts → Field → LastSavedBy**.
**Qadamlar:**
**Sintaksis:** `{ LASTSAVEDBY }` (kalitlari yo'q)
**Misol:**
1. Oxirgi saqlagan kishi A. Gabor bo'lsa, `Revised by { LASTSAVEDBY }` → "Revised by A. Gabor".
**Klaviatura yorliqlari:** Windows: Alt+F9 — kod/natija ko'rinishini almashtirish, F9 — yangilash; Mac: fn+Option+F9 (kod/natija)
**Eslatmalar va cheklovlar:**
- manbada qo'shimcha eslatma yo'q.
**Versiya farqlari:** "Applies To": Word for Microsoft 365, Microsoft 365 for Mac, Word 2024, 2024 for Mac, 2021, 2021 for Mac, 2019, 2016.
**Manba:** https://support.microsoft.com/en-us/word/field-codes-lastsavedby-field

### NUMCHARS maydoni — belgilar soni (NumChars field)
**Nima:** Hujjatdagi belgilar sonini **Properties → Statistics** yorlig'idagi ma'lumot asosida qo'yadi.
**Qayerda:** **Insert → Quick Parts → Field → NumChars**.
**Qadamlar:**
**Sintaksis:** `{ NUMCHARS }`
**Misol:**
1. `{ = { NUMCHARS } / { NUMWORDS } }` — belgilar sonini so'zlar soniga bo'lib, so'zning o'rtacha uzunligini hisoblaydi.
**Klaviatura yorliqlari:** Windows: Alt+F9 — kod/natija ko'rinishini almashtirish, F9 — yangilash; Mac: fn+Option+F9 (kod/natija)
**Eslatmalar va cheklovlar:**
- manbada qo'shimcha eslatma yo'q.
**Versiya farqlari:** "Applies To": Word for Microsoft 365, Microsoft 365 for Mac, Word 2024, 2024 for Mac, 2021, 2021 for Mac, 2019, 2019 for Mac, 2016.
**Manba:** https://support.microsoft.com/en-us/word/field-codes-numchars-field

### NUMPAGES maydoni — sahifalar soni va "Page X of Y" (NumPages field)
**Nima:** Hujjatdagi jami sahifalar sonini **Properties → Statistics** yorlig'idagi ma'lumot asosida qo'yadi.
**Qayerda:** **Insert → Quick Parts → Field → NumPages** (odatda kolontitulda).
**Qadamlar:**
**Sintaksis:** `{ NUMPAGES }`
**"Page X of Y" naqshi:**
1. Kolontitulga quyidagi matn va maydonlarni qo'ying: `Page { PAGE } of { NUMPAGES }` → "Page 12 of 45".
**Sahifa raqamlash 1 dan boshlanmasa:**
1. Boshlang'ich raqamni aniqlang: **Insert → Page Number → Format Page Numbers** → **Start at** qutisi.
2. Jami sonni = (Formula) maydoni bilan hisoblang: `Page { PAGE } of { = (StartingNumber - 1) + { NUMPAGES } }`.
3. Formula sahifasidagi aynan shu misol: raqamlash 47 dan boshlansa, `Page { PAGE } of { = (47 - 1) + { NUMPAGES } }` → "Page 51 of 92".
**Klaviatura yorliqlari:** Windows: Alt+F9 — kod/natija ko'rinishini almashtirish, F9 — yangilash; Mac: fn+Option+F9 (kod/natija)
**Eslatmalar va cheklovlar:**
- Bo'lim ichidagi sahifalar soni uchun SECTIONPAGES maydoniga qarang.
**Versiya farqlari:** "Applies To": Word for Microsoft 365, Microsoft 365 for Mac, Word 2024, 2024 for Mac, 2021, 2021 for Mac, 2019, 2016.
**Manba:** https://support.microsoft.com/en-us/word/field-codes-numpages-field

### NUMWORDS maydoni — so'zlar soni (NumWords field)
**Nima:** Hujjatdagi jami so'zlar sonini **Properties → Statistics** yorlig'idagi ma'lumot asosida qo'yadi.
**Qayerda:** **Insert → Quick Parts → Field → NumWords**.
**Qadamlar:**
**Sintaksis:** `{ NUMWORDS }`
**Misol:**
1. `{ = { NUMCHARS } / { NUMWORDS } }` — so'zning o'rtacha uzunligi.
**Klaviatura yorliqlari:** Windows: Alt+F9 — kod/natija ko'rinishini almashtirish, F9 — yangilash; Mac: fn+Option+F9 (kod/natija)
**Eslatmalar va cheklovlar:**
- manbada qo'shimcha eslatma yo'q.
**Versiya farqlari:** "Applies To": Word for Microsoft 365, Microsoft 365 for Mac, Word 2021, 2021 for Mac, 2019, 2019 for Mac, 2016 (ro'yxatda Word 2024 yo'q).
**Manba:** https://support.microsoft.com/en-us/word/field-codes-numwords-field

### SUBJECT maydoni — hujjat mavzusi (Subject field)
**Nima:** **Properties** oynasidagi **Subject** qutisi mazmunini qo'yadi.
**Qayerda:** **Insert → Quick Parts → Field → Subject**.
**Qadamlar:**
**Sintaksis:** `{ SUBJECT ["NewSubject"] }`
1. `"NewSubject"` — ixtiyoriy; faol hujjat yoki shablon xossalaridagi mavzu matnini almashtiradi. 255 belgidan oshmasin, qo'shtirnoqda bo'lsin.
**Misol:**
1. `{ SUBJECT " { FILLIN "What is the subject of this document?" }" }` — Fill-In mavzuni so'raydi; javob hujjatda chiqadi va Subject qutisiga yoziladi.
**Klaviatura yorliqlari:** Windows: Alt+F9 — kod/natija ko'rinishini almashtirish, F9 — yangilash; Mac: fn+Option+F9 (kod/natija)
**Eslatmalar va cheklovlar:**
- manbada qo'shimcha eslatma yo'q.
**Versiya farqlari:** "Applies To": Word for Microsoft 365, Microsoft 365 for Mac, Word 2024, 2024 for Mac, 2021, 2021 for Mac, 2019, 2019 for Mac, 2016.
**Manba:** https://support.microsoft.com/en-us/word/field-codes-subject-field

### TEMPLATE maydoni — shablon nomi (Template field)
**Nima:** Hujjat shablonining fayl nomini **Properties → Summary** yorlig'idagi ma'lumot asosida qo'yadi.
**Qayerda:** **Insert → Quick Parts → Field → Template**.
**Qadamlar:**
**Sintaksis:** `{ TEMPLATE [Switches ] }`
1. `\p` — fayl nomiga joylashuvini (yo'lini) qo'shadi.
**Misol:**
1. Kolontitulga: `Document: { FILENAME }, based on the { TEMPLATE } document template` → "Document: Harbor Development Proposal.doc, based on the RFP Project.dot document template".
**Klaviatura yorliqlari:** Windows: Alt+F9 — kod/natija ko'rinishini almashtirish, F9 — yangilash; Mac: fn+Option+F9 (kod/natija)
**Eslatmalar va cheklovlar:**
- manbada qo'shimcha eslatma yo'q.
**Versiya farqlari:** "Applies To": Word for Microsoft 365, Microsoft 365 for Mac, Word 2021, 2021 for Mac, 2019, 2019 for Mac, 2016 (ro'yxatda Word 2024 yo'q).
**Manba:** https://support.microsoft.com/en-us/word/field-codes-template-field

### TITLE maydoni — hujjat sarlavhasi xossasi (Title field)
**Nima:** **Properties → Summary** yorlig'idagi **Title** qutisi mazmunini qo'yadi.
**Qayerda:** **Insert → Quick Parts → Field → Title**. Xossa: **File → Info → Properties → Advanced Properties**.
**Qadamlar:**
**Sintaksis:** `{ TITLE ["NewTitle"] }`
1. `"NewTitle"` — ixtiyoriy; Properties oynasidagi joriy sarlavhani almashtiradi. 255 belgidan oshmasin, qo'shtirnoqda bo'lsin.
**Misol:**
1. Kolontitulga: `{ TITLE }, printed by { AUTHOR } on { PRINTDATE \@ "M/d/yyyy h:mm am/pm" }` → "October 2003 Sales Report, printed by A. Gabor on 11/8/2003 4:20 PM".
**Klaviatura yorliqlari:** Windows: Alt+F9 — kod/natija ko'rinishini almashtirish, F9 — yangilash; Mac: fn+Option+F9 (kod/natija)
**Eslatmalar va cheklovlar:**
- "Title" nomli bookmark bo'lsa, `{ Title }` xossani, `{ REF Title }` esa bookmark matnini beradi (REF maydoniga qarang).
**Versiya farqlari:** "Applies To": Word for Microsoft 365, Microsoft 365 for Mac, Word 2024, 2024 for Mac, 2021, 2021 for Mac, 2019, 2019 for Mac, 2016.
**Manba:** https://support.microsoft.com/en-us/word/field-codes-title-field

### USERADDRESS maydoni — foydalanuvchi manzili (UserAddress field)
**Nima:** **Mailing address** qutisidagi manzilni qo'yadi.
**Qayerda:** **Insert → Quick Parts → Field → UserAddress**. Manzil: **File → Options → Advanced → General → Mailing address**.
**Qadamlar:**
**Sintaksis:** `{ USERADDRESS ["NewAddress"] }`
1. `"NewAddress"` — Mailing address qutisidagi manzil o'rniga siz ko'rsatgan manzilni qo'yadi. Manzilni bir satrda yozish yoki satrlarni ENTER / SHIFT+ENTER bilan bo'lish mumkin.
**Misol (ish xatida qaytish manzili):**
1. `{ USERADDRESS }` → Mailing address qutisidagi manzil (namuna: Aaron M. Painter / 123 Killarny Way / Anytown, WA 98001).
2. `{ USERADDRESS "P. J. Loren⏎P.O. BOX 9834⏎ANYTOWN WA 98001" }` → kodda yozilgan manzil chiqadi.
**Klaviatura yorliqlari:** Windows: Alt+F9 — kod/natija ko'rinishini almashtirish, F9 — yangilash; Mac: fn+Option+F9 (kod/natija)
**Eslatmalar va cheklovlar:**
- Satr oralig'i bir xil (single-spaced) bo'lishi uchun SHIFT+ENTER ishlating.
- NewAddress Mailing address qutisi mazmunini o'zgartirmaydi.
- Manba sahifasidagi ikkinchi misol natijasida ism "A. M. Painter" deb ko'rsatilgan (kodda "P. J. Loren") — sahifadagi nomuvofiqlik, OCHIQ SAVOLLAR ga kiritildi.
**Versiya farqlari:** "Applies To": Word for Microsoft 365, Microsoft 365 for Mac, Word 2024, 2024 for Mac, 2021, 2021 for Mac, 2019, 2019 for Mac, 2016, 2013.
**Manba:** https://support.microsoft.com/en-us/word/field-codes-useraddress-field

### USERINITIALS maydoni — foydalanuvchi bosh harflari (UserInitials field)
**Nima:** **Word Options** oynasidagi **Initials** qutisidan foydalanuvchining bosh harflarini qo'yadi.
**Qayerda:** **Insert → Quick Parts → Field → UserInitials**. Qiymat: **File → Options → General → Personalize your copy of Microsoft Office → Initials**.
**Qadamlar:**
**Sintaksis:** `{ USERINITIALS ["NewInitials"] }`
1. `"NewInitials"` — Initials qutisidagi o'rniga siz ko'rsatgan bosh harflarni qo'yadi.
**Klaviatura yorliqlari:** Windows: Alt+F9 — kod/natija ko'rinishini almashtirish, F9 — yangilash; Mac: fn+Option+F9 (kod/natija)
**Eslatmalar va cheklovlar:**
- NewInitials Initials qutisi mazmunini o'zgartirmaydi.
- Sahifada misol berilmagan.
**Versiya farqlari:** "Applies To": Word for Microsoft 365, Microsoft 365 for Mac, Word 2024, 2024 for Mac, 2021, 2021 for Mac, 2019, 2019 for Mac, 2016, 2013.
**Manba:** https://support.microsoft.com/en-us/word/field-codes-userinitials-field

### USERNAME maydoni — foydalanuvchi nomi (UserName field)
**Nima:** **Word Options** oynasidagi **User name** qutisidan foydalanuvchi nomini qo'yadi.
**Qayerda:** **Insert → Quick Parts → Field → UserName**. Qiymat: **File → Options → General → Personalize your copy of Microsoft Office → User name**.
**Qadamlar:**
**Sintaksis:** `{ USERNAME ["NewName"] }`
1. `"NewName"` — User name qutisidagi o'rniga siz ko'rsatgan nomni qo'yadi.
**Klaviatura yorliqlari:** Windows: Alt+F9 — kod/natija ko'rinishini almashtirish, F9 — yangilash; Mac: fn+Option+F9 (kod/natija)
**Eslatmalar va cheklovlar:**
- NewName User name qutisi mazmunini o'zgartirmaydi.
- Sahifada misol berilmagan.
**Versiya farqlari:** "Applies To": Word for Microsoft 365, Microsoft 365 for Mac, Word 2021, 2021 for Mac, 2019, 2019 for Mac, 2016 (ro'yxatda Word 2024 yo'q).
**Manba:** https://support.microsoft.com/en-us/word/field-codes-username-field

## Modul: Sana va vaqt maydonlari (Date and time)

### DATE maydoni — joriy sana (Date field)
**Nima:** Joriy sanani qo'yadi; formatga qarab sana, vaqt yoki ikkalasini ko'rsatishi mumkin. **Insert → Text → Date & Time** tanlanganda Word aynan DATE maydonini qo'yadi.
**Qayerda:** **Insert → Text → Date & Time**; yoki **Insert → Text → Quick Parts → Field → Field names: Date**.
**Qadamlar:**
**Qo'yish:**
1. **Insert** yorlig'i, **Text** guruhida **Quick Parts → Field** ni tanlang.
2. **Field** oynasida **Field names** ostidan **Date** ni bosing.
**Sintaksis:** `{ DATE [ \@ "Date-Time Picture"] [Switches] }`
1. `\@ "Date-Time Picture"` — sukutdagidan boshqa sana formati. Field oynasida format tanlansa, Word mos kalitni o'zi qo'yadi. Ro'yxatda yo'q format uchun **Field Codes** tugmasini bosib, kalitni **Field codes** qutisiga yozing.
2. `\l` — sanani **Date and Time** oynasida oxirgi tanlangan format bilan qo'yadi.
3. `\h` — Hijriy/Oy (Hijri/Lunar) taqvimi.
4. `\s` — Saka Era taqvimi.
**Misollar:**
1. `{ DATE \@ "dddd, MMMM d" }` → Saturday, November 26
2. `{ DATE \@ "h:mm am/pm, dddd, MMMM d" }` → 10:00 AM, Saturday, November 26
**Klaviatura yorliqlari:** Windows: Alt+F9 (kod/natija); Mac: manbada ko'rsatilmagan
**Eslatmalar va cheklovlar:**
- Sahifa Word for Windows uchun; qadamlar Mac va Web'da farq qilishi mumkin. Quick Parts → Field oynasi faqat Windows ish stoli versiyasida.
**Versiya farqlari:** "Applies To": Word for Microsoft 365, Word 2024, 2021, 2019, 2016 (ro'yxatda Mac versiyalari yo'q).
**Manba:** https://support.microsoft.com/en-us/word/field-codes-date-field

### TIME maydoni — joriy vaqt (Time field)
**Nima:** Joriy vaqtni qo'yadi. Sana-vaqt formati kaliti berilmasa, vaqt mintaqaviy sozlamalar bo'yicha ko'rsatiladi.
**Qayerda:** **Insert → Text → Date & Time** (**Update automatically** belgilangan holda); yoki **Insert → Quick Parts → Field → Time**.
**Qadamlar:**
**Sintaksis:** `{ TIME [\@ "Date-Time Picture"] }`
1. `\@ "Date-Time Picture"` — sukutdagidan boshqa format; Field oynasida format tanlansa, Word mos kalitni qo'yadi.
**Misollar:**
1. `{ TIME }` → 11:11 AM (yoki Windows Control Panel mintaqaviy sozlamalaridagi sukut vaqt formati).
2. `{ TIME \@ "h am/pm" }` → 11 AM.
**Klaviatura yorliqlari:** Windows: Alt+F9 — kod/natija ko'rinishini almashtirish, F9 — yangilash; Mac: fn+Option+F9 (kod/natija)
**Eslatmalar va cheklovlar:**
- **Date & Time** oynasida **Update automatically** belgilansa, Word sana yoki vaqtni maydon sifatida qo'yadi; tanlangan formatga qarab `\@` kaliti ishlatiladi.
**Versiya farqlari:** "Applies To": Word for Microsoft 365, Microsoft 365 for Mac, Word 2024, 2024 for Mac, 2021, 2021 for Mac, 2019, 2019 for Mac, 2016.
**Manba:** https://support.microsoft.com/en-us/word/field-codes-time-field

### CREATEDATE maydoni — yaratilgan sana (CreateDate field)
**Nima:** Hujjat hozirgi nomi bilan birinchi marta saqlangan sana va vaqtni qo'yadi. Ma'lumot **Properties → Statistics** yorlig'ida qayd etiladi.
**Qayerda:** **Insert → Text → Quick Parts → Field → CreateDate**.
**Qadamlar:**
**Sintaksis:** `{ CREATEDATE [ \@ "Date-Time Picture"] [Switches]}`
1. `\@ "Date-Time Picture"` — sukutdagidan boshqa sana-vaqt formati (ro'yxatda yo'q format uchun **Field Codes** → **Field codes** qutisiga yozing).
2. `\h` — Hijriy/Oy taqvimi.
3. `\s` — Saka Era taqvimi.
**Misol:**
1. Kolontitulga: `This deposition taken { CREATEDATE \@ "MMMM d, yyyy" }.` → "This deposition taken November 20, 2016."
**Klaviatura yorliqlari:** Windows: Alt+F9; Mac: Fn+Option+F9
**Eslatmalar va cheklovlar:**
- Format tanlanmasa, sana-vaqt Windows Control Panel mintaqaviy sozlamalaridagi formatda chiqadi.
**Versiya farqlari:** "Applies To": Word for Microsoft 365, Microsoft 365 for Mac, Word 2024, 2024 for Mac, 2021, 2021 for Mac, 2019, 2019 for Mac, 2016.
**Manba:** https://support.microsoft.com/en-us/word/field-codes-createdate-field

### SAVEDATE maydoni — oxirgi saqlangan sana (SaveDate field)
**Nima:** Hujjat oxirgi marta saqlangan sana va vaqtni **Properties → Statistics** yorlig'idagi **Modified** ma'lumoti asosida qo'yadi.
**Qayerda:** **Insert → Quick Parts → Field → SaveDate**. Xossa: Windows — **File → Info → Properties → Advanced Properties → Statistics**; Mac — **File → Properties → Statistics**.
**Qadamlar:**
**Sintaksis:** `{ SAVEDATE [\@ "Date-Time Picture"] [Switches]}`
1. `\@ "Date-Time Picture"` — sukutdagidan boshqa format.
2. `\h` — Hijriy/Oy taqvimi.
3. `\s` — Saka Era taqvimi.
**Misol:**
1. Kolontitulga: `Document last changed: { SAVEDATE \@ "d MMMM yyyy 'at' HHmm 'hours' " }` → "Document last changed: 6 November 1996 at 1320 hours".
**Klaviatura yorliqlari:** Windows: Alt+F9 — kod/natija ko'rinishini almashtirish, F9 — yangilash; Mac: fn+Option+F9 (kod/natija)
**Eslatmalar va cheklovlar:**
- Format tanlanmasa, operatsion tizim mintaqa sozlamalaridagi format ishlatiladi: Windows — Control Panel; Mac — **System Settings → General → Language & Region**.
**Versiya farqlari:** "Applies To": Word for Microsoft 365, Microsoft 365 for Mac, Word 2024, 2024 for Mac, 2021, 2021 for Mac, 2019, 2019 for Mac, 2016.
**Manba:** https://support.microsoft.com/en-us/word/field-codes-savedate-field

### PRINTDATE maydoni — oxirgi chop etilgan sana (PrintDate field)
**Nima:** Hujjat oxirgi marta chop etilgan sana va vaqtni **Properties → Statistics** yorlig'ida qayd etilganidek qo'yadi.
**Qayerda:** **Insert → Quick Parts → Field → PrintDate**.
**Qadamlar:**
**Sintaksis:** `{ PRINTDATE [\@ "Date-Time Picture"] [Switches] }`
1. `\@ "Date-Time Picture"` — sukutdagidan boshqa format.
2. `\h` — Hijriy/Oy taqvimi.
3. `\s` — Saka Era taqvimi.
**Misol:**
1. Kolontitulga: `Document { TITLE }, printed { PRINTDATE \@ "d MMMM yyyy 'at' HHmm 'hours' " }` → "Document: Unit Readiness Report, printed 6 November 2003 at 1320 hours".
**Klaviatura yorliqlari:** Windows: Alt+F9; Mac: Option+F9
**Eslatmalar va cheklovlar:**
- Format tanlanmasa, Windows mintaqaviy format sozlamalari ishlatiladi.
- MERGEREC bilan birga noyob hisob-faktura raqami yasash misoli MERGEREC mavzusida.
**Versiya farqlari:** "Applies To": Word for Microsoft 365, Microsoft 365 for Mac, Word 2024, 2024 for Mac, 2021, 2021 for Mac, 2019, 2019 for Mac, 2016.
**Manba:** https://support.microsoft.com/en-us/word/field-codes-printdate-field

### EDITTIME maydoni — tahrirlash vaqti (EditTime field)
**Nima:** **Sahifasi topilmadi.** "List of field codes in Word" ro'yxatida EditTime bandi yo'q va alohida "Field codes: EditTime field" sahifasi shu sessiyada topilmadi. Yagona rasmiy iz: VBA `WdFieldType` sanog'ida `wdFieldEditTime` = 25 ("EditTime field") mavjud.
**Qayerda:** manbada ko'rsatilmagan.
**Qadamlar:**
1. Sintaksis, kalitlar va misol — topilmadi (o'ylab topilmadi).
**Klaviatura yorliqlari:** manbada ko'rsatilmagan
**Eslatmalar va cheklovlar:**
- manbada qo'shimcha eslatma yo'q.
**Versiya farqlari:** manbada ko'rsatilmagan.
**Manba:** https://learn.microsoft.com/en-us/office/vba/api/word.wdfieldtype ; https://support.microsoft.com/en-us/office/list-of-field-codes-in-word-1ad6d91a-55a7-4a8d-b535-cf7888659a51

## Modul: Raqamlash maydonlari (Numbering)

### PAGE maydoni — sahifa raqami (Page field)
**Nima:** Maydon joylashgan sahifaning raqamini qo'yadi. **Insert → Header & Footer → Page Number** bosilib, galereyadan format tanlanganda Word shu maydonni qo'yadi.
**Qayerda:** **Insert → Header & Footer → Page Number**; yoki **Insert → Quick Parts → Field → Page**.
**Qadamlar:**
**Sintaksis:** `{ PAGE [\* Format Switch ] }`
1. `\* Format Switch` — ixtiyoriy; **Page Number Format** oynasidagi (**Insert → Page Number → Format Page Numbers**) **Number format** qutisida tanlangan raqam uslubini bekor qiladi (masalan, `\* Arabic`, `\* roman`, `\* ArabicDash`).
**Misollar (boshqa sahifalardan):**
1. `Page { PAGE } of { NUMPAGES }` — "Page 12 of 45".
2. `Page { PAGE } of Section { SECTION }` — "Page 4 of Section 2".
3. `Page { PAGE } of { SECTIONPAGES }` — "Page 4 of 29".
**Klaviatura yorliqlari:** Windows: Alt+F9 — kod/natija ko'rinishini almashtirish, F9 — yangilash; Mac: fn+Option+F9 (kod/natija)
**Eslatmalar va cheklovlar:**
- PAGE maydoni 32 767 dan nariga sanamaydi.
- Sahifa raqamining belgi formatini o'zgartirish uchun **Page Number** belgi uslubini (character style) o'zgartiring.
**Versiya farqlari:** "Applies To": Word for Microsoft 365, Microsoft 365 for Mac, Word 2024, 2024 for Mac, 2021, 2021 for Mac, 2019, 2016.
**Manba:** https://support.microsoft.com/en-us/word/field-codes-page-field

### SECTION maydoni — bo'lim raqami (Section field)
**Nima:** Joriy bo'limning (section) raqamini qo'yadi.
**Qayerda:** **Insert → Quick Parts → Field → Field names: Section → OK**.
**Qadamlar:**
**Sintaksis:** `{ SECTION }`
**Misol:**
1. Kolontitulga: `Page { PAGE } of Section { SECTION }` → "Page 4 of Section 2".
**Klaviatura yorliqlari:** Windows: Alt+F9; Mac: Option+F9
**Eslatmalar va cheklovlar:**
- manbada qo'shimcha eslatma yo'q.
**Versiya farqlari:** "Applies To": Word for Microsoft 365, Microsoft 365 for Mac, Word 2024, 2024 for Mac, 2021, 2021 for Mac, 2019, 2016.
**Manba:** https://support.microsoft.com/en-us/word/field-codes-section-field

### SECTIONPAGES maydoni — bo'limdagi sahifalar soni (SectionPages field)
**Nima:** Bo'limdagi jami sahifalar sonini qo'yadi.
**Qayerda:** **Insert → Quick Parts → Field → SectionPages**.
**Qadamlar:**
**Sintaksis:** `{ SECTIONPAGES }`
**Misol:**
1. Bo'limlarga ajratilgan hujjat kolontituliga: `Page { PAGE } of { SECTIONPAGES }` → "Page 4 of 29".
**Klaviatura yorliqlari:** Windows: Alt+F9 — kod/natija ko'rinishini almashtirish, F9 — yangilash; Mac: fn+Option+F9 (kod/natija)
**Eslatmalar va cheklovlar:**
- Bu maydondan foydalanganda birinchi bo'limdan keyingi har bir bo'limda sahifa raqamlashni 1 dan qayta boshlash kerak.
**Versiya farqlari:** "Applies To": Word for Microsoft 365, Microsoft 365 for Mac, Word 2021, 2021 for Mac, 2019, 2019 for Mac, 2016 (ro'yxatda Word 2024 yo'q).
**Manba:** https://support.microsoft.com/en-us/word/field-codes-sectionpages-field

### REVNUM maydoni — tahrir (saqlash) soni (RevNum field)
**Nima:** Hujjat tahrirlari sonini **Properties → Statistics** yorlig'idagi ma'lumot asosida qo'yadi. Tahrir raqami hujjat necha marta saqlanganini bildiradi.
**Qayerda:** **Insert → Quick Parts → Field → RevNum**.
**Qadamlar:**
**Sintaksis:** `{ REVNUM }`
**Misol:**
1. Kolontitulga: `{ TITLE }, version: { REVNUM }, printed { PRINTDATE }. { COMMENTS }` → "Quality Control Measures, version: 12, printed 10/11/03. Changes approved by T. Gerrard."
**Klaviatura yorliqlari:** Windows: Alt+F9; Mac: Option+F9
**Eslatmalar va cheklovlar:**
- manbada qo'shimcha eslatma yo'q.
**Versiya farqlari:** "Applies To": Word for Microsoft 365, Microsoft 365 for Mac, Word 2024, 2024 for Mac, 2021, 2021 for Mac, 2019, 2019 for Mac, 2016.
**Manba:** https://support.microsoft.com/en-us/word/field-codes-revnum-field

### SEQ maydoni — ketma-ket raqamlash (Seq / Sequence field)
**Nima:** Hujjatdagi boblar, jadvallar, rasmlar va boshqa elementlarni ketma-ket raqamlaydi. Element va uning SEQ maydoni qo'shilsa, o'chirilsa yoki ko'chirilsa, qolgan SEQ maydonlarini yangilab, yangi tartibni aks ettirish mumkin.
**Qayerda:** Eng oson yo'l: **References → Captions → Insert Caption**; yoki **Insert → Quick Parts → Field → Seq**.
**Qadamlar:**
**Sintaksis:** `{ SEQ Identifier [Bookmark ] [Switches ] }`
1. `Identifier` — raqamlanadigan elementlar qatoriga beriladigan nom. Harf bilan boshlanishi shart; 40 belgigacha (harf, raqam, tag chiziq). Masalan, jadvallar qatori uchun "tables".
2. `Bookmark` — hujjatning boshqa joyidagi elementga murojaat qilish uchun bookmark nomi. Masalan, rasmning SEQ raqamini "Pic2" bookmark'i bilan belgilab, unga `{ SEQ illust Pic2 }` bilan havola qilinadi.
**Kalitlar:**
1. `\c` — eng yaqin oldingi ketma-ketlik raqamini takrorlaydi (kolontitulga bob raqamini qo'yishda foydali).
2. `\h` — maydon natijasini yashiradi (raqamni chop etmasdan SEQ maydoniga havola qilish uchun). Format kaliti (`\*`) ham bo'lsa, `\h` natijani yashirmaydi.
3. `\n` — ko'rsatilgan elementlar uchun keyingi raqamni qo'yadi. Bu sukut holat.
4. `\r n` — raqamni n ga qayta o'rnatadi. `{ SEQ figure \r 3 }` rasm raqamlashni 3 dan boshlaydi.
5. `\s` — "s" dan keyin ko'rsatilgan sarlavha darajasida raqamlashni qayta boshlaydi. `{ SEQ figure \s 2 }` — Heading 2 uslubida qayta boshlanadi.
**Misol — boblarni raqamlash (sarlavhalar uslub bilan formatlanmagan bo'lsa):**
1. Har bob boshiga: `Chapter { SEQ chapter }` → "Chapter 3."
2. Kolontitulda bob raqamini chiqarish: `Page { SEQ chapter \c } - { PAGE }` → "Page 3 - 1".
**Klaviatura yorliqlari:** Windows: Alt+F9 — kod/natija ko'rinishini almashtirish, F9 — yangilash; Mac: fn+Option+F9 (kod/natija)
**Eslatmalar va cheklovlar:**
- Murakkab raqamlangan ro'yxat uchun LISTNUM maydoni yaxshiroq muqobil bo'lishi mumkin.
- Kolontitul, annotatsiya yoki snoskadagi SEQ maydoni asosiy matndagi SEQ raqamlashiga ta'sir qilmaydi.
- SEQ identifikatori TOC (`\c`, `\s`), INDEX (`\s`), TOA (`\s`) maydonlarida va `\#`/`\@` formatidagi `` `element` `` belgisida ishlatiladi.
- SEQ maydonini unlink qilib bo'lmaydi (VBA Field.Unlink sahifasi).
- Sahifa ish stoli versiyalari uchun; "Word for the web maydon kodlarini qo'llab-quvvatlamaydi" deyilgan.
**Versiya farqlari:** "Applies To": Word for Microsoft 365, Microsoft 365 for Mac, Word 2024, 2024 for Mac, 2021, 2021 for Mac, 2019, 2016.
**Manba:** https://support.microsoft.com/en-us/word/field-codes-seq-sequence-field

### LISTNUM maydoni — paragraf ichida raqam (ListNum field)
**Nima:** Paragrafning istalgan joyiga raqamlar to'plamini qo'yadi. LISTNUM maydonlari oddiy yoki ko'p darajali (outline) raqamlangan ro'yxat raqamlashiga qo'shilishi mumkin.
**Qayerda:** **Insert → Quick Parts → Field → ListNum**.
**Qadamlar:**
**Sintaksis:** `{ LISTNUM ["Name"] [Switches] }`
1. `Name` — maydonni muayyan ro'yxat bilan bog'laydi. AUTONUM, AUTONUMOUT va AUTONUMLGL maydonlariga taqlid qilish uchun mos ravishda **NumberDefault**, **OutlineDefault**, **LegalDefault** nomlari ishlatiladi.
2. `\l` — ro'yxatdagi darajani ko'rsatadi (maydonning sukut xatti-harakatini bekor qiladi).
3. `\s` — shu maydon uchun boshlang'ich qiymat (har doim butun son deb olinadi).
**Misollar:**
1. Bitta gap ichida (i), (ii), (iii) raqamlarini hosil qilish: birinchi maydon `{ LISTNUM NumberDefault \l 6}`.
2. Raqamlar bilan bir satrda harflar chiqarish: har bir maydon `{ LISTNUM OutlineDefault \l 4}`.
**Klaviatura yorliqlari:** Windows: Alt+F9 — kod/natija ko'rinishini almashtirish, F9 — yangilash; Mac: fn+Option+F9 (kod/natija)
**Eslatmalar va cheklovlar:**
- manbada qo'shimcha eslatma yo'q.
**Versiya farqlari:** "Applies To": Word for Microsoft 365, Microsoft 365 for Mac, Word 2024, 2024 for Mac, 2021, 2021 for Mac, 2019, 2016.
**Manba:** https://support.microsoft.com/en-us/word/field-codes-listnum-field

### AUTONUM maydoni — eskirgan avtoraqam (AutoNum field)
**Nima:** Paragraflarni ketma-ket raqamlaydi. **Eskirgan** maydon — Word 2000 va undan oldingi versiyalar bilan moslik uchun saqlangan; yangi versiyalarda LISTNUM tavsiya etiladi.
**Qayerda:** **Insert → Quick Parts → Field → AutoNum**.
**Qadamlar:**
**Sintaksis:** `{ AUTONUM [Switches ] }`
1. `\s` — ajratuvchi belgini belgilaydi; belgi kalitdan keyin darhol yoziladi.
**Klaviatura yorliqlari:** Windows: Alt+F9 — kod/natija ko'rinishini almashtirish, F9 — yangilash; Mac: fn+Option+F9 (kod/natija)
**Eslatmalar va cheklovlar:**
- AUTONUM maydonini qo'lda yangilab bo'lmaydi.
- Ichki sarlavha uslublari bilan formatlangan paragraflarda har keyingi sarlavha darajasida raqamlash 1 dan qayta boshlanadi. AUTONUM li sarlavhalardan keyin AUTONUM li oddiy matn paragraflari kelsa, har sarlavhadan keyin matn raqamlashi 1 dan boshlanadi. Sarlavhalarda AUTONUM bo'lmasa, matn paragraflari butun hujjat bo'ylab uzluksiz raqamlanadi.
- IF maydoni ichiga joylansa, natijasi ko'rsatilmaydi.
- Sahifada misol berilmagan.
**Versiya farqlari:** "Applies To": Word for Microsoft 365, Microsoft 365 for Mac, Word 2024, 2024 for Mac, 2021, 2021 for Mac, 2019, 2016.
**Manba:** https://support.microsoft.com/en-us/word/field-codes-autonum-field

### AUTONUMLGL maydoni — eskirgan yuridik raqamlash (AutoNumLgl field)
**Nima:** Paragraflarni yuridik va texnik nashrlar uchun (1.2.3 ko'rinishida) raqamlaydi. **Eskirgan** — faqat oldingi versiyalarda yaratilgan hujjatlar bilan moslik uchun; yangi hujjatlarda ko'p darajali ro'yxat, sarlavha raqamlash yoki LISTNUM tavsiya etiladi.
**Qayerda:** **Insert → Quick Parts → Field → AutoNumLgl**.
**Qadamlar:**
**Qo'llash:**
1. Sarlavhalarni ichki sarlavha uslublari (Heading) bilan formatlang.
2. Har bir sarlavha paragrafi boshiga AUTONUMLGL maydonini qo'ying — raqamlar uslubga mos sarlavha darajasini aks ettiradi.
**Sintaksis:** `{ AUTONUMLGL [Switches ] }`
1. `\e` — raqamni yuridik formatda, oxirgi nuqtasiz ko'rsatadi.
2. `\s` — ajratuvchi belgini belgilaydi; belgi kalitdan keyin darhol yoziladi.
**Klaviatura yorliqlari:** Windows: Alt+F9 — kod/natija ko'rinishini almashtirish, F9 — yangilash; Mac: fn+Option+F9 (kod/natija)
**Eslatmalar va cheklovlar:**
- Qo'lda yangilab bo'lmaydi.
- Oddiy matn paragraflariga qo'yilsa, oldingi sarlavha raqami paragraf raqamiga qo'shiladi: sarlavha 1.2.3 bo'lsa, matn paragraflari 1.2.3.1, 1.2.3.2, 1.2.3.3 ...
- IF maydoni ichiga joylansa, natijasi ko'rsatilmaydi.
**Versiya farqlari:** "Applies To": Word for Microsoft 365, Microsoft 365 for Mac, Word 2021, 2021 for Mac, 2019, 2019 for Mac, 2016 (ro'yxatda Word 2024 yo'q).
**Manba:** https://support.microsoft.com/en-us/word/field-codes-autonumlgl-field

### AUTONUMOUT maydoni — eskirgan outline raqamlash (AutoNumOut field)
**Nima:** Paragraflarni outline (reja) uslubida avtomatik raqamlaydi. **Eskirgan** — Word 2000 va oldingi versiyalar bilan moslik uchun; yangi hujjatlarda ichki sarlavha uslublari va zamonaviy raqamlash (raqamlangan ro'yxat yoki LISTNUM) ishlatiladi.
**Qayerda:** **Insert → Quick Parts → Field → AutoNumOut**.
**Qadamlar:**
**Qo'llash:**
1. Sarlavhalarni ichki sarlavha uslublari bilan formatlang.
2. Har bir sarlavha paragrafi boshiga AUTONUMOUT maydonini qo'ying.
**Sintaksis:** `{ AUTONUMOUT }` (kalitlari yo'q)
**Klaviatura yorliqlari:** Windows: Alt+F9; Mac: manbada ko'rsatilmagan
**Eslatmalar va cheklovlar:**
- Qo'lda yangilab bo'lmaydi.
- IF maydoni ichiga joylansa, natijasi ko'rsatilmaydi.
**Versiya farqlari:** "Applies To": Word for Microsoft 365, Microsoft 365 for Mac, Word 2024, 2024 for Mac, 2021, 2021 for Mac, 2019, 2019 for Mac, 2016.
**Manba:** https://support.microsoft.com/en-us/word/field-codes-autonumout-field

## Modul: Havola va ko'rsatkich maydonlari (Links and references)

### REF maydoni — bookmark mazmuni va o'zaro havola (Ref field)
**Nima:** Ko'rsatilgan bookmark ifodalagan matn yoki grafikani qo'yadi. Bookmark faol hujjatda aniqlangan bo'lishi shart (boshqa hujjatdan olish uchun INCLUDEPICTURE yoki INCLUDETEXT). **Cross-reference** buyrug'i o'zaro havolalarni aynan REF maydonlari bilan yasaydi.
**Qayerda:** **Insert → Links → Cross-reference**; yoki **Insert → Quick Parts → Field → Ref → Bookmark name**.
**Qadamlar:**
**Sintaksis:** `{ [REF] Bookmark [Switches ] }`
1. `Bookmark` — bookmark nomi. Bookmark belgilagan matnda paragraf belgisi bo'lsa, REF maydonidan oldingi matn bookmark ichidagi paragraf formatini oladi.
**Kalitlar:**
1. `\d` — ketma-ketlik raqamlari (masalan, bob raqami) bilan sahifa raqamlarini ajratuvchi belgilarni ko'rsatadi.
2. `\f` — bookmark belgilagan snoska, oxirgi izoh yoki annotatsiya raqamini oshiradi va mos izoh matnini qo'yadi. Misol: "Note1" bookmark'i 1-snoska belgisini belgilaydi; `{ REF Note1 \f }` 2-snoskadan keyin qo'yilsa, matnda "3" belgisi chiqadi va snoska oynasiga 1-snoska matni qo'yiladi.
3. `\h` — bookmark qo'yilgan paragrafga giperhavola yasaydi.
4. `\n` — havola qilingan paragrafning to'liq paragraf raqamini oxirgi nuqtalarsiz ko'rsatadi. Oldingi darajalar haqidagi ma'lumot, agar u joriy daraja tarkibiga kirmasa, ko'rsatilmaydi.
5. `\p` — maydonning bookmark'ga nisbatan o'rnini "above" yoki "below" so'zi bilan ko'rsatadi. REF bookmark'dan oldin tursa — "below", keyin tursa — "above", bookmark ichida tursa — xato. `\n`, `\r`, `\w` bilan birga ishlatilsa, natija oxiriga "above"/"below" qo'shiladi.
6. `\r` — bookmark'li paragrafning to'liq raqamini nisbiy kontekstda (raqamlash sxemasidagi o'rniga nisbatan), oxirgi nuqtalarsiz qo'yadi.
7. `\t` — `\n`, `\r` yoki `\w` bilan birga ishlatilganda ajratuvchi bo'lmagan / raqam bo'lmagan matnni tashlaydi. Masalan, "Section 1.01" ga havolada faqat "1.01" chiqadi.
8. `\w` — bookmark'li paragraf raqamini hujjatning istalgan joyidan to'liq kontekstda qo'yadi. Masalan, "ii." paragrafiga havola "1.a.ii" natija beradi.
**Misol (ASK bilan):**
1. `{ ASK unitcost "What's the cost per unit?" }` — yangilanganda foydalanuvchidan birlik narxini so'raydi va javobni "unitcost" bookmark'iga yozadi.
2. `{ REF unitcost }` — shu qiymatni hujjatda ko'rsatadi.
**Klaviatura yorliqlari:** Windows: Alt+F9 — kod/natija ko'rinishini almashtirish, F9 — yangilash; Mac: fn+Option+F9 (kod/natija)
**Eslatmalar va cheklovlar:**
- Ko'p hollarda REF so'zi o'rniga bookmark nomining o'zini yozish kifoya. REF majburiy bo'ladigan holat: bookmark nomi Word maydon nomi bilan bir xil bo'lsa. Masalan, `{ REF Title }` "Title" bookmark matnini, `{ Title }` esa Summary yorlig'idagi Title qutisi mazmunini beradi.
- Shu hujjatning boshqa joyidan nusxalangan matn **Paste Special** (**Home → Clipboard → Paste**) bilan qo'yilganda, Word INTER_LINKn bookmark'li REF maydonini qo'yadi (n avtomatik oshadi). INTER_LINKn bookmark'ini tahrirlamang; bunday REF maydonlari mail merge asosiy hujjatida birlashtirishda xatoga olib kelishi mumkin.
- `\!` kaliti REF natijasidagi ichki maydonlar yangilanishini to'xtatadi ("Umumiy kalitlar" moduli).
**Versiya farqlari:** "Applies To": Word for Microsoft 365, Microsoft 365 for Mac, Word 2024, 2024 for Mac, 2021, 2021 for Mac, 2019, 2016.
**Manba:** https://support.microsoft.com/en-us/word/field-codes-ref-field

### PAGEREF maydoni — bookmark sahifa raqami (PageRef field)
**Nima:** O'zaro havola uchun bookmark joylashgan sahifaning raqamini qo'yadi.
**Qayerda:** **Insert → Links → Cross-reference** (**Insert reference to: Page number**); yoki **Insert → Quick Parts → Field → PageRef**.
**Qadamlar:**
**Sintaksis:** `{ PAGEREF Bookmark [\* Format Switch ] }`
1. `\* Format Switch` — ixtiyoriy; **Page Number Format** oynasidagi **Number format** da tanlangan raqam uslubini bekor qiladi.
2. `\h` — bookmark qo'yilgan paragrafga giperhavola yasaydi.
3. `\p` — maydonning manba bookmark'ga nisbatan o'rnini ko'rsatadi. PAGEREF boshqa sahifada bo'lsa "on page #" satri ishlatiladi; shu sahifaning o'zida bo'lsa, faqat "above" yoki "below" qaytariladi.
**Misol:**
1. "Worldpop1990" bookmark'i 1990-yil raqamlari jadvalini belgilaydi. Matn: `... for 1990 figures, see the table { PAGEREF Worldpop1990 \p }.`
2. Natija: "... see the table above."
**Klaviatura yorliqlari:** Windows: Alt+F9 — kod/natija ko'rinishini almashtirish, F9 — yangilash; Mac: fn+Option+F9 (kod/natija)
**Eslatmalar va cheklovlar:**
- GOTOBUTTON ichida sahifaga o'tish uchun ishlatilishi mumkin (GOTOBUTTON misoliga qarang).
**Versiya farqlari:** "Applies To": Word for Microsoft 365, Microsoft 365 for Mac, Word 2024, 2024 for Mac, 2021, 2021 for Mac, 2019, 2016.
**Manba:** https://support.microsoft.com/en-us/word/field-codes-pageref-field

### NOTEREF maydoni — snoska belgisiga havola (NoteRef field)
**Nima:** Bookmark bilan belgilangan snoska yoki oxirgi izoh havola belgisini qo'yadi — bitta izohga bir necha marta havola qilish yoki izohlarga o'zaro havola berish uchun. Izohlar tartibi o'zgarsa, NOTEREF natijasi yangi raqamlashni aks ettiradi.
**Qayerda:** **Insert → Quick Parts → Field → NoteRef**.
**Qadamlar:**
**Sintaksis:** `{ NOTEREF Bookmark [Switches] }`
1. `Bookmark` — snoska/oxirgi izoh havola belgisiga tegishli bookmark nomi. Bookmark izoh oynasidagi emas, hujjat matnidagi havola belgisini belgilashi kerak. Bookmark bo'lmasa, uni yaratish kerak.
2. `\f` — belgini Footnote Reference yoki Endnote Reference uslubidagi belgi formati bilan qo'yadi.
3. `\h` — bookmark'li snoskaga giperhavola qo'yadi.
4. `\p` — snoska/izohning nisbiy o'rnini qo'yadi: NOTEREF bookmark'dan oldin bo'lsa "below", keyin bo'lsa "above", ichida bo'lsa xato.
**Misol:**
1. "Brun" bookmark'i 3-snoska belgisini belgilaydi. Boshqa snoskadagi matn: `... (see note { NOTEREF Brun } ).`
2. Yangilangach: "... (see note 3)."
**Klaviatura yorliqlari:** Windows: Alt+F9; Mac: manbada ko'rsatilmagan
**Eslatmalar va cheklovlar:**
- NOTEREF oldingi versiyalardagi FtnRef maydonining o'rnini bosgan; FtnRef maydonlari bor hujjat ochilsa, ular qoladi va to'g'ri ishlaydi.
**Versiya farqlari:** "Applies To": Word for Microsoft 365, Microsoft 365 for Mac, Word 2024, 2024 for Mac, 2021, 2021 for Mac, 2019, 2019 for Mac, 2016.
**Manba:** https://support.microsoft.com/en-us/word/field-codes-noteref-field

### STYLEREF maydoni — uslub bo'yicha matn, kolontitulda bob nomi (StyleRef field)
**Nima:** Ko'rsatilgan uslub bilan formatlangan matnni qo'yadi. Kolontitulga qo'yilganda joriy sahifadagi shu uslubli birinchi yoki oxirgi matnni chiqaradi — lug'at uslubidagi kolontitullar (har sahifada joriy bob/sarlavha nomi) yasash imkonini beradi.
**Qayerda:** **Insert → Quick Parts → Field → StyleRef** (odatda header/footer ichida).
**Qadamlar:**
**Sintaksis:** `{ STYLEREF StyleIdentifier [Switches ] }`
1. `StyleIdentifier` — ko'rsatiladigan matnga qo'llangan uslub nomi (paragraf yoki belgi uslubi). Nomda bo'sh joy bo'lsa, qo'shtirnoqqa oling.
**Kalitlar:**
1. `\l` — joriy sahifadagi shu uslubli **oxirgi** matnni qo'yadi (Word sahifani yuqoridan pastga emas, pastdan yuqoriga qidiradi).
2. `\n` — havola qilingan paragrafning to'liq paragraf raqamini oxirgi nuqtalarsiz ko'rsatadi.
3. `\p` — maydonning havola qilingan paragrafga nisbatan o'rnini "above"/"below" bilan ko'rsatadi (oldin — "below", keyin — "above", ichida — xato).
4. `\r` — paragrafning to'liq raqamini nisbiy kontekstda, oxirgi nuqtalarsiz qo'yadi.
5. `\t` — `\n`, `\r`, `\w` bilan birga: raqam bo'lmagan matnni tashlaydi ("Section 1.01" → "1.01").
6. `\w` — paragraf raqamini to'liq kontekstda qo'yadi ("ii." → "1.a.ii").
**Misol 1 — kolontitulda sarlavha:**
1. Header'ga: `On this page: { STYLEREF "Heading 3" }` → "On this page: Summary of Sales by Region" (joriy sahifadagi birinchi Heading 3 paragrafi).
**Misol 2 — lug'at uslubidagi kolontitul:**
1. A'zolar ro'yxatida har bir a'zoning familiyasiga belgi uslubi ("Last Name") qo'llang.
2. Header'ga: `{ STYLEREF "Last Name" } — { STYLEREF "Last Name" \l }` → "Ackerman — Berg" (sahifadagi birinchi va oxirgi familiya).
**Klaviatura yorliqlari:** Windows: Alt+F9 — kod/natija ko'rinishini almashtirish, F9 — yangilash; Mac: fn+Option+F9 (kod/natija)
**Eslatmalar va cheklovlar:**
- **Qidiruv tartibi maydon joyiga bog'liq:**
- Hujjat matnida: maydondan orqaga qarab qidiradi; topilmasa — oldinga.
- Snoska, annotatsiya, oxirgi izohda: havola belgisidan orqaga; topilmasa — oldinga.
- Kolontitulda (chop etilgan hujjat uchun): joriy sahifani yuqoridan pastga; topilmasa — sahifa boshidan hujjat boshigacha, so'ng sahifa oxiridan hujjat oxirigacha. `\l` bilan — sahifa pastidan hujjat boshiga, keyin oxiriga.
- Kolontitulda (onlayn hujjat uchun): maydon joylashgan bo'limni boshidan; topilmasa — bo'lim oxiridan hujjat oxirigacha.
**Versiya farqlari:** "Applies To": Word for Microsoft 365, Microsoft 365 for Mac, Word 2024, 2024 for Mac, 2021, 2021 for Mac, 2019, 2016.
**Manba:** https://support.microsoft.com/en-us/word/field-codes-styleref-field

### HYPERLINK maydoni — giperhavola (Hyperlink field)
**Nima:** Giperhavola — boshqa joyga o'tkazuvchi "faol nuqta": diskdagi yoki tarmoqdagi fayl, internet manzili, bookmark yoki slayd. Maydonda foydalanuvchi bosadigan ko'rinadigan matn bo'ladi (odatda ko'k va tagi chizilgan).
**Qayerda:** **Insert → Links → Hyperlink**; yoki **Insert → Quick Parts → Field → Hyperlink**.
**Qadamlar:**
**Sintaksis:** `{ HYPERLINK "Filename" [Switches ] }`
1. `"Filename"` — o'tiladigan manzil. Bo'sh joyli uzun nom qo'shtirnoqqa olinadi; yo'lda bitta teskari chiziq o'rniga ikkita yoziladi: `"C:\\My Documents\\Manual.doc"`. Internet manzillarida protokol ko'rsatiladi: `"http://www.microsoft.com/"`, `"mailto:someone@example.com"`.
**Kalitlar:**
1. `\l` — fayl ichidagi joy (masalan, bookmark).
2. `\m` — server tomonidagi tasvir xaritasi (image map) uchun havolaga koordinatalar qo'shadi.
3. `\n` — manzilni yangi oynada ochadi.
4. `\o` — havola uchun ScreenTip matni.
5. `\t` — havola qaysi nishonga (target) ochilishini ko'rsatadi; freymli sahifadan tashqarida ochish uchun ishlatiladi. Variantlar: `"_top"` — butun sahifa; `"_self"` — shu freym; `"_blank"` — yangi oyna; `"_parent"` — ota freym. Kalitsiz sukut — Page Default (none).
**Misol:**
1. `Click { HYPERLINK "C:\\My Documents\\budget.xls" } for more information.` → "Click 1999 Budget for more information." — ko'k matn bosilganda My Documents papkasidagi Budget.xls ochiladi.
2. `{ Hyperlink "filename" \t "_top" }` — manzil freymda emas, butun brauzer oynasida ochiladi.
**Klaviatura yorliqlari:** Windows: Alt+F9 — kod/natija ko'rinishini almashtirish, F9 — yangilash; Mac: fn+Option+F9 (kod/natija)
**Eslatmalar va cheklovlar:**
- Ko'rinadigan matn ("1999 Budget") maydon sintaksisiga kirmaydi; uni ustidan yozib tahrirlash mumkin.
- Tahrirlash: o'ng tugma → **Edit Hyperlink** (alohida oyna).
- Kodlar o'quvchiga ko'rinishi mumkin — maxfiy yo'l/manzil yozmang.
**Versiya farqlari:** "Applies To": Word for Microsoft 365, Microsoft 365 for Mac, Word 2024, 2024 for Mac, 2021, 2021 for Mac, 2019, 2016.
**Manba:** https://support.microsoft.com/en-us/word/field-codes-hyperlink-field

### GOTOBUTTON maydoni — o'tish tugmasi (GoToButton field)
**Nima:** O'tish buyrug'ini qo'yadi — uzun onlayn hujjatlarni ko'rishda yordam beradi. Natija ikki marta bosilganda Word kursorni ko'rsatilgan joyga ko'chiradi. Ko'pincha HYPERLINK yaxshiroq muqobil.
**Qayerda:** **Insert → Quick Parts → Field → GoToButton**.
**Qadamlar:**
**Sintaksis:** `{ GOTOBUTTON Destination DisplayText }`
1. `Destination` — bookmark, sahifa raqami yoki snoska/annotatsiya kabi element. Sahifa raqami **Cross-reference** buyrug'i bilan qo'yilgan havola bo'lishi mumkin. Sahifadan boshqa elementlar uchun harf va raqam: `s` — bo'lim (Section), `l` — satr (Line), `f` — snoska (Footnote), `a` — annotatsiya (Annotation). Masalan, uchinchi bo'limga o'tish — `s3`.
2. `DisplayText` — "tugma" sifatida ko'rinadigan matn yoki grafika. Matn yoki grafika beruvchi maydon (masalan, Bookmark yoki INCLUDEPICTURE) ishlatish mumkin.
**Misol 1:**
1. "Summary" bookmark sifatida aniqlangan. `Double-click { GOTOBUTTON Summary here } to jump to the summary.` → "Double-click here to jump to the summary."
**Misol 2 (sahifaga o'tish):**
1. **Cross-reference** oynasida elementni tanlab, **Insert reference to** da **Page Number** ni belgilab PAGEREF maydonini qo'ying.
2. "p" harfi va PAGEREF maydonini qo'shtirnoqqa oling: `{ GOTOBUTTON "p { PAGEREF _Ref317041789 }" <tugma grafikasi> }`.
**Klaviatura yorliqlari:** Windows: Alt+F9; Mac: Option+F9
**Eslatmalar va cheklovlar:**
- Raqam elementning haqiqiy nomerini emas, tartibini bildiradi: "f4" — havola belgisi qanday bo'lishidan qat'i nazar, hujjatdagi to'rtinchi snoska.
- DisplayText natijada bir satrda turishi shart, aks holda xato chiqadi.
**Versiya farqlari:** "Applies To": Word for Microsoft 365, Microsoft 365 for Mac, Word 2024, 2024 for Mac, 2021, 2021 for Mac, 2019, 2019 for Mac, 2016.
**Manba:** https://support.microsoft.com/en-us/word/field-codes-gotobutton-field

### INCLUDETEXT maydoni — boshqa hujjat matnini qo'shish (IncludeText field)
**Nima:** Kodda ko'rsatilgan hujjatdagi matn va grafikani qo'yadi — butun hujjatni yoki bookmark bilan belgilangan qismini. Avval Include maydoni deb atalgan.
**Qayerda:** **Insert → Quick Parts → Field → IncludeText**.
**Qadamlar:**
**Sintaksis:** `{ INCLUDETEXT "FileName" [Bookmark ] [Switches ] }`
1. `"FileName"` — hujjat nomi va joyi. Bo'sh joyli nom qo'shtirnoqda; yo'lda qo'sh teskari chiziq: `"C:\\My Documents\\Manual.doc"`.
2. `Bookmark` — Word hujjatining qo'shiladigan qismini belgilovchi bookmark nomi.
3. `\!` — qo'yilgan matndagi maydonlarni, ular avval manba hujjatda yangilanmaguncha, Word yangilashiga yo'l qo'ymaydi.
4. `\c ClassName` — fayl format konvertori. Manbada keltirilgan sinf nomlari: WordPerfect 6.x — `WordPerfect6x`; WordPerfect 5.x for Windows — `WrdPrfctWin`.
**Misol:**
1. `{ INCLUDETEXT "C:\\Winword\\Port Development RFP" Summary }` — faylning Summary bookmark'i belgilagan qismini qo'yadi.
**Klaviatura yorliqlari:** Windows: Alt+F9; **Ctrl+Shift+F7** — qo'yilgan matndagi o'zgarishni manba hujjatga qaytarish; Mac: manbada ko'rsatilmagan
**Eslatmalar va cheklovlar:**
- Manba Word hujjati bo'lsa, qo'yilgan matnni tahrirlab, o'zgarishlarni manba hujjatga qaytarib saqlash mumkin: matnni tahrirlang va **Ctrl+Shift+F7** ni bosing.
- INCLUDETEXT OLE'dan foydalanmaydi.
- Kodlar o'quvchiga ko'rinishi mumkin — maxfiy ma'lumot yozmang.
**Versiya farqlari:** "Applies To": Word for Microsoft 365, Microsoft 365 for Mac, Word 2024, 2024 for Mac, 2021, 2021 for Mac, 2019, 2016.
**Manba:** https://support.microsoft.com/en-us/word/field-codes-includetext-field

### INCLUDEPICTURE maydoni — bog'langan rasm (IncludePicture field)
**Nima:** Kodda ko'rsatilgan grafikani qo'yadi.
**Qayerda:** **Insert → Insert Picture from File** → rasm faylini tanlash → **Insert** tugmasi yonidagi strelka → **Link to File**.
**Qadamlar:**
**Sintaksis:** `{ INCLUDEPICTURE "FileName" [Switches ] }`
1. `"FileName"` — grafik fayl nomi va joyi; bo'sh joyli nom qo'shtirnoqda, yo'lda qo'sh teskari chiziq: `"C:\\Manual\\Art\\Art 22.gif"`.
2. `\c Converter` — ishlatiladigan grafik filtr; filtr fayl nomi .flt kengaytmasisiz yoziladi (masalan, Pictim32.flt uchun `pictim32`).
3. `\d` — grafik ma'lumotni hujjat bilan saqlamay, fayl hajmini kamaytiradi.
**Klaviatura yorliqlari:** Windows: Alt+F9 — kod/natija ko'rinishini almashtirish, F9 — yangilash; Mac: fn+Option+F9 (kod/natija)
**Eslatmalar va cheklovlar:**
- INCLUDEPICTURE oldingi versiyalardagi Import maydonining o'rnini bosgan; Import maydonlari bor hujjatda ular qoladi va to'g'ri ishlaydi.
- Shu maydon qo'ygan grafikani ikki marta bossangiz, lentada **Picture Tools Format** yorlig'i chiqadi. Grafikani Word chizish vositalarisiz o'zgartirish uchun uni yaratilgan ilovada tahrirlang va Word'da maydonni yangilang.
- Word grafik fayl formatini tanimasa, **Insert Picture** oynasidagi **Files of type** ro'yxatini tekshiring — u tizimga o'rnatilgan grafik filtrlarni ko'rsatadi.
- Sahifada alohida misol berilmagan.
**Versiya farqlari:** "Applies To": Word for Microsoft 365, Microsoft 365 for Mac, Word 2024, 2024 for Mac, 2021, 2021 for Mac, 2019, 2016.
**Manba:** https://support.microsoft.com/en-us/word/field-codes-includepicture-field

### LINK maydoni — OLE bog'lanish (Link field)
**Nima:** Boshqa ilovadagi ma'lumotni OLE yordamida Word hujjatiga bog'laydi. Boshqa ilovadan nusxalangan ma'lumot **Paste Special** bilan qo'yilganda Word shu maydonni qo'yadi.
**Qayerda:** **Home → Clipboard → Paste (strelka) → Paste Special**.
**Qadamlar:**
**Sintaksis:** `{ LINK ClassName "FileName" [PlaceReference ] [Switches ] }`
1. `ClassName` — bog'langan ma'lumotning ilova turi (masalan, Excel diagrammasi uchun "Excel.Chart.8"). Word buni manba ilovadan aniqlaydi.
2. `"FileName"` — manba fayl nomi va joyi; yo'lda qo'sh teskari chiziq: `"C:\\MSOffice\\Excel\\Rfp\\Budget.xls"`.
3. `PlaceReference` — manba faylning bog'lanayotgan qismi: Excel kitobi uchun katak havolasi yoki nomlangan diapazon; Word hujjati uchun bookmark.
**Kalitlar:**
1. `\a` — LINK maydonini avtomatik yangilaydi; qo'lda yangilash uchun bu kalitni o'chiring.
2. `\b` — obyektni bitmap sifatida qo'yadi.
3. `\d` — grafik ma'lumot hujjat bilan saqlanmaydi (fayl hajmi kamayadi).
4. `\f` — obyekt formatini yangilash usuli: 0 — manba fayl formatini saqlash; 1 — qo'llab-quvvatlanmaydi; 2 — qabul qiluvchi hujjat formatiga moslash; 3 — qo'llab-quvvatlanmaydi; 4 — manba formatini saqlash (manba Excel kitobi bo'lsa); 5 — qabul qiluvchi hujjat formatiga moslash (manba Excel kitobi bo'lsa).
5. `\h` — HTML formatidagi matn sifatida.
6. `\p` — rasm (picture) sifatida.
7. `\r` — RTF formatida.
8. `\t` — faqat matn formatida.
9. `\u` — Unicode matn sifatida.
**Misol:**
1. `{ LINK Excel.Sheet.8 "C:\\My Documents\\Profits.xls" "Sheet1!R1C1:R4C4" \a \p }` — Excel varag'idan kataklar diapazonini qo'yadi; `\a` varaq Excel'da o'zgarganda Word'dagi ma'lumot yangilanishini ta'minlaydi.
**Klaviatura yorliqlari:** Windows: Alt+F9; Mac: manbada ko'rsatilmagan
**Eslatmalar va cheklovlar:**
- Sahifa Word for Windows uchun; Mac va Web'da qadamlar farq qilishi mumkin.
- Kodlar o'quvchiga ko'rinishi mumkin — maxfiy ma'lumot yozmang.
**Versiya farqlari:** "Applies To": Word for Microsoft 365, Microsoft 365 for Mac, Word 2024 for Mac, 2021, 2021 for Mac, 2019, 2016.
**Manba:** https://support.microsoft.com/en-us/word/field-codes-link-field

### EMBED maydoni — joylangan OLE obyekt (Embed field)
**Nima:** OLE'ni qo'llab-quvvatlaydigan boshqa ilovada yaratilgan obyektni joylaydi. Obyekt (masalan, Excel varag'i) qo'yilganda Word bu maydonni o'zi qo'yadi.
**Qayerda:** **Insert → Text → Object**; yoki **Home → Clipboard → Paste (strelka) → Paste Special**.
**Qadamlar:**
**Sintaksis:** `{ EMBED ClassName [Switches] }`
1. `ClassName` — konteyner ilova nomi (masalan, Microsoft Excel). Bu ko'rsatmani o'zgartirib bo'lmaydi.
2. `\* MERGEFORMAT` — oldingi natijaning o'lcham va qirqimini yangi natijaga qo'llaydi. Yangilashda o'lcham/qirqim saqlanishi uchun bu kalitni o'chirmang.
**Misol:**
1. `{ EMBED MSGraph.Chart.8 \* MERGEFORMAT }` — hujjatga joylangan Microsoft Graph obyektini ko'rsatadi.
**Klaviatura yorliqlari:** Windows: Alt+F9; Mac: manbada ko'rsatilmagan
**Eslatmalar va cheklovlar:**
- EMBED **Field** oynasida yo'q va uni qo'lda qo'yib bo'lmaydi; lekin mavjud EMBED maydonidagi kalitlarni bevosita o'zgartirish mumkin.
- Sahifa Word for Windows uchun.
**Versiya farqlari:** "Applies To": Word for Microsoft 365, Word 2024, 2021, 2019, 2016 (ro'yxatda Mac versiyalari yo'q).
**Manba:** https://support.microsoft.com/en-us/word/field-codes-embed-field

### AUTOTEXT maydoni — AutoText yozuvi (AutoText field)
**Nima:** AutoText yozuvini qo'yadi. Yozuvni to'g'ridan-to'g'ri qo'yish o'rniga maydon ishlatilsa, yozuv qayta aniqlangandan keyin Word hujjatdagi AUTOTEXT maydonlarini yangilay oladi.
**Qayerda:** **Insert → Quick Parts → Field → AutoText** → **AutoText name** ostidan yozuvni tanlash.
**Qadamlar:**
**Qo'llash:**
1. Avval AutoText yozuvini aniqlang.
2. Kerakli joylarga AUTOTEXT maydonini qo'ying.
3. Yozuv o'zgarsa, o'zgarish aks etishi uchun hujjatdagi AUTOTEXT maydonlarini yangilang.
**Sintaksis:** `{ AUTOTEXT AutoTextEntry }`
1. `AutoTextEntry` — AutoText yozuvining nomi.
**Misol:**
1. `{ AUTOTEXT Disclaimer }` — yangilanganda "Disclaimer" yozuvi uchun hozir aniqlangan matnni qo'yadi.
**Klaviatura yorliqlari:** Windows: Alt+F9; Mac: manbada ko'rsatilmagan
**Eslatmalar va cheklovlar:**
- Maydon imkoniyatlari platformaga qarab farq qiladi; to'liq qo'yish va tahrirlash Windows ish stoli versiyasini talab qilishi mumkin.
**Versiya farqlari:** "Applies To": Word for Microsoft 365, Microsoft 365 for Mac, Word 2024, 2024 for Mac, 2021, 2021 for Mac, 2019, 2016.
**Manba:** https://support.microsoft.com/en-us/word/field-codes-autotext-field

### AUTOTEXTLIST maydoni — AutoText ro'yxatli kontekst menyu (AutoTextList field)
**Nima:** Faol shablondagi AutoText yozuvlari asosida kontekst (shortcut) menyu yasaydi. Ro'yxat yozuvlar yaratilganda ularga qo'llangan uslubga qarab farq qilishi mumkin.
**Qayerda:** **Insert → Quick Parts → Field → AutoTextList**.
**Qadamlar:**
**Sintaksis:** `{ AUTOTEXTLIST "Literal text" \s ["Style name"] \t ["Tip text"] }`
1. `"Literal text"` — foydalanuvchi menyuni ochmaguncha hujjatda ko'rinadigan matn (bo'sh joy bo'lsa qo'shtirnoqda).
2. `"Style name"` — ro'yxatda chiqishi kerak bo'lgan AutoText yozuvlarining uslubi nomi (paragraf yoki belgi uslubi).
3. `"Tip text"` — sichqoncha maydon natijasi ustida turganda ScreenTip'da chiqadigan matn (qo'shtirnoqda).
4. `\s` — ro'yxat muayyan uslubga asoslanishini bildiradi. Kalitsiz joriy paragraf uslubidagi yozuvlar chiqadi; ular bo'lmasa, barcha AutoText yozuvlari chiqadi.
5. `\t` — sukutdagi maslahat o'rniga ScreenTip'da ko'rsatiladigan matn.
**Misol:**
1. Salutation uslubi qo'llangan AutoText yozuvlari yaratilgan bo'lsa: `{ AUTOTEXTLIST "List of salutations" \s Salutation \t "Choose a salutation" }`.
2. Natija: hujjatda — ko'rinadigan matn; ScreenTip'da — "Choose a salutation"; kontekst menyuda — Salutation uslubidagi AutoText yozuvlari ro'yxati.
**Klaviatura yorliqlari:** Windows: Alt+F9; Mac: manbada ko'rsatilmagan
**Eslatmalar va cheklovlar:**
- manbada qo'shimcha eslatma yo'q.
**Versiya farqlari:** "Applies To": Word for Microsoft 365, Microsoft 365 for Mac, Word 2021, 2021 for Mac, 2019, 2019 for Mac, 2016 (ro'yxatda Word 2024 yo'q).
**Manba:** https://support.microsoft.com/en-us/word/field-codes-autotextlist-field

### QUOTE maydoni — matn qo'yish (Quote field)
**Nima:** Ko'rsatilgan matnni hujjatga qo'yadi. Ichma-ich maydonlar natijasini bitta matnga yig'ish va unga format kalitlarini qo'llash uchun qulay.
**Qayerda:** **Insert → Quick Parts → Field → Field names: Quote → OK**.
**Qadamlar:**
**Sintaksis:** `{ QUOTE "LiteralText" }`
1. `"LiteralText"` — qo'yiladigan matn; qo'shtirnoqda bo'lishi shart. Ichida AutoNum, AutoNumLgl, AutoNumOut va Symbol'dan boshqa istalgan maydon bo'lishi mumkin.
**Misol — o'tgan oy nomi (ichma-ich IF, = va DATE):**
1. `{ QUOTE { IF { DATE \@ "M" } = 1 "12" "{= { DATE \@ "M" } -1 }/1/03" \@ "MMMM"} }`
2. Joriy oy fevral bo'lsa, natija "January". Voqeadan keyin yoziladigan hisobotlar (masalan, savdo hisoboti) uchun foydali.
3. Format kalitlari bilan: `{ QUOTE "word" \* Upper }` → WORD; `{ QUOTE "458" \* Hex }` → 1CA.
**Klaviatura yorliqlari:** Windows: Alt+F9 — kod/natija ko'rinishini almashtirish, F9 — yangilash; Mac: fn+Option+F9 (kod/natija)
**Eslatmalar va cheklovlar:**
- manbada qo'shimcha eslatma yo'q.
**Versiya farqlari:** "Applies To": Word for Microsoft 365, Microsoft 365 for Mac, Word 2024, 2024 for Mac, 2021, 2021 for Mac, 2019, 2016.
**Manba:** https://support.microsoft.com/en-us/word/field-codes-quote-field

## Modul: Mundarija, indeks va iqtiboslar (TOC, index, citations)

### TOC maydoni — mundarija (TOC / Table of Contents field)
**Nima:** Sarlavhalar, ko'rsatilgan uslublar, outline darajalari, caption'lar yoki TC maydonlari bilan belgilangan yozuvlardan mundarija tuzadi.
**Qayerda:** **References → Table of Contents** (avtomatik uslub) — kod bilan bevosita ishlamasdan; yoki **Insert → Quick Parts → Field → TOC**.
**Qadamlar:**
**Sintaksis:** `{ TOC [Switches ] }`
**Mundarijaga nima kirishini belgilovchi kalitlar:**
1. `\o "Levels"` — outline darajasi bor uslublar (odatda sarlavha uslublari) bilan formatlangan paragraflardan. `{ TOC \o "1-3" }` — faqat 1–3 darajalar. Diapazon berilmasa, hujjatdagi barcha darajalar. Diapazon qo'shtirnoqda.
2. `\t "Style,Level,Style,Level,..."` — ko'rsatilgan uslublardagi paragraflardan. `{ TOC \t "chaptertitle,1, chapterhead,2" }` — uslub nomidan keyingi son mundarija darajasini bildiradi.
3. `\u` — outline darajasi bevosita paragraf sozlamalarida berilgan paragraflardan.
4. `\c "SEQIdentifier"` — SEQ maydoni bilan raqamlangan rasm, jadval, diagramma va b. ro'yxati. Identifikator caption yorlig'iga mos keladi va SEQ maydonidagi identifikator bilan bir xil bo'lishi kerak. `{ TOC \c "tables" }` — barcha raqamlangan jadvallar.
5. `\a Identifier` — Caption buyrug'i bilan nomlangan elementlar, lekin yorliq va raqamsiz. Masalan, 12-sahifadagi "Figure 8: Mercury" uchun `{ TOC \a figures }` → "Mercury............12". (Yorliq va raqam bilan ro'yxat uchun `\c`.)
6. `\f EntryIdentifier` — TC maydonlaridan jadval tuzadi; identifikator berilsa, faqat shu identifikatorli TC maydonlaridan. `{ TOC \f t }` ← `{ TC "Entry Text" \f t }`.
7. `\l Levels` — yozuvlarni ko'rsatilgan darajalarga biriktirgan TC maydonlaridan. `{ TOC \l 1-4 }`; pastroq darajali TC maydonlari tashlab ketiladi.
8. `\b BookmarkName` — faqat bookmark belgilagan hujjat qismidan.
**Sahifa raqamini formatlovchi kalitlar:**
1. `\s Identifier` — sahifa raqami oldiga bob raqami kabi son qo'shadi; element SEQ bilan raqamlangan bo'lishi kerak. Har bob sarlavhasi oldiga `{ SEQ chapter }` qo'yilgan bo'lsa, `{ TOC \o "1-3" \s chapter }` → 2-14.
2. `\d "Separator"` — `\s` bilan: ketma-ketlik va sahifa raqami orasidagi ajratgich (sukut — defis). `{ TOC \o "1-3" \s chapter \d ":" }` → "2:14".
3. `\p "Separator"` — yozuv va sahifa raqami orasidagi belgi. `{ TOC \p "—" }` → "Selecting Text—53". Sukut — nuqtali to'ldirgichli tabulyatsiya. Faqat bitta belgi, qo'shtirnoqda.
4. `\n Levels` — sahifa raqamlarini tashlaydi; diapazon berilmasa barcha darajalardan. `{ TOC \n 3-4 }` — 3 va 4-darajalardan. Raqamlarni qaytarish uchun kalitni o'chiring.
**Yozuvlarni formatlovchi kalitlar:**
1. `\w` — yozuv ichidagi tabulyatsiyalarni saqlaydi.
2. `\x` — yozuv ichidagi qo'lda qo'yilgan satr uzilishlarini saqlaydi.
3. `\z` — Web layout ko'rinishida tab to'ldirgichi va sahifa raqamlarini yashiradi.
4. `\h` — mundarija yozuvlarini giperhavola sifatida qo'yadi.
**Misollar:**
1. `{ TOC }` — ichki sarlavha uslublari bilan formatlangan barcha sarlavhalar.
2. `{ TOC \b Part1 \o "1-3" }` — "Part1" bookmark'i belgilagan qismdagi Heading 1–3 sarlavhalari.
3. `{ TOC \c "Tables" }` — **References → Captions → Insert Caption** bilan nomlangan jadvallar.
4. `{ TOC \f m }` — "\f m" kalitli TC maydonlari. `{ TC "Map: Expeditions of Champlain" \f m }` kiradi, `{ TC "The Port Royal Colony" \l 3 }` kirmaydi.
**Klaviatura yorliqlari:** Windows: Alt+F9 (barcha kodlar/natijalar), F9 (yangilash); Mac: manbada ko'rsatilmagan
**Eslatmalar va cheklovlar:**
- Mundarijani yaratish yoki yangilash sahifalanishni o'zgartirsa, sahifa raqamlari to'g'ri bo'lishi uchun mundarijani yana bir marta yangilang.
- `\t` kalitida uslub va daraja orasida vergul ishlatiladi; operatsion tizimning mintaqaviy ro'yxat ajratgichiga qarab nuqtali vergul ham to'g'ri bo'lishi mumkin. Shu tilga bog'liqlik sababli, turli til sozlamali foydalanuvchilarga mo'ljallangan shablon va hujjatlarda `\t` ni ishlatmaslik tavsiya etiladi.
- `\o` va `\t` birga ishlatilishi mumkin (ichki va maxsus uslublardan mundarija).
- Bir nechta fayldan mundarija uchun RD maydoniga qarang.
**Versiya farqlari:** "Applies To": Word for Microsoft 365, Microsoft 365 for Mac, Word 2024, 2024 for Mac, 2021, 2021 for Mac, 2019, 2016.
**Manba:** https://support.microsoft.com/en-us/word/field-codes-toc-table-of-contents-field

### TC maydoni — mundarija yozuvi (TC / Table of Contents Entry field)
**Nima:** Mundarija hamda jadvallar, rasmlar va shunga o'xshash ro'yxatlar uchun yozuv matni va sahifa raqamini belgilaydi. TC maydoni mundarijaga kiritiladigan matndan bevosita oldin qo'yiladi; yozuvlarni yig'ish uchun mundarija qo'yiladigan joyga TOC maydoni qo'yiladi.
**Qayerda:** **Insert → Quick Parts → Field → TC**; yig'ish: **References → Table of Contents**.
**Qadamlar:**
**Sintaksis:** `{ TC "Text" [Switches ] }`
1. `"Text"` — mundarijada yozuv sifatida chiqadigan matn.
2. `\f Type` — muayyan ro'yxatga yig'iladigan elementlar turi; har bir ro'yxat turi uchun noyob identifikator (odatda A–Z harfi). Masalan, rasmlar ro'yxati uchun `{ TC "Illustration 1" \f i }`. Tur ko'rsatilmasa, yozuv mundarijaga kiradi.
3. `\l Level` — yozuv darajasi. `{ TC "Entering Data" \l 4 }` — 4-daraja; mundarijada unga TOC 4 uslubi qo'llanadi. Ko'rsatilmasa — 1-daraja.
4. `\n` — yozuv uchun sahifa raqamini tashlaydi.
**Klaviatura yorliqlari:** Windows: Alt+F9 — kod/natija ko'rinishini almashtirish, F9 — yangilash; Mac: fn+Option+F9 (kod/natija)
**Eslatmalar va cheklovlar:**
- TC yashirin matn sifatida formatlanadi va hujjatda natija ko'rsatmaydi. Ko'rish uchun **Home → Paragraph → Show/Hide** ni bosing.
- Yashirin matnni osongina ko'rinadigan qilish mumkin — maxfiy ma'lumotni yashirin format bilan himoyalamang.
**Versiya farqlari:** "Applies To": Word for Microsoft 365, Microsoft 365 for Mac, Word 2024, 2024 for Mac, 2021, 2021 for Mac, 2019, 2016.
**Manba:** https://support.microsoft.com/en-us/word/field-codes-tc-table-of-contents-entry-field

### INDEX maydoni — predmet ko'rsatkichi (Index field)
**Nima:** XE (Index Entry) maydonlari bilan belgilangan yozuvlarni yig'ib, indeks (predmet ko'rsatkichi) tuzadi va qo'yadi.
**Qayerda:** **References → Index → Insert Index**.
**Qadamlar:**
**Sintaksis:** `{ INDEX [Switches ] }`
**Kalitlar:**
1. `\b Bookmark` — faqat bookmark belgilagan qism uchun indeks. `{ INDEX \b Select }`.
2. `\c Columns` — sahifada bir nechta ustunli indeks; `{ index \c 2 }` — ikki ustun. To'rttagacha ustun.
3. `\d "Separators"` — `\s` bilan: ketma-ketlik raqami va sahifa raqami orasidagi belgilar (beshtagacha). `{ INDEX \s chapter \d ":" }` → "2:14". Sukut — defis (-).
4. `\e "Separators"` — yozuv va sahifa raqami orasidagi belgilar (beshtagacha). `{ INDEX \e "; " }` → "Inserting text; 3". Sukut — vergul va bo'sh joy.
5. `\f "Identifier"` — faqat ko'rsatilgan turdagi yozuvlardan. `{ INDEX \f "a" }` faqat `{ XE "Selecting Text" \f "a" }` kabi yozuvlarni oladi. Sukut tur — "I".
6. `\g "Separators"` — sahifalar diapazoni ajratgichi (beshtagacha belgi). Sukut — qisqa tire (–). `{ INDEX \g " to " }` → "Finding text, 3 to 4".
7. `\h "Heading"` — alifbo guruhlari orasiga Index Heading uslubidagi matn qo'yadi. `{ INDEX \h "—A—" }` har guruh oldidan tegishli harfni chiqaradi. Guruhlar orasida bo'sh satr uchun: `\h ""`.
8. `\k "Separators"` — yozuv va uning o'zaro havolasi orasidagi belgilar. `{ INDEX \k ": " }` → "Inserting text: See Editing". Sukut — nuqta va bo'sh joy.
9. `\l "Separators"` — bir nechta sahifa havolasi orasidagi belgilar (beshtagacha). Sukut — vergul va bo'sh joy. `{ INDEX \l " or " }` → "Inserting text, 23 or 45 or 66".
10. `\p "Range"` — ko'rsatilgan harflar uchun indeks. `{ INDEX \p a-m }` — faqat A–M. Harf bo'lmagan belgilar bilan boshlanuvchi yozuvlar uchun undov belgisi: `{ INDEX \p !--t }` — maxsus belgilar va A–T.
11. `\r` — kichik yozuvlarni asosiy yozuv bilan bir satrga joylaydi; asosiy yozuvdan keyin ikki nuqta, kichik yozuvlar orasida nuqtali vergul. `{ INDEX \r }` → "Text: inserting 5, 9; selecting 2; deleting 15".
12. `\s` — ketma-ketlik nomi bilan: sahifa raqamiga ketma-ketlik raqamini qo'shadi (ajratgichni `\d` bilan o'zgartirish mumkin).
13. `\y` — indeks yozuvlari uchun yomi matnidan foydalanishni yoqadi.
14. `\z` — indeksni yaratishda Word ishlatadigan til identifikatorini belgilaydi.
**Misol:**
1. `{ INDEX \s chapter \d "." }` — bosh hujjat (master document) uchun indeks; har bir quyi hujjat bob, bob sarlavhalarida boblarni raqamlovchi SEQ maydoni bor. Natija namunasi: Aristotle, 1.2 / Earth, 2.6 / Jupiter, 2.7 / Mars, 2.6.
**Klaviatura yorliqlari:** Windows: Alt+F9 — kod/natija ko'rinishini almashtirish, F9 — yangilash; Mac: fn+Option+F9 (kod/natija)
**Eslatmalar va cheklovlar:**
- manbada qo'shimcha eslatma yo'q.
**Versiya farqlari:** "Applies To": Word for Microsoft 365, Microsoft 365 for Mac, Word 2024 for Mac, 2021, 2021 for Mac, 2019, 2016.
**Manba:** https://support.microsoft.com/en-us/word/field-codes-index-field

### XE maydoni — indeks yozuvi (XE / Index Entry field)
**Nima:** Indeks yozuvi uchun matn va sahifa raqamini belgilaydi. Indeksga kiritiladigan elementni aniqlash uchun XE maydoni qo'yiladi.
**Qayerda:** **Insert → Quick Parts → Field → XE** (manba sahifasida boshqa buyruq ko'rsatilmagan).
**Qadamlar:**
**Sintaksis:** `{ XE "Text" [Switches ] }`
1. `"Text"` — indeksda chiqadigan matn. Kichik yozuv (subentry) uchun asosiy va kichik yozuv matni ikki nuqta (:) bilan ajratiladi.
2. `\b` — yozuv sahifa raqamini qalin qiladi (`{ XE "Highlighting text" \b }`). Indeks uslubi allaqachon qalin bo'lsa, qalinlikni olib tashlaydi.
3. `\f "Type"` — yozuv turi. `{ XE "Selecting Text" \f "a" }` faqat `{ INDEX \f "a" }` indeksiga kiradi. Sukut tur — "i".
4. `\i` — sahifa raqamini kursiv qiladi (`{ XE "Finding text" \i }`); uslub kursiv bo'lsa, kursivni olib tashlaydi.
5. `\r Bookmark` — sahifa raqami o'rniga bookmark belgilagan sahifalar diapazoni. `{ XE "Selecting text" \r SelectingText }` → "Selecting text, 20–25".
6. `\t "Text"` — sahifa raqami o'rniga matn. `{ XE "Highlighting" \t "See Selecting" }` → "Highlighting, See Selecting".
7. `\y` — keyingi matn yozuv uchun yomi (indeksni saralashdagi birinchi fonetik belgi) ekanini bildiradi.
**Klaviatura yorliqlari:** Windows: Alt+F9 — kod/natija ko'rinishini almashtirish, F9 — yangilash; Mac: fn+Option+F9 (kod/natija)
**Eslatmalar va cheklovlar:**
- XE yashirin matn sifatida formatlanadi, natija ko'rsatmaydi. Ko'rish: **Home → Paragraph → Show/Hide ¶**. Shunda ham ko'rinmasa, yashirin matnni yoqing: Windows — **File → Options → Display → Hidden text**; Mac — **Word → Preferences → View → Hidden text**.
- `\y` faqat Word'da kamida bitta Sharqiy Osiyo tili yoqilgan bo'lsa ishlaydi.
- XE maydonini unlink qilib bo'lmaydi (VBA Field.Unlink sahifasi).
- Yashirin matn maxfiylikni ta'minlamaydi.
**Versiya farqlari:** "Applies To": Word for Microsoft 365, Microsoft 365 for Mac, Word 2024, 2024 for Mac, 2021, 2021 for Mac, 2019, 2016.
**Manba:** https://support.microsoft.com/en-us/word/field-codes-xe-index-entry-field

### RD maydoni — havola qilingan hujjat (RD / Referenced Document field)
**Nima:** TOC, TOA yoki INDEX maydoni bilan mundarija, manbalar jadvali yoki indeks tuzilganda qo'shib olinadigan faylni ko'rsatadi. Hujjatda natija ko'rsatmaydi.
**Qayerda:** **Insert → Quick Parts → Field → RD**.
**Qadamlar:**
**Sintaksis:** `{ RD "FileName"}`
1. `"FileName"` — qo'shiladigan fayl; bo'sh joyli nom qo'shtirnoqda, yo'lda qo'sh teskari chiziq: `"C:\\My Documents\\Manual.doc"`.
2. `\f` — yo'l joriy hujjatga nisbatan ekanini bildiradi.
**Misol — uchta hujjatdan mundarija:**
1. Bitta hujjatga quyidagi maydonlarni qo'ying:
   `{ TOC }`
   `{ RD C:\\Manual\\Chapters\\Chapter1.doc }`
   `{ RD C:\\Manual\\Chapters\\Chapter2.doc }`
   `{ RD C:\\Manual\\Chapters\\Chapter3.doc }`
**Klaviatura yorliqlari:** Windows: Alt+F9 — kod/natija ko'rinishini almashtirish, F9 — yangilash; Mac: fn+Option+F9 (kod/natija)
**Eslatmalar va cheklovlar:**
- TOC, TOA yoki INDEX maydonini yangilashdan oldin RD maydonlarida ko'rsatilgan fayllarda boshlang'ich sahifa raqamlari va ketma-ketlik qiymatlarini qo'lda o'rnatish kerak.
- RD maydonini unlink qilib bo'lmaydi.
- RD yashirin matn sifatida formatlanadi; ko'rish uchun **Show/Hide** ni bosing. Yashirin matn maxfiylikni ta'minlamaydi.
- Bir qator fayllarga havola qiluvchi RD maydonlari yakuniy hujjatdagi fayllar tartibida turishi kerak. Misol: Chap1 (birinchi sahifa 1) va Chap2 (birinchi sahifa 100) ikkalasida birinchi sahifada "apricot" yozuvi bor: `{RD Chap2}{RD Chap1}` → "apricot 100, 1"; `{RD Chap1}{RD Chap2}` → "apricot 1, 100".
- Platformaga qarab imkoniyat farq qiladi; to'liq tahrirlash Windows ish stoli versiyasini talab qilishi mumkin.
**Versiya farqlari:** "Applies To": Word for Microsoft 365, Microsoft 365 for Mac, Word 2024, 2024 for Mac, 2021, 2021 for Mac, 2019, 2019 for Mac, 2016.
**Manba:** https://support.microsoft.com/en-us/word/field-codes-rd-referenced-document-field

### TOA maydoni — huquqiy manbalar jadvali (TOA / Table of Authorities field)
**Nima:** Huquqiy manbalar jadvalini (table of authorities) tuzadi va qo'yadi; TA maydonlari bilan belgilangan yozuvlarni yig'adi.
**Qayerda:** **References → Table of Authorities → Insert Table of Authorities**.
**Qadamlar:**
**Sintaksis:** `{ TOA [Switches ] }`
**Kalitlar:**
1. `\c "Category"` — yig'iladigan yozuvlar toifasi. **Har bir TOA maydoni uchun `\c` majburiy.** `{ TOA \c 2 }` faqat `{ TA \l "Hotels v. Leisure Time" \c 2 }` kabi yozuvlarni yig'adi.
2. `\b Bookmark` — faqat bookmark belgilagan qismdan.
3. `\e "Separators"` — yozuv va sahifa raqami orasidagi belgilar (beshtagacha). Sukut — nuqtali to'ldirgichli tabulyatsiya. `{ TOA \e ", " }` → "Philip v. Evans, 3".
4. `\f` — hujjatdagi yozuv matni formatini jadvaldagi yozuvdan olib tashlaydi.
5. `\g "Separators"` — sahifalar diapazoni ajratgichi (beshtagacha). Sukut — qisqa tire (–). `{ TOA \g " to " }` → "Philip v. Evans.........4 to 5".
6. `\h` — yozuvlar uchun toifa sarlavhasini qo'shadi. `{ TOA \h \c "5" }` — Treatises toifasi jadvali ustiga "Treatises" sarlavhasi.
7. `\l` — bir nechta sahifa havolasi orasidagi belgilar (beshtagacha). Sukut — vergul va bo'sh joy. `{ TOA \l "; " }` → "Philip v. Evans.........23; 45; 66".
8. `\p` — bitta manbaga besh yoki undan ortiq turli sahifa havolasini "passim" bilan almashtiradi.
9. `\s Identifier` — sahifa raqami oldiga ish yoki bo'lim raqami kabi son qo'shadi; element SEQ bilan raqamlangan bo'lishi va identifikator mos kelishi kerak. `{ SEQ cases }` bo'lsa, `{ TOA \s cases }` → "2-14".
10. `\d "Separator"` — `\s` bilan: ketma-ketlik va sahifa raqami ajratgichi (beshtagacha belgi; sukut — defis). `{ TOA \s section \d ":" }` → "Philip v. Evans, VII:3".
**Misol:**
1. `{ TOA \e " " \h \c 1 \p \f }` — 1-toifadan "Cases" sarlavhali jadval: "Barber v. Alboni, 58 Wn. 2d 243 (1961) 5, 6"; "Contoso Corp. v. Metro. Seattle, 79 Wn. 2d 214 (1971) passim".
**Klaviatura yorliqlari:** Windows: Alt+F9 — kod/natija ko'rinishini almashtirish, F9 — yangilash; Mac: fn+Option+F9 (kod/natija)
**Eslatmalar va cheklovlar:**
- manbada qo'shimcha eslatma yo'q.
**Versiya farqlari:** "Applies To": Word for Microsoft 365, Microsoft 365 for Mac, Word 2024, 2024 for Mac, 2021, 2021 for Mac, 2019, 2019 for Mac, 2016.
**Manba:** https://support.microsoft.com/en-us/word/field-codes-toa-table-of-authorities

### TA maydoni — manbalar jadvali yozuvi (TA / Table of Authorities Entry field)
**Nima:** Huquqiy manbalar jadvali yozuvi uchun matn va sahifa raqamini belgilaydi.
**Qayerda:** **References → Table of Authorities → Mark Citation → Mark** (tanlangan matn uchun).
**Qadamlar:**
**Sintaksis:** `{ TA [Switches ] }`
1. `\b` — yozuv sahifa raqamini qalin qiladi (`{ TA "Low v. Miller" \b }`); uslub allaqachon qalin bo'lsa, qalinlikni olib tashlaydi.
2. `\c "Category"` — yozuv toifasi: **Mark Citation** oynasidagi **Category** qutisidagi toifalar tartibiga mos son. Iqtiboslar jadvallarda qanday guruhlanishini belgilaydi. `{ TA \l "Hotels v. Leisure Time" \c 2 }` faqat `{ TOA \c 2 }` jadvaliga kiradi (2 — "Statutes"). Kalit tushirilsa, sukut — 1-toifa ("Cases").
3. `\i` — sahifa raqamini kursiv qiladi; uslub kursiv bo'lsa, kursivni olib tashlaydi.
4. `\l "Long"` — yozuvning uzun iqtibosi (**Mark Citation** oynasidagi **Long citation** qutisidan).
5. `\r Bookmark` — sahifa raqami o'rniga bookmark belgilagan sahifalar diapazoni ("20–25" ko'rinishida).
6. `\s "Short"` — yozuvning qisqa shakli (**Short citation** qutisidan).
**Misol:**
1. `{ TA \l "Barber v. Alboni, 58 Wn. 2d 243 (1961)" \s "Barber v. Alboni" \c 1 \b }` — "Cases" toifasida yozuv: "Barber v. Alboni, 58 Wn. 2d 243 (1961) 5,6".
**Klaviatura yorliqlari:** Windows: Alt+F9 — kod/natija ko'rinishini almashtirish, F9 — yangilash; Mac: fn+Option+F9 (kod/natija)
**Eslatmalar va cheklovlar:**
- TA yashirin matn sifatida formatlanadi, natija ko'rsatmaydi. Ko'rish: **Home → Paragraph → Show/Hide**. Yashirin matn maxfiylikni ta'minlamaydi.
**Versiya farqlari:** "Applies To": Word for Microsoft 365, Microsoft 365 for Mac, Word 2024, 2024 for Mac, 2021, 2021 for Mac, 2019, 2019 for Mac, 2016.
**Manba:** https://support.microsoft.com/en-us/word/field-codes-ta-table-of-authorities-entry-field

### CITATION maydoni — iqtibos (Citation field)
**Nima:** Tanlangan iqtibos uslubiga (APA, MLA va h.k.) muvofiq muayyan manba haqida ma'lumot ko'rsatadi.
**Qayerda:** **References → Citations & Bibliography → Insert Citation** (Mac'da guruh nomi — **Citations**).
**Qadamlar:**
**Qo'yish:**
1. Iqtibos qo'yiladigan joyni bosing.
2. **References → Citations & Bibliography → Insert Citation** ni bosing.
3. Birini bajaring: manba joriy ro'yxatda bo'lsa — uni tanlang; yo'q bo'lsa — **Add New Source** ni tanlab, **Create Source** oynasida ma'lumot kiriting (manba bosh ro'yxatga ham, joriy ro'yxatga ham qo'shiladi); yangi manba uchun o'rinbosar kerak bo'lsa — **Add New Placeholder**.
**Tahrirlash:**
1. CITATION maydonida o'ng tugma → **Edit Field**.
2. **Field codes** qutisida boshqa teg nomini yozing yoki kalitlarni o'zgartiring.
**Sintaksis:** `{ CITATION Tag [Optional switches] }`
1. `Tag` — manbaning noyob identifikatori. Yangi manba qo'shilganda Word teg nomini o'zi yaratadi; u **Create Source** / **Edit Source** oynalarida ko'rinadi. Teg nomi katta-kichik harfga sezgir.
2. `\l locale ID` — iqtibos ko'rsatiladigan til. Manba tili **Default** bo'lsa, shu kalit va locale ID bilan tilni belgilash mumkin.
3. `\v volume number` — iqtibosga jild raqamini qo'shadi.
4. `\f "Prefix"` — iqtibos boshiga matn qo'shadi. `{ CITATION \l 1033 Che01 \f "qtd. in" }` → MLA uslubida "(qtd. in Chen)".
5. `\s "Suffix"` — iqtibos oxiriga matn qo'shadi. `{ CITATION \l 1033 Che01 \s "in press" }` → APA uslubida "(Chen, 2003, in press)".
6. `\m tag name` — shu iqtibosga yana bir manba qo'shadi (boshqa yo'l: mavjud iqtibosni tanlab, ichiga yana manba qo'yish).
**Misol:**
1. `{ CITATION \l 1033 Che01 \v3 \m Kra \v2 }` → APA uslubida "(Chen, 2003, vol. 3; Kramer, 2006, vol. 2)".
**Klaviatura yorliqlari:** Windows: Alt+F9; Mac: Option+F9 (ba'zi Mac klaviaturalarida fn+Option+F9)
**Eslatmalar va cheklovlar:**
- manbada qo'shimcha eslatma yo'q.
**Versiya farqlari:** "Applies To": Word for Microsoft 365, Microsoft 365 for Mac, Word 2024, 2024 for Mac, 2021, 2021 for Mac, 2019, 2016.
**Manba:** https://support.microsoft.com/en-us/word/field-codes-citation-field

### BIBLIOGRAPHY maydoni — adabiyotlar ro'yxati (Bibliography field)
**Nima:** Hujjat bilan bog'langan manbalarning alifbo tartibidagi ro'yxatini ko'rsatadi; ro'yxat **References** yorlig'ida tanlangan bibliografiya uslubida formatlanadi.
**Qayerda:** **References → Bibliography**.
**Qadamlar:**
**Qo'yish:**
1. Bibliografiya qo'yiladigan joyni bosing.
2. **References** yorlig'ida **Bibliography** ni bosing.
3. Tayyor formatlangan bibliografiya dizaynini tanlang.
**Yangilash:** iqtiboslar qo'shilsa yoki o'chirilsa, BIBLIOGRAPHY maydonini bosib **F9** ni bosing.
**Sintaksis:** `{ BIBLIOGRAPHY [Optional switches] }`
1. `\l locale ID` — bibliografiyadagi manbalar ko'rsatiladigan til (manba tili **Default** bo'lganda).
2. `\f locale ID` — bibliografiyani locale ID bo'yicha filtrlaydi: faqat tili Default yoki shu ID ga mos manbalar kiradi. `{ BIBLIOGRAPHY \f 1041 }` — faqat Default yoki yaponcha tanlangan manbalar.
**Misol:**
1. `{ BIBLIOGRAPHY \l 2058}` — Meksika nashri uchun: "Chen, J. (2003). Citations and References. págs. 50-62."
2. `{ BIBLIOGRAPHY \l 2055}` — Shveytsariya nashri uchun: "Chen, J. (2003). Citations and References. S. 50-62." (Har ikkalasida manbalar tili Default, uslub APA.)
**Klaviatura yorliqlari:** Windows: Alt+F9, F9 (yangilash); Mac: manbada ko'rsatilmagan
**Eslatmalar va cheklovlar:**
- Hujjatda manba bo'lmasa (CITATION maydonlari yo'q), natija sifatida "There are no sources in the current document." xabari chiqadi.
- `\l` kaliti faqat maydon **Insert Bibliography** buyrug'i bilan qo'yilganda paydo bo'ladi — galereyadagi tayyor bibliografiya tanlanganda emas.
**Versiya farqlari:** "Applies To": Word for Microsoft 365, Microsoft 365 for Mac, Word 2021, 2021 for Mac, 2019, 2019 for Mac, 2016 (ro'yxatda Word 2024 yo'q).
**Manba:** https://support.microsoft.com/en-us/word/field-codes-bibliography-field

## Modul: Mail Merge maydonlari (Mail merge fields)

### MERGEFIELD maydoni — birlashtirish maydoni (MergeField field)
**Nima:** Mail merge asosiy hujjatida ma'lumot maydoni nomini "chevron" belgilari ichida ko'rsatadi — masalan, «FirstName». Asosiy hujjat tanlangan ma'lumot manbasi bilan birlashtirilganda, maydon o'rniga shu ustundagi ma'lumot qo'yiladi.
**Qayerda:** **Insert → Quick Parts → Field → MergeField**.
**Qadamlar:**
**Sintaksis:** `{ MERGEFIELD FieldName [Switches]}`
1. `FieldName` — tanlangan ma'lumot manbasining sarlavha yozuvida (header record) ko'rsatilgan maydon nomi; sarlavhadagi nom bilan aynan mos kelishi shart.
2. `\b` — maydon bo'sh bo'lmasa, undan **oldin** qo'yiladigan matn.
3. `\f` — maydon bo'sh bo'lmasa, undan **keyin** qo'yiladigan matn.
4. `\m` — MERGEFIELD moslashtirilgan (mapped) maydon ekanini bildiradi.
5. `\v` — vertikal formatlash uchun belgi konvertatsiyasini yoqadi.
**Misol — bo'sh maydonlarda ortiqcha bo'sh joysiz:**
1. `{ MERGEFIELD CoutesyTitle \f " " }{ MERGEFIELD FirstName \f " " }{ MERGEFIELD LastName }` (maydon nomi manbada aynan shunday yozilgan).
2. Barcha maydonlar to'la bo'lsa: "Ms. Mindy Martin"; FirstName bo'sh bo'lsa: "Ms. Martin".
**Klaviatura yorliqlari:** Windows: Alt+F9; Mac: manbada ko'rsatilmagan
**Eslatmalar va cheklovlar:**
- Birlashtirish maydonlarini qo'yishdan oldin asosiy hujjat uchun ma'lumot manbasini tanlash shart.
- Oldingi Word versiyalarida ma'lumoti yo'q maydon o'rnida ko'pincha qo'sh bo'sh joy chiqar edi; endi `\b` va `\f` kalitlari bilan matn faqat maydonda ma'lumot bo'lganda qo'yiladi.
- Maydon nomini o'zgartirish kerak bo'lsa, uni MERGEFIELD **kodida** tahrirlang; kodlar yashirin holatda (natija ko'rinishida) nomni o'zgartirish ta'sir qilmaydi.
- AddressBlock sahifasiga ko'ra, Word for Mac birlashtirilgan ma'lumotni qo'yish uchun MergeField'dan foydalanadi.
**Versiya farqlari:** "Applies To": Word for Microsoft 365, Word 2024, 2021, 2019, 2016 (ro'yxatda Mac versiyalari yo'q).
**Manba:** https://support.microsoft.com/en-us/word/field-codes-mergefield-field

### ADDRESSBLOCK maydoni — manzil bloki (AddressBlock field)
**Nima:** Mail merge manzil blokini qo'yadi.
**Qayerda:** **Mailings → Address Block** (manzil elementlari va formatini tez belgilash mumkin); Windows'da shuningdek **Insert → Quick Parts → Field**.
**Qadamlar:**
**Sintaksis:** `{ ADDRESSBLOCK [Switches ] }`
1. `\c` — mamlakat/mintaqa nomini kiritish: 0 — kiritmaslik; 1 — har doim kiritish; 2 — faqat `\e` qiymatidan farq qilsa kiritish.
2. `\d` — manzilni oluvchining mamlakati/mintaqasiga mos formatlaydi. Kalitsiz manzillar Windows Control Panel mintaqaviy sozlamalariga ko'ra formatlanadi.
3. `\e` — manzil blokidan chiqarib tashlanadigan mamlakat/mintaqa (ichki va xalqaro oluvchilar aralash bo'lganda foydali). Bir nechta mamlakatni chiqarish uchun har biriga alohida `\e`.
4. `\f` — ism va manzil formatini birlashtirish maydoni o'rinbosarlari shabloni bilan belgilaydi.
5. `\l` — manzilni formatlashda ishlatiladigan til identifikatori; sukut — hujjat birinchi belgisining til identifikatori.
**Klaviatura yorliqlari:** Windows: Alt+F9; Mac: Option+F9
**Eslatmalar va cheklovlar:**
- Mac'da ro'yxatdan manzil ma'lumotini birlashtirish mumkin, lekin Word for Mac birlashtirilgan ma'lumot uchun MergeField ishlatadi.
- Sahifada kod misoli berilmagan.
**Versiya farqlari:** "Applies To": Word for Microsoft 365, Microsoft 365 for Mac, Word 2024, 2024 for Mac, 2021, 2021 for Mac, 2019, 2016.
**Manba:** https://support.microsoft.com/en-us/word/field-codes-addressblock-field

### GREETINGLINE maydoni — salomlashuv satri (GreetingLine field)
**Nima:** Mail merge salomlashuv satrini ("Dear ...") qo'yadi.
**Qayerda:** **Insert → Quick Parts → Field → GreetingLine**; mail merge uchun eng oson — Mail Merge vazifalar panelining 4-qadamidagi **Greeting line**.
**Qadamlar:**
**Sintaksis:** `{ GREETINGLINE [Switches ] }`
1. `\e` — ma'lumot manbasida ism maydoni bo'sh bo'lsa, qo'yiladigan matn.
2. `\f` — maydonga kiritiladigan ism formati.
3. `\l` — ismni formatlash uchun til identifikatori; sukut — hujjat birinchi belgisining til identifikatori.
**Klaviatura yorliqlari:** Windows: Alt+F9; Mac: Option+F9
**Eslatmalar va cheklovlar:**
- Sahifada kod misoli berilmagan.
**Versiya farqlari:** "Applies To": Word for Microsoft 365, Word 2021, 2019, 2016.
**Manba:** https://support.microsoft.com/en-us/word/field-codes-greetingline-field

### MERGEREC maydoni — yozuv tartib raqami (MergeRec field)
**Nima:** Birlashtirilgan hujjatda joriy ma'lumot yozuvining tartib o'rnini ko'rsatadi. Raqam birlashtirishdan oldin manbaga qo'llangan saralash va filtrni aks ettiradi.
**Qayerda:** **Mailings → Write & Insert Fields → Rules → Merge Record #**; yoki **Insert → Text → Quick Parts → Field → MergeRec → OK**.
**Qadamlar:**
**Sintaksis:** `{ MERGEREC }`
**Misol — noyob hisob-faktura raqami:**
1. `Invoice Number: { PRINTDATE \@ "MMddyyyyHHmm" }{ MERGEREC }`
2. 2007-yil 13-fevral 9:46 da chop etilgan o'n ikkinchi faktura uchun: "Invoice Number: 02132007094612".
**Klaviatura yorliqlari:** Windows: Alt+F9; Mac: manbada ko'rsatilmagan
**Eslatmalar va cheklovlar:**
- Misol: bazada 2000 yozuv bo'lsa, qiymatlar 1–2000. Filtr bilan 500 yozuv qolsa, o'sha xodimning qiymati 500 dan oshmaydi.
- Saralash tartibi ham ta'sir qiladi: alifbo bo'yicha o'sish tartibida A bilan boshlanuvchi ism kichik raqam oladi, kamayish tartibida — katta.
**Versiya farqlari:** "Applies To": Word for Microsoft 365, Microsoft 365 for Mac, Word 2021, 2021 for Mac, 2019, 2019 for Mac, 2016 (ro'yxatda Word 2024 yo'q).
**Manba:** https://support.microsoft.com/en-us/word/field-codes-mergerec-field

### MERGESEQ maydoni — birlashtirish ketma-ketligi (MergeSeq field)
**Nima:** Mail merge'da har bir birlashtirilgan yozuvni raqamlaydi. Bu raqam birlashtirish tugamaguncha ko'rinmaydi va MERGEREC qiymatidan farq qilishi mumkin.
**Qayerda:** **Mailings → Write & Insert Fields → Rules → Merge Sequence #**; yoki **Insert → Text → Quick Parts → Field → MergeSeq → OK**.
**Qadamlar:**
**Sintaksis:** `{ MERGESEQ }`
**Misol — MERGEREC bilan farqi:**
1. 150 yozuvli manba filtr bilan 25 oluvchiga qisqartirilsa, MERGEREC ham, MERGESEQ ham 1–25.
2. **Mail Merge Recipients** oynasida (**Mailings → Start Mail Merge → Edit Recipient List**) ikki oluvchining belgisi olib tashlansa: MERGEREC baribir 1–25 (ikki qiymat tushib qoladi), MERGESEQ esa 1–23 — chunki faqat 23 yozuv birlashtirilmoqda.
**Klaviatura yorliqlari:** Windows: Alt+F9; Mac: Option+F9
**Eslatmalar va cheklovlar:**
- Birlashtirilgan yozuvlar sonini sanash uchun ishlatiladi: partiyadagi oxirgi xat jami xatlar sonini ko'rsatadi (masalan, pochta xarajatini hisoblash uchun).
**Versiya farqlari:** "Applies To": Word for Microsoft 365, Microsoft 365 for Mac, Word 2024, 2024 for Mac, 2021, 2021 for Mac, 2019, 2016.
**Manba:** https://support.microsoft.com/en-us/word/field-codes-mergeseq-field

### NEXT maydoni — keyingi yozuv (Next field)
**Nima:** Word'ga keyingi ma'lumot yozuvini yangi birlashtirilgan hujjat boshlamasdan joriy hujjatga birlashtirishni buyuradi. Bitta birlashtirilgan hujjatda ma'lum sondagi yozuvni chiqarish uchun.
**Qayerda:** **Mailings → Write & Insert Fields → Rules → Next Record**; yoki **Insert → Text → Quick Parts → Field → Next → OK**.
**Qadamlar:**
**Sintaksis:** `{ NEXT }`
**Misol — keyingi uchrashuv vaqtini bildirish:**
1. `Your appointment is from { MERGEFIELD "AppointmentStartTime" } to { MERGEFIELD "AppointmentEndTime" }. Your advisor has another appointment that begins promptly at { NEXT }{ MERGEFIELD "AppointmentStartTime" }, so please plan your time accordingly.`
2. Manba AppointmentStartTime bo'yicha o'sish tartibida saralangan bo'lsa: "Your appointment is from 10:00 to 10:55. Your advisor has another appointment that begins promptly at 11:00 ...".
**Klaviatura yorliqlari:** Windows: Alt+F9; Mac: manbada ko'rsatilmagan
**Eslatmalar va cheklovlar:**
- Bir nechta yozuvni bitta hujjatda ro'yxat qilish (a'zolar ro'yxati, narxnoma) uchun NEXT emas, asosiy hujjat turi sifatida **Directory** tanlanadi.
- Asosiy hujjat yorliqlar varag'i (mailing labels) qilib sozlanganda Word bu maydonni o'zi qo'yadi.
- NEXT snoska, oxirgi izoh, annotatsiya, kolontitul va ma'lumot manbalarida ishlatilmaydi; boshqa maydon ichiga joylanmaydi va SKIPIF bilan birga ishlatilmaydi.
- NEXT ni asosiy hujjatdagi birinchi MERGEFIELD to'plamidan **keyin** qo'ying, aks holda Word birinchi yozuvni tashlab ketadi.
- MERGEFIELD to'plami va NEXT ni faqat bir sahifani to'ldirish yoki kerakli sondagi yozuvni chiqarish uchun yetarli marta takrorlang.
- Windows va Mac'da mavjud; buyruq joylari farq qilishi mumkin. Mac'da maydon kodlari va mail merge qoidalarini ishlatish mumkin, lekin Quick Parts buyrug'i yo'q.
**Versiya farqlari:** "Applies To": Word for Microsoft 365, Microsoft 365 for Mac, Word 2024, 2024 for Mac, 2021, 2021 for Mac, 2019, 2016.
**Manba:** https://support.microsoft.com/en-us/word/field-codes-next-field

### NEXTIF maydoni — shartli keyingi yozuv (NextIf field)
**Nima:** Birlashtirish paytida ikki ifodani solishtiradi. Rost bo'lsa — keyingi yozuv joriy birlashtirilgan hujjatga, yolg'on bo'lsa — yangi birlashtirilgan hujjatga birlashtiriladi.
**Qayerda:** **Mailings → Write & Insert Fields → Rules → Next Record If**; yoki **Insert → Text → Quick Parts → Field → NextIf**.
**Qadamlar:**
**Mail merge'da qo'yish:**
1. **Mailings → Write & Insert Fields → Rules → Next Record If** ni bosing.
2. **Field name** ro'yxatidan birlashtirish maydonini tanlang (masalan, City).
3. **Comparison** ro'yxatidan operatorni tanlang (masalan, **Equal to**).
4. **Compare to** qutisiga qiymat yozing (masalan, Tokyo). **is blank** / **is not blank** tanlangan bo'lsa, qutini bo'sh qoldiring.
**Hujjatda qo'yish:** **Insert → Quick Parts → Field → NextIf** → **Field codes** qutisiga ifodalar va operatorni sintaksis bo'yicha yozing → **OK**.
**Sintaksis:** `{ NEXTIF Expression1 Operator Expression2 }`
1. `Expression1`, `Expression2` — solishtiriladigan qiymatlar: birlashtirish maydoni ma'lumoti, bookmark nomi, belgilar satri, son, qiymat qaytaruvchi ichki maydon yoki matematik formula. Bo'sh joy bo'lsa qo'shtirnoqda.
2. `Operator` — `=`, `<>`, `>`, `<`, `>=`, `<=` (oldi va orqasida bo'sh joy).
**Misol:**
1. `{ NEXTIF { MERGEFIELD LastZipcode } = "" }` — LastZipcode bo'sh bo'lsa, keyingi yozuv joriy hujjatga qo'shiladi; bo'sh bo'lmasa — yangi hujjat boshlanadi (bir xil pochta indeksli yozuvlarni bir sahifaga guruhlash).
**Klaviatura yorliqlari:** Windows: Alt+F9; Mac: manbada ko'rsatilmagan
**Eslatmalar va cheklovlar:**
- Faqat tanlangan yozuvlarni kiritish kerak bo'lsa, **Mail Merge Recipients** oynasidagi **Filter** osonroq (**Mailings → Start Mail Merge → Edit Recipient List**). NEXTIF faqat ketma-ket yozuvlar qanday birlashishini boshqarish kerak bo'lganda ishlatiladi.
- IF, SET va NEXTIF birikmasi bilan yozuvlarni guruhlash mumkin, lekin bu murakkab va manba tuzilishi shunga mos bo'lishi kerak.
- Ifodadagi MERGEFIELD keyingi emas, **joriy** yozuv ma'lumotiga tegishli.
- Expression2 satr sifatida solishtirilishi uchun qo'shtirnoqda bo'lishi kerak; `=` yoki `<>` da `?` (bitta belgi) va `*` (belgilar satri) ishlatish mumkin; yulduzchaga mos qism va Expression2 ning qolgan belgilari 128 belgidan oshmasligi kerak.
- Snoska, oxirgi izoh, annotatsiya, kolontitul va ma'lumot manbalarida ishlatilmaydi; hech qanday maydon ichiga joylanmaydi.
**Versiya farqlari:** "Applies To": Word for Microsoft 365, Microsoft 365 for Mac, Word 2024, 2024 for Mac, 2021, 2021 for Mac, 2019, 2016.
**Manba:** https://support.microsoft.com/en-us/word/field-codes-nextif-field

### SKIPIF maydoni — shartli o'tkazib yuborish (SkipIf field)
**Nima:** Ikki ifodani solishtiradi: rost bo'lsa, joriy birlashtirilgan hujjatni bekor qiladi, keyingi yozuvga o'tadi va yangi hujjat boshlaydi; yolg'on bo'lsa, joriy hujjat davom etadi.
**Qayerda:** **Mailings → Write & Insert Fields → Rules → Skip Record If**; yoki **Insert → Text → Quick Parts → Field → SkipIf**.
**Qadamlar:**
**Mail merge'da qo'yish:**
1. **Mailings → Write & Insert Fields → Rules → Skip Record If**.
2. **Field name** dan maydonni, **Comparison** dan operatorni tanlang, **Compare to** ga qiymat yozing (**is blank** / **is not blank** uchun bo'sh qoldiring).
**Sintaksis:** `{ SKIPIF Expression1 Operator Expression2 }`
1. Ifodalar va operatorlar NEXTIF dagi kabi (`=`, `<>`, `>`, `<`, `>=`, `<=`; `?` va `*` joker belgilari; 128 belgi cheklovi; Expression2 qo'shtirnoqda).
**Misol:**
1. `{ SKIPIF { MERGEFIELD Order } < 100 }` — joriy yozuvning Order maydoni 100 dan kichik bo'lsa, shu yozuv uchun birlashtirilgan hujjat yaratilmaydi.
**Klaviatura yorliqlari:** Windows: Alt+F9; Mac: manbada ko'rsatilmagan
**Eslatmalar va cheklovlar:**
- Oldingi versiyalarda yaratilgan hujjatlarda uchraydi; yozuvlarni tanlash uchun **Mail Merge Recipients → Filter** osonroq.
- SKIPIF ni NEXT bilan birga ishlatmang.
- Ifodadagi MERGEFIELD joriy yozuvga tegishli.
**Versiya farqlari:** "Applies To": Word for Microsoft 365, Microsoft 365 for Mac, Word 2024, 2024 for Mac, 2021, 2021 for Mac, 2019, 2016.
**Manba:** https://support.microsoft.com/en-us/word/field-codes-skipif-field

### ASK maydoni — so'rab bookmark'ga yozish (Ask field)
**Nima:** Word'ni ma'lumot kiritishni so'rashga majbur qiladi va javobni nomlangan o'zgaruvchiga — bookmark'ga yozadi. Maydon har yangilanganda yoki mail merge yozuvlari bo'ylab yurilganda so'rov chiqadi. Javobni hujjat matnida ko'rsatish uchun ASK dan keyin REF maydoni qo'yilishi kerak.
**Qayerda:** **Mailings → Write & Insert Fields → Rules → Ask**; yoki **Insert → Text → Quick Parts → Field → Ask**.
**Qadamlar:**
**Hujjatda:**
1. **Insert → Text → Quick Parts → Field** → **Field names: Ask**.
2. **Prompt** qutisiga savolni yozing.
3. **Bookmark name** qutisiga javob saqlanadigan bookmark nomini yozing.
4. Oldindan belgilangan javob kerak bo'lsa, **Default response to prompt** ni belgilab matn yozing.
5. Barcha yozuvlarga bitta javob qo'llansin desangiz, **Prompt before merging bookmark text** ni belgilang (aks holda har yozuvda so'raladi). **OK**.
**Mail merge'da:**
1. **Mailings → Write & Insert Fields → Rules → Ask**.
2. **Bookmark** qutisiga bookmark nomini, **Prompt** ga savolni yozing.
3. Kerak bo'lsa **Default bookmark text** ga sukut javobni yozing; barcha yozuvlar uchun bir marta so'rash uchun **Ask once** ni belgilang.
**Javobni ko'rsatish (REF):**
1. Kursorni ASK maydonidan keyin qo'ying.
2. **Insert → Quick Parts → Field → Ref** → **Bookmark name** ro'yxatidan ASK da aniqlangan bookmark'ni tanlang → **OK**.
**Sintaksis:** `{ ASK Bookmark " Prompt " [Optional switches ] }`
1. `Bookmark` — javobga beriladigan bookmark nomi (masalan, ClientName).
2. `"Prompt"` — dialog oynasida chiqadigan matn.
3. `\d "Default"` — javob yozilmasa ishlatiladigan sukut javob. `{ ASK Typist "Enter typist's initials:" \d "tds" }`. Sukut berilmasa, Word oxirgi kiritilgan javobni ishlatadi; bo'sh sukut uchun `\d ""`.
4. `\o` — mail merge asosiy hujjatida so'rovni har yozuvda emas, bir marta chiqaradi; bir xil javob barcha hujjatlarga qo'yiladi.
**Misol:**
1. Hujjat boshida bookmark'i MonthReport, so'rovi "What month is this report for?" bo'lgan ASK maydoni; oy nomi kerak joylarda MonthReport ga REF maydonlari.
2. Yangilash yoki birlashtirishda foydalanuvchi "August" deb yozsa, barcha REF maydonlari "August" ni ko'rsatadi.
**Klaviatura yorliqlari:** Windows: F9 (yangilash), Alt+F9; Mac: Shift+Option+⌘+U (yangilash)
**Eslatmalar va cheklovlar:**
- Maydon kodlari (jumladan ASK) web va mobil ilovada cheklangan; ular so'rov chiqarmasligi mumkin.
**Versiya farqlari:** "Applies To": Word for Microsoft 365, Microsoft 365 for Mac, Word 2024, 2024 for Mac, 2021, 2021 for Mac, 2019, 2016.
**Manba:** https://support.microsoft.com/en-us/word/field-codes-ask-field

### FILLIN maydoni — so'rab joyiga qo'yish (Fill-In field)
**Nima:** Matn kiritishni so'raydi; javob maydon o'rnida chop etiladi. Maydon har yangilanganda (F9) yoki mail merge yozuvlari bo'ylab yurilganda so'rov chiqadi. FILLIN li shablon (.dotm/.dotx) asosida yangi hujjat yaratilganda ham har bir FILLIN uchun so'raladi.
**Qayerda:** **Mailings → Write & Insert Fields → Rules → Fill-in**; yoki **Insert → Text → Quick Parts → Field → Fill-in**.
**Qadamlar:**
**Hujjatda:**
1. **Insert → Text → Quick Parts → Field** → **Field names: Fill-in**.
2. **Prompt** ga savolni yozing.
3. Kerak bo'lsa **Default response to prompt** ni belgilab matn yozing.
4. Barcha yozuvlarga bitta javob uchun **Prompt before merging bookmark text** ni belgilang. **OK**.
**Mail merge'da:**
1. **Mailings → Write & Insert Fields → Rules → Fill-in**.
2. **Prompt** ga savolni, kerak bo'lsa **Default fill-in text** ga sukut javobni yozing.
3. Bir marta so'rash uchun **Ask once** ni belgilang. **OK**.
**Sintaksis:** `{ FILLIN ["Prompt "] [Optional switches ] }`
1. `"Prompt"` — dialog oynasidagi matn (masalan, "Enter the client's name:").
2. `\d "Default"` — hech narsa yozilmasa qo'yiladigan javob: `{ FILLIN "Enter typist's initials:" \d "tds" }`. Sukut berilmasa oxirgi javob ishlatiladi; bo'sh sukut — `\d ""`.
3. `\o` — mail merge'da faqat bir marta so'raydi.
**Misol:**
1. Hujjat oxiridagi postskriptum FILLIN maydonidan iborat; so'rovi — "Type a personal message here."
2. Yangilanganda foydalanuvchi yozgan matn maydon o'rnida chiqadi.
**Klaviatura yorliqlari:** Windows: F9 (yangilash), Alt+F9; Mac: manbada ko'rsatilmagan
**Eslatmalar va cheklovlar:**
- ASK dan farqi: javob bookmark'ga saqlanmaydi, bevosita maydon o'rnida chiqadi.
- FILLIN boshqa maydon ichida qiymat manbai bo'la oladi: `{ AUTHOR " { FILLIN "Author name?" } " }`, `{ SET Quantity { FILLIN "Enter number of items ordered:" } }`.
- Sahifa Word for Windows ish stoli uchun; Mac va Web'da maydon kodlari to'liq qo'llab-quvvatlanmaydi.
**Versiya farqlari:** "Applies To": Word for Microsoft 365, Word 2024, 2021, 2019, 2016 (ro'yxatda Mac versiyalari yo'q).
**Manba:** https://support.microsoft.com/en-us/word/field-codes-fill-in-field

### SET maydoni — bookmark'ga qiymat berish (Set field)
**Nima:** Nomlangan o'zgaruvchiga — bookmark'ga ma'lum ma'lumotni biriktiradi. Ma'lumot hujjatda ko'rinishi uchun shu bookmark'ga REF maydoni qo'yiladi. Bookmark'dan ma'lumotni ko'rinmas tarzda — makrosda yoki boshqa maydonda (masalan, IF da) qayta ishlash uchun ham foydalaniladi.
**Qayerda:** **Mailings → Write & Insert Fields → Rules → Set Bookmark**; yoki **Insert → Text → Quick Parts → Field → Set**.
**Qadamlar:**
**Hujjatda:**
1. **Insert → Text → Quick Parts → Field** → **Field names: Set**.
2. **Bookmark name** ro'yxatidan bookmark nomini tanlang.
3. **Text** qutisiga biriktiriladigan matnni yozing. **OK**.
**Mail merge'da:**
1. **Mailings → Write & Insert Fields → Rules → Set Bookmark**.
2. **Bookmark** ro'yxatidan nomni tanlang, **Value** qutisiga matnni yozing.
**Sintaksis:** `{ SET Bookmark "Text" }`
1. `Bookmark` — ma'lumotni ifodalovchi nom (o'zgaruvchi), masalan InterestRate.
2. `"Text"` — biriktiriladigan qiymat. Matn qo'shtirnoqda; sonlarga qo'shtirnoq shart emas. Qiymat ichki maydon natijasi bo'lishi mumkin.
**Misol — buyurtma tasdig'i (bookmark'lar bilan hisob):**
1. `{ SET EnteredBy "Yury Vronsky" }`
2. `{ SET UnitCost 25 }`
3. `{ SET Quantity { FILLIN "Enter number of items ordered:" } }`
4. `{ SET SalesTax 10% }`
5. `{ SET TotalCost { = (UnitCost * Quantity) + ((UnitCost * Quantity) * SalesTax) } }`
6. Matn: `You ordered { REF Quantity } copies at { REF UnitCost \# "$#0.00" } apiece. Including sales tax, the total comes to { REF TotalCost \# "$#0.00" }` ... `{ EnteredBy }`
7. Foydalanuvchi 3 deb javob bersa: "You ordered 3 copies at $25.00 apiece. Including sales tax, the total comes to $82.50. ... Yury Vronsky".
**Klaviatura yorliqlari:** Windows: Alt+F9 — kod/natija ko'rinishini almashtirish, F9 — yangilash; Mac: fn+Option+F9 (kod/natija)
**Eslatmalar va cheklovlar:**
- manbada qo'shimcha eslatma yo'q.
**Versiya farqlari:** "Applies To": Word for Microsoft 365, Microsoft 365 for Mac, Word 2024, 2024 for Mac, 2021, 2021 for Mac, 2019, 2016.
**Manba:** https://support.microsoft.com/en-us/word/field-codes-set-field

### DATABASE maydoni — ma'lumotlar bazasi so'rovi (Database field)
**Nima:** Ma'lumotlar bazasi so'rovi natijasini Word jadvaliga qo'yadi. Ustunlar soni 62 yoki undan ko'p bo'lsa, natija tabulyatsiya bilan ajratilgan ustunlarda qo'yiladi. Maydon bazaga ulanish va SQL so'rovni bajarish uchun barcha ma'lumotni saqlaydi; bazani qayta so'rash uchun maydon yangilanadi.
**Qayerda:** **Insert → Quick Parts → Field → Database**.
**Qadamlar:**
**Sintaksis:** `{ DATABASE [Switches ] }`
**Kalitlar:**
1. `\b "Sum"` — `\l` kaliti o'rnatgan formatning qaysi atributlari jadvalga qo'llanishini belgilaydi; quyidagi qiymatlar yig'indisi: 0 — hech biri; 1 — Borders; 2 — Shading; 4 — Font; 8 — Color; 16 — AutoFit; 32 — Heading Rows; 64 — Last Row; 128 — First Column; 256 — Last Column. `\l` bo'sh bo'lsa, `\b` qiymati 16 (AutoFit) bo'lishi shart. Misol: `\l "3" \b "11"` — faqat chegara, soya va rang atributlari (1+2+8).
2. `\c "ConnectInfo"` — ma'lumotga ulanish. Masalan, Access bazasi uchun: `\c "DSN=MS Access Databases; DBQ=C:\\Data\\Sales93.mdb; FIL=RedISAM;"`.
3. `\d "Location"` — baza yo'li va fayl nomi; ODBC orqali SQL jadvaliga so'rovdan tashqari barcha so'rovlarda ishlatiladi. Yo'lda qo'sh teskari chiziq: `"C:\\Data\\Sales94.mdb"`.
4. `\f "StartNumber"` — qo'yiladigan birinchi yozuv raqami (`\f "2445"`).
5. `\h` — bazadagi maydon nomlarini jadvalda ustun sarlavhasi sifatida qo'yadi.
6. `\l "Format#"` — natijaga **Table AutoFormat** oynasidagi formatni qo'llaydi; son oynada tanlangan formatga bog'liq. Bu kalit ishlatilib, `\b` atributlarni ko'rsatmasa, formatlanmagan jadval qo'yiladi.
7. `\o` — ma'lumotni birlashtirish (merge) boshida qo'yadi.
8. `\s "SQL"` — SQL ko'rsatmalari. Ko'rsatma ichidagi har bir qo'shtirnoq oldiga teskari chiziq qo'yiladi: `"select * from \"Customer List\""`.
9. `\t "EndNumber"` — qo'yiladigan oxirgi yozuv raqami (`\t "2486"`).
**Misol:**
1. `{ DATABASE \d "C:\\Data\\Sales93.mdb" \c "DSN=MS Access Database; DBQ=C:\\Data\\Sales93.mdb; FIL=RedISAM" \s "select * from \"Customer List\" " \f "2445" \t "2486" \l "2" }` — ODBC orqali Access bazasiga so'rov.
**Klaviatura yorliqlari:** Windows: Alt+F9; Mac: fn+Option+F9
**Eslatmalar va cheklovlar:**
- Maydondan foydalanish uchun ulanadigan ma'lumot manbasi va Word bajaradigan so'rov kerak.
**Versiya farqlari:** "Applies To": Word for Microsoft 365, Microsoft 365 for Mac, Word 2024, 2024 for Mac, 2021, 2021 for Mac, 2019, 2016.
**Manba:** https://support.microsoft.com/en-us/word/field-codes-database-field

## Modul: Hisob va mantiq maydonlari (Calculation and logic)

### = (Formula) maydoni — sintaksis, operatorlar va funksiyalar (= Formula field)
**Nima:** Matematik formula yordamida son hisoblaydi. Formula — sonlar, songa ishora qiluvchi bookmark'lar, son qaytaruvchi maydonlar hamda mavjud operator va funksiyalarning istalgan birikmasi; jadvaldagi qiymatlarga ham murojaat qila oladi.
**Qayerda:** Jadval ichida: **Table Layout → Formula**; yoki **Insert → Quick Parts → Field** (Mac: **Insert → Field**).
**Qadamlar:**
**Sintaksis:** `{ = Formula [Bookmark ] [\# Numeric Picture ] }`
1. `Formula` — hisoblanadigan ifoda.
2. `Bookmark` — bir yoki bir nechta qiymatga ishora qiluvchi bookmark nomi.
3. `\# Numeric Picture` — sonli natija formati ("Umumiy kalitlar" modulidagi `\#` mavzusi).
**Operatorlar:**

| Operator | Ma'nosi |
|---|---|
| `+` | Qo'shish |
| `–` | Ayirish |
| `*` | Ko'paytirish |
| `/` | Bo'lish |
| `%` | Foiz |
| `^` | Daraja va ildiz |
| `=` | Teng |
| `<` | Kichik |
| `<=` | Kichik yoki teng |
| `>` | Katta |
| `>=` | Katta yoki teng |
| `<>` | Teng emas |

**Funksiyalar:**

| Funksiya | Qaytaradigan qiymati |
|---|---|
| `ABS(x)` | Son yoki formulaning musbat (mutlaq) qiymati |
| `AND(x,y)` | x va y mantiqiy ifodalar ikkalasi rost bo'lsa 1, biri yolg'on bo'lsa 0 |
| `AVERAGE( )` | Qiymatlar ro'yxatining o'rtachasi |
| `COUNT( )` | Ro'yxatdagi elementlar soni |
| `DEFINED(x)` | x ifoda to'g'ri (hisoblab bo'ladigan) bo'lsa 1, hisoblab bo'lmasa 0 |
| `FALSE` | 0 |
| `INT(x)` | x ning o'nlik nuqtadan chapdagi raqamlari (butun qismi) |
| `MIN( )` | Ro'yxatdagi eng kichik qiymat |
| `MAX( )` | Ro'yxatdagi eng katta qiymat |
| `MOD(x,y)` | x ni y ga butun marta bo'lgandagi qoldiq |
| `NOT(x)` | x rost bo'lsa 0, yolg'on bo'lsa 1 |
| `OR(x,y)` | x va y dan biri yoki ikkalasi rost bo'lsa 1, ikkalasi yolg'on bo'lsa 0 |
| `PRODUCT( )` | Qiymatlar ko'paytmasi; `{ = PRODUCT (1,3,7,9) }` → 189 |
| `ROUND(x,y)` | x ni y ta o'nlik xonagacha yaxlitlaydi (x son yoki formula natijasi) |
| `SIGN(x)` | x musbat bo'lsa 1, manfiy bo'lsa –1 |
| `SUM( )` | Qiymatlar yoki formulalar yig'indisi |
| `TRUE` | 1 |

**Misollar:**
1. `{ = GrossSales-29,897.62 \# "$#,##0.00" }` — GrossSales bookmark'idagi qiymatdan ayiradi va natijani valyuta belgisi bilan ko'rsatadi ($14,786.17 kabi).
2. `Page { PAGE } of { = (47 - 1) + { NUMPAGES } }` — raqamlash 47 dan boshlanadigan hujjatda jami sahifa sonini hisoblaydi ("Page 51 of 92").
3. `{ = { NUMCHARS } / { NUMWORDS } }` — so'zning o'rtacha uzunligi (NumChars sahifasidan).
**Klaviatura yorliqlari:** Windows: Alt+F9 — kod/natija ko'rinishini almashtirish, F9 — yangilash; Mac: fn+Option+F9 (kod/natija)
**Eslatmalar va cheklovlar:**
- Bo'sh qavsli funksiyalar istalgan sondagi argument qabul qiladi. Argumentlar Windows Control Panel mintaqaviy sozlamalaridagi ro'yxat ajratgichi bilan ajratiladi — vergul (,) yoki nuqtali vergul (;).
- Argumentlar son, formula yoki bookmark nomi bo'lishi mumkin. AVERAGE(), COUNT(), MAX(), MIN(), PRODUCT() va SUM() jadval kataklariga havolalarni ham qabul qiladi.
- Maslahat (manbadan): Excel kabi jadval ilovasi bo'lsa, varaqning hammasini yoki bir qismini hujjatga joylash ko'pincha = (Formula) maydonidan osonroq.
- Manba sahifasidagi funksiyalar ro'yxatida IF funksiyasi yo'q (shartli mantiq uchun alohida IF maydoni va COMPARE maydoni bor).
**Versiya farqlari:** "Applies To": Word for Microsoft 365, Microsoft 365 for Mac, Word 2024, 2024 for Mac, 2021, 2021 for Mac, 2019, 2016.
**Manba:** https://support.microsoft.com/en-us/word/field-codes-formula-field

### Formula maydonida jadval kataklariga murojaat (Table references in formulas)
**Nima:** Jadvalda hisoblashda kataklar A1, A2, B1, B2 ... ko'rinishida ko'rsatiladi: harf — ustun, son — satr. Word'dagi katak havolalari, Excel'dan farqli, har doim mutlaq va dollar belgisisiz yoziladi (Word'dagi A1 = Excel'dagi $A$1).
**Qayerda:** Jadval ichida: **Table Layout → Formula**.
**Qadamlar:**
**Alohida kataklar va diapazonlar:**
1. Alohida kataklarni vergul bilan ajrating: `=average(a1,a3,c2)`.
2. Diapazonning birinchi va oxirgi katagini ikki nuqta bilan ajrating: `=average(a1:b2)`.
3. Manbadagi boshqa namunalar: `=average(b:b)` yoki `=average(b1:b3)`; `=average(a1:c2)` yoki `=average(1:1,2:2)`.
**Butun satr yoki ustun:**
1. Faqat harf yoki son bilan diapazon: `1:1` — jadvalning birinchi satri. Keyin katak qo'shilsa, hisob ularni avtomatik qamraydi.
2. Aniq kataklar bilan diapazon: `a1:a3` — uch satrli ustun. Keyin qo'shilgan kataklar kirmaydi — formulani tahrirlash kerak.
**Boshqa jadvaldagi kataklar yoki jadvaldan tashqaridan murojaat:**
1. Jadvalni bookmark bilan belgilang.
2. Formulada bookmark nomini, keyin katak havolasini yozing: `{ =average(Table2 b:b) }` — Table2 bookmark'li jadvalning B ustuni o'rtachasi.
**Misollar:**
1. `{ = SUM(ABOVE) }` (jadval katagida) — maydon ustidagi katakdan ustun boshigacha yoki birinchi bo'sh katak / yaroqsiz qiymatgacha bo'lgan kataklar yig'indisi.
2. `{ = SUM(Table3 C3) }` — "Table3" bookmark'li jadvalning uchinchi satr, uchinchi ustunidagi katak mazmuni.
3. `{ = MIN(Table3 A3:D3) }` — shu jadval uchinchi satrining birinchi to'rt katagidagi eng kichik qiymat.
**Klaviatura yorliqlari:** Windows: Alt+F9 — kod/natija ko'rinishini almashtirish, F9 — yangilash; Mac: fn+Option+F9 (kod/natija)
**Eslatmalar va cheklovlar:**
- Misollardagi katak havolalari = (Formula) maydoni turgan jadvalga tegishli; maydon shu jadvalda bo'lmasa, jadvalni bookmark bilan belgilab, bookmark nomini katak havolasidan oldin yozing.
- Shu sahifada ABOVE dan boshqa pozitsion argumentlar (LEFT, RIGHT, BELOW) tilga olinmagan — OCHIQ SAVOLLAR.
- Sahifadagi "qaysi kataklar o'rtachasi" jadvalining chap ustuni rasm sifatida berilgan (matni yo'q).
**Versiya farqlari:** "Applies To": Word for Microsoft 365, Microsoft 365 for Mac, Word 2024, 2024 for Mac, 2021, 2021 for Mac, 2019, 2016.
**Manba:** https://support.microsoft.com/en-us/word/field-codes-formula-field

### IF maydoni — shartli matn (IF field)
**Nima:** Ikki qiymatni solishtiradi va natijaga mos matnni qo'yadi. Mail merge asosiy hujjatida birlashtirilayotgan yozuvlardagi ma'lumotni (pochta indeksi, hisob raqami va h.k.) tekshira oladi.
**Qayerda:** **Mailings → Write & Insert Fields → Rules → If...Then...Else**; yoki **Insert → Text → Quick Parts → Field → IF**.
**Qadamlar:**
**Hujjatda:**
1. **Insert → Text → Quick Parts → Field**.
2. **Field names** ro'yxatidan **IF** ni tanlang.
3. **Field codes** qutisiga ifodalar, operator, rost matn va yolg'on matnni sintaksis bo'yicha yozing.
4. **OK**.
**Mail merge'da (If-Then-Else qoidasi):**
1. **Mailings → Write & Insert Fields → Rules → If...Then...Else**.
2. **Field name** ro'yxatidan birlashtirish maydonini tanlang (masalan, City).
3. **Comparison** ro'yxatidan operatorni tanlang (masalan, **Equal to**).
4. **Compare to** qutisiga qiymat yozing (masalan, Tokyo). **is blank** / **is not blank** tanlangan bo'lsa, bo'sh qoldiring.
5. **Insert this text** qutisiga shart rost bo'lganda chiqadigan matnni yozing.
6. **Otherwise insert this text** qutisiga shart yolg'on bo'lganda chiqadigan matnni yozing.
**Sintaksis:** `{ IF Expression1 Operator Expression2 TrueText FalseText }`
1. `Expression1`, `Expression2` — solishtiriladigan qiymatlar: birlashtirish maydoni ma'lumoti, bookmark nomi, belgilar satri, son, qiymat qaytaruvchi ichki maydon yoki matematik formula. Bo'sh joy bo'lsa qo'shtirnoqda.
2. `Operator` — `=` teng; `<>` teng emas; `>` katta; `<` kichik; `>=` katta yoki teng; `<=` kichik yoki teng. Operator oldi va orqasida bo'sh joy qo'yiladi.
3. `TrueText`, `FalseText` — solishtirish rost yoki yolg'on bo'lganda chiqadigan matn. Bir necha so'zli har bir satr qo'shtirnoqda bo'lishi shart.
**Misol:**
1. `{IF order>=100 "Thanks" "The minimum order is 100 units"}` — buyurtma 100 dona yoki ko'p bo'lsa "Thanks", kam bo'lsa "The minimum order is 100 units".
**Klaviatura yorliqlari:** Windows: Alt+F9; Mac: manbada ko'rsatilmagan
**Eslatmalar va cheklovlar:**
- FalseText ko'rsatilmasa va solishtirish yolg'on bo'lsa, IF maydoni natija bermaydi.
- Expression2 satr sifatida solishtirilishi uchun qo'shtirnoqda bo'lishi kerak.
- Operator `=` yoki `<>` bo'lsa, Expression2 da `?` (istalgan bitta belgi) va `*` (istalgan belgilar satri) ishlatish mumkin. Yulduzcha ishlatilsa, Expression1 ning yulduzchaga mos qismi va Expression2 ning qolgan belgilari jami 128 belgidan oshmasligi kerak.
- Ayrim IF xatti-harakatlari maydon hujjatda yoki mail merge tarkibida ishlatilishiga va Word for Windows versiyasiga bog'liq (manbada tafsilot berilmagan).
- AUTONUM, AUTONUMLGL, AUTONUMOUT IF ichiga joylansa, natijasi ko'rsatilmaydi.
**Versiya farqlari:** "Applies To": Word for Microsoft 365, Word 2024, 2021, 2019, 2016 (ro'yxatda Mac versiyalari yo'q).
**Manba:** https://support.microsoft.com/en-us/word/field-codes-if-field

### COMPARE maydoni — solishtirish (1/0) (Compare field)
**Nima:** Ikki qiymatni solishtiradi va rost bo'lsa "1", yolg'on bo'lsa "0" ko'rsatadi. Undan = (Formula) maydonidagi AND va OR funksiyalari bilan murakkab mantiqiy shartlar tuzib, natijani IF maydonida ishlatish mumkin.
**Qayerda:** **Insert → Quick Parts → Field → Compare**.
**Qadamlar:**
**Sintaksis:** `{ COMPARE Expression1 Operator Expression2 }`
1. `Expression1`, `Expression2` — bookmark nomi, matn satri, son, qiymat qaytaruvchi ichki maydon yoki matematik formula; bo'sh joy bo'lsa qo'shtirnoqda.
2. `Operator` — `=`, `<>`, `>`, `<`, `>=`, `<=` (oldi va orqasida bo'sh joy).
**Misol 1 — IF ichida MERGEFIELD va murakkab shart (ichma-ich maydonlar):**
1. `{ IF { = OR ( { COMPARE { MERGEFIELD CustomerNumber } >= 4 }, { COMPARE { MERGEFIELD CustomerRating } <= 9 } ) } = 1 "Credit not acceptable" "Credit acceptable"}`
2. Har bir yozuv birlashtirilganda COMPARE maydonlari CustomerNumber va CustomerRating ni tekshiradi; kamida bittasi yomon kreditni ko'rsatsa, OR funksiyasi 1 qaytaradi va birinchi matn chop etiladi.
**Misol 2 — joker belgi:**
1. `{ COMPARE " { MERGEFIELD PostalCode } " = "985*" }` — PostalCode 98500–98599 oralig'ida bo'lsa 1.
**Klaviatura yorliqlari:** Windows: Alt+F9; Mac: manbada ko'rsatilmagan
**Eslatmalar va cheklovlar:**
- `=` yoki `<>` da Expression2 `?` va `*` ni o'z ichiga olishi mumkin; ifoda satr sifatida solishtirilishi uchun qo'shtirnoqda bo'lishi kerak; 128 belgi cheklovi IF dagi kabi.
**Versiya farqlari:** "Applies To": Word for Microsoft 365, Microsoft 365 for Mac, Word 2021, 2021 for Mac, 2019, 2019 for Mac, 2016 (ro'yxatda Word 2024 yo'q).
**Manba:** https://support.microsoft.com/en-us/word/field-codes-compare-field

### Amaliy naqshlar: ichma-ich maydonlar (Nested field patterns)
**Nima:** Rasmiy maydon sahifalarida keltirilgan, bir nechta maydonni birlashtiruvchi tayyor naqshlar jamlanmasi. Ichki maydon tashqi maydon kodi ichiga alohida **Ctrl+F9** / **Field** oynasi bilan qo'yiladi.
**Qayerda:** **Insert → Quick Parts → Field** (tashqi maydon), so'ng kursorni kod ichiga qo'yib yana **Insert → Quick Parts → Field** (ichki maydon).
**Qadamlar:**
**Sahifa raqamlash:**
1. "Page X of Y": `Page { PAGE } of { NUMPAGES }`.
2. Boshlang'ich raqam 1 bo'lmasa: `Page { PAGE } of { = (StartingNumber - 1) + { NUMPAGES } }`.
3. Bo'lim bo'yicha: `Page { PAGE } of { SECTIONPAGES }`; `Page { PAGE } of Section { SECTION }`.
4. Bob raqami bilan: `Page { SEQ chapter \c } - { PAGE }` → "Page 3 - 1".
**Kolontitulda sarlavha/bob nomi:**
1. `{ STYLEREF "Heading 3" }` — sahifadagi birinchi shu uslubli matn; `{ STYLEREF "Last Name" } — { STYLEREF "Last Name" \l }` — birinchi va oxirgi.
**Kolontitulda hujjat ma'lumoti:**
1. `Document: { FILENAME }, printed by { AUTHOR } on { PRINTDATE }`.
2. `{ TITLE }, version: { REVNUM }, printed { PRINTDATE }. { COMMENTS }`.
**So'rab xossaga yozish:**
1. `{ AUTHOR " { FILLIN "Author name?" } " }`; `{ SUBJECT " { FILLIN "What is the subject of this document?" }" }`.
**So'rash va bir necha joyda ko'rsatish:**
1. `{ ASK MonthReport "What month is this report for?" }` + kerakli joylarda `{ REF MonthReport }`.
**Bookmark'lar bilan hisob:**
1. `{ SET UnitCost 25 }`, `{ SET Quantity { FILLIN "..." } }`, `{ SET TotalCost { = (UnitCost * Quantity) + ((UnitCost * Quantity) * SalesTax) } }`, `{ REF TotalCost \# "$#0.00" }`.
**Mail merge'da shart:**
1. `{ IF { = OR ( { COMPARE { MERGEFIELD CustomerNumber } >= 4 }, { COMPARE { MERGEFIELD CustomerRating } <= 9 } ) } = 1 "Credit not acceptable" "Credit acceptable"}`.
2. `{ SKIPIF { MERGEFIELD Order } < 100 }`; `{ NEXTIF { MERGEFIELD LastZipcode } = "" }`.
3. Noyob raqam: `Invoice Number: { PRINTDATE \@ "MMddyyyyHHmm" }{ MERGEREC }`.
**O'tgan oy nomi:**
1. `{ QUOTE { IF { DATE \@ "M" } = 1 "12" "{= { DATE \@ "M" } -1 }/1/03" \@ "MMMM"} }`.
**Klaviatura yorliqlari:** Windows: Ctrl+F9 (ichki maydon qavslari), Alt+F9, F9; Mac: manbada ko'rsatilmagan
**Eslatmalar va cheklovlar:**
- Har bir naqshning izohi tegishli maydon mavzusida berilgan.
**Versiya farqlari:** manbada ko'rsatilmagan (har bir maydon mavzusiga qarang).
**Manba:** https://support.microsoft.com/en-us/word/insert-edit-and-view-fields-in-word ; https://support.microsoft.com/en-us/word/field-codes-numpages-field ; https://support.microsoft.com/en-us/word/field-codes-styleref-field ; https://support.microsoft.com/en-us/word/field-codes-compare-field ; https://support.microsoft.com/en-us/word/field-codes-set-field ; https://support.microsoft.com/en-us/word/field-codes-quote-field

## Modul: Boshqa maydonlar (Other fields)

### EQ maydoni — tenglama (Eq / Equation field)
**Nima:** Matematik tenglama hosil qiladi. Hozirgi versiyalarda tenglama uchun **Insert → Equation** tavsiya etiladi, lekin EQ ayrim hollarda foydali — masalan, satr ichidagi tenglamalarning shrift formatini boshqarishda.
**Qayerda:** **Insert → Quick Parts → Field → Eq**.
**Qadamlar:**
**Sintaksis:** `{ EQ Instructions }` — ko'rsatmalar qavs ichidagi elementlardan tenglama quradi.
**Ko'rsatmalar:**
1. **Massiv `\a()`** — elementlarni bir necha ustunga joylaydi (satrlar bo'yicha tartibda). Variantlar: `\al` — ustunda chapga; `\ac` — markazga; `\ar` — o'ngga tekislash; `\con` — n ta ustun (sukut 1); `\vsn` — satrlar orasiga n punkt vertikal oraliq; `\hsn` — ustunlar orasiga n punkt gorizontal oraliq. Misol: `{ EQ \a \al \co2 \vs3 \hs3(Axy,Bxy,A,B) }`.
2. **Qavs `\b()`** — bitta elementni unga mos o'lchamdagi qavsga oladi (sukut — oddiy qavslar). Variantlar: `\lc\c` — chap qavs sifatida c belgisi; `\rc\c` — o'ng qavs; `\bc\c` — ikkala qavs. Belgi {, [, ( yoki < bo'lsa, Word o'ng tomonga mos yopuvchi belgini qo'yadi; boshqa belgi bo'lsa, ikkala tomonga o'shani. Misol: `{ EQ \b \bc\{ (\r(3,x)) }`.
3. **Siljitish `\d()`** — EQ maydonidan keyingi belgi qayerda chizilishini boshqaradi. Variantlar: `\fon ()` — n punkt o'ngga; `\ban ()` — n punkt chapga; `\li ()` — keyingi belgigacha bo'sh joyning tagiga chizadi. Bo'sh qavslar faqat oxirgi variantdan keyin yoziladi. Misol: `{ EQ \d \fo10 \li() }`.
4. **Kasr `\f(,)`** — surat va maxraj kasr chizig'i ustida va ostida markazlashgan kasr. Misol: `{ EQ \f(2,RateChange) }`.
5. **Integral `\i(,,)`** — uch element: quyi chegara, yuqori chegara, integral osti ifodasi. Variantlar: `\su` — belgini katta sigma qilib yig'indi yasaydi; `\pr` — katta pi (ko'paytma); `\in` — chegaralar belgining o'ng tomonida (satr ichi formati); `\fc\c` — belgi o'rniga qat'iy balandlikdagi c belgisi; `\vc\c` — o'zgaruvchan balandlikdagi c belgisi (uchinchi element balandligiga mos). Misol: `{ EQ \i \su(1,5,3) }`.
6. **Ro'yxat `\l()`** — istalgan sondagi elementdan vergul yoki nuqtali vergul bilan ajratilgan qiymatlar ro'yxati yasaydi — bir nechta elementni bitta element sifatida berish uchun. Misol: `{ EQ \l(A,B,C,D,E) }`.
7. **Ustma-ust `\o()`** — har bir keyingi elementni oldingisining ustiga qo'yadi (elementlar soni cheklanmagan, vergul bilan ajratiladi). Variantlar: `\al` — chap chetda; `\ac` — markazda (sukut); `\ar` — o'ng chetda.
8. **Ildiz `\r(,)`** — bir yoki ikki elementdan ildiz chizadi. Misol: `{ EQ \r(3,x) }`.
9. **Yuqori/quyi indeks `\s()`** — elementlarni yuqori yoki quyi indeks qilib joylaydi; bir nechta element bo'lsa, ustma-ust va chapga tekislanadi. Variantlar: `\ain ()` — paragraf satri ustiga n punkt oraliq qo'shadi; `\upn ()` — elementni n punkt yuqoriga (sukut 2 pt); `\din ()` — satr ostiga n punkt oraliq; `\don ()` — elementni n punkt pastga (sukut 2 pt). Misol: `{ EQ \s\up8(UB)\s\do8(2) }`.
10. **Ramka `\x()`** — element atrofiga chegara chizadi (variantsiz — to'liq quti). Variantlar: `\to` — ustidan; `\bo` — ostidan; `\le` — chapdan; `\ri` — o'ngdan. Misol: `{ EQ \x \to \bo(5) }`.
**Klaviatura yorliqlari:** Windows: Alt+F9; Mac: manbada ko'rsatilmagan
**Eslatmalar va cheklovlar:**
- Natijaviy tenglamada vergul, ochuvchi qavs yoki teskari chiziqni ishlatish uchun belgi oldiga teskari chiziq qo'ying: `\,` `\(` `\\`.
- Elementlar ro'yxatini talab qiluvchi ko'rsatmalarda: tizimning o'nlik belgisi nuqta bo'lsa — ajratgich vergul; o'nlik belgi vergul bo'lsa — nuqtali vergul.
- EQ — meros (legacy) xususiyat; yaratish, tahrirlash va ko'rsatish Windows va Mac ish stoli versiyalarida eng yaxshi ishlaydi.
- Misollarning natijalari manbada rasm sifatida berilgan (matn ko'rinishi yo'q).
- VBA'da EQ maydoni turi `wdFieldFormula` (49), = (Formula) esa `wdFieldExpression` (34) — nomlar chalkash.
**Versiya farqlari:** "Applies To": Word for Microsoft 365, Microsoft 365 for Mac, Word 2024, 2024 for Mac, 2021, 2021 for Mac, 2019, 2016.
**Manba:** https://support.microsoft.com/en-us/word/field-codes-eq-equation-field

### SYMBOL maydoni — belgi (Symbol field)
**Nima:** ANSI belgilar to'plamidan bitta belgi yoki belgilar satrini qo'yadi. Belgini **Insert → Symbols → Symbol** buyrug'i bilan qo'yish osonroq.
**Qayerda:** **Insert → Quick Parts → Field → Symbol**.
**Qadamlar:**
**Sintaksis:** `{ SYMBOL CharNum [Switches] }`
1. `CharNum` — belgining o'zi yoki ANSI kodining o'nlik yoki o'n oltilik qiymati. O'n oltilik qiymat `0xn` formatida (nol va x harfidan keyin son).
2. `\a` — kodni ANSI belgisi deb qabul qiladi.
3. `\f "Font Name"` — belgi olinadigan shrift (qo'shtirnoqda). Kalitsiz belgi SYMBOL maydoni kodiga qo'llangan shriftdan olinadi.
4. `\h` — belgini paragrafning satr oralig'iga ta'sir qilmasdan qo'yadi (katta belgilar ustidagi matnni bosib qo'yishi mumkin).
5. `\j` — kodni SHIFT-JIS belgisi deb qabul qiladi.
6. `\s points` — shrift o'lchami punktlarda.
7. `\u` — belgilar Unicode ekanini bildiradi.
**Misollar:**
1. Times New Roman shriftida `{ SYMBOL 163 }` → £.
2. `{ SYMBOL 211 \f "Symbol" \s 12 }` → 12 punktli © belgisi.
**Klaviatura yorliqlari:** Windows: Alt+F9 — kod/natija ko'rinishini almashtirish, F9 — yangilash; Mac: fn+Option+F9 (kod/natija)
**Eslatmalar va cheklovlar:**
- Belgi formatini natijaga bevosita qo'llash yoki kalitlar bilan berish mumkin; kalit bilan berilgan format natijaga qo'llangan formatdan ustun turadi.
- QUOTE maydoni ichiga joylab bo'lmaydi.
**Versiya farqlari:** "Applies To": Word for Microsoft 365, Microsoft 365 for Mac, Word 2024, 2024 for Mac, 2021, 2021 for Mac, 2019, 2019 for Mac, 2016.
**Manba:** https://support.microsoft.com/en-us/word/field-codes-symbol-field

### ADVANCE maydoni — matnni siljitish (Advance field)
**Nima:** Maydondan keyingi matnning boshlanish nuqtasini o'ngga/chapga, yuqoriga/pastga yoki aniq gorizontal/vertikal o'ringa siljitadi.
**Qayerda:** **Insert → Quick Parts → Field → Advance**.
**Qadamlar:**
**Avval muqobillarni ko'rib chiqing:**
1. Gorizontal o'rin: **Paragraph** oynasi (Windows: **Home → Paragraph Dialog Box Launcher**; Mac: **Format → Paragraph**).
2. Vertikal o'rin: **Font** oynasining **Advanced** yorlig'i (Windows: **Home → Font Dialog Box Launcher**; Mac: **Format → Font**).
**Sintaksis:** `{ ADVANCE [Switches ] }`
1. `\d` — keyingi matnni ko'rsatilgan punkt pastga suradi. `{ ADVANCE \d 4 }` — 4 punkt pastga.
2. `\u` — ko'rsatilgan punkt yuqoriga.
3. `\l` — ko'rsatilgan punkt chapga.
4. `\r` — ko'rsatilgan punkt o'ngga.
5. `\x` — ustun, freym yoki matn qutisining chap chetidan ko'rsatilgan masofaga. `{ ADVANCE \x 4 }` — chap chetdan 4 punkt.
6. `\y` — sahifaga nisbatan ko'rsatilgan vertikal o'ringa; maydon turgan butun satr suriladi.
**Klaviatura yorliqlari:** Windows: Alt+F9 — kod/natija ko'rinishini almashtirish, F9 — yangilash; Mac: fn+Option+F9 (kod/natija)
**Eslatmalar va cheklovlar:**
- Bu kalitlar matnning ustma-ust tushishiga sabab bo'lishi mumkin. ADVANCE matnni oldingi/keyingi sahifaga yoki joriy sahifa chop etish chegaralaridan tashqariga sursa, matn chop etilmaydi.
- `\y` e'tiborga olinmaydi: sahifa chegaralaridan tashqari joy ko'rsatilsa yoki kalit jadval, matn qutisi, snoska, oxirgi izoh, annotatsiya, kolontitul ichida ishlatilsa. `\y` ta'sirini ko'rish uchun **Print Layout** ko'rinishidan foydalaning.
**Versiya farqlari:** "Applies To": Word for Microsoft 365, Microsoft 365 for Mac, Word 2024, 2024 for Mac, 2021, 2021 for Mac, 2019, 2016.
**Manba:** https://support.microsoft.com/en-us/word/field-codes-advance-field

### MACROBUTTON maydoni — makros tugmasi (MacroButton field)
**Nima:** Makros buyrug'ini qo'yadi; natijani ikki marta bosish bilan makros ishga tushadi.
**Qayerda:** **Insert → Quick Parts → Field → Field names: MacroButton → OK**.
**Qadamlar:**
**Sintaksis:** `{ MACROBUTTON MacroName DisplayText }`
1. `MacroName` — natija ikki marta bosilganda ishlaydigan makros nomi. Makros faol hujjat shablonida yoki global shablonda mavjud bo'lishi kerak.
2. `DisplayText` — "tugma" sifatida ko'rinadigan matn yoki grafika; matn/grafika beruvchi maydon (Bookmark, INCLUDEPICTURE) ishlatish mumkin.
**Misol:**
1. `Double-click { MACROBUTTON PrintEnvelope <tugma grafikasi> } to print an envelope for this letter.` — ikki marta bosilganda PrintEnvelope makrosi ishlaydi.
**Klaviatura yorliqlari:** Windows: **Alt+Shift+F9** (MACROBUTTON maydoni ichiga bosib — makrosni ishga tushirish), Alt+F9; Mac: Option+F9 (kod/natija)
**Eslatmalar va cheklovlar:**
- DisplayText natijada bir satrda turishi shart, aks holda xato chiqadi.
- Makroslar virus saqlashi mumkin — faqat ishonchli manbalardan olingan makroslarni ishga tushiring.
**Versiya farqlari:** "Applies To": Word for Microsoft 365, Microsoft 365 for Mac, Word 2024, 2024 for Mac, 2021, 2021 for Mac, 2019, 2019 for Mac, 2016.
**Manba:** https://support.microsoft.com/en-us/word/field-codes-macrobutton-field

### PRINT maydoni — printer buyruqlari (Print field)
**Nima:** Tanlangan printerga printer-boshqaruv kod belgilarini yuboradi. Word natijani faqat hujjat chop etilganda ko'rsatadi. Mos printer kodlari uchun printer qo'llanmasiga qarang.
**Qayerda:** **Insert → Quick Parts → Field → Print**.
**Qadamlar:**
**Sintaksis:** `{ PRINT "PrinterInstructions" }`
**PostScript buyruqlari:** `{ PRINT \p Group "Codes" }`
1. `\p Group` — keyingi PostScript ko'rsatmalari ishlaydigan chizish to'rtburchagini belgilaydi.
2. `"Codes"` — PostScript ko'rsatmalari; bir so'zdan ko'p bo'lsa qo'shtirnoqda.
**Klaviatura yorliqlari:** Windows: Alt+F9 — kod/natija ko'rinishini almashtirish, F9 — yangilash; Mac: fn+Option+F9 (kod/natija)
**Eslatmalar va cheklovlar:**
- Word buyruqlarni printerga sof PostScript kodi sifatida yuboradi va ularni siz qo'ygan tartibda qayta ishlaydi.
- PostScript uchun y-koordinata fazosi oddiy PostScript bilan bir xil: grafik koordinata boshi (0,0) sahifaning pastki chap burchagida, musbat yo'nalishlar — yuqoriga va o'ngga. Chizish ko'rsatmalari chizish to'rtburchagi ichida bajariladi; koordinata boshi to'rtburchakning pastki chap burchagiga ko'chiriladi.
- PostScript'ni matn ustidan chop etish: **File → Options → Advanced** → **When printing this document** ostidagi **Print PostScript over text** belgisini qo'ying.
- Sahifada kod misoli berilmagan.
**Versiya farqlari:** "Applies To": Word for Microsoft 365, Microsoft 365 for Mac, Word 2024, 2021, 2021 for Mac, 2019, 2019 for Mac, 2016.
**Manba:** https://support.microsoft.com/en-us/word/field-codes-print-field

### PRIVATE maydoni — konvertatsiya ma'lumoti (Private field)
**Nima:** Hujjat boshqa fayl formatidan o'girilganda Word PRIVATE maydonini avtomatik qo'yadi. Odatda uni o'zingiz qo'yishingiz shart emas.
**Qayerda:** Word avtomatik qo'yadi (qo'lda qo'yish buyrug'i manbada ko'rsatilmagan).
**Qadamlar:**
**Sintaksis:** `{ PRIVATE }`
**Klaviatura yorliqlari:** Windows: Alt+F9; Mac: Option+F9
**Eslatmalar va cheklovlar:**
- PRIVATE yashirin matn sifatida formatlanadi va hujjat maketiga ta'sir qilmaydi. Uni yashirish uchun yashirin matnni ko'rsatmang.
- Yashirin matnni osongina ko'rinadigan qilish mumkin — maxfiy ma'lumotni yashirin format bilan himoyalamang.
**Versiya farqlari:** "Applies To": Word for Microsoft 365, Microsoft 365 for Mac, Word 2024, 2024 for Mac, 2021, 2021 for Mac, 2019, 2019 for Mac, 2016.
**Manba:** https://support.microsoft.com/en-us/word/field-codes-private-field

---

## Qism C2: Microsoft Word, 3-daraja (Ekspert): Formalar, avtomatlashtirish, shablonlar va moslashtirish

> **Yig'uvchi izohi (muhim).** Ushbu qism 2026-12-12 kuni yig'ildi. `support.microsoft.com` saytining barcha sahifalari bu sessiyada **HTTP 403 ("The request is blocked")** qaytardi — WebFetch ham, ko'rsatmadagi `curl` buyrug'i ham (uch xil URL ko'rinishi sinab ko'rildi). Shu sababli material to'liq `learn.microsoft.com` dagi rasmiy sahifalardan (Office VBA reference, Office Add-ins, Microsoft 365 Apps security, Office troubleshooting, Visual Studio VSTO, Open XML SDK/ISO 29500 matni) olindi. Faqat support.microsoft.com da bor bo'lgan foydalanuvchi interfeysi qadamlari (masalan, Restrict Editing paneli, Customize Ribbon dialogining tugmalari, Organizer dialogi) "topilmadi" deb belgilandi va **OCHIQ SAVOLLAR** bo'limiga kiritildi. Kod misollari rasmiy misollar g'oyasi asosida qaytadan yozilgan, aynan ko'chirilmagan.

---

## Modul: Developer tabi va content control'lar (boshqaruv elementlari)

### Developer tabini yoqish (Show the Developer tab)
**Nima:** Developer (Dasturchi) tabi lentada sukut bo'yicha ko'rinmaydi. Unda Visual Basic Editor, Macros, Record Macro tugmalari va content control'lar joylashgan, shuning uchun makros va formalar bilan ishlashdan oldin uni yoqish kerak.
**Qayerda:** **File → Options → Customize Ribbon** (lentani sozlash) → o'ng tomondagi **Main Tabs** ro'yxati → **Developer** belgilash katagi.
**Qadamlar:**
1. **File** tabida **Options** ni tanlang — Options dialogi ochiladi.
2. Dialogning chap tomonida **Customize Ribbon** ni tanlang.
3. (Ixtiyoriy, rasmiy qo'llanmada shunday berilgan) chapdagi **Choose commands from** ro'yxatida **Popular Commands** ni tanlang.
4. O'ng tomondagi **Customize the Ribbon** ostidagi ochiluvchi ro'yxatda **Main Tabs** ni tanlang va **Developer** katagini belgilang.
5. **OK** ni bosing. Endi Developer tabida **Visual Basic** va **Macros** tugmalari ko'rinadi.
**Klaviatura yorliqlari:** manbada ko'rsatilmagan.
**Eslatmalar va cheklovlar:**
- Developer tabi Word, Excel, PowerPoint, Outlook, Project, Visio (va InfoPath 2010/2013) da bor; Access da Developer tabi yo'q.
- Office 2007 da yo'l boshqacha edi: Office tugmasi → Word Options → **Popular** (boshqa rasmiy sahifada "Personalize" deb yozilgan) → **Show Developer tab in the Ribbon** katagi.
- Qidiruv natijasi parchasiga ko'ra (sahifaning o'zi ochilmadi): Mac da yo'l **Word → Preferences → Ribbon & Toolbar**; Word for the web da Developer tabi yo'q. Bu ikki fakt ochilgan sahifa bilan tasdiqlanmagan.
**Versiya farqlari:** Rasmiy ko'rsatma Office 2010 va undan keyingi versiyalarga tegishli; Office 2007 uchun alohida yo'l (yuqorida). Mac/Web bo'yicha ochilgan manbalarda ma'lumot yo'q.
**Manba:** https://learn.microsoft.com/en-us/office/vba/library-reference/concepts/getting-started-with-vba-in-office ; https://learn.microsoft.com/en-us/visualstudio/vsto/how-to-show-the-developer-tab-on-the-ribbon ; https://learn.microsoft.com/en-us/office/troubleshoot/word/save-changes-to-global-template

### Content control nima (What are content controls)
**Nima:** Content control — hujjat ichidagi chegaralangan, sarlavha (yorliq) qo'yish mumkin bo'lgan soha; u ma'lum turdagi mazmun (sana, ro'yxat, formatlangan matn, rasm va h.k.) uchun "idish" vazifasini bajaradi. Formaga o'xshaydi, lekin undan kuchliroq: tuzilgan bloklardan iborat shablon yaratish, sohani tahrirlash/o'chirishdan himoyalash va mazmunni XML ma'lumotga bog'lash imkonini beradi.
**Qayerda:** **Developer** tabi → content control'lar bo'limi (Controls guruhi). Mavjud mazmunni (matn yoki rasmni) belgilab, kerakli content control turini tanlasangiz, control belgilangan mazmun atrofida yaratiladi.
**Qadamlar:**
1. Developer tabini yoqing (yuqoridagi mavzu).
2. Content control'ga aylantirmoqchi bo'lgan matn yoki rasmni belgilang (yoki kursorni kerakli joyga qo'ying).
3. Developer tabidagi content control'lar bo'limidan kerakli turni tanlang.
**Klaviatura yorliqlari:** manbada ko'rsatilmagan.
**Eslatmalar va cheklovlar:**
- Content control ekranda chegara (border), sarlavha (title) va vaqtinchalik ko'rsatma matni (placeholder) bilan ajralib turadi; **chegara va sarlavha chop etilganda chiqmaydi**.
- Content control'lar faqat **Open XML** formatida saqlangan hujjatlarda ishlaydi; **Word 97-2003 (.doc)** formatidagi hujjatda ishlatib bo'lmaydi.
- Har bir content control o'zining noyob ID siga ega — dastur orqali o'qish/yozish uchun.
- Content control'da foydalanuvchi mazmunni o'zgartirganda ishga tushadigan alohida hodisa yo'q (masalan, ochiluvchi ro'yxatda boshqa band tanlanganda). Buni kuzatish uchun control'ni custom XML qismiga bog'lab, ma'lumot ombori yangilanishi hodisasidan foydalaniladi.
- Bir content control ichiga boshqasini joylash (nesting) faqat **rich text**, **building block gallery** va **group** control'lari ichida mumkin.
**Versiya farqlari:** Content control'lar Word 2007 da paydo bo'lgan (VBA sahifasidagi misollar va "What's new for developers in Word 2007" havolasi); check box turi Word 2010 da qo'shilgan. Mac/Web bo'yicha manbada ko'rsatilmagan.
**Manba:** https://learn.microsoft.com/en-us/office/vba/word/concepts/working-with-word/working-with-content-controls ; https://learn.microsoft.com/en-us/visualstudio/vsto/content-controls ; https://learn.microsoft.com/en-us/office/vba/api/word.contentcontrols.add

### Content control turlari (Types of content controls)
**Nima:** Word bir necha turdagi content control'ni taklif qiladi; har biri VBA da `WdContentControlType` sanab o'tilgan qiymati bilan ifodalanadi.
**Qayerda:** **Developer** tabi → content control'lar bo'limi; VBA da `ContentControls.Add(Type)`.
**Qadamlar:**
**Turlar jadvali (rasmiy enum sahifasi bo'yicha):**

| Tur (interfeysdagi nomi) | Vazifasi | WdContentControlType konstantasi | Qiymat |
|---|---|---|---|
| Rich Text (formatli matn) | Matn va boshqa elementlar: jadval, rasm, boshqa content control'lar | `wdContentControlRichText` | 0 |
| Plain Text (oddiy matn) | Faqat matn; jadval/rasm/boshqa control sig'maydi; ichidagi butun matn bir xil formatda bo'ladi | `wdContentControlText` | 1 |
| Picture (rasm) | Rasm ko'rsatadi; foydalanuvchi bosib rasm tanlashi mumkin | `wdContentControlPicture` | 2 |
| Combo Box (kombinatsiyalangan ro'yxat) | Ro'yxatdan tanlash **yoki o'z qiymatini kiritish** | `wdContentControlComboBox` | 3 |
| Drop-Down List (ochiluvchi ro'yxat) | Faqat ro'yxatdagi bandlardan tanlash; qo'shish/tahrirlash mumkin emas | `wdContentControlDropdownList` | 4 |
| Building Block Gallery (qurilish bloklari galereyasi) | Tayyor qurilish bloklaridan (muqova, formatlangan jadval, kolontitul va h.k.) birini tanlab qo'yish | `wdContentControlBuildingBlockGallery` | 5 |
| Date Picker (sana tanlagich) | Taqvim interfeysi; mintaqaviy taqvim va sana formatini sozlash mumkin | `wdContentControlDate` | 6 |
| Group (guruh) | Foydalanuvchi tahrirlay/o'chira olmaydigan himoyalangan soha; ichida matn, jadval, grafika va boshqa control'lar bo'lishi mumkin; o'zining ko'rinadigan interfeysi yo'q | `wdContentControlGroup` | 7 |
| Check Box (belgilash katagi) | Ikki holat: belgilangan / belgilanmagan | `wdContentControlCheckbox` | 8 |
| Repeating Section (takrorlanuvchi bo'lim) | Takrorlanuvchi bo'lim; elementlari `RepeatingSectionItems` kolleksiyasida | `wdContentControlRepeatingSection` | 9 |

**Turga xos xossa va metodlar:**

| Xossa / metod | Qaysi turga tegishli |
|---|---|
| `BuildingBlockCategory`, `BuildingBlockType` | Building Block Gallery |
| `DateDisplayFormat`, `DateDisplayLocale`, `DateStorageFormat` | Date |
| `DropdownListEntries` | Combo Box va Drop-Down List |
| `MultiLine` | Plain Text |
| `Ungroup` (metod) | Group |
| `SetCheckedSymbol`, `SetUncheckedSymbol` (metodlar) | Check Box |
| `RepeatingSectionItems` | faqat Repeating Section (boshqa turda xato beradi) |

**Klaviatura yorliqlari:** manbada ko'rsatilmagan.
**Eslatmalar va cheklovlar:**
- Sana tanlagichda taqvim foydalanuvchi control'dagi ochiluvchi strelkani bosganda chiqadi; sana tanlangach interfeys yashirinadi va chop etishda faqat sana qoladi.
- Combo box bilan drop-down list farqi: combo box foydalanuvchiga o'z bandini qo'shishga ruxsat beradi, drop-down list — yo'q.
- `Type` xossasi orqali control turini o'zgartirish mumkin (masalan, sanadan matnga), lekin har doim emas: ichidagi mazmun yangi turga mos kelmasa, run-time xato chiqadi.
- **Legacy Tools** (eski forma maydonlari va ActiveX) content control turi emas — ular alohida mavzularda.
**Versiya farqlari:** Check box — Word 2010 dan. Repeating section qaysi versiyadan ekani ochilgan sahifalarda yozilmagan. Konseptual VBA sahifasi "sakkiz tur", VSTO sahifasi "to'qqiz tur" deydi, enum sahifasi esa 10 ta qiymatni sanaydi (OCHIQ SAVOLLAR ga qarang).
**Manba:** https://learn.microsoft.com/en-us/office/vba/api/word.wdcontentcontroltype ; https://learn.microsoft.com/en-us/office/vba/word/concepts/working-with-word/working-with-content-controls ; https://learn.microsoft.com/en-us/visualstudio/vsto/content-controls ; https://learn.microsoft.com/en-us/office/vba/api/word.contentcontrol.repeatingsectionitems ; https://learn.microsoft.com/en-us/office/vba/api/word.contentcontrol

### Content control xossalari: Title, Tag, placeholder matn, Temporary (Content Control Properties)
**Nima:** Har bir content control'ning umumiy xossalari bor: foydalanuvchiga ko'rinadigan sarlavha (Title), faqat dastur uchun mo'ljallangan yashirin belgi (Tag), mazmun kiritilgunga qadar ko'rinadigan vaqtinchalik ko'rsatma matni (placeholder) va "tahrirlangach control'ni olib tashlash" rejimi (Temporary).
**Qayerda:** **Content Control Properties** dialogi (rasmiy VBA sahifalarida dialog nomi va undagi kataklar tilga olingan; dialogni ochish yo'li — Developer tabidagi Properties tugmasi — ochilgan sahifalarda yozilmagan). VBA da: `ContentControl.Title`, `.Tag`, `.SetPlaceholderText`, `.Temporary`.
**Qadamlar:**
**Xossalar va ularning dialogdagi mosligi:**

| VBA xossasi / metodi | Ma'nosi | Dialogdagi band (rasmiy nomi) |
|---|---|---|
| `Title` | Control chegarasida ko'rinadigan sarlavha; kursor control ichida yoki sichqoncha ustida bo'lganda chiqadi; qanday ma'lumot kiritish kerakligini bildiradi | (Title maydoni) |
| `Tag` | Control'ni dasturda aniqlash uchun satr; foydalanuvchiga **hech qachon ko'rsatilmaydi** | (Tag maydoni) |
| `SetPlaceholderText` | Sukutdagi ko'rsatma matnini o'zingiznikiga almashtiradi (bir-ikki so'z yoki batafsil yo'riqnoma bo'lishi mumkin) | — |
| `ShowingPlaceholderText` | Hozir placeholder ko'rinib turibdimi (rasmiy misolda tekshiruv sifatida ishlatilgan) | — |
| `Temporary` | `True` bo'lsa, foydalanuvchi mazmunni tahrirlashi bilan control o'chadi (matn qoladi); sukutda `False` | **Remove content control when contents are edited** |
| `LockContentControl` | Control'ni o'chirib bo'lmaydi; sukutda `False` | **Content control cannot be deleted** |
| `LockContents` | Mazmunni tahrirlab bo'lmaydi; sukutda `False` | **Contents cannot be edited** |

**VBA misoli (o'zimiz yozgan):**
```vb
Sub IsmMaydoniQoshish()
    Dim cc As ContentControl
    Set cc = ActiveDocument.ContentControls.Add(wdContentControlText)
    cc.Title = "F.I.Sh."
    cc.Tag = "talaba_fish"
    cc.SetPlaceholderText Text:="Familiya, ism va sharifingizni yozing"
End Sub
```
**Klaviatura yorliqlari:** manbada ko'rsatilmagan.
**Eslatmalar va cheklovlar:**
- `Temporary = True` bo'lgan control'da `LockContentControl` ni o'rnatib bo'lmaydi, va aksincha — `LockContentControl = True` bo'lsa `Temporary` ni o'rnatib bo'lmaydi.
- Placeholder matn control mazmuni tahrirlanguncha, ma'lumot manbasidan to'ldirilguncha yoki mazmun o'chirilganda ko'rinadi.
- Title bilan Tag farqi: Title — foydalanuvchi uchun, Tag — dasturchi uchun (hujjat ochiq turganda dasturiy ishlov uchun qiymat saqlash).
**Versiya farqlari:** manbada ko'rsatilmagan.
**Manba:** https://learn.microsoft.com/en-us/office/vba/word/concepts/working-with-word/working-with-content-controls ; https://learn.microsoft.com/en-us/office/vba/api/word.contentcontrol.tag ; https://learn.microsoft.com/en-us/office/vba/api/word.contentcontrol.temporary ; https://learn.microsoft.com/en-us/office/vba/api/word.contentcontrol.lockcontents ; https://learn.microsoft.com/en-us/office/vba/api/word.contentcontrol.lockcontentcontrol ; https://learn.microsoft.com/en-us/office/vba/api/word.contentcontrols.add

### Content control'ni qulflash va hujjat qismlarini himoyalash (Locking content controls, Group)
**Nima:** Content control'ni ikki xil qulflash mumkin: (1) control'ning o'zini o'chirishni taqiqlash, (2) ichidagi mazmunni tahrirlashni taqiqlash. Control'dan tashqaridagi yoki aralash mazmunli sohani himoyalash uchun **Group** control'i ishlatiladi.
**Qayerda:** Content Control Properties dialogidagi **Content control cannot be deleted** va **Contents cannot be edited** kataklari; VBA: `LockContentControl`, `LockContents`; guruh uchun Developer tabidagi Group buyrug'i (aniq tugma yo'li ochilgan sahifalarda yo'q).
**Qadamlar:**
**Stsenariylar:**
1. Foydalanuvchi mazmunni o'qiy olsin, lekin o'zgartira olmasin (masalan, shablondagi mualliflik huquqi matni): **Contents cannot be edited** (`LockContents = True`).
2. Foydalanuvchi maydonni to'ldirsin, lekin tasodifan control'ni o'chirib yubormasin: **Content control cannot be deleted** (`LockContentControl = True`).
3. Himoyalanadigan soha content control ichida bo'lmasa yoki unda control'lar va boshqa mazmun aralash bo'lsa: butun sohani **Group** content control'iga oling.

**VBA misoli (o'zimiz yozgan):**
```vb
Sub HuquqMatniniQulflash()
    Dim cc As ContentControl
    Set cc = ActiveDocument.ContentControls.Add(wdContentControlRichText)
    cc.Range.Text = "© 2026 Barcha huquqlar himoyalangan"
    cc.LockContents = True          ' tahrirlab bo'lmaydi
    cc.LockContentControl = True    ' o'chirib bo'lmaydi
End Sub
```
**Klaviatura yorliqlari:** manbada ko'rsatilmagan.
**Eslatmalar va cheklovlar:**
- Group control'i ichiga joylangan boshqa content control'lar **avtomatik himoyalanmaydi**: ularning mazmunini tahrirlashdan saqlash uchun har birida `LockContents` ni alohida yoqish kerak.
- Group control'ining foydalanuvchiga ko'rinadigan interfeysi yo'q; yagona vazifasi — tahrirlab bo'lmaydigan sohani belgilash.
- Qulflashni shartga bog'lash mumkin: masalan, `ContentControlOnExit` hodisasida boshqa control'ga kiritilgan qiymatga qarab keyingi control'ni qulflash.
- Guruhni bekor qilish: `Ungroup` metodi (faqat Group turida).
**Versiya farqlari:** manbada ko'rsatilmagan.
**Manba:** https://learn.microsoft.com/en-us/office/vba/word/concepts/objects-properties-methods/change-the-editability-of-a-content-control ; https://learn.microsoft.com/en-us/visualstudio/vsto/content-controls ; https://learn.microsoft.com/en-us/office/vba/api/word.contentcontrol.lockcontents ; https://learn.microsoft.com/en-us/office/vba/api/word.contentcontrol.lockcontentcontrol

### Content control'ni ma'lumotga bog'lash (XML mapping, custom XML parts)
**Nima:** Content control mazmunini hujjat ichiga joylangan XML bo'lagi (custom XML part) tuguniga bog'lash mumkin. Bog'lanish ikki tomonlama: foydalanuvchi control'dagi matnni o'zgartirsa XML yangilanadi, XML o'zgarsa control yangi qiymatni ko'rsatadi.
**Qayerda:** VBA / VSTO: control'ning `XMLMapping` xossasi (`SetMapping` metodi, XPath bilan). Foydalanuvchi interfeysidagi yo'l (XML Mapping Pane) ochilgan sahifalarda tasvirlanmagan.
**Qadamlar:**
1. Hujjatga custom XML qismini qo'shing (dasturiy yo'l bilan).
2. Kerakli content control'ni yarating.
3. Control'ning `XMLMapping.SetMapping` metodiga tugunning XPath yo'lini bering (rasmiy misolda `/Product/Price` ko'rinishidagi yo'l).
4. Endi XML o'zgarganda control, control o'zgarganda XML avtomatik yangilanadi.
**Klaviatura yorliqlari:** manbada ko'rsatilmagan.
**Eslatmalar va cheklovlar:**
- Custom XML qismiga bog'lash mumkin bo'lgan turlar (VSTO sahifasi bo'yicha): Combo Box, Date Picker, Drop-Down List, Picture, Plain Text.
- Amaliy misol (rasmiy): jadval kataklariga oddiy matn control'lari qo'yilib, har biri aksiya narxlari saqlangan XML tugunlariga bog'lanadi; add-in XML ni yangilasa, jadvaldagi narxlar o'zi yangilanadi.
- Bog'lanish bilan bog'liq Document hodisalari: `ContentControlBeforeContentUpdate` (Word control mazmunini yangilashidan oldin) va `ContentControlBeforeStoreUpdate` (hujjatning ma'lumot ombori bilan almashinuvdan oldin).
- Foydalanuvchi mazmunni o'zgartirganini bilishning yagona ishonchli yo'li — aynan shu bog'lash va ombor yangilanishi hodisasi.
**Versiya farqlari:** manbada ko'rsatilmagan.
**Manba:** https://learn.microsoft.com/en-us/visualstudio/vsto/content-controls ; https://learn.microsoft.com/en-us/office/vba/word/concepts/working-with-word/working-with-content-controls ; https://learn.microsoft.com/en-us/office/vba/word/concepts/objects-properties-methods/bind-a-content-control-to-a-node-in-the-data-store

### Content control'larning VBA obyekt modeli (ContentControl, ContentControls, ContentControlListEntry)
**Nima:** Word obyekt modelida content control'lar bilan ishlash uchun to'rtta obyekt bor: `ContentControl` (bitta control), `ContentControls` (kolleksiya), `ContentControlListEntry` (ro'yxatdagi bitta band) va `ContentControlListEntries` (bandlar kolleksiyasi).
**Qayerda:** Visual Basic Editor; `Document.ContentControls`, `Range.ContentControls`, `Selection.ContentControls`.
**Qadamlar:**
**Asosiy a'zolar:**

| Obyekt / a'zo | Vazifasi |
|---|---|
| `ContentControls.Add(Type, Range)` | Yangi control qo'shadi. `Type` berilmasa — **rich text**; `Range` berilmasa — kursor turgan joyga qo'yiladi yoki belgilangan matn o'rnini oladi |
| `Document.SelectContentControlsByTitle`, `Document.SelectContentControlsByTag` | Bir xil sarlavha yoki tegga ega control'lar kolleksiyasini qaytaradi |
| `ContentControl.DropdownListEntries` | Combo box / drop-down list bandlari; `.Add "matn"` bilan to'ldiriladi |
| `ContentControl.Range` | Control mazmuni (masalan, `.Range.Text = ...`) |
| `ContentControl.Type` | Turini o'qish yoki o'zgartirish |
| `ContentControl.Title`, `.Tag`, `.SetPlaceholderText`, `.LockContents`, `.LockContentControl`, `.Temporary` | Oldingi mavzularga qarang |

**Document obyektidagi content control hodisalari:**

| Hodisa | Qachon ishga tushadi |
|---|---|
| `ContentControlAfterAdd` | Hujjatga yangi control qo'shilgandan keyin (interfeys orqali ham, kod orqali ham) |
| `ContentControlBeforeDelete` | Control o'chirilishidan oldin (interfeys yoki kod orqali) |
| `ContentControlBeforeContentUpdate` | Word control mazmunini yangilashidan oldin |
| `ContentControlBeforeStoreUpdate` | Ma'lumot ombori bilan yangilanishdan oldin |
| `ContentControlOnEnter` | Foydalanuvchi control'ga kirganda |
| `ContentControlOnExit` | Foydalanuvchi control'dan chiqqanda |

**VBA misoli (o'zimiz yozgan):**
```vb
Sub KursRoyxatiQoshish()
    Dim cc As ContentControl
    Set cc = ActiveDocument.ContentControls.Add(wdContentControlDropdownList)
    cc.Title = "Kurs"
    With cc.DropdownListEntries
        .Add "1-kurs"
        .Add "2-kurs"
        .Add "3-kurs"
    End With
End Sub
```
**Klaviatura yorliqlari:** manbada ko'rsatilmagan.
**Eslatmalar va cheklovlar:**
- Kursor boshqa turdagi (rich text / building block gallery / group dan boshqa) content control ichida turgan bo'lsa, `Add` xato beradi — kursorni ko'chiring yoki `Range` parametrini bering.
- Control turiga mos kelmaydigan xossa yoki metoddan foydalanib bo'lmaydi.
- Konseptual sahifada ba'zi konstantalar `wdContentControlBlockPicture` va `wdContentControlDropDownList` ko'rinishida yozilgan; rasmiy enum sahifasida esa `wdContentControlPicture` va `wdContentControlDropdownList` (OCHIQ SAVOLLAR).
**Versiya farqlari:** manbada ko'rsatilmagan.
**Manba:** https://learn.microsoft.com/en-us/office/vba/api/word.contentcontrol ; https://learn.microsoft.com/en-us/office/vba/api/word.contentcontrols.add ; https://learn.microsoft.com/en-us/office/vba/word/concepts/working-with-word/working-with-content-controls ; https://learn.microsoft.com/en-us/office/vba/api/word.document

### To'ldiriladigan forma yaratish va himoyalash (Fillable form, Restrict Editing → Filling in forms)
**Nima:** To'ldiriladigan forma — shablon yoki hujjatga content control'lar (yoki eski forma maydonlari) qo'yib, foydalanuvchi faqat shu maydonlarni to'ldira oladigan qilib himoyalangan hujjat. Dasturiy tomondan "faqat forma maydonlarini to'ldirish" himoyasi `Document.Protect` metodining `wdAllowOnlyFormFields` turi bilan beriladi.
**Qayerda:** Interfeysdagi yo'l (Review/Developer → **Restrict Editing** → **Filling in forms**) — **topilmadi** (support.microsoft.com sahifasi ochilmadi). VBA: `ActiveDocument.Protect Type:=wdAllowOnlyFormFields`.
**Qadamlar:**
**Umumiy tartib (ochilgan rasmiy sahifalardan tiklangan):**
1. Developer tabini yoqing.
2. Shablon yoki bo'sh hujjatda forma matnini tayyorlang va kerakli joylarga content control'lar qo'ying (matn, sana, ro'yxat, belgilash katagi va h.k.).
3. Har bir control'ga Title, Tag va placeholder matn bering.
4. O'zgarmasligi kerak bo'lgan matnlarni qulflang (`LockContents`) yoki Group control'iga oling; maydonlarning o'chib ketmasligi uchun `LockContentControl` ni yoqing.
5. Hujjatni himoyalang (interfeys qadamlari topilmadi; VBA varianti quyida).

**Himoya turlari (`WdProtectionType`):**

| Konstanta | Qiymat | Ma'nosi |
|---|---|---|
| `wdNoProtection` | -1 | Himoya yo'q |
| `wdAllowOnlyRevisions` | 0 | Faqat kuzatiladigan o'zgarishlar (revisions) kiritish mumkin |
| `wdAllowOnlyComments` | 1 | Faqat izoh qo'shish mumkin |
| `wdAllowOnlyFormFields` | 2 | Mazmun faqat forma maydonlari orqali kiritiladi |
| `wdAllowOnlyReading` | 3 | Faqat o'qish |

**`Document.Protect` parametrlari:** `Type` (majburiy), `NoReset` (`False` — forma maydonlari sukut qiymatiga qaytariladi; `True` — joriy qiymatlar saqlanadi; faqat `wdAllowOnlyFormFields` da ma'noga ega), `Password` (himoyani o'zgartirish/olib tashlash uchun parol), `UseIRM` (Information Rights Management), `EnforceStyleLock` (formatlash cheklovlarini majburlash).

**VBA misoli (o'zimiz yozgan):**
```vb
Sub FormaniHimoyalash()
    ActiveDocument.Protect Type:=wdAllowOnlyFormFields, NoReset:=True
End Sub
```
**Klaviatura yorliqlari:** manbada ko'rsatilmagan.
**Eslatmalar va cheklovlar:**
- Qidiruv natijasi parchasiga ko'ra (sahifa ochilmadi): rasmiy maqola hozir "Create a form in Word that users can complete or print" deb nomlanadi; forma shablon yoki bo'sh hujjatdan boshlanib, content control'lar (check box, text box, combo box) qo'shiladi; chop etilganda control'lar atrofidagi ramkalar chiqmaydi. Bu jumlalar ochilgan sahifa bilan tasdiqlanmagan, lekin "ramka chop etilmaydi" fakti VSTO sahifasida tasdiqlangan.
- **Design Mode** tugmasining vazifasi va Restrict Editing panelidagi aniq qadamlar — topilmadi (OCHIQ SAVOLLAR).
**Versiya farqlari:** manbada ko'rsatilmagan.
**Manba:** https://learn.microsoft.com/en-us/office/vba/api/word.document.protect ; https://learn.microsoft.com/en-us/office/vba/api/word.wdprotectiontype ; https://learn.microsoft.com/en-us/visualstudio/vsto/content-controls ; https://learn.microsoft.com/en-us/office/vba/word/concepts/working-with-word/working-with-content-controls

### Eski forma maydonlari (Legacy form fields: FormField)
**Nima:** Content control'lardan oldingi avlod forma elementlari: matn maydoni, belgilash katagi va ochiluvchi ro'yxat. VBA da ular `FormField` obyekti va `FormFields` kolleksiyasi bilan ifodalanadi; har bir maydon xatcho'p (bookmark) nomi bilan aniqlanadi.
**Qayerda:** Developer tabi → **Legacy Tools** (interfeys yo'li ochilgan sahifalarda tasvirlanmagan; eski hujjatlarda "Forms toolbar" deb atalgan). VBA: `ActiveDocument.FormFields`.
**Qadamlar:**
**VBA orqali ishlash:**
1. Maydon qo'shish: `FormFields.Add(Range, Type)`; turlar: `wdFieldFormTextInput` (matn), `wdFieldFormCheckBox` (katak), ochiluvchi ro'yxat uchun `DropDown` obyekti.
2. Maydonga murojaat: `FormFields("XatchopNomi")` yoki indeks bo'yicha (indeks — maydonning belgilangan soha/hujjatdagi tartibi).
3. Qiymatni o'qish/yozish: matn uchun `.Result`, katak uchun `.CheckBox.Value`, ro'yxat uchun `.DropDown`, matn sozlamalari uchun `.TextInput`.
4. Hujjatni `wdAllowOnlyFormFields` bilan himoyalang — shunda faqat maydonlar to'ldiriladi.

**VBA misoli (o'zimiz yozgan):**
```vb
Sub EskiKatakQoshish()
    Dim ff As FormField
    Set ff = ActiveDocument.FormFields.Add( _
        Range:=Selection.Range, Type:=wdFieldFormCheckBox)
    ff.CheckBox.Value = False
End Sub
```
**Klaviatura yorliqlari:** manbada ko'rsatilmagan.
**Eslatmalar va cheklovlar:**
- `FormFields` kolleksiyasida `Shaded` xossasi bor (maydonlar fon bilan ajratib ko'rsatilishi).
- Rasmiy ActiveX sahifasida aytilishicha: onlayn forma yaratishda ActiveX o'rniga forma maydonlarini ishlatmoqchi bo'lsangiz — Forms asboblar panelidan foydalaning (bu eski interfeys nomi).
- `Protect` dagi `NoReset:=True` himoyani qayta yoqqanda foydalanuvchi kiritgan qiymatlarni saqlab qoladi.
**Versiya farqlari:** manbada ko'rsatilmagan.
**Manba:** https://learn.microsoft.com/en-us/office/vba/api/word.formfield ; https://learn.microsoft.com/en-us/office/vba/api/word.formfields ; https://learn.microsoft.com/en-us/office/vba/api/word.document.protect ; https://learn.microsoft.com/en-us/office/vba/word/concepts/objects-properties-methods/using-activex-controls-on-word-documents

### ActiveX boshqaruv elementlari (ActiveX controls)
**Nima:** ActiveX control'lar (tugma, matn qutisi, spin-tugma va h.k.) hujjatning o'ziga qo'yilib, hodisalariga VBA kodi yoziladi. Ular dialog oynalarisiz, bevosita hujjat ichida foydalanuvchi bilan murakkab muloqot qilish uchun ishlatiladi.
**Qayerda:** **Control Toolbox** (rasmiy sahifadagi nom; hozirgi interfeysda Developer → Legacy Tools → ActiveX Controls ekanligi ochilgan sahifalarda yozilmagan). Xossalar: design mode da control ustida o'ng tugma → **Properties**.
**Qadamlar:**
1. **Control'ni qo'shish.** Chizma qatlamiga (drawing layer) qo'shish uchun Control Toolbox da control'ni bosing; matn qatlamiga (text layer) qo'shish uchun **Shift** ni bosib turib control'ni bosing.
2. **Xossalarni sozlash.** Design mode da control ustida o'ng tugmani bosib **Properties** ni tanlang — Properties oynasi ochiladi.
3. **Boshlang'ich qiymatlarni berish.** Control'larni protsedura ichida initsializatsiya qilish mumkin.
4. **Hodisa protseduralarini yozish.** Har bir control'ning tayyor hodisalar to'plami bor (masalan, buyruq tugmasida `Click`).
5. **Kod ishlayotganda qiymatlardan foydalanish.** Ba'zi xossalarni ish vaqtida o'zgartirish mumkin.
**Klaviatura yorliqlari:** Windows: **Shift** + bosish — control'ni matn qatlamiga qo'yish; Mac: manbada ko'rsatilmagan.
**Eslatmalar va cheklovlar:**
- Matn qatlamidagi control — `InlineShape` obyekti (`InlineShapes` kolleksiyasi), chizma qatlamidagisi — `Shape` obyekti (`Shapes` kolleksiyasi).
- Matn qatlamidagi control belgidek hisoblanadi va satr ichida belgi kabi joylashadi.
- Design mode da chizma qatlamidagi ActiveX control'lar faqat **Print Layout** yoki **Web Layout** ko'rinishida ko'rinadi.
- Foydalanuvchi control'lardan foydalansin, lekin hujjat maketini o'zgartirmasin desangiz — hujjatni forma sifatida himoyalang (rasmiy matnda: Forms panelidagi "Protect Form").
- Word hujjatdagi ActiveX control'lar uchun `LostFocus` va `GotFocus` hodisalarini o'zi amalga oshiradi; qolgan hodisalar Microsoft Forms yordamida hujjatlashtirilgan.
- Hujjatdagi ActiveX control hodisa protsedurasida `Me` kalit so'zi control'ni emas, **hujjatni** bildiradi.
**Versiya farqlari:** manbada ko'rsatilmagan (sahifalar eski "toolbar" atamalarini ishlatadi).
**Manba:** https://learn.microsoft.com/en-us/office/vba/word/concepts/objects-properties-methods/using-activex-controls-on-word-documents ; https://learn.microsoft.com/en-us/office/vba/word/concepts/objects-properties-methods/using-activex-controls-on-a-document-word

---

## Modul: Makroslar

### Makros yozib olish (Record Macro)
**Nima:** Record Macro siz bajargan amallarni avtomatik VBA kodiga aylantiradi. Bu takrorlanuvchi ishni avtomatlashtirishning eng tez yo'li va VBA ni o'rganish uchun ko'prik: yozilgan kodni o'qib, kerakli xossa va metodlarni topasiz.
**Qayerda:** **Developer** tabi → **Record Macro**; to'xtatish: **Developer → Stop Recording**.
**Qadamlar:**
1. **Developer** tabida **Record Macro** ni bosing.
2. Sukutdagi makros nomini o'zingiznikiga almashtiring va **OK** ni bosing — yozish boshlanadi (tugma matni **Stop Recording** ga o'zgaradi).
3. Kerakli amallarni bajaring (masalan, **Home** tabida **Increase Indent** tugmasini bosing).
4. **Developer → Stop Recording** ni bosing.
5. Natijani ko'rish: **Developer → Macros** → makros nomini tanlang → **Edit** — kod Visual Basic Editor da ochiladi.
6. Notanish xossani tushunish uchun kursorni uning ustiga qo'yib **F1** ni bosing.
**Klaviatura yorliqlari:** Windows: **F1** — VBE da belgilangan xossa/metod bo'yicha yordam; makros dialogi — **Alt+F8**. Mac: manbada ko'rsatilmagan.
**Eslatmalar va cheklovlar:**
- Makros yozuvchisi quyidagilarni **yoza olmaydi**: shartli tarmoqlanish, o'zgaruvchilarga qiymat berish, sikllar, maxsus foydalanuvchi formalari, xatolarni qayta ishlash, **sichqoncha bilan matn belgilash** (klaviatura kombinatsiyalaridan foydalanish kerak).
- Yozilgan makros `Selection` obyektiga tayanadi va har bir bosilgan tugmani yozadi; dialogda bitta parametrni o'zgartirsangiz ham, dialogning **barcha** parametrlarini kodga yozib qo'yadi.
- Yozuvchi niyatingiz haqida taxmin qiladi, shuning uchun hosil bo'lgan kod chalkash bo'lishi mumkin.
- Makrosga Word ichki buyrug'i nomini (masalan, `FileSave`) bersangiz, makros shu buyruq o'rnini egallaydi ("Word buyrug'ini almashtirish" mavzusiga qarang).
- Qidiruv parchasiga ko'ra (sahifa ochilmadi): Word for the web da makros yaratib bo'lmaydi; makrosni Quick Access Toolbar tugmasi yoki klaviatura kombinatsiyasi orqali ishga tushirish mumkin; barcha hujjatlarda ishlashi uchun Normal.dotm tanlanadi.
**Versiya farqlari:** Record Macro tugmasi Word va Excel da bor (rasmiy sahifa). Mac/Web bo'yicha ochilgan manbalarda ma'lumot yo'q.
**Manba:** https://learn.microsoft.com/en-us/office/vba/word/concepts/miscellaneous/recording-a-macro-to-generate-code ; https://learn.microsoft.com/en-us/office/vba/library-reference/concepts/getting-started-with-vba-in-office ; https://learn.microsoft.com/en-us/office/vba/word/concepts/customizing-word/revising-recorded-visual-basic-macros

### Makrosni ishga tushirish, tahrirlash va o'chirish (Macros dialog: Run, Edit, Delete)
**Nima:** Macros dialogi joriy hujjat yoki shablonlardan foydalanish mumkin bo'lgan barcha makroslar (VBA protseduralari) ro'yxatini ko'rsatadi va ularni ishga tushirish, kodini ochish, yaratish yoki o'chirish imkonini beradi.
**Qayerda:** **Developer → Macros** (Code guruhi) yoki **Alt+F8**. Qidiruv parchasiga ko'ra yana bir yo'l: **View → Macros → View Macros** (ochilgan sahifa bilan tasdiqlanmagan).
**Qadamlar:**
**Ishga tushirish:**
1. **Developer → Macros** ni bosing (yoki **Alt+F8**).
2. Ro'yxatdan makrosni tanlang va **Run** ni bosing.

**Tahrirlash:**
1. Macros dialogida makrosni tanlang.
2. **Edit** ni bosing — kod Visual Basic Editor da ochiladi; o'zgartiring. Sinash uchun kodni saqlash shart emas: hujjatga qaytib makrosni qayta ishga tushirish mumkin.

**O'chirish:**
1. Macros dialogida makrosni tanlang.
2. **Delete** ni bosing.

**Boshqa shablondagi makroslarni ko'rish:** dialogdagi **Macros in** ro'yxatidan shablon yoki hujjatni tanlang — shu joydagi makroslar ko'rsatiladi. **Word Commands** tanlansa, Word ning barcha ichki buyruqlari ro'yxati chiqadi.

**Koddan ishga tushirish:** `Application.Run "MakrosNomi"` (30 tagacha argument uzatish mumkin).
**Klaviatura yorliqlari:** Windows: **Alt+F8** — Macros dialogi. Mac: manbada ko'rsatilmagan.
**Eslatmalar va cheklovlar:**
- Nomi "Auto" bilan boshlanadigan makroslar avtomatik ishga tushadi ("Auto makroslar" mavzusi); muammo chiqarsa, ularni shu dialogdan o'chirish tavsiya etiladi.
- Avtomatik makros Word add-in'i tomonidan qo'shilgan bo'lishi mumkin; add-in shablonini o'chirsangiz, add-in funksiyasi buzilishi mumkin.
**Versiya farqlari:** manbada ko'rsatilmagan.
**Manba:** https://learn.microsoft.com/en-us/office/vba/library-reference/concepts/getting-started-with-vba-in-office ; https://learn.microsoft.com/en-us/office/vba/word/concepts/miscellaneous/modifying-a-word-command ; https://learn.microsoft.com/en-us/office/troubleshoot/word/save-changes-to-global-template ; https://learn.microsoft.com/en-us/office/vba/api/word.application.run

### Makrosni qayerda saqlash: Normal.dotm, hujjat, shablon; .docm va .dotm (Where macros are stored)
**Nima:** Makros uch joydan birida saqlanadi: Normal shabloni (barcha hujjatlar uchun), boshqa shablon (shu shablonga asoslangan hujjatlar uchun) yoki aniq bir hujjat. Xavfsizlik sababli makrosli fayl maxsus kengaytmada saqlanishi shart.
**Qayerda:** Makros yaratishda Macros dialogidagi **Macros in** ro'yxati (masalan, "Normal.dot(m) (Global Template)"); saqlashda **Save As** dagi fayl turi.
**Qadamlar:**
**Saqlash joyini tanlash:**
1. Barcha hujjatlarda ishlashi kerak bo'lsa — **Normal** shablonini tanlang (global makros).
2. Faqat ma'lum turdagi hujjatlar uchun — tegishli shablonni tanlang.
3. Faqat shu hujjat uchun — hujjatning o'zini tanlang va uni makrosli formatda saqlang.

**Fayl formatlari (`WdSaveFormat` bo'yicha):**

| Format | Konstanta | Qiymat |
|---|---|---|
| Word hujjati (.docx, sukutdagi) | `wdFormatDocumentDefault` / `wdFormatXMLDocument` | 16 / 12 |
| Makrosli hujjat (.docm) | `wdFormatXMLDocumentMacroEnabled` | 13 |
| Shablon (.dotx) | `wdFormatXMLTemplate` | 14 |
| Makrosli shablon (.dotm) | `wdFormatXMLTemplateMacroEnabled` | 15 |
| Word 97–2003 hujjati (.doc) | `wdFormatDocument` / `wdFormatDocument97` | 0 |
| Word 97–2003 shabloni (.dot) | `wdFormatTemplate` / `wdFormatTemplate97` | 1 |
| Strict Open XML hujjati | `wdFormatStrictOpenXMLDocument` | 24 |
| PDF / XPS | `wdFormatPDF` / `wdFormatXPS` | 17 / 18 |

**Klaviatura yorliqlari:** manbada ko'rsatilmagan.
**Eslatmalar va cheklovlar:**
- Makros kodini standart **.docx** fayliga saqlab bo'lmaydi; **.docm** (Word Macro-Enabled Document) kerak. Xavfsizlik uchun makrosli fayllar nomida "m" qo'shimchasi bor.
- .docm ochilganda ham Office xavfsizligi makroslarni ishga tushirmasligi mumkin (ogohlantirib yoki ogohlantirmasdan) — Trust Center sozlamalariga bog'liq.
- Auto makros ishlashi uchun u Normal shablonida, faol hujjatda yoki faol hujjat asoslangan shablonda bo'lishi kerak.
- O'zingiz uchun Normal.dotm da saqlash qulay, lekin makrosni boshqalarga tarqatish uchun alohida strategiya (shablon, imzolangan hujjat) kerak bo'ladi.
- Word sozlamalari jadvali bo'yicha: makroslar "Template/document" da, maxsus klavish tayinlovlari "Template" da saqlanadi.
**Versiya farqlari:** Word 2007 dan boshlab global shablon nomi Normal.dotm; Word 2003 va oldingilarda Normal.dot.
**Manba:** https://learn.microsoft.com/en-us/office/vba/library-reference/concepts/getting-started-with-vba-in-office ; https://learn.microsoft.com/en-us/office/vba/api/word.wdsaveformat ; https://learn.microsoft.com/en-us/office/vba/word/concepts/customizing-word/auto-macros ; https://learn.microsoft.com/en-us/office/vba/word/concepts/miscellaneous/modifying-a-word-command ; https://learn.microsoft.com/en-us/office/troubleshoot/word/reset-options-and-settings-in-word

### Visual Basic Editor (VBE)
**Nima:** Visual Basic Editor — VBA kodini yozish, tahrirlash va sozlash (debug) muhiti. U Office bilan birga o'rnatiladi, lekin Developer tabi yoqilmaguncha ko'pchilik uni ko'rmaydi.
**Qayerda:** **Developer → Visual Basic**; yoki **Developer → Macros → (makros) → Edit**.
**Qadamlar:**
**Kod yozish va sinash:**
1. Developer tabida **Visual Basic** ni bosing.
2. **Project Explorer** oynasida loyihani tanlang: **Normal** (Normal shabloni) yoki hujjat loyihasi. Hujjat hodisalari uchun **Microsoft Word Objects** papkasidagi **ThisDocument** ni ikki marta bosing.
3. Kodni yozing yoki joylashtiring.
4. Hujjatga qaytib, **Developer → Macros → Run** bilan ishga tushiring.

**Xatoni topish (debug):**
1. Run-time xato chiqsa, xabar oynasida **Debug** ni bosing — VBE maxsus rejimga o'tib, xato bergan satrni **sariq** bilan belgilaydi.
2. Kodni to'g'rilang (ishlab turgan kodni o'zgartirish mumkin) va Debug menyusi ostidagi yashil "play" tugmasi bilan davom ettiring.
3. Murakkab dasturlar uchun **Debug** menyusidan: to'xtash nuqtalari (breakpoints), kuzatuvlar (watches), satrma-satr bajarish.
**Klaviatura yorliqlari:** Windows: **F1** — belgilangan kalit so'z bo'yicha yordam; VBE ni ochish yorlig'i (Alt+F11) ochilgan sahifalarda ko'rsatilmagan. Mac: manbada ko'rsatilmagan.
**Eslatmalar va cheklovlar:**
- Ikki turdagi xato bor: **sintaksis xatosi** (til qoidasi buzilgan; VBE darhol ogohlantiradi, satr qizil bo'ladi, masalan "Compile error: Expected: expression") va **run-time xato** (sintaksis to'g'ri, lekin bajarishda muvaffaqiyatsiz, masalan "Object doesn't support this property or method").
- VBA da satr qiymatlari **qo'shtirnoq** ichida yoziladi; apostrof (') bilan boshlangan qism — izoh (yashil rangda), VBA uni e'tiborsiz qoldiradi.
- Barcha makroslarda `Application` obyekti nazarda tutiladi (uni yozmasa ham bo'ladi).
- O'zgaruvchi `Dim ... As ...` bilan e'lon qilinadi; tarmoqlanish `If ... Then ... Else ... End If`, sikl `For ... Next`.
- Maslahatlar (rasmiy): tayyor misoldan boshlang; masalani eng kichik bo'laklarga ajratib har birini alohida sinang; yozishdan oldin vazifani Word ning tayyor vositalari (uslublar, klavishlar, Ctrl+Y bilan takrorlash) bilan hal qilib bo'lmasligini tekshiring.
**Versiya farqlari:** manbada ko'rsatilmagan.
**Manba:** https://learn.microsoft.com/en-us/office/vba/library-reference/concepts/getting-started-with-vba-in-office ; https://learn.microsoft.com/en-us/office/vba/word/concepts/objects-properties-methods/using-events-with-the-document-object

### Yozib olingan makrosni takomillashtirish (Revising recorded macros)
**Nima:** Yozuvchi hosil qilgan kod ishlaydi, lekin ortiqcha va mo'rt bo'ladi. Uni qo'lda tozalash makrosni tezroq, ishonchliroq va kursor holatiga bog'liq bo'lmagan qiladi.
**Qayerda:** Visual Basic Editor (**Developer → Macros → Edit**).
**Qadamlar:**
1. **`Selection` ni olib tashlang.** Yozilgan kod deyarli har satrda `Selection.` bilan boshlanadi va kursorni siljitadi. Uning o'rniga `Range` obyektidan foydalaning va obyekt mavjudligini oldindan tekshiring (masalan, `Bookmarks.Exists`).
2. **`With … End With` dan foydalaning.** Bir obyektga tegishli bir nechta ko'rsatmani bitta blokka yig'ing.
3. **Keraksiz xossalarni o'chiring.** Dialogdan yozilgan kod dialogning barcha parametrlarini o'rnatadi; faqat o'zgartirmoqchi bo'lganlaringizni qoldiring — makros tezroq ishlaydi va boshqa sozlamalarga tegmaydi.
4. **Keraksiz argumentlarni o'chiring.** Masalan, `Documents.Open` da bo'sh satrga teng parol argumentlarini olib tashlash mumkin.

**Misol (o'zimiz yozgan): xatcho'pdan keyin matn qo'yish, kursorni siljitmasdan**
```vb
Sub XatchopdanKeyinYozish()
    Dim joy As Long
    If ActiveDocument.Bookmarks.Exists("Imzo") Then
        joy = ActiveDocument.Bookmarks("Imzo").End
        ActiveDocument.Range(joy, joy).InsertAfter " Tasdiqlandi"
    End If
End Sub
```
**Klaviatura yorliqlari:** manbada ko'rsatilmagan.
**Eslatmalar va cheklovlar:**
- Xatcho'p mavjud bo'lmasa, yozib olingan (tekshiruvsiz) makros xato beradi — shuning uchun `Exists` tekshiruvi kerak.
- Sozlash paytida `Range` to'g'ri joyni ko'rsatayotganini tekshirish uchun vaqtincha `.Select` ni chaqirib ko'rish mumkin.
**Versiya farqlari:** manbada ko'rsatilmagan.
**Manba:** https://learn.microsoft.com/en-us/office/vba/word/concepts/customizing-word/revising-recorded-visual-basic-macros ; https://learn.microsoft.com/en-us/office/vba/word/concepts/working-with-word/working-with-range-objects

### Word buyrug'ini makros bilan almashtirish (Modifying a Word command)
**Nima:** Word ning deyarli har bir ichki buyrug'ini shu nomdagi makros yozib o'zgartirish mumkin. Masalan, `FileSave` nomli makros yaratsangiz, Save buyrug'i (menyu, tugma yoki Ctrl+S orqali) o'rniga sizning makrosingiz ishlaydi.
**Qayerda:** **Alt+F8** → **Macros in: Word Commands**.
**Qadamlar:**
1. **Alt+F8** ni bosing.
2. **Macros in** ro'yxatida **Word commands** ni tanlang.
3. **Macro name** ro'yxatida buyruqni tanlang (masalan, `FileSave`).
4. **Macros in** ro'yxatida makros saqlanadigan shablon yoki hujjatni tanlang (masalan, Normal — global o'zgarish uchun).
5. **Create** ni bosing — VBE da tayyor protsedura ochiladi (ichida asl amal, masalan `ActiveDocument.Save`). Kerakli ko'rsatmalarni qo'shing yoki o'zgartiring.
**Klaviatura yorliqlari:** Windows: **Alt+F8**. Mac: manbada ko'rsatilmagan.
**Eslatmalar va cheklovlar:**
- Buyruq nomlari lentadan oldingi menyu tuzilishiga asoslangan: avval menyu nomi, keyin buyruq (Save → `FileSave`).
- Asl holatni tiklash uchun makrosni qayta nomlang yoki o'chiring.
- Muqobil usul: buyruq nomi bilan atalgan kod moduli yaratib, ichiga `Main` nomli protsedura yozish.
- Makrosga ichki buyruq nomini tasodifan bermaslik kerak — u ichki buyruqni almashtirib qo'yadi.
**Versiya farqlari:** manbada ko'rsatilmagan.
**Manba:** https://learn.microsoft.com/en-us/office/vba/word/concepts/miscellaneous/modifying-a-word-command

### Makros xavfsizligi sozlamalari (Macro Settings, Trust Center)
**Nima:** Trust Center dagi Macro Settings ishonchli joyda bo'lmagan hujjatlardagi makroslar bilan nima qilinishini belgilaydi. Sukutda makroslar o'chirilgan, lekin foydalanuvchi ogohlantiriladi va ularni yoqishi mumkin.
**Qayerda:** **File → Options → Trust Center → Trust Center Settings… → Macro Settings**.
**Qadamlar:**
1. **File → Options** ni oching.
2. **Trust Center** ni, so'ng **Trust Center Settings** ni bosing.
3. **Macro Settings** ni tanlang.
4. Ishonchli joyda bo'lmagan hujjatlar uchun quyidagi variantlardan birini tanlang:
   - **Disable all macros without notification** — barcha makroslar ogohlantirishsiz o'chiriladi;
   - **Disable all macros with notification** — barcha makroslar o'chiriladi, lekin xabar chiqadi (**sukutdagi sozlama**; foydalanuvchi Trust Bar dagi **Enable content** orqali yoqishi mumkin);
   - **Disable all macros except digitally signed macros** — faqat raqamli imzolangan makroslar ishlaydi;
   - **Enable all macros (not recommended, potentially dangerous code can run)** — barchasi yoqiladi (tavsiya etilmaydi).
5. **OK** ni bosing.
**Klaviatura yorliqlari:** manbada ko'rsatilmagan.
**Eslatmalar va cheklovlar:**
- Makroslar ishlashiga ruxsat berishning uch mexanizmi: **Trusted Locations** (ishonchli papkalar), **Trusted Documents** (ishonchli hujjatlar), **Trusted Publishers** (ishonchli nashriyotchilar). Tarqatish uchun eng ko'chma variant — raqamli imzolangan hujjatlar bilan ishlaydigan Trusted Publishers.
- Trust Center da foydalanuvchi **Enable content** ni bossa, fayl Trusted Document hisoblanadi va makroslari keyin ham ishlayveradi.
- Tashkilotlarda bu sozlamalar siyosatlar (masalan, "VBA Macro Notification Settings") bilan boshqarilishi mumkin; siyosat sozlangan bo'lsa, foydalanuvchi tanlovi ustidan turadi.
**Versiya farqlari:** Variantlar ro'yxati Word 2007/2010 haqidagi rasmiy maqoladan olingan; hozirgi versiyalarda yo'l (File → Options → Trust Center → Trust Center Settings… → Macro Settings) va sukutdagi qiymat ("Disable all macros with notification") Microsoft 365 Apps hujjatida tasdiqlangan.
**Manba:** https://learn.microsoft.com/en-us/office/troubleshoot/word/save-changes-to-global-template ; https://learn.microsoft.com/en-us/microsoft-365-apps/security/internet-macros-blocked ; https://learn.microsoft.com/en-us/office/vba/library-reference/concepts/getting-started-with-vba-in-office

### Internetdan kelgan fayllarda makroslarning bloklanishi (Macros from the internet are blocked by default)
**Nima:** VBA makroslari zararli dasturlarni tarqatishning keng tarqalgan yo'li bo'lgani uchun Office sukut bo'yicha internetdan kelgan fayllardagi makroslarni bloklaydi. Bunday fayl ochilganda **SECURITY RISK** bannerida xabar va **Learn More** tugmasi chiqadi; **Enable content** tugmasi bo'lmaydi.
**Qayerda:** Fayl ustida o'ng tugma → **Properties** → **General** → **Unblock** katagi (Windows File Explorer).
**Qadamlar:**
**Office makrosni ishga tushirish-tushirmaslikni qanday aniqlaydi (rasmiy sxema):**
1. Foydalanuvchi internetdan olingan makrosli faylni ochadi (masalan, xat ilovasi). Faylda **Mark of the Web (MOTW)** bor — uni Windows ishonchsiz joydan (internet, Restricted zone) kelgan fayllarga qo'shadi.
2. Fayl **Trusted Location** dan bo'lsa — makroslar yoqilgan holda ochiladi. Aks holda tekshiruv davom etadi.
3. Makroslar raqamli imzolangan va qurilmada mos **Trusted Publisher** sertifikati bo'lsa — makroslar yoqiladi. Aks holda davom etadi.
4. Siyosatlar tekshiriladi: makroslar siyosat bilan bloklangan bo'lsa — bloklanadi; ruxsat etilgan bo'lsa — yoqiladi; sozlanmagan bo'lsa — davom etadi.
5. Foydalanuvchi bu faylni o'zgarishdan oldin ochib **Enable content** ni bosgan bo'lsa — fayl ishonchli hisoblanadi va makroslar yoqiladi.
6. Aks holda — makroslar bloklanadi va **Security Risk** banneri chiqadi.

**Ishonchli fayldagi makrosni ochish (bitta fayl):**
1. Faylni yoping.
2. File Explorer da fayl ustida o'ng tugmani bosib **Properties** ni tanlang.
3. **General** tabida **Unblock** katagini belgilang va tasdiqlang (bu MOTW ni olib tashlaydi).
4. Faylni qayta oching.
Muqobil: PowerShell da `Unblock-File` buyrug'i — xuddi shu ishni qiladi (ZoneId qiymatini o'chiradi).

**Stsenariylar bo'yicha yechimlar (rasmiy jadvaldan):**

| Holat | Yechim |
|---|---|
| Alohida fayllar | Properties → General → **Unblock**; yoki `Unblock-File` |
| Tarmoq papkasi yoki ishonchli veb-saytdagi fayllar | Faylni Unblock qilish; yoki joyni **Trusted site** qilib belgilash; yoki **Local intranet** zonasiga qo'shish |
| OneDrive / SharePoint (Teams kanali sayti ham) | **Open in Desktop App** bilan ochish; yuklab olingan nusxadan MOTW ni olib tashlash; joyni Trusted site qilish |
| Makrosli shablonlar (.dot, .dotm, .pot, .potm, .xlt, .xltm) | Qurilmada: MOTW ni olib tashlash yoki shablonni Trusted Location ga saqlash. Tarmoqda: raqamli imzo + nashriyotchiga ishonish yoki joyga ishonish |
| Ishonchli nashriyotchi imzolagan makroslar | [tavsiya] sertifikatni foydalanuvchilarga markazlashgan tarqatish; yoki MOTW ni olib tashlab, nashriyotchini ishonchli deb qo'shish |
| Qurilmadagi papkalarda turadigan fayllar guruhi | Papkani **Trusted Location** qilish |

**Klaviatura yorliqlari:** manbada ko'rsatilmagan.
**Eslatmalar va cheklovlar:**
- MOTW faqat **NTFS** fayl tizimidagi fayllarga qo'yiladi; FAT32 qurilmalardagi fayllarga qo'yilmaydi.
- Tarmoq papkasidagi fayl Local intranet zonasida yoki Trusted site da bo'lmasa (masalan, papkaga IP manzil orqali kirilsa), undagi makroslar ham bloklanadi; bunday faylda Unblock katagi ko'rinmasligi yoki ta'sir qilmasligi mumkin.
- OneDrive sinxronlash dasturi yuklab olgan fayllar va OneDrive ga sinxronlangan Windows "known folders" (Desktop, Documents, Pictures, Screenshots, Camera Roll) dagi fayllarda MOTW bo'lmaydi.
- Bir sertifikat bilan imzolangan barcha makroslar ishonchli hisoblanadi; Trusted publisher — faqat Office emas, butun Windows uchun sozlama.
- Trusted Location ga saqlangan faylda MOTW tekshiruvi o'tkazib yuboriladi — shuning uchun bunday joylarni kam va ehtiyotkorlik bilan ishlatish kerak; tarmoq joyini Trusted Location qilish tavsiya etilmaydi.
- Makrosli **shablon** internetdan yuklangan bo'lsa, undagi makroslar ham bloklanadi — Word shablonlari (.dot, .dotm) bilan ishlaganda buni yodda tuting.
**Versiya farqlari:** O'zgarish faqat **Windows** dagi Office ga va Access, Excel, PowerPoint, Project, Publisher, Visio, Word ga tegishli. Word uchun kanallar bo'yicha: Current Channel (Preview) — Version 2203 (2022-yil 12-apreldan); Current Channel — Version 2206 (2022-yil 27-iyuldan); Monthly Enterprise Channel — Version 2208 (2022-yil 11-oktabr); Semi-Annual Enterprise Channel (Preview) — Version 2208 (2022-yil 11-oktabr); Semi-Annual Enterprise Channel — Version 2208 (2023-yil 10-yanvar). **Mac, Android, iOS va Office on the web ga ta'sir qilmaydi.** Office LTSC 2021 / Office 2019 kabi doimiy (perpetual) versiyalarda "avval Enable content bosilganmi" tekshiruvi tartibda oldinroq (3-qadamdan keyin) turadi.
**Manba:** https://learn.microsoft.com/en-us/microsoft-365-apps/security/internet-macros-blocked

### Ishonchli joylar va ishonchli nashriyotchilar (Trusted Locations, Trusted Publishers)
**Nima:** Trusted Location — ichidagi fayllar xavfsiz deb hisoblanadigan papka: bunday fayllar tahdid tekshiruvlaridan, File Block sozlamalaridan o'tkazib yuboriladi, Protected View da ochilmaydi va ulardagi barcha faol mazmun (makroslar, imzolanmagan add-in'lar, ActiveX, tashqi ma'lumotga ulanishlar) yoqilgan bo'ladi.
**Qayerda:** **File → Options → Trust Center → Trust Center Settings… → Trusted Locations**.
**Qadamlar:**
1. **File → Options → Trust Center → Trust Center Settings…** ni oching.
2. **Trusted Locations** bo'limida mavjud ishonchli joylar ro'yxatini ko'ring.
3. Yangi joy qo'shish/o'zgartirish/o'chirish shu yerda bajariladi (aniq tugma nomlari ochilgan sahifada berilmagan; siyosat taqiqlamagan bo'lsa, foydalanuvchi o'zi boshqara oladi).
**Klaviatura yorliqlari:** manbada ko'rsatilmagan.
**Eslatmalar va cheklovlar:**
- Sukutda faqat qurilmaning o'zidagi (lokal) joylarga ruxsat beriladi; tarmoq joyini qo'shish mumkin, lekin tavsiya etilmaydi.
- Ildiz papkalarni (masalan, C: diski yoki butun Documents papkasi) ishonchli qilmang — ichida alohida quyi papka yarating.
- Office o'rnatilganda ba'zi Trusted Location'lar sukut bo'yicha yaratiladi.
- Bir joydan bir nechta Office ilovasi foydalanishi mumkin.
- Ishonchli joy papkasi himoyalangan bo'lishi kerak: faqat vakolatli foydalanuvchilar kirishi, o'zgartirish kerak bo'lmaganlarga faqat o'qish huquqi berilishi lozim.
- Trusted Locations sozlamasi Trust Center da Access, Excel, PowerPoint, Visio va Word da bor.
**Versiya farqlari:** Rasmiy sahifa Office LTSC 2024, LTSC 2021, Office 2019, Office 2016 ning hajmiy litsenziyali versiyalariga tegishli deb belgilangan.
**Manba:** https://learn.microsoft.com/en-us/microsoft-365-apps/security/trusted-locations ; https://learn.microsoft.com/en-us/microsoft-365-apps/security/internet-macros-blocked


## Modul: Word obyekt modeli (VBA)

### Document obyekti va Documents to'plami (Document object)
**Nima:** Document — ochiq Word hujjati; Documents to'plamida hozir ochiq barcha hujjatlar bor. Hujjatni nomi yoki tartib raqami bilan olish, ActiveDocument (fokusdagi hujjat) orqali ishlash mumkin.
**Qayerda:** VBE → kod (Alt+F11 — yorliq manbada tasdiqlanmadi; VBE mavzusiga qarang).
**Qadamlar:**
1. Nom bilan: `Documents("Report.doc").Close SaveChanges:=wdDoNotSaveChanges`.
2. Tartib raqami bilan: `Documents(1).Activate`.
3. Fokusdagi hujjat: `ActiveDocument.PageSetup.Orientation = wdOrientLandscape`, so'ng `ActiveDocument.PrintOut`.
**Klaviatura yorliqlari:** manbada ko'rsatilmagan.
**Eslatmalar va cheklovlar:**
- Document hodisalari (events): New, Open, Close, ContentControlAfterAdd, ContentControlBeforeContentUpdate, ContentControlBeforeDelete, ContentControlBeforeStoreUpdate, ContentControlOnEnter, ContentControlOnExit, BuildingBlockInsert, Sync, XMLAfterInsert, XMLBeforeDelete.
- Sahifada ko'p metodlar ro'yxati bor: Activate, Close, Compare, Merge, Protect, Range, PrintOut, ExportAsFixedFormat, AcceptAllRevisions, RejectAllRevisions, CheckSpelling, CheckGrammar va h.k. (nomlari manbada; tavsifi har biri alohida sahifada).
**Versiya farqlari:** manbada ko'rsatilmagan.
**Manba:** https://learn.microsoft.com/en-us/office/vba/api/word.document

### Yangi hujjat yaratish: Documents.Add (Documents.Add method)
**Nima:** Bo'sh yangi hujjat qo'shadi va Document obyektini qaytaradi; shablonga asoslash yoki shablonning o'zini ochish mumkin.
**Qayerda:** VBA kodi.
**Qadamlar:**
1. Oddiy yangi hujjat (Normal shabloni): `Documents.Add`.
2. Shablon asosida: `Documents.Add Template:="<shablon fayl yo'li>"`.
3. Shablonni o'zi sifatida ochish: `Documents.Add Template:=tmpName, NewTemplate:=True`.

**Parametrlar:** **Template** (shablon nomi; berilmasa Normal), **NewTemplate** (True — shablon sifatida ochish, standart False), **DocumentType** (wdNewBlankDocument, wdNewEmailMessage, wdNewFrameset, wdNewWebPage; standart wdNewBlankDocument), **Visible** (False bo'lsa hujjat oynasi ko'rinmaydi; standart True).
**Klaviatura yorliqlari:** manbada ko'rsatilmagan.
**Eslatmalar va cheklovlar:**
- Sahifa misollarida eski .dot shablon yo'li ko'rsatilgan; zamonaviy .dotx/.dotm uchun yo'lni o'zingiz yozasiz (manbada .dotx misoli yo'q).
**Versiya farqlari:** manbada ko'rsatilmagan.
**Manba:** https://learn.microsoft.com/en-us/office/vba/api/word.documents.add

### Mavjud hujjatni ochish: Documents.Open (Documents.Open method)
**Nima:** Ko'rsatilgan faylni ochib Documents to'plamiga qo'shadi va Document qaytaradi.
**Qayerda:** VBA kodi.
**Qadamlar:**
1. Eng kamida **FileName** (yo'li bilan) beriladi.
2. Kerak bo'lsa parametrlar: **ReadOnly** (faqat o'qish; "read-only recommended" belgisi bor hujjatda bekor qilmaydi), **AddToRecentFiles**, **PasswordDocument**, **PasswordTemplate**, **Revert** (hujjat allaqachon ochiq bo'lsa: True — saqlanmagan o'zgarishlarni tashlab qayta ochadi; False — ochiq hujjatni faollashtiradi), **ConfirmConversions**, **OpenAndRepair**, **Visible** va boshqalar.
**Klaviatura yorliqlari:** manbada ko'rsatilmagan.
**Eslatmalar va cheklovlar:**
- To'liq parametrlar ro'yxati: FileName, ConfirmConversions, ReadOnly, AddToRecentFiles, PasswordDocument, PasswordTemplate, Revert, WritePasswordDocument, WritePasswordTemplate, Format, Encoding, Visible, OpenConflictDocument, OpenAndRepair, DocumentDirection, NoEncodingDialog (qolganlarining tavsifi shu qismda o'qilmadi).
**Versiya farqlari:** manbada ko'rsatilmagan.
**Manba:** https://learn.microsoft.com/en-us/office/vba/api/word.documents.open

### Range obyekti (Range object)
**Nima:** Hujjatning uzluksiz bo'lagi — boshlanish va tugash belgi o'rni bilan aniqlanadi. Selection'ga bog'liq emas: tanlovni o'zgartirmasdan ishlash mumkin; bir vaqtda ko'p Range bo'lishi mumkin.
**Qayerda:** VBA kodi.
**Qadamlar:**
1. Belgi o'rinlari bilan: `Set myRange = ActiveDocument.Range(Start:=0, End:=10)` (birinchi 10 belgi).
2. Boshqa obyektdan: `Set aRange = ActiveDocument.Paragraphs(1).Range` (birinchi abzas).
3. Bir necha abzas: `ActiveDocument.Range(Start:=ActiveDocument.Paragraphs(2).Range.Start, End:=ActiveDocument.Paragraphs(4).Range.End)` (2-4 abzas).
**Klaviatura yorliqlari:** manbada ko'rsatilmagan.
**Eslatmalar va cheklovlar:**
- Bookmark'dan farqli, Range faqat uni aniqlagan protsedura ishlayotgan vaqtdagina mavjud.
- Range xossasi ko'p obyektda bor (Paragraph, Bookmark, Cell va h.k.).
**Versiya farqlari:** manbada ko'rsatilmagan.
**Manba:** https://learn.microsoft.com/en-us/office/vba/api/word.range

### Selection obyekti (Selection object)
**Nima:** Oynadagi joriy tanlov yoki hech narsa tanlanmagan bo'lsa — kursor (insertion point). Har bir hujjat paneli uchun bitta Selection, butun ilovada faqat bittasi faol.
**Qayerda:** VBA kodi.
**Qadamlar:**
1. Joriy tanlovni nusxalash: `Selection.Copy`.
2. Boshqa hujjat tanlovi: `Documents(3).ActiveWindow.Selection.Cut`.
3. Panellar o'rtasida: `ActiveDocument.ActiveWindow.Panes(1).Selection.Copy`, so'ng `...Panes(2).Selection.Paste`.
4. Matn: `Text` — Selection'ning standart xossasi.
**Klaviatura yorliqlari:** manbada ko'rsatilmagan.
**Eslatmalar va cheklovlar:**
- Muhim (sahifada belgilangan): izohli (Comments) tanlovda `Selection.Bold` kabi buyruqlar va `Selection.TypeText` endi matnga formatlash/matn kiritmaydi.
- Shu sababli kodni Selection emas, Range asosida yozish ishonchliroq (sahifa to'g'ridan-to'g'ri shunday demaydi; bu o'z xulosamiz — manbada Range/Selection farqi tushuntirilgan).
**Versiya farqlari:** manbada ko'rsatilmagan.
**Manba:** https://learn.microsoft.com/en-us/office/vba/api/word.selection

### Kodda qidirish va almashtirish (Find and Replacement objects)
**Nima:** Find obyekti Selection yoki Range'dan olinadi. Selection orqali topilsa, tanlov topilgan joyga ko'chadi; Range orqali topilsa, tanlov o'zgarmaydi, Range topilgan joyga qayta aniqlanadi. Replacement obyekti almashtirish shartlarini beradi.
**Qayerda:** VBA kodi.
**Qadamlar:**

**Topib belgilash (Selection)**
1. `With Selection.Find`: `.Forward = True`, `.Wrap = wdFindStop`, `.Text = "Hello"`, `.Execute`.

**Tanlovni o'zgartirmasdan (Range)**
1. `With ActiveDocument.Content.Find`: `.Text = "blue"`, `.Forward = True`, `.Execute`.
2. `If .Found = True Then .Parent.Bold = True` — topilgan so'z qalin bo'ladi.

**Hammasini almashtirish**
1. `Set myRange = ActiveDocument.Content`
2. `With myRange.Find`: `.ClearFormatting`, `.Replacement.ClearFormatting`, `.Text = "Hello"`, `.Replacement.Text = "Goodbye"`, `.Execute Replace:=wdReplaceAll`.
**Klaviatura yorliqlari:** manbada ko'rsatilmagan.
**Eslatmalar va cheklovlar:**
- Find va Replacement ikkalasida ham `ClearFormatting` chaqirish tavsiya: faqat Find'da chaqirilsa kutilmagan almashtirish matni chiqishi mumkin (Find.Text sahifasi misoli shunday yozilgan).
- Find obyekti xossalari Find and Replace dialogidagi variantlarga mos; ularni xossa sifatida yoki `Execute` argumentlari sifatida berish mumkin.
**Versiya farqlari:** manbada ko'rsatilmagan.
**Manba:** https://learn.microsoft.com/en-us/office/vba/word/concepts/customizing-word/finding-and-replacing-text-or-formatting ; https://learn.microsoft.com/en-us/office/vba/api/word.find.text

### Jadval obyekti (Table object)
**Nima:** Bitta jadval; Tables to'plami tanlov, Range yoki hujjatdagi jadvallarni o'z ichiga oladi.
**Qayerda:** VBA kodi.
**Qadamlar:**
1. Bitta jadval: `ActiveDocument.Tables(1)` (indeks tanlov/Range/hujjatdagi o'rin).
2. Matnga aylantirish: `ActiveDocument.Tables(1).ConvertToText Separator:=wdSeparateByTabs`.
3. Yangi jadval: `Set myRange = ActiveDocument.Range(Start:=0, End:=0)`, so'ng `ActiveDocument.Tables.Add Range:=myRange, NumRows:=3, NumColumns:=4` (hujjat boshida 3×4).
**Klaviatura yorliqlari:** manbada ko'rsatilmagan.
**Eslatmalar va cheklovlar:**
- Metodlar: ApplyStyleDirectFormatting, AutoFitBehavior, AutoFormat, Cell, ConvertToText, Delete, Select, Sort, SortAscending, SortDescending, Split, UpdateAutoFormat.
- Xossalar (ba'zilari): AllowAutoFit, Borders, Columns, Rows, Shading, Style, PreferredWidth, PreferredWidthType, Title, Descr, NestingLevel, TableDirection, Spacing, ID.
**Versiya farqlari:** manbada ko'rsatilmagan.
**Manba:** https://learn.microsoft.com/en-us/office/vba/api/word.table

### Hujjatni VBA bilan himoyalash (Document.Protect)
**Nima:** Hujjatni ruxsatsiz o'zgartirishdan himoyalaydi; himoya turi WdProtectionType bilan beriladi (masalan, faqat forma maydonlari uchun wdAllowOnlyFormFields).
**Qayerda:** VBA kodi (qo'lda: Review → Restrict Editing).
**Qadamlar:**
1. `expression.Protect Type, NoReset, Password, UseIRM, EnforceStyleLock` shaklida chaqiring.
2. **Type** majburiy; **NoReset** — Type forma maydonlari bo'lmasa e'tiborga olinmaydi (False: forma maydonlari standart qiymatga qaytariladi; True: joriy qiymat saqlanadi); **Password** — tahrir/himoyani olib tashlash uchun parol; **UseIRM** — Information Rights Management; **EnforceStyleLock** — formatlash cheklovlari kuchga kiradi.
**Klaviatura yorliqlari:** manbada ko'rsatilmagan.
**Eslatmalar va cheklovlar:**
- Metod qiymat qaytarmaydi (VOID).
**Versiya farqlari:** manbada ko'rsatilmagan.
**Manba:** https://learn.microsoft.com/en-us/office/vba/api/word.document.protect

## Modul: Shablonlar

### Shablon yaratish va ishlatish (Create a template)
**Nima:** Tez-tez kerak bo'ladigan hujjat turini (oylik hisobot, kompaniya logotipli taqdimot) shablon sifatida saqlab, har safar noldan boshlamaslik.
**Qayerda:** File → Save As (Windows: This PC); File → New → Personal/Custom.
**Qadamlar:**

**Saqlash**
1. File → Save As; **This PC** ni ikki marta bosing.
2. **File name** ga nom yozing.
3. **Save as type** ro'yxatidan **Word Template** ni tanlang (makrosli bo'lsa **Word Macro-Enabled Template**).
4. Office avtomatik **Custom Office Templates** papkasiga o'tadi; Save.

**Tahrirlash**
1. File → Open → This PC → Documents ichidagi **Custom Office Templates** papkasi.
2. Shablonni tanlab oching, o'zgartiring, saqlang va yoping.

**Yangi hujjat**
1. File → New → **Personal** (ba'zan **Custom** deb yoziladi) → shabloningizni tanlang.
**Klaviatura yorliqlari:** manbada ko'rsatilmagan.
**Eslatmalar va cheklovlar:**
- Eski Office shablonlarini Office 2013/2016 da ishlatish uchun Custom Office Templates papkasiga ko'chirish kerak ("Fix it" vositasi eslatilgan).
- Sahifaning macOS qismi va qolgan bo'limlari bu yerda to'liq o'qilmadi.
- Shablonning .dotx/.dotm farqi (faqat .dotm makroslarga ruxsat beradi) — faqat qidiruv xulosasida, ochilgan qismda "makrosli shablon" formatida tasdiqlangan.
**Versiya farqlari:** Windows va macOS bo'limlari mavjud.
**Manba:** https://support.microsoft.com/en-us/word/create-a-template

## Modul: Hujjatni saqlash va yopish (VBA)

### Hujjatni kod bilan saqlash: Document.SaveAs2 (SaveAs2 method)
**Nima:** `SaveAs2` hujjatni yangi nom yoki yangi formatda saqlaydi. Argumentlarning ko'pi File → Save As dialogidagi parametrlarga mos.
**Qayerda:** VBE (Alt+F11) → modulda `ActiveDocument.SaveAs2 ...`.
**Qadamlar:**

**Sintaksis va asosiy argumentlar**
1. Chaqiruv: `expression.SaveAs2(FileName, FileFormat, LockComments, Password, AddToRecentFiles, WritePassword, ReadOnlyRecommended, EmbedTrueTypeFonts, SaveNativePictureFormat, SaveFormsData, SaveAsAOCELetter, Encoding, InsertLineBreaks, AllowSubstitutions, LineEnding, AddBiDiMarks, CompatibilityMode)`; hammasi ixtiyoriy.
2. **FileName** — nom; berilmasa, joriy papka va fayl nomi. Saqlanmagan hujjatda standart nom (masalan Doc1.doc). Shu nomli fayl bor bo'lsa, so'ramasdan ustiga yoziladi.
3. **FileFormat** — `WdSaveFormat` konstantasi; boshqa formatlar uchun FileConverter obyektining SaveFormat qiymati.
4. **Password** — hujjatni ochish paroli; **WritePassword** — o'zgarishni saqlash paroli; **ReadOnlyRecommended** — ochilganda faqat o'qishni tavsiya qiladi.
5. **LockComments** — izohlar uchun qulf; **EmbedTrueTypeFonts** — TrueType shriftlarni hujjatga joylaydi; **SaveFormsData** — formaga kiritilgan ma'lumotni yozuv sifatida saqlaydi.
6. **Matn fayllar uchun:** Encoding, InsertLineBreaks, AllowSubstitutions (masalan © ni (c) ga almashtirish; sukut False), LineEnding (wdCRLF — sukut, yoki wdCROnly).
7. **CompatibilityMode** — `WdCompatibilityMode` konstantasi; qiymat berilmasa 0 qo'yiladi, ya'ni hujjatning joriy moslik rejimi saqlanadi.

**Rasmiy misollar (mazmuni)**
1. RTF: `ActiveDocument.SaveAs2 FileName:="Text.rtf", FileFormat:=wdFormatRTF`.
2. Matn fayl: kengaytmani `InStrRev` bilan topib, `.txt` qo'yib, `FileFormat:=wdFormatText` bilan saqlash (hujjat saqlanmagan bo'lsa, `InputBox` bilan nom so'raladi).
3. Parol bilan: `docCurrent.SaveAs2 WritePassword:=strPWD`.
**Klaviatura yorliqlari:** yo'q (VBA metodi).
**Eslatmalar va cheklovlar:**
- Mavjud faylni ogohlantirmasdan ustidan yozadi — kodda fayl mavjudligini tekshiring.
- Parol argumentlari uchun sahifa "Remarks" ga havola qiladi; Remarks matni ochilgan nusxada ko'rinmadi (OCHIQ SAVOLLAR).
- Natija qiymati yo'q (Nothing qaytaradi).
**Versiya farqlari:** manbada ko'rsatilmagan (sahifa yangilangan sana: 2022-01-19).
**Manba:** https://learn.microsoft.com/en-us/office/vba/api/word.saveas2

### Hujjatni kod bilan saqlash, yopish va faollashtirish (Save, Close, Activate, ActiveDocument)
**Nima:** Ochiq hujjatlar bilan ishlashning asosiy VBA amallari: bitta yoki hammasini saqlash/yopish, kerakli hujjatni faollashtirish, ochiq yoki ochiq emasligini tekshirish.
**Qayerda:** VBE → modul; `Documents` to'plami va `Document` obyekti.
**Qadamlar:**

**Saqlash**
1. Bittasi: `Documents("Sales.doc").Save`.
2. Hammasi: `Documents.Save`.
3. Yangi nom bilan: `ActiveDocument.SaveAs FileName:="Temp.doc"` (FileName faqat nom yoki to'liq yo'l bo'lishi mumkin; sahifa SaveAs2 ni tavsiya qiladi).

**Yopish**
1. Saqlab yopish: `Documents("Sales.doc").Close SaveChanges:=wdSaveChanges`.
2. Hammasini saqlamay yopish: `Documents.Close SaveChanges:=wdDoNotSaveChanges`.
3. Har biri uchun so'rash: tsiklda `doc.Close SaveChanges:=wdPromptToSaveChanges`.

**Faollashtirish va tekshirish**
1. `Documents("Sales.doc").Activate`.
2. Ochiqmi? `For Each doc In Documents` tsiklida `InStr(1, doc.Name, "sample.doc", 1)`; topilsa `doc.Activate`, topilmasa `Documents.Open FileName:="Sample.doc"`.
3. Nom yoki indeks o'rniga `ActiveDocument` (fokusdagi hujjat) ishlatish mumkin, masalan `MsgBox ActiveDocument.Name`.
**Klaviatura yorliqlari:** yo'q.
**Eslatmalar va cheklovlar:**
- Sahifa misollarida eski `.doc` kengaytmasi ishlatilgan; zamonaviy .docx/.docm uchun kengaytmani o'zingiz almashtiring.
**Versiya farqlari:** manbada ko'rsatilmagan.
**Manba:** https://learn.microsoft.com/en-us/office/vba/word/Concepts/Working-with-Word/working-with-document-objects

---

## Qism C3: Microsoft Word, 3-daraja (Ekspert): Fayl ichki tuzilishi, xavfsizlik, moslik, Copilot, muammolarni bartaraf etish

> **Yig'uvchi izohi (muhim).** Bu sessiyada `support.microsoft.com` sayti barcha so'rovlarga (WebFetch, curl, ichki brauzer) **HTTP 403 "The request is blocked"** qaytardi, shuning uchun u yerdagi birorta sahifa ochilmadi. Quyidagi barcha faktlar faqat haqiqatan ochilgan `learn.microsoft.com`, `ecma-international.org` va `iso.org` sahifalaridan olindi. Faqat support.microsoft.com'da bo'lgan narsalar (masalan, lentadagi aniq tugma nomlari, Signature Line qadamlari, Copilot in Word FAQ, buyruq satri kalitlarining to'liq ro'yxati) yozilmadi va fayl oxiridagi **OCHIQ SAVOLLAR** bo'limiga URL'lari bilan kiritildi.

## Modul: Bosh hujjat va ost-hujjatlar (Master document, Subdocuments)

### Bosh hujjat va ost-hujjat tushunchasi (Master document and subdocuments)
**Nima:** Bosh hujjat (master document) — ichida alohida fayllarda saqlanadigan ost-hujjatlar (subdocuments) to'plamini birlashtirib turuvchi Word hujjati. Word obyekt modelida har bir ost-hujjat `Subdocument` obyekti, ularning hammasi `Subdocuments` to'plami bilan ifodalanadi. WordprocessingML'da "subdocument" alohida "story" (mazmun hududi) turi sifatida sanaladi.
**Qayerda:** Ost-hujjatlar bilan ishlash faqat **Master Document view** yoki **Outline view** (tuzilma ko'rinishi) da mumkin (VBA: `ActiveWindow.View.Type = wdMasterView`). Lentadagi aniq tugma nomlari (View → Outline → Show Document va b.) bu sessiyada rasmiy sahifadan tasdiqlanmadi — OCHIQ SAVOLLAR'ga qarang.
**Qadamlar:**
1. Hujjatni Outline/Master Document ko'rinishiga o'tkazing.
2. Ost-hujjatlarni yarating (mavjud matndan) yoki mavjud fayllarni ost-hujjat sifatida qo'shing (keyingi mavzular).
3. Bosh hujjatni saqlang — ost-hujjat fayllari shu paytda saqlanadi.
**Klaviatura yorliqlari:** manbada ko'rsatilgan emas.
**Eslatmalar va cheklovlar:**
- Bitta bosh hujjatdagi ost-hujjatlar soni chegarasi — **255** (Word 2007 va keyingi versiyalar, oddiy rejimda ham, moslik rejimida ham).
- `Subdocument.HasFile` xossasi ost-hujjatning alohida fayli bor-yo'qligini bildiradi; `Path` va `Name` xossalari fayl joyini va nomini beradi.
- `Subdocument.Locked` — ost-hujjat qulflanganmi (o'qish/yozish, Boolean).
**Versiya farqlari:** Chegaralar sahifasi: Word for Microsoft 365, Word 2019, 2016, 2013, 2010. Mac/Web bo'yicha manbada ko'rsatilgan emas.
**Manba:** https://learn.microsoft.com/en-us/office/vba/api/word.subdocuments ; https://learn.microsoft.com/en-us/office/vba/api/word.subdocument ; https://learn.microsoft.com/en-us/previous-versions/troubleshoot/microsoft-365/microsoft-365-apps/word/operating-parameter-limitation ; https://learn.microsoft.com/en-us/office/open-xml/word/structure-of-a-wordprocessingml-document

### Ost-hujjat yaratish va mavjud faylni qo'shish (Create / Insert subdocument)
**Nima:** Ost-hujjat ikki yo'l bilan paydo bo'ladi: (1) bosh hujjatdagi matn bo'lagidan yaratiladi (`AddFromRange`), (2) tayyor fayl bosh hujjatga ulanadi (`AddFromFile`).
**Qayerda:** Outline / Master Document view; VBA'da `ActiveDocument.Subdocuments`.
**Qadamlar:**

**Matndan ost-hujjat yaratish (AddFromRange)**
1. Master Document view'ga o'ting.
2. Ost-hujjatga aylanadigan bo'lakni belgilang. Bo'lak **albatta o'rnatilgan sarlavha uslublaridan biri** (masalan, Heading 1) bilan boshlanishi shart.
3. Yaratish buyrug'ini bering (VBA: `ActiveDocument.Subdocuments.AddFromRange Range:=Selection.Range`).
4. Word belgilangan bo'lak boshidagi sarlavha darajasi bilan bir xil formatlangan **har bir abzasda** yangi ost-hujjat ochadi (ya'ni bitta bo'lakdan bir nechta ost-hujjat chiqishi mumkin).
5. Bosh hujjatni saqlang: ost-hujjat fayllari shu paytda saqlanadi va fayl nomi **avtomatik ravishda faylning birinchi satridagi matndan** olinadi.

**Mavjud faylni ost-hujjat sifatida qo'shish (AddFromFile)**
1. Avval ost-hujjatlarni yoyib qo'ying (`Subdocuments.Expanded = True`).
2. Kursorni qo'shiladigan joyga qo'ying (ost-hujjat belgilash boshiga qo'shiladi).
3. Faylni tanlang (VBA: `ActiveDocument.Subdocuments.AddFromFile Name:="C:\Temp\Setup.doc"`).

`AddFromFile` parametrlari:

| Parametr | Majburiy | Ma'nosi |
|---|---|---|
| Name | Ha | Qo'shiladigan ost-hujjat fayli nomi |
| ConfirmConversions | Yo'q | Fayl Word formatida bo'lmasa, Convert File dialogida konvertatsiyani tasdiqlatish |
| ReadOnly | Yo'q | Ost-hujjatni faqat o'qish uchun qo'shish |
| PasswordDocument | Yo'q | Ost-hujjat parol bilan himoyalangan bo'lsa, ochish paroli |
| PasswordTemplate | Yo'q | Ost-hujjatga biriktirilgan shablon paroli |
| Revert | Yo'q | Fayl hozir ochiq bo'lsa: True — saqlangan nusxa, False — ochiq (saqlanmagan o'zgarishli) nusxa qo'shiladi |
| WritePasswordDocument | Yo'q | Yozishdan himoyalangan hujjatga o'zgarish saqlash paroli |
| WritePasswordTemplate | Yo'q | Yozishdan himoyalangan shablon paroli |

**Klaviatura yorliqlari:** manbada ko'rsatilgan emas.
**Eslatmalar va cheklovlar:**
- `AddFromRange` uchun bo'lak sarlavha uslubi bilan boshlanmasa, ost-hujjat yaratilmaydi.
- Ost-hujjat fayl nomini foydalanuvchi emas, Word birinchi satr matnidan o'zi qo'yadi.
**Versiya farqlari:** manbada ko'rsatilgan emas.
**Manba:** https://learn.microsoft.com/en-us/office/vba/api/word.subdocuments.addfromrange ; https://learn.microsoft.com/en-us/office/vba/api/word.subdocuments.addfromfile ; https://learn.microsoft.com/en-us/office/vba/api/word.subdocuments

### Ost-hujjatlarni yoyish, yig'ish, qulflash, bo'lish, birlashtirish, o'chirish (Expand, Collapse, Lock, Split, Merge, Delete)
**Nima:** Bosh hujjat ichidagi ost-hujjatlarni boshqarish amallari.
**Qayerda:** Master Document / Outline view; VBA'da `Subdocuments` va `Subdocument` a'zolari.
**Qadamlar:**

**Yoyish / yig'ish (Expand / Collapse)**
1. `Subdocuments.Expanded = True` — barcha ost-hujjatlar mazmuni bosh hujjat ichida ko'rinadi; `False` — yig'iladi.
2. Holatni almashtirish: `ActiveDocument.Subdocuments.Expanded = Not ActiveDocument.Subdocuments.Expanded`.

**Qulflash (Lock)**
1. `Subdocument.Locked` xossasi True bo'lsa, ost-hujjat qulflangan. Xossani o'qish ham, o'rnatish ham mumkin.

**Bo'lish (Split)**
1. Kursorni ost-hujjat ichidagi abzas boshiga qo'ying / bo'lakni belgilang.
2. `Selection.Range.Subdocuments(1).Split Range:=Selection.Range` — ost-hujjat ko'rsatilgan bo'lak **boshidan** ikkiga bo'linadi; yangi qism shu darajadagi alohida ost-hujjat bo'ladi.

**Birlashtirish (Merge)**
1. `Subdocuments.Merge FirstSubdocument:=..., LastSubdocument:=...` — ko'rsatilgan oraliqdagi ost-hujjatlar bitta ost-hujjatga qo'shiladi (misol: 1- va 2-ost-hujjatni birlashtirish).

**O'chirish (Delete)**
1. `Subdocument.Delete` — ko'rsatilgan ost-hujjatni o'chiradi.

**Klaviatura yorliqlari:** manbada ko'rsatilgan emas.
**Eslatmalar va cheklovlar:**
- `Split` xato beradi, agar hujjat Master Document yoki Outline ko'rinishida bo'lmasa yoki bo'lak ost-hujjat ichidagi abzas boshida turmasa.
- "Unlink" (ost-hujjat bog'lanishini uzib, matnni bosh hujjatga ko'chirish) tugmasi haqidagi rasmiy tavsif bu sessiyada ochilgan sahifalarda topilmadi (OCHIQ SAVOLLAR).
**Versiya farqlari:** manbada ko'rsatilgan emas.
**Manba:** https://learn.microsoft.com/en-us/office/vba/api/word.subdocuments.expanded ; https://learn.microsoft.com/en-us/office/vba/api/word.subdocument.locked ; https://learn.microsoft.com/en-us/office/vba/api/word.subdocument.split ; https://learn.microsoft.com/en-us/office/vba/api/word.subdocuments.merge ; https://learn.microsoft.com/en-us/office/vba/api/word.subdocument.delete

## Modul: Custom XML va XML mapping

### Maxsus XML qismlari (Custom XML parts)
**Nima:** Hujjat ichiga joylangan ixtiyoriy XML ma'lumot "custom XML part" deb ataladi. Ular 2007 Microsoft Office tizimida Open XML formatlari bilan birga paydo bo'lgan. Hujjatning ko'p XML qismlari tuzilma va holatni belgilovchi o'rnatilgan qismlar, custom XML part esa foydalanuvchi/dastur ma'lumotini saqlash uchun.
**Qayerda:** Open XML paketi ichida alohida qism sifatida; VBA'da `ActiveDocument.CustomXMLParts`; Open XML SDK'da `MainDocumentPart.CustomXmlParts` / `AddCustomXmlPart`.
**Qadamlar:**

**VBA orqali qism qo'shish**
1. `Dim myPart As CustomXMLPart`
2. `Set myPart = ActiveDocument.CustomXMLParts.Add("<author>Mark Twain</author>")`
3. Kerak bo'lsa keyin `LoadXML` bilan XML matnini yuklang va `SelectSingleNode("/books/book/title")` kabi XPath bilan tugunni oling.

**Office'ni ishga tushirmasdan qo'shish**
1. Open XML SDK klasslaridan foydalaning (masalan, tegishli qismning `AddNewPart`/`AddCustomXmlPart` usuli) — Office o'rnatilmagan serverda ham ishlaydi.

**Klaviatura yorliqlari:** manbada ko'rsatilgan emas.
**Eslatmalar va cheklovlar:**
- Har bir hujjatda doim **uchta standart qism** yaratiladi: cover pages (muqova sahifalari), doc properties va app properties. Oxirgi ikkitasi Word'ning oldingi versiyalarida ham bo'lgan, endi `CustomXMLParts` to'plamida XML ko'rinishida beriladi.
- Excel, Word, PowerPoint ikkilik (binary: .doc, .xls, .ppt) formatda saqlangan hujjatlarda ham custom XML part'ni qo'llaydi, lekin bunday faylda qismni qo'shish/o'zgartirish uchun Office ilovasini ishga tushirish shart.
- ZIP arxivni o'qiy oladigan har qanday dastur Open XML hujjati ichidagi qismlarni ko'rishi va o'zgartirishi mumkin.
**Versiya farqlari:** VSTO sahifasi Excel, PowerPoint va Word loyihalariga tegishli; Mac/Web bo'yicha manbada ko'rsatilgan emas.
**Manba:** https://learn.microsoft.com/en-us/office/vba/api/office.customxmlparts ; https://learn.microsoft.com/en-us/office/vba/api/office.customxmlpart ; https://learn.microsoft.com/en-us/visualstudio/vsto/custom-xml-parts-overview ; https://learn.microsoft.com/en-us/dotnet/api/documentformat.openxml.packaging.maindocumentpart

### Content control'ni XML tuguniga bog'lash (XML mapping)
**Nima:** XML mapping — content control ichidagi matn bilan hujjatning custom XML ma'lumot omboridagi XML element orasidagi bog'lanish. Bog'langach, ikki tomonlama yangilanish avtomatik ishlaydi: foydalanuvchi control'dagi matnni o'zgartirsa, XML element yangilanadi; XML qiymati o'zgarsa, control yangi qiymatni ko'rsatadi.
**Qayerda:** VBA: `ContentControl.XMLMapping`. Interfeysdagi **XML Mapping Pane** (Developer tab) haqidagi rasmiy support sahifasi bu sessiyada ochilmadi — OCHIQ SAVOLLAR.
**Qadamlar:**

**XPath bilan bog'lash (SetMapping)**
1. Custom XML part qo'shing va XML'ni yuklang (masalan `<books><book><title>…</title><abstract>…</abstract></book></books>`).
2. Content control qo'shing: `ActiveDocument.ContentControls.Add(wdContentControlText, objRange)`.
3. `objCustomControl.XMLMapping.SetMapping "/books/book/title", , objCustomPart` — metod bog'lanish o'rnatilsa True qaytaradi.

`SetMapping(XPath, PrefixMapping, Source)` parametrlari:

| Parametr | Majburiy | Ma'nosi |
|---|---|---|
| XPath | Ha | Control bog'lanadigan XML tugunni ko'rsatuvchi XPath satri. Noto'g'ri XPath ish vaqti xatosini beradi |
| PrefixMapping | Yo'q | XPath'dagi prefikslar uchun nomlar fazosi mosliklari; berilmasa, joriy hujjatdagi shu custom XML part'ning prefikslari ishlatiladi |
| Source | Yo'q | Qaysi CustomXMLPart'ga bog'lash; berilmasa, XPath hujjatdagi barcha custom XML bo'yicha tekshiriladi va tugun topilgan **birinchi** qism bilan bog'lanadi |

**Tugun obyekti bilan bog'lash (SetMappingByNode)**
1. `Set objNode = objCustomPart.SelectSingleNode("/books/book/title")`
2. `objCustomControl.XMLMapping.SetMappingByNode objNode`

**O'rnatilgan hujjat xossasiga bog'lash**
1. Masalan, sana tipidagi control'ni core properties qismidagi tugunga bog'lash: `SetMapping(XPath:="/ns1:coreProperties[1]/ns0:createdate[1]")`.

**Bog'lanishni tekshirish va uzish**
1. `XMLMapping.IsMapped` — control XML tugunga bog'langanmi.
2. `XMLMapping.Delete` — faqat bog'lanishni o'chiradi; content control ham, XML ma'lumot ham hujjatda qoladi.
3. `XMLMapping.CustomXMLNode` va `XMLMapping.CustomXMLPart` — bog'langan tugun va qismni qaytaradi.

**Klaviatura yorliqlari:** manbada ko'rsatilgan emas.
**Eslatmalar va cheklovlar:**
- **Rich text** content control uchun mapping yaratish (SetMapping) ish vaqti xatosini beradi.
- VSTO hujjatiga ko'ra custom XML part'ga bog'lanadigan control turlari: ComboBox, DatePicker, DropDownList, Picture, PlainText.
- Content control'lar faqat Open XML formatida saqlangan hujjatlarda ishlatiladi; Word 97-2003 (.doc) formatida ishlatib bo'lmaydi.
- Bitta elementga bog'lash uchun XML sxema shart emas; lekin DropDownList'ni qiymatlar to'plamiga bog'lash uchun XML ma'lumotni tekshiruvchi XML sxema kerak (VSTO walkthrough).
- Bog'langan control'da foydalanuvchi o'zgarishini ushlash uchun `StoreUpdating` hodisasidan foydalaniladi (VSTO).
**Versiya farqlari:** manbada ko'rsatilgan emas.
**Manba:** https://learn.microsoft.com/en-us/office/vba/api/word.xmlmapping ; https://learn.microsoft.com/en-us/office/vba/api/word.xmlmapping.setmapping ; https://learn.microsoft.com/en-us/visualstudio/vsto/content-controls ; https://learn.microsoft.com/en-us/visualstudio/vsto/walkthrough-binding-content-controls-to-custom-xml-parts

### Content control turlari va takrorlanuvchi bo'lim (Content control types, Repeating section)
**Nima:** Word obyekt modelida content control turi `WdContentControlType` sanog'i bilan belgilanadi; ular orasida takrorlanuvchi bo'lim (repeating section) ham bor.
**Qayerda:** Developer tab'dagi content control'lar; VBA: `ContentControls.Add(Type, Range)`.
**Qadamlar:**
1. Kerakli turni tanlang (jadvalga qarang) va control qo'shing.
2. Takrorlanuvchi bo'lim ichidagi alohida elementni olish: `RepeatingSectionItemColl` to'plamining `Item` usuli.
3. Element oldidan/ortidan yangi element qo'shish: `InsertItemBefore` / `InsertItemAfter`; o'chirish: `Delete`; element diapazoni: `Range`.

| Konstanta | Qiymat | Turi |
|---|---|---|
| wdContentControlRichText | 0 | Rich text |
| wdContentControlText | 1 | Oddiy matn |
| wdContentControlPicture | 2 | Rasm |
| wdContentControlComboBox | 3 | Combo box |
| wdContentControlDropdownList | 4 | Ochiluvchi ro'yxat |
| wdContentControlBuildingBlockGallery | 5 | Building block galereyasi |
| wdContentControlDate | 6 | Sana |
| wdContentControlGroup | 7 | Guruh |
| wdContentControlCheckbox | 8 | Belgilash katagi |
| wdContentControlRepeatingSection | 9 | Takrorlanuvchi bo'lim |

**Klaviatura yorliqlari:** manbada ko'rsatilgan emas.
**Eslatmalar va cheklovlar:**
- Group content control foydalanuvchiga ko'rinadigan interfeysga ega emas; vazifasi — tahrirlab bo'lmaydigan hududni belgilash.
- Takrorlanuvchi bo'limni custom XML'dagi takrorlanuvchi tugunlarga bog'lash tartibi (XML Mapping Pane orqali) bu sessiyada ochilgan sahifalarda tavsiflanmagan — OCHIQ SAVOLLAR.
**Versiya farqlari:** manbada ko'rsatilgan emas.
**Manba:** https://learn.microsoft.com/en-us/office/vba/api/word.wdcontentcontroltype ; https://learn.microsoft.com/en-us/office/vba/api/word.repeatingsectionitem ; https://learn.microsoft.com/en-us/visualstudio/vsto/content-controls

### Custom XML markup olib tashlangani (Custom XML markup is no longer supported)
**Nima:** "Custom XML markup" (matn atrofida pushti teg nomlari bilan ko'rinadigan maxsus XML belgilash) — custom XML part'dan boshqa narsa. 2010-yil 10-yanvardan keyin Microsoft tarqatgan Word versiyalari .docx/.docm/.dotx/.dotm/.xml fayllaridagi custom XML markup'ni o'qimaydi: fayl ochiladi, lekin belgilash olib tashlanadi.
**Qayerda:** Faylni ochishda chiqadigan xabar: "The file contains custom XML elements which are no longer supported by Word. If you save this file, these custom XML elements will be removed permanently."
**Qadamlar:**
1. Xabar chiqsa, **OK** ni bossangiz, custom XML elementlar ko'rsatilmaydi; faylni saqlasangiz, ular butunlay o'chadi.
2. Yechimni qayta qurishda custom XML markup o'rniga content control, form field yoki bookmark'lardan foydalaning.
**Klaviatura yorliqlari:** manbada ko'rsatilgan emas.
**Eslatmalar va cheklovlar:**
- Sabab: AQSh sudining 2009-yil 22-dekabrdagi qarori.
- **Ta'sirlanmaydi:** content control'lar; Open XML standartlari (barcha ECMA va ISO versiyalari); Word 97-2003 (.doc) ichidagi custom XML markup; Ribbon XML; **Custom XML Parts**; Word obyekt modeli (lekin `TransformDocument` va `InsertXML` natijasidagi custom XML markup olib tashlanadi).
- Word 2013 bu xabarni qo'shimcha ravishda .doc, .html va .rtf uchun ham ko'rsatadi.
**Versiya farqlari:** Sahifa Word 2010 va Word 2013 uchun (Word 2007 ham tilga olingan).
**Manba:** https://learn.microsoft.com/en-us/previous-versions/troubleshoot/microsoft-365/microsoft-365-apps/word/custom-xml-elements-not-supported

## Modul: Open XML fayl tuzilishi

### Open XML va OPC paketi (.docx — ZIP paket)
**Nima:** Open XML — matn hujjatlari, taqdimotlar va elektron jadvallar uchun ochiq standart; uni turli platformalardagi turli ilovalar erkin joriy qilishi mumkin. Open XML fayli qadoqlash va siqish uchun **ZIP arxivida** saqlanadi va tuzilishiga ko'ra **Open Packaging Conventions (OPC) paketi** hisoblanadi: paket hujjat qismlari (parts) to'plamidan iborat.
**Qayerda:** Har qanday .docx/.docm/.dotx/.dotm fayl.
**Qadamlar:**
1. Paket ichida har bir qismning nomi bo'laklar ketma-ketligi (yo'l) ko'rinishida bo'ladi, masalan `/word/theme/theme1.xml`.
2. **`[Content_Types].xml`** qismi paketdagi barcha qismlarning kontent turini aniqlash imkonini beradi.
3. Qismlar orasidagi **aloqalar (relationships)** ham alohida qismlarda saqlanadi: manba paket yoki qism uchun aniq aloqalar to'plami `.rels` kengaytmali qismda turadi.
4. Eng yuqori darajadagi `/_rels/.rels` — paketning asosiy qismlari (odatda hujjat xossalari, thumbnail va asosiy hujjat tanasi) aloqalarini belgilaydi.
5. `document.xml.rels` — asosiy tana (document.xml) uchun kerak bo'lgan qo'shimcha qismlar (uslublar, rasmlar va b.) aloqalarini belgilaydi.
**Klaviatura yorliqlari:** manbada ko'rsatilgan emas.
**Eslatmalar va cheklovlar:**
- Qismlar XML belgilash bilan yozilgan, ya'ni tuzilmali oddiy matn: matn o'quvchi bilan ko'rish yoki XPath kabi vositalar bilan tahlil qilish mumkin.
- ZIP formati har bir qismga tasodifiy kirishni qo'llaydi: masalan, ilova hujjat mazmunini tahlil qilmasdan undagi barcha izohlarni olib tashlashi mumkin.
- Har bir hujjat qismi paketda aloqa bilan ta'riflangan bo'lishi shart; aloqalar `.rels`, `document.xml.rels` yoki kontentga xos boshqa `.rels` faylida ko'rinadi. `.rels` fayllari paket ichida nima borligini tez aniqlash uchun "xarita" vazifasini bajaradi.
- Open XML maqsadi — Microsoft Office ikkilik formatlaridagi mavjud hujjatlarni aniq ifodalash va ularni yaratgan dasturdan mustaqil qilish.
**Versiya farqlari:** manbada ko'rsatilgan emas.
**Manba:** https://learn.microsoft.com/en-us/office/open-xml/about-the-open-xml-sdk ; https://learn.microsoft.com/en-us/office/dev/add-ins/word/create-better-add-ins-for-word-with-office-open-xml ; https://learn.microsoft.com/en-us/visualstudio/vsto/custom-xml-parts-overview

### WordprocessingML paketidagi qismlar (Package parts)
**Nima:** Word hujjati paketi asosiy hujjat qismi va unga aloqa orqali ulangan ko'plab qo'shimcha qismlardan iborat. Quyida rasmiy sahifalarda nomi keltirilgan qismlar jamlangan.
**Qayerda:** ZIP paket ichida; Open XML SDK'da `WordprocessingDocument` va `MainDocumentPart` klasslari xossalari.
**Qadamlar:**
1. Paket darajasidagi qismlar (`WordprocessingDocument`): MainDocumentPart, CoreFilePropertiesPart, ExtendedFilePropertiesPart, CustomFilePropertiesPart, ThumbnailPart, DigitalSignatureOriginPart, shuningdek lenta/panel sozlamalari qismlari (RibbonExtensibilityPart, RibbonAndBackstageCustomizationsPart, QuickAccessToolbarCustomizationsPart), WebExTaskpanesPart, LabelInfoPart.
2. Asosiy hujjat qismiga ulangan qismlar (`MainDocumentPart`): jadvalga qarang.

| Paket qismi | Ildiz element / fayl | Open XML SDK klassi yoki xossasi | Vazifasi |
|---|---|---|---|
| Main Document | `document` (word/document.xml) | Document / MainDocumentPart | Hujjat asosiy tanasi mazmuni |
| Style Definitions | `styles` (word/styles.xml) | Styles / StyleDefinitionsPart | Uslublar ta'riflari |
| Numbering Definitions | (numbering.xml) | NumberingDefinitionsPart | Ro'yxat/raqamlash ta'riflari |
| Document Settings | `settings` (settings.xml) | Settings / DocumentSettingsPart | Hujjat sozlamalari |
| Web Settings | (webSettings) | WebSettingsPart | Veb sozlamalari |
| Font Table | (fontTable) | FontTablePart | Shriftlar jadvali |
| Theme | (word/theme/theme1.xml) | ThemePart | Hujjat formatlash mavzusi |
| Header | `hdr` | Header / HeaderParts | Yuqori kolontitul |
| Footer | `ftr` | Footer / FooterParts | Pastki kolontitul |
| Footnotes | `footnotes` | Footnotes / FootnotesPart | Sahifa osti izohlar |
| Endnotes | `endnotes` | Endnotes / EndnotesPart | Oxirgi izohlar |
| Comments | `comments` | Comments / WordprocessingCommentsPart (+ CommentsEx, CommentsIds, WordCommentsExtensible, People) | Izohlar va ularga oid ma'lumot |
| Glossary Document | `glossaryDocument` | GlossaryDocument / GlossaryDocumentPart | Building block / placeholder mazmuni |
| Custom XML | — | CustomXmlParts | Maxsus XML ma'lumot |
| Rasmlar va media | (word/media papkasi) | ImageParts, MediaDataPart | Joylangan grafika |
| Joylangan obyektlar | — | EmbeddedObjectParts, EmbeddedPackageParts, EmbeddedControlPersistenceParts | OLE obyektlar, joylangan paketlar, ActiveX holati |
| Diagramma/SmartArt | — | ChartParts, ExtendedChartParts, DiagramData/Layout/Colors/Style Parts | Diagrammalar |
| VBA loyihasi | vbaProject (binary) | VbaProjectPart | Makros loyihasi (.docm) |
| Boshqa | — | AlternativeFormatImportParts, WordprocessingPrinterSettingsParts, StylesWithEffectsPart, DocumentTasksPart, CustomizationPart | Import qilingan boshqa format bo'laklari, printer sozlamalari va b. |

**Klaviatura yorliqlari:** manbada ko'rsatilgan emas.
**Eslatmalar va cheklovlar:**
- Fayl nomlaridan rasmiy sahifalarda aniq uchraganlari: `[Content_Types].xml`, `/_rels/.rels`, `/word/document.xml`, `document.xml.rels`, `/word/styles.xml`, `/word/theme/theme1.xml`, `docProps/core.xml`, `docProps/app.xml`, `docProps/thumbnail.emf`, `word/media` papkasi, `webExtensions1.xml`. `numbering.xml`, `settings.xml`, `fontTable.xml` fayl nomlari sahifalarda "settings, webSettings, fontTable" qismlari sifatida tilga olingan.
- Uslub ishlatilgan mazmun `styles.xml` qismini talab qiladi: uslub ta'rifi document.xml'da tilga olinib, styles.xml qismi bo'lmasa, uslub ma'lumoti e'tiborga olinmaydi.
- styles.xml ichidagi eng katta bo'lak — `w:latentStyles` (docDefaults'dan keyin): har bir mavjud uslub uchun Styles paneli/galereyasidagi ko'rinish atributlari.
- Diagrammalar bir nechta qo'shimcha qism va o'zining `.rels` qismini talab qiladi.
**Versiya farqlari:** .NET API sahifalari Open XML SDK 3.0.1 ko'rinishida ochildi.
**Manba:** https://learn.microsoft.com/en-us/office/open-xml/word/structure-of-a-wordprocessingml-document ; https://learn.microsoft.com/en-us/dotnet/api/documentformat.openxml.packaging.maindocumentpart ; https://learn.microsoft.com/en-us/dotnet/api/documentformat.openxml.packaging.wordprocessingdocument ; https://learn.microsoft.com/en-us/office/dev/add-ins/word/create-better-add-ins-for-word-with-office-open-xml

### WordprocessingML asosiy elementlari: document, body, p, r, t (Basic document structure)
**Nima:** WordprocessingML hujjatining asosiy tuzilishi `<document>` va `<body>` elementlari, ulardan keyin bir yoki bir nechta blok darajali element (masalan, abzas `<p>`) dan iborat. Abzas bir yoki bir nechta `<r>` (run — umumiy xossalarga ega matn hududi) ni, run esa bir yoki bir nechta `<t>` (matn diapazoni) ni o'z ichiga oladi.
**Qayerda:** `word/document.xml`.
**Qadamlar:**
1. Eng oddiy to'g'ri hujjat faqat asosiy hujjat qismidan iborat va quyidagicha ko'rinadi:
```xml
<?xml version="1.0" encoding="utf-8"?>
<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">
  <w:body>
    <w:p>
      <w:r>
        <w:t>Matn shu yerda</w:t>
      </w:r>
    </w:p>
  </w:body>
</w:document>
```
2. Elementlar va ularning Open XML SDK klasslari:

| Element | Ma'nosi | SDK klassi |
|---|---|---|
| `w:document` | Asosiy hujjat qismining ildiz elementi; asosiy "story"ni belgilaydi | Document |
| `w:body` | Asosiy story'ni tashkil etuvchi blok darajali tuzilmalar konteyneri | Body |
| `w:p` | Abzas — blok darajali mazmunning eng asosiy birligi; yangi satrdan boshlanadigan alohida bo'lak | Paragraph |
| `w:pPr` | Abzas xossalari: tekislash, chegara, bo'g'in ko'chirishni bekor qilish, chekinish, satr oralig'i, fon, matn yo'nalishi, widow/orphan nazorati | ParagraphProperties |
| `w:r` | Run — bir xil xossali matn hududi | Run |
| `w:rPr` | Run xossalari; `r` ning **birinchi bola elementi** bo'lishi shart. Misollar: bold, border, character style, color, font, font size, italic, kerning, imlo/grammatika tekshiruvini o'chirish, shading, small caps, strikethrough, text direction, underline | RunProperties |
| `w:t` | Hujjat mazmunini tashkil etuvchi matn konteyneri | Text |
| `w:sectPr` | Bo'lim xossalari — tananing oxirgi bo'lagi; hoshiyalar, sahifa yo'nalishi kabi sozlamalar (ichida sahifa o'lchami `PageSize`, hoshiyalar `PageMargin`) | SectionProperties |
| `w:sdt` | Content control | — |
| `w:bookmarkStart` / `w:bookmarkEnd` | Xatcho'p chegaralari (Word hujjatlarida sukut bo'yicha yashirin `_GoBack` xatcho'pi bo'ladi) | — |

3. Abzas uch turdagi ma'lumotni saqlashi mumkin: ixtiyoriy abzas xossalari, satr ichidagi mazmun (odatda run'lar) va ikki hujjatni taqqoslash uchun ishlatiladigan ixtiyoriy revision ID'lar to'plami.
**Klaviatura yorliqlari:** manbada ko'rsatilgan emas.
**Eslatmalar va cheklovlar:**
- Format yoki mazmun turi har o'zgarganda yangi run boshlanadi (masalan, bitta so'z qalin bo'lsa, u alohida run bo'ladi).
- `w:pPr` ichida butun abzasga qo'llangan to'g'ridan-to'g'ri shrift formati ichki `w:rPr` tegida turadi.
- O'lchov birliklari: abzas va satr oralig'i hamda ba'zi bo'lim xossalari **twip** (punktning yigirmadan biri) da beriladi; shrift o'lchamlari belgilashda haqiqiy o'lchamdan ikki baravar ko'rinadi.
- Teglar oldidagi prefiks (`w:`) ochuvchi `w:document` tegidagi nomlar fazosi (xmlns) ro'yxatiga ishora qiladi. `xmlns:mc` olib tashlansa, `mc:Ignorable` atributi ham olib tashlanishi kerak.
- Hujjatda bir nechta `w:sectPr` bo'lsa, bu bo'lim uzilishlari (section break) borligini bildiradi.
**Versiya farqlari:** manbada ko'rsatilgan emas.
**Manba:** https://learn.microsoft.com/en-us/office/open-xml/word/structure-of-a-wordprocessingml-document ; https://learn.microsoft.com/en-us/office/open-xml/word/working-with-paragraphs ; https://learn.microsoft.com/en-us/office/open-xml/word/working-with-runs ; https://learn.microsoft.com/en-us/office/dev/add-ins/word/create-better-add-ins-for-word-with-office-open-xml ; https://learn.microsoft.com/en-us/office/open-xml/word/how-to-change-the-print-orientation-of-a-word-processing-document

### Jadval elementlari: tbl, tblPr, tblGrid, tr, tc (WordprocessingML tables)
**Nima:** Jadval — blok darajali mazmunning yana bir turi: qator va ustunlarga joylashgan abzaslar (va boshqa blok mazmun) to'plami. `tbl` elementi HTML'dagi `<table>` ga o'xshaydi.
**Qayerda:** `word/document.xml` ichida `w:body` ostida.
**Qadamlar:**
1. Jadval tuzilishi:

| Element | Ma'nosi | SDK klassi |
|---|---|---|
| `tbl` | Jadval | Table |
| `tblPr` | Butun jadvalga oid xossalar (uslub, kenglik va b.) | TableProperties |
| `tblGrid` | Jadval to'ri (ustunlar joylashuvi) | TableGrid |
| `gridCol` | `tblGrid` bolasi; bitta ustun va uning sukutdagi kengligi | GridColumn |
| `tr` | Qator (HTML `<tr>` kabi) | TableRow |
| `trPr` | Qator xossalari | TableRowProperties |
| `tc` | Katak (HTML `<td>` kabi) | TableCell |
| `tcPr` | Katak xossalari | TableCellProperties |

2. `tbl` ichida ixtiyoriy (noldan katta) sonli `tr`, har bir `tr` ichida ixtiyoriy (noldan katta) sonli `tc` bo'ladi; katak ichida abzas (`p` → `r` → `t`) turadi.
3. SDK misolida jadval uslubi `TableGrid`, kenglik `5000` (turi Pct) qilib berilgan.
**Klaviatura yorliqlari:** manbada ko'rsatilgan emas.
**Eslatmalar va cheklovlar:**
- Uslub qo'llangan jadval `styles.xml` qismini ham talab qiladi; uslubsiz jadval uchun `.rels` va `document.xml` yetarli.
**Versiya farqlari:** manbada ko'rsatilgan emas.
**Manba:** https://learn.microsoft.com/en-us/office/open-xml/word/working-with-wordprocessingml-tables ; https://learn.microsoft.com/en-us/office/dev/add-ins/word/create-better-add-ins-for-word-with-office-open-xml

### "Story" tushunchasi va minimal hujjat (Stories, minimum document)
**Nima:** WordprocessingML hujjati "story"lar — mazmun hududlari — atrofida tashkil etilgan. Minimal to'g'ri hujjat uchun faqat bitta story — asosiy hujjat story'si (main document part) yetarli.
**Qayerda:** Paket qismlari.
**Qadamlar:**
1. Story turlari: comment, endnote, footer, footnote, frame, glossary document, header, main story, subdocument, text box.
2. Minimal hujjat: `document` → `body` → `p` → `r` → `t`.
3. Odatdagi hujjat esa izohlar, kolontitullar, footnote/endnote kabi qo'shimcha qismlarni ham o'z ichiga oladi — har biri ZIP paket ichida alohida qism.
**Klaviatura yorliqlari:** manbada ko'rsatilgan emas.
**Eslatmalar va cheklovlar:**
- To'g'ri hujjatda barcha story'lar bo'lishi shart emas.
- "About the Open XML SDK" sahifasida story'lar ro'yxati qisqaroq: Main document (yagona majburiy), Glossary document, Header and footer, Comments, Text box, Footnote and endnote.
**Versiya farqlari:** manbada ko'rsatilgan emas.
**Manba:** https://learn.microsoft.com/en-us/office/open-xml/word/structure-of-a-wordprocessingml-document ; https://learn.microsoft.com/en-us/office/open-xml/about-the-open-xml-sdk

### .docx ni ZIP sifatida ochib ko'rish (Exploring the .zip package)
**Nima:** Rasmiy hujjatda .docx faylni ZIP sifatida ko'rish usuli aniq aytilgan: kengaytmani `.docx` dan `.zip` ga o'zgartirish kifoya.
**Qayerda:** Windows Explorer (File Explorer).
**Qadamlar:**
1. Windows Explorer sozlamalarida fayl kengaytmalarini ko'rsatishni yoqing (aks holda kengaytmani o'zgartirib bo'lmaydi).
2. Faylning nusxasida kengaytmani `.docx` → `.zip` qiling.
3. Arxivni oching: `word` papkasi ichida `document.xml` (asosiy tana) va boshqa qismlar; `word\media` papkasida grafikalar turadi.
4. XML qismlarni Notepad kabi matn muharririda ko'rish/tahrirlash mumkin.
5. Ish tugagach, kengaytmani `.docx` ga qaytaring va Word'da oching.
**Klaviatura yorliqlari:** manbada ko'rsatilgan emas.
**Eslatmalar va cheklovlar:**
- Paketdan fayl o'chirilgan bo'lsa, Word ochishda xato ko'rsatishi mumkin; mazmunni tiklash taklifiga **Yes** deb javob beriladi (512 MB muammosi yechimidagi qadam).
- Har qanday Open XML faylning tuzilishini ZIP ko'ruvchi bilan ko'rish mumkin.
**Versiya farqlari:** 512 MB sahifasi: Word 2019, 2016, 2013, 2010.
**Manba:** https://learn.microsoft.com/en-us/office/open-xml/word/structure-of-a-wordprocessingml-document ; https://learn.microsoft.com/en-us/previous-versions/troubleshoot/microsoft-365/microsoft-365-apps/word/file-larger-than-512-megabytes ; https://learn.microsoft.com/en-us/office/open-xml/about-the-open-xml-sdk

### Yassi paket: Word XML Document (Flat OPC)
**Nima:** Faylni **Word XML Document** formatida saqlash butun Office Open XML paketini **bitta XML faylga "yassilab"** beradi. Bunda har bir hujjat qismi `pkg:part` tegi bilan boshlanadi, butun fayl esa `pkg:package` elementi ichida turadi.
**Qayerda:** **File → Save As → Save as type → Word XML Document** (.xml).
**Qadamlar:**
1. Hujjatni oching, Save As dialogida **Save as type** ro'yxatidan **Word XML Document** ni tanlang.
2. Ro'yxatda .xml uchun ikkita variant bor — **Word 2003** variantini emas, aynan **Word XML Document** ni tanlang.
3. Hosil bo'lgan faylni Notepad yoki Visual Studio'da oching (VS'da **Edit → Advanced → Format Document**, Ctrl+K, Ctrl+D bilan formatlash mumkin).
4. Tuzilish namunasi:
```xml
<pkg:package xmlns:pkg="http://schemas.microsoft.com/office/2006/xmlPackage">
  <pkg:part pkg:name="/_rels/.rels" pkg:contentType="application/vnd.openxmlformats-package.relationships+xml" pkg:padding="512">
    <pkg:xmlData> … </pkg:xmlData>
  </pkg:part>
  <pkg:part pkg:name="/word/document.xml" pkg:contentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml">
    <pkg:xmlData> … </pkg:xmlData>
  </pkg:part>
</pkg:package>
```
**Klaviatura yorliqlari:** Visual Studio: Ctrl+K, Ctrl+D (Format Document).
**Eslatmalar va cheklovlar:**
- VBA `WdSaveFormat` sanog'ida tegishli qiymatlar: `wdFormatFlatXML` (19) — bitta XML fayl sifatida saqlangan Open XML; `wdFormatFlatXMLMacroEnabled` (20); `wdFormatFlatXMLTemplate` (21); `wdFormatFlatXMLTemplateMacroEnabled` (22).
- File Block sozlamalarida "*.xml (Word Flat Open XML)" Word 2007 va keyingi format guruhiga kiradi; "Word 2003 and plain XML documents (*.xml)" esa alohida guruh.
- Word add-in'lari uchun `getSelectedDataAsync` ham xuddi shunday yassi Open XML qaytaradi.
**Versiya farqlari:** manbada ko'rsatilgan emas.
**Manba:** https://learn.microsoft.com/en-us/office/dev/add-ins/word/create-better-add-ins-for-word-with-office-open-xml ; https://learn.microsoft.com/en-us/office/vba/api/word.wdsaveformat ; https://learn.microsoft.com/en-us/previous-versions/office/office-2013-resource-kit/cc179230(v=office.15)

### Hujjat xossalari qismlari: core, app, custom (docProps)
**Nima:** Hujjat xossalari paketda alohida qismlarda saqlanadi: asosiy (core) xossalar, ilova (extended/app) xossalari va maxsus (custom) xossalar.
**Qayerda:** Paketning `docProps` papkasi; `/_rels/.rels` dagi aloqalar.
**Qadamlar:**
1. `/_rels/.rels` ichidagi aloqa namunalari:
   - core-properties → `Target="docProps/core.xml"`
   - extended-properties → `Target="docProps/app.xml"`
   - thumbnail → `Target="docProps/thumbnail.emf"`
2. Open XML SDK orqali: `WordprocessingDocument.CoreFilePropertiesPart`, `ExtendedFilePropertiesPart` (ilova xossalari; `.Properties` orqali har bir xossa), `CustomFilePropertiesPart`.
3. Maxsus xossa XML ko'rinishi: `<op:property fmtid="{D5CDD505-2E9C-101B-9397-08002B2CF9AE}" pid="2" name="Manager"><vt:lpwstr>Mary</vt:lpwstr></op:property>`.
**Klaviatura yorliqlari:** manbada ko'rsatilgan emas.
**Eslatmalar va cheklovlar:**
- Doc properties va app properties VBA'da `CustomXMLParts` to'plamining standart qismlari sifatida ham ko'rinadi.
- `docProps/custom.xml` fayl nomi ochilgan sahifalarda aynan shu ko'rinishda uchramadi (qism "custom file properties part" deb atalgan).
**Versiya farqlari:** manbada ko'rsatilgan emas.
**Manba:** https://learn.microsoft.com/en-us/office/dev/add-ins/word/create-better-add-ins-for-word-with-office-open-xml ; https://learn.microsoft.com/en-us/office/open-xml/word/how-to-set-a-custom-property-in-a-word-processing-document ; https://learn.microsoft.com/en-us/office/open-xml/word/how-to-retrieve-application-property-values-from-a-word-processing-document ; https://learn.microsoft.com/en-us/office/vba/api/office.customxmlparts

### Makrosli hujjat va vbaProject qismi (.docm, vbaProject part)
**Nima:** `.docm` kengaytmali hujjat ham aslida bir nechta qismdan iborat .zip fayl. Hujjatda VBA makros yaratib saqlanganda Word paketga makros loyihasining ichki ko'rinishini saqlovchi **`vbaProject`** nomli yangi **ikkilik (binary)** qism qo'shadi.
**Qayerda:** .docm / .dotm paketlari.
**Qadamlar:**
1. .docm → .docx ga aylantirish (Open XML SDK misoli): vbaProject qismini o'chirish va hujjat turini makrossiz turga o'zgartirish, so'ng faylni .docx kengaytmasi bilan saqlash.
**Klaviatura yorliqlari:** manbada ko'rsatilgan emas.
**Eslatmalar va cheklovlar:**
- Makrosli shablonlar (.dot, .dotm) internetdan yuklangan bo'lsa, Mark of the Web oladi va makroslari bloklanadi (Xavfsizlik moduliga qarang).
**Versiya farqlari:** manbada ko'rsatilgan emas.
**Manba:** https://learn.microsoft.com/en-us/office/open-xml/word/how-to-convert-a-word-processing-document-from-the-docm-to-the-docx-file-format

### Open XML SDK
**Nima:** Open XML SDK for Office — Office Open XML File Formats spetsifikatsiyasiga mos hujjatlar bilan ishlash uchun **qat'iy tiplangan (strongly-typed) klasslar** to'plami; `System.IO.Packaging` API ustiga qurilgan. Paketlar va ular ichidagi sxema elementlari bilan ishlashni soddalashtiradi.
**Qayerda:** .NET kutubxonasi; `DocumentFormat.OpenXml.Packaging`, `DocumentFormat.OpenXml.Wordprocessing` nomlar fazolari.
**Qadamlar:**

**Minimal hujjat yaratish (C#)**
1. `WordprocessingDocument.Create(filepath, WordprocessingDocumentType.Document)`
2. `MainDocumentPart mainPart = doc.AddMainDocumentPart();`
3. `mainPart.Document = new Document();`
4. `Body body = mainPart.Document.AppendChild(new Body());`
5. `Paragraph para = body.AppendChild(new Paragraph());`
6. `Run run = para.AppendChild(new Run());`
7. `run.AppendChild(new Text(msg));`

**Qalin matn qo'shish:** `run.AppendChild(new RunProperties(new Bold()));` so'ng `run.AppendChild(new Text(txt));`

**Klaviatura yorliqlari:** manbada ko'rsatilgan emas.
**Eslatmalar va cheklovlar:**
- SDK imkoniyatlari: qat'iy tiplangan klasslar (barcha sxema turlari CLR klasslari, atribut qiymatlari sanoqlar); LINQ bilan mazmunni qurish/qidirish/o'zgartirish; **Validation** — hujjatni Open XML formatining turli variantlariga nisbatan tekshirish.
- SDK **ISO/IEC 29500 Strict** formatidagi fayllarni o'qiy oladi: Strict faylni ochganda `purl.oclc.org/ooxml/` nomlar fazolari mos `schemas.openxmlformats.org/` nomlar fazolariga xaritalanadi.
- Validatsiya misoli: `Validate` usuli sxema xatolari va ularning sonini qaytaradi; buzilgan hujjatni ochishda istisno chiqishi mumkin.
- SDK 3.0.0 versiyasi 2023-11-15 da chiqqan; v2.x dan ko'chish bo'yicha alohida qo'llanma bor.
- Sahifada Open XML spetsifikatsiyasi "ECMA-376, 5th Edition va ISO/IEC 29500 standarti" deb ko'rsatilgan; formatlar ZIP va XML texnologiyalariga asoslangan.
**Versiya farqlari:** Sahifalar yangilangan sanalar: open-xml-sdk — 2023-11-15; about — 2025-01-21; structure — 2024-01-12.
**Manba:** https://learn.microsoft.com/en-us/office/open-xml/open-xml-sdk ; https://learn.microsoft.com/en-us/office/open-xml/about-the-open-xml-sdk ; https://learn.microsoft.com/en-us/office/open-xml/word/structure-of-a-wordprocessingml-document ; https://learn.microsoft.com/en-us/office/open-xml/word/working-with-runs ; https://learn.microsoft.com/en-us/office/open-xml/word/how-to-validate-a-word-processing-document ; https://learn.microsoft.com/en-us/office/open-xml/what-s-new-in-the-open-xml-sdk

### Belgilash mosligi (Markup Compatibility: mc:Ignorable, AlternateContent)
**Nima:** Markup compatibility — turli imkoniyatlar to'plamiga ega ilovalar yoki ilova versiyalari orasida hujjatning o'zaro ishlashini ta'minlash mexanizmi. U Open XML spetsifikatsiyasining Markup Compatibility nomlar fazosidagi element va atributlar orqali ishlaydi (ECMA-376, Part 3 — Markup Compatibility and Extensibility).
**Qayerda:** XML qismlar ichida (`xmlns:mc`, `mc:Ignorable`, `mc:AlternateContent`, `mc:Choice`).
**Qadamlar:**
1. **Ignorable** atributi — iste'mol qiluvchi ilova tushunmasa, e'tiborsiz qoldirilishi mumkin bo'lgan nomlar fazolarini ko'rsatadi.
2. **Alternate-Content** elementlari — ilova ish vaqtida tanlashi mumkin bo'lgan belgilash muqobillarini beradi (masalan, Word 2013 faqat o'zi taniydigan muqobilni tanlaydi).
3. Open XML SDK'da: `OpenSettings.MarkupCompatibilityProcessSettings = new MarkupCompatibilityProcessSettings(MarkupCompatibilityProcessMode.ProcessAllParts, FileFormatVersions.Office2007)`.
4. `ProcessMode` qiymatlari: `NoProcess` (sukut — oldindan ishlov yo'q), `ProcessLoadedPartsOnly` (faqat yuklangan qismlar), `ProcessAllParts` (butun hujjat).
5. `TargetFileFormatVersions`: sukut `Office2007` — Office 2010 va keyingi nomlar fazolari e'tiborsiz qoldiriladi va Office 2007 ga mos muqobil tanlanadi.
**Klaviatura yorliqlari:** manbada ko'rsatilgan emas.
**Eslatmalar va cheklovlar:**
- Ogohlantirish: oldindan ishlov **saqlanadigan narsaga ta'sir qiladi** — faylni saqlaganda faqat ishlovdan keyin qolgan belgilash saqlanadi.
- Amaliy misol (xato): "The name in the end tag of the element must match the element type in the start tag" xatosi `mc:AlternateContent` va `m:oMath` teglari noto'g'ri ichma-ich joylashganda chiqadi (grafik obyekt/matn qutisi tenglama bilan bir abzasga bog'langanda). Tuzatish: Notepad'da `<m:oMath>` ni `<mc:AlternateContent>` dan tashqariga to'g'ri o'rab chiqish; Office 2013 va Office 2010 SP1 yangi fayllarda buni hal qilgan; aylanma yo'llar — obyektlarni guruhlash (Selection Pane → Ctrl bilan tanlash → Format → Group) yoki .RTF da saqlash.
**Versiya farqlari:** End-tag xatosi sahifasi: Word 2013, 2010, 2007.
**Manba:** https://learn.microsoft.com/en-us/office/open-xml/general/introduction-to-markup-compatibility ; https://learn.microsoft.com/en-us/previous-versions/troubleshoot/microsoft-365/microsoft-365-apps/word/end-tag-error-when-open-docx

## Modul: Standartlar — ECMA-376 va ISO/IEC 29500

### ECMA-376 standarti: nashrlar va qismlar (ECMA-376 Office Open XML File Formats)
**Nima:** ECMA-376 — Office Open XML lug'atlari (vocabularies), hujjat ifodalanishi va qadoqlanishini belgilovchi standart; shuningdek Office Open XML iste'molchilari va ishlab chiqaruvchilariga talablarni belgilaydi. Texnik qo'mita — **TC45**; mos ISO/IEC raqami — **29500**; toifa — Document architecture.
**Qayerda:** ecma-international.org, ECMA-376 sahifasi.
**Qadamlar:**
1. Standart 4 qismdan iborat:

| Qism | Nomi | Joriy nashr |
|---|---|---|
| Part 1 | Fundamentals And Markup Language Reference | 5th edition, December 2016 |
| Part 2 | Open Packaging Conventions | 5th edition, December 2021 |
| Part 3 | Markup Compatibility and Extensibility | 5th edition, December 2015 |
| Part 4 | Transitional Migration Features | 5th edition, December 2016 |

2. Arxivdagi nashrlar: 1st edition — December 2006; 2nd edition — December 2008; 3rd edition — June 2011; 4th edition — December 2012.
**Klaviatura yorliqlari:** tegishli emas.
**Eslatmalar va cheklovlar:**
- Sahifadagi izoh: "ECMA-376 4 qismdan iborat, lekin standartning oxirgi nashrida faqat 2-qism qabul qilingan."
- Sahifada "Office Open XML overview" hujjati ham yuklab olish uchun berilgan.
**Versiya farqlari:** tegishli emas.
**Manba:** https://ecma-international.org/publications-and-standards/standards/ecma-376/

### ISO/IEC 29500: Strict va Transitional (ISO/IEC 29500 Office Open XML File Formats)
**Nima:** ISO/IEC 29500 — "Office Open XML File Formats" xalqaro standarti (ISO/IEC JTC 1/SC 34). Maqsadi: standart yaratilgan paytgacha Microsoft Office ilovalari (Office 97 dan Office 2008 gacha) yaratgan matn hujjatlari, elektron jadval va taqdimotlar korpusini aniq ifodalay olish hamda bir nechta ishlab chiqaruvchi va platformalarda joriy etish orqali kengaytiriluvchanlik va o'zaro ishlashni ta'minlash.
**Qayerda:** iso.org standart sahifalari.
**Qadamlar:**
1. 1-qism (Part 1: Fundamentals and Markup Language Reference) nashrlari iso.org'da:

| Nashr | Sana | Holati (2026-12-12 da ko'rilganda) | Sahifalar | Abstraktdagi asosiy gap |
|---|---|---|---|---|
| ISO/IEC 29500-1:2012 (Edition 3) | 2012-09 | Withdrawn; oldingisi 29500-1:2011 | 5018 | Strict muvofiqlik toifasiga mos iste'molchi/ishlab chiqaruvchi talablari |
| ISO/IEC 29500-1:2016 (Edition 4) | 2016-11 | Withdrawn (95.99, 2026-12-09) | 5024 | "Strict va transitional muvofiqlikdagi hujjatlar va ilovalar uchun tushunchalarni belgilaydi" |
| ISO/IEC 29500-1:2026 (Edition 5) | 2026-12 | Published (60.60) | 3142 | "Office Open XML Strict" muvofiqlik sinfi talablarini qondiradigan hujjat xususiyatlarini belgilaydi (Clause 7) |

2. **Strict** va **Transitional** — standartdagi ikki muvofiqlik (conformance) toifasi. Microsoft hujjatiga ko'ra: Strict format Transitional formatning **eski (legacy) xususiyatlarni o'z ichiga olmaydigan to'plam ostisi**; shu sabab texnik hajmi kichikroq va yangi joriy etuvchi uchun nazariy jihatdan osonroq.
3. Transitional'ga xos ko'chish xususiyatlari ECMA-376'da alohida 4-qism ("Transitional Migration Features") sifatida berilgan.
**Klaviatura yorliqlari:** tegishli emas.
**Eslatmalar va cheklovlar:**
- Strict fayllar `purl.oclc.org/ooxml/` nomlar fazolaridan, Transitional fayllar `schemas.openxmlformats.org/` nomlar fazolaridan foydalanadi (Open XML SDK sahifasi).
- ISO/IEC 29500 ning 2-, 3-, 4-qismlari sahifalari bu sessiyada ochilmadi (bitta urinish 403 qaytardi) — OCHIQ SAVOLLAR.
**Versiya farqlari:** tegishli emas.
**Manba:** https://www.iso.org/standard/61750.html ; https://www.iso.org/standard/71691.html ; https://www.iso.org/standard/85626.html ; https://learn.microsoft.com/en-us/office/open-xml/about-the-open-xml-sdk

### Word'dagi saqlash formatlari: Strict Open XML, ODF, PDF va b. (Save formats)
**Nima:** Word hujjatni ko'plab formatlarda saqlay oladi; ular orasida "Strict Open XML Document" va OpenDocument Text (.odt) ham bor. Quyidagi ro'yxat VBA `WdSaveFormat` sanog'idan.
**Qayerda:** **File → Save As → Save as type**; VBA: `Document.SaveAs2 FileFormat:=...`.
**Qadamlar:**
1. Kerakli formatni tanlang:

| Konstanta | Qiymat | Format |
|---|---|---|
| wdFormatDocumentDefault | 16 | Word sukutdagi formati — DOCX |
| wdFormatXMLDocument | 12 | XML document format (.docx) |
| wdFormatXMLDocumentMacroEnabled | 13 | Makrosli XML hujjat (.docm) |
| wdFormatXMLTemplate | 14 | XML shablon (.dotx) |
| wdFormatXMLTemplateMacroEnabled | 15 | Makrosli XML shablon (.dotm) |
| wdFormatStrictOpenXMLDocument | 24 | **Strict Open XML document** |
| wdFormatFlatXML / …MacroEnabled / …Template / …TemplateMacroEnabled | 19 / 20 / 21 / 22 | Bitta XML fayl sifatidagi Open XML (yassi) |
| wdFormatOpenDocumentText | 23 | **OpenDocument Text** |
| wdFormatDocument / wdFormatDocument97 | 0 | Word 97–2003 ikkilik formati |
| wdFormatTemplate / wdFormatTemplate97 | 1 | Word (97) shablon formati |
| wdFormatRTF | 6 | Rich Text Format |
| wdFormatText | 2 | Windows matn formati |
| wdFormatTextLineBreaks | 3 | Satr uzilishlari saqlangan Windows matni |
| wdFormatDOSText / wdFormatDOSTextLineBreaks | 4 / 5 | DOS matni |
| wdFormatEncodedText / wdFormatUnicodeText | 7 | Kodlangan / Unicode matn |
| wdFormatHTML | 8 | Standart HTML |
| wdFormatWebArchive | 9 | Veb arxiv |
| wdFormatFilteredHTML | 10 | Filtrlangan HTML |
| wdFormatXML | 11 | XML format |
| wdFormatPDF | 17 | PDF |
| wdFormatXPS | 18 | XPS |

**Klaviatura yorliqlari:** manbada ko'rsatilgan emas.
**Eslatmalar va cheklovlar:**
- Sensitivity label'lar faqat Open XML formatlarini (.docx, .docm, .dotx, .dotm) qo'llaydi; Office 97-2003 (.doc) va Open Document Format (.odt) da qo'llanmaydi.
- File Block sozlamalarida "OpenDocument text files (*.odt)" alohida fayl turi sifatida boshqariladi.
- Word'ning ODF'ni qo'llab-quvvatlash darajasi va .odt/.docx farqlari haqidagi support sahifasi ochilmadi — OCHIQ SAVOLLAR.
**Versiya farqlari:** manbada ko'rsatilgan emas.
**Manba:** https://learn.microsoft.com/en-us/office/vba/api/word.wdsaveformat ; https://learn.microsoft.com/en-us/purview/sensitivity-labels-office-apps ; https://learn.microsoft.com/en-us/previous-versions/office/office-2013-resource-kit/cc179230(v=office.15)


## Modul: Tiklash va buzilgan fayllar

### Hujjatni tiklash paneli (Document Recovery)
**Nima:** Word kutilmaganda yopilsa (saqlanmagan o'zgarishlar bilan), keyingi ochilishda Document Recovery paneli avtomatik chiqib, faylni qaytarishga yordam beradi.
**Qayerda:** Word qayta ochilganda chiqadigan **Document Recovery** paneli (Available Files ro'yxati).
**Qadamlar:**
1. Word'ni qayta oching — panel o'zi chiqadi.
2. Ro'yxatda bir nechta fayl bo'lsa, fayl nomi ostidagi sana/vaqtga qarang; bir fayl bir necha nusxada bo'lsa, eng yangi vaqtdagisini oching (unda eng so'nggi o'zgarishlar).
3. Fayllarni ochib ko'rib chiqing; keraklisini saqlab ishlashda davom eting.
4. Keraksiz tiklangan fayl: nom yonidagi strelka → **Delete** → **Yes**.
5. Panelni yopganda barcha fayllarni ko'rib chiqmagan bo'lsangiz, ularni keyinroq yana ko'rish imkoni taklif qilinadi.
**Klaviatura yorliqlari:** manbada ko'rsatilmagan.
**Eslatmalar va cheklovlar:**
- Maslahat (rasmiy): Microsoft 365 obunachilari uchun eng xavfsiz yo'l — fayllarni OneDrive yoki SharePoint'da saqlab, AutoSave'dan foydalanish.
- AutoRecover saqlash joyini o'zgartirish bo'limi sahifada bor, lekin shu qismda o'qilmadi (sahifa 3428 belgi, boshi o'qildi).
**Versiya farqlari:** Word for Microsoft 365 (Windows/Mac), 2024, 2021, 2019, 2016; Windows va macOS bo'limlari mavjud.
**Manba:** https://support.microsoft.com/en-us/word/recover-your-word-files-and-documents

### Saqlanmagan yoki oldingi versiyani tiklash (Recover unsaved / earlier version)
**Nima:** AutoRecover yoqilgan bo'lsa, ishlayotganda fayl versiyalari avtomatik saqlanadi. Qanday tiklash faylni saqlagan-saqlamaganingizga bog'liq.
**Qayerda:** File → Info → Manage Document.
**Qadamlar:**

**Fayl saqlangan bo'lsa**
1. Ishlagan faylingizni oching.
2. File → Info.
3. Manage (Document/Workbook/Presentation) ostida **(when I closed without saving)** deb belgilangan faylni tanlang.
4. Yuqoridagi panelda **Restore** (avvalgi saqlangan versiyalarni almashtiradi). Word'da **Compare** ham bor — versiyalarni solishtirish.

**Fayl hali saqlanmagan bo'lsa**
1. File → Info → Manage Document → **Recover Unsaved Documents** (Excel/PowerPoint'da mos nomli).
2. Faylni tanlab **Open**.
3. Yuqoridagi panelda **Save As** bilan saqlang.
**Klaviatura yorliqlari:** manbada ko'rsatilmagan.
**Eslatmalar va cheklovlar:**
- Ochilgan sahifa umumiy Office sahifasi (Excel/PowerPoint nomlari bilan); Word uchun nomlar "Document".
- Qidiruv natijasi (ochilmagan qism): .asd kengaytmali AutoRecover fayllarini qidirish va Mac'da standart interval 10 daqiqa ekani aytilgan — ochiq sahifada tasdiqlanmadi, shuning uchun qadam sifatida berilmadi.
**Versiya farqlari:** Sahifa Excel/PowerPoint 2016–2024 va Microsoft 365 uchun belgilangan; Word uchun matn "In Word, you can also compare versions" qaydi bor. Word uchun alohida sahifa: "Recover an earlier version of a Word file" (ochilmadi).
**Manba:** https://support.microsoft.com/en-us/office/collab-files/recover-an-earlier-version-of-an-office-file

### Buzilgan faylni ochish: Open and Repair
**Nima:** Fayl shunday shikastlanganki, Word uni odatiy usulda ocha olmasa, Open and Repair buyrug'i uni qutqarishi mumkin.
**Qayerda:** File → Open → Browse → Open tugmasi yonidagi strelka.
**Qadamlar:**
1. File → Open → **Browse**; fayl turgan papkaga o'ting. ("Recent" bo'limidan ochmang — bu Open dialogiga o'tkazmaydi.)
2. Faylni tanlang.
3. **Open** yonidagi strelkani bosib **Open and Repair** ni tanlang.
**Klaviatura yorliqlari:** manbada ko'rsatilmagan.
**Eslatmalar va cheklovlar:**
- Buzilishning tipik sababi: USB qurilmadagi fayl ochiq turganda qurilma uzilishi. Oldini olish: Windows vazifalar panelidagi **Safely Remove Hardware** belgisidan foydalaning.
- Tizim qulashi yoki elektr o'chganda: Office'da AutoRecover yoqilgan bo'lsa, oldingi versiyani tiklash mumkin.
- Microsoft 365 da fayllarni OneDrive'da saqlab AutoSave'dan foydalanish himoya qiladi.
- Sahifada Word/Excel/PowerPoint uchun alohida batafsil tuzatish sahifalariga havola bor (ochilmadi).
**Versiya farqlari:** Word for Microsoft 365, 2024, 2021, 2019, 2016 (sahifa Excel va PowerPoint'ni ham qamraydi).
**Manba:** https://support.microsoft.com/en-us/word/open-a-document-after-a-file-corruption-error

## Modul: Open XML SDK — amaliy namunalar

### Open XML SDK: hujjatni ochish va "using" qoidasi (WordprocessingDocument.Open)
**Nima:** Open XML SDK'da mavjud Word faylini kod orqali tahrirlash uchun `WordprocessingDocument` sinfi ochiladi; `using` bloki obyektni avtomatik saqlaydi va yopadi.
**Qayerda:** C# / Visual Basic kodi (Open XML SDK).
**Qadamlar:**
1. `using (WordprocessingDocument document = WordprocessingDocument.Open(fileName, true))` — ikkinchi parametr `true` tahrirlash uchun ochadi.
2. Blok ichida elementlarni toping, masalan birinchi abzas: hujjat elementining barcha `Paragraph` avlodlari ustida LINQ `First` metodi.
3. Blokdan chiqilganda obyekt avtomatik saqlanadi va yopiladi.
**Klaviatura yorliqlari:** yo'q (kod).
**Eslatmalar va cheklovlar:**
- SDK v3.0.0 dan boshlab `Close()` metodi olib tashlangan: `using` operatoriga tayaning; `Dispose()` blok oxirida o'zi chaqiriladi, shuning uchun `Save()` yoki `Dispose()` ni alohida chaqirish shart emas.
**Versiya farqlari:** SDK v3.0.0+ qoidasi yuqorida; boshqa SDK versiyalari manbada ko'rsatilmagan.
**Manba:** https://learn.microsoft.com/en-us/office/open-xml/word/how-to-insert-a-comment-into-a-word-processing-document

### Open XML orqali izoh qo'shish (Insert a comment)
**Nima:** Birinchi abzasga izoh (comment) biriktirish: izoh Comments qismida saqlanadi, matnda esa diapazon belgilari va havola bo'ladi.
**Qayerda:** Open XML SDK (C#/VB).
**Qadamlar:**
1. Hujjatni tahrirlash uchun oching (oldingi mavzu).
2. Birinchi abzasni toping (`Paragraph` avlodlaridan `First`).
3. `Comments` obyektini yarating (izoh shunga qo'shiladi); `Comment` obyektiga abzas, `Run` va `Text` ichiga izoh matnini joylang.
4. Matnda izoh diapazoni: `CommentRangeStart`, `CommentRangeEnd` va `CommentReference` bilan run.
**Klaviatura yorliqlari:** yo'q (kod).
**Eslatmalar va cheklovlar:**
- Sahifaning to'liq kodi (C#) shu yerda qayta berilmadi; qadamlar sahifa mazmunining qisqa bayoni (kod qismi to'liq o'qilmagan).
- Izoh ishlashi uchun hujjatda Comments qismi bo'lishi shart (qidiruv ma'lumoti; sahifaning o'qilgan qismida emas).
**Versiya farqlari:** manbada ko'rsatilmagan.
**Manba:** https://learn.microsoft.com/en-us/office/open-xml/word/how-to-insert-a-comment-into-a-word-processing-document

### Open XML orqali barcha tahrirlarni qabul qilish (Accept all revisions)
**Nima:** Kuzatilgan o'zgarishlar (track changes) hujjatda alohida saqlanadi: ularni qabul qilish — o'chirishlarni olib tashlab, qo'shilgan matnni oddiy matnga aylantirish.
**Qayerda:** Open XML SDK (C#/VB).
**Qadamlar:**
1. Hujjatni tahrirlash uchun oching.
2. Hujjat asosiy qismida o'chirish (deletion) elementlarini olib tashlang, qo'shish (insertion) elementlarini oddiy kontentga ko'taring.
**Klaviatura yorliqlari:** yo'q (kod).
**Eslatmalar va cheklovlar:**
- Sahifa boshida WordprocessingML tuzilishi qaytarilgan: `document` → `body` → `p` (abzas) → `r` (run) → `t` (matn); SDK sinflari: Document, Body, Paragraph, Run, Text.
- Rasmiy namunaviy kod sahifaning keyingi qismida; bu yerda o'qilmadi.
**Versiya farqlari:** manbada ko'rsatilmagan.
**Manba:** https://learn.microsoft.com/en-us/office/open-xml/word/how-to-accept-all-revisions-in-a-word-processing-document

## Modul: Himoya, ruxsatlar va xavfsiz ochish

### Himoyalangan ko'rinish (Protected View)
**Nima:** Internetdan yoki xavfsiz bo'lmagan joydan kelgan fayl "faqat o'qish" rejimi — Protected View'da ochiladi: mazmunni ko'rish mumkin, tahrirlash funksiyalari o'chirilgan. Maqsad — zararli kod xavfini kamaytirish.
**Qayerda:** Xabar paneli (Message Bar); File → Options → Trust Center → Trust Center Settings → Protected View.
**Qadamlar:**

**Nega Protected View'da ochiladi**
1. Fayl Internetdan ochildi; yoki Outlook ilovasi sifatida keldi va jo'natuvchi xavfli deb belgilangan; yoki xavfli joydan (masalan Temporary Internet Files) ochildi.
2. Fayl File Block tomonidan bloklangan; yoki fayl tekshiruvidan (file validation) o'tmadi.
3. Siz o'zingiz File → Open → Open tugmasi yonidagi strelka → **Open in Protected View** ni tanlagansiz.
4. Fayl boshqa kishining OneDrive'idan ochildi (faqat Microsoft 365 klientlari).

**Chiqish va tahrirlash**
1. Sariq xabar panelida: **Enable Editing**.
2. Qizil xabar panelida: File → **Edit Anyway**.
3. Faqat manbaga ishonsangiz; chiqqach fayl "ishonchli hujjat" bo'ladi.

**Sozlamalar**
1. File → Options → Trust Center → Trust Center Settings → Protected View: internetdan kelgan fayllar, xavfli joylardagi fayllar, Outlook ilovalari uchun yoqish/o'chirish parametrlari.
**Klaviatura yorliqlari:** manbada ko'rsatilmagan.
**Eslatmalar va cheklovlar:**
- Chiqa olmasangiz, administrator qoidasi to'sqinlik qilayotgan bo'lishi mumkin.
- "A problem was detected" xabari: zararli yoki shikastlangan fayl bo'lishi mumkin; shubhali bo'lsa tahrirlamang, yopib o'chiring. Fayl tekshiruvi xatolari Word 97-2003 (.doc, .dot) formatlariga ham tegishli (sahifa ro'yxati).
- Sahifada qo'shimcha bo'limlar bor (add-in'lar, bulutdagi shriftlar, screen reader, ishonchni bekor qilish) — shu yerda to'liq o'qilmadi.
- Application Guard for Microsoft 365 yoqilgan bo'lsa, Protected View'dagi hujjatlar o'sha yerda ochiladi.
**Versiya farqlari:** Microsoft 365, Word 2024, 2021, 2019, 2016.
**Manba:** https://support.microsoft.com/en-us/office/collab-files/what-is-protected-view

### Hujjatni faqat o'qish qilish va cheklash (Make a document read only)
**Nima:** Taqrizchi tasodifan o'zgartirib yubormasligi uchun hujjatni "faqat o'qish" qilish yoki tahrirni cheklash. Baribir nusxa olib boshqa nom bilan saqlash mumkin.
**Qayerda:** File → Info → Protect Document; Review → Protect → Restrict Editing.
**Qadamlar:**

**Always open Read-Only**
1. File → Info → Protect Document → **Always open Read-Only**.
2. Ochganda so'raydi: **Yes** — faqat o'qish, **No** — tahrirlash rejimi.

**Cheklash (Restrict Editing)**
1. Review → Protect → **Restrict Editing**.
2. "Allow only this type of editing in the document" → ro'yxatda **No changes (Read only)**.
3. **Yes, Start Enforcing Protection** → parol kiriting va tasdiqlang (ixtiyoriy).

**Web'da**
1. File → Info → **Always open view-only**; rejimni Viewing yorlig'idan o'zgartirish, faqat egasi bergan rejimlar (Editing, Reviewing) tanlanadi.
**Klaviatura yorliqlari:** manbada ko'rsatilmagan.
**Eslatmalar va cheklovlar:**
- Faqat o'qishga ochilgan fayldagi o'zgarishlar yangi nom yoki yangi joyga saqlanadi.
- Parolsiz cheklashda istalgan kishi Stop Protection bilan tahrirlay oladi.
**Versiya farqlari:** Microsoft 365, Word 2024, 2021, 2019, 2016.
**Manba:** https://support.microsoft.com/en-us/office/make-a-document-read-only-in-word-5c25909c-46d9-4eb0-9d1f-d072a560e340

### Ruxsatlarni boshqarish (Information Rights Management, IRM)
**Nima:** IRM nozik ma'lumotni ruxsatsiz kishilar chop etishi, uzatishi yoki nusxalashining oldini oladi. Ruxsatlar hujjatning o'zida saqlanadi va IRM serverida tekshiriladi.
**Qayerda:** File → Info → Protect Document → Restrict Permission by People → Restricted Access.
**Qadamlar:**

**Ruxsat berish**
1. Hujjatni saqlang → File → Info → Protect Document → **Restrict Permission by People** → **Restricted Access**.
2. Permissions dialogida **Restrict permission to this document** ni belgilab, har bir foydalanuvchiga daraja bering.
3. Darajalar: **Read** (o'qiydi, tahrirlay, chop eta, nusxalay olmaydi); **Change** (o'qiydi, tahrirlaydi, saqlaydi; chop eta olmaydi); **Full Control** (muallifdek to'liq huquq, muddat qo'yish, chop etishni taqiqlash, ruxsat berish).
4. OK → xabar paneli hujjat huquqlar bilan boshqarilishini ko'rsatadi; o'zgartirish uchun **Change Permission**.

**Amal qilish muddati**
1. Permissions dialogida **More Options** → "This document expires on" → sana → OK, OK.

**Boshqa hisob bilan**
1. Protect Document → Restrict Permission by People → **Manage Credentials** → hisobni tanlang yoki Add.
**Klaviatura yorliqlari:** manbada ko'rsatilmagan.
**Eslatmalar va cheklovlar:**
- Fayl turlari: .doc, .docx, .docm, .dot, .dotx, .dotm va .xps.
- Ruxsatlar foydalanuvchi, fayl yoki guruh bo'yicha beriladi (guruh uchun Active Directory kerak).
- Birinchi ochishda litsenziya serveriga ulanib, foydalanish litsenziyasi yuklanadi; e-pochta manzili va huquqlar yuboriladi, hujjat mazmuni yuborilmaydi.
- Muddati tugagach hujjatni faqat muallif yoki Full Control egasi ocha oladi.
- Minimal dasturiy talab: Windows RMS Client SP1; administrator siyosatlari tanlovni cheklashi mumkin.
- Sahifa Windows tabidan o'qildi; Mac, iOS, Android tablari to'liq o'qilmadi.
**Versiya farqlari:** Microsoft 365 (Windows, Mac), Word 2024 for Mac, 2021, 2019, 2016, iPad/iPhone/Android.
**Manba:** https://support.microsoft.com/en-us/word/restrict-access-to-documents-with-information-rights-management-in-word

