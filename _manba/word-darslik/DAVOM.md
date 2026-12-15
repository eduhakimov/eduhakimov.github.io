# Word darslik — davom ettirish yozuvi (2026-12-12)

Bu fayl keyingi sessiya/suhbat uchun holat va rejani saqlaydi. Hozircha faqat MATERIAL YIG'ISH bosqichi; sayt sahifasi qurilmagan.

## Vazifa
Microsoft Word bo'yicha uch darajali darslik (1-Foydalanuvchi, 2-Mutaxassis, 3-Ekspert) uchun faqat RASMIY manbalardan (support.microsoft.com, learn.microsoft.com, lex.uz va h.k.) o'zbekcha (lotin) matn materiali. Har mavzuda manba URL; topilmaganini o'ylab topmang. Mualliflik huquqi: o'z so'z bilan qayta bayon. Ko'rsatma: `_qismlar/_KORSATMA.md`. Foydalanuvchining qo'shimcha talabi: `_qismlar/_foydalanuvchi-talabi.md` (real akademik/ish yuritish hujjatlari, hotkey, xato topib tuzata olish, AI va kengaytmalar, Z avlod).

## Qismlar holati (`_qismlar/`)
| Fayl | Holat | Mavzu |
|---|---|---|
| a1-interfeys-fayllar | TAYYOR | 42 |
| a2-matn-formatlash-sahifa | YARIM (REJA/MANBALAR/OCHIQ yo'q) | 5 / kerak ≥30 |
| a3-jadval-rasm-obyektlar | TAYYOR | 57 |
| b1-uslublar-tuzilma | YARIM | 10 / kerak ≥25 |
| b2-havolalar-ilmiy-apparat | TAYYOR | 32 |
| b3-taqriz-mailmerge-himoya | TAYYOR | 50 |
| c1-maydon-kodlari | TAYYOR | 94 |
| c2-formalar-vba-shablonlar | YARIM | 19 / kerak ≥30 |
| c3-openxml-xavfsizlik-tiklash | YARIM | 21 / kerak ≥30 |
| d1-yorliqlar | TAYYOR | 35 bo'lim |
| d2-imtihon-maqsadlari | TAYYOR | MO-100/110/101/111 |
| e1-akademik-talablar | TAYYOR | 17 |
| e2-ish-yuritish-talablari | TAYYOR | 22 |
| e3-ai-kengaytma-avtomatlashtirish | YARIM | 18 / kerak ≥35 |
| e4-xato-topish-tuzatish | YOZILMAGAN | kerak ≥30 |

## Qolgan ish (token bo'lganda)
1. Yarim qismlarni to'ldirish: a2, b1, c2, c3, e3; e4 ni yozish. Har biri uchun mavjud faylni o'qib, yetishmaydigan mavzularni qo'shish; oxirida REJA, MANBALAR (sana), OCHIQ SAVOLLAR. Agentlarni bittadan ishga tushiring (parallel ko'p agent limitni tez to'ldirdi). Fable limiti 2026-12-15 02:00 (Toshkent) da tiklanadi; sonnet bilan ham bo'ladi.
2. Yakuniy fayllarni yig'ish: `00-reja.md` (uch daraja, real loyihalar atrofida), `1-foydalanuvchi.md`, `2-mutaxassis.md`, `3-ekspert.md`, `yorliqlar.md`, `manbalar.md`, `ochiq-savollar.md` — `_qismlar` dan.
3. Tuzatish kerak: a1 da Mac ⌘N / ⌘O yorliqlari 6- va 7-mavzularda tasdiqlangandek yozilgan, aslida manbada tasdiqlanmagan.
4. Keyin (alohida bosqich): darslik sahifasini qurish; Word kartochkasiga "Darslik" havolasini qo'shish.

## Diqqat qilinadigan ochiq savollar (qisqacha; to'liqi har qism oxirida)
- GOST matnlari, MLA/IEEE shabloni, kurs ishi/tezis talablari, OAK titul shakllari topilmadi (e1).
- O'z DSt 1157:2008 matni ochilmadi; hoshiya/shrift qiymatlari yo'q; bildirgi, tushuntirish xati, tarjimai hol, ariza shakllari tasdiqlanmadi (e2).
- support.microsoft.com ketma-ket so'rovlarda 403 beradi: curl bilan sekin, pauza bilan oling.
- Word buyruq yo'llari e1/e2 da Microsoft manbasidan alohida tekshirilmagan.
- Rasmiy sahifalar orasida ziddiyatlar (masalan Word for the web) — har qism oxirida.

## Seshanbadan keyingi tejamkor reja (agentsiz, bittadan, kichik qadamlar)
Qoida: parallel agent yo'q; bir seansda 1 qadam; har qadamdan keyin to'xtash; katta fayllarni to'liq o'qimaslik (faqat `grep '^### '` bilan mavzu ro'yxati); Fable o'rniga Sonnet.
1. (kichik) Yakuniy fayllarni skript bilan yig'ish: `_qismlar` dan `yorliqlar.md` (=d1), `manbalar.md` (barcha MANBALAR jadvallarini birlashtirish), `ochiq-savollar.md` (barcha OCHIQ SAVOLLAR) — Python skripti, model o'qimaydi. a1 dagi Mac ⌘N/⌘O ni tuzatish.
2. (kichik) `00-reja.md` va `1-/2-/3-*.md` — faqat REJA jadvallaridan va mavzu sarlavhalaridan daraja bo'yicha taqsimlab, skript bilan yig'ish (d2 dagi "Darajalarga taqsimlash" jadvaliga tayanib).
3. (o'rta) e4 ni yakunlash: 11 mavzu bor → ≥30 gacha, oxiriga algoritm + REJA/MANBALAR/OCHIQ. Bitta sessiya.
4. (o'rta) a2 (5→30 mavzu), keyin alohida sessiyada b1 (10→25). Har sessiya ≤10 sahifa o'qish.
5. (o'rta) c2 (19→30), c3 (21→30), e3 (18→35): har biri alohida sessiya.
6. (so'ng) sayt sahifasini qurish — alohida bosqich, bu yig'ish tugagach.
Tejash usuli: ish qancha kerak bo'lsa shuncha; ≥ mavzu sonini kamaytirib bo'lsa ham to'liq oxiriga yetkazish afzal (3 majburiy bo'lim bilan).

## YANGILANISH 2026-12-15
- BAJARILDI: 1–2-qadamlar (skript): `00-reja.md`, `1-foydalanuvchi.md`, `2-mutaxassis.md`, `3-ekspert.md`, `4-amaliy-hujjatlar-va-ai.md`, `yorliqlar.md`, `imtihon-maqsadlari.md`, `manbalar.md`, `ochiq-savollar.md` yig'ildi. a1 dagi Mac ⌘N/⌘O "tasdiqlanmagan" deb tuzatildi.
- Skript: qismlar to'ldirilgach qayta ishga tushiriladi (`yig.py`, scratchpad'da; kerak bo'lsa qayta yoziladi: `_qismlar/*.md` dan REJA/MANBALAR/OCHIQ SAVOLLAR bo'limlarini ajratib, daraja fayllariga birlashtiradi).
- QOLDI (agentsiz, bittadan): e4 (11→≥30), a2 (5→30), b1 (10→25), c2 (19→30), c3 (21→30), e3 (18→35); har biri oxirida REJA/MANBALAR/OCHIQ yozilsin; keyin skriptni qayta ishga tushirish.
- Yangi suhbatda boshlash tavsiya: bu suhbat konteksti juda katta (har chaqiruv qimmat).

## YANGILANISH 2026-12-15 (kechqurun, Sonnet)
Barcha 6 qism to'ldirildi va yakuniy fayllar `yig.py` (shu papkada; `python yig.py`) bilan qayta yig'ildi. Zaxira: `_zaxira/` (eski yig'ma). Mavzu soni: a2 20, b1 17, c2 28, c3 27, e3 23, e4 17.
Maqsad (≥25–35) bo'yicha yetishmaydi: a2 (-10), b1 (-8), c2 (-2), c3 (-3), e3 (-12), e4 (-13). Sabab: rasmiy sahifa topilmagani yoki WebSearch'da faqat forum (Q&A) chiqqani; yetishmaydigan mavzular har qism OCHIQ SAVOLLAR da sanalgan.
Keyingi qadam: yetishmaydigan mavzularni shu ro'yxat bo'yicha qo'shish (masalan e4: TOC yangilash, F9 maydonlar, Track Changes, raqamlash ro'yxati; e3: Quick Parts/AutoText, Power Automate+Word), so'ng `python yig.py`.

## YANGILANISH 2026-12-15 (2-tur)
e4 17→23 qo'shildi (maydonlar F9, mundarija, imlo tili, avto-til, tahrirlarni qabul/rad, iPad tahrir). Yakuniy fayllar (`00-reja`, `1-…4-`, manbalar, ochiq-savollar) bu turdan keyin QAYTA YIG'ILMADI: word-sahifa sessiyasi ishlayotgan edi. Tugagach `python yig.py` ishga tushiring.
Hali kerak: a2 20→30, b1 17→25, c2 28→30, c3 27→30, e3 23→35, e4 23→30. Eslatma: WebSearch ko'pincha forum (Q&A) beradi; rasmiy slug'larni f.py bilan to'g'ridan-to'g'ri sinash yaxshiroq. Kontekst to'lib ketgani uchun yangi sessiyada davom eting.

## SAYT HOLATI (2026-12-15) — jonli: https://eduhakimov.github.io/word/
- Qurish: `python _manba/word_qurish.py` (sayt ildizidan) — `_qismlar/*.md` + `yorliqlar.md` dan `word/*.html`, `word/qidiruv.json` hosil qiladi. Dizayn: `word/word.css`, `word/word.js`.
- 1-bosqich: TUGAL qismlar jonli — a1, a3, b2, b3, c1, e1, e2 + yorliqlar (337 bo'lim, 67 sahifa). Bosh sahifadagi Word kartochkasi `word/` ga olib boradi.
- "Tez orada" ko'rsatilganlar: a2, b1, c2, c3, e3, e4.
- Yangi qism tayyor bo'lganda: `word_qurish.py` dagi `QISMLAR` ro'yxatida shu qism uchun `False` ni `True` qiling, skriptni ishga tushiring, `sitemap.xml` ga yangi sahifalarni qo'shing, commit va push.

## YANGILANISH 2026-12-15 (3-tur, Sonnet, subagentsiz)
Qo'shildi: a2 20→32, b1 17→25, e3 23→35 (har biri yangi modul + REJA/MANBALAR/OCHIQ qatorlari). Yakuniy fayllar (`00-reja`, `1-…4-`, manbalar, ochiq-savollar) QAYTA YIG'ILMADI (word-sahifa ishlayotgan edi); tugagach `python yig.py`.
Hali kerak: c2 28→30, c3 27→30, e4 23→30. Eslatma: support sahifa slug'larini WebSearch (`allowed_domains: support.microsoft.com`) bilan topib, curl bilan oling; Style Inspector/Organizer/Copilot Studio uchun rasmiy sahifa topilmadi (OCHIQ SAVOLLAR da).

## YANGILANISH 2026-12-15 (4-tur, Sonnet, subagentsiz)
Qo'shildi: e4 23→31, c2 28→30, c3 27→30 (har birida REJA/MANBALAR/OCHIQ yangilandi). `python yig.py` bilan yakuniy fayllar qayta yig'ildi (word-sahifa idle edi). Saytga (`word/`) tegilmadi, commit/push qilinmadi.
Maqsad bo'yicha hamma qism ≥30 (a2 32, b1 25, e3 35). Eslatma: c2 da UserForm/Application events/AutoNew/Building Blocks, c3 da Encrypt with password/Mark as Final topilmadi (OCHIQ SAVOLLAR). Keyingi: sayt qismlarini yangilash (`word_qurish.py` da a2, b1, c2, c3, e3, e4 ni True qilish).
