# Maydon kodlari (Field codes) — to'liq ma'lumotnoma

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

## REJA
| Modul | Mavzu | Qisqa tavsif | Manba |
|---|---|---|---|
| Maydon asoslari | Maydon nima va uning tuzilishi (Field, field code, field result) | Kod va natija; { FIELD NAME Properties Optional switches } tuzilishi | https://support.microsoft.com/en-us/word/insert-edit-and-view-fields-in-word |
| Maydon asoslari | Maydon qo'yish (Insert a field) | Field oynasi, Ctrl+F9, ichma-ich qo'yish | https://support.microsoft.com/en-us/word/insert-edit-and-view-fields-in-word |
| Maydon asoslari | Maydonni tahrirlash (Edit a field) | O'ng tugma → Edit Field | https://support.microsoft.com/en-us/word/insert-edit-and-view-fields-in-word |
| Maydon asoslari | Kod va natija ko'rinishini almashtirish (Toggle field codes) | Alt+F9; Show field codes instead of their values | https://support.microsoft.com/en-us/word/insert-edit-and-view-fields-in-word |
| Maydon asoslari | Maydon soyalanishi (Field shading) | Always / Never / When selected | https://support.microsoft.com/en-us/word/insert-edit-and-view-fields-in-word |
| Maydon asoslari | Maydonlarni yangilash (Update fields) | F9, Ctrl+A+F9, kolontitullar alohida | https://support.microsoft.com/en-us/word/insert-edit-and-view-fields-in-word |
| Maydon asoslari | Maydonni qulflash va qulfdan chiqarish (Lock / unlock a field) | Ctrl+F11, Ctrl+Shift+F11 | https://support.microsoft.com/en-us/word/insert-edit-and-view-fields-in-word |
| Maydon asoslari | Maydonni oddiy matnga aylantirish (Unlink a field) | Field.Unlink; XE va SEQ unlink bo'lmaydi | https://learn.microsoft.com/en-us/office/vba/api/word.field.unlink |
| Maydon asoslari | Maydonlar uchun klaviatura yorliqlari (Keyboard shortcuts for fields) | Windows va Mac yorliqlari jadvali: F9, Shift+F9, Alt+F9, Ctrl+F9, Ctrl+Shift+F9, F11, Ctrl+F11 va b. | https://support.microsoft.com/en-us/accessibility/word/keyboard-shortcuts-in-word |
| Maydon asoslari | Maydonlar bilan VBA orqali ishlash (Field object, Fields collection, WdFieldType) | Field/Fields obyektlari, tur konstantalari | https://learn.microsoft.com/en-us/office/vba/api/word.wdfieldtype |
| Maydon asoslari | Maydonlarning Open XML'dagi ko'rinishi (fldSimple, fldChar, instrText) | Oddiy va murakkab maydon elementlari | https://learn.microsoft.com/en-us/dotnet/api/documentformat.openxml.wordprocessing.simplefield |
| Umumiy kalitlar (General switches) | Natijani oddiy formatlash va MERGEFORMAT (Formatting field results) | Formatni yangilanishda saqlash | https://support.microsoft.com/en-us/word/format-field-results |
| Umumiy kalitlar (General switches) | Format kaliti \* (Format switch) | Registr, son va belgi formatlari | https://support.microsoft.com/en-us/word/format-field-results |
| Umumiy kalitlar (General switches) | Raqam formati kaliti \# (Numeric format / numeric picture switch) | 0, #, x, ., ,, -, +, ;, 'matn', `element` | https://support.microsoft.com/en-us/word/format-field-results |
| Umumiy kalitlar (General switches) | Sana-vaqt formati kaliti \@ (Date-Time format / date-time picture switch) | M, d, y, h/H, m, s, AM/PM | https://support.microsoft.com/en-us/word/format-field-results |
| Umumiy kalitlar (General switches) | Natijani qulflash kaliti \! (Lock Result switch) | BOOKMARK, INCLUDETEXT, REF ichidagi maydonlar | https://support.microsoft.com/en-us/word/insert-edit-and-view-fields-in-word |
| Hujjat ma'lumoti maydonlari (Document information) | AUTHOR maydoni — hujjat muallifi (Author field) | Hujjat xossalaridagi muallif nomini chiqaradi yoki almashtiradi | https://support.microsoft.com/en-us/word/field-codes-author-field |
| Hujjat ma'lumoti maydonlari (Document information) | COMMENTS maydoni — hujjat izohi xossasi (Comments field) | Summary yorlig'idagi Comments qutisi mazmunini chiqaradi | https://support.microsoft.com/en-us/word/field-codes-comments-field |
| Hujjat ma'lumoti maydonlari (Document information) | DOCPROPERTY maydoni — istalgan hujjat xossasi (DocProperty field) | Properties oynasidagi nomi ko'rsatilgan xossani chiqaradi | https://support.microsoft.com/en-us/word/field-codes-docproperty-field |
| Hujjat ma'lumoti maydonlari (Document information) | DOCVARIABLE maydoni — hujjat o'zgaruvchisi (DocVariable field) | VBA hujjat o'zgaruvchisiga biriktirilgan satrni chiqaradi | https://support.microsoft.com/en-us/word/field-codes-docvariable-field |
| Hujjat ma'lumoti maydonlari (Document information) | FILENAME maydoni — fayl nomi (FileName field) | Hujjat fayl nomini (yo'li bilan yoki yo'lsiz) chiqaradi | https://support.microsoft.com/en-us/word/field-codes-filename-field |
| Hujjat ma'lumoti maydonlari (Document information) | FILESIZE maydoni — fayl hajmi (FileSize field) | Hujjat hajmini bayt, KB yoki MB da chiqaradi | https://support.microsoft.com/en-us/word/field-codes-filesize-field |
| Hujjat ma'lumoti maydonlari (Document information) | INFO maydoni — hujjat xossasi (umumiy) (Info field) | Properties oynasidagi xossani chiqaradi yoki yangilaydi | https://support.microsoft.com/en-us/word/field-codes-info-field |
| Hujjat ma'lumoti maydonlari (Document information) | KEYWORDS maydoni — kalit so'zlar (Keywords field) | Summary yorlig'idagi Keywords qutisi mazmunini chiqaradi | https://support.microsoft.com/en-us/word/field-codes-keywords-field |
| Hujjat ma'lumoti maydonlari (Document information) | LASTSAVEDBY maydoni — oxirgi saqlagan shaxs (LastSavedBy field) | Hujjatni oxirgi o'zgartirib saqlagan kishi nomini chiqaradi | https://support.microsoft.com/en-us/word/field-codes-lastsavedby-field |
| Hujjat ma'lumoti maydonlari (Document information) | NUMCHARS maydoni — belgilar soni (NumChars field) | Hujjatdagi belgilar sonini chiqaradi | https://support.microsoft.com/en-us/word/field-codes-numchars-field |
| Hujjat ma'lumoti maydonlari (Document information) | NUMPAGES maydoni — sahifalar soni va "Page X of Y" (NumPages field) | Hujjatdagi jami sahifalar sonini chiqaradi | https://support.microsoft.com/en-us/word/field-codes-numpages-field |
| Hujjat ma'lumoti maydonlari (Document information) | NUMWORDS maydoni — so'zlar soni (NumWords field) | Hujjatdagi jami so'zlar sonini chiqaradi | https://support.microsoft.com/en-us/word/field-codes-numwords-field |
| Hujjat ma'lumoti maydonlari (Document information) | SUBJECT maydoni — hujjat mavzusi (Subject field) | Properties oynasidagi Subject qutisi mazmunini chiqaradi | https://support.microsoft.com/en-us/word/field-codes-subject-field |
| Hujjat ma'lumoti maydonlari (Document information) | TEMPLATE maydoni — shablon nomi (Template field) | Hujjat shablonining fayl nomini chiqaradi | https://support.microsoft.com/en-us/word/field-codes-template-field |
| Hujjat ma'lumoti maydonlari (Document information) | TITLE maydoni — hujjat sarlavhasi xossasi (Title field) | Summary yorlig'idagi Title qutisi mazmunini chiqaradi | https://support.microsoft.com/en-us/word/field-codes-title-field |
| Hujjat ma'lumoti maydonlari (Document information) | USERADDRESS maydoni — foydalanuvchi manzili (UserAddress field) | Word Options'dagi Mailing address mazmunini chiqaradi | https://support.microsoft.com/en-us/word/field-codes-useraddress-field |
| Hujjat ma'lumoti maydonlari (Document information) | USERINITIALS maydoni — foydalanuvchi bosh harflari (UserInitials field) | Word Options'dagi Initials qutisi mazmunini chiqaradi | https://support.microsoft.com/en-us/word/field-codes-userinitials-field |
| Hujjat ma'lumoti maydonlari (Document information) | USERNAME maydoni — foydalanuvchi nomi (UserName field) | Word Options'dagi User name qutisi mazmunini chiqaradi | https://support.microsoft.com/en-us/word/field-codes-username-field |
| Sana va vaqt maydonlari (Date and time) | DATE maydoni — joriy sana (Date field) | Joriy sanani (yoki vaqtni) berilgan formatda chiqaradi | https://support.microsoft.com/en-us/word/field-codes-date-field |
| Sana va vaqt maydonlari (Date and time) | TIME maydoni — joriy vaqt (Time field) | Joriy vaqtni chiqaradi | https://support.microsoft.com/en-us/word/field-codes-time-field |
| Sana va vaqt maydonlari (Date and time) | CREATEDATE maydoni — yaratilgan sana (CreateDate field) | Hujjat joriy nomi bilan birinchi saqlangan sana-vaqtni chiqaradi | https://support.microsoft.com/en-us/word/field-codes-createdate-field |
| Sana va vaqt maydonlari (Date and time) | SAVEDATE maydoni — oxirgi saqlangan sana (SaveDate field) | Hujjat oxirgi saqlangan sana-vaqtni chiqaradi | https://support.microsoft.com/en-us/word/field-codes-savedate-field |
| Sana va vaqt maydonlari (Date and time) | PRINTDATE maydoni — oxirgi chop etilgan sana (PrintDate field) | Hujjat oxirgi chop etilgan sana-vaqtni chiqaradi | https://support.microsoft.com/en-us/word/field-codes-printdate-field |
| Sana va vaqt maydonlari (Date and time) | EDITTIME maydoni — tahrirlash vaqti (EditTime field) | Rasmiy ro'yxatda yo'q; sahifasi topilmadi | https://learn.microsoft.com/en-us/office/vba/api/word.wdfieldtype |
| Raqamlash maydonlari (Numbering) | PAGE maydoni — sahifa raqami (Page field) | Maydon turgan sahifaning raqamini chiqaradi | https://support.microsoft.com/en-us/word/field-codes-page-field |
| Raqamlash maydonlari (Numbering) | SECTION maydoni — bo'lim raqami (Section field) | Joriy bo'lim raqamini chiqaradi | https://support.microsoft.com/en-us/word/field-codes-section-field |
| Raqamlash maydonlari (Numbering) | SECTIONPAGES maydoni — bo'limdagi sahifalar soni (SectionPages field) | Bo'limdagi jami sahifalar sonini chiqaradi | https://support.microsoft.com/en-us/word/field-codes-sectionpages-field |
| Raqamlash maydonlari (Numbering) | REVNUM maydoni — tahrir (saqlash) soni (RevNum field) | Hujjat necha marta saqlanganini chiqaradi | https://support.microsoft.com/en-us/word/field-codes-revnum-field |
| Raqamlash maydonlari (Numbering) | SEQ maydoni — ketma-ket raqamlash (Seq / Sequence field) | Bob, jadval, rasm va boshqalarni ketma-ket raqamlaydi | https://support.microsoft.com/en-us/word/field-codes-seq-sequence-field |
| Raqamlash maydonlari (Numbering) | LISTNUM maydoni — paragraf ichida raqam (ListNum field) | Paragrafning istalgan joyiga ro'yxat raqamini qo'yadi | https://support.microsoft.com/en-us/word/field-codes-listnum-field |
| Raqamlash maydonlari (Numbering) | AUTONUM maydoni — eskirgan avtoraqam (AutoNum field) | Paragraflarni ketma-ket raqamlaydi (eskirgan) | https://support.microsoft.com/en-us/word/field-codes-autonum-field |
| Raqamlash maydonlari (Numbering) | AUTONUMLGL maydoni — eskirgan yuridik raqamlash (AutoNumLgl field) | Paragraflarni yuridik/texnik formatda raqamlaydi (eskirgan) | https://support.microsoft.com/en-us/word/field-codes-autonumlgl-field |
| Raqamlash maydonlari (Numbering) | AUTONUMOUT maydoni — eskirgan outline raqamlash (AutoNumOut field) | Paragraflarni outline uslubida raqamlaydi (eskirgan) | https://support.microsoft.com/en-us/word/field-codes-autonumout-field |
| Havola va ko'rsatkich maydonlari (Links and references) | REF maydoni — bookmark mazmuni va o'zaro havola (Ref field) | Bookmark bilan belgilangan matn yoki grafikani chiqaradi | https://support.microsoft.com/en-us/word/field-codes-ref-field |
| Havola va ko'rsatkich maydonlari (Links and references) | PAGEREF maydoni — bookmark sahifa raqami (PageRef field) | O'zaro havola uchun bookmark turgan sahifa raqamini chiqaradi | https://support.microsoft.com/en-us/word/field-codes-pageref-field |
| Havola va ko'rsatkich maydonlari (Links and references) | NOTEREF maydoni — snoska belgisiga havola (NoteRef field) | Bookmark bilan belgilangan snoska/oxirgi izoh belgisini qayta chiqaradi | https://support.microsoft.com/en-us/word/field-codes-noteref-field |
| Havola va ko'rsatkich maydonlari (Links and references) | STYLEREF maydoni — uslub bo'yicha matn, kolontitulda bob nomi (StyleRef field) | Ko'rsatilgan uslub bilan formatlangan matnni chiqaradi | https://support.microsoft.com/en-us/word/field-codes-styleref-field |
| Havola va ko'rsatkich maydonlari (Links and references) | HYPERLINK maydoni — giperhavola (Hyperlink field) | Fayl, veb-manzil yoki bookmark'ga o'tuvchi havola | https://support.microsoft.com/en-us/word/field-codes-hyperlink-field |
| Havola va ko'rsatkich maydonlari (Links and references) | GOTOBUTTON maydoni — o'tish tugmasi (GoToButton field) | Ikki marta bosilganda hujjatning ko'rsatilgan joyiga o'tkazadi | https://support.microsoft.com/en-us/word/field-codes-gotobutton-field |
| Havola va ko'rsatkich maydonlari (Links and references) | INCLUDETEXT maydoni — boshqa hujjat matnini qo'shish (IncludeText field) | Ko'rsatilgan hujjatdagi matn va grafikani qo'yadi | https://support.microsoft.com/en-us/word/field-codes-includetext-field |
| Havola va ko'rsatkich maydonlari (Links and references) | INCLUDEPICTURE maydoni — bog'langan rasm (IncludePicture field) | Kodda ko'rsatilgan grafik faylni qo'yadi | https://support.microsoft.com/en-us/word/field-codes-includepicture-field |
| Havola va ko'rsatkich maydonlari (Links and references) | LINK maydoni — OLE bog'lanish (Link field) | Boshqa ilovadagi ma'lumotni OLE orqali bog'laydi | https://support.microsoft.com/en-us/word/field-codes-link-field |
| Havola va ko'rsatkich maydonlari (Links and references) | EMBED maydoni — joylangan OLE obyekt (Embed field) | OLE'ni qo'llaydigan boshqa ilovada yaratilgan obyektni joylaydi | https://support.microsoft.com/en-us/word/field-codes-embed-field |
| Havola va ko'rsatkich maydonlari (Links and references) | AUTOTEXT maydoni — AutoText yozuvi (AutoText field) | AutoText yozuvini yangilanadigan maydon sifatida qo'yadi | https://support.microsoft.com/en-us/word/field-codes-autotext-field |
| Havola va ko'rsatkich maydonlari (Links and references) | AUTOTEXTLIST maydoni — AutoText ro'yxatli kontekst menyu (AutoTextList field) | Faol shablondagi AutoText yozuvlaridan kontekst menyu yasaydi | https://support.microsoft.com/en-us/word/field-codes-autotextlist-field |
| Havola va ko'rsatkich maydonlari (Links and references) | QUOTE maydoni — matn qo'yish (Quote field) | Ko'rsatilgan matnni hujjatga qo'yadi | https://support.microsoft.com/en-us/word/field-codes-quote-field |
| Mundarija, indeks va iqtiboslar (TOC, index, citations) | TOC maydoni — mundarija (TOC / Table of Contents field) | Sarlavhalar, uslublar, sarlavha yozuvlari yoki TC maydonlaridan mundarija tuzadi | https://support.microsoft.com/en-us/word/field-codes-toc-table-of-contents-field |
| Mundarija, indeks va iqtiboslar (TOC, index, citations) | TC maydoni — mundarija yozuvi (TC / Table of Contents Entry field) | Mundarija yoki ro'yxat uchun yozuv matni va sahifasini belgilaydi | https://support.microsoft.com/en-us/word/field-codes-tc-table-of-contents-entry-field |
| Mundarija, indeks va iqtiboslar (TOC, index, citations) | INDEX maydoni — predmet ko'rsatkichi (Index field) | XE maydonlari bilan belgilangan yozuvlardan indeks tuzadi | https://support.microsoft.com/en-us/word/field-codes-index-field |
| Mundarija, indeks va iqtiboslar (TOC, index, citations) | XE maydoni — indeks yozuvi (XE / Index Entry field) | Indeks yozuvining matni va sahifa raqamini belgilaydi | https://support.microsoft.com/en-us/word/field-codes-xe-index-entry-field |
| Mundarija, indeks va iqtiboslar (TOC, index, citations) | RD maydoni — havola qilingan hujjat (RD / Referenced Document field) | Mundarija/indeks/TOA tuzishda qo'shiladigan boshqa faylni ko'rsatadi | https://support.microsoft.com/en-us/word/field-codes-rd-referenced-document-field |
| Mundarija, indeks va iqtiboslar (TOC, index, citations) | TOA maydoni — huquqiy manbalar jadvali (TOA / Table of Authorities field) | TA maydonlari bilan belgilangan yozuvlardan manbalar jadvali tuzadi | https://support.microsoft.com/en-us/word/field-codes-toa-table-of-authorities |
| Mundarija, indeks va iqtiboslar (TOC, index, citations) | TA maydoni — manbalar jadvali yozuvi (TA / Table of Authorities Entry field) | Manbalar jadvali yozuvining matni va sahifasini belgilaydi | https://support.microsoft.com/en-us/word/field-codes-ta-table-of-authorities-entry-field |
| Mundarija, indeks va iqtiboslar (TOC, index, citations) | CITATION maydoni — iqtibos (Citation field) | Tanlangan iqtibos uslubi bo'yicha manba haqida ma'lumot chiqaradi | https://support.microsoft.com/en-us/word/field-codes-citation-field |
| Mundarija, indeks va iqtiboslar (TOC, index, citations) | BIBLIOGRAPHY maydoni — adabiyotlar ro'yxati (Bibliography field) | Hujjat bilan bog'liq manbalarning alifbo tartibidagi ro'yxatini chiqaradi | https://support.microsoft.com/en-us/word/field-codes-bibliography-field |
| Mail Merge maydonlari (Mail merge fields) | MERGEFIELD maydoni — birlashtirish maydoni (MergeField field) | Ma'lumot manbasidagi ustun qiymatini asosiy hujjatga qo'yadi | https://support.microsoft.com/en-us/word/field-codes-mergefield-field |
| Mail Merge maydonlari (Mail merge fields) | ADDRESSBLOCK maydoni — manzil bloki (AddressBlock field) | Mail merge manzil blokini qo'yadi | https://support.microsoft.com/en-us/word/field-codes-addressblock-field |
| Mail Merge maydonlari (Mail merge fields) | GREETINGLINE maydoni — salomlashuv satri (GreetingLine field) | Mail merge salomlashuv satrini qo'yadi | https://support.microsoft.com/en-us/word/field-codes-greetingline-field |
| Mail Merge maydonlari (Mail merge fields) | MERGEREC maydoni — yozuv tartib raqami (MergeRec field) | Joriy ma'lumot yozuvining manbadagi tartib o'rnini chiqaradi | https://support.microsoft.com/en-us/word/field-codes-mergerec-field |
| Mail Merge maydonlari (Mail merge fields) | MERGESEQ maydoni — birlashtirish ketma-ketligi (MergeSeq field) | Haqiqatda birlashtirilgan har bir yozuvni raqamlaydi | https://support.microsoft.com/en-us/word/field-codes-mergeseq-field |
| Mail Merge maydonlari (Mail merge fields) | NEXT maydoni — keyingi yozuv (Next field) | Keyingi yozuvni yangi hujjat boshlamasdan joriy hujjatga birlashtiradi | https://support.microsoft.com/en-us/word/field-codes-next-field |
| Mail Merge maydonlari (Mail merge fields) | NEXTIF maydoni — shartli keyingi yozuv (NextIf field) | Shart rost bo'lsa keyingi yozuvni joriy hujjatga birlashtiradi | https://support.microsoft.com/en-us/word/field-codes-nextif-field |
| Mail Merge maydonlari (Mail merge fields) | SKIPIF maydoni — shartli o'tkazib yuborish (SkipIf field) | Shart rost bo'lsa joriy yozuv uchun hujjat yaratmaydi | https://support.microsoft.com/en-us/word/field-codes-skipif-field |
| Mail Merge maydonlari (Mail merge fields) | ASK maydoni — so'rab bookmark'ga yozish (Ask field) | Foydalanuvchidan ma'lumot so'rab, uni bookmark'ga yozadi | https://support.microsoft.com/en-us/word/field-codes-ask-field |
| Mail Merge maydonlari (Mail merge fields) | FILLIN maydoni — so'rab joyiga qo'yish (Fill-In field) | Matn kiritishni so'raydi; javob maydon o'rnida chiqadi | https://support.microsoft.com/en-us/word/field-codes-fill-in-field |
| Mail Merge maydonlari (Mail merge fields) | SET maydoni — bookmark'ga qiymat berish (Set field) | Nomlangan bookmark'ga matn yoki son biriktiradi | https://support.microsoft.com/en-us/word/field-codes-set-field |
| Mail Merge maydonlari (Mail merge fields) | DATABASE maydoni — ma'lumotlar bazasi so'rovi (Database field) | Baza so'rovi natijasini Word jadvali sifatida qo'yadi | https://support.microsoft.com/en-us/word/field-codes-database-field |
| Hisob va mantiq maydonlari (Calculation and logic) | = (Formula) maydoni — sintaksis, operatorlar va funksiyalar (= Formula field) | Matematik formula bilan son hisoblaydi | https://support.microsoft.com/en-us/word/field-codes-formula-field |
| Hisob va mantiq maydonlari (Calculation and logic) | Formula maydonida jadval kataklariga murojaat (Table references in formulas) | A1 uslubidagi katak havolalari, diapazonlar, ABOVE, boshqa jadvalga bookmark orqali murojaat | https://support.microsoft.com/en-us/word/field-codes-formula-field |
| Hisob va mantiq maydonlari (Calculation and logic) | IF maydoni — shartli matn (IF field) | Ikki qiymatni solishtirib, natijaga mos matnni qo'yadi | https://support.microsoft.com/en-us/word/field-codes-if-field |
| Hisob va mantiq maydonlari (Calculation and logic) | COMPARE maydoni — solishtirish (1/0) (Compare field) | Ikki qiymatni solishtirib 1 yoki 0 qaytaradi | https://support.microsoft.com/en-us/word/field-codes-compare-field |
| Hisob va mantiq maydonlari (Calculation and logic) | Amaliy naqshlar: ichma-ich maydonlar (Nested field patterns) | Rasmiy sahifalardagi tayyor naqshlar to'plami | https://support.microsoft.com/en-us/word/insert-edit-and-view-fields-in-word |
| Boshqa maydonlar (Other fields) | EQ maydoni — tenglama (Eq / Equation field) | Matematik tenglama hosil qiladi (meros xususiyat) | https://support.microsoft.com/en-us/word/field-codes-eq-equation-field |
| Boshqa maydonlar (Other fields) | SYMBOL maydoni — belgi (Symbol field) | ANSI kodi bo'yicha belgi yoki belgilar satrini qo'yadi | https://support.microsoft.com/en-us/word/field-codes-symbol-field |
| Boshqa maydonlar (Other fields) | ADVANCE maydoni — matnni siljitish (Advance field) | Maydondan keyingi matn boshlanish nuqtasini siljitadi | https://support.microsoft.com/en-us/word/field-codes-advance-field |
| Boshqa maydonlar (Other fields) | MACROBUTTON maydoni — makros tugmasi (MacroButton field) | Ikki marta bosilganda makrosni ishga tushiradi | https://support.microsoft.com/en-us/word/field-codes-macrobutton-field |
| Boshqa maydonlar (Other fields) | PRINT maydoni — printer buyruqlari (Print field) | Printerga boshqaruv kodlarini yuboradi | https://support.microsoft.com/en-us/word/field-codes-print-field |
| Boshqa maydonlar (Other fields) | PRIVATE maydoni — konvertatsiya ma'lumoti (Private field) | Boshqa formatdan o'girilganda Word avtomatik qo'yadigan maydon | https://support.microsoft.com/en-us/word/field-codes-private-field |

