# -*- coding: utf-8 -*-
"""Hujjat o'lchamlari darslari: word/olchov/<id>.html + indeks.

Ishga tushirish (sayt ildizidan):  python _manba/word_olchov.py
Yangi hujjat turi: DOCS ga lug'at qo'shing (qoidalar, terminlar, tekshiruv varaqasi, mini test).
Qoida: manbasi aniq bo'lmagan raqamni o'ylab topmang; "farq qilishi mumkin" deb belgilang.
"""
import io, os, json, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from word_amaliy import head_footer, esc, SITE

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "word", "olchov")
V = "3"

ASOS = ("Asos: OAK rayosatining dissertatsiya rasmiylashtirish qoidalari (lex.uz/docs/2622518, 18-band): A4, 1,5 interval, maydonlar 2/2/3/1,5 sm, "
        "xatboshi 1,27 sm, Times New Roman 14. OTM referat/kurs ishi talablari shu amaliyotga tayanadi, lekin <b>OTM va kafedra metodik ko'rsatmasi bo'yicha farq qilishi mumkin</b>: "
        "o'z kafedrangiz ko'rsatmasini oldin tekshiring.")

COMMON_TERMS = [
    dict(n="Maydon (Margins)", hl="left", t="Matn bosilmaydigan bo'sh chet. To'rtta: yuqori, quyi, chap, o'ng. Chap maydon odatda kattaroq: varaq tikish uchun joy qoladi."),
    dict(n="Kegl (pt)", hl="size", t="Harf o'lchami punkt (pt) da o'lchanadi. 1 pt = 1/72 dyuym. Ekranda 96 dpi da 1 pt \u2248 1,33 px."),
    dict(n="Interval (Line spacing)", hl="spacing", t="Qatorlar oralig'i. 1,5 degani qator qadami bir yarim barobar katta."),
    dict(n="Xatboshi (First line)", hl="indent", t="Abzasning birinchi qatori ichkariga kiradi. Ekranda 1 sm \u2248 37,8 px."),
    dict(n="Tekislash (Alignment)", hl="align", t="Matn chetlarga qanday yopishadi. Justified: chap va o'ng chekka teng, abzas toza ko'rinadi."),
]
SAY = dict(top="Yuqori maydonni 2 sm qiling", bottom="Quyi maydonni 2 sm qiling", left="Chap maydonni 3 sm qiling", right="O'ng maydonni 1,5 sm qiling",
           font="Shriftni Times New Roman qiling", size="Kegl (Size) ni 14 qiling", spacing="Line spacing: Multiple ni 1,5 qiling",
           indent="First line (xatboshi) ni 1,25 sm qiling", align="Alignment ni Justified (ikki chetga) qiling")
HINT = dict(top="yuqori 2 sm bo'lsin", bottom="quyi 2 sm bo'lsin", left="chap 3 sm (30 mm) bo'lsin", right="o'ng 1,5 sm (15 mm) bo'lsin",
            font="Times New Roman tanlang", size="14 yozing", spacing="1,5 tanlang", indent="1,25 yozing", align="Justified tanlang")
WHY = dict(top="Yuqori maydon 20 mm: sahifa raqami va yuqori chekka uchun joy.", bottom="Quyi maydon 20 mm.",
           left="Chap maydon 30 mm: kattaroq, chunki varaq shu tomondan tikiladi.", right="O'ng maydon 15 mm: eng tor chet.",
           font="Shrift Times New Roman: hamma kompyuterda bor, hujjat buzilmaydi.", size="Kegl 14 pt \u2248 18,7 px: o'qishga qulay.",
           spacing="Interval 1,5: qatorlar siqilmaydi.", indent="Xatboshi 1,25 sm \u2248 47 px: abzas boshi ko'rinib turadi.",
           align="Ikki chetga tekislash: chekkalar tekis, matn tartibli ko'rinadi.")
