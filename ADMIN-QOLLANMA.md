# eduhakimov.github.io: sayt boshqaruvi bo'yicha to'liq qo'llanma (administrator uchun)

Bu fayl yangi Claude sessiyasi (boshqa hisob, boshqa kompyuter) saytni noldan, to'liq administrator sifatida davom ettirishi uchun. Foydalanuvchi yangi Claude'ga "ADMIN-QOLLANMA.md ni o'qib chiq va saytni to'liq tekshir" deydi. Repo ochiq, shuning uchun bu yerda parol, token yoki maxfiy kalit YO'Q va yozilmaydi.

## 1. Egasi va ish qoidalari
- Egasi: Bahtiyorjon Hakimov (ADU o'qituvchisi). Sayt: https://eduhakimov.github.io (GitHub Pages, repo: `eduhakimov/eduhakimov.github.io`, shoxobcha `main`).
- Sayt ishlari faqat **eduhakimov@gmail.com** hisobi bilan bajariladi (GitHub, Google, YouTube).
- Foydalanuvchi bilan **o'zbekcha**, "siz" deb, emojisiz gaplash. Bajarilgan ishni qisqa, aniq va halol hisobot qil: tekshirmagan narsangni "tekshirdim" dema.
- Dizayn: tungi (dark) rejim, minimalistik, zamonaviy, gradientli; rang, shrift va joylashuvga alohida e'tibor. Topshirishdan oldin natijani brauzerda o'zing ko'rib tekshir.
- Parol, token, kalitni hech qachon kiritma, o'qima, yozma. Hisoblardan **chiqma** (sign out yo'q), brauzer cookie'larini tozalama. Kirish kerak bo'lsa foydalanuvchi o'zi kiradi.
- Saytga o'zgarish yuborish (push) foydalanuvchi buyurgan ishlar uchun. Ommaga ochiq kontent (YouTube Public, e'lon) faqat foydalanuvchi so'raganda.
- Hamma ish "jonli" saytda tekshiriladi: push dan keyin 30-90 soniya kut, keyin tekshir.
- Veb sifat: header/hero/kenglik bir xil (1180px), telefon va sekin internetda tez ochilishi, shrift fallbacklari, yorug'/qorong'u rejim.
- Yangi sahifa nomlari: lotin, kichik harf, defis (pastki chiziq va 0 raqami ishlatilmaydi).

