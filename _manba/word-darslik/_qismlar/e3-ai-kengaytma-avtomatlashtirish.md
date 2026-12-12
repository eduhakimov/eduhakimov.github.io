# E3. Word ekotizimi: AI, kengaytmalar (add-in), avtomatlashtirish va yondosh resurslar

> Yig'ilgan sana: 2026-12-12. Har bir fakt shu sessiyada ochilgan rasmiy sahifadan olingan. Narx va litsenziya ma'lumotlari sahifada ko'rilgan kundagi holatda (2026-12-12) berilgan — ular tez o'zgaradi, darsga kiritishdan oldin qayta tekshirish kerak. "Topilmadi" deb belgilangan joylar xotiradan to'ldirilmagan.

## Modul: A. Word ichidagi AI va aqlli vositalar

### Copilot bilan qoralama yaratish (Draft with Copilot)
**Nima:** Copilot in Word bo'sh sahifadan tayyor qoralamaga tez o'tishga yordam beradi: oddiy so'rov, batafsil prompt, reja (outline), qaydlar yoki ko'rsatilgan fayl asosida birinchi qoralamani yozadi, mavjud hujjatga bo'lim, abzas, nazorat ro'yxati, jadval qo'shadi. Hujjatga tegishli sensitivity label (maxfiylik yorlig'i) saqlanadi.
**Qayerda:** Hujjatning pastki o'ng burchagidagi **Copilot** tugmasi (Copilot Dynamic Action Button) → chat paneli (o'ngda ochiladi, **Edit** rejimi yoqilgan holda).
**Qadamlar:**
1. Bo'sh hujjat oching yoki kursorni yangi matn kerak joyga qo'ying.
2. Pastki o'ng burchakdagi **Copilot** ni oching va nima yaratmoqchi ekaningizni yozing: mavzu, auditoriya, ohang (tone), format, uzunlik.
3. Muayyan manbadan foydalanish uchun `/` belgisini yozing va faylni tanlang (mavjud bo'lsa).
4. **Generate** ni bosing.
5. Qoralamani ko'rib chiqing: saqlab qolish (keep), tashlab yuborish (discard), qayta yaratish (regenerate) yoki keyingi prompt bilan aniqlashtirish mumkin.

**Rasmiy sahifadagi namunaviy promptlar (mazmuni):**
- "[tashabbus] haqida [auditoriya] uchun mijoz brifini yoz; fon, foydalar, xatarlar va keyingi qadamlarni kirit."
- "Loyiha yangilanishi uchun reja tuz: holat, bosqichlar (milestones), xatarlar va kerakli qarorlar bo'limlari bilan."
- Maslahat: prompt mukammal bo'lishi shart emas — avval natijani ayting, keyin uzunlik, format, ohang yoki manbani qo'shing.

**Model tanlash (Choose your model):** Copilot in Word qaysi AI modeli bilan javob berishini tanlash mumkin; tanlov sessiya tugaguncha yoki o'zgartirilguncha saqlanadi. Obuna va mavjudlikka qarab Claude Sonnet yoki Claude Opus kabi modellar ko'rinadi; ikkilansangiz **Auto**. Maxsus model tanlash premium obunalarda; boshqalarda **Auto**, **Instant**, **Think deeper** mavjud. "Welcome" sahifasida Model Selector orqali OpenAI yoki Claude provayderini tanlash mumkinligi aytilgan.
**Klaviatura yorliqlari:** manbada ko'rsatilmagan.
**Eslatmalar va cheklovlar:**
- Copilot ishlatish uchun mos Microsoft 365 obunasi va/yoki Microsoft 365 Copilot litsenziyasi kerak; ayrim yaratish/tahrirlash imkoniyatlari bosqichma-bosqich chiqarilmoqda va litsenziya, tashkilot sozlamalari, ilova versiyasi va platformaga bog'liq.
- Microsoft ogohlantirishi: Copilot qoralama va taklif beradi; faktlar, raqamlar, iqtiboslar, ismlar, siyosat bayonotlari va boshqa nozik ma'lumotlarni tekshirish — foydalanuvchining mas'uliyati.
- Umumiy (shared) hujjatda Copilot o'zgarishlarni avval chatda ko'rsatadi; siz tasdiqlamaguningizcha hujjatga hech narsa qo'shilmaydi.
- Copilot Word interfeysiga qaraganda kamroq tilni qo'llaydi (qarang: B moduli).
**Versiya farqlari:** "Applies to": Word for Microsoft 365, Word for Microsoft 365 for Mac, Word for the web, Word for iPad, Word for Android tablets/phones, Microsoft 365 (My Office) for iPhone. Word 2024/2021/2019 (doimiy litsenziya) ro'yxatda yo'q.
**Manba:** https://support.microsoft.com/en-us/word/copilot/draft-and-add-content-with-copilot-in-word ; https://support.microsoft.com/en-us/word/welcome-to-copilot-in-word

### Copilot bilan tahrirlash va qayta yozish (Edit content and rewrite)
**Nima:** Tanlangan matnni Copilot yordamida qayta yozish, qisqartirish, ohangini o'zgartirish, qayta tartiblash, formatlash, xulosalash yoki jadval/rasmga aylantirish.
**Qayerda:** Matnni tanlang → mini toolbar'dagi **Copilot** (yoki hujjatdagi Copilot tugmasi).
**Qadamlar:**
1. Tahrirlanadigan matnni tanlang.
2. Mini toolbar'dan **Copilot** ni tanlang yoki Copilot'ni hujjatdan oching.
3. **Auto Rewrite** kabi tayyor variantni tanlang yoki matn qanday o'zgarishi kerakligini o'z so'zingiz bilan yozing.
4. Natijani ko'rib chiqing.
5. Tanlang: **Replace** (asl matn o'rniga qo'yish), **Insert below** (asl matn ostiga qo'shish) yoki **Regenerate** (boshqa variant).

**Rasmiy namunaviy promptlar (mazmuni):**
- Ohang: "Bu bo'limni rahbariyat auditoriyasi uchun ixcham va professional qil."
- Xulosa: "Bu hujjatni beshta punktda xulosala va qisqa yakun qo'sh."
- Jadval: "Bu matnni vazifa, mas'ul, muddat va holat ustunli jadvalga aylantir."
- Rasm: "[mavzu/tanlangan matn] haqida infografika rasm yarat va [joy]ga qo'sh."
- Qo'shimcha ("Welcome" sahifasidan): "Ma'noni o'zgartirmasdan bu bo'limni ixchamroq qil", "Muammolar, xatarlar va keyingi qadamlar oson kuzatiladigan qilib qayta tartibla", "Keyingi qadamlar bilan qisqa xulosa qo'sh".
**Klaviatura yorliqlari:** manbada ko'rsatilmagan.
**Eslatmalar va cheklovlar:**
- Copilot ko'rinmasa — u obunangizga kirmagan yoki tashkilot sozlamalarida o'chirilgan bo'lishi mumkin.
- Rasm generatsiyasi shu sahifada prompt namunasi sifatida tilga olingan ("Generate and insert an image"); alohida "Designer in Word" sahifasi bu sessiyada ochilmadi (OCHIQ SAVOLLAR).
**Versiya farqlari:** "Applies to": Word for Microsoft 365, Word for Microsoft 365 for Mac.
**Manba:** https://support.microsoft.com/en-us/word/copilot/rewrite-text-with-copilot-in-word ; https://support.microsoft.com/en-us/word/welcome-to-copilot-in-word

### Copilot bilan hujjat haqida suhbat va xulosa (Chat with Copilot / Summarize)
**Nima:** Copilot o'qilayotgan hujjat bo'yicha savollarga javob beradi, xulosa chiqaradi va javobda hujjatning qaysi joyidan olganini ko'rsatuvchi havolalar (references/citations) beradi.
**Qayerda:** Hujjat burchagidagi **Copilot** tugmasi → o'ngdagi chat paneli. Faqat javob olib, hujjatni o'zgartirmaslik uchun **Chat only** ni tanlang.
**Qadamlar:**
*Hujjat bo'yicha savol:*
1. Copilot panelini oching.
2. "Summarize this document" deb yozing — punktli xulosa olasiz. Yoki: "Is there a call to action?" (harakatga chaqiriq bormi?).
3. Ochiq savollar: "Bu hujjatni qanday qilib akademikroq qilsam bo'ladi?" Javob hujjatda bo'lmasa, Copilot til modeli asosida matn yaratadi; yoqqanini paneldan nusxalab hujjatga qo'yasiz.

*Tanlangan matn haqida:*
1. Matnni belgilang → chapdagi Copilot belgisi → **Chat with Copilot**.
2. Savol bering: "Majhul nisbatdagi joylarni ko'rsat", "Bu gap uchun muqobil iboralar taklif qil".

*Rasm/diagramma haqida:* rasmni clipboard'ga nusxalang (yoki Windows Snipping Tool bilan skrinshot oling) va savol bilan birga Copilot prompt maydoniga **Ctrl+V** bilan qo'ying.

**Boshqa rasmiy prompt namunalari:** "Bu hujjatni beshta punktda xulosala", "Hujjatni ulashishdan oldin qanday qarorlar kerak?", "Qaysi qismlari mijozga tushunarsiz bo'lishi mumkin?", "Bu hujjat uchun jozibali kirish abzasi yoz", "O'quvchida qanday savollar tug'ilishi mumkin?", "Jamoamga yuborish uchun 5 ta asosiy nuqtali xulosa-xat qoralamasini yoz".
**Klaviatura yorliqlari:** Windows: Ctrl+V (rasmni prompt maydoniga qo'yish); boshqasi manbada ko'rsatilmagan.
**Eslatmalar va cheklovlar:**
- Tanlangan matn bilan chat funksiyasi bosqichma-bosqich chiqarilmoqda.
- Litsenziya va sozlamaga qarab hujjat ochilganda sahifa tepasida avtomatik xulosa ko'rinishi mumkin.
- Copilot Word va Microsoft 365 kontenti ichida ishlaydi, tashqi vositalarga ulanmaydi (Welcome sahifasi).
**Versiya farqlari:** "Applies to": Word for Microsoft 365, Mac, Word for the web, Word for iPad.
**Manba:** https://support.microsoft.com/en-us/office/chat-with-copilot-about-your-word-document-4482c688-a495-4571-bfcd-4a9fc6608090 ; https://support.microsoft.com/en-us/word/welcome-to-copilot-in-word

### Copilot'ni faylga tayantirish (Reference a file, "/")
**Nima:** Copilot'ga qoralama yoki javob uchun aniq manba — hujjat, xat yoki uchrashuvni ko'rsatish. Copilot ish konteksti (fayllar, xatlar, uchrashuvlar va boshqa Microsoft 365 kontenti) hamda mavjud bo'lsa veb-ma'lumotdan foydalanadi.
**Qayerda:** Copilot chat paneli → prompt maydonida `/`.
**Qadamlar:**
1. Copilot chat panelida `/` yozing.
2. Hujjat, xat yoki uchrashuv nomini yoza boshlang yoki ochilgan menyudan tanlang.
3. Promptni tugatib yuboring (qoralama uchun — **Generate**).
4. Mavjud shablon yoki hujjatdan boshlab, uning formati va tuzilishini saqlagan holda yangi mazmun yozdirish ham mumkin ("Reuse existing format and structure").
5. Iqtibosli matn kerak bo'lsa, Copilot'dan ko'rsatilgan manbalarga havolalar (citations) bilan yozishni so'rang.
**Klaviatura yorliqlari:** `/` — manba tanlash menyusi.
**Eslatmalar va cheklovlar:**
- Copilot siz ko'rsatgan manbadan yoki prompt va ruxsatlaringizga qarab o'zi topgan kontekstdan foydalanishi mumkin.
- Bir vaqtda nechta fayl ko'rsatish mumkinligi va qo'llanadigan fayl turlari/hajmi ochilgan sahifalarda aniq yozilmagan (OCHIQ SAVOLLAR).
**Versiya farqlari:** manbada ko'rsatilmagan (Draft sahifasining "Applies to" ro'yxati amal qiladi).
**Manba:** https://support.microsoft.com/en-us/word/copilot/draft-and-add-content-with-copilot-in-word ; https://support.microsoft.com/en-us/word/welcome-to-copilot-in-word

### Copilot Chat va litsenziya darajalari (Copilot Chat, Microsoft 365 Copilot Basic/Premium)
**Nima:** Microsoft Copilot tajribasi litsenziyaga qarab farqlanadi. Microsoft Learn'dagi taqqoslash jadvaliga ko'ra: (1) **Copilot Chat (Basic)** — faqat veb-ma'lumotga tayangan xavfsiz chat; Word, Excel, PowerPoint, OneNote ichidagi Copilot'ga kirish YO'Q; (2) **Microsoft 365 Copilot (Basic)** — add-on litsenziyasiz, lekin Word/Excel/PowerPoint/OneNote ichida Copilot'dan foydalanish mumkin; (3) **Microsoft 365 Copilot (Premium)** — add-on litsenziya bilan to'liq tajriba, veb va ish ma'lumotlari (Microsoft Graph, Work IQ) bilan. Barcha darajalarda ayrim funksiyalar "fair use" chegaralariga bog'liq.
**Qayerda:** copilot.cloud.microsoft; Microsoft Copilot ilovasi (veb, desktop, mobil); Edge'dagi Copilot belgisi; Outlook va Teams ichida. Word ichida — hujjat burchagidagi Copilot tugmasi.
**Qadamlar:**
1. Word ichida Copilot'dan foydalanish uchun "M365 Copilot (Basic)" yoki "M365 Copilot (Premium)" yorlig'i (in-product label) kerak — yorliq Word, Excel, PowerPoint, OneNote va Copilot ilovasida ko'rsatiladi.
2. Ilovalar ichidagi Copilot Chat uchun ish yoki o'quv (work or school) akkaunti bilan kirilgan bo'lishi kerak.
3. Copilot Chat (Basic)da tashkilot kontentidan foydalanish uchun uni promptga o'zingiz aniq berishingiz kerak (masalan, faylni biriktirib).
**Klaviatura yorliqlari:** manbada ko'rsatilmagan.
**Eslatmalar va cheklovlar:**
- Support sahifasi (oxirgi yangilanish: 2026-yil aprel) barcha Copilot tajribalariga tegishli: shaxsiy akkauntlar (Personal, Family, Premium, Pro), ish/o'quv akkauntlari va bepul Copilot Chat.
- Microsoft 365 Copilot Chat ilovasi endi "Microsoft Copilot Chat" deb ataladi; asosiy manzil copilot.cloud.microsoft.
- Copilot ayrim bozorlarda mavjud emas; "170 dan ortiq bozor"da ishlaydi (tillar sahifasi).
- Talabalar/ta'lim muassasalari uchun Copilot'ning alohida shartlari (yosh chegarasi, ta'lim narxi) bo'yicha rasmiy sahifa bu sessiyada ochilmadi — topilmadi (OCHIQ SAVOLLAR). Office 365 Education sahifasida faqat umumiy gap bor: Microsoft 365 Education ilovalariga AI o'rnatilgan.
**Versiya farqlari:** manbada ko'rsatilmagan.
**Manba:** https://learn.microsoft.com/en-us/copilot/overview ; https://support.microsoft.com/en-us/topic/how-copilot-chat-works-in-microsoft-365-apps-676db5e8-9568-4bdb-bf0b-e207e29e056b

### Microsoft Editor — imlo, grammatika va uslub (Microsoft Editor)
**Nima:** Microsoft Editor — 20 dan ortiq tilda yozishga yordam beruvchi AI xizmati. Topilgan muammolarning tagiga chizadi; chizilgan so'z yoki iborani tanlab taklifni qabul qilish yoki e'tiborsiz qoldirish mumkin.
**Qayerda:** Word for Microsoft 365 (Windows): **Home → Editor**. Word for the web'da ham o'rnatilgan. Shuningdek Edge brauzeri, brauzer kengaytmasi, Outlook.com va Outlook on the web.
**Qadamlar:**
1. Word'da **Home** tabida **Editor** ni toping va oching.
2. Tagiga chizilgan so'z/iborani tanlang → taklifni qabul qiling yoki rad eting.
3. Word for the web'da: bepul Microsoft akkaunti bilan kirsangiz — asosiy imlo va grammatika; Microsoft 365 akkaunti bilan — qo'shimcha takomillashtirishlar va o'qilishi statistikasi (readability statistics).
**Klaviatura yorliqlari:** manbada ko'rsatilmagan.
**Eslatmalar va cheklovlar:**
- Bepul xizmat: imlo va grammatika asoslari. Microsoft 365 obunasi bilan: aniqlik (clarity), ixchamlik (conciseness), rasmiylik (formality), lug'at takliflari va boshqalar.
- Windows'dagi Word for Microsoft 365'da Editor yangilangan va Word 2016/2019'dagiga qaraganda ko'proq muammoni tekshiradi; interfeysi Word for the web'ga yaqinlashtirilgan.
- O'zbek tili Editor qo'llaydigan "20+ til" ichida bor-yo'qligi bu sahifada ko'rsatilmagan (til ro'yxati sahifasi ochilmadi — OCHIQ SAVOLLAR).
- "Rewrite suggestions" (Editor'ning gapni qayta yozish takliflari) bo'yicha alohida rasmiy sahifa bu sessiyada ochilmadi — topilmadi.
**Versiya farqlari:** Word for Microsoft 365 (Windows) — yangilangan Editor; Word 2016/2019 — eskiroq, torroq tekshiruv; Word for the web — o'rnatilgan.
**Manba:** https://support.microsoft.com/en-us/office/microsoft-editor-checks-grammar-and-more-in-documents-mail-and-the-web-91ecbe1b-d021-4e9e-a82e-abc4cd7163d7

### Editor brauzer kengaytmasi va Edge'dagi Editor (Microsoft Editor browser extension)
**Nima:** Editor Microsoft Edge va Chrome uchun brauzer kengaytmasi sifatida mavjud: Gmail xatlari, ijtimoiy tarmoq postlari va vebdagi har qanday yozuvni tuzatishga yordam beradi. Edge'ning o'zida ham Editor o'rnatilgan (kengaytirilgan imlo, grammatika, matn bashorati).
**Qayerda:** Edge yoki Chrome kengaytmalar do'koni; Edge sozlamalari: `edge://settings/languages` → **Writing assistance**.
**Qadamlar:**
1. Kengaytmani o'rnating va Microsoft akkaunti bilan kiring (bepul — asosiy imlo/grammatika) yoki Microsoft 365 akkaunti bilan kiring (kengaytirilgan takliflar).
2. Edge'da: `edge://settings/languages` → **Writing assistance** ostida **Microsoft Editor** yoki **Basic** ni tanlang.
**Klaviatura yorliqlari:** manbada ko'rsatilmagan.
**Eslatmalar va cheklovlar (maxfiylik):**
- Microsoft Editor tanlanganda Edge yozilgan matnni Microsoft bulut xizmatiga yuboradi; imlo/grammatika uchun yuborilgan matn saqlanmaydi va qayta ishlangach o'chiriladi.
- **Use text prediction** yoqilgan bo'lsa, yozilgan belgilar va bashoratlar xizmat sifati uchun 30 kungacha keshlanadi; matn bashorati faqat ayrim til va hududlarda.
- **Basic** tanlansa, faqat qurilmadagi lokal imlo tekshiruvi ishlaydi, Microsoft bulutiga ma'lumot yuborilmaydi.
- Edge'dagi Editor veb-sayt o'zi imlo tekshiruvini qo'llamaydigan matn maydonlarida ishlaydi.
- Kengaytmaning o'zi haqidagi alohida sahifa ("Check grammar and spelling with the Microsoft Editor browser extension") sinab ko'rilgan manzilda 404 berdi — o'rnatish qadamlari to'liq tasdiqlanmadi.
**Versiya farqlari:** Edge va Chrome.
**Manba:** https://support.microsoft.com/en-us/office/microsoft-editor-checks-grammar-and-more-in-documents-mail-and-the-web-91ecbe1b-d021-4e9e-a82e-abc4cd7163d7

### Matn bashorati (Editor text predictions)
**Nima:** Editor yozayotganingizda keyingi so'z yoki iborani taxmin qilib, kulrang taklif ko'rsatadi.
**Qayerda:** Holat satri (status bar) → **Text Predictions: On**.
**Qadamlar:**
*Qabul qilish/rad etish:*
1. Taklifni qabul qilish: **Tab** yoki **o'ng strelka**.
2. Rad etish: yozishda davom eting yoki **Esc**.

*O'chirish (Word for Microsoft 365):*
1. Holat satrida **Text Predictions: On** ni bosing — Advanced options paneli ochiladi.
2. **Editing options** ro'yxatida **Show text predictions while typing** ni o'chiring.

*O'chirish (Word for the web):*
1. Holat satrida **Text Predictions: On** ni tanlang.
2. **Suggest words or phrases as I type** belgisini olib tashlang.
**Klaviatura yorliqlari:** Tab / Right-arrow — qabul qilish; Esc — rad etish. Mac: manbada ko'rsatilmagan.
**Eslatmalar va cheklovlar:**
- Qaysi tillarda ishlashi bu sahifada ko'rsatilmagan.
**Versiya farqlari:** "Applies to": Word for Microsoft 365, Word for the web.
**Manba:** https://support.microsoft.com/en-us/office/editor-text-predictions-in-word-7afcb4f3-4aa2-443a-9b08-125a5d692576

### Ovoz bilan yozish (Dictate)
**Nima:** Dictate — nutqni matnga aylantirish: mikrofon va barqaror internet bilan Word'da gapirib yozish. Qoralama, reja va qaydlar uchun tez usul.
**Qayerda:** **Home → Dictate**.
**Qadamlar:**
*Windows / Mac:*
1. Mikrofonli qurilmada Microsoft 365'ga kirgan holda hujjatni oching va **Home → Dictate** ni bosing.
2. Dictate tugmasi yonib, tinglay boshlashini kuting.
3. Gapiring — matn ekranda paydo bo'ladi.

*Web:*
1. **Home → Dictate**; **Dictate** tugmasini tanlang.
2. Gapiring; tugagach **Dictate** ni yana bosing.

*Ovozli buyruqlar:* diktovka paytida "Show more commands" deyilsa yordam paneli ochiladi. Buyruq toifalari: Punctuation (tinish belgilari), Editing, Navigation and Selection, Formatting, Creating lists and tables, Dictation commands, Symbols. Masalan: "delete" — kursordan oldingi oxirgi so'z/belgini o'chiradi; "delete that" — oxirgi aytilgan iborani; "bold last word", "underline last sentence"; "add comment [matn]" — izoh qo'shadi.

*Sozlamalar (tishli g'ildirak):* **Spoken Language** (til), **Microphone**, **Enable auto-punctuation** (til qo'llasa), **Filter sensitive phrases** (nozik iboralarni *** bilan yashirish).
**Klaviatura yorliqlari:** Mac: ⌥ (Option) + F1 — diktovkani boshlash. Windows: ALT + ` — diktovkani davom ettirish (manbada "resume dictation" uchun berilgan).
**Eslatmalar va cheklovlar:**
- Dictate faqat Microsoft 365 obunachilari uchun ("Can't find the Dictate button?" izohi).
- Sukut bo'yicha Dictate tili — hujjat tili.
- **Qo'llanadigan tillar (to'liq):** Chinese (China), English (Australia, Canada, India, United Kingdom, United States), French (Canada, France), German (Germany), Hindi, Italian (Italy), Japanese, Portuguese (Brazil), Spanish (Spain, Mexico).
- **Preview tillar** (aniqligi pastroq yoki tinish belgilari cheklangan bo'lishi mumkin): Arabic (Bahrain, Egypt, Saudi Arabia), Bulgarian, Chinese (Traditional, Hong Kong), Chinese (Taiwan), Croatian, Czech, Danish, Dutch (Netherlands), English (New Zealand), Estonian, Finnish, Greek, Gujarati (India), Hebrew, Hungarian, Irish, Korean, Latvian, Lithuanian, Maltese, Marathi (India), Norwegian (Bokmål), Polish, Portuguese (Portugal), Romanian, Russian, Slovak, Slovenian, Swedish (Sweden), Tamil (India), Telugu (India), Thai, Turkish (Turkey), Vietnamese.
- **O'zbek tili bu ro'yxatda YO'Q** (2026-12-12 holatiga).
- Maxfiylik: xizmat audio va transkripsiya matnini saqlamaydi; nutq Microsoft'ga faqat matn natijasini berish uchun yuboriladi.
**Versiya farqlari:** "Applies to": Word for Microsoft 365, Word for Microsoft 365 for Mac, Word for the web, Word 2024, Word 2024 for Mac, Word 2021, Word 2021 for Mac.
**Manba:** https://support.microsoft.com/en-us/word/dictate-your-documents-in-word-for-the-web

### Audio yozuvni matnga aylantirish (Transcribe)
**Nima:** Transcribe nutqni har bir so'zlovchi alohida ajratilgan transkriptga aylantiradi. Suhbat, intervyu yoki yig'ilishdan keyin vaqt belgili (timestamp) audioni qayta eshitish, transkriptni tuzatish va uni hujjatga qo'shish mumkin.
**Qayerda:** **Home → Dictate (ochiladigan menyu) → Transcribe**.
**Qadamlar:**
*Word'da yozib olish:*
1. **Home → Dictate → Transcribe**.
2. Transcribe panelida **Start recording**.
3. Mikrofon tugmasi ko'k hoshiyali bo'lib, vaqt hisoblagichi yura boshlaguncha kuting; aniq gapiring; panelni ochiq qoldiring.
4. Pauza/davom — mikrofon tugmasi.
5. Tugagach **Save and transcribe now** — yozuv OneDrive'ga saqlanadi va transkripsiya boshlanadi.

*Tayyor audio faylni yuklash:*
1. **Home → Dictate → Transcribe** → **Upload audio**.
2. Faylni tanlang. Qo'llanadigan formatlar: .wav, .mp4, .m4a, .mp3.
3. Transkripsiya tugaguncha panelni ochiq qoldiring (vaqt taxminan audio uzunligigacha).

*Transkript bilan ishlash:* tepada audio boshqaruvi (tezlik 2x gacha); vaqt belgisini bosib o'sha qismni eshitish; bo'lim ustiga borib **Edit transcript section** — matnni yoki "Speaker 1/2" yorlig'ini o'zgartirish (**Change all Speaker [x]** — hammasini), **Confirm**; butun transkriptni yoki alohida bo'limlarini hujjatga qo'shish.
**Klaviatura yorliqlari:** manbada ko'rsatilmagan.
**Eslatmalar va cheklovlar:**
- Word for Microsoft 365 (Windows)da faqat Commercial tenant'larda; Government tenant'lar uchun faqat Word for the web.
- Limit: Microsoft 365 obunasi — oyiga 300 daqiqagacha yuklangan audio; Microsoft Copilot litsenziyasi — oyiga 30 000 daqiqagacha.
- Vebda faqat yangi Microsoft Edge va Chrome'da ishlaydi.
- Yozuvlar OneDrive'dagi **Transcribed Files** papkasida saqlanadi (u yerdan o'chirish mumkin).
- Dictate'dan farqi: yozish paytida matn sahifada ko'rinmaydi; transkript hujjatga avtomatik qo'shilmaydi.
- Virtual qo'ng'iroqni yozishda garnitura ishlatmang (qurilma ovozi yozilishi uchun).
- 80+ lokal qo'llanadi (arab, bolgar, katalan, xitoy, xorvat, chex, dat, golland, ingliz, eston, fin, fransuz, nemis, yunon, gujarati, hind, venger, irland, italyan, yapon, koreys, latish, litva, malta, marathi, norveg, polyak, portugal, rumin, rus, slovak, sloven, ispan va b.); sahifa matnida "Uzbek" so'zi uchramadi.
**Versiya farqlari:** "Applies to": Word for Microsoft 365, OneNote for Microsoft 365, Word for the web, Microsoft 365 (My Office) for iPhone.
**Manba:** https://support.microsoft.com/en-us/office/transcribe-your-recordings-7fc2efec-245e-45f0-b053-2a97531ecf57

### Ovoz chiqarib o'qitish (Read Aloud, Speak)
**Nima:** Word qurilmaning text-to-speech (TTS) imkoniyati orqali matnni ovoz chiqarib o'qiydi — tahrir (proofreading), bir vaqtda bir necha ish qilish va yaxshiroq tushunish uchun. Vositalar: **Read Aloud** (hujjatning hammasi yoki bir qismi), **Immersive Reader**, **Speak** (faqat tanlangan matn; faqat Windows), Windows **Narrator**, macOS **Speech**.
**Qayerda:** **Review → Read Aloud**.
**Qadamlar:**
*Read Aloud:*
1. **Review → Read Aloud**.
2. Boshqaruv: **Play**, **Pause**, **Previous/Next** (abzaslar orasida), **Stop (x)**.
3. Sozlama (tishli g'ildirak): **Reading speed** slayderi; **Voice Selection** — ovoz.
4. Tanlangan matnni o'qitish: matnni belgilang → Read Aloud'ni ishga tushiring.

*Interactive Read Aloud (faqat Microsoft Copilot litsenziyasi egalari):* **Review → Read Aloud** — o'qish avtomatik boshlanadi; **Unmute** — Copilot'ga hujjat bo'yicha ovozli savol berish; **Mute**; o'qishga qaytish — **Play** yoki "Return to reading" deyish; sozlamalar "..." menyusida.
**Klaviatura yorliqlari:** Windows: Ctrl+Alt+Space — Read Aloud'ni boshlash; Ctrl+Space — Play/Pause; Ctrl+Left — joriy abzas boshiga; Ctrl+Left, Left — oldingi abzas boshiga; Ctrl+Right — keyingi abzas boshiga; Alt+Left — tezlikni kamaytirish; Alt+Right — oshirish. Mac: manbada ko'rsatilmagan.
**Eslatmalar va cheklovlar:**
- Read Aloud faqat Office 2019, Office 2021 va Microsoft 365'da.
- Qo'llanadigan tillar ro'yxati uchun sahifa Azure "Language and voice support for the Speech service" hujjatiga yo'naltiradi (bu sessiyada ochilmadi).
**Versiya farqlari:** Sahifada Windows, macOS, Web, Office for iOS, Office for Android yorliqlari bor; Speak — faqat Windows.
**Manba:** https://support.microsoft.com/en-us/word/listen-to-your-word-documents

### Immersive Reader (Immersive Reader)
**Nima:** O'qish va yozishni yengillashtiruvchi vositalar to'plami: matnni tinglash yoki uning ko'rinishini (oraliq, rang va h.k.) o'zgartirish. Hujjatning o'zi o'zgarmaydi — faqat ko'rinish.
**Qayerda:** **View → Immersive Reader**.
**Qadamlar:**
1. Hujjatni oching → **View → Immersive Reader** (to'liq ekranli rejim ochiladi).
2. Lentadan kerakli parametrni tanlang:
   - **Column Width** — satr uzunligini o'zgartiradi (diqqat va tushunishni yaxshilaydi).
   - **Page Color** — sahifa rangi (ko'z charchashini kamaytiradi).
   - **Line Focus** — bir vaqtda 1, 3 yoki 5 satrni ko'rsatadi.
   - **Text Spacing** — so'z, belgi va satrlar orasini kengaytiradi.
   - **Syllables** — bo'g'inlarga ajratib ko'rsatadi.
   - **Read Aloud** — o'qiyotganda har bir so'zni belgilab boradi; **Settings**: Reading speed, Voice Selection.
3. Hujjatga bosib o'qish/tahrirlashni boshlasangiz, lenta yig'iladi; yopish — **Close Immersive Reader**.
4. Til: **Review → Language → Language → Set Proofing Language**.
- Maslahat: hujjatning istalgan joyida o'ng tugma → **Read Aloud**.
**Klaviatura yorliqlari:** Read Aloud yorliqlari (yuqoridagi mavzu).
**Eslatmalar va cheklovlar:** manbada alohida ko'rsatilmagan.
**Versiya farqlari:** "Applies to": Word for Microsoft 365, Mac, Word for the web, Word 2024, Word 2024 for Mac, Word 2021, Word 2021 for Mac, Word 2019, Word for iPad, Microsoft 365 for iPhone.
**Manba:** https://support.microsoft.com/en-us/accessibility/word/use-immersive-reader-in-word

### Tarjima (Translate)
**Nima:** Word'ga o'rnatilgan Translator: tanlangan matnni yoki butun hujjatni boshqa tilga mashina tarjimasi qiladi.
**Qayerda:** **Review → Translate**.
**Qadamlar:**
*So'z yoki ibora:*
1. Matnni belgilang → **Review → Translate**.
2. Tilni tanlang — tarjima ko'rinadi.
3. **Insert** — tarjima belgilangan matn o'rniga qo'yiladi. Bir nechta tarjima varianti chiqsa, ochib ikki tildagi misolni ko'ring.

*Butun hujjat:*
1. **Review → Translate → Translate Document**.
2. Tilni tanlang → **Translate**. Tarjima qilingan nusxa alohida oynada ochiladi.
3. Asl oynada **OK**.

*Avtomatik taklif:* Word for Microsoft 365'da o'rnatilmagan tildagi hujjat ochilsa, Word tarjima qilishni o'zi taklif qiladi; **Translate** bosilsa, mashina tarjimasidagi yangi nusxa yaratiladi.
**Klaviatura yorliqlari:** manbada ko'rsatilmagan.
**Eslatmalar va cheklovlar:**
- Microsoft 365 obunachilari va Office 2021 uchun; internet va Office "connected experiences" yoqilgan bo'lishi kerak.
- 21Vianet boshqaradigan Microsoft 365'da mavjud emas.
- O'zbek tili: Azure Translator til jadvalida "Uzbek (Latin), uz" bor (qarang: B moduli) — Word'dagi til ro'yxatining o'zi bu sahifada keltirilmagan.
**Versiya farqlari:** "Applies to" ro'yxatida Word for Microsoft 365, Mac, Word for the web, Word 2024 for Mac, Word 2021 va b.; sahifada "Newer versions / macOS / Web" yorliqlari.
**Manba:** https://support.microsoft.com/en-us/office/translate-text-into-a-different-language-287380e4-a56c-48a1-9977-f2dca89ce93f

### Accessibility Assistant — hujjatni hamma uchun qulay qilish (Accessibility Assistant)
**Nima:** Accessibility Assistant yozish jarayonida fonda ishlab, qulaylik (accessibility) muammolarini aniqlaydi va holat satrida eslatma beradi: rasmga alt text, shrift rangi kontrasti, jadval sarlavhalari, uslublar va h.k.
**Qayerda:** **Review → Check Accessibility** (accessibility paneli ochiladi).
**Qadamlar:**
1. **Review → Check Accessibility** — panelda muammolarni ko'rib, tuzating.
2. *Kontrastli shrift rangi:* **Home** (Alt+H) → **Font** guruhi → **Font Color** yonidagi strelka → **High-contrast only** ni yoqing; rang ustiga borilganda kontrast past/yaxshi ekani ko'rsatiladi.
3. *Alt text:* rasm/video/shaklni tanlang → o'ng tugma → **View Alt Text** → o'ng panelda 1–2 gapli tavsif yozing; bezak bo'lsa **Mark as decorative**.
4. Sahifada yana quyidagi bo'limlar bor: jadval sarlavhalari (table headers), qat'iy kenglikdagi jadvallardan qochish, o'rnatilgan Title/Subtitle/Heading uslublari, paragraph banners, tushunarli giperhavola matni va ScreenTip, ro'yxatlar, gap va abzas oralig'i, Immersive Reader bilan sinash.
**Klaviatura yorliqlari:** Windows: Alt+H — Home tabi. Boshqasi manbada ko'rsatilmagan.
**Eslatmalar va cheklovlar:**
- Accessibility Assistant hozircha faqat Windows'dagi Microsoft Word'da mavjud; sahifadagi yo'riqlar faqat Windows versiyasiga tegishli.
**Versiya farqlari:** "Applies to": Word for Microsoft 365, Microsoft365.com, Microsoft 365 for iPhone (lekin matnda faqat Windows deyilgan).
**Manba:** https://support.microsoft.com/en-us/topic/make-your-word-documents-accessible-to-everyone-with-accessibility-assistant-e3221a99-e448-4770-9513-6e68ce9bd91a

### Tasdiqlanmagan vositalar: Researcher, Rewrite suggestions, Designer (topilmadi)
**Nima:** Topshiriqda so'ralgan uchta vosita bo'yicha rasmiy sahifa bu sessiyada o'qilmadi, shuning uchun ular haqida fakt yozilmadi.
**Qayerda:** topilmadi.
**Qadamlar:**
1. **Researcher** ("Research your paper easily within Word") — support.microsoft.com sahifasi 403 qaytardi; funksiyaning hozirgi holati tasdiqlanmadi.
2. **Rewrite suggestions** (Editor) — alohida sahifa ochilmadi; qayta yozish hozir rasmiy sahifalarda Copilot orqali tasvirlangan (yuqoridagi "Edit content and rewrite").
3. **Designer / rasm generatsiyasi** — faqat Copilot prompt namunasi ("Generate and insert an image") topildi.
**Klaviatura yorliqlari:** manbada ko'rsatilmagan.
**Eslatmalar va cheklovlar:**
- Darslikka kiritishdan oldin qayta tekshirish kerak (OCHIQ SAVOLLAR).
**Versiya farqlari:** manbada ko'rsatilmagan.
**Manba:** https://support.microsoft.com/en-us/word/copilot/rewrite-text-with-copilot-in-word

## Modul: B. O'zbek tili qo'llab-quvvatlanishi

### Office uchun o'zbek tili paketi (Language Accessory Pack — Uzbek (Latin))
**Nima:** Language Accessory Pack Microsoft 365'ga qo'shimcha interfeys tili, yordam va proofing tools (imlo tekshiruvi vositalari) qo'shadi. Rasmiy jadvalda o'zbek tili shunday berilgan: **Language:** Uzbek (Latin); **Culture:** uz-Latn-uz; **Native name:** o'zbekcha; **Extent of localization:** Partial (qisman); **Description:** paket ayrim ilovalar uchun tanlangan interfeys tilini o'z ichiga oladi va proofing tools'ni o'z ichiga oladi; **Links:** Download (32-bit), Download (64-bit).
**Qayerda:** support.microsoft.com → "Language Accessory Pack for Microsoft 365" sahifasi → **Step 1: Install the language accessory pack**.
**Qadamlar:**
1. Sahifada Office versiyangiz yorlig'ini tanlang: **Newer versions**, **Office 2019** yoki **Office 2016** (o'zbek tili uchala yorliqda ham bor).
2. "Which language do you need?" ro'yxatidan **Uzbek (Latin)** ni tanlang.
3. Arxitekturaga mos havolani bosing: **Download (32-bit)** yoki **Download (64-bit)**.
4. Yuklangan faylni ochib o'rnating.
5. O'rnatgach sozlash bo'yicha yo'riqni o'qing (jadvalning "Download Instructions" ustunida o'zbekcha matn: "Paketni o'rnatgandan so'ng uni qanday sozlash haqida o'qing").
**Klaviatura yorliqlari:** manbada ko'rsatilmagan.
**Eslatmalar va cheklovlar:**
- "Partial" — Microsoft 365'ning ayrim qismlari o'rnatilgan nusxa tilida ko'rinishda qolishi mumkin.
- Jadvalda faqat **Uzbek (Latin)** bor; "Uzbek (Cyrillic)" qatori sahifada uchramadi (sahifadagi "Cyrillic" so'zi faqat serb tili qatorlarida).
- Microsoft 365'ni tashkilot o'rnatgan bo'lsa, til paketini IT bo'limi o'rnatadi.
- Administratorlar uchun (Microsoft Learn): Microsoft 365 Apps qo'llaydigan tillar jadvalida "Uzbek (Latin), uz-Latn-UZ" bor, "Companion proofing languages" ustuni bo'sh. Faqat proofing tools'ni Office Deployment Tool orqali `ProofingTools` Product ID bilan o'rnatish mumkin (kamida Version 1803).
**Versiya farqlari:** Newer versions / Office 2019 / Office 2016 yorliqlari alohida.
**Manba:** https://support.microsoft.com/en-us/office/languages/language-accessory-pack-for-microsoft-365 ; https://learn.microsoft.com/en-us/microsoft-365-apps/deploy/overview-deploying-languages-microsoft-365-apps

### Translator'da o'zbek tili (Azure Translator language support)
**Nima:** Microsoft Translator (Azure Translator in Foundry Tools) til jadvalida **Uzbek (Latin)**, til kodi **uz** mavjud.
**Qayerda:** learn.microsoft.com → Azure Translator → Language support → "Translation" jadvali.
**Qadamlar:**
1. "Translation" jadvalida Uzbek (Latin) / uz qatorida belgilangan ustunlar: **Cloud – Text translation and Document translation** ✔; **Containers – Text translation** ✔; **Custom Translator** — bo'sh; **Auto Language Detection** ✔; **Dictionary**, **LLM translation**, **Adaptive custom translation** — bo'sh.
2. "Document translation: scanned PDF and image support" jadvalida: Uzbek (Latin), uz — manba til sifatida **Yes**, maqsad til sifatida **Yes**.
**Klaviatura yorliqlari:** manbada ko'rsatilmagan.
**Eslatmalar va cheklovlar:**
- Bu Azure Translator xizmati jadvali; Word'dagi **Review → Translate** ham Translator'dan foydalanadi, lekin Word ichidagi til ro'yxati alohida sahifada tasdiqlanmadi.
- Kirill yozuvidagi o'zbek tili jadvalda alohida qator sifatida ko'rinmadi.
**Versiya farqlari:** manbada ko'rsatilmagan.
**Manba:** https://learn.microsoft.com/en-us/azure/ai-services/translator/language-support

### Dictate, Transcribe va Copilot tillarida o'zbek tili (yo'q)
**Nima:** Rasmiy ro'yxatlar bo'yicha (2026-12-12): Dictate, Transcribe va Microsoft Copilot qo'llaydigan tillar ro'yxatida o'zbek tili yo'q.
**Qayerda:** tegishli support sahifalaridagi til ro'yxatlari.
**Qadamlar:**
1. **Dictate:** "Supported Languages" va "Preview languages" ro'yxatlarida o'zbek yo'q (to'liq ro'yxat — A modulidagi Dictate mavzusida). Turk (preview) va rus (preview) bor.
2. **Transcribe:** "80+ locales" ro'yxatida o'zbek uchramadi.
3. **Copilot** ("Supported languages for Microsoft Copilot", oxirgi yangilanish: 2026-yil sentabr) — ish/o'quv akkauntlari uchun: Albanian, Arabic, Bulgarian, Chinese (Simplified), Chinese (Traditional), Croatian, Catalan, Czech, Danish, Dutch, English (UK), English (US), Estonian, Filipino, Finnish, French (France), French (Canada), German, Greek, Hebrew, Hungarian, Icelandic, Indonesian, Italian, Japanese, Korean, Latvian, Lithuanian, Malay, Maltese, Norwegian (Bokmål), Polish, Portuguese (Brazil), Portuguese (Portugal), Romanian, Russian, Serbian (Cyrillic), Serbian (Latin), Slovak, Slovenian, Spanish, Spanish (Mexico), Swedish, Thai, Turkish, Ukrainian, Vietnamese, Welsh. Shaxsiy akkauntlar ro'yxati biroz torroq (Hindi qo'shilgan; Albanian, Filipino, Icelandic, Malay, Maltese, Serbian (Cyrillic) yo'q). O'zbek ikkala ro'yxatda ham yo'q.
**Klaviatura yorliqlari:** manbada ko'rsatilmagan.
**Eslatmalar va cheklovlar:**
- "Qo'llanadigan til" ta'rifi: shu tilda prompt kiritish, grounding ma'lumot bilan ishlash, natija chiqarish, to'liq lokalizatsiya va sifat sinovidan o'tganlik.
- Qo'llanmaydigan tilda Copilot "til qo'llanmaydi" xatosini berishi mumkin — interfeys o'sha tilga tarjima qilingan bo'lsa ham.
- Amaliy xulosa (bu — yig'uvchi izohi, rasmiy bayonot emas): o'zbekcha hujjatlarda Copilot natijasi kafolatlanmagan; darslikda Copilot mashqlarini ingliz/rus tilidagi matnlarda ko'rsatish ishonchliroq.
**Versiya farqlari:** manbada ko'rsatilmagan.
**Manba:** https://support.microsoft.com/en-us/word/dictate-your-documents-in-word-for-the-web ; https://support.microsoft.com/en-us/office/transcribe-your-recordings-7fc2efec-245e-45f0-b053-2a97531ecf57 ; https://support.microsoft.com/en-us/topic/supported-languages-for-microsoft-copilot-94518d61-644b-4118-9492-617eea4801d8

