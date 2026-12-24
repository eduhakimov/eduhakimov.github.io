# -*- coding: utf-8 -*-
"""Namuna hujjatlar: har hujjat uchun sahifa (word/hujjatlar/<id>.html),
to'g'ri namuna (<id>.docx) va ataylab buzilgan nusxa (<id>-xato.docx); terish qoidalari sahifasi (qoidalar.html).
Ishga tushirish (sayt ildizidan): python _manba/word_hujjatlar.py
Tuzilma manbasi: "Davlat tilida ish yuritish" (2021) - faqat zaruriy qismlar ro'yxati;
namuna matnlari o'zimizniki, ism va tashkilotlar to'qima.

Matn belgilari:  \\n = satr uzilishi (Shift+Enter),  ~ = ajralmas probel (Ctrl+Shift+Space),  \\t = Tab.
Har qism = BITTA abzas (Enter faqat qism oxirida). Bo'sh abzas ishlatilmaydi: oraliq 'oldin/keyin' (pt) bilan.
Har qoidada 'nega' (nima uchun kerak) va 'asos' (qayerdan kelib chiqqan) bo'lishi SHART."""
import os, html, json
from docx import Document
from docx.shared import Cm, Pt
from docx.enum.text import WD_ALIGN_PARAGRAPH as AL, WD_TAB_ALIGNMENT as TA
from docx.oxml.ns import qn

OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "word", "hujjatlar")
HOSHIYA = dict(top=2, bottom=2, left=3, right=1.5)   # sm
XATBOSHI = 1.25                                        # sm
NB = " "
WORD = "Word'ning ishlash tamoyili: formatlash abzasga beriladi, abzas esa Enter bilan tugaydi."
KITOB = "\"Davlat tilida ish yuritish\" amaliy qo'llanmasi (2021)."
OAK_ASOS = ("OAK rayosatining \"Doktorlik dissertatsiyasi va dissertatsiya avtoreferatini rasmiylashtirish qoidalari\" "
            "(ro'yxat raqami 2665, 14.04.2015; 2017-yil tahriri), 18-band. Ariza kabi ish hujjatlari uchun alohida me'yor lex.uz da topilmadi: shu o'lcham amaliyot sifatida qo'llanadi.")
MUROJAAT = "\"Jismoniy va yuridik shaxslarning murojaatlari to'g'risida\"gi Qonun (O'RQ-445, 11.09.2017)"

# O'lcham talablari: (nom, qiymat, nega, asos)
OLCHAM = [
    ("Chap hoshiya", "3 sm", "Hujjat chap tomonidan tikiladi yoki papkaga teshib solinadi. Keng hoshiya bo'lmasa matn tikuv ostida qoladi.",
     OAK_ASOS),
    ("O'ng hoshiya", "1,5 sm", "O'ng tomonda tikuv yo'q, shuning uchun tor: satrga ko'proq matn sig'adi, lekin matn varaq chetiga yopishmaydi.",
     OAK_ASOS),
    ("Yuqori va pastki hoshiya", "2 sm", "Printer varaq chetiga bosa olmaydi; kolontitul va sahifa raqamiga joy kerak.",
     OAK_ASOS),
    ("Shrift", "Times New Roman, 14", "Rasmiy hujjatlarda eng ko'p ishlatiladigan, har kompyuterda bor shrift: boshqa joyda ochilganda hujjat buzilmaydi.",
     OAK_ASOS),
    ("Xatboshi", "1,25 sm", "Abzas boshlanishini ko'z darrov topadi; butun hujjatda bir xil bo'lishi kerak.",
     "Word'dagi standart qadam 1,25 sm. OAK qoidalarining 18-bandida dissertatsiya uchun 1,27 sm va bir xil bo'lishi talab qilingan."),
]

# Terish qoidalari: (id, klavish, nom, jumla, noto'g'ri, to'g'ri, nega, asos)
QOIDA = [
    ("enter", "Enter", "Enter faqat abzas tugaganda",
     "Qator o'zi keyingi satrga o'tadi. Enter bosilsa yangi abzas boshlanadi.",
     "Menga besh kunga¶\ndarslardan ruxsat¶\nberishingizni so'rayman.¶", "Menga besh kunga darslardan ruxsat berishingizni so'rayman.¶",
     "Har satrda Enter bo'lsa, shrift yoki hoshiya o'zgarganda satrlar sinib ketadi, ikki chetga tekislash va xatboshi ishlamaydi.", WORD),
    ("shift", "Shift+Enter", "Abzas ichida yangi satr",
     "Kimga, kimdan, manzil kabi bloklarda satrlar bitta abzas bo'lib qoladi.",
     "Zarafshon davlat universiteti¶\nrektori A.°B.°Karimovga¶", "Zarafshon davlat universiteti↵\nrektori A.°B.°Karimovga¶",
     "Blok bitta abzas bo'lsa, chekinish va oraliq bir marta beriladi, blok sahifalar orasida bo'linib ketmaydi.", WORD),
    ("oraliq", "Spacing Before / After", "Bo'sh Enter o'rniga abzas oralig'i",
     "Abzaslar orasidagi joy Paragraph oynasidagi Before (oldin) va After (keyin) bilan beriladi.",
     "…Rustamovadan¶\n¶\n¶\nARIZA¶", "…Rustamovadan¶\nARIZA¶   ← Before 18 pt, After 12 pt",
     "Bo'sh abzas ham joy egallaydi: sahifa boshiga tushib qolsa ortiqcha bo'sh satr chiqadi, oraliq esa aniq o'lchamda bo'lmaydi.", WORD),
    ("xatboshi", "First line", "Xatboshi Tab yoki probel bilan emas",
     "Birinchi satr chekinishi Paragraph oynasida: Special → First line → 1,25 sm.",
     "→Oilaviy sharoitim tufayli…\n·····Oilaviy sharoitim tufayli…", "Oilaviy sharoitim tufayli…   ← First line 1,25 sm",
     "Tab va probel har abzasda har xil chiqadi, shrift o'zgarsa siljiydi. First line butun hujjatda bir xil va bir joydan boshqariladi.", WORD),
    ("ajralmas", "Ctrl+Shift+Space", "Ajralmas probel",
     "Ism bosh harfi bilan familiya, son bilan birlik bir satrda qolishi kerak.",
     "rektori A.·B.·\nKarimovga", "rektori\nA.°B.°Karimovga",
     "Oddiy probelda Word satrni shu yerdan uzishi mumkin: bosh harflar bir satrda, familiya keyingisida qoladi.", "Matn terish (tipografika) qoidasi; Word'da maxsus belgi bor."),
    ("sahifa", "Ctrl+Enter", "Yangi sahifa",
     "Keyingi sahifaga o'tish uchun Enter'ni qayta-qayta bosmang: bitta sahifa uzilishi qo'ying.",
     "…xulosa.¶\n¶\n¶\n¶\nILOVA¶", "…xulosa.¶\n— sahifa uzilishi —\nILOVA¶",
     "Oldingi sahifaga bir satr qo'shilsa, Enter bilan surilgan sarlavha sahifa o'rtasiga tushib qoladi. Uzilish esa doim yangi sahifadan boshlaydi.", WORD),
    ("tekis", "Ctrl+E / Ctrl+J", "Tekislash probel bilan emas",
     "Asosiy matnning har abzasi Ctrl+J bilan ikki chetga tekislanadi va xatboshi 1,25 sm oladi. Sarlavha Ctrl+E bilan o'rtaga olinadi.",
     "··············ARIZA¶", "ARIZA¶   ← Ctrl+E",
     "Probel bilan surilgan so'z aniq o'rtada turmaydi va hoshiya o'zgarsa siljib ketadi.", WORD),
    ("tab", "Tab + lineyka", "Bir satrda chap va o'ng",
     "Sana chapda, familiya o'ngda: orasiga bitta Tab, lineykada o'ng tab belgisi.",
     "2026-yil 15-dekabr···········N.·Rustamova¶", "2026-yil 15-dekabr→(imzo)→N.°Rustamova¶",
     "Probellar soni shriftga bog'liq: boshqa kompyuterda familiya keyingi satrga tushadi. Tab belgisi aniq o'lchamda turadi.", WORD),
    ("tinish", "Probel", "Tinish belgisi oldidan probel yo'q",
     "Nuqta, vergul, ikki nuqta so'zga yopishib turadi, keyin bitta probel qo'yiladi.",
     "Ilova·:·ariza·,·1·varaq·.", "Ilova:·ariza,·1·varaq.",
     "Belgi oldida probel bo'lsa, u satr boshiga yolg'iz tushib qolishi mumkin.", "O'zbek tili imlo va tinish belgilari qoidalari."),
]