INIT = dict(top=2.54, bottom=2.54, left=2.54, right=2.54, font="Calibri", size=11, spacing=1.08, indent=0, align="left")
RULE = dict(top=2, bottom=2, left=3, right=1.5, font="Times New Roman", size=14, spacing=1.5, indent=[1.25, 1.27], align="justify")
WRONG = dict(top=[2.54, 3], bottom=[2.54, 3], left=[2, 2.54], right=[2, 3], font=["Calibri", "Arial"], size=[12, 16], spacing=[1, 2], indent=[0, 2], align=["left", "center"])
ORDER = ["left", "right", "top", "bottom", "font", "size", "spacing", "indent", "align"]

CHECK_BASE = [
    ("Qog'oz", "A4 (210 \u00D7 297 mm)", "Layout \u203A Size \u203A A4"),
    ("Maydonlar", "yuqori 20, quyi 20, chap 30, o'ng 15 mm", "Layout \u203A Margins \u203A Custom Margins"),
    ("Shrift", "Times New Roman, 14 pt", "Home \u203A Font"),
    ("Interval", "1,5", "Home \u203A Paragraph \u203A Line spacing: Multiple 1,5"),
    ("Xatboshi", "1,25 sm (\u2248 47 px)", "Paragraph \u203A Special \u203A First line"),
    ("Tekislash", "Ikki chetga (Justified)", "Ctrl+J"),
    ("Sahifa raqami", "odatda pastda o'rtada, titulda ko'rsatilmaydi (OTM bo'yicha farq qiladi)", "Insert \u203A Page Number"),
]

QUIZ_BASE = [
    dict(q="Referatda chap maydon necha mm?", o=["15 mm", "20 mm", "30 mm", "25,4 mm"], a=2),
    dict(q="O'ng maydon necha mm?", o=["15 mm", "30 mm", "20 mm", "10 mm"], a=0),
    dict(q="1,25 sm ekranda (96 dpi) taxminan necha px?", o=["12 px", "25 px", "47 px", "125 px"], a=2),
    dict(q="14 pt taxminan necha px?", o=["10 px", "14 px", "19 px", "28 px"], a=2),
    dict(q="Asosiy matn qanday tekislanadi?", o=["Chapga", "O'rtaga", "O'ngga", "Ikki chetga"], a=3),
    dict(q="Qator oralig'i (interval) qancha?", o=["1", "1,08", "1,5", "3"], a=2),
]

