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

## REJA
| Modul | Mavzu | Qisqa tavsif | Manba |
|---|---|---|---|
| Developer tabi va content control'lar (boshqaruv elementlari) | Developer tabini yoqish (Show the Developer tab) | Developer (Dasturchi) tabi lentada sukut bo'yicha ko'rinmaydi | https://learn.microsoft.com/en-us/office/vba/library-reference/concepts/getting-started-with-vba-in-office |
| Developer tabi va content control'lar (boshqaruv elementlari) | Content control nima (What are content controls) | Content control — hujjat ichidagi chegaralangan, sarlavha (yorliq) qo'yish mumkin bo'lgan soha; u ma'lum turdagi mazmun (sana, ro'yxat, form | https://learn.microsoft.com/en-us/office/vba/word/concepts/working-with-word/working-with-content-controls |
| Developer tabi va content control'lar (boshqaruv elementlari) | Content control turlari (Types of content controls) | Word bir necha turdagi content control'ni taklif qiladi; har biri VBA da `WdContentControlType` sanab o'tilgan qiymati bilan ifodalanadi. | https://learn.microsoft.com/en-us/office/vba/api/word.wdcontentcontroltype |
| Developer tabi va content control'lar (boshqaruv elementlari) | Content control xossalari: Title, Tag, placeholder matn, Temporary (Content Control Properties) | Har bir content control'ning umumiy xossalari bor: foydalanuvchiga ko'rinadigan sarlavha (Title), faqat dastur uchun mo'ljallangan yashirin  | https://learn.microsoft.com/en-us/office/vba/word/concepts/working-with-word/working-with-content-controls |
| Developer tabi va content control'lar (boshqaruv elementlari) | Content control'ni qulflash va hujjat qismlarini himoyalash (Locking content controls, Group) | Content control'ni ikki xil qulflash mumkin: (1) control'ning o'zini o'chirishni taqiqlash, (2) ichidagi mazmunni tahrirlashni taqiqlash | https://learn.microsoft.com/en-us/office/vba/word/concepts/objects-properties-methods/change-the-editability-of-a-content-control |
| Developer tabi va content control'lar (boshqaruv elementlari) | Content control'ni ma'lumotga bog'lash (XML mapping, custom XML parts) | Content control mazmunini hujjat ichiga joylangan XML bo'lagi (custom XML part) tuguniga bog'lash mumkin | https://learn.microsoft.com/en-us/visualstudio/vsto/content-controls |
| Developer tabi va content control'lar (boshqaruv elementlari) | Content control'larning VBA obyekt modeli (ContentControl, ContentControls, ContentControlListEntry) | Word obyekt modelida content control'lar bilan ishlash uchun to'rtta obyekt bor: `ContentControl` (bitta control), `ContentControls` (kollek | https://learn.microsoft.com/en-us/office/vba/api/word.contentcontrol |
| Developer tabi va content control'lar (boshqaruv elementlari) | To'ldiriladigan forma yaratish va himoyalash (Fillable form, Restrict Editing → Filling in forms) | To'ldiriladigan forma — shablon yoki hujjatga content control'lar (yoki eski forma maydonlari) qo'yib, foydalanuvchi faqat shu maydonlarni t | https://learn.microsoft.com/en-us/office/vba/api/word.document.protect |
| Developer tabi va content control'lar (boshqaruv elementlari) | Eski forma maydonlari (Legacy form fields: FormField) | Content control'lardan oldingi avlod forma elementlari: matn maydoni, belgilash katagi va ochiluvchi ro'yxat | https://learn.microsoft.com/en-us/office/vba/api/word.formfield |
| Developer tabi va content control'lar (boshqaruv elementlari) | ActiveX boshqaruv elementlari (ActiveX controls) | ActiveX control'lar (tugma, matn qutisi, spin-tugma va h.k.) hujjatning o'ziga qo'yilib, hodisalariga VBA kodi yoziladi | https://learn.microsoft.com/en-us/office/vba/word/concepts/objects-properties-methods/using-activex-controls-on-word-documents |
| Makroslar | Makros yozib olish (Record Macro) | Record Macro siz bajargan amallarni avtomatik VBA kodiga aylantiradi | https://learn.microsoft.com/en-us/office/vba/word/concepts/miscellaneous/recording-a-macro-to-generate-code |
| Makroslar | Makrosni ishga tushirish, tahrirlash va o'chirish (Macros dialog: Run, Edit, Delete) | Macros dialogi joriy hujjat yoki shablonlardan foydalanish mumkin bo'lgan barcha makroslar (VBA protseduralari) ro'yxatini ko'rsatadi va ula | https://learn.microsoft.com/en-us/office/vba/library-reference/concepts/getting-started-with-vba-in-office |
| Makroslar | Makrosni qayerda saqlash: Normal.dotm, hujjat, shablon; .docm va .dotm (Where macros are stored) | Makros uch joydan birida saqlanadi: Normal shabloni (barcha hujjatlar uchun), boshqa shablon (shu shablonga asoslangan hujjatlar uchun) yoki | https://learn.microsoft.com/en-us/office/vba/library-reference/concepts/getting-started-with-vba-in-office |
| Makroslar | Visual Basic Editor (VBE) | Visual Basic Editor — VBA kodini yozish, tahrirlash va sozlash (debug) muhiti | https://learn.microsoft.com/en-us/office/vba/library-reference/concepts/getting-started-with-vba-in-office |
| Makroslar | Yozib olingan makrosni takomillashtirish (Revising recorded macros) | Yozuvchi hosil qilgan kod ishlaydi, lekin ortiqcha va mo'rt bo'ladi | https://learn.microsoft.com/en-us/office/vba/word/concepts/customizing-word/revising-recorded-visual-basic-macros |
| Makroslar | Word buyrug'ini makros bilan almashtirish (Modifying a Word command) | Word ning deyarli har bir ichki buyrug'ini shu nomdagi makros yozib o'zgartirish mumkin | https://learn.microsoft.com/en-us/office/vba/word/concepts/miscellaneous/modifying-a-word-command |
| Makroslar | Makros xavfsizligi sozlamalari (Macro Settings, Trust Center) | Trust Center dagi Macro Settings ishonchli joyda bo'lmagan hujjatlardagi makroslar bilan nima qilinishini belgilaydi | https://learn.microsoft.com/en-us/office/troubleshoot/word/save-changes-to-global-template |
| Makroslar | Internetdan kelgan fayllarda makroslarning bloklanishi (Macros from the internet are blocked by default) | VBA makroslari zararli dasturlarni tarqatishning keng tarqalgan yo'li bo'lgani uchun Office sukut bo'yicha internetdan kelgan fayllardagi ma | https://learn.microsoft.com/en-us/microsoft-365-apps/security/internet-macros-blocked |
| Makroslar | Ishonchli joylar va ishonchli nashriyotchilar (Trusted Locations, Trusted Publishers) | Trusted Location — ichidagi fayllar xavfsiz deb hisoblanadigan papka: bunday fayllar tahdid tekshiruvlaridan, File Block sozlamalaridan o'tk | https://learn.microsoft.com/en-us/microsoft-365-apps/security/trusted-locations |
| Word obyekt modeli (VBA) | Document obyekti va Documents to'plami (Document object) | Document — ochiq Word hujjati; Documents to'plamida hozir ochiq barcha hujjatlar bor | https://learn.microsoft.com/en-us/office/vba/api/word.document |
| Word obyekt modeli (VBA) | Yangi hujjat yaratish: Documents.Add (Documents.Add method) | Bo'sh yangi hujjat qo'shadi va Document obyektini qaytaradi; shablonga asoslash yoki shablonning o'zini ochish mumkin. | https://learn.microsoft.com/en-us/office/vba/api/word.documents.add |
| Word obyekt modeli (VBA) | Mavjud hujjatni ochish: Documents.Open (Documents.Open method) | Ko'rsatilgan faylni ochib Documents to'plamiga qo'shadi va Document qaytaradi. | https://learn.microsoft.com/en-us/office/vba/api/word.documents.open |
| Word obyekt modeli (VBA) | Range obyekti (Range object) | Hujjatning uzluksiz bo'lagi — boshlanish va tugash belgi o'rni bilan aniqlanadi | https://learn.microsoft.com/en-us/office/vba/api/word.range |
| Word obyekt modeli (VBA) | Selection obyekti (Selection object) | Oynadagi joriy tanlov yoki hech narsa tanlanmagan bo'lsa — kursor (insertion point) | https://learn.microsoft.com/en-us/office/vba/api/word.selection |
| Word obyekt modeli (VBA) | Kodda qidirish va almashtirish (Find and Replacement objects) | Find obyekti Selection yoki Range'dan olinadi | https://learn.microsoft.com/en-us/office/vba/word/concepts/customizing-word/finding-and-replacing-text-or-formatting |
| Word obyekt modeli (VBA) | Jadval obyekti (Table object) | Bitta jadval; Tables to'plami tanlov, Range yoki hujjatdagi jadvallarni o'z ichiga oladi. | https://learn.microsoft.com/en-us/office/vba/api/word.table |
| Word obyekt modeli (VBA) | Hujjatni VBA bilan himoyalash (Document.Protect) | Hujjatni ruxsatsiz o'zgartirishdan himoyalaydi; himoya turi WdProtectionType bilan beriladi (masalan, faqat forma maydonlari uchun wdAllowOn | https://learn.microsoft.com/en-us/office/vba/api/word.document.protect |
| Shablonlar | Shablon yaratish va ishlatish (Create a template) | Tez-tez kerak bo'ladigan hujjat turini (oylik hisobot, kompaniya logotipli taqdimot) shablon sifatida saqlab, har safar noldan boshlamaslik. | https://support.microsoft.com/en-us/word/create-a-template |
| Hujjatni saqlash va yopish (VBA) | Hujjatni kod bilan saqlash: Document.SaveAs2 | Argumentlar (FileName, FileFormat, Password, WritePassword...), RTF/TXT/parol misollari | https://learn.microsoft.com/en-us/office/vba/api/word.saveas2 |
| Hujjatni saqlash va yopish (VBA) | Hujjatni kod bilan saqlash, yopish va faollashtirish (Save, Close, Activate) | Save/Close/Activate, ochiqligini tekshirish, ActiveDocument | https://learn.microsoft.com/en-us/office/vba/word/Concepts/Working-with-Word/working-with-document-objects |

## MANBALAR
| URL | Sahifa nomi | Ko'rilgan sana |
|---|---|---|
| https://learn.microsoft.com/en-us/office/vba/library-reference/concepts/getting-started-with-vba-in-office | getting started with vba in office | 2026-12-12 |
| https://learn.microsoft.com/en-us/visualstudio/vsto/how-to-show-the-developer-tab-on-the-ribbon | how to show the developer tab on the ribbon | 2026-12-12 |
| https://learn.microsoft.com/en-us/office/troubleshoot/word/save-changes-to-global-template | save changes to global template | 2026-12-12 |
| https://learn.microsoft.com/en-us/office/vba/word/concepts/working-with-word/working-with-content-controls | working with content controls | 2026-12-12 |
| https://learn.microsoft.com/en-us/visualstudio/vsto/content-controls | content controls | 2026-12-12 |
| https://learn.microsoft.com/en-us/office/vba/api/word.contentcontrols.add | word.contentcontrols.add | 2026-12-12 |
| https://learn.microsoft.com/en-us/office/vba/api/word.wdcontentcontroltype | word.wdcontentcontroltype | 2026-12-12 |
| https://learn.microsoft.com/en-us/office/vba/api/word.contentcontrol.repeatingsectionitems | word.contentcontrol.repeatingsectionitems | 2026-12-12 |
| https://learn.microsoft.com/en-us/office/vba/api/word.contentcontrol | word.contentcontrol | 2026-12-12 |
| https://learn.microsoft.com/en-us/office/vba/api/word.contentcontrol.tag | word.contentcontrol.tag | 2026-12-12 |
| https://learn.microsoft.com/en-us/office/vba/api/word.contentcontrol.temporary | word.contentcontrol.temporary | 2026-12-12 |
| https://learn.microsoft.com/en-us/office/vba/api/word.contentcontrol.lockcontents | word.contentcontrol.lockcontents | 2026-12-12 |
| https://learn.microsoft.com/en-us/office/vba/api/word.contentcontrol.lockcontentcontrol | word.contentcontrol.lockcontentcontrol | 2026-12-12 |
| https://learn.microsoft.com/en-us/office/vba/word/concepts/objects-properties-methods/change-the-editability-of-a-content-control | change the editability of a content control | 2026-12-12 |
| https://learn.microsoft.com/en-us/office/vba/word/concepts/objects-properties-methods/bind-a-content-control-to-a-node-in-the-data-store | bind a content control to a node in the data store | 2026-12-12 |
| https://learn.microsoft.com/en-us/office/vba/api/word.document | word.document | 2026-12-12 |
| https://learn.microsoft.com/en-us/office/vba/api/word.document.protect | word.document.protect | 2026-12-12 |
| https://learn.microsoft.com/en-us/office/vba/api/word.wdprotectiontype | word.wdprotectiontype | 2026-12-12 |
| https://learn.microsoft.com/en-us/office/vba/api/word.formfield | word.formfield | 2026-12-12 |
| https://learn.microsoft.com/en-us/office/vba/api/word.formfields | word.formfields | 2026-12-12 |
| https://learn.microsoft.com/en-us/office/vba/word/concepts/objects-properties-methods/using-activex-controls-on-word-documents | using activex controls on word documents | 2026-12-12 |
| https://learn.microsoft.com/en-us/office/vba/word/concepts/objects-properties-methods/using-activex-controls-on-a-document-word | using activex controls on a document word | 2026-12-12 |
| https://learn.microsoft.com/en-us/office/vba/word/concepts/miscellaneous/recording-a-macro-to-generate-code | recording a macro to generate code | 2026-12-12 |
| https://learn.microsoft.com/en-us/office/vba/word/concepts/customizing-word/revising-recorded-visual-basic-macros | revising recorded visual basic macros | 2026-12-12 |
| https://learn.microsoft.com/en-us/office/vba/word/concepts/miscellaneous/modifying-a-word-command | modifying a word command | 2026-12-12 |
| https://learn.microsoft.com/en-us/office/vba/api/word.application.run | word.application.run | 2026-12-12 |
| https://learn.microsoft.com/en-us/office/vba/api/word.wdsaveformat | word.wdsaveformat | 2026-12-12 |
| https://learn.microsoft.com/en-us/office/vba/word/concepts/customizing-word/auto-macros | auto macros | 2026-12-12 |
| https://learn.microsoft.com/en-us/office/troubleshoot/word/reset-options-and-settings-in-word | reset options and settings in word | 2026-12-12 |
| https://learn.microsoft.com/en-us/office/vba/word/concepts/objects-properties-methods/using-events-with-the-document-object | using events with the document object | 2026-12-12 |
| https://learn.microsoft.com/en-us/office/vba/word/concepts/working-with-word/working-with-range-objects | working with range objects | 2026-12-12 |
| https://learn.microsoft.com/en-us/microsoft-365-apps/security/internet-macros-blocked | internet macros blocked | 2026-12-12 |
| https://learn.microsoft.com/en-us/microsoft-365-apps/security/trusted-locations | trusted locations | 2026-12-12 |
| https://learn.microsoft.com/en-us/office/vba/api/word.documents.add | word.documents.add | 2026-12-15 |
| https://learn.microsoft.com/en-us/office/vba/api/word.documents.open | word.documents.open | 2026-12-15 |
| https://learn.microsoft.com/en-us/office/vba/api/word.range | word.range | 2026-12-15 |
| https://learn.microsoft.com/en-us/office/vba/api/word.selection | word.selection | 2026-12-15 |
| https://learn.microsoft.com/en-us/office/vba/word/concepts/customizing-word/finding-and-replacing-text-or-formatting | finding and replacing text or formatting | 2026-12-15 |
| https://learn.microsoft.com/en-us/office/vba/api/word.find.text | word.find.text | 2026-12-15 |
| https://learn.microsoft.com/en-us/office/vba/api/word.table | word.table | 2026-12-15 |
| https://support.microsoft.com/en-us/word/create-a-template | create a template | 2026-12-15 |
| https://learn.microsoft.com/en-us/office/vba/api/word.saveas2 | Document.SaveAs2 method (Word) | 2026-12-15 |
| https://learn.microsoft.com/en-us/office/vba/word/Concepts/Working-with-Word/working-with-document-objects | Working with Document Objects | 2026-12-15 |

## OCHIQ SAVOLLAR
- Mavzu soni 30 (maqsad ≥30 bajarildi). Topilmagan/o'qilmagan: UserForm (VBA formalar), Word hodisalari (Application events), AutoNew/AutoOpen avtomakroslar, Building Blocks/Quick Parts — rasmiy sahifalari ochilmadi.
- SaveAs2 sahifasidagi Remarks (parol haqida) ochilgan matnda yo'q edi; Working with Document Objects sahifasi eski .doc misollari bilan.
- VBA sahifalarida "Applies to" versiya ma'lumoti ko'rsatilmagan.
- Documents.Add misoli eski .dot yo'lini ko'rsatadi; .dotx/.dotm bilan rasmiy misol topilmadi.
- Selection obyekti: izohli tanlovdagi o'zgarish haqida ogohlantirish bor; Range ni afzal ko'rish tavsiyasi bizning xulosamiz (rasmiy sahifa bunday demaydi).
- "Create a template" sahifasi katta (11278 belgi), faqat boshi o'qildi; macOS qismi o'qilmadi.
- Eski mavzularda (2026-12-12) ba'zi manba sanalari fayl bo'yicha taxminan belgilanadi.