## MANBALAR
| URL | Sahifa nomi | Ko'rilgan sana |
|---|---|---|
| https://support.microsoft.com/en-us/office/list-of-field-codes-in-word-1ad6d91a-55a7-4a8d-b535-cf7888659a51 | List of field codes in Word | 2026-12-12 |
| https://support.microsoft.com/en-us/word/insert-edit-and-view-fields-in-word | Insert, edit, and view fields in Word | 2026-12-12 |
| https://support.microsoft.com/en-us/word/format-field-results | Format field results | 2026-12-12 |
| https://support.microsoft.com/en-us/word/field-codes-addressblock-field | Field codes: AddressBlock field | 2026-12-12 |
| https://support.microsoft.com/en-us/word/field-codes-advance-field | Field codes: Advance field | 2026-12-12 |
| https://support.microsoft.com/en-us/word/field-codes-ask-field | Field codes: Ask field | 2026-12-12 |
| https://support.microsoft.com/en-us/word/field-codes-author-field | Field codes: Author field | 2026-12-12 |
| https://support.microsoft.com/en-us/word/field-codes-autonum-field | Field codes: AutoNum field | 2026-12-12 |
| https://support.microsoft.com/en-us/word/field-codes-autonumlgl-field | Field codes: AutoNumLgl field | 2026-12-12 |
| https://support.microsoft.com/en-us/word/field-codes-autonumout-field | Field codes: AutoNumOut field | 2026-12-12 |
| https://support.microsoft.com/en-us/word/field-codes-autotext-field | Field codes: AutoText field | 2026-12-12 |
| https://support.microsoft.com/en-us/word/field-codes-autotextlist-field | Field codes: AutoTextList field | 2026-12-12 |
| https://support.microsoft.com/en-us/word/field-codes-bibliography-field | Field codes: Bibliography field | 2026-12-12 |
| https://support.microsoft.com/en-us/word/field-codes-citation-field | Field codes: Citation field | 2026-12-12 |
| https://support.microsoft.com/en-us/word/field-codes-comments-field | Field codes: Comments field | 2026-12-12 |
| https://support.microsoft.com/en-us/word/field-codes-compare-field | Field codes: Compare field | 2026-12-12 |
| https://support.microsoft.com/en-us/word/field-codes-createdate-field | Field codes: CreateDate field | 2026-12-12 |
| https://support.microsoft.com/en-us/word/field-codes-database-field | Field codes: Database field | 2026-12-12 |
| https://support.microsoft.com/en-us/word/field-codes-date-field | Field codes: Date field | 2026-12-12 |
| https://support.microsoft.com/en-us/word/field-codes-docproperty-field | Field codes: DocProperty field | 2026-12-12 |
| https://support.microsoft.com/en-us/word/field-codes-docvariable-field | Field codes: DocVariable field | 2026-12-12 |
| https://support.microsoft.com/en-us/word/field-codes-embed-field | Field codes: Embed field | 2026-12-12 |
| https://support.microsoft.com/en-us/word/field-codes-eq-equation-field | Field codes: Eq (Equation) field | 2026-12-12 |
| https://support.microsoft.com/en-us/word/field-codes-filename-field | Field codes: FileName field | 2026-12-12 |
| https://support.microsoft.com/en-us/word/field-codes-filesize-field | Field codes: FileSize field | 2026-12-12 |
| https://support.microsoft.com/en-us/word/field-codes-fill-in-field | Field codes: Fill-In field | 2026-12-12 |
| https://support.microsoft.com/en-us/word/field-codes-formula-field | Field codes: = (Formula) field | 2026-12-12 |
| https://support.microsoft.com/en-us/word/field-codes-gotobutton-field | Field codes: GoToButton field | 2026-12-12 |
| https://support.microsoft.com/en-us/word/field-codes-greetingline-field | Field codes: GreetingLine field | 2026-12-12 |
| https://support.microsoft.com/en-us/word/field-codes-hyperlink-field | Field codes: Hyperlink field | 2026-12-12 |
| https://support.microsoft.com/en-us/word/field-codes-if-field | Field codes: IF field | 2026-12-12 |
| https://support.microsoft.com/en-us/word/field-codes-includepicture-field | Field codes: IncludePicture field | 2026-12-12 |
| https://support.microsoft.com/en-us/word/field-codes-includetext-field | Field codes: IncludeText field | 2026-12-12 |
| https://support.microsoft.com/en-us/word/field-codes-index-field | Field codes: Index field | 2026-12-12 |
| https://support.microsoft.com/en-us/word/field-codes-info-field | Field codes: Info field | 2026-12-12 |
| https://support.microsoft.com/en-us/word/field-codes-keywords-field | Field codes: Keywords field | 2026-12-12 |
| https://support.microsoft.com/en-us/word/field-codes-lastsavedby-field | Field codes: LastSavedBy field | 2026-12-12 |
| https://support.microsoft.com/en-us/word/field-codes-link-field | Field codes: Link field | 2026-12-12 |
| https://support.microsoft.com/en-us/word/field-codes-listnum-field | Field codes: ListNum field | 2026-12-12 |
| https://support.microsoft.com/en-us/word/field-codes-macrobutton-field | Field codes: MacroButton field | 2026-12-12 |
| https://support.microsoft.com/en-us/word/field-codes-mergefield-field | Field codes: MergeField field | 2026-12-12 |
| https://support.microsoft.com/en-us/word/field-codes-mergerec-field | Field codes: MergeRec field | 2026-12-12 |
| https://support.microsoft.com/en-us/word/field-codes-mergeseq-field | Field codes: MergeSeq field | 2026-12-12 |
| https://support.microsoft.com/en-us/word/field-codes-next-field | Field codes: Next field | 2026-12-12 |
| https://support.microsoft.com/en-us/word/field-codes-nextif-field | Field codes: NextIf field | 2026-12-12 |
| https://support.microsoft.com/en-us/word/field-codes-noteref-field | Field codes: NoteRef field | 2026-12-12 |
| https://support.microsoft.com/en-us/word/field-codes-numchars-field | Field codes: NumChars field | 2026-12-12 |
| https://support.microsoft.com/en-us/word/field-codes-numpages-field | Field codes: NumPages field | 2026-12-12 |
| https://support.microsoft.com/en-us/word/field-codes-numwords-field | Field codes: NumWords field | 2026-12-12 |
| https://support.microsoft.com/en-us/word/field-codes-page-field | Field codes: PAGE field | 2026-12-12 |
| https://support.microsoft.com/en-us/word/field-codes-pageref-field | Field codes: PageRef field | 2026-12-12 |
| https://support.microsoft.com/en-us/word/field-codes-print-field | Field codes: Print field | 2026-12-12 |
| https://support.microsoft.com/en-us/word/field-codes-printdate-field | Field codes: PrintDate field | 2026-12-12 |
| https://support.microsoft.com/en-us/word/field-codes-private-field | Field codes: Private field | 2026-12-12 |
| https://support.microsoft.com/en-us/word/field-codes-quote-field | Field codes: Quote field | 2026-12-12 |
| https://support.microsoft.com/en-us/word/field-codes-rd-referenced-document-field | Field codes: RD (Referenced Document) field | 2026-12-12 |
| https://support.microsoft.com/en-us/word/field-codes-ref-field | Field codes: Ref field | 2026-12-12 |
| https://support.microsoft.com/en-us/word/field-codes-revnum-field | Field codes: RevNum field | 2026-12-12 |
| https://support.microsoft.com/en-us/word/field-codes-savedate-field | Field codes: SaveDate field | 2026-12-12 |
| https://support.microsoft.com/en-us/word/field-codes-section-field | Field codes: Section field | 2026-12-12 |
| https://support.microsoft.com/en-us/word/field-codes-sectionpages-field | Field codes: SectionPages field | 2026-12-12 |
| https://support.microsoft.com/en-us/word/field-codes-seq-sequence-field | Field codes: Seq (Sequence) field | 2026-12-12 |
| https://support.microsoft.com/en-us/word/field-codes-set-field | Field codes: Set field | 2026-12-12 |
| https://support.microsoft.com/en-us/word/field-codes-skipif-field | Field codes: SkipIf field | 2026-12-12 |
| https://support.microsoft.com/en-us/word/field-codes-styleref-field | Field codes: StyleRef field | 2026-12-12 |
| https://support.microsoft.com/en-us/word/field-codes-subject-field | Field codes: Subject field | 2026-12-12 |
| https://support.microsoft.com/en-us/word/field-codes-symbol-field | Field codes: Symbol field | 2026-12-12 |
| https://support.microsoft.com/en-us/word/field-codes-ta-table-of-authorities-entry-field | Field codes: TA (Table of Authorities Entry) field | 2026-12-12 |
| https://support.microsoft.com/en-us/word/field-codes-tc-table-of-contents-entry-field | Field codes: TC (Table of Contents Entry) field | 2026-12-12 |
| https://support.microsoft.com/en-us/word/field-codes-template-field | Field codes: Template field | 2026-12-12 |
| https://support.microsoft.com/en-us/word/field-codes-time-field | Field codes: Time field | 2026-12-12 |
| https://support.microsoft.com/en-us/word/field-codes-title-field | Field codes: Title field | 2026-12-12 |
| https://support.microsoft.com/en-us/word/field-codes-toa-table-of-authorities | Field codes: TOA (Table of Authorities) | 2026-12-12 |
| https://support.microsoft.com/en-us/word/field-codes-toc-table-of-contents-field | Field codes: TOC (Table of Contents) field | 2026-12-12 |
| https://support.microsoft.com/en-us/word/field-codes-useraddress-field | Field codes: UserAddress field | 2026-12-12 |
| https://support.microsoft.com/en-us/word/field-codes-userinitials-field | Field codes: UserInitials field | 2026-12-12 |
| https://support.microsoft.com/en-us/word/field-codes-username-field | Field codes: UserName field | 2026-12-12 |
| https://support.microsoft.com/en-us/word/field-codes-xe-index-entry-field | Field codes: XE (Index Entry) field | 2026-12-12 |
| https://support.microsoft.com/en-us/accessibility/word/keyboard-shortcuts-in-word | Keyboard shortcuts in Word | 2026-12-12 |
| https://learn.microsoft.com/en-us/office/vba/api/word.wdfieldtype | WdFieldType enumeration (Word) | 2026-12-12 |
| https://learn.microsoft.com/en-us/office/vba/api/word.field | Field object (Word) | 2026-12-12 |
| https://learn.microsoft.com/en-us/office/vba/api/word.fields.update | Fields.Update method (Word) | 2026-12-12 |
| https://learn.microsoft.com/en-us/office/vba/api/word.field.unlink | Field.Unlink method (Word) | 2026-12-12 |
| https://learn.microsoft.com/en-us/office/vba/api/word.field.locked | Field.Locked property (Word) | 2026-12-12 |
| https://learn.microsoft.com/en-us/office/vba/api/word.options.updatefieldsatprint | Options.UpdateFieldsAtPrint property (Word) | 2026-12-12 |
| https://learn.microsoft.com/en-us/office/vba/api/word.view.fieldshading | View.FieldShading property (Word) | 2026-12-12 |
| https://learn.microsoft.com/en-us/office/vba/api/word.wdfieldshading | WdFieldShading enumeration (Word) | 2026-12-12 |
| https://learn.microsoft.com/en-us/dotnet/api/documentformat.openxml.wordprocessing.simplefield | SimpleField Class (DocumentFormat.OpenXml.Wordprocessing) | 2026-12-12 |
| https://learn.microsoft.com/en-us/dotnet/api/documentformat.openxml.wordprocessing.fieldchar | FieldChar Class (DocumentFormat.OpenXml.Wordprocessing) | 2026-12-12 |
| https://learn.microsoft.com/en-us/dotnet/api/documentformat.openxml.wordprocessing.fieldcode | FieldCode Class (DocumentFormat.OpenXml.Wordprocessing) | 2026-12-12 |

