# Microsoft Word, 3-daraja (Ekspert): Fayl ichki tuzilishi, xavfsizlik, moslik, Copilot, muammolarni bartaraf etish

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

## REJA
| Modul | Mavzu | Qisqa tavsif | Manba |
|---|---|---|---|
| Bosh hujjat va ost-hujjatlar (Master document, Subdocuments) | Bosh hujjat va ost-hujjat tushunchasi (Master document and subdocuments) | Bosh hujjat (master document) — ichida alohida fayllarda saqlanadigan ost-hujjatlar (subdocuments) to'plamini birlashtirib turuvchi Word huj | https://learn.microsoft.com/en-us/office/vba/api/word.subdocuments |
| Bosh hujjat va ost-hujjatlar (Master document, Subdocuments) | Ost-hujjat yaratish va mavjud faylni qo'shish (Create / Insert subdocument) | Ost-hujjat ikki yo'l bilan paydo bo'ladi: (1) bosh hujjatdagi matn bo'lagidan yaratiladi (`AddFromRange`), (2) tayyor fayl bosh hujjatga ula | https://learn.microsoft.com/en-us/office/vba/api/word.subdocuments.addfromrange |
| Bosh hujjat va ost-hujjatlar (Master document, Subdocuments) | Ost-hujjatlarni yoyish, yig'ish, qulflash, bo'lish, birlashtirish, o'chirish (Expand, Collapse, Lock, Split, Merge, Delete) | Bosh hujjat ichidagi ost-hujjatlarni boshqarish amallari. | https://learn.microsoft.com/en-us/office/vba/api/word.subdocuments.expanded |
| Custom XML va XML mapping | Maxsus XML qismlari (Custom XML parts) | Hujjat ichiga joylangan ixtiyoriy XML ma'lumot "custom XML part" deb ataladi | https://learn.microsoft.com/en-us/office/vba/api/office.customxmlparts |
| Custom XML va XML mapping | Content control'ni XML tuguniga bog'lash (XML mapping) | XML mapping — content control ichidagi matn bilan hujjatning custom XML ma'lumot omboridagi XML element orasidagi bog'lanish | https://learn.microsoft.com/en-us/office/vba/api/word.xmlmapping |
| Custom XML va XML mapping | Content control turlari va takrorlanuvchi bo'lim (Content control types, Repeating section) | Word obyekt modelida content control turi `WdContentControlType` sanog'i bilan belgilanadi; ular orasida takrorlanuvchi bo'lim (repeating se | https://learn.microsoft.com/en-us/office/vba/api/word.wdcontentcontroltype |
| Custom XML va XML mapping | Custom XML markup olib tashlangani (Custom XML markup is no longer supported) | "Custom XML markup" (matn atrofida pushti teg nomlari bilan ko'rinadigan maxsus XML belgilash) — custom XML part'dan boshqa narsa | https://learn.microsoft.com/en-us/previous-versions/troubleshoot/microsoft-365/microsoft-365-apps/word/custom-xml-elements-not-supported |
| Open XML fayl tuzilishi | Open XML va OPC paketi (.docx — ZIP paket) | Open XML — matn hujjatlari, taqdimotlar va elektron jadvallar uchun ochiq standart; uni turli platformalardagi turli ilovalar erkin joriy qi | https://learn.microsoft.com/en-us/office/open-xml/about-the-open-xml-sdk |
| Open XML fayl tuzilishi | WordprocessingML paketidagi qismlar (Package parts) | Word hujjati paketi asosiy hujjat qismi va unga aloqa orqali ulangan ko'plab qo'shimcha qismlardan iborat | https://learn.microsoft.com/en-us/office/open-xml/word/structure-of-a-wordprocessingml-document |
| Open XML fayl tuzilishi | WordprocessingML asosiy elementlari: document, body, p, r, t (Basic document structure) | WordprocessingML hujjatining asosiy tuzilishi `<document>` va `<body>` elementlari, ulardan keyin bir yoki bir nechta blok darajali element  | https://learn.microsoft.com/en-us/office/open-xml/word/structure-of-a-wordprocessingml-document |
| Open XML fayl tuzilishi | Jadval elementlari: tbl, tblPr, tblGrid, tr, tc (WordprocessingML tables) | Jadval — blok darajali mazmunning yana bir turi: qator va ustunlarga joylashgan abzaslar (va boshqa blok mazmun) to'plami | https://learn.microsoft.com/en-us/office/open-xml/word/working-with-wordprocessingml-tables |
| Open XML fayl tuzilishi | "Story" tushunchasi va minimal hujjat (Stories, minimum document) | WordprocessingML hujjati "story"lar — mazmun hududlari — atrofida tashkil etilgan | https://learn.microsoft.com/en-us/office/open-xml/word/structure-of-a-wordprocessingml-document |
| Open XML fayl tuzilishi | .docx ni ZIP sifatida ochib ko'rish (Exploring the .zip package) | Rasmiy hujjatda .docx faylni ZIP sifatida ko'rish usuli aniq aytilgan: kengaytmani `.docx` dan `.zip` ga o'zgartirish kifoya. | https://learn.microsoft.com/en-us/office/open-xml/word/structure-of-a-wordprocessingml-document |
| Open XML fayl tuzilishi | Yassi paket: Word XML Document (Flat OPC) | Faylni **Word XML Document** formatida saqlash butun Office Open XML paketini **bitta XML faylga "yassilab"** beradi | https://learn.microsoft.com/en-us/office/dev/add-ins/word/create-better-add-ins-for-word-with-office-open-xml |
| Open XML fayl tuzilishi | Hujjat xossalari qismlari: core, app, custom (docProps) | Hujjat xossalari paketda alohida qismlarda saqlanadi: asosiy (core) xossalar, ilova (extended/app) xossalari va maxsus (custom) xossalar. | https://learn.microsoft.com/en-us/office/dev/add-ins/word/create-better-add-ins-for-word-with-office-open-xml |
| Open XML fayl tuzilishi | Makrosli hujjat va vbaProject qismi (.docm, vbaProject part) | `.docm` kengaytmali hujjat ham aslida bir nechta qismdan iborat .zip fayl | https://learn.microsoft.com/en-us/office/open-xml/word/how-to-convert-a-word-processing-document-from-the-docm-to-the-docx-file-format |
| Open XML fayl tuzilishi | Open XML SDK | Open XML SDK for Office — Office Open XML File Formats spetsifikatsiyasiga mos hujjatlar bilan ishlash uchun **qat'iy tiplangan (strongly-ty | https://learn.microsoft.com/en-us/office/open-xml/open-xml-sdk |
| Open XML fayl tuzilishi | Belgilash mosligi (Markup Compatibility: mc:Ignorable, AlternateContent) | Markup compatibility — turli imkoniyatlar to'plamiga ega ilovalar yoki ilova versiyalari orasida hujjatning o'zaro ishlashini ta'minlash mex | https://learn.microsoft.com/en-us/office/open-xml/general/introduction-to-markup-compatibility |
| Standartlar — ECMA-376 va ISO/IEC 29500 | ECMA-376 standarti: nashrlar va qismlar (ECMA-376 Office Open XML File Formats) | ECMA-376 — Office Open XML lug'atlari (vocabularies), hujjat ifodalanishi va qadoqlanishini belgilovchi standart; shuningdek Office Open XML | https://ecma-international.org/publications-and-standards/standards/ecma-376/ |
| Standartlar — ECMA-376 va ISO/IEC 29500 | ISO/IEC 29500: Strict va Transitional (ISO/IEC 29500 Office Open XML File Formats) | ISO/IEC 29500 — "Office Open XML File Formats" xalqaro standarti (ISO/IEC JTC 1/SC 34) | https://www.iso.org/standard/61750.html |
| Standartlar — ECMA-376 va ISO/IEC 29500 | Word'dagi saqlash formatlari: Strict Open XML, ODF, PDF va b. (Save formats) | Word hujjatni ko'plab formatlarda saqlay oladi; ular orasida "Strict Open XML Document" va OpenDocument Text (.odt) ham bor | https://learn.microsoft.com/en-us/office/vba/api/word.wdsaveformat |
| Tiklash va buzilgan fayllar | Hujjatni tiklash paneli (Document Recovery) | Word kutilmaganda yopilsa (saqlanmagan o'zgarishlar bilan), keyingi ochilishda Document Recovery paneli avtomatik chiqib, faylni qaytarishga | https://support.microsoft.com/en-us/word/recover-your-word-files-and-documents |
| Tiklash va buzilgan fayllar | Saqlanmagan yoki oldingi versiyani tiklash (Recover unsaved / earlier version) | AutoRecover yoqilgan bo'lsa, ishlayotganda fayl versiyalari avtomatik saqlanadi | https://support.microsoft.com/en-us/office/collab-files/recover-an-earlier-version-of-an-office-file |
| Tiklash va buzilgan fayllar | Buzilgan faylni ochish: Open and Repair | Fayl shunday shikastlanganki, Word uni odatiy usulda ocha olmasa, Open and Repair buyrug'i uni qutqarishi mumkin. | https://support.microsoft.com/en-us/word/open-a-document-after-a-file-corruption-error |
| Open XML SDK — amaliy namunalar | Open XML SDK: hujjatni ochish va "using" qoidasi (WordprocessingDocument.Open) | Open XML SDK'da mavjud Word faylini kod orqali tahrirlash uchun `WordprocessingDocument` sinfi ochiladi; `using` bloki obyektni avtomatik sa | https://learn.microsoft.com/en-us/office/open-xml/word/how-to-insert-a-comment-into-a-word-processing-document |
| Open XML SDK — amaliy namunalar | Open XML orqali izoh qo'shish (Insert a comment) | Birinchi abzasga izoh (comment) biriktirish: izoh Comments qismida saqlanadi, matnda esa diapazon belgilari va havola bo'ladi. | https://learn.microsoft.com/en-us/office/open-xml/word/how-to-insert-a-comment-into-a-word-processing-document |
| Open XML SDK — amaliy namunalar | Open XML orqali barcha tahrirlarni qabul qilish (Accept all revisions) | Kuzatilgan o'zgarishlar (track changes) hujjatda alohida saqlanadi: ularni qabul qilish — o'chirishlarni olib tashlab, qo'shilgan matnni odd | https://learn.microsoft.com/en-us/office/open-xml/word/how-to-accept-all-revisions-in-a-word-processing-document |
| Himoya, ruxsatlar va xavfsiz ochish | Himoyalangan ko'rinish (Protected View) | Nega Protected View'da ochiladi, chiqish, Trust Center sozlamalari | https://support.microsoft.com/en-us/office/collab-files/what-is-protected-view |
| Himoya, ruxsatlar va xavfsiz ochish | Hujjatni faqat o'qish qilish va cheklash (Read only) | Always open Read-Only, Restrict Editing, Web | https://support.microsoft.com/en-us/office/make-a-document-read-only-in-word-5c25909c-46d9-4eb0-9d1f-d072a560e340 |
| Himoya, ruxsatlar va xavfsiz ochish | Ruxsatlarni boshqarish (IRM) | Restricted Access, Read/Change/Full Control, muddat | https://support.microsoft.com/en-us/word/restrict-access-to-documents-with-information-rights-management-in-word |

## MANBALAR
| URL | Sahifa nomi | Ko'rilgan sana |
|---|---|---|
| https://learn.microsoft.com/en-us/office/vba/api/word.subdocuments | word.subdocuments | 2026-12-12 |
| https://learn.microsoft.com/en-us/office/vba/api/word.subdocument | word.subdocument | 2026-12-12 |
| https://learn.microsoft.com/en-us/previous-versions/troubleshoot/microsoft-365/microsoft-365-apps/word/operating-parameter-limitation | operating parameter limitation | 2026-12-12 |
| https://learn.microsoft.com/en-us/office/open-xml/word/structure-of-a-wordprocessingml-document | structure of a wordprocessingml document | 2026-12-12 |
| https://learn.microsoft.com/en-us/office/vba/api/word.subdocuments.addfromrange | word.subdocuments.addfromrange | 2026-12-12 |
| https://learn.microsoft.com/en-us/office/vba/api/word.subdocuments.addfromfile | word.subdocuments.addfromfile | 2026-12-12 |
| https://learn.microsoft.com/en-us/office/vba/api/word.subdocuments.expanded | word.subdocuments.expanded | 2026-12-12 |
| https://learn.microsoft.com/en-us/office/vba/api/word.subdocument.locked | word.subdocument.locked | 2026-12-12 |
| https://learn.microsoft.com/en-us/office/vba/api/word.subdocument.split | word.subdocument.split | 2026-12-12 |
| https://learn.microsoft.com/en-us/office/vba/api/word.subdocuments.merge | word.subdocuments.merge | 2026-12-12 |
| https://learn.microsoft.com/en-us/office/vba/api/word.subdocument.delete | word.subdocument.delete | 2026-12-12 |
| https://learn.microsoft.com/en-us/office/vba/api/office.customxmlparts | office.customxmlparts | 2026-12-12 |
| https://learn.microsoft.com/en-us/office/vba/api/office.customxmlpart | office.customxmlpart | 2026-12-12 |
| https://learn.microsoft.com/en-us/visualstudio/vsto/custom-xml-parts-overview | custom xml parts overview | 2026-12-12 |
| https://learn.microsoft.com/en-us/dotnet/api/documentformat.openxml.packaging.maindocumentpart | documentformat.openxml.packaging.maindocumentpart | 2026-12-12 |
| https://learn.microsoft.com/en-us/office/vba/api/word.xmlmapping | word.xmlmapping | 2026-12-12 |
| https://learn.microsoft.com/en-us/office/vba/api/word.xmlmapping.setmapping | word.xmlmapping.setmapping | 2026-12-12 |
| https://learn.microsoft.com/en-us/visualstudio/vsto/content-controls | content controls | 2026-12-12 |
| https://learn.microsoft.com/en-us/visualstudio/vsto/walkthrough-binding-content-controls-to-custom-xml-parts | walkthrough binding content controls to custom xml parts | 2026-12-12 |
| https://learn.microsoft.com/en-us/office/vba/api/word.wdcontentcontroltype | word.wdcontentcontroltype | 2026-12-12 |
| https://learn.microsoft.com/en-us/office/vba/api/word.repeatingsectionitem | word.repeatingsectionitem | 2026-12-12 |
| https://learn.microsoft.com/en-us/previous-versions/troubleshoot/microsoft-365/microsoft-365-apps/word/custom-xml-elements-not-supported | custom xml elements not supported | 2026-12-12 |
| https://learn.microsoft.com/en-us/office/open-xml/about-the-open-xml-sdk | about the open xml sdk | 2026-12-12 |
| https://learn.microsoft.com/en-us/office/dev/add-ins/word/create-better-add-ins-for-word-with-office-open-xml | create better add ins for word with office open xml | 2026-12-12 |
| https://learn.microsoft.com/en-us/dotnet/api/documentformat.openxml.packaging.wordprocessingdocument | documentformat.openxml.packaging.wordprocessingdocument | 2026-12-12 |
| https://learn.microsoft.com/en-us/office/open-xml/word/working-with-paragraphs | working with paragraphs | 2026-12-12 |
| https://learn.microsoft.com/en-us/office/open-xml/word/working-with-runs | working with runs | 2026-12-12 |
| https://learn.microsoft.com/en-us/office/open-xml/word/how-to-change-the-print-orientation-of-a-word-processing-document | how to change the print orientation of a word processing document | 2026-12-12 |
| https://learn.microsoft.com/en-us/office/open-xml/word/working-with-wordprocessingml-tables | working with wordprocessingml tables | 2026-12-12 |
| https://learn.microsoft.com/en-us/previous-versions/troubleshoot/microsoft-365/microsoft-365-apps/word/file-larger-than-512-megabytes | file larger than 512 megabytes | 2026-12-12 |
| https://learn.microsoft.com/en-us/office/vba/api/word.wdsaveformat | word.wdsaveformat | 2026-12-12 |
| https://learn.microsoft.com/en-us/previous-versions/office/office-2013-resource-kit/cc179230(v=office.15) | cc179230(v=office.15) | 2026-12-15 |
| https://learn.microsoft.com/en-us/office/open-xml/word/how-to-set-a-custom-property-in-a-word-processing-document | how to set a custom property in a word processing document | 2026-12-12 |
| https://learn.microsoft.com/en-us/office/open-xml/word/how-to-retrieve-application-property-values-from-a-word-processing-document | how to retrieve application property values from a word processing document | 2026-12-12 |
| https://learn.microsoft.com/en-us/office/open-xml/word/how-to-convert-a-word-processing-document-from-the-docm-to-the-docx-file-format | how to convert a word processing document from the docm to the docx file format | 2026-12-12 |
| https://learn.microsoft.com/en-us/office/open-xml/open-xml-sdk | open xml sdk | 2026-12-12 |
| https://learn.microsoft.com/en-us/office/open-xml/word/how-to-validate-a-word-processing-document | how to validate a word processing document | 2026-12-12 |
| https://learn.microsoft.com/en-us/office/open-xml/what-s-new-in-the-open-xml-sdk | what s new in the open xml sdk | 2026-12-12 |
| https://learn.microsoft.com/en-us/office/open-xml/general/introduction-to-markup-compatibility | introduction to markup compatibility | 2026-12-12 |
| https://learn.microsoft.com/en-us/previous-versions/troubleshoot/microsoft-365/microsoft-365-apps/word/end-tag-error-when-open-docx | end tag error when open docx | 2026-12-12 |
| https://ecma-international.org/publications-and-standards/standards/ecma-376/ | ecma 376 | 2026-12-12 |
| https://www.iso.org/standard/61750.html | 61750.html | 2026-12-12 |
| https://www.iso.org/standard/71691.html | 71691.html | 2026-12-12 |
| https://www.iso.org/standard/85626.html | 85626.html | 2026-12-12 |
| https://learn.microsoft.com/en-us/purview/sensitivity-labels-office-apps | sensitivity labels office apps | 2026-12-12 |
| https://support.microsoft.com/en-us/word/recover-your-word-files-and-documents | recover your word files and documents | 2026-12-15 |
| https://support.microsoft.com/en-us/office/collab-files/recover-an-earlier-version-of-an-office-file | recover an earlier version of an office file | 2026-12-15 |
| https://support.microsoft.com/en-us/word/open-a-document-after-a-file-corruption-error | open a document after a file corruption error | 2026-12-15 |
| https://learn.microsoft.com/en-us/office/open-xml/word/how-to-insert-a-comment-into-a-word-processing-document | how to insert a comment into a word processing document | 2026-12-15 |
| https://learn.microsoft.com/en-us/office/open-xml/word/how-to-accept-all-revisions-in-a-word-processing-document | how to accept all revisions in a word processing document | 2026-12-15 |
| https://support.microsoft.com/en-us/office/collab-files/what-is-protected-view | What is Protected View? | 2026-12-15 |
| https://support.microsoft.com/en-us/office/make-a-document-read-only-in-word-5c25909c-46d9-4eb0-9d1f-d072a560e340 | Make a document read only in Word | 2026-12-15 |
| https://support.microsoft.com/en-us/word/restrict-access-to-documents-with-information-rights-management-in-word | Restrict access to documents with IRM in Word | 2026-12-15 |

## OCHIQ SAVOLLAR
- Mavzu soni 30 (maqsad ≥30 bajarildi). Topilmagan: parol bilan shifrlash (Encrypt with password), Mark as Final alohida sahifasi, Document Inspector (e4 da qamrab olingan) — c3 uchun alohida sahifa chiqmadi.
- Protected View va IRM sahifalarining ayrim bo'limlari (Mac/iOS/Android, add-in'lar, bulutdagi shriftlar) o'qilmadi.
- "Recover an earlier version of a Word file", "How Word creates and recovers AutoRecover files" (kb) sahifalari ochilmadi; .asd fayllari va AutoRecover intervali (Mac 10 daqiqa) faqat qidiruv xulosasi, ochiq sahifada tasdiqlanmadi.
- Open XML SDK namunalari (izoh qo'shish, tahrirlarni qabul qilish) to'liq kod bilan o'qilmadi; sarlavhalar/kolontitul/uslublar qismlari (styles.xml, header/footer) uchun alohida how-to sahifalar topilmadi (faqat ildiz elementlari hdr/ftr qidiruv xulosasida).
- Eski mavzularning sanalari taxminiy (fayl bo'yicha 2026-12-12).