DOCS = [
    dict(id="referat", tag="Referat", file="Referat.docx", title="Referat: sahifa o'lchamlari",
         goal="Referat sahifasini aniq o'lchamlar bilan sozlang: maydonlar, shrift, interval, xatboshi.",
         task="Referat uchun sahifani sozlang: maydonlar, shrift, kegl, interval, xatboshi, tekislash.",
         terms=COMMON_TERMS, order=ORDER, init=INIT, rule=RULE, wrong=WRONG, say=SAY, hint=HINT, why=WHY, check=CHECK_BASE,
         structTitle="Referat tuzilishi (tartib)", struct=[("Titul varaq", "c big"), ("Mundarija (reja)", ""), ("Kirish", ""), ("Asosiy qism (bandlar)", ""), ("Xulosa", ""), ("Foydalanilgan adabiyotlar", "")],
         structNote="Titul tartibi: vazirlik va universitet nomi (o'rtada), fakultet/kafedra, REFERAT so'zi (kattaroq, qalin), mavzu, bajardi/qabul qildi (o'ngda), shahar va yil (pastda o'rtada). Titulning aniq mm joylari OTM shabloniga bog'liq: <b>kafedra namunasi bo'yicha</b> oling.",
         quiz=QUIZ_BASE, note=ASOS),
    dict(id="kurs-ishi", tag="Kurs ishi", file="Kurs ishi.docx", title="Kurs ishi: titul va matn o'lchamlari",
         goal="Kurs ishi matnining o'lchamlarini aniq sozlang va tuzilishini eslab qoling.",
         task="Kurs ishi matni uchun sahifani sozlang: maydonlar, shrift, kegl, interval, xatboshi, tekislash.",
         terms=COMMON_TERMS, order=ORDER, init=INIT, rule=RULE, wrong=WRONG, say=SAY, hint=HINT, why=WHY, check=CHECK_BASE,
         structTitle="Kurs ishi tuzilishi (tartib)", struct=[("Titul varaq", "c big"), ("Mundarija", ""), ("Kirish", ""), ("I bob, II bob (boblar va paragraflar)", ""), ("Xulosa", ""), ("Foydalanilgan adabiyotlar ro'yxati", ""), ("Ilovalar (kerak bo'lsa)", "")],
         structNote="Titul: vazirlik/universitet, fakultet, kafedra, KURS ISHI, fan nomi, mavzu, bajardi, ilmiy rahbar, shahar va yil. Joylashuvi va ba'zi kegllar <b>OTM/kafedra shabloniga qarab farq qiladi</b>: aniq mm uchun kafedra metodik ko'rsatmasini oling.",
         quiz=QUIZ_BASE + [dict(q="Kurs ishida Xulosadan keyin nima keladi?", o=["Kirish", "Foydalanilgan adabiyotlar", "Titul", "Mundarija"], a=1)], note=ASOS),
    dict(id="rezyume", tag="Rezyume", file="Rezyume.docx", title="Rezyume: sahifa o'lchamlari",
         goal="Rezyumeni o'qishga qulay qilib sozlang. Davlat me'yori yo'q, shuning uchun amaliy tavsiya.",
         task="Rezyume uchun sahifani sozlang: maydonlar, shrift, kegl, interval.",
         terms=[COMMON_TERMS[0], COMMON_TERMS[1], COMMON_TERMS[2]],
         order=["top", "bottom", "left", "right", "font", "size", "spacing"],
         init=dict(INIT, size=12), rule=dict(top=2, bottom=2, left=2, right=2, font="Arial", size=11, spacing=1.15, indent=0, align="left"),
         wrong=dict(top=[2.54, 1], bottom=[2.54, 1], left=[2.54, 1], right=[2.54, 1], font=["Calibri", "Cambria"], size=[9, 14], spacing=[1, 2]),
         say=dict(top="Yuqori maydonni 2 sm qiling", bottom="Quyi maydonni 2 sm qiling", left="Chap maydonni 2 sm qiling", right="O'ng maydonni 2 sm qiling",
                  font="Shriftni Arial qiling", size="Kegl (Size) ni 11 qiling", spacing="Line spacing: Multiple ni 1,15 qiling"),
         hint=dict(top="2 yozing", bottom="2 yozing", left="2 yozing", right="2 yozing", font="Arial tanlang", size="11 yozing", spacing="1,15 tanlang"),
         why=dict(top="Yuqori maydon 20 mm: sahifa toza ko'rinadi.", bottom="Quyi maydon 20 mm.", left="Chap maydon 20 mm: hamma tomon bir xil, ixcham.", right="O'ng maydon 20 mm.",
                  font="Arial: sodda, ekranda ham, qog'ozda ham o'qishga qulay.", size="Kegl 11 pt \u2248 14,7 px: bir sahifaga sig'adi.", spacing="Interval 1,15: qatorlar siqilmaydi, joy tejaladi."),
         check=[("Qog'oz", "A4 (210 \u00D7 297 mm)", "Layout \u203A Size \u203A A4"), ("Maydonlar", "hamma tomondan 20 mm (tavsiya)", "Layout \u203A Margins \u203A Custom Margins"),
                ("Shrift", "Arial 11 pt (tavsiya)", "Home \u203A Font"), ("Interval", "1,15 (tavsiya)", "Home \u203A Paragraph \u203A Line spacing"),
                ("Tekislash", "Chapga (Left), Justified emas", "Ctrl+L"), ("Hajm", "ko'pincha 1 sahifa (tavsiya)", "Status bar: Page 1 of 1"), ("Fayl turi", "PDF yuborish qulay: shrift buzilmaydi", "File \u203A Save As \u203A PDF")],
         structTitle="Rezyume bo'limlari (tavsiya etilgan tartib)", struct=[("Ism va familiya (boshqa matndan kattaroq, qalin)", "big"), ("Aloqa: telefon, e-pochta, shahar", ""), ("Maqsad (1\u20132 qator)", ""), ("Tajriba (oxirgisidan boshlab)", ""), ("Ta'lim", ""), ("Ko'nikmalar va tillar", "")],
         structNote="<b>Rezyume uchun davlat yoki OTM tomonidan belgilangan o'lcham yo'q.</b> Bu yerdagi raqamlar amaliy tavsiya: o'qishga qulay va bir sahifaga sig'adi. Ish beruvchi shablon bersa, o'shani qo'llang.",
         quiz=[dict(q="Rezyume uchun rasmiy davlat me'yori bormi?", o=["Ha, qonun bilan belgilangan", "Yo'q, bu amaliy tavsiya", "Faqat OTM uchun bor", "Faqat PDF uchun bor"], a=1),
               dict(q="Bu darsda tavsiya etilgan maydon necha mm?", o=["20 mm", "30 mm", "15 mm", "5 mm"], a=0),
               dict(q="11 pt taxminan necha px?", o=["8 px", "11 px", "15 px", "22 px"], a=2),
               dict(q="Rezyume matni qanday tekislanadi?", o=["Ikki chetga", "Chapga", "O'rtaga", "O'ngga"], a=1),
               dict(q="Rezyume ko'pincha necha sahifa bo'ladi?", o=["1", "5", "10", "20"], a=0)],
         note="Rezyumeda <b>davlat yoki OTM me'yori yo'q</b>: raqamlar amaliy tavsiya. Referat va kurs ishi uchun OTM talablari alohida (ularning sahifasiga qarang)."),
]