## OCHIQ SAVOLLAR
- **EDITTIME** — rasmiy "List of field codes in Word" ro'yxatida yo'q, alohida sahifasi topilmadi; faqat VBA WdFieldType'da `wdFieldEditTime` = 25 bor. Sintaksisi va kalitlari tasdiqlanmadi.
- Klaviatura yorliqlari "Keyboard shortcuts in Word" sahifasidan tasdiqlandi (Shift+F9, Ctrl+Shift+F9, F11/Shift+F11 va b.). Shu sahifada F11/Shift+F11 bilan bir qatorda Alt+F1/Alt+Shift+F1 ham "keyingi/oldingi maydon" deb berilgan — ikkalasi ham ishlaydimi, tekshirilmadi. Mac uchun unlink va maydonlar orasida yurish yorliqlari keltirilmagan.
- **Chop etishdan oldin yangilash** — interfeysdagi belgi nomi va joyi (File → Options → Display → Printing options → "Update fields before printing" deb taxmin qilinadi) rasmiy support sahifasidan tasdiqlanmadi; faqat VBA `Options.UpdateFieldsAtPrint` xossasi tasdiqlangan (uning sahifasidagi interfeys tavsifi eski: "Print tab in the Options dialog box (Tools menu)").
- **Mac yorliqlari** — kod/natija uchun sahifalar bir xil emas: maydon sahifalarida "Option+F9" yoki "fn+Option+F9", klaviatura yorliqlari sahifasida "Option+F9". Mac'da ⌘ belgisi sahifada rasm ("The Command button on macOS") sifatida berilgan.
- **= (Formula)**: sahifada pozitsion argumentlardan faqat ABOVE misoli bor; LEFT, RIGHT, BELOW va formuladagi IF() funksiyasi shu sahifada yo'q (ular "Use a formula in a Word or Outlook table" sahifasida bo'lishi mumkin — ochilmadi). `#` format elementi sarlavhasi sahifada bo'sh chiqqan, mazmuni Format field results sahifasidan olindi.
- **"Insert, edit, and view fields" sahifasida** sintaksis satri `{ FIELD NAME Properties Optional switches }` deb, ostidagi ro'yxat esa "Instructions", "Field-specific switches", "General switches" deb nomlangan — atamalar nomuvofiq.
- **USERADDRESS** sahifasidagi ikkinchi misol: kodda "P. J. Loren", natijada "A. M. Painter" — manbadagi xato bo'lishi mumkin.
- **MERGEFIELD** misolida maydon nomi "CoutesyTitle" deb yozilgan (ehtimol "CourtesyTitle" imlo xatosi); **MERGESEQ** sahifasida MergeRec "MergeReq" deb yozilgan.
- **INCLUDETEXT `\c ClassName`** — sahifada faqat ikkita WordPerfect konvertor sinfi keltirilgan; kalitning umumiy tavsifi yo'q.
- **ADDRESSBLOCK, GREETINGLINE** — `\f` formati shablonining aniq sintaksisi va kod misoli sahifalarda berilmagan. **GREETINGLINE** "Applies To" ro'yxatida Word 2024 va Mac yo'q; sahifa eski "Mail Merge task pane, step 4" ga ishora qiladi.
- **Embed** — ro'yxatda bor (foydalanuvchi ro'yxatida yo'q edi), qo'shildi. Ro'yxatda YO'Q, lekin WdFieldType'da bor turlar (BarCode, DisplayBarcode, MergeBarcode, BidiOutline, Data, DDE, DDEAuto, Form* maydonlari, Import, Include, Glossary, Addin, FootnoteRef) uchun support sahifalari qidirilmadi.
- **EQ, GOTOBUTTON, MACROBUTTON, LISTNUM** misollarining natijalari manbada rasm sifatida berilgan — matn ko'rinishida tasdiqlab bo'lmadi.
- **"Applies To" ro'yxatlari** sahifadan sahifaga farq qiladi (ba'zilarida Word 2024 yoki Mac yo'q); bu haqiqiy qo'llab-quvvatlash farqimi yoki sahifa metama'lumotining to'liq emasligimi — aniq emas.
- **IF** sahifasida "ayrim xatti-harakatlar hujjat/mail merge va Word for Windows versiyasiga bog'liq" deyilgan, lekin tafsilot berilmagan.