# qism: (kalit, matn, joy, izoh, oldin_pt, keyin_pt, nega, asos) ; joy: ong | orta | matn | past
HUJJATLAR = [
    dict(
        id="ariza", nom="Ariza", guruh="Talaba hujjatlari",
        mazmun="Ariza — muassasa yoki mansabdor shaxsga iltimos, taklif yoki shikoyat bilan yoziladigan rasmiy hujjat.",
        qachon="Ta'til so'rash, o'qishni ko'chirish, yotoqxona olish, ishga kirish kabi har qanday rasmiy iltimosda.",
        asos=MUROJAAT + ": imzo, familiya va ko'rib chiqish muddatlari. Arizaning yetti zaruriy qismi: " + KITOB,
        qism=[
            ("Kimga", "Zarafshon davlat universiteti\nrektori A.~B.~Karimovga", "ong",
             "Ariza yo'llangan muassasa va mansabdor shaxs, -ga qo'shimchasi bilan. Bitta abzas: satrlar Shift+Enter bilan.", 0, 0,
             "Ariza aniq bir rahbarga yoziladi: usiz hujjat kimga tegishli ekani va kim hal qilishi noma'lum.", KITOB),
            ("Kimdan", "Iqtisodiyot fakulteti 2-kurs\n204-guruh talabasi\nNodira Rustamovadan", "ong",
             "Kim yozayotgani, -dan qo'shimchasi bilan. Bitta abzas, chap chekinish 9 sm, oldin 6 pt.", 6, 0,
             "Javob aynan sizga qaytishi kerak. Familiyasi va yashash joyi ko'rsatilmagan murojaat anonim hisoblanadi va ko'rib chiqilmaydi. Boshqa tashkilotga yozsangiz manzilingizni ham qo'shing.",
             MUROJAAT + ", 3-modda (anonim murojaat ta'rifi) va 29-modda."),
            ("Hujjat nomi", "ARIZA", "orta",
             "Alohida abzas, o'rtada (Ctrl+E), bosh harflarda. Bo'sh Enter yo'q: oldin 18 pt, keyin 12 pt.", 18, 12,
             "Hujjat turi bir qarashda ko'rinishi kerak: ish yurituvchi uni shu nom bo'yicha ro'yxatga oladi.", KITOB),
            ("Asosiy matn", "Oilaviy sharoitim tufayli menga 2026-yil 21-dekabrdan 25-dekabrgacha besh kunga darslardan ruxsat berishingizni so'rayman.", "matn",
             "Nima so'ralayotgani, qachondan va nima sababdan. Bitta abzas: Enter faqat oxirida. Xatboshi 1,25 sm, ikki chetga (Ctrl+J).", 0, 0,
             "Rahbar bir o'qishda qaror qila olishi uchun: aniq iltimos, muddat va sabab. Ortiqcha gap qarorni kechiktiradi.",
             "Vazirlar Mahkamasining 29.03.1999 yildagi 140-son qarori bilan tasdiqlangan ish yuritish yo'riqnomasi: hujjat mazmuni lo'nda, qisqa iboralar bilan bayon etiladi."),
            ("Ilova", "Ilova: ota-onam arizasi, 1~varaq.", "matn",
             "Faqat hujjat qo'shilsa yoziladi. Bo'lmasa bu qism tushib qoladi.", 6, 0,
             "Qo'shilgan hujjat yo'qolsa, nima topshirilgani shu satrdan isbotlanadi.", KITOB),
            ("Sana va imzo", "2026-yil 15-dekabr\t(imzo)\tN.~Rustamova", "past",
             "Bitta satr: sana, Tab, imzo joyi, Tab, familiya. Oldin 24 pt. Ism va familiya orasida ajralmas probel.", 24, 0,
             "Imzo bilan tasdiqlanmagan yozma murojaat anonim hisoblanadi va ko'rib chiqilmaydi. Ariza kelib tushgan kundan 15 kun ichida (qo'shimcha o'rganish kerak bo'lsa bir oygacha) ko'rib chiqiladi.",
             MUROJAAT + ", 3-, 28- va 29-moddalar."),
        ],
        qadam=[
            "Word'da yangi hujjat oching: <b>Ctrl+N</b>. <b>Home</b> → <b>¶</b> tugmasini yoqing: Enter, probel va Tab ko'rinib turadi.",
            "<b>Layout</b> → <b>Margins</b> → <b>Custom Margins</b>: yuqori 2, pastki 2, chap 3, o'ng 1,5 sm.",
            "Shrift <b>Times New Roman</b>, o'lcham <b>14</b>.",
            "Kimga blokini yozing. Satr oxirida <b>Shift+Enter</b>, blok oxirida <b>Enter</b>. Ism bosh harflari orasida <b>Ctrl+Shift+Space</b>.",
            "Kimdan blokini xuddi shunday yozing (satrlar <b>Shift+Enter</b> bilan).",
            "Ikki blokni belgilang → Paragraph oynasi → Left: <b>9 sm</b>. Kimdan blokiga Before: <b>6 pt</b>.",
            "<b>Enter</b> bosib <b>ARIZA</b> yozing. <b>Ctrl+E</b>, Left: 0, Before: <b>18 pt</b>, After: <b>12 pt</b>. Bo'sh Enter bosmang.",
            "<b>Enter</b> bosib asosiy matnni yozing: satr oxirida Enter bosilmaydi. <b>Ctrl+J</b>, Special: First line <b>1,25 sm</b>.",
            "<b>Enter</b> → sana, <b>Tab</b>, (imzo), <b>Tab</b>, familiya. Before: <b>24 pt</b>, First line: yo'q. Lineykada 9 sm ga chap, 16,5 sm ga o'ng tab qo'ying.",
            "<b>Ctrl+S</b> bilan saqlang va faylni tekshirgichga tashlang.",
        ],
    ),

    dict(
        id="tushuntirish", nom="Tushuntirish xati", guruh="Talaba hujjatlari",
        mazmun="Tushuntirish xati — biror voqea, kechikish yoki qoida buzilishi sababini rahbarga yozma tushuntiradigan hujjat.",
        qachon="Darsga kechikish, dars qoldirish, topshiriqni vaqtida bajarmaslik kabi holatlarda, odatda rahbar talabi bilan.",
        asos=KITOB + " Tushuntirish xatining olti zaruriy qismi shu qo'llanmadan olingan.",
        qism=[
            ("Kimga", "Iqtisodiyot fakulteti dekani\nS.~T.~Qodirovga", "ong",
             "Xat yo'llangan mansabdor shaxs, -ga qo'shimchasi bilan. Bitta abzas: satrlar Shift+Enter bilan.", 0, 0,
             "Tushuntirishni kim talab qilgan bo'lsa, xat o'sha rahbarga yoziladi.", KITOB),
            ("Kimdan", "2-kurs 204-guruh talabasi\nNodira Rustamovadan", "ong",
             "Kim yozayotgani: bo'linma, lavozim yoki kurs, ism-familiya, -dan qo'shimchasi bilan.", 6, 0,
             "Ichki xatda to'liq nom deganda o'qiydigan bo'linma, kurs va ism-familiya tushuniladi.", KITOB),
            ("Hujjat nomi", "TUSHUNTIRISH XATI", "orta",
             "Alohida abzas, o'rtada (Ctrl+E), bosh harflarda. Oldin 18 pt, keyin 12 pt.", 18, 12,
             "Arizadan farqi shu nomda: bu iltimos emas, sabab bayoni.", KITOB),
            ("Matn", "Men 2026-yil 7-dekabr kuni birinchi juftlikdagi «Iqtisodiyot nazariyasi» darsiga 30 daqiqa kechikib keldim. Bunga yo'lda avtobusning buzilib qolgani sabab bo'ldi. Bundan keyin darslarga o'z vaqtida kelaman.", "matn",
             "Uch narsa: nima bo'ldi (sana bilan), sababi, bundan keyin nima qilasiz. Bitta abzas, xatboshi 1,25 sm, Ctrl+J.", 0, 0,
             "Rahbar chora ko'rish yoki ko'rmaslikni shu matnga qarab hal qiladi: fakt va sabab aniq bo'lishi kerak.", KITOB),
            ("Sana va imzo", "2026-yil 8-dekabr\t(imzo)\tN.~Rustamova", "past",
             "Bitta satr: sana, Tab, imzo joyi, Tab, familiya. Oldin 24 pt.", 24, 0,
             "Imzo matn sizniki ekanini tasdiqlaydi, sana esa xat qachon berilganini ko'rsatadi.", KITOB),
        ],
    ),
    dict(
        id="bildirgi", nom="Bildirgi", guruh="Talaba hujjatlari",
        mazmun="Bildirgi — rahbarga biror holat yoki muammo haqida xabar berib, taklif bildiradigan hujjat.",
        qachon="Jihoz buzilganda, dars jadvalida muammo chiqqanda, guruh nomidan taklif kiritilganda.",
        asos=KITOB,
        qism=[
            ("Kimga", "Iqtisodiyot fakulteti dekani\nS.~T.~Qodirovga", "ong",
             "Bildirgi yo'llangan rahbar, -ga qo'shimchasi bilan.", 0, 0,
             "Muammoni hal qila oladigan rahbarga yoziladi: noto'g'ri manzil javobni kechiktiradi.", KITOB),
            ("Kimdan", "204-guruh sardori\nNodira Rustamovadan", "ong",
             "Kim xabar berayotgani: lavozim yoki vazifa, ism-familiya, -dan qo'shimchasi bilan.", 6, 0,
             "Rahbar qo'shimcha savol bilan kimga murojaat qilishni bilishi kerak.", KITOB),
            ("Hujjat nomi", "BILDIRGI", "orta",
             "Alohida abzas, o'rtada, bosh harflarda. Oldin 18 pt, keyin 12 pt.", 18, 12,
             "Arizada o'zingiz uchun so'raysiz, bildirgida ish yuzasidan xabar berasiz: nom shuni ajratadi.", KITOB),
            ("Matn", "Sizga shuni ma'lum qilamanki, 204-guruh o'qiydigan 312-xonadagi proyektor 2026-yil 1-dekabrdan buyon ishlamayapti. Shu sababli taqdimotli darslarni o'tkazish imkoni bo'lmayapti. Proyektorni ta'mirlash choralarini ko'rishingizni so'rayman.", "matn",
             "Avval holat (nima, qayerda, qachondan), keyin oqibati, oxirida taklif.", 0, 0,
             "Faqat shikoyat emas, yechim ham taklif qilinsa, rahbar tezroq qaror qiladi.", KITOB),
            ("Sana va imzo", "2026-yil 15-dekabr\t(imzo)\tN.~Rustamova", "past",
             "Bitta satr: sana, Tab, imzo joyi, Tab, familiya. Oldin 24 pt.", 24, 0,
             "Sana muammo qachon xabar qilinganini isbotlaydi.", KITOB),
        ],
    ),
    dict(
        id="tilxat", nom="Tilxat", guruh="Fuqarolik hujjatlari",
        mazmun="Tilxat — pul, hujjat yoki buyum olganingizni tasdiqlab, bergan shaxsga yozib beriladigan hujjat.",
        qachon="Qarz olganda, vaqtincha jihoz yoki hujjat olganda, birovning buyumini saqlashga olganda.",
        asos=KITOB + " Tilxatning zaruriy qismlari shu qo'llanmadan olingan.",
        qism=[
            ("Hujjat nomi", "TILXAT", "orta",
             "Birinchi satr, o'rtada, bosh harflarda. Keyin 12 pt. Tilxatda kimga-kimdan bloki bo'lmaydi.", 0, 12,
             "Tilxat rahbarga emas, buyum bergan shaxsga beriladi: hamma ma'lumot matn ichida yoziladi.", KITOB),
            ("Matn", "Men, Iqtisodiyot fakulteti 2-kurs talabasi Nodira Rustamova, fakultet kutubxonachisi Dilnoza Ahmedovadan 2026-yil 30-dekabrgacha foydalanish uchun bitta «Lenovo» noutbukini (inventar raqami 00457) soz holatda oldim.", "matn",
             "Kim oldi, kimdan oldi, nima oldi (soni, belgisi, holati), qachongacha. Pul bo'lsa, summa raqamda va qavs ichida so'z bilan yoziladi.", 0, 0,
             "Nizo chiqsa, tilxat dalil bo'ladi: nima va qancha olingani ikki xil o'qilmasligi kerak.", KITOB),
            ("Sana va imzo", "2026-yil 15-dekabr\t(imzo)\tN.~Rustamova", "past",
             "Bitta satr: sana, Tab, imzo joyi, Tab, familiya. Oldin 24 pt.", 24, 0,
             "Imzosiz tilxat hech narsani tasdiqlamaydi; sana qaytarish muddatini hisoblash uchun kerak.", KITOB),
        ],
    ),
    dict(
        id="ishonchnoma", nom="Ishonchnoma", guruh="Fuqarolik hujjatlari",
        mazmun="Ishonchnoma — o'z nomingizdan biror ishni bajarishni boshqa shaxsga topshiradigan hujjat.",
        qachon="Stipendiya, hujjat yoki jo'natmani o'zingiz ololmaganda, o'rningizga boshqa kishi olishi uchun.",
        asos=KITOB + " Shaxsiy ishonchnomaning zaruriy qismlari shu qo'llanmadan olingan. Katta bitimlar uchun ishonchnoma notarial tasdiqlanadi.",
        qism=[
            ("Hujjat nomi", "ISHONCHNOMA", "orta",
             "Birinchi satr, o'rtada, bosh harflarda. Keyin 12 pt.", 0, 12,
             "Kassa yoki idora xodimi hujjat turini bir qarashda tanishi kerak.", KITOB),
            ("Matn", "Men, Zarafshon davlat universiteti Iqtisodiyot fakulteti 2-kurs talabasi Nodira Rustamova, kursdoshim Jasur Tohirovga 2026-yil dekabr oyi uchun menga tegishli stipendiyani universitet kassasidan olishga ishonch bildiraman.", "matn",
             "Kim ishonch bildiryapti, kimga, aynan qaysi ishni va qayerda bajarishga. Amalda ikkala shaxsning pasport ma'lumoti ham yoziladi.", 0, 0,
             "Vakolat aniq yozilmasa, ishonchli shaxs ortiqcha ish qilishi yoki idora hujjatni qabul qilmasligi mumkin.", KITOB),
            ("Muddat", "Ishonchnoma 2026-yil 31-dekabrgacha amal qiladi.", "matn",
             "Ishonchnoma qachongacha kuchda ekani alohida jumlada yoziladi.", 6, 0,
             "Muddat ko'rsatilsa, hujjatdan keyinchalik boshqa maqsadda foydalanib bo'lmaydi.", KITOB),
            ("Sana va imzo", "2026-yil 15-dekabr\t(imzo)\tN.~Rustamova", "past",
             "Ishonch bildiruvchining imzosi va sana. Oldin 24 pt.", 24, 0,
             "Imzo ishonch aynan sizdan chiqqanini ko'rsatadi.", KITOB),
            ("Imzoni tasdiqlash", "N.~Rustamovaning imzosini tasdiqlayman. 2026-yil 15-dekabr.", "matn",
             "Imzoni o'qish yoki ish joyingiz rahbari tasdiqlaydi: tasdiq jumlasi va sana.", 18, 0,
             "Kassa xodimi sizni tanimaydi: imzo haqiqiy ekanini uchinchi shaxs tasdiqlashi kerak.", KITOB),
            ("Tasdiqlovchi imzosi", "Fakultet dekani\t(imzo, muhr)\tS.~T.~Qodirov", "past",
             "Tasdiqlagan shaxsning lavozimi, imzosi, muhr va familiyasi.", 12, 0,
             "Lavozim va muhr tasdiq rasmiy ekanini ko'rsatadi.", KITOB),
        ],
    ),
    dict(
        id="tarjimayihol", nom="Tarjimayi hol", guruh="Talaba hujjatlari",
        mazmun="Tarjimayi hol — shaxs o'z hayoti va faoliyatini birinchi shaxs nomidan, vaqt tartibida bayon qiladigan hujjat.",
        qachon="O'qishga, ishga, stipendiya yoki tanlovga hujjat topshirganda.",
        asos=KITOB + " Tarjimayi hol matnidagi bandlar tartibi shu qo'llanmadan olingan.",
        qism=[
            ("Hujjat nomi", "TARJIMAYI HOL", "orta",
             "Birinchi satr, o'rtada, bosh harflarda. Keyin 12 pt.", 0, 12,
             "Shaxsiy hujjatlar yig'masida bu hujjat shu nom bilan turadi.", KITOB),
            ("Shaxs va tug'ilish", "Men, Rustamova Nodira Anvar qizi, 2006-yil 14-martda Zarafshon shahrida xizmatchi oilasida tug'ilganman. Millatim o'zbek.", "matn",
             "Familiya, ism, otasining ismi; tug'ilgan sana va joy; millat. Har mavzu alohida abzas (Enter).", 0, 0,
             "Matn doim shaxsni aniqlashdan boshlanadi: qolgan ma'lumot shunga bog'lanadi.", KITOB),
            ("Ota-ona", "Otam Rustamov Anvar Karimovich Zarafshon shahridagi 5-maktabda o'qituvchi, onam Rustamova Dilbar Salimovna shifokor bo'lib ishlaydi.", "matn",
             "Ota-onaning to'liq ismi va ish joyi, qisqacha.", 0, 0,
             "Qo'llanmadagi tartib bo'yicha shaxsdan keyin oila haqida ma'lumot beriladi.", KITOB),
            ("Ta'lim", "2013–2024-yillarda Zarafshon shahridagi 12-umumta'lim maktabida o'qidim. 2024-yilda Zarafshon davlat universitetining Iqtisodiyot fakultetiga o'qishga kirdim, hozir 2-kurs talabasiman.", "matn",
             "Qayerda va qachon o'qigansiz, vaqt tartibida: avval eskisi, keyin hozirgisi.", 0, 0,
             "Vaqt tartibi buzilsa, o'quvchi yillar orasidagi bo'shliqni payqamaydi yoki noto'g'ri tushunadi.", KITOB),
            ("Faoliyat va yutuqlar", "Fakultet talabalar kengashi a'zosiman. 2025-yilda fan olimpiadasining universitet bosqichida ikkinchi o'rinni olganman. Turmushga chiqmaganman.", "matn",
             "Jamoat ishlari, mukofotlar, oilaviy ahvol.", 0, 0,
             "Tanlov yoki ishga qabulda aynan shu abzas sizni boshqalardan ajratadi.", KITOB),
            ("Manzil", "Yashash manzilim: Zarafshon shahri, Bog'ishamol ko'chasi, 15-uy. Telefon: +998 90 000-00-00.", "matn",
             "Turar joy va telefon. Matn shu bilan tugaydi.", 0, 0,
             "Siz bilan bog'lanish uchun kerak.", KITOB),
            ("Sana va imzo", "2026-yil 15-dekabr\t(imzo)\tN.~Rustamova", "past",
             "Bitta satr: sana, Tab, imzo joyi, Tab, familiya. Oldin 24 pt.", 24, 0,
             "Ma'lumotlar shu sanagacha to'g'ri ekanini imzoingiz bilan tasdiqlaysiz.", KITOB),
        ],
    ),
    dict(
        id="tavsifnoma", nom="Tavsifnoma", guruh="Talaba hujjatlari",
        mazmun="Tavsifnoma — muassasa rahbariyati talaba yoki xodimning o'qishi, ishi va xulqiga beradigan rasmiy baho.",
        qachon="Stipendiya, tanlov, magistratura, ish joyi yoki boshqa tashkilot talab qilganda. Uni rahbariyat imzolaydi, loyihasini ko'pincha o'zingiz tayyorlaysiz.",
        asos=KITOB + " Tavsifnomaning zaruriy qismlari va matnning uch qismi (faoliyat, baho, maqsad) shu qo'llanmadan olingan.",
        qism=[
            ("Hujjat nomi", "TAVSIFNOMA", "orta",
             "Birinchi satr, o'rtada, bosh harflarda. Keyin 6 pt.", 0, 6,
             "Rasmiy baho hujjati ekanini ko'rsatadi.", KITOB),
            ("Kimga berilgan", "Zarafshon davlat universiteti Iqtisodiyot fakulteti\n2-kurs talabasi Nodira Anvar qizi Rustamovaga", "orta",
             "Tavsiflanayotgan shaxs: muassasa, kurs yoki lavozim, to'liq ism. Bitta abzas, o'rtada, satrlar Shift+Enter bilan. Keyin 12 pt.", 0, 12,
             "Tavsifnoma aniq bir shaxsga beriladi: boshqa odam undan foydalana olmasligi kerak.", KITOB),
            ("Asosiy ma'lumot", "Nodira Rustamova 2006-yilda tug'ilgan, millati o'zbek. 2024-yildan buyon Iqtisodiyot fakultetining «Iqtisodiyot» yo'nalishida davlat granti asosida o'qiydi.", "matn",
             "Birinchi qism: tug'ilgan yili, millati, qachondan beri va qayerda o'qiydi yoki ishlaydi. Uchinchi shaxs nomidan yoziladi.", 0, 0,
             "Baho berishdan oldin kim haqida gap ketayotgani aniqlanadi.", KITOB),
            ("Baho", "O'qish davomida o'zini bilimli, mas'uliyatli va intizomli talaba sifatida ko'rsatdi. Fanlarni asosan a'lo baholarga o'zlashtiradi, 2025-yilda fan olimpiadasining universitet bosqichida ikkinchi o'rinni egalladi.", "matn",
             "Ikkinchi qism: o'qishi yoki ishiga baho, yutuqlar, jamoadagi o'rni. Aniq fakt bilan.", 0, 0,
             "Umumiy maqtov ishonch uyg'otmaydi: fakt va natija tavsifnomani kuchli qiladi.", KITOB),
            ("Maqsad", "Tavsifnoma talab qilingan joyga taqdim etish uchun berildi.", "matn",
             "Uchinchi qism: tavsifnoma nima maqsadda berilgani.", 0, 0,
             "Hujjat qayerga mo'ljallangani ko'rsatilsa, undan boshqa maqsadda foydalanilmaydi.", KITOB),
            ("Imzo", "Fakultet dekani\t(imzo, muhr)\tS.~T.~Qodirov", "past",
             "Imzolovchining lavozimi, imzo va muhr joyi, familiyasi. Oldin 24 pt.", 24, 0,
             "Tavsifnomani muassasa nomidan rahbar beradi: muhrsiz u shaxsiy fikr bo'lib qoladi.", KITOB),
            ("Sana", "2026-yil 15-dekabr", "past",
             "Tavsifnoma berilgan sana, alohida satrda. Oldin 6 pt.", 6, 0,
             "Baho shu sanadagi holatga tegishli.", KITOB),
        ],
    ),
    dict(
        id="malumotnoma", nom="Ma'lumotnoma", guruh="Talaba hujjatlari",
        mazmun="Ma'lumotnoma — muassasa biror faktni (o'qishi, ishlashi, yashashi) tasdiqlab beradigan hujjat.",
        qachon="Mahalla, bank, harbiy hisob, boshqa o'quv yurti so'raganda. Uni muassasa beradi, lekin tuzilishini bilish va tekshira olish kerak.",
        asos=KITOB + " Shaxsiy ma'lumotnomada yo'llangan idora nomi o'rniga matn oxirida maqsadi yoziladi.",
        qism=[
            ("Muassasa nomi", "ZARAFSHON DAVLAT UNIVERSITETI\nIQTISODIYOT FAKULTETI", "orta",
             "Ma'lumotnomani bergan muassasa va bo'linma. Bitta abzas, o'rtada, satrlar Shift+Enter bilan. Odatda blankada tayyor turadi.", 0, 0,
             "Faktni kim tasdiqlayotgani birinchi qarashda ko'rinishi kerak.", KITOB),
            ("Sana va raqam", "2026-yil 15-dekabr\t\t45-son", "past",
             "Bitta satr: sana chapda, raqam o'ngda, orasida Tab. Oldin 12 pt.", 12, 0,
             "Raqam bo'yicha ma'lumotnoma muassasa daftaridan topiladi va haqiqiyligi tekshiriladi.", KITOB),
            ("Hujjat nomi", "MA'LUMOTNOMA", "orta",
             "Alohida abzas, o'rtada, bosh harflarda. Oldin 18 pt, keyin 12 pt.", 18, 12,
             "Hujjat turi ko'rsatiladi.", KITOB),
            ("Tasdiqlanayotgan fakt", "Nodira Anvar qizi Rustamova haqiqatan ham Zarafshon davlat universiteti Iqtisodiyot fakultetining 2-kurs kunduzgi ta'lim shakli talabasi hisoblanadi.", "matn",
             "Kim haqida va aynan nima tasdiqlanyapti. To'liq ism, bo'linma, kurs. Ctrl+J, xatboshi 1,25 sm.", 0, 0,
             "Ma'lumotnoma faqat bitta faktni tasdiqlaydi: ortiqcha ma'lumot yozilmaydi.", KITOB),
            ("Maqsad", "Ma'lumotnoma yashash joyidagi mahalla fuqarolar yig'iniga taqdim etish uchun berildi.", "matn",
             "Qayerga taqdim etish uchun berilgani.", 0, 0,
             "Shaxsiy ma'lumotnomada kimga yo'llangani tepada emas, matn oxirida yoziladi.", KITOB),
            ("Imzo", "Fakultet dekani\t(imzo, muhr)\tS.~T.~Qodirov", "past",
             "Lavozim, imzo va muhr joyi, familiya. Oldin 24 pt.", 24, 0,
             "Imzo va muhrsiz ma'lumotnoma hech narsani tasdiqlamaydi.", KITOB),
        ],
    ),
    dict(
        id="tavsiyanoma", nom="Tavsiyanoma", guruh="Talaba hujjatlari",
        mazmun="Tavsiyanoma — sizni yaxshi biladigan shaxs (ustoz, rahbar) o'qish yoki ishga tavsiya qilib beradigan hujjat.",
        qachon="Magistratura, grant, stipendiya tanlovi, ishga kirishda. Tavsifnomadan farqi: muassasa emas, shaxs o'z nomidan beradi.",
        asos=KITOB + " Tavsiyanomaning besh zaruriy qismi shu qo'llanmadan olingan.",
        qism=[
            ("Hujjat nomi", "TAVSIYANOMA", "orta", "Birinchi satr, o'rtada, bosh harflarda. Keyin 12 pt.", 0, 12,
             "Hujjat turi ko'rsatiladi.", KITOB),
            ("Tanishuv va faoliyat", "Zarafshon davlat universiteti Iqtisodiyot fakultetining 2-kurs talabasi Nodira Rustamovani 2024-yildan buyon bilaman. U mening rahbarligimda «Kichik biznesda xarajatlar tahlili» mavzusida ilmiy ish olib bordi va uni fakultet konferensiyasida muvaffaqiyatli himoya qildi.", "matn",
             "Tavsiya beruvchi sizni qachondan va qanday ish orqali bilishi. Aniq fakt bilan.", 0, 0,
             "Tavsiyaning kuchi tavsiya beruvchi sizni qanchalik yaxshi bilishiga bog'liq.", KITOB),
            ("Baho va tavsiya", "Nodira mustaqil ishlay oladi, ma'lumot bilan aniq va halol ishlaydi. Uni magistraturaning «Iqtisodiyot» yo'nalishiga tavsiya etaman.", "matn",
             "Qisqa baho va aynan nimaga tavsiya qilinayotgani.", 0, 0,
             "Tavsiya aniq maqsadga yozilsa, komissiya uni jiddiy qabul qiladi.", KITOB),
            ("Imzo", "Iqtisodiyot kafedrasi dotsenti\t(imzo)\tD.~R.~Salimova", "past",
             "Tavsiya beruvchining lavozimi, imzosi, familiyasi. Oldin 24 pt.", 24, 0,
             "Lavozim tavsiya beruvchining so'zi qanchalik salmoqli ekanini ko'rsatadi.", KITOB),
            ("Sana", "2026-yil 15-dekabr", "past", "Alohida satrda. Oldin 6 pt.", 6, 0,
             "Tavsiya shu sanadagi holatga tegishli.", KITOB),
        ],
    ),
    dict(
        id="hisobot", nom="Hisobot", guruh="Ish hujjatlari",
        mazmun="Hisobot — ma'lum davrda bajarilgan ish, topshiriq yoki amaliyot natijalari haqida rahbarga beriladigan hujjat.",
        qachon="Semestr, amaliyot, loyiha yoki topshiriq yakunida.",
        asos=KITOB + " Hisobotning zaruriy qismlari shu qo'llanmadan olingan.",
        qism=[
            ("Hujjat nomi", "HISOBOT", "orta", "Birinchi satr, o'rtada, bosh harflarda. Keyin 6 pt.", 0, 6,
             "Hujjat turi ko'rsatiladi.", KITOB),
            ("Sarlavha", "204-guruh sardori Nodira Rustamovaning\n2026-yil kuzgi semestrdagi ishlari haqida", "orta",
             "Kim va qaysi davr uchun hisobot beryapti. Bitta abzas, o'rtada, satrlar Shift+Enter bilan. Keyin 12 pt.", 0, 12,
             "Rahbar matnni o'qimasdan ham hisobot nima haqida ekanini biladi.", KITOB),
            ("Bajarilgan ish", "Semestr davomida guruhda 16 hafta dars o'tildi, davomat o'rtacha 94 foizni tashkil etdi. Sababsiz dars qoldirgan talabalar bilan har hafta suhbat o'tkazildi.", "matn",
             "Nima qilindi: raqam va fakt bilan.", 0, 0,
             "Raqamsiz hisobot baholab bo'lmaydigan umumiy gap bo'lib qoladi.", KITOB),
            ("Natija", "Guruh talabalari fakultet miqyosidagi ikkita tadbirda qatnashdi, uch nafar talaba fan olimpiadasining universitet bosqichiga chiqdi.", "matn",
             "Erishilgan natijalar. Har mavzu alohida abzas.", 0, 0,
             "Ish bilan natija alohida ko'rsatilsa, samaradorlik ko'rinadi.", KITOB),
            ("Reja", "Keyingi semestrda davomatni 96 foizga yetkazish va o'zlashtirishi past talabalar uchun qo'shimcha mashg'ulotlar tashkil etish rejalashtirilgan.", "matn",
             "Kamchilik va keyingi davr rejasi.", 0, 0,
             "Hisobot faqat o'tmish emas: rahbar keyingi qadamni ham ko'rishi kerak.", KITOB),
            ("Imzo", "Guruh sardori\t(imzo)\tN.~Rustamova", "past", "Lavozim, imzo, familiya. Oldin 24 pt.", 24, 0,
             "Hisobot uchun javobgar shaxs ko'rsatiladi.", KITOB),
            ("Sana", "2026-yil 15-dekabr", "past", "Alohida satrda. Oldin 6 pt.", 6, 0,
             "Hisobot qachon topshirilgani qayd etiladi.", KITOB),
        ],
    ),
    dict(
        id="elon", nom="E'lon", guruh="Ish hujjatlari",
        mazmun="E'lon — bo'ladigan tadbir yoki muhim xabar haqida ko'pchilikni xabardor qiladigan hujjat.",
        qachon="Yig'ilish, to'garak, tanlov, jadval o'zgarishi haqida xabar berishda.",
        asos=KITOB + " E'lonning zaruriy qismlari: nomi, vaqti va joyi, mavzu, e'lon qiluvchi.",
        qism=[
            ("Hujjat nomi", "E'LON", "orta", "Birinchi satr, o'rtada, bosh harflarda. Keyin 12 pt.", 0, 12,
             "O'tib ketayotgan odam bir so'zdan bu e'lon ekanini biladi.", KITOB),
            ("Vaqt va joy", "2026-yil 20-dekabr kuni soat 14:00 da Iqtisodiyot fakultetining 210-xonasida «Yosh iqtisodchi» to'garagining navbatdagi mashg'uloti bo'lib o'tadi.", "matn",
             "Qachon, soat nechada, qayerda, nima bo'ladi. Bitta jumlada.", 0, 0,
             "E'londan odam birinchi bo'lib vaqt va joyni qidiradi.", KITOB),
            ("Mavzu va taklif", "Mashg'ulotda «Shaxsiy byudjetni rejalashtirish» mavzusi muhokama qilinadi. Barcha qiziquvchi talabalar taklif etiladi.", "matn",
             "Tadbir mavzusi va kimlar taklif etilgani.", 0, 0,
             "Mavzu ko'rsatilsa, kerakli odamlar keladi.", KITOB),
            ("E'lon qiluvchi", "To'garak rahbariyati", "ong",
             "Kim e'lon qilyapti: tashkilot yoki organ nomi, o'ng tomonda (Left: 9 sm). Oldin 24 pt. Shaxsiy imzo qo'yilmaydi.", 24, 0,
             "Savol tug'ilsa, kimga murojaat qilish ma'lum bo'ladi.", KITOB),
        ],
    ),
    dict(
        id="bayonnoma", nom="Bayonnoma", guruh="Ish hujjatlari",
        mazmun="Bayonnoma — yig'ilishda kim qatnashgani, nima muhokama qilingani va qanday qaror chiqqanini qayd etadigan hujjat.",
        qachon="Guruh, kafedra, kengash yoki komissiya yig'ilishida. Uni kotib yozadi, rais va kotib imzolaydi.",
        asos=KITOB + " Bayonnomaning zaruriy qismlari va matn tartibi (qatnashuvchilar, kun tartibi, eshitildi, qaror qilindi) shu qo'llanmadan olingan.",
        qism=[
            ("Yig'ilish nomi", "Zarafshon davlat universiteti\nIqtisodiyot fakulteti 204-guruh yig'ilishi", "orta",
             "Muassasa va yig'ilish nomi. Bitta abzas, o'rtada. Keyin 6 pt.", 0, 6,
             "Qaror qaysi organ nomidan chiqqani ko'rsatiladi.", KITOB),
            ("Hujjat nomi", "BAYONNOMA", "orta", "Alohida abzas, o'rtada, bosh harflarda. Keyin 6 pt.", 0, 6,
             "Hujjat turi ko'rsatiladi.", KITOB),
            ("Sana va raqam", "2026-yil 10-dekabr\t\t3-son", "past", "Sana chapda, raqam o'ngda, orasida Tab. Keyin 12 pt.", 0, 12,
             "Bayonnomalar yil davomida tartib raqami bilan yuritiladi.", KITOB),
            ("Rais, kotib, qatnashuvchilar", "Rais: N.~Rustamova\nKotib: J.~Tohirov\nQatnashdilar: 22 nafar talaba", "chap",
             "Bitta abzas, chapda, xatboshisiz, satrlar Shift+Enter bilan. Qatnashuvchi kam bo'lsa ro'yxat, ko'p bo'lsa soni yoziladi.", 0, 0,
             "Qaror kuchga ega bo'lishi uchun kim qatnashgani ko'rinishi kerak.", KITOB),
            ("Kun tartibi sarlavhasi", "KUN TARTIBI:", "chap", "Chapda, bosh harflarda. Oldin 12 pt.", 12, 0,
             "Matn bo'limlari bir xil sarlavhalar bilan ajratiladi: o'quvchi kerakli joyni tez topadi.", KITOB),
            ("Kun tartibi", "1. Guruhning 2026-yil kuzgi semestrdagi davomati va uni yaxshilash choralari haqida.", "matn",
             "Muhokama qilingan masalalar raqam bilan. Ctrl+J, xatboshi 1,25 sm.", 0, 0,
             "Qaror faqat kun tartibidagi masala bo'yicha chiqariladi.", KITOB),
            ("Eshitildi sarlavhasi", "ESHITILDI:", "chap", "Chapda, bosh harflarda. Oldin 12 pt.", 12, 0,
             "Kim nima degani qarordan alohida yoziladi.", KITOB),
            ("Eshitildi", "N.~Rustamova semestr davomida davomat 94 foizni tashkil etganini, to'rt nafar talaba sababsiz dars qoldirganini ma'lum qildi.", "matn",
             "Ma'ruzachi familiyasi va gapining qisqa mazmuni. So'zga chiqqanlar bo'lsa, shu tartibda davom etadi.", 0, 0,
             "Qaror nimaga asoslanib chiqqani shu yerdan ko'rinadi.", KITOB),
            ("Qaror sarlavhasi", "QAROR QILINDI:", "chap", "Chapda, bosh harflarda. Oldin 12 pt.", 12, 0,
             "Bayonnomaning eng muhim qismi alohida ajratiladi.", KITOB),
            ("Qaror 1", "1. Sababsiz dars qoldirgan talabalar ogohlantirilsin.", "matn", "Har qaror alohida abzas, raqam bilan, buyruq maylida.", 0, 0,
             "Qaror aniq va bajarilishini tekshirsa bo'ladigan qilib yoziladi.", KITOB),
            ("Qaror 2", "2. Davomat har hafta yakunida guruh yig'ilishida muhokama qilinsin.", "matn", "Keyingi qaror: yana alohida abzas.", 0, 0,
             "Har qaror alohida abzas bo'lsa, ijrosini alohida nazorat qilish mumkin.", KITOB),
            ("Rais imzosi", "Rais\t(imzo)\tN.~Rustamova", "past", "Lavozim, imzo, familiya. Oldin 24 pt.", 24, 0,
             "Bayonnoma rais va kotib imzosi bilan kuchga kiradi.", KITOB),
            ("Kotib imzosi", "Kotib\t(imzo)\tJ.~Tohirov", "past", "Xuddi shu ko'rinishda. Oldin 6 pt.", 6, 0,
             "Kotib yozilganlar to'g'riligiga javob beradi.", KITOB),
        ],
    ),
    dict(
        id="dalolatnoma", nom="Dalolatnoma", guruh="Ish hujjatlari",
        mazmun="Dalolatnoma — bir necha kishi (komissiya) biror fakt yoki holatni ko'rib, birgalikda tasdiqlaydigan hujjat.",
        qachon="Jihoz buzilganda, mol-mulk topshirilganda, tekshirish yoki hisobdan chiqarishda.",
        asos=KITOB + " Dalolatnomaning zaruriy qismlari shu qo'llanmadan olingan.",
        qism=[
            ("Muassasa nomi", "Zarafshon davlat universiteti\nIqtisodiyot fakulteti", "orta", "Muassasa va bo'linma. Bitta abzas, o'rtada. Keyin 6 pt.", 0, 6,
             "Dalolatnoma qaysi muassasada tuzilgani ko'rsatiladi.", KITOB),
            ("Hujjat nomi", "DALOLATNOMA", "orta", "Alohida abzas, o'rtada, bosh harflarda. Keyin 6 pt.", 0, 6,
             "Hujjat turi ko'rsatiladi.", KITOB),
            ("Sana va joy", "2026-yil 12-dekabr\t\tZarafshon shahri", "past", "Sana chapda, tuzilgan joy o'ngda, orasida Tab. Keyin 12 pt.", 0, 12,
             "Fakt qachon va qayerda qayd etilgani dalil sifatida muhim.", KITOB),
            ("Sarlavha", "312-xonadagi proyektorning nosozligi haqida", "chap", "Dalolatnoma nima haqida ekani. Chapda, xatboshisiz, oxirida nuqta qo'yilmaydi. Keyin 12 pt.", 0, 12,
             "Sarlavha bo'yicha hujjat keyin oson topiladi.", KITOB),
            ("Asos", "Asos: fakultet dekanining 2026-yil 10-dekabrdagi 27-son farmoyishi.", "matn", "Komissiya nimaga asosan ish ko'rgani.", 0, 0,
             "Komissiya o'zboshimchalik bilan emas, topshiriq bilan tuzilganini ko'rsatadi.", KITOB),
            ("Komissiya tarkibi", "Komissiya tarkibi:\nrais — dekan o'rinbosari B.~A.~Nazarov;\na'zolar — laborant O.~Karimov, guruh sardori N.~Rustamova", "chap",
             "Bitta abzas, chapda, satrlar Shift+Enter bilan: rais va a'zolar lavozimi bilan. Oldin 6 pt.", 6, 6,
             "Faktni kimlar ko'rgani va tasdiqlagani aniq bo'lishi kerak.", KITOB),
            ("Aniqlangan holat", "Komissiya 312-xonadagi «Epson» proyektorini (inventar raqami 00312) ko'zdan kechirdi. Proyektor tarmoqqa ulanganda yonmasligi, lampasi kuygani aniqlandi.", "matn",
             "Nima ko'rildi va nima aniqlandi: faqat fakt, bahosiz.", 0, 0,
             "Dalolatnoma fikr emas, ko'rilgan holatni qayd etadi.", KITOB),
            ("Xulosa", "Komissiya proyektorni ta'mirlashga topshirish zarur degan xulosaga keldi.", "matn", "Komissiya xulosasi yoki taklifi.", 0, 0,
             "Xulosa asosida rahbar qaror qabul qiladi.", KITOB),
            ("Nusxalar", "Dalolatnoma ikki nusxada tuzildi.", "matn", "Necha nusxada tuzilgani.", 0, 0,
             "Har tomonda bir xil kuchga ega nusxa qoladi.", KITOB),
            ("Rais imzosi", "Komissiya raisi\t(imzo)\tB.~A.~Nazarov", "past", "Lavozim, imzo, familiya. Oldin 24 pt.", 24, 0,
             "Dalolatnomani tuzganlarning hammasi imzolaydi.", KITOB),
            ("A'zo imzosi", "A'zo\t(imzo)\tO.~Karimov", "past", "Har a'zo alohida satrda. Oldin 6 pt.", 6, 0,
             "Bitta imzo yetishmasa ham dalolatnoma to'liq emas.", KITOB),
            ("A'zo imzosi 2", "A'zo\t(imzo)\tN.~Rustamova", "past", "Xuddi shu ko'rinishda. Oldin 6 pt.", 6, 0,
             "Bitta imzo yetishmasa ham dalolatnoma to'liq emas.", KITOB),
        ],
    ),
    dict(
        id="buyruq", nom="Buyruq", guruh="Ish hujjatlari",
        mazmun="Buyruq — muassasa rahbari chiqaradigan, bajarilishi majburiy bo'lgan farmoyish hujjati.",
        qachon="Talabalikka qabul, kursdan kursga o'tkazish, rag'batlantirish, intizomiy chora. Buyruqni rahbar imzolaydi; talaba uni o'qiy olishi va loyihasini tayyorlay bilishi kerak.",
        asos=KITOB + " Buyruqning zaruriy qismlari shu qo'llanmadan olingan. Blanka qismlari (gerb, kodlar) namunada ko'rsatilmagan.",
        qism=[
            ("Muassasa nomi", "ZARAFSHON DAVLAT UNIVERSITETI", "orta", "Blankaning asosiy qismi: muassasa nomi, o'rtada. Keyin 6 pt.", 0, 6,
             "Buyruq kim nomidan chiqqani ko'rsatiladi.", KITOB),
            ("Hujjat nomi", "BUYRUQ", "orta", "Alohida abzas, o'rtada, bosh harflarda. Keyin 6 pt.", 0, 6,
             "Hujjat turi ko'rsatiladi.", KITOB),
            ("Sana, joy, raqam", "2026-yil 15-dekabr\tZarafshon shahri\t112-son", "past", "Bitta satr: sana, Tab, joy, Tab, raqam. Keyin 12 pt.", 0, 12,
             "Buyruq sana va raqami bilan ataladi va shu bo'yicha qidiriladi.", KITOB),
            ("Sarlavha", "Talabalarni rag'batlantirish to'g'risida", "chap", "Buyruq nima haqida ekani: chapda, xatboshisiz, nuqtasiz. Keyin 12 pt.", 0, 12,
             "Sarlavha mazmundan kelib chiqib nomlanadi va hujjatni topishni osonlashtiradi.", KITOB),
            ("Asos (kirish qismi)", "Fan olimpiadasining universitet bosqichida yuqori natija ko'rsatgani uchun hamda fakultet kengashining 2026-yil 10-dekabrdagi tavsiyasiga asosan", "matn",
             "Buyruq nima sababdan chiqarilyapti. Jumla tugamaydi: keyingi so'z bilan davom etadi.", 0, 0,
             "Har buyruq asosga ega bo'lishi kerak: sabab va hujjat ko'rsatiladi.", KITOB),
            ("Farmoyish so'zi", "BUYURAMAN:", "orta", "Alohida abzas, bosh harflarda. Oldin 6 pt, keyin 6 pt.", 6, 6,
             "Kirish qismini farmoyish qismidan ajratadi.", KITOB),
            ("1-band", "1. Iqtisodiyot fakulteti 2-kurs talabasi Nodira Rustamovaga tashakkurnoma e'lon qilinsin.", "matn", "Har topshiriq alohida band: kimga, nima qilinsin.", 0, 0,
             "Band aniq bo'lsa, ijrosini tekshirish mumkin.", KITOB),
            ("2-band", "2. Buyruq ijrosini nazorat qilish o'quv ishlari bo'yicha prorektor zimmasiga yuklansin.", "matn", "Oxirgi band odatda nazorat kimga yuklanganini ko'rsatadi.", 0, 0,
             "Nazorat qiluvchi ko'rsatilmasa, buyruq bajarilmay qolishi mumkin.", KITOB),
            ("Imzo", "Rektor\t(imzo)\tA.~B.~Karimov", "past", "Lavozim, imzo, familiya. Oldin 24 pt.", 24, 0,
             "Buyruq rahbar imzosi bilan kuchga kiradi.", KITOB),
        ],
    ),
]
KEYINGI = ["Rezyume", "Referat tituli", "Kurs ishi va BMI", "Xizmat xati", "Shartnoma", "Da'vo arizasi", "Vasiyatnoma", "Taklifnoma"]