# ---------------------------------------------------------------- qolgan hujjatlar (generator orqali)
ASOS_ISH = ("Asos: OAK rayosatining rasmiylashtirish qoidalari (lex.uz/docs/2622518, 18-band): maydonlar 2/2/3/1,5 sm, xatboshi 1,27 sm, Times New Roman 14. "
            "Ish hujjatlari uchun alohida me'yor lex.uz da topilmadi: shu o'lcham amaliyot sifatida qo'llanadi, <b>tashkilot yoki OTM ko'rsatmasi bo'yicha farq qilishi mumkin</b>. "
            "Interval bu hujjatda baholanmaydi (manbada aniq raqam yo'q).")
ASOS_TEZIS = ASOS + " <b>Tezis, maqola va annotatsiyada konferensiya yoki jurnal talabi ustun</b>: bu dars o'lchamlarni mashq qilish uchun, buyurtmachi talabini albatta o'qing."
NOINT = [k for k in ORDER if k != "spacing"]
CHECK_ISH = [r for r in CHECK_BASE if r[0] != "Interval"]
QUIZ_ISH = [q for q in QUIZ_BASE if "interval" not in q["q"]]


def mk(id_, tag, title, goal, task, struct_t, struct, struct_n, extra_q=None, ish=False, tez=False, check_extra=None):
    d = dict(id=id_, tag=tag, file=title.split(":")[0] + ".docx", title=title, goal=goal, task=task, terms=COMMON_TERMS,
             order=NOINT if ish else ORDER, init=INIT, rule=RULE, wrong=WRONG, say=SAY, hint=HINT, why=WHY,
             check=(CHECK_ISH if ish else CHECK_BASE) + (check_extra or []),
             structTitle=struct_t, struct=struct, structNote=struct_n,
             quiz=(QUIZ_ISH if ish else QUIZ_BASE) + (extra_q or []), note=ASOS_ISH if ish else (ASOS_TEZIS if tez else ASOS))
    return d