## 2. Arxitektura
- Statik sayt, server yo'q: faqat HTML/CSS/JS/JSON. GitHub Pages `main` shoxobchasidan o'zi nashr qiladi (kesh ~10 daqiqa: `max-age=600`).
- **Alohida repolar** (asosiy repoda `.gitignore` da, lekin jonli saytda shu domen ostida ishlaydi): `word/` (eduhakimov/word), `lingvix-reading/` (eduhakimov/lingvix-reading), `lingvix-vocabulary/` (eduhakimov/lingvix-vocabulary). Har birini o'z papkasida alohida commit/push qilasiz.
- Mahalliy-only (omborda yo'q, mualliflik sababli): `_manba/word-darslik/_kitob/` (kitob matni). Uni yo'qotmang, zaxira nusxasini saqlang.
- Asosiy bo'limlar: `ishlar/` (loyihalar), `qollanmalar/` (qo'llanmalar, jumladan `ijtimoiy-faollik-indeksi.html` IFI to-do), `oyinlar/` (Steam o'yinlari), `lingvix/`, `testlar/`, `galereya/`, `haqida/`, `huquq/` (mualliflik shartlari), `audio/`, `fonts/`, `data/`, `scripts/`, `qidiruv/`, `i18n/`.
- Sayt xaritasi: `python scripts/sitemap_qurish.py` (sitemap.xml, sitemap-asosiy.xml va kurs xaritalarini qayta quradi). Yangi sahifa qo'shilganda va katta o'zgarishdan keyin ishga tushiring.
- Offline: `sw.js` faqat internet uzilganda `offline.html` ko'rsatadi. `404.html` bor.

## 3. Sayt qobig'i (har sahifada majburiy)
- Har sahifa `mavzu.js` ni ulaydi (u `eh-uy.js`, qidiruv, GoatCounter va `huquq.js` ni yuklaydi): chap-pastdagi tugmalar, fasl foni, bosh sahifaga o'tish, ko'rinish sozlamalari, qidiruv, til tanlash, mualliflik izohi.
- Tekshirish: `python scripts/qobiq-tekshir.py` (hisobot), `--tuzat` (yo'q sahifalarga o'zi qo'shadi). Istisno: `word/panel/`.
- Tillar: UZ, EN, RU, 中文. `i18n.js`: `data-i18n` atributlari, `window.I18N_D.push({en,ru,zh})` tarjima lug'atlari, `I18N.set(lang)`, `?lang=` va `localStorage eduhakimov.lang`. Yangi matn qo'shsangiz uch tilga tarjima ham qo'shing.
- Mualliflik himoyasi: `LICENSE`, `huquq/index.html` (4 tilda shartlar, 1.0 versiya), `huquq.js` (pastki izoh va meta teglar). Tijorat maqsadida foydalanish taqiqlangan, ko'chirganda muallifga havola majburiy. Rasmiy mualliflik guvohnomasini foydalanuvchining o'zi rasmiylashtiradi; uni o'ylab topib yozma.
- Shriftlar o'zimizda (`fonts/`, Manrope va Unbounded, OFL), `unicode-range` bilan; fallbackli.
- `zoom:var(--zs,1)` ishlatiladigan sahifalarda max-width va padding `--zs` ga bo'linadi (header bilan kenglik mos kelishi uchun). `backdrop-filter` li nav ichida `position:fixed` ishlamaydi, drawer nav tashqarisida turadi.

## 4. O'yinlar tizimi (`/oyinlar/`)
Fayllar: `oyinlar/oyinlar.js`, `oyinlar.css`, `index.html`; ma'lumot `data/steam/*.json`, sozlama `data/oyinlar.json`; skriptlar `scripts/`.
- `data/steam/latest.json`: o'yinlar ro'yxati `[nom, daqiqa, oxirgi_o'ynalgan(YYYY-MM-DD), yutuq "a/b", appid]`. Steam profil: steam_id64 `76561199881196968` (TN | BAHTIYOR).
- **Statistikani yangilash**: foydalanuvchi Steam'ga brauzerda kirgan bo'lsa, `https://steamcommunity.com/profiles/76561199881196968/games/?tab=all` sahifasini aylantirib (ro'yxat virtual), har o'yin uchun "TOTAL PLAYED / LAST PLAYED / ACHIEVEMENTS" ni o'qib `latest.json` ga yoz (`Today`/`Yesterday` ni sanaga aylantir), `date` maydonini yangila. Kirmagan bo'lsa foydalanuvchidan kirishni so'ra.
- **Skrinshotlar**: `scripts/skrinshot-sinxron.bat` (yoki `python scripts/skrinshot-sinxron.py`) Steam papkasidan yangilarini oladi (`oyinlar/img/<appid>/`), `mine.json` va `mine_t.json` (vaqtlar) ni yangilaydi. `data/steam/hide.json` rasmni yashiradi.
- **Tartib qoidasi (muhim)**: skrinshot va videolar vaqt bo'yicha: eng eskisi tepada, eng yangisi pastda, bitta ustunda. Video qismlari 1, 2, 3... tartibida.
- **Bosh sahifa**: sevimlilar ichida 100+ soat o'ynalganlar pin (katta kartochka), qolganlari oxirgi o'ynalgan bo'yicha. `data/oyinlar.json` → `home_hide` ro'yxatidagi o'yinlar (masalan Pony Island) bosh sahifada ko'rinmaydi.
- **`data/oyinlar.json` tuzilishi**: `discord.invite` (umumiy server havolasi, hamma o'yinda ko'k tugma), `players` (kalit → `{nick, id64}`), `me` (muallif kaliti, doim birinchi), `with` (o'yin slug → sheriklar kalitlari), `solo` (sherik bloki chiqmaydigan o'yin slug'lari), `media` (o'yin slug → `{youtube: "ID" yoki ["ID1","ID2"], screens:[https...]}`), `home_hide`.
- **O'yin sahifasi: majburiy tuzilma (hamma o'yinda bir xil, yangi o'yinda ham)**: banner (xira fon + o'yinning Steam ikonkasi, nom, soat, yutuq, qisqa teglar: ijobiy sharh %, yakka/ko'p o'yinchi, janr, platforma, gamepad; o'ngda "O'yinni Steam'da ochish" tugmasi) → Videolar → Kim bilan o'ynalgan → Discord → Skrinshotlar. Narx, uzun inglizcha tavsif va alohida "Steam" bloki YO'Q (narx o'zgaradi). Ma'lumot `data/steam/store.json` dan (kalit: appid; `ic` = ikonka hash). Yangi o'yin qo'shilganda `python scripts/steam-magazin.py` ni ishga tushiring (faqat yo'qlarini oladi; Steam 429 bersa qayta ishga tushiring).
- **O'yin sahifa tartibi (eski yozuv)**: sarlavha → Videolar (YouTube pleyer) → Kim bilan o'ynalgan (Steam profil, "Do'st qo'shish" `steam://friends/add/<id64>`) → Discord → Skrinshotlar. Sherik ID'si: `id64 = 76561197960265728 + hisob raqami` (Steam `userdata/<raqam>`).
- Slug: nomni kichik harfga, harf-raqamdan boshqasini defisga (`SHRED A BILLION` → `shred-a-billion`, `93, Kuindzhi` → `93-kuindzhi`).
- Videolar YouTube'da yuklanadi (kanal egasi o'zi yoki uning ruxsati bilan), saytga faqat video ID yoziladi. Yuklash tartibi: sarlavha + tavsif (sayt havolasi) + muqova 1280x720 majburiy; Public faqat foydalanuvchi aytganda; ADU darslari bo'lsa platformadagi mos darsga biriktiriladi.