def asos(buzuq=False):
    d = Document()
    s = d.sections[0]
    s.page_width, s.page_height = Cm(21), Cm(29.7)
    m = dict(top=2.5, bottom=2.5, left=2, right=2) if buzuq else HOSHIYA
    s.top_margin, s.bottom_margin, s.left_margin, s.right_margin = Cm(m["top"]), Cm(m["bottom"]), Cm(m["left"]), Cm(m["right"])
    n = d.styles["Normal"]
    n.font.name = "Calibri" if buzuq else "Times New Roman"
    n.font.size = Pt(11 if buzuq else 14)
    n.element.rPr.rFonts.set(qn("w:eastAsia"), n.font.name)
    n.paragraph_format.space_after = Pt(0)
    n.paragraph_format.space_before = Pt(0)
    n.paragraph_format.line_spacing = 1.15
    return d


def abzas(d, matn):
    """Bitta abzas; \\n -> satr uzilishi (Shift+Enter)."""
    p = d.add_paragraph()
    for i, q in enumerate(matn.split("\n")):
        if i:
            p.add_run().add_break()
        p.add_run(q)
    return p


def docx_yoz(h, buzuq):
    d = asos(buzuq)
    for kalit, matn, joy, _, oldin, keyin, _n, _a in h["qism"]:
        if buzuq:   # ataylab xato: har satr alohida abzas, Tab va bo'sh Enter bilan surish, oddiy probel, sana yo'q
            matn = matn.replace("~", " ")
            if joy == "ong":
                for q in matn.split("\n"):
                    d.add_paragraph("\t\t\t\t\t\t" + q)
                d.add_paragraph("")
            elif joy == "orta":
                d.add_paragraph("")
                d.add_paragraph("                         " + matn)
                d.add_paragraph("")
            elif joy == "matn":
                d.add_paragraph("\t" + matn.replace(", ", " , ", 1))
            elif joy == "chap":
                for q in matn.split("\n"):
                    d.add_paragraph(q)
            else:
                bol = matn.split("\t")
                if len(bol) > 1:   # sana (birinchi bo'lak) tushirib qoldiriladi
                    d.add_paragraph(""); d.add_paragraph("")
                    d.add_paragraph(" " * 50 + "      ".join(bol[1:]))
            continue
        p = abzas(d, matn.replace("~", NB))
        f = p.paragraph_format
        f.space_before, f.space_after = Pt(oldin), Pt(keyin)
        if joy == "ong":
            f.left_indent = Cm(9)
        elif joy == "orta":
            p.alignment = AL.CENTER
        elif joy == "matn":
            p.alignment = AL.JUSTIFY
            f.first_line_indent = Cm(XATBOSHI)
        elif joy == "chap":
            pass
        else:
            f.tab_stops.add_tab_stop(Cm(9)); f.tab_stops.add_tab_stop(Cm(16.5), TA.RIGHT)
    d.save(os.path.join(OUT, h["id"] + ("-xato" if buzuq else "") + ".docx"))