DOCS += [
    mk("mustaqil-ish", "Mustaqil ish", "Mustaqil ish: sahifa o'lchamlari", "Mustaqil ish matnini aniq o'lchamlar bilan sozlang.",
       "Mustaqil ish uchun sahifani sozlang: maydonlar, shrift, kegl, interval, xatboshi, tekislash.",
       "Mustaqil ish tuzilishi (odatda)", [("Titul varaq", "c big"), ("Reja yoki mundarija", ""), ("Kirish", ""), ("Asosiy qism", ""), ("Xulosa", ""), ("Adabiyotlar", "")],
       "Tuzilish va titul fan o'qituvchisi shabloniga qarab <b>farq qilishi mumkin</b>."),
    mk("annotatsiya", "Annotatsiya", "Annotatsiya: matn o'lchamlari", "Annotatsiya matnini aniq o'lchamlar bilan sozlang.",
       "Annotatsiya matni uchun sahifani sozlang.", "Annotatsiya nimadan iborat", [("Mavzu nomi", "c big"), ("Muallif (F.I.O.)", "c"), ("Annotatsiya: 1 abzas, maqsad va natija", ""), ("Kalit so'zlar", "")],
       "Hajm (so'z soni) va tillar soni (o'zbek, rus, ingliz) <b>jurnal yoki konferensiya talabiga bog'liq</b>: bu yerda raqam berilmadi.", tez=True,
       extra_q=[dict(q="Annotatsiya hajmini kim belgilaydi?", o=["Word", "Jurnal yoki konferensiya talabi", "Hamma joyda 100 so'z", "Hech kim"], a=1)]),
    mk("tezis", "Tezis", "Tezis: matn o'lchamlari", "Konferensiya tezisini aniq o'lchamlar bilan sozlang.",
       "Tezis uchun sahifani sozlang.", "Tezis tuzilishi (odatda)", [("Sarlavha (o'rtada, bosh harflar)", "c big"), ("Muallif, tashkilot", "c"), ("Matn (1–2 sahifa)", ""), ("Adabiyotlar", "")],
       "Sahifa soni, maydonlar va shrift <b>konferensiya talabnomasida</b> belgilanadi: avvalo shuni o'qing.", tez=True,
       extra_q=[dict(q="Tezis o'lchamlari bo'yicha qaysi talab ustun?", o=["Konferensiya talabnomasi", "Word standarti", "Do'st maslahati", "Hech biri"], a=0)]),
    mk("maqola", "Ilmiy maqola", "Ilmiy maqola: matn o'lchamlari", "Ilmiy maqola matnini aniq o'lchamlar bilan sozlang.",
       "Ilmiy maqola uchun sahifani sozlang.", "Maqola tuzilishi (odatda)", [("Sarlavha", "c big"), ("Mualliflar, tashkilot", "c"), ("Annotatsiya va kalit so'zlar", ""), ("Kirish", ""), ("Usullar va natijalar", ""), ("Xulosa", ""), ("Adabiyotlar", "")],
       "Bo'limlar nomi va tartibi <b>jurnal qoidalariga qarab farq qiladi</b>.", tez=True,
       extra_q=[dict(q="Maqola o'lchamlari jurnal talabidan farq qilsa?", o=["Word standartini qoldiraman", "Jurnal talabiga o'tkazaman", "Bari bir", "Maqolani bekor qilaman"], a=1)]),
    mk("ariza", "Ariza", "Ariza: sahifa o'lchamlari", "Ariza matnini aniq o'lchamlar bilan sozlang.",
       "Ariza uchun sahifani sozlang: maydonlar, shrift, kegl, xatboshi, tekislash.", "Ariza qismlari (tartib)", [("Kimga (o'ngda)", "r"), ("Kimdan (o'ngda)", "r"), ("ARIZA (o'rtada)", "c big"), ("Matn", ""), ("Sana va imzo", "")],
       "Tartib shu, lekin <b>tashkilot shabloni farq qilishi mumkin</b>. Matn terish qoidalari: Hujjat namunalari bo'limiga qarang.", ish=True),
    mk("tushuntirish-xati", "Tushuntirish xati", "Tushuntirish xati: sahifa o'lchamlari", "Tushuntirish xati matnini aniq o'lchamlar bilan sozlang.",
       "Tushuntirish xati uchun sahifani sozlang.", "Tushuntirish xati qismlari", [("Kimga (o'ngda)", "r"), ("Kimdan (o'ngda)", "r"), ("TUSHUNTIRISH XATI (o'rtada)", "c big"), ("Nima bo'ldi, sababi", ""), ("Sana va imzo", "")],
       "<b>Tashkilot shabloni farq qilishi mumkin.</b>", ish=True),
    mk("hisobot", "Hisobot", "Hisobot: sahifa o'lchamlari", "Hisobot matnini aniq o'lchamlar bilan sozlang.",
       "Hisobot uchun sahifani sozlang.", "Hisobot qismlari (odatda)", [("Sarlavha: HISOBOT, davr", "c big"), ("Kirish qismi: maqsad", ""), ("Bajarilgan ishlar", ""), ("Natija va xulosa", ""), ("Sana va imzo", "")],
       "Qismlar <b>tashkilot talabiga qarab farq qilishi mumkin</b>.", ish=True),
    mk("bmi", "Bitiruv malakaviy ishi", "Bitiruv malakaviy ishi: o'lchamlar", "BMI matnini aniq o'lchamlar bilan sozlang va tuzilishini eslab qoling.",
       "BMI matni uchun sahifani sozlang.", "BMI tuzilishi (odatda)", [("Titul varaq", "c big"), ("Annotatsiya", ""), ("Mundarija", ""), ("Kirish", ""), ("Boblar", ""), ("Xulosa va takliflar", ""), ("Foydalanilgan adabiyotlar", ""), ("Ilovalar", "")],
       "Bo'limlar, hajm va titul <b>OTM va kafedra ko'rsatmasiga qarab farq qiladi</b>: aniq mm uchun o'sha hujjatni oling.",
       extra_q=[dict(q="BMI da Xulosadan keyin qaysi qism keladi?", o=["Kirish", "Foydalanilgan adabiyotlar", "Titul", "Annotatsiya"], a=1)]),
    mk("adabiyotlar", "Adabiyotlar ro'yxati", "Adabiyotlar ro'yxati: o'lchamlar", "Adabiyotlar ro'yxatining sahifa o'lchamlarini sozlang.",
       "Adabiyotlar ro'yxati uchun sahifani sozlang.", "Bir yozuv tarkibi (odatda)", [("Tartib raqami", ""), ("Muallif, F.I.O.", ""), ("Asar nomi", ""), ("Shahar: nashriyot, yil", ""), ("Sahifalar soni yoki betlar", "")],
       "Yozuv shakli va ro'yxat tartibi (alifbo yoki ishlatilish) <b>OTM va kafedra talabiga qarab farq qiladi</b>: namunani kafedradan oling.",
       extra_q=[dict(q="Ro'yxat yozuvining shakli qayerdan olinadi?", o=["Kafedra talabidan", "Tasodifan", "Word beradi", "Internetdan istalgan"], a=0)]),
]

