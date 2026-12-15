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
]
KEYINGI = ["Ma'lumotnoma", "Rezyume",
           "Referat tituli", "Kurs ishi va BMI", "Hisobot", "Buyruq", "Bayonnoma", "Dalolatnoma", "Xizmat xati", "Shartnoma", "Da'vo arizasi"]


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
        else:
            f.tab_stops.add_tab_stop(Cm(9)); f.tab_stops.add_tab_stop(Cm(16.5), TA.RIGHT)
    d.save(os.path.join(OUT, h["id"] + ("-xato" if buzuq else "") + ".docx"))


E = lambda s: html.escape(s, quote=True)
BOSH = """<!doctype html>
<html lang="uz"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{title} | Word darslik | Hakimov B.M.</title><meta name="description" content="{desc}">
<link rel="icon" href="../panel/belgi-32.png">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="../panel/panel.css?v=3"><link rel="stylesheet" href="hujjat.css?v=4"></head><body class="hj">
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
    s = BOSH.format(title=h["nom"] + ": namuna va tayyorlash qadamlari", desc=E(h["mazmun"]), h1=h["nom"], sub=h["guruh"], orqa="./", orqanom="Hujjatlar")
    s += '<main>\n<section class="kirish"><h2>%s</h2><p>%s</p><p class="izoh">Asosi: %s</p></section>\n' % (E(h["mazmun"]), E("Qachon yoziladi: " + h["qachon"]), E(h["asos"]))
    s += ('<section class="vb"><h3>Varaqda nima qayerda turadi</h3><p class="izoh">Raqamni bosing: shu qism nima ekani va nima uchun kerakligini ko\'rasiz.</p>'
          '<label class="almash"><input type="checkbox" id="belgi"><span>¶ Enter, Shift+Enter, Tab va oraliqlarni ko\'rsat</span></label>')
    s += '<div class="a4" id="a4"><div class="olch t">2 sm</div><div class="olch l">3 sm</div><div class="olch r">1,5 sm</div><div class="olch b">2 sm</div><div class="ichi">%s</div></div>' % "".join(varaq)
    s += ('<p class="belgilar"><b>¶</b> Enter <b>↵</b> Shift+Enter <b>→</b> Tab <b>°</b> ajralmas probel. <a class="havola" href="qoidalar.html">Terish qoidalari va asoslari</a></p>'
          '<div class="tush" id="tush" aria-live="polite"></div></section>\n')
    s += '<section class="vb"><h3>Word\'da tayyorlash</h3><div class="qadam" id="qadam"></div></section>\n'
    s += ('<section class="kirish"><h3>Topshiriq</h3><p>Buzilgan nusxani yuklab oling, Word\'da tuzating va tekshirgichga tashlang: nechta xato qolgani chiqadi.</p>'
          '<div class="qt"><a class="tugma" href="%s-xato.docx" download>Buzilgan nusxa</a><a class="tugma ikkinchi" href="%s.docx" download>To\'g\'ri namuna</a></div>'
          '<a class="tugma katta" href="../panel/?tur=%s">Tekshirgichni ochish</a></section>\n' % (h["id"], h["id"], h["id"]))
    s += "</main>\n<script>var IZOH=%s,QADAM=%s;</script><script src=\"hujjat.js?v=3\"></script></body></html>\n" % (izohlar, qadamlar)
    open(os.path.join(OUT, h["id"] + ".html"), "w", encoding="utf-8").write(s)


def qoidalar():
    s = BOSH.format(title="Terish qoidalari: Enter, Shift+Enter, abzas oralig'i", desc="Word'da hujjat terishning aniq qoidalari va ularning asoslari: qachon Enter, qachon Shift+Enter, abzas oralig'i, xatboshi, hoshiyalar.",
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
    s = BOSH.format(title="Hujjat namunalari", desc="Ariza, bildirgi, ma'lumotnoma va boshqa hujjatlar: namuna, tayyorlash qadamlari va tekshiruv.",
                    h1="Hujjat namunalari", sub="Namuna, qadamlar, tekshiruv", orqa="../", orqanom="Darslik")
    s += ('<main>\n<section class="kirish"><h2>Har hujjatni bir marta o\'zingiz yasang</h2><p>Namunani ko\'ring, Word\'da tayyorlang, tekshirgich xatoni ko\'rsatadi.</p>'
          '<a class="tugma ikkinchi" href="qoidalar.html">Avval: terish qoidalari va asoslari</a></section>\n<div class="rst">')
    for h in HUJJATLAR:
        s += '<a class="hk" href="%s.html"><b>%s</b><span>%s</span></a>' % (h["id"], E(h["nom"]), E(h["guruh"]))
    for n in KEYINGI:
        s += '<div class="hk kut"><b>%s</b><span>tayyorlanmoqda</span></div>' % E(n)
    s += "</div>\n</main></body></html>\n"
    open(os.path.join(OUT, "index.html"), "w", encoding="utf-8").write(s)


if __name__ == "__main__":
    os.makedirs(OUT, exist_ok=True)
    for h in HUJJATLAR:
        docx_yoz(h, False); docx_yoz(h, True); sahifa(h)
    qoidalar(); indeks()
    print("hujjat:", len(HUJJATLAR), "qoida:", len(QOIDA), "navbatda:", len(KEYINGI))