E = lambda s: html.escape(s, quote=True)
BOSH = """<!doctype html>
<html lang="uz"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{title} | Word darslik | Hakimov B.M.</title><meta name="description" content="{desc}">
<link rel="canonical" href="https://eduhakimov.github.io/word/hujjatlar/{fayl_nomi}">
<link rel="icon" href="../panel/belgi-32.png">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="../panel/panel.css?v=3"><link rel="stylesheet" href="hujjat.css?v=6"></head><body class="hj">
<header class="bosh"><img src="../panel/belgi-64.png" alt="" width="36" height="36">
<div><h1>{h1}</h1><p>{sub}</p></div><a class="sayt" href="{orqa}">{orqanom}</a></header>
"""
NEGA = '<dl class="nega"><dt>Nima uchun</dt><dd>%s</dd><dt>Asosi</dt><dd>%s</dd></dl>'


def varaq_matn(matn):
    """Varaqdagi matn: yashirin formatlash belgilari bilan (¶ tugmasi yoqilganda ko'rinadi)."""
    s = E(matn)
    s = s.replace("~", '<em class="m nb">°</em><span class="nbs">&nbsp;</span>')
    if "	" in matn:   # har bo'lak bitta blok: flex ichida so'zlar sochilib ketmasin
        s = "<u>" + s.replace("	", "</u>	<u>") + "</u>"
    s = s.replace("\t", '<em class="tb"><em class="m">→</em></em>')
    s = s.replace("\n", '<em class="m">↵</em><br>')
    return s + '<em class="m pm">¶</em>'