DOCS.append(dict(
    id="taqdimot", engine="slayd", tag="Taqdimot", file="Taqdimot.pptx", title="Taqdimot: slayd o'lchamlari",
    goal="PowerPoint slaydini 16:9 (keng ekran) qilib sozlang: sm, dyuym va px o'lchamlari bilan.",
    task="Slaydni Widescreen (16:9) o'lchamiga keltiring.",
    terms=[dict(n="Slayd o'lchami (Slide Size)", t="Slaydning eni va bo'yi. Design yorlig'idagi Slide Size tugmasidan o'zgartiriladi."),
           dict(n="Widescreen (16:9)", t="Keng ekran: eni 13,333 dyuym, bo'yi 7,5 dyuym. 96 dpi da 1280 × 720 px.", em="33,867 × 19,05 sm"),
           dict(n="Standard (4:3)", t="Eski, kvadratroq shakl: eni 10 dyuym, bo'yi 7,5 dyuym. 96 dpi da 960 × 720 px.", em="25,4 × 19,05 sm"),
           dict(n="Nisbat (aspect ratio)", t="Eni bo'yiga nisbati. 16:9 va 4:3 ikkalasida bo'yi bir xil (19,05 sm), faqat eni farq qiladi.")],
    check=[("Slayd o'lchami", "Widescreen 16:9: 33,867 × 19,05 sm (13,333 × 7,5 dyuym)", "Design › Slide Size › Widescreen"),
           ("Ekrandagi o'lcham", "1280 × 720 px (96 dpi)", "Slide Size › Custom (sm dan hisoblang)"),
           ("Yo'nalish", "Landscape (yotiq)", "Slide Size oynasi"),
           ("Matn kegli", "o'qiladigan bo'lsin: rasmiy me'yor yo'q, kafedra talabini so'rang", "Home › Font Size")],
    structTitle="Taqdimot tuzilishi (odatda)", struct=[("Titul slayd: mavzu, muallif", "c big"), ("Reja", ""), ("Asosiy slaydlar (har slaydda bitta fikr)", ""), ("Xulosa", ""), ("E'tiboringiz uchun / Savollar", "c")],
    structNote="Slaydlar soni, kegl va dizayn talabi <b>OTM va kafedraga qarab farq qiladi</b>: bu yerda raqam berilmadi.",
    quiz=[dict(q="16:9 slayd eni necha sm?", o=["25,4", "33,87", "29,7", "21"], a=1),
          dict(q="16:9 slayd bo'yi necha sm?", o=["19,05", "21", "15", "29,7"], a=0),
          dict(q="16:9 slayd 96 dpi da necha px?", o=["1280 × 720", "1920 × 1080", "960 × 720", "800 × 600"], a=0),
          dict(q="4:3 slayd 96 dpi da necha px?", o=["1280 × 720", "960 × 720", "1024 × 576", "720 × 720"], a=1),
          dict(q="Slayd o'lchami qaysi yorliqda?", o=["Design", "Home", "Insert", "View"], a=0)],
    note="Asos: Microsoft PowerPoint standart slayd o'lchamlari (Widescreen 13,333 × 7,5 dyuym, Standard 4:3 10 × 7,5 dyuym). Slayd soni va matn kegli bo'yicha <b>rasmiy me'yor yo'q</b>, talabni o'qituvchidan so'rang."))


