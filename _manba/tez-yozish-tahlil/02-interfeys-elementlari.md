# TypingClub / edclub — interfeys elementlari (ekran-ekran, tugma-tugma)

Manba: edclub.com mehmon rejimida o'zim ochib ko'rgan ekranlar + Help Center. Sana: 2026-12-10.
Belgilar: ✅ o'zim ko'rdim · 📄 faqat yordam hujjatidan · ⚠️ ko'rib bo'lmadi (hisob/PRO talab qiladi yoki sayt ishga tushirmadi).
Umumiy: sayt SPA (bitta sahifali ilova), mobil-birinchi tartib, ingichka chap panel, oq/och fon, yumshoq burchakli kartalar, to'q ko'k-kulrang asosiy tugma (pill), logotip — to'q sariq qush.

---

## 0. Foydalanuvchi yo'li (flow) — qadam-baqadam

1. typingclub.com (marketing) → **Get Started** → avtomatik **mehmon sessiyasi** (login_token) → `/student/course/3` (Typing Jungle xaritasi).
2. Mehmon 1-darsni (video) ochadi; qolganlari qulflangan. Yoki **placement test** boshlaydi.
3. Dars → bosqichlar (video / yangi tugma / blok / matn) → natija → keyingi dars.
4. Progressni saqlash uchun **Sign up** (tug'ilgan oy/yil so'raladi → maxfiylik sozlamalari) yoki **Log in** (Google / Clever / Office 365 / email-parol).
5. Maktab hisobi alohida: maktab kodi/URL orqali (`schoolname.typingclub.com`).

## 1. Marketing bosh sahifa (typingclub.com) ✅