def qadam_tuz(h):
    """Qismlardan Word'da tayyorlash qadamlarini tuzadi (maxsus 'qadam' berilmagan hujjatlar uchun)."""
    q = ["Word'da yangi hujjat oching: <b>Ctrl+N</b>. <b>Home</b> \u2192 <b>\u00b6</b> tugmasini yoqing: Enter, probel va Tab ko'rinib turadi.",
         "<b>Layout</b> \u2192 <b>Margins</b> \u2192 <b>Custom Margins</b>: yuqori 2, pastki 2, chap 3, o'ng 1,5 sm.",
         "Shrift <b>Times New Roman</b>, o'lcham <b>14</b>."]
    def orl(o, k):
        x = [("Before: <b>%d pt</b>" % o) if o else "", ("After: <b>%d pt</b>" % k) if k else ""]
        x = ", ".join(y for y in x if y)
        return (" " + x + ".") if x else ""
    for kalit, matn, joy, _, oldin, keyin, _n, _a in h["qism"]:
        kop = "\n" in matn
        if joy == "ong":
            q.append("<b>%s</b> blokini yozing: satr oxirida <b>Shift+Enter</b>, blok oxirida <b>Enter</b>. Paragraph oynasi \u2192 Left: <b>9 sm</b>.%s" % (E(kalit), orl(oldin, keyin)))
        elif joy == "orta":
            q.append("<b>%s</b>: %s. <b>Ctrl+E</b> (o'rtaga), Left: 0, First line: yo'q.%s Bo'sh Enter bosmang."
                     % (E(kalit), "satrlar <b>Shift+Enter</b> bilan" if kop else "<b>" + E(matn) + "</b> deb yozing", orl(oldin, keyin)))
        elif joy == "matn":
            q.append("<b>Enter</b> bosib <b>%s</b> abzasini yozing: satr oxirida Enter bosilmaydi. <b>Ctrl+J</b> (ikki chetga), keyin Paragraph oynasi → Special: First line <b>1,25 sm</b>.%s" % (E(kalit), orl(oldin, keyin)))
        elif "\t" in matn:
            q.append("<b>Enter</b> \u2192 <b>%s</b>: bo'laklar orasida <b>Tab</b>. First line: yo'q.%s Lineykada 9 sm ga chap, 16,5 sm ga o'ng tab qo'ying. Ism va familiya orasida <b>Ctrl+Shift+Space</b>." % (E(kalit), orl(oldin, keyin)))
        else:
            q.append("<b>Enter</b> \u2192 <b>%s</b>ni yozing. First line: yo'q.%s" % (E(kalit), orl(oldin, keyin)))
    q.append("<b>Ctrl+S</b> bilan saqlang va faylni tekshirgichga tashlang.")
    return q