def cfg_of(d):
    c = {k: d[k] for k in ("id", "file", "title", "task", "terms", "structTitle", "structNote", "quiz", "note")}
    for k in ("order", "init", "rule", "wrong", "say", "hint", "why"):
        c[k] = d.get(k, {} if k not in ("order",) else [])
    c["check"] = [list(r) for r in d["check"]]
    c["struct"] = [list(r) for r in d["struct"]]
    return c


HEAD = """<!doctype html><html lang="uz"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>%(title)s | Word darslik | Hakimov B.M.</title>
<meta name="description" content="%(desc)s">
<meta name="author" content="Hakimov Bahtiyorjon Muzaffar o'g'li">
<link rel="canonical" href="%(site)s/word/olchov/%(fn)s">
<meta property="og:title" content="%(title)s"><meta property="og:description" content="%(desc)s"><meta property="og:url" content="%(site)s/word/olchov/%(fn)s"><meta property="og:image" content="%(site)s/photo.jpg">
<script>try{var t=localStorage.getItem('eduhakimov.theme');document.documentElement.setAttribute('data-theme',(t==='light')?'light':'dark');var r=localStorage.getItem('eduhakimov.rang');if(r)document.documentElement.setAttribute('data-rang',r)}catch(e){}</script>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&family=Unbounded:wght@600;700;800&family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,800&display=swap"><link rel="stylesheet" href="../../dizayn.css"><link rel="stylesheet" href="../word.css?v=7"><link rel="stylesheet" href="olchov.css?v=%(v)s">
</head><body>
%(hd)s
<main class="w">
"""