## 5. Boshqa muhim sahifalar
- IFI to-do (`qollanmalar/ijtimoiy-faollik-indeksi.html`): grant reytingi qo'llanmasi, chap menyu (drawer), 4 til, suzuvchi audio pleyer (`audio/ifi-hujjat-bosqichlari.m4a`), aura fon. Hammasi bitta faylda (CSS/JS ichida).
- Lingvix (Day N darslari): alohida repolar va `lingvix/`; yangi kun qo'shish tartibi uchun `CHANGELOG.md` va `lingvix-vocabulary/` tarixiga qarang.
- Foydalanish statistikasi: `kuzatuv.js` (hamma saytga `eh-uy.js` orqali ulanadi) faol vaqtni sanaydi va "Google bilan kirish" eslatmasini chiqaradi; `/statistika/` natijani ko'rsatadi (faqat muallif); `/maxfiylik/` odamlarga tushuntiradi (4 til, `i18n/maxfiylik.js`). Bazasi: Firestore `faollik/{kun}_{qurilma}_{a|uid}`, email yozilmaydi. Ruxsat Firestore qoidasida: muallifdan boshqa hech kim o'qiy olmaydi, qoida Firebase konsolida turadi. Yig'iladigan ma'lumot o'zgarsa, `/maxfiylik/` matnini ham o'sha zahoti yangilang. 90 kundan eski yozuvlar `/statistika/` ochilganda o'chadi. Eslatma sozlamalari `kuzatuv.js` boshida: `KUNLAR`, `KEYIN`, `JIM`.
- Rollar: `/boshqaruv/` sahifasida muallif o'qituvchi emailini qo'shadi yoki olib tashlaydi (Firestore `rollar/{email}`). Muallif emaili ikki joyda yozilgan: Firestore qoidasida (haqiqiy ruxsat) va `sso.js` dagi `MUALLIF` da (faqat menyu ko'rinishi). O'qituvchi bo'limi (`/lingvix-listening/oqituvchi/`) kalitni `sozlama/ustoz` dan oladi, eski maxfiy havola ham ishlaydi. Sahifa yangi kalit bilan qayta yasalsa, kalitni `/boshqaruv/` da ham yangilash kerak.

## 6. Git va nashr (Windows, PowerShell)
Papka `safe.directory` bo'lmasligi mumkin; shaxsiy ma'lumotni har buyruqqa ber, global sozlamani o'zgartirma:

    $g='-c','safe.directory=<REPO_YO_LI>','-c','user.name=Bahtiyorjon Hakimov','-c','user.email=eduhakimov@gmail.com'
    git @g add <aniq fayllar>      # "git add ." ishlatma: boshqa sessiya fayllari bo'lishi mumkin
    git @g commit -m "<qisqa o'zbekcha xabar>"
    git @g -c credential.https://github.com.helper= -c credential.https://github.com.helper=manager push origin main

- GitHub'ga kirish Git Credential Manager orqali saqlangan; kirish so'ralsa foydalanuvchi brauzerda o'zi tasdiqlaydi.
- Push dan keyin jonli saytni tekshir (30-90 s). `robots.txt` `_arxiv/`, `_manba/`, `scripts/` ni yopadi.
- Tekshiruv: `python scripts/qobiq-tekshir.py`; sitemap dagi barcha URL jonli 200 qaytarishini tekshir (ko'p oqimli HEAD so'rov).

## 7. Yangi kompyuterda / hisob yo'qolganda tiklash
1. Git va Python o'rnatiladi: `powershell -ExecutionPolicy Bypass -File yangi-kompyuter.ps1` (`scripts/yangi-kompyuter.ps1` ham bor).
2. `git clone https://github.com/eduhakimov/eduhakimov.github.io` (kerak bo'lsa `word`, `lingvix-reading`, `lingvix-vocabulary` repolarini ham, asosiy papka ichiga).
3. GitHub'ga `eduhakimov@gmail.com` bilan foydalanuvchi o'zi kiradi; kerak bo'lsa Steam va YouTube'ga ham.
4. Yangi Claude'ga aytiladigan so'z: "ADMIN-QOLLANMA.md ni o'qib chiq, saytni to'liq tekshir va holatini hisobot qil". Claude shu fayl, `README.md`, `CHANGELOG.md` va `scripts/README.md` ni o'qib boshqaruvni davom ettiradi.
5. Xatoda: oxirgi ishlaydigan commit'ni `git log` dan topib yangi commit bilan tuzat; tarixni o'chiradigan buyruqlarni ishlatma.