def sahifa(h):
    qs = h["qism"]
    varaq = []
    for i, (kalit, matn, joy, izoh, oldin, keyin, nega, qasos) in enumerate(qs):
        orl = " · ".join(x for x in (("oldin %d pt" % oldin) if oldin else "", ("keyin %d pt" % keyin) if keyin else "") if x)
        varaq.append('<button type="button" class="q q-%s" data-i="%d" aria-label="%s" style="margin-top:%.2fem;margin-bottom:%.2fem">%s<i>%d</i><span>%s</span></button>'
                     % (joy, i, E(kalit), oldin / 14.0, keyin / 14.0, ('<small class="m sp">%s</small>' % orl) if orl else "", i + 1, varaq_matn(matn)))
    izohlar = json.dumps([[q[0], q[3], q[6], q[7]] for q in qs], ensure_ascii=False)
    qadamlar = json.dumps(qadam_tuz(h), ensure_ascii=False)
    s = BOSH.format(fayl_nomi=h["id"] + ".html", title=h["nom"] + ": namuna va tayyorlash qadamlari", desc=E(h["mazmun"]), h1=h["nom"], sub=h["guruh"], orqa="./", orqanom="Hujjatlar")
    s += '<main>\n<section class="kirish"><h2>%s</h2><p>%s</p><p class="izoh">Asosi: %s</p></section>\n' % (E(h["mazmun"]), E("Qachon yoziladi: " + h["qachon"]), E(h["asos"]))
    s += ('<section class="vb"><h3>Varaqda nima qayerda turadi</h3><p class="izoh">Raqamni bosing: shu qism nima ekani va nima uchun kerakligini ko\'rasiz.</p>'
          '<label class="almash"><input type="checkbox" id="belgi"><span>¶ Enter, Shift+Enter, Tab va oraliqlarni ko\'rsat</span></label>')
    s += '<div class="a4%s" id="a4"><div class="olch t">2 sm</div><div class="olch l">3 sm</div><div class="olch r">1,5 sm</div><div class="olch b">2 sm</div><div class="ichi">%s</div></div>' % (" zich" if len(qs) > 8 else "", "".join(varaq))
    s += ('<p class="belgilar"><b>¶</b> Enter <b>↵</b> Shift+Enter <b>→</b> Tab <b>°</b> ajralmas probel. <a class="havola" href="qoidalar.html">Terish qoidalari va asoslari</a></p>'
          '<div class="tush" id="tush" aria-live="polite"></div></section>\n')
    s += '<section class="vb"><h3>Word\'da tayyorlash</h3><div class="qadam" id="qadam"></div></section>\n'
    s += ('<section class="kirish"><h3>Topshiriq</h3><p>Buzilgan nusxani yuklab oling, Word\'da tuzating va tekshirgichga tashlang: nechta xato qolgani chiqadi.</p>'
          '<div class="qt"><a class="tugma" href="%s-xato.docx" download>Buzilgan nusxa</a><a class="tugma ikkinchi" href="%s.docx" download>To\'g\'ri namuna</a></div>'
          '<a class="tugma katta" href="../panel/?tur=%s">Tekshirgichni ochish</a></section>\n' % (h["id"], h["id"], h["id"]))
    s += "</main>\n<script>var IZOH=%s,QADAM=%s;</script><script src=\"hujjat.js?v=3\"></script></body></html>\n" % (izohlar, qadamlar)
    open(os.path.join(OUT, h["id"] + ".html"), "w", encoding="utf-8").write(s)


