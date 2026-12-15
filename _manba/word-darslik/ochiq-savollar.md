# Ochiq savollar

Topilmagan, ziddiyatli yoki foydalanuvchi hal qilishi kerak bo'lgan narsalar (qismlar bo'yicha).

## Qism A1 (a1-interfeys-fayllar)

- **"File format reference for Word, Excel, and PowerPoint" (learn.microsoft.com)** — `https://learn.microsoft.com/en-us/office/compatibility/office-file-format-reference` va eski `deployoffice/compat/...` manzillari 2026-12-12 da Office hujjatlari bosh sahifasiga yo'naltirildi; "XML file name extension reference for Office" ham shunday. Windows'dagi Word uchun to'liq format ro'yxati (xususan .xps, .odt, .wps, "Strict Open XML Document" kabi turlar tavsifi) rasmiy jadvaldan tasdiqlanmadi. Fayldagi to'liq jadval Word for Mac sahifasidan.
- **Word nashrlarining rasmiy taqqoslovi** (Microsoft 365 vs Word 2024/2021/2019, litsenziya, tizim talablari) — alohida sahifa ochilmadi; ro'yxat "Applies To" bo'limlaridan yig'ilgan.
- **"PDF Reflow" atamasi** — o'qilgan support sahifalarida uchramadi; funksiya "Opening PDFs in Word" sifatida tasvirlangan.
- **AutoRecover'ni yoqish va oraliqni sozlash** (File → Options → Save) — "Help protect your files in case of a crash" va "Word Options (Save)" sahifalari ochilmadi.
- **"Recover your Word files and documents"** va **"Should I save recovered Word documents"** sahifalari ochilmadi. "Recover files in Office for Mac" ham ochilmadi.
- **Focus rejimi va Immersive Reader** — alohida sahifalari ochilmadi (qidiruv natijasida Focus uchun Alt+W, O yorlig'i tilga olingan, lekin sahifaning o'zida tekshirilmadi). **Web Layout, Draft, Outline** ko'rinishlarining tavsifi bo'yicha desktop uchun alohida sahifa topilmadi ("Use Word views…" sahifasi faqat mobil ilovalarga tegishli chiqdi).
- **Holat satrini (status bar) moslashtirish**, so'zlar soni ("Show word count" sahifasi) — ochilmadi.
- **Oynani bo'lish (Split), Switch Windows, New Window, Arrange All** — Windows uchun sahifa topilmadi; Mac sahifasi ("View two parts of a document at the same time in Word for Mac") Word bosh sahifasiga yo'naltirildi.
- **Ulashish ruxsatlari** (Can edit / Can review / Can view / Can't download), havola sozlamalari, "Share and collaborate with Word for the web", "Coauthor documents anywhere" — ochilmadi; "Share a document" sahifasida ruxsat turlari sanalmagan.
- **Shablonlar**: "Create a template", "Save a Word document as a template", File → New → Personal, Microsoft Create shablonlari — ochilmadi; faylda faqat shablondan hujjat yaratish yoritilgan.
- **Compatibility Mode'dan chiqish (Convert)** qadamlari — faqat "Basic tasks" dagi umumiy eslatma bor.
- **Mac'dagi Quick Access Toolbar** ("Customize the Quick Action toolbar in Word for Mac") — ochilmadi.
- **Hujjat xossalari Mac va Web'da** — tekshirilmadi (qidiruv natijasida webda mumkin emasligi aytilgan, sahifa ochilmadi).
- **Ziddiyat (Word for the web):** support'dagi eski "Word Web App" sahifasi chizg'ich yo'q, .odt faqat SharePoint'da, grammatika tekshiruvi yo'q, masshtab faqat brauzer orqali deydi; learn.microsoft.com service description (2025-04-17) esa Ruler, .odt ko'rish/tahrirlash, Editor va Zoom mavjud deydi. "Show the ruler" sahifasi ham Web uchun View → Ruler beradi.
- **Mac klaviatura yorliqlari:** "Keyboard shortcuts in Word" jadvalida ⌘ belgisi rasm sifatida berilgani uchun matndan faqat "+S", "+W", "+F", "+Option+R" ko'rinishida o'qildi va ⌘ (Cmd) deb talqin qilindi (zoom qatorlarida "Cmd" matn bilan yozilgan). Mac'da yangi hujjat (⌘+N) va ochish (⌘+O) yorliqlari jadvaldan alohida tasdiqlanmadi.
- **"Recover your Microsoft 365 files"** sahifasining "Applies To" ro'yxatida Word yo'q (Excel, PowerPoint) — Document Recovery paneli tavsifi Word'ga to'liq tegishliligi alohida tasdiqlanmadi.

## Qism A2 (a2-matn-formatlash-sahifa)

- Mavzu soni 20 (maqsad ≥30): fon rangi/sahifa chegarasi, suv belgisi (watermark), muqova sahifasi (cover page), imlo/grammatika (Editor), shrift (Font dialog), tema, AutoCorrect, Undo/Redo, Format Painter, chop etish — sahifalari bu sessiyada o'qilmadi. Qidiruvda watermark, cover page, clear formatting, print preview, AutoCorrect, undo/redo uchun mos sahifa topilmadi.
- Matn oldingi mavzularda (Paste Options, Paste Special, Show/Hide) Mac yorliqlari ko'rsatilmagan.
- Find and Replace: wildcard va maxsus belgilar jadvali o'qilmadi; Windows'da Ctrl+H aniq tasdiqlanmadi (sahifada "CONTROL + H" web/Mac bo'limida).
- Paragraph indents: Ctrl+M / Ctrl+Shift+M qidiruv natijasida eslatilgan, lekin ochilgan sahifada tasdiqlanmadi.
- Sahifa raqamlari: birinchi sahifani yashirish va bo'limlar bo'yicha raqamlash sahifasi ochilmadi.
- Hoshiyalar: mirror/gutter tafsilotlari qisqa sahifada yo'q.
- (2026-12-15, 3-tur) a2 ga 12 mavzu qo'shildi (jami 32). Hali o'qilmagan: Font dialogi (Ctrl+D tafsilotlari), Undo/Redo, Print preview, Print background colors sahifasi, odd/even kolontitul, sahifa raqamini keyin boshlash.
- Mac yorlig'i "⌘ + D" Font dialogi uchun sahifa matnida tugma nomi tushib qolgan holda berilgan; tasdiqlanmagan.

## Qism A3 (a3-jadval-rasm-obyektlar)

- **Quick Tables (tayyor jadvallar):** `draw table word quick tables` so'rovi bilan qidirildi; alohida rasmiy sahifa chiqmadi (natijada faqat "Use Quick Parts and AutoText" sahifasi ko'rindi, u o'qilmadi). Insert → Table → Quick Tables qadamlari tasdiqlanmagan.
- **Table Styles galereyasi (Windows):** `format a table word table styles` qidirildi; Windows uchun alohida sahifa topilmadi. Tasdiqlangan yagona ma'lumot — Mac sahifasidagi "Table Design tabida ranglar, jadval uslublari, chegaralar" jumlasi. Table Style Options (Header Row, Banded Rows va h.k.) tasdiqlanmagan.
- **Jadval chegaralari (Borders, Border Painter):** `add or remove borders table word shading`, `add a border to a table word` qidirildi; faqat "Add a border to a table in Office for Mac" va "Remove borders from a table in Word for Mac" chiqdi (o'qilmadi). Windows uchun qadamlar tasdiqlanmagan; faqat Table Properties → Borders and Shading tugmasi mavjudligi ma'lum.
- **Katakda matnni tekislash va matn yo'nalishi (Table Layout → Alignment: 9 ta tekislash tugmasi, Text Direction):** `align text in table cell word text direction` qidirildi; jadvalga oid sahifa topilmadi (faqat shakl/text box sahifasi). Tasdiqlangani: Table Properties → Cell → Vertical alignment (Top/Center/Bottom) va Cell Margins.
- **Draw Table (Windows) tafsilotlari va Eraser:** Windows sahifasida faqat "Insert → Table → Draw Table" yo'li bor; qalam/o'chirg'ich qadamlari faqat Mac sahifasida tasvirlangan.
- **Insert → Table → Excel Spreadsheet:** `insert excel spreadsheet into word` qidirildi; aynan shu buyruq haqida sahifa topilmadi. O'rniga Insert → Object (Create New / Create from File) yoritildi. "Copy from Excel to another Office program" va "Linked objects and embedded objects" sahifalari topildi, lekin o'qilmadi.
- **Qatorning sahifalar orasida bo'linishiga ruxsat (Allow row to break across pages):** `keep table row from breaking across pages word` qidirildi; alohida sahifa topilmadi. Table Properties sahifasida faqat "Row → Options: qatorlarni sahifalar orasida bo'lish va sarlavha qatori variantlari" deyilgan, katak nomi aniq keltirilmagan.
- **Jadvallarni birlashtirish (merge two tables), ichma-ich jadval (nested table), jadvalda gridlines sahifasi:** qidirildi (`nested table word`, `table gridlines show hide word`); Word'ga oid alohida sahifa o'qilmadi. View Gridlines faqat "Merge or split cells" sahifasidagi maslahat asosida yozildi.
- **Artistic Effects:** `apply an artistic effect to a picture` qidirildi; aynan shu nomli sahifa natijalarda chiqmadi (faqat "Format Picture: Artistic Effects pane" chiqdi, o'qilmadi). Mavzu alohida yoritilmadi; faqat boshqa sahifalardagi eslatmalar (fon olib tashlangach yoki siqishdan keyin artistic effect qo'llash) kiritildi.
- **Picture Styles galereyasi (Windows), Picture Border, Picture Layout:** "Add or change an effect for a picture" sahifasining Windows bo'limida faqat Picture Effects tasvirlangan; galereyaning o'zi faqat Mac bo'limida (Quick Styles). "Add a border or another style to a picture" sahifasi topildi, lekin o'qilmadi.
- **Reset Picture & Size:** "Reset a picture" sahifasida faqat Reset Picture bor; o'lchamni ham tiklaydigan variant tilga olinmagan.
- **Compress Pictures: Resolution variantlari ro'yxati** (masalan, ppi qiymatlari bo'yicha variantlar nomi) sahifa matnida sanalmagan; faqat standart 220 ppi ekani aytilgan.
- **Wrap Text variantlarining har birining ta'rifi** (Square, Tight, Through, Top and Bottom, Behind Text, In Front of Text): o'qilgan sahifalarda variantlar nomi sanalgan, lekin har birining alohida izohi yo'q ("Text wrapping options" / "Layout options" sahifasiga havola berilgan — u ochilmadi).
- **Position galereyasidagi to'qqizta o'rin nomlari:** faqat "Top Left" misoli tasdiqlangan.
- **Bring Forward / Send Backward / Bring to Front / Send to Back (Windows lentasi, Arrange guruhi):** `bring forward send backward word` qidirildi; Word Windows uchun alohida sahifa topilmadi. Selection pane tugmalari va Mac'dagi Reorder asosida yozildi. "Bring in Front of Text / Send Behind Text" variantlari tasdiqlanmagan.
- **Ungroup (Word):** "Ungroup shapes, pictures, and other objects in Word" sahifasi qidiruvda ko'rindi, lekin o'qilmadi; Ungroup yo'li Selection pane sahifasidan olindi.
- **Shape Outline tafsilotlari (Weight, Dashes, Arrows menyulari)** faqat "Draw a line" sahifasidagi umumiy jumla asosida; "Change the colors in a text box or shape" va "Remove or change the border" sahifalari o'qilmadi.
- **Freeform shakl nuqtalarini tahrirlash (Edit Points):** sahifa yuklandi, lekin o'qilmadi.
- **Text box'larni bog'lash (Create Link) tafsilotlari va Break Link:** `link text boxes word` qidirildi; alohida sahifa topilmadi. Faqat "Add, copy, or remove a text box" sahifasidagi bitta jumla tasdiqlangan; ikkinchi qutini ko'rsatish qadami va uzish buyrug'i manbada to'liq yozilmagan.
- **SmartArt maketini almashtirish (Layouts galereyasi), Reset Graphic, Promote/Demote, Text pane tafsilotlari:** `add shapes to SmartArt change layout colors` qidirildi; "Create a SmartArt graphic from scratch" sahifasining Windows bo'limida maketni almashtirish yo'q. "Restore the default layout and color of your SmartArt graphic" va "Choose a SmartArt graphic" sahifalari topildi, lekin o'qilmadi.
- **Word'da diagramma ma'lumotini tahrirlash (Chart Design → Edit Data):** Word'ga oid alohida sahifa topilmadi; qadamlar PowerPoint sahifasidan ("Change the data in an existing chart", Applies To: faqat PowerPoint) olindi. Word'da aynan bir xil ekani rasmiy manbada tasdiqlanmagan. Diagramma turini o'zgartirish (Change Chart Type) ham o'qilmadi.
- **Word for the web'da shakllar — ziddiyat:** "Add shapes" sahifasining veb bo'limida "Word for the web doesn't support shapes" deyilgan; lekin "Add, copy, or remove a text box in Word" sahifasining veb bo'limida Insert → Drawing (Preview) orqali text box va Shape tabi tasvirlangan. Qaysi biri dolzarb ekani aniqlanmadi.
- **Onlayn video: vebdagi qo'llab-quvvatlanadigan manbalar to'liq ro'yxati** ko'rilmadi (YouTube va SlideShare'dan keyingi qismi kesilgan); "Embed web content in Word for the web" sahifasi ochilmadi.
- **Giperhavola klaviatura yorlig'i (Ctrl+K):** o'qilgan sahifalarda ko'rsatilmagan, shuning uchun kiritilmadi. Mac uchun "Create or edit a hyperlink in Office for Mac" sahifasi o'qilmadi.
- **Rasmga to'g'ridan-to'g'ri shaffoflik (Picture Format → Transparency, Word 2021/Microsoft 365):** "Make a picture transparent" (Office) sahifasiga havola bor, u o'qilmadi; qadamlar tasdiqlanmagan.
- **Icons'ni tahrirlash (Graphics Format tabi, Convert to Shape):** "Edit SVG images in Microsoft 365" sahifasi o'qilmadi.
- **Mac va veb bo'limlari:** ko'p sahifalarda Mac/Web tablari qisqartirib o'qildi (asosiy e'tibor Windows bo'limiga); Mac/Web bo'yicha fayldagi ma'lumot to'liq bo'lmasligi mumkin.
- **Texnik cheklov:** support.microsoft.com ketma-ket so'rovlarda vaqtincha "The request is blocked" (403) qaytardi; sahifalar sekin sur'atda, curl orqali olindi. WebFetch bu domen uchun 403 qaytardi.

## Qism B1 (b1-uslublar-tuzilma)

- Mavzu soni 17 (maqsad ≥25). Yetishmaydi: Style Inspector / Reveal Formatting, Manage Styles, Apply Styles dialogi, Style Sets (Design tab), "Keep with next / Page break before / Widow-orphan", multilevel ro'yxatni uslubga bog'lash (Link level to style), shablon yaratish (.dotx). Qidiruv natijalarida bular faqat Microsoft Q&A forumida chiqdi (taqiqlangan manba), rasmiy support sahifasi topilmadi.
- Navigation pane: Mac va Web'da xatti-harakati boshqacha ekani aytilgan, tafsili berilmagan.
- Sarlavhani raqamlash: sahifa qisqa; uslubga bog'lash qadamlari tasdiqlanmadi.
- Mavzu sahifasining oxiri (effects, save, default) o'qilmadi.
- (2026-12-15, 3-tur) b1 ga 8 mavzu qo'shildi (jami 25). Hali topilmagan rasmiy sahifa: Style Inspector / Reveal Formatting (WebSearch faqat Q&A forum berdi), Manage Styles dialogi, Organizer (stilni hujjatlar orasida nusxalash), Style Set galereyasi (Design → Document Formatting) alohida sahifasi. Shablon yaratish va load/unload b3 da bor.

## Qism B2 (b2-havolalar-ilmiy-apparat)

- **Snoskani oxirgi izohga aylantirish (Convert)** — desktop Word uchun qadamlar topilmadi: ikkala tegishli URL (video va "Convert footnotes to endnotes") "End of support" sahifalariga yo'naltirildi. Tasdiqlangan yagona fakt: Web'da aylantirib bo'lmaydi, **Open in Word** bilan desktopda qilinadi. Dialogdagi Convert tugmasi va o'ng tugma menyusidagi "Convert to Endnote" faqat qidiruv natijasi parchasida uchradi, sahifaning o'zi ochilmadi — darsga kiritishdan oldin tekshirish kerak.
- **Footnote and Endnote dialogining to'liq maydonlari** (Location, Columns, Number format ro'yxati, Custom mark, Symbol, Start at, Apply changes to) — Windows uchun alohida support sahifasi ("Add or change footnotes and endnotes in Word") topilmadi/ochilmadi; "boshlang'ich raqam (Start at)" tasdiqlanmadi, "har sahifada qayta boshlash" faqat VBA enum (wdRestartPage) orqali bilvosita tasdiqlandi.
- **Word qo'llaydigan iqtibos uslublarining to'liq ro'yxati** — sahifada faqat APA, Chicago, GOST, IEEE, ISO 690, MLA sanalgan; boshqa uslublar va uslub versiyalari (APA 6/7 va h.k.) tasdiqlanmadi.
- **Source Manager'dagi Copy / Delete / New tugmalari** va manbalar fayli joylashuvi — Windows sahifasida yo'q.
- **Edit Citation dialogi** maydonlari (Pages, Suppress Author/Year/Title), **Convert citation to static text** — qisman (faqat sahifa raqami va Title katagi tasdiqlangan).
- **Maxsus bibliografiya uslubi yaratish** ("Create Custom Bibliography Styles", learn.microsoft.com) — support sahifasida havola bor, lekin ochib o'qilmadi.
- **Caption → Numbering → Format** va **AutoCaption → Position** variantlari nomlari, **Exclude label from caption** katagi — sahifada sanalmagan.
- **Table of Figures dialogi** parametrlari (Caption label, Tab leader, Show page numbers, Right align page numbers, Include label and number, Use hyperlinks instead of page numbers, Options, Modify) — sahifada faqat "Format va Options" deyilgan.
- **Cross-reference dialogidagi aniq yozuvlar** va Reference type ro'yxatining UI'dagi to'liq tarkibi (Equation, Figure, Table bilan) — support sahifasida sanalmagan; faqat VBA enumlari orqali berildi.
- **Index:** sahifa oralig'i (Page range + bookmark) qadamlari, Current page opsiyasi, Mark Entry yorlig'i, Index dialogidagi Columns / Indented / Run-in / Right align page numbers / Language, shuningdek **concordance (AutoMark) fayli** — joriy sahifada yo'q; boshqa rasmiy sahifa topilmadi.
- **Bookmark'larni ekranda ko'rsatish** sozlamasi va "Troubleshoot bookmarks" maqolasi — ochilmadi.
- **Hyperlink uchun klaviatura yorlig'i** va Insert → Link yo'li — bookmark sahifasida faqat o'ng tugma → Link berilgan.
- **Tenglamani raqamlash** — rasmiy sahifa topilmadi; faqat Caption (Equation yorlig'i) yo'li tasdiqlangan.
- **Equation Options dialogi** to'liq tarkibi, Structures guruhidagi tuzilmalar nomlari; Math AutoCorrect'ning qolgan toifa jadvallari (Greek Letters … Negated Relations) to'liq ko'chirilmadi — faqat Basic Math va Geometry'dan tanlanma berildi.
- **Researcher** va **Smart Lookup / Search** — rasmiy sahifalar ochilmadi (biri "End of support"ga, ikkinchisi support bosh sahifasiga yo'naltirdi). Qidiruv natijasi parchasida "Smart Lookup 2025-yil 1-yanvardan boshlab bekor qilinadi" degan gap uchradi, lekin sahifaning o'zida tasdiqlanmadi — darsga kiritilmadi.
- **Mac uchun klaviatura yorliqlari** (F9, Alt+F9, Alt+= ekvivalentlari) — ochilgan sahifalarning hech birida berilmagan.
- **Texnik eslatma:** support.microsoft.com sessiya davomida vaqtincha 403 ("The request is blocked") qaytardi; shu sabab maydon kodlari sahifalari (XE, INDEX, TA, TOA, SEQ, REF, CITATION, BIBLIOGRAPHY) ochilmadi.

## Qism B3 (b3-taqriz-mailmerge-himoya)

- **Izohga javob berish (Reply) qadamlari** — "Using Modern comments" sahifasida alohida tavsiflanmagan; "Insert or delete a comment" turidagi sahifa topilmadi/o'qilmadi.
- **Track Changes Options (Advanced Options: ranglar, belgilar, balon kengligi)** — o'qilgan sahifalarda yo'q; alohida rasmiy sahifa topilmadi.
- **Lock Tracking (Windows)** — manbada faqat buyruq yo'li bor; parol oynasi va qulfni ochish qadamlari faqat Mac bo'limida berilgan.
- **Track Changes klaviatura yorlig'i** (Ctrl+Shift+E deb ma'lum) — o'qilgan sahifalarda ko'rsatilmagan, shuning uchun faylga kiritilmadi.
- **Match Fields** — "Mail merge: Match Fields" sahifasi o'qilmadi; faqat boshqa sahifalardagi havola va maqsadi qayd etildi.
- **Insert Address Block / Insert Greeting Line dialoglari parametrlari** — alohida sahifalari ("Insert Address Block", "Insert Greeting Line") o'qilmadi.
- **Excel'dan sana formatlari muammosi** — "Format mail merge numbers, dates, and other values in Excel" sahifasi ochilmadi; "Prepare your Excel data source" sahifasida sana haqida ko'rsatma yo'q (faqat indeks, foiz, valyuta). Maydon kodidagi format kalitlari (\@, \#) ham tasdiqlanmadi.
- **Outlook kontaktlari manba sifatida** — "Use Outlook contacts as a data source for a mail merge" sahifasi o'qilmadi; faqat umumiy talablar qayd etildi.
- **Step-by-Step Mail Merge Wizard** — faqat yorliqlar misolidagi bosqichlar topildi; usta haqida umumiy sahifa topilmadi. Manbada oxirgi bosqich "Complete the progress" deb yozilgan (ehtimol "Complete the merge").
- **Qoidalar ro'yxatidagi "Merge Record #" va "Merge Sequence #" farqi** — manba tavsiflari juda yaqin; aniq farq (filtr/saralashdan keyingi hisob) faqat qisman tushuntirilgan.
- **Building blocks qayerda saqlanadi** (Building Blocks.dotx / Normal.dotm) — o'qilgan sahifalarda fayl nomlari ko'rsatilmagan; faqat "AutoText Word shabloni bilan saqlanadi" deyilgan.
- **Yangi shablonni saqlash (Save As → Word Template .dotx/.dotm), standart shaxsiy shablonlar papkasi sozlamasi** — "Create a template" sahifasi o'qilmadi.
- **Hujjatga boshqa shablon biriktirish (Developer → Document Template → Attach)** — rasmiy sahifada topilmadi.
- **Formatlashni cheklash (Restrict Editing → Formatting restrictions)** — "Restrict or permit formatting changes" sahifasi o'qilmadi.
- **Tahrir cheklovining boshqa turlari** (Tracked changes, Comments, Filling in forms) — o'qilgan sahifalarda faqat "No changes (Read only)" tavsiflangan.
- **Parolni olib tashlash qadamlari** va Windows'da "parol unutilsa tiklab bo'lmaydi" ogohlantirishining Encrypt with Password sahifasidagi matni — joriy sahifada yo'q; ogohlantirish Restrict Editing va shablon sahifalaridan olindi.
- **Digital signature, Restrict Access (IRM), Document Inspector tafsilotlari** — faqat nomi/yo'li qayd etildi, alohida sahifalar o'qilmadi.
- **Find and Replace (Windows) kengaytirilgan parametrlari**: Find whole words only, Sounds like, Find all word forms, Match prefix/suffix, Ignore punctuation; **Special belgilar kodlari jadvali** (^p, ^t, ^l va b.) — o'qilgan sahifada yo'q. Wildcard jadvali sahifaning macOS bo'limida berilgan; Windows uchun aynanligi alohida tasdiqlanmadi.
- **Accessibility Checker qoidalarining "qaysi ilovaga tegishli" ustuni** — matn ajratishda yo'qoldi; Word'ga tegishli qoidalar ro'yxatini sahifadan qayta tekshirish kerak. "Improve accessibility with the Accessibility Checker" va "Accessibility Assistant" sahifalari o'qilmadi (yangi Word'da panel nomi Accessibility Assistant bo'lishi mumkin).
- **Alt text qo'shish qadamlari** (o'ng tugma → View Alt Text, Mark as decorative) — tegishli sahifa o'qilmadi.
- **Share ruxsat darajalari** (Can edit / Can view, havola sozlamalari, muddat, parol) va Word'ga xos real-time co-authoring sahifasi (mualliflar bayroqchalari, AutoSave) — o'qilmadi.
- **Side by side ko'rish (View Side by Side)** va Word for the web'dagi Track Changes cheklovlari sahifalari — yuklab olinmadi.
- **Texnik eslatma:** support.microsoft.com ketma-ket so'rovlarda vaqtincha 403 ("The request is blocked") qaytardi; shu sabab ayrim sahifalar o'qilmay qoldi. WebFetch vositasi bu saytga umuman 403 oldi — barcha sahifalar curl orqali o'qildi.

## Qism C1 (c1-maydon-kodlari)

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

## Qism C2 (c2-formalar-vba-shablonlar)

- Mavzu soni 30 (maqsad ≥30 bajarildi). Topilmagan/o'qilmagan: UserForm (VBA formalar), Word hodisalari (Application events), AutoNew/AutoOpen avtomakroslar, Building Blocks/Quick Parts — rasmiy sahifalari ochilmadi.
- SaveAs2 sahifasidagi Remarks (parol haqida) ochilgan matnda yo'q edi; Working with Document Objects sahifasi eski .doc misollari bilan.
- VBA sahifalarida "Applies to" versiya ma'lumoti ko'rsatilmagan.
- Documents.Add misoli eski .dot yo'lini ko'rsatadi; .dotx/.dotm bilan rasmiy misol topilmadi.
- Selection obyekti: izohli tanlovdagi o'zgarish haqida ogohlantirish bor; Range ni afzal ko'rish tavsiyasi bizning xulosamiz (rasmiy sahifa bunday demaydi).
- "Create a template" sahifasi katta (11278 belgi), faqat boshi o'qildi; macOS qismi o'qilmadi.
- Eski mavzularda (2026-12-12) ba'zi manba sanalari fayl bo'yicha taxminan belgilanadi.

## Qism C3 (c3-openxml-xavfsizlik-tiklash)

- Mavzu soni 30 (maqsad ≥30 bajarildi). Topilmagan: parol bilan shifrlash (Encrypt with password), Mark as Final alohida sahifasi, Document Inspector (e4 da qamrab olingan) — c3 uchun alohida sahifa chiqmadi.
- Protected View va IRM sahifalarining ayrim bo'limlari (Mac/iOS/Android, add-in'lar, bulutdagi shriftlar) o'qilmadi.
- "Recover an earlier version of a Word file", "How Word creates and recovers AutoRecover files" (kb) sahifalari ochilmadi; .asd fayllari va AutoRecover intervali (Mac 10 daqiqa) faqat qidiruv xulosasi, ochiq sahifada tasdiqlanmadi.
- Open XML SDK namunalari (izoh qo'shish, tahrirlarni qabul qilish) to'liq kod bilan o'qilmadi; sarlavhalar/kolontitul/uslublar qismlari (styles.xml, header/footer) uchun alohida how-to sahifalar topilmadi (faqat ildiz elementlari hdr/ftr qidiruv xulosasida).
- Eski mavzularning sanalari taxminiy (fayl bo'yicha 2026-12-12).

## Qism E1 (e1-akademik-talablar)

- **OAK titul varag'i va avtoreferat muqovasi shakllari (1, 1a, 2, 2a, 3, 3a-ilovalar):** lex.uz da rasm sifatida berilgan, matni o'qilmadi — titul tarkibi (qatorlar, UDK, ixtisoslik shifri va h.k.) bu faylda yozilmadi; rasmlarni ko'rib alohida tavsiflash kerak.
- **OAK qoidasi 17–18-bandlari:** matn "ikki tomonda" yozilishi va hajm "varaq"da berilgan — chap 3 sm hoshiya toq/juft betda almashadimi (mirror margins), qoidada aytilmagan.
- **Bosma taboq:** avtoreferat hajmi bosma taboqda; uning belgi/sahifa ekvivalenti OAK qoidasida yo'q.
- **21 × 14,5 sm risola:** A4 dagi matn bu o'lchamga qanday keltirilishi qoidada tushuntirilmagan.
- **Ilmiy darajalar nizomi (r/r 2894):** keyingi o'zgartirishlar ro'yxati to'liq tekshirilmadi; monografiya haqidagi band raqami qayd etilmadi.
- **VM 500-son Nizomi 47-band:** "xatboshilar orasidagi oraliq — 5 yoki 6 belgili" ifodasi nimani anglatishi noaniq; nizom sahifa raqamlash, rasm/jadval, havola shaklini belgilamaydi. Nizom qaysi OTMlarga tatbiq etilmasligi lex.uz matnidan tekshirilmadi.
- **BMI umumdavlat format talabi:** VM 836-son nizomida yo'q; vazirlikning BMI bo'yicha alohida buyrug'i/namunaviy nizomi bor-yo'qligi aniqlanmadi (edu.uz, gov.uz, oak.uz ochib ko'rilmadi).
- **BuxDU:** Kengashning 2021-yil 27-avgustdagi 1-sonli qarori bilan tasdiqlangan asl "talablar" hujjati topilmadi; ko'rsatmadagi hoshiya/shrift satrlari tasdiqlanmadi.
- **UrDU qo'llanmasi:** nashr yili va kengash qarori rekvizitlari aniqlanmadi; hujjat boshqa OTM saytida turibdi.
- **Kurs ishi, tezis, ilmiy maqola (OAK ro'yxatidagi jurnallar talablari):** rasmiy umumiy hujjat topilmadi.
- **TDIU, O'zMU, TATU kabi yirik OTMlarning tasdiqlangan BMI/magistrlik nizomlari:** qidiruvda rasmiy matn chiqmadi.
- **MLA:** aniq qiymatlar ochiq sahifada yo'q (MLA Handbook Plus namuna bobi ochilmadi).
- **IEEE shabloni:** ieee.org/conferences/publishing/templates.html bo'sh qaytdi — qog'oz o'lchami, ustunlar, shrift o'lchamlari tasdiqlanmadi; IEEE Author Center sahifasi WebFetch xulosasi orqali o'qildi.
- **Springer / Elsevier "guide for authors":** ko'rilmadi.
- **GOST standartlari:** rasmiy matn ochilmadi (docs.cntd.ru ulanmadi; protect.gost.ru faqat katalog; standart.uz tekshirilmadi).
- **APA:** apastyle.apa.org oddiy so'rovga (curl/WebFetch) bo'sh javob berdi, sahifalar ichki brauzerda o'qildi; References/Table/Figure sahifalarining oxirgi qismlari o'qilmadi; abstract va appendices sahifalari ochilmadi.
- **"Word'da qanday bajariladi" yo'llari:** Microsoft manbalaridan tekshirilmagan — darslikning Word qismlari bilan solishtirish kerak.

## Qism E2 (e2-ish-yuritish-talablari)

- **O'z DSt 1157:2008 matni ochilmadi.** Qidirilgan: rekvizitlar to'liq ro'yxati va joylashuv sxemasi, blanka turlari, hoshiyalar, shrift, o'lcham, qator oralig'i, ko'p sahifali hujjatni raqamlash. lex.uz'da faqat kartochka bor (biriktirilgan arxiv fayli yuklab olinmadi); standart.uz ochib ko'rilmadi. Standart hozir amaldami yoki almashtirilganmi — tasdiqlanmadi. Shu sabab **hoshiya, shrift, qator oralig'i bo'yicha hech qanday son bu faylda yo'q** — darsga norasmiy manbadagi sonlarni "rasmiy talab" deb kiritmang.
- 140-son qarorning **1-ilovasi** (hokimliklar apparatlari uchun Yo'riqnoma) lex.uz'da berilmagan; 2-ilovaning 5–9-ilovalari (nazorat kartochkasi, nomenklatura, muqova, ro'yxat shakllari) faqat sarlavha darajasida ko'rildi.
- 140-son Yo'riqnomadagi raqamli sana namunasi "99.12.01" (yil.kun.oy) zamonaviy amaliyotdagi kk.oo.yyyy yozuvidan farq qiladi; qaysi biri hozir standart bo'yicha to'g'ri ekani O'z DSt matnisiz hal bo'lmadi.
- 140-sondan keyin davlat organlari uchun ish yuritishni to'liq qayta tartibga soluvchi yangi yagona yo'riqnoma bor-yo'qligi maxsus qidirilmadi; lex.uz'da 140-son "kuchini yo'qotgan" deb belgilanmagan. Qidiruvda uchragan VM 2025-yil 30-sentabrdagi 616-son qarori (VM qarorlari ijrosini nazorat qilishning yangi mexanizmlari) ochib o'qilmadi.
- Murojaatlar to'g'risidagi Qonun: 5, 6, 28, 29-moddalar xom matndan tekshirildi; 3, 22, 25-moddalar bo'yicha ma'lumot sahifaning avtomatik xulosasidan olingan. Murojaatlar bilan ishlash tartibi to'g'risidagi alohida Nizom (140-son 26-bandida tilga olingan) ochilmadi. Elektron murojaat uchun alohida rekvizitlar ro'yxati topilmadi.
- **Tasdiqlangan shakli topilmagan hujjat turlari:** bildirgi (bildirishnoma), tushuntirish xati (faqat talab qilish majburiyati bor — MK 313, 344), tarjimai hol, ma'lumotnoma (obyektivka), tavsifnoma, tilxat, ariza qolipi. Ularning "namuna"lari rasmiy manbada tasdiqlanmagan — darsda "amaliyotda qabul qilingan ko'rinish" deb berilsin.
- Mehnat kodeksi: tasdiqlovchi qonun raqami lex.uz sahifa sarlavhasida ko'rsatilmagan (sana 28.10.2022, kuchga kirishi 30.04.2023); 107-moddaning oxiri va 124-moddaning oxirgi qismlari to'liq o'qilmadi. Vazirlar Mahkamasi ishlab chiqadigan mehnat shartnomasining namunaviy (tavsiyaviy) shakllari ochilmadi.
- Hujjat turlari bo'yicha saqlash muddatlarining namunaviy ro'yxati ("O'zarxiv" tasdiqlaydigan) va idoraviy arxiv to'g'risidagi Namunaviy nizom (VM 482-son, 30.10.1999) ochilmadi. 140-son 78-bandidagi "15 yil" bilan Arxiv qonuni 24-moddasidagi tabaqalangan muddatlar (5/10/15 yil) farq qiladi.
- "Ko'chirma" (hujjatdan parcha)ni rasmiylashtirish qoidasi topilmadi (faqat nusxa — 140-son 22-band; MK 117-moddada ko'chirma nusxani imzo va muhr bilan tasdiqlash).
- e-imzo.uz, my.gov.uz, gov.uz, minjust/adliya, archive.uz, standart.uz sahifalari bu sessiyada ochilmadi: ERI olish amaliy tartibi, my.gov.uz orqali elektron murojaat rekvizitlari yozilmadi.
- Lotin alifbosi: O'RQ-1184 ijrosi bo'yicha chora-tadbirlar dasturi (hujjatlarni yangi harflarga o'tkazish muddatlari) ochilmadi. 2027-yil 22-apreldan keyin darslikdagi o'/g'/sh/ch yozuvi qayta ko'rib chiqilishi kerak bo'ladi.
- Word'ning **Add a Digital Signature** buyrug'i O'zbekiston ERI kalitlari bilan ishlashi va qonun talabiga javob berishi rasmiy manbada tasdiqlanmadi.

## Qism E3 (e3-ai-kengaytma-avtomatlashtirish)

- Mavzu soni 23 (maqsad ≥35): yetishmaydi — Get an Office Add-in for Word (support sahifasi topilmadi), Quick Parts/Building Blocks/AutoText, Word'dagi macros → Power Automate o'rtasidagi tanlov, Excel/Word bog'lash (Paste Special link), Copilot Studio, Word uchun COM add-in rasmiy sahifasi (Excel sahifasi ochildi), Copilot imkoniyatlarining yangi versiyalari.
- COM add-in mavzusi Excel sahifasiga tayanadi; Word uchun tasdiq yo'q.
- Power Automate sahifasi Word'ga xos emas; "Populate a Microsoft Word template" amalining to'liq tafsiloti va qo'llab-quvvatlanadigan control turlari o'qilmadi.
- Eski mavzularning sanalari taxminiy (fayl bo'yicha 2026-12-12); Copilot/Editor litsenziya va tillar tez o'zgaradi — nashr oldidan qayta tekshiring.
- (2026-12-15, 3-tur) e3 ga 12 mavzu qo'shildi (jami 35). Hali ochilmagan: Copilot Studio / agentlar (WebSearch topmadi), Word for the web vs Desktop imkoniyatlar taqqoslash sahifasi, Copilot'ning screen reader sahifasi, Excel diagrammasining bog'langan paste variantlari to'liq nomi, "premium creative content" ruxsat sahifasi, Android'da Copilot.
- Similarity checker'ning til qo'llab-quvvatlashi (o'zbek) manbada tasdiqlanmagan.

## Qism E4 (e4-xato-topish-tuzatish)

- Mavzu soni 31 (maqsad ≥30 bajarildi; ulardan 1 tasi o'z umumlashtirmamiz). Hali topilmagan: Reveal Formatting (Shift+F1) alohida sahifasi, Find & Replace maxsus belgilari alohida e4 mavzusi sifatida.
- Compare/Combine: ochilgan sahifa faqat Word 2019 for Mac uchun; Windows sahifasi topilmadi (taxminiy slug 404 berdi).
- Document Inspector va Display sahifalari 2026-12-15 da o'qildi; Mark as Final'ni olib tashlash bosqichlari alohida o'qilmadi.
- Compatibility Mode sahifasida Convert qadamlarining davomi kesilgan; sahifa Word 2016 uchun.
- "Troubleshooting map" mavzusi rasmiy manbaga tayanmaydi (o'z umumlashtirmamiz).
- Ko'p sahifalarning to'liq matni emas, boshi o'qilgan (Update fields, Set languages, Troubleshoot languages).
- Eski mavzular sanalari taxminiy.

## Qism D1 (d1-yorliqlar)

- **Windows, Outline:** manbada "Expand the text under a heading" ham, "Collapse the text under a heading" ham bir xil — Alt+Shift+Plus sign (+) deb yozilgan (Mac'da yig'ish Control+Shift+Minus sign). Windows'da yig'ish uchun haqiqiy yorliq manbada tasdiqlanmadi; Word'da sinab ko'rish kerak.
- **Windows, maxsus belgilar:** ixtiyoriy defis "Ctrl+Alt+Minus sign (-)", em dash esa "Ctrl+Alt+Minus sign (raqamli klaviaturada)" deb berilgan — farq faqat qaysi minus tugmasi ekanida. Amalda tekshirish tavsiya etiladi.
- **Windows, lenta:** "Expand or collapse the ribbon — Ctrl+F1" qatori manbada ikki marta takrorlangan; "Open the Help box" (Alt, F1) va "Open the Developer box" (Alt, L) nomlari manbada aynan shunday ("box"), aslida tab bo'lishi kerak.
- **Windows, jadval:** "Move one row up/down — Alt+Shift+Up/Down arrow" tavsifi noaniq (kursor ko'chadimi yoki qatorning o'zi suriladimi — manbada izoh yo'q).
- **Mac, F4 qatori:** "⌘ Shift+F4" (plyussiz) uchun ham "oxirgi Find yoki Go To amalini takrorlaydi" deb yozilgan — Shift+F4 bilan bir xil; manbadagi xato bo'lishi mumkin.
- **Mac, jadval:** "Select a row" uchun Mac tabida ham "Shift+Alt+End or Home" (Windows tugma nomi bilan) yozilgan.
- **Mac, tanlash maslahati:** matnda "⌘+Right arrow kursorni keyingi so'zga ko'chiradi" deyilgan, jadvalda esa so'z bo'yicha yurish Option+Right arrow, ⌘+Right arrow — satr oxiri. Ziddiyat.
- **Mac:** "Apply the List style" va "Add a bulleted list" ikkalasi ham ⌘+Shift+L; "Indent the paragraph" Control+Shift+M (Windows'da Ctrl+M) — manbada shunday.
- **Mac'da manbada yo'q amallar:** Open/New/Save/Bold/Italic kabi oddiy yorliqlar (⌘+O, ⌘+N, ⌘+S ...) Mac tabining jadvallarida umuman keltirilmagan (Bold/Italic/Underline faqat "Format characters"da bor); superscript, em/en dash, ko'p nuqta, mail merge, mundarija/indeks belgilash, ko'rinish almashtirish, F12 uchun Mac yorliqlari ham ko'rsatilmagan.
- **Mac tizim sozlamalari nomlari:** asosiy sahifada "System Preferences", maxsus yorliq sahifasida "System Settings" deyilgan (macOS versiyasiga bog'liq); sahifalarda qaysi macOS versiyasi ekani aytilmagan.
- **Mac'da maxsus yorliq:** "Create a custom keyboard shortcut for Office for Mac" sahifasi Word'da ham ilova ichida yaratish mumkinligini aytadi, lekin qadamlar faqat "Excel" sarlavhasi ostida; Applies To ro'yxatida Word yo'q. Word for Mac uchun **Tools > Customize Keyboard** qadamlari alohida rasmiy sahifada tasdiqlanmadi.
- **Xalqaro belgilar sahifasi** Outlook'ga tegishli deb belgilangan (Word Applies To'da yo'q); "New Outlook" tabi o'qilmadi.
- **ASCII/Unicode sahifasi** Applies To ro'yxatida Word ko'rinmadi (URL `/word/` ostida bo'lsa ham); "‼ 203+ALT+X", "Ū ALT+016A", "Ÿ 0159+ALT+X", "ʦ 0246+ALT+X", "Ѭ 049C+ALT+X" kodlari manbada shunday yozilgan, lekin xato bo'lishi ehtimoli bor — tekshirilmagan.
- **"Use the keyboard to work with the ribbon"** sahifasining Mac va Web tablari o'qilmadi (sayt keyingi so'rovlarni 403 bilan bloklab qo'ydi); Mac'da lenta bilan klaviaturada ishlash bo'yicha alohida jadval topilmadi.
- **Yuklab olinadigan ro'yxat** (keyboardshortcutsforMicrosoftWord2016forWindows.docx / .pdf, download.microsoft.com) ochilmadi — fayl yuklab olish talab qilinadi; sahifadagi jadvaldan farqi bor-yo'qligi noma'lum.
- **Web ustuni:** asosiy jadvallarda faqat aniq mos amallar to'ldirildi; Web'da "—" turgan amallar brauzerda ishlamaydi degani emas — manbaning Web tabida ko'rsatilmagan.
- Asosiy sahifaning Applies To ro'yxati to'liq o'qilmadi (dastlabki 10 element ko'rildi; Word for Android / iPhone kabi elementlar bo'lishi mumkin).

## Qism D2 (d2-imtihon-maqsadlari)

- **MO-100 imtihon sahifasidagi PDF havolasi ishlamaydi:** `/exams/mo-100/` sahifasidagi "Download exam skills outline" havolasi (`https://query.prod.cms.rt.microsoft.com/cms/api/am/binary/RE3WPxx`) 404 qaytardi. To'liq ro'yxat sertifikat sahifasi (`mos-word-2019`) bog'lagan PDF'dan olindi; ikkala manbadagi domen nomlari va foizlari bir xil.
- **Study guide sahifalari topilmadi:** `learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/mo-100`, `/mo-110`, `/mo-101`, `/mo-111` — to'rttasi ham 404. MOS imtihonlari uchun faqat PDF "skills outline" mavjud.
- **MO-110 tillari bo'yicha ziddiyat:** imtihon sahifasida faqat "English, Japanese", sertifikat sahifasida 16 til. Qaysi biri dolzarbligi aniqlanmadi (sertifikat sahifasi 2026-07-31, imtihon sahifasi 2026-07-20 da yangilangan deb belgilangan).
- **MO-100 tillari:** imtihon sahifasida 17 til, sertifikat sahifasida 18 til (Vietnamese qo'shilgan); imtihon sahifasi oxirgi marta 2024-02-22 da yangilangan.
- **MO-111 uchun alohida imtihon sahifasi yo'q** (sertifikat sahifasiga yo'naltiriladi), shu sabab "Retirement date" maydoni ko'rilmadi. Sahifada iste'fo haqida xabar yo'q, lekin "none" deb aniq yozilmagan.
- **Iste'fo (retirement):** MO-100, MO-110, MO-101 sahifalarida "Retirement date: none". Office 2019 imtihonlari kelajakda to'xtatilishi haqida bu sahifalarda hech narsa aytilmagan.
- **Narx:** aniq summa hech bir sahifada yo'q (faqat "mamlakat/hududga bog'liq").
- **O'tish bali, savollar/vazifalar soni, imtihon formati (loyihaga asoslangan vazifalar):** ko'rilgan sahifalarda ko'rsatilmagan; "Exam duration and exam experience" va "Exam retake policy" sahifalari ochilmadi.
- **Daraja nomlanishi:** sertifikat nomlarida "Associate" / "Expert", "At a glance" blokida esa "Intermediate" / "Advanced" deb yozilgan — ikki xil atama bir sahifada ishlatiladi.
- **Word versiyasi:** topshiriqda MO-100 "Word 2019 / Microsoft 365 Apps" deb berilgan, lekin hozirgi rasmiy sahifa va PDF nomida faqat "Office 2019" (Word 2019) yozilgan.
- **PDF izohi:** MO-100/MO-101 PDF'lariga ko'ra bandlar ro'yxati "uzil-kesil yoki to'liq emas" — ya'ni imtihonda shu bandlardan tashqari yaqin ko'nikmalar ham so'ralishi mumkin.
- **Og'irliklar yig'indisi:** MO-111 PDF'ida 2- va 3-domen 20–25% ga tushgan, 4-domen 25–30% ga chiqqan; sertifikat sahifasining o'zida foizlar yo'q, shu sabab bu raqamlar faqat bitta manba (PDF) bilan tasdiqlangan.
- **"Darajalarga taqsimlash tavsiyasi"** bo'limi yig'uvchining tahlili — rasmiy manbada uch darajali bo'linish yo'q.