def page(d, hd):
    fn = d["id"] + ".html"
    desc = d["goal"] + " Soxta Word oynasida aniq o'lchamlar bilan o'rganing."
    cfg = json.dumps(cfg_of(d), ensure_ascii=False).replace("</", "<\\/")
    return (HEAD % dict(title=esc(d["title"]), desc=esc(desc), site=SITE, fn=fn, v=V, hd=hd)) + """<nav class='bk'><a href='./'>\u2190 Hujjat o'lchamlari</a><a href='../hujjatlar/'>Hujjat namunalari</a><a href='../'>Word darslik</a></nav><span class='tag'>%(tag)s \u00B7 Aniq o'lchamlar</span><h1>%(h1)s</h1><p class='lead'>%(goal)s</p>
<section class="ol" id="ol"><noscript><p>Bu dars JavaScript bilan ishlaydi.</p></noscript></section>
</main>
<script type="application/json" id="cfg">%(cfg)s</script>
<script src="../../i18n.js"></script><script src="../../mavzu.js"></script><script src="%(js)s.js?v=%(v)s"></script><script>%(sim)s.start(document.getElementById('ol'),JSON.parse(document.getElementById('cfg').textContent))</script>
</body></html>""" % dict(tag=esc(d["tag"]), h1=esc(d["title"]), goal=esc(d["goal"]), cfg=cfg, v=V, js="slayd" if d.get("engine") == "slayd" else "olchov", sim="SlaydSim" if d.get("engine") == "slayd" else "OlchovSim")


def index(hd):
    items = "".join("<a class='ci' href='%s.html'><b>%s</b><span>%s</span><em>%s</em></a>" % (d["id"], esc(d["title"]), esc(d["goal"]), esc(d["tag"])) for d in DOCS)
    return (HEAD % dict(title="Hujjat o'lchamlari", desc="Referat, kurs ishi, rezyume: aniq mm, pt va px o'lchamlari soxta Word oynasida.", site=SITE, fn="", v=V, hd=hd)) + """<nav class='bk'><a href='../'>\u2190 Word darslik</a><a href='../hujjatlar/'>Hujjat namunalari</a></nav><span class='tag'>Hujjat o'lchamlari</span><h1>Aniq o'lchamlar bilan o'rganing</h1>
<p class='lead'>Maydon, shrift, interval, xatboshi: mm, sm, pt va ekrandagi px bilan. Avval ko'rasiz, so'ng o'zingiz sozlaysiz, so'ng yordamsiz sinaysiz.</p>
<div class="cl">%s</div>
</main>
<script src="../../i18n.js"></script><script src="../../mavzu.js"></script></body></html>""" % items


def main():
    os.makedirs(OUT, exist_ok=True)
    hd = head_footer().replace('href="../../"', 'href="../../"')
    for d in DOCS:
        io.open(os.path.join(OUT, d["id"] + ".html"), "w", encoding="utf-8", newline="\n").write(page(d, hd))
    io.open(os.path.join(OUT, "index.html"), "w", encoding="utf-8", newline="\n").write(index(hd))
    print("olchov: %d dars" % len(DOCS))


if __name__ == "__main__":
    main()