def qoidalar():
    s = BOSH.format(fayl_nomi="qoidalar.html", title="Terish qoidalari: Enter, Shift+Enter, abzas oralig'i", desc="Word'da hujjat terishning aniq qoidalari va ularning asoslari: qachon Enter, qachon Shift+Enter, abzas oralig'i, xatboshi, hoshiyalar.",
                    h1="Terish qoidalari", sub="Har hujjatda bir xil", orqa="./", orqanom="Hujjatlar")
    s += ('<main>\n<section class="kirish"><h2>Hujjat bir marta to\'g\'ri teriladi</h2>'
          '<p>Har qoidada: nima qilinadi, nima uchun va qayerdan kelib chiqqan. Belgilar: ¶ Enter, ↵ Shift+Enter, · probel, ° ajralmas probel, → Tab (Word\'da Home → ¶ tugmasi ko\'rsatadi).</p></section>\n')
    s += '<h3 class="bolim">O\'lchamlar</h3>\n'
    for nom, qiymat, nega, asos in OLCHAM:
        s += '<section class="qd"><div class="qdb"><kbd>%s</kbd><h3>%s</h3></div>%s</section>\n' % (E(qiymat), E(nom), NEGA % (E(nega), E(asos)))
    s += '<h3 class="bolim">Klavishlar va abzas</h3>\n'
    for qid, klavish, nom, jumla, yomon, yaxshi, nega, asos in QOIDA:
        s += ('<section class="qd" id="%s"><div class="qdb"><kbd>%s</kbd><h3>%s</h3></div><p>%s</p>'
              '<div class="farq2"><div><span>Noto\'g\'ri</span><pre class="yo">%s</pre></div><div><span>To\'g\'ri</span><pre class="ya">%s</pre></div></div>%s</section>\n'
              % (qid, E(klavish), E(nom), E(jumla), E(yomon), E(yaxshi), NEGA % (E(nega), E(asos))))
    s += "</main></body></html>\n"
    open(os.path.join(OUT, "qoidalar.html"), "w", encoding="utf-8").write(s)
    # tekshirgich uchun: qoida id -> [nega, asos]
    n = {q[0]: [q[6], q[7]] for q in QOIDA}
    n.update({"hoshiya": [OLCHAM[0][2] + " " + OLCHAM[1][2], OLCHAM[0][3]], "shrift": [OLCHAM[3][2], OLCHAM[3][3]], "olcham": [OLCHAM[3][2], OLCHAM[3][3]],
              "xatboshi": [OLCHAM[4][2], OLCHAM[4][3]]})
    for h in HUJJATLAR:
        for q in h["qism"]:
            n[h["id"] + ":" + q[0]] = [q[6], q[7]]
            n.setdefault(h["id"] + ":" + q[2], [q[6], q[7]])
    open(os.path.join(OUT, "..", "panel", "nega.js"), "w", encoding="utf-8").write("window.WNega=" + json.dumps(n, ensure_ascii=False) + ";\n")


