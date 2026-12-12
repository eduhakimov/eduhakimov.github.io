# Microsoft Word, 3-daraja (Ekspert): Formalar, avtomatlashtirish, shablonlar va moslashtirish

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