| Element | Vazifa |
|---|---|
| Logo "TypingClub" | edclub/typingclub sahifasiga |
| **Get Started** (tugma, 3 joyda) | Mehmon sessiyani ochib kursga o'tkazadi |
| School Edition | maktab sahifasi |
| Store | store.edclub.com (do'kon) |
| **Language ▾** | 21 til ro'yxati (har biri shu tildagi kursga olib boradi) |
| Login | /signin |
| Hero: "Learn Touch Typing for ..." | (sarlavhada so'zlar almashib turadi) + Get Started |
| Statistika bloki | 23M+ o'quvchi, 50 000+ maktab, 300 000+ o'qituvchi |
| "How does it work?" | 5 yulduz haqida matn |
| "Do I need an account?" | hisobsiz ishlash haqida |
| "Inside TypingClub" | 9 ta imkoniyat kartasi: o'yin, qo'l yo'riqnomasi, daraja/badge/yulduz, qulaylik, interaktiv, ovoz, Typing Playback, Google for Education, 100% onlayn |
| "More lesson plans" | Dvorak · Typing for Kids (Jungle Junior) · Left/Right Hand |
| "Animated story typing" | Going Solo · Ava & the Rabbit · Perfect Match |
| "Language series" | Spanish · French · German + katalog havolasi |
| Spelling & Vocabulary e'lon bloki | boshqa mahsulotga |
| School Edition bloki + "Learn more" | maktab sahifasiga |
| Maktab logotiplari | ishonch belgisi |
| Footer | manzil, telefon, email, Privacy, Terms, Find your School, Tutorials, Individual Premium, About us |

## 2. Kurs sahifasi (darslar xaritasi) `/student/course/3` ✅

**Yuqori panel**
- Chapda: **logo** (→ Dashboard), kurs nomi ("Typing Jungle").
- **Score** (kubok + son) va **Progress %** (o'q ikonkasi).
- O'ngda: **Change background** (gul/barg ikonkasi) va **Menu** (☰).

**Chap vertikal panel (4 ikon + orqaga o'q)**
| Ikon | Tooltip | Vazifa |
|---|---|---|
| ← | (orqaga) | Dashboard'ga |
| 2×2 katak | Lessons | Darslar xaritasi (joriy ko'rinish) |
| Ustunlar | Course stats | `/stats` — statistika (bo'sh holatda: "Your stats will appear here as soon as you start practicing." + rasm) |
| Ro'yxat | **Outline** | Oyna: bo'limlar ro'yxati (raqam, nom, kichik izoh, masalan "Basic Level 1 — Goal 21 WPM"); bosilsa shu bo'limga o'tadi |
| Joy belgisi | Placement test | Joylashtirish testi |

**Asosiy maydon**
- **Placement test kartasi:** rasm + "Take the placement test to find out where to start." + tugma *Start placement test*.
- **Dars kartalari** (3 ustunli panjara, mobil): katta raqam (01…), **ikonka** (turiga qarab), nom, 🔒 qulf. Dars turi ikonlari: video-qutisi (tanishtiruv), **ochiq quti** (yangi tugmalar), **lupa** (Review), **sekundomer** (Practice), **havo shari** (Play — o'yin). Joriy dars ustida qora **"Get started"** tooltip.
- Bo'lim sarlavhalari (Home Row, Top Row, …, "Basic Level 1" + "Basic Keys (Goal 21 WPM)").
- Tugallangan dars: "Lesson completed", qulflangani: "Lesson is locked" (ekran o'quvchilar uchun aria-yorliqlar).
- Orqa fon: mavsumiy rasm (qor, daraxt) — bo'limlar bo'ylab parallaks tarzida davom etadi.
- Pastki o'ng burchak: **fikr-mulohaza (chat) tugmasi**.

**Fon oynasi (Background)** ✅
- Sarlavha, ✕, **toifa ro'yxati**: *Basic*, *Pro*, *Achievements* (yutuq evaziga ochiladigan fonlar).
- Basic ichida: **Seasons** (By season — hozirgisi "Current", Spring, Summer, Autumn, Winter), **Occasions** (Christmas va h.k.).
- O'ngda **jonli oldindan ko'rish**; pastda **Cancel / Select**.

## 3. Menyu (☰) ✅
Sign up · Log in · **Settings** · **Accessibility** · til tanlash ("English (EN)") · Privacy policy. (Kirgan foydalanuvchida Sign up/Log in o'rniga profil/chiqish bo'ladi 📄.)

## 4. Dars ekrani (player) ✅

**Yuqori panel:** ‹ orqaga (kursga) · dars nomi ("2. Keys f & j") · **Restart** (↻) · **Keyboard** (klaviatura ikoni) · **Hand guide** (qo'l ikoni) · **Sound** (karnay) · **Settings** (tishli g'ildirak) · ☰.

**Ikonlar ochadigan mini-oynalar**
| Ikon | Oyna ichida |
|---|---|
| Keyboard | "Keyboard" yoq/o'ch kaliti + **Keyboard layout** tanlagich ("United States", qidiruvli) |
| Hand | 3 variant kartochka: **Both hands / Left hand / Right hand** |
| Sound | Klaviatura ovozi va voice-over kalitlari (sozlamalar bilan bir xil) 📄 |
| Settings (⚙) | **Block on error(s)** kaliti (xato qilsa to'xtab turadi) |
| Restart | Darsni boshidan yuklaydi |

**Pastki panel:** ← **Previous** · **progress chizig'i** (yashil to'ladi) · **Skip →** (qadam tugagach **Continue →** to'q rangli) · fikr-mulohaza tugmasi.

**Dars qadamlari (bitta darsning ichidagi ekranlar)** ✅
1. **Video qadam** (1-dars): to'liq ekran video; pastda ⏸ Pause · 🔊 ovoz · **seek chizig'i** · qolgan vaqt (−1:13) · **CC** (subtitr) tugmasi; yuqorida ‹ va ☰.
2. **New key introduction:** kichik yorliq "NEW KEY INTRODUCTION"; jumla "Type the [ ] key using your left index finger." (bo'sh katak to'g'ri tugma bosilganda to'ladi va sariq rangga o'tadi); ekran klaviaturasi, kerakli tugma **ko'k nur** bilan pulsatsiya; **qo'llar shaffof kontur**, kerakli barmoq ko'k.
3. Har yangi tugma uchun alohida qadam (f chap ko'rsatkich → j o'ng ko'rsatkich), keyin **mashq qadami**.
4. **Block typing:** har belgi alohida katak (f f f f j j j), joriy katak tagida ko'k chiziq, klaviaturada keyingi tugma ko'k; qo'llar yashirinadi (mashq qadamida).
5. **Standard typing** (placement test'da ko'rdim) ✅: monospace matn kartasi (4 qator), chapda boshlang'ich **"Start Typing"** ko'k tooltip, kursor tagchiziq; o'ngda **Accuracy % (nishon ikonkasi)** va **Speed wpm (spidometr ikonkasi)** jonli ko'rsatkichlar; pastda **Stop test** tugmasi.
6. **Natija ekrani** ⚠️ (yulduz, WPM, aniqlik, "keyingi dars" — hujjatlarda bor, o'zim ko'ra olmadim).
7. Dars turlari: oddiy / blok / dinamik / anchoring / o'yin / video / hikoya / kod 📄.

**Dars ichidagi xatti-harakatlar:** to'g'ri tugma → belgi yoritiladi/keyingisiga o'tadi; xato → xato belgi, aniqlik pasayadi; "Block on error" yoqiq bo'lsa to'g'ri tugma bosilmaguncha o'tmaydi 📄✅; Backspace — sinf/qulaylik sozlamasiga ko'ra.

## 5. Placement test ✅
- Sahifa: markazda kartochka (rasm + "Take the placement test to find out where to start." + izoh "series of short exercises to best place you in the lesson plan" + **Start Test**), pastda **← Back**.
- Test ekrani: sarlavha "Placement test | Typing Jungle", matn kartasi + Accuracy/Speed paneli + **Stop test**.
- Natija: mos darsgacha ochadi (o'tilganlar uchun yulduz berilmaydi) 📄.

## 6. Sozlamalar sahifasi `/student/account/settings` ✅
Yuqorida **"Settings ▾"** ochiladigan ro'yxat (Settings / Accessibility). Bo'limlar (yig'iladigan kartalar):
- **General → Appearance:** Light mode · Dark mode · System (3 tugma).
- **Typing:**
  - Keyboard kaliti (Enabled).
  - **Keyboard layout** (qidiruvli tanlagich).
  - **Keyboard style** — 8 ta kichik rasmli karta: Glass, Marble, Cartoon, Classic, Modern, Wobbly, Standard (joriy), Colorful.
  - **Hand guide** kaliti + Both hands / Left hand / Right hand.
  - **Audio & sound:** Keyboard sound kaliti; Voice over kaliti (Disabled).
  - **Appearance:** Font size — A Small / Default / Large / Extra large; **Accessible font size (XXL)** kaliti.

## 7. Accessibility sahifasi ✅
Sarlavha + izoh; guruhlar **Vision / Hearing / Hands**; har variant — kartochka-kalit, ostida "Activates / Deactivates" matni:
Low vision · Dyslexic · Blind · Hard of hearing · Right hand only · Left hand only (tafsilot — 1-hujjat, 7-bo'lim).

## 8. Login `/signin` ✅
Sarlavha "Login Individual Edition"; matn "For school accounts… Look up your school code."; tugmalar **Sign in with Google / Clever / Office 365**; "OR"; maydonlar **Username/Email**, **Password** (ko'z ikonkasi — parolni ko'rsatish); **Forgot password?**; **Log in** (to'ldirilmaguncha o'chiq); "Don't have an account? Sign up".

## 9. Sign up `/signup` ✅ (birinchi qadam)
"When is your birthday?" — izoh "birth date to set up the right features and privacy settings"; **Month** va **Year** tanlagichlar; **Confirm**; Privacy policy havolasi; "Already have an account? Log in". (Keyingi qadamlar — ro'yxatdan o'tmadim ⚠️.) Yoshga qarab maxfiylik (bolalar uchun COPPA) rejimi yoqiladi 📄 taxmin.

## 10. Dashboard (Home) `/student/` ✅
"Hello, there" salomlashuv · **+ Add more content** tugmasi · **Recommended for you** — kurs kartalari: nom, dars soni, foydalanuvchilar soni (701 Lessons 328M+ Typing Jungle; 511 Lessons Jungla de Teclas; 22 Lessons Ava and the Rabbit; 20 Lessons Going Solo) · **View more**.

## 11. Kurs "vitrina" sahifasi `/library/<kurs>` ✅
Marketing bloki: kichik sarlavha ("Online Dvorak Typing Program"), H1, izoh, **Get started**, katta rasm, tavsif, **Category / Language / Grades / Lessons / Learners** jadvali, "Created by edclub" bloki, "How does it work?" va "Do I need an account?" savol-javoblar, **Related Courses** (karta: nom, sinflar, til, dars soni, foydalanuvchilar, qisqa izoh).

## 12. O'qituvchi/maktab paneli (School Edition) 📄 ⚠️ (ko'rmadim, hisob kerak)
- Tab'lar: Classes · Students · Typing Tests · Analytics · Scoreboard; sinf ichida: Overview · Assignments (Options: placement test, difficulty ±WPM, min accuracy, lesson range) · Scoreboard · Reports · Settings · Students.
- Class Settings: scoreboard ko'rinishi, backspace, klaviatura, pacing, kunlik maqsad vaqti, qulflash.
- Student profil: Overview (badge'lar), Progress (Adjust Difficulty), Activity Log (Play = playback, ✕ = o'chirish), Reports → Typing Performance Analysis (Progress Overview, Keyboard Mastery, Finger Mastery, Speed & Accuracy per Character, Class Placement), Edit Student → Accessibility.
- Typing Tests: Add Test formasi (nom, tavsif, sana oralig'i, matn + muqobil matnlar, kimlar uchun, urinishlar, vaqt chegarasi, o'tish talabi, backspace o'chirish, sertifikat).
- Roster: qo'lda, CSV, sinf kodi, Clever/ClassLink/Google Classroom/sFTP; login kartalari.
- Kontent muharriri: drag&drop dars/o'yin/video/test, kutubxona yaratish.

## 13. Hisob "nima, qaysi tartibda ishlaydi" — qisqa algoritm sxemasi

```
Kirish → (mehmon | hisob)
 → Kurs tanlash (Dashboard/kutubxona)  [yoki Placement test → ochilgan darslar]
 → Dars xaritasi (qulflar: oldingi dars o'tilsa keyingisi ochiladi)
 → Dars:  video | yangi tugma (blok) | mashq | o'yin | dinamik | anchoring
 → Natija: aniqlik% va WPM → yulduz (1–5)  [min. aniqlik + tezlik maqsadi; 100% + maqsad = 5★]
 → Yulduz yetarli bo'lsa keyingi dars ochiladi; bo'lmasa qayta urinish
 → Statistika (Score, Progress %, Course stats), badge, fon-yutuqlar
 → Har bo'lim oxirida "Dynamic Practice": zaif juftliklardan matn tuziladi
```

## 14. Ko'rilmagan joylar (halollik uchun)
- **Natija ekrani, o'yinlar, badge sahifasi, Premium narxlari, o'qituvchi paneli** — kirish/hisob yoki PRO kerak; ro'yxatdan o'tmadim.
- Dars ichidagi haqiqiy yozish: saytga yuborilgan sintetik tugma bosishlari qabul qilinmadi, shuning uchun dars to'liq o'tmadi.
- Ovoz mini-oynasi ichini ekranda ushlab ko'ra olmadim; mazmuni sozlamalar sahifasidagi bilan bir xil deb olindi.