def indeks():
    s = BOSH.format(fayl_nomi="", title="Hujjat namunalari", desc="Ariza, bildirgi, ma'lumotnoma va boshqa hujjatlar: namuna, tayyorlash qadamlari va tekshiruv.",
                    h1="Hujjat namunalari", sub="Namuna, qadamlar, tekshiruv", orqa="../", orqanom="Darslik")
    s += ('<main>\n<section class="kirish"><h2>Har hujjatni bir marta o\'zingiz yasang</h2><p>Namunani ko\'ring, Word\'da tayyorlang, tekshirgich xatoni ko\'rsatadi.</p>'
          '<a class="tugma ikkinchi" href="qoidalar.html">Avval: terish qoidalari va asoslari</a></section>\n<div class="rst">')
    for h in HUJJATLAR:
        s += '<a class="hk" href="%s.html"><b>%s</b><span>%s</span></a>' % (h["id"], E(h["nom"]), E(h["guruh"]))
    # tayyor bo'lmagan hujjatlar kartochkasi ko'rsatilmaydi (va'da emas); o'lcham darsi bor turlar o'sha darsga olib boradi
    for n, href in (("Rezyume", "../olchov/rezyume.html"), ("Referat", "../olchov/referat.html"), ("Kurs ishi", "../olchov/kurs-ishi.html"), ("Bitiruv malakaviy ishi", "../olchov/bmi.html")):
        s += '<a class="hk" href="%s"><b>%s</b><span>Aniq o&#39;lchamlar darsi (simulyator)</span></a>' % (href, E(n))
    s += "</div>\n</main></body></html>\n"
    open(os.path.join(OUT, "index.html"), "w", encoding="utf-8").write(s)


if __name__ == "__main__":
    os.makedirs(OUT, exist_ok=True)
    for h in HUJJATLAR:
        docx_yoz(h, False); docx_yoz(h, True); sahifa(h)
    qoidalar(); indeks()
    print("hujjat:", len(HUJJATLAR), "qoida:", len(QOIDA), "navbatda:", len(KEYINGI))
