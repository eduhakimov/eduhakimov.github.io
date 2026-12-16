# -*- coding: utf-8 -*-
"""Amaliy (interaktiv) Word darslari: word/amaliy/<id>.html + modul kartochkalariga tugma.

Ishga tushirish (sayt ildizidan):  python _manba/word_amaliy.py
Tartib: word_qurish.py -> word_v2.py -> word_amaliy.py  (oxirgisi modul sahifalarini tugma bilan to'ldiradi).
Yangi mavzu: MAVZULAR ga lug'at qo'shing (ssenariy qoidalari: _manba/word-darslik/DAVOM-DIZAYN.md).
"""
import io, os, re, json, html

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
WORD = os.path.join(ROOT, "word")
OUT = os.path.join(WORD, "amaliy")
SITE = "https://eduhakimov.github.io"
V = "13"


def T(n, t, sel, st=None):
    d = {"n": n, "t": t, "sel": sel}
    if st:
        d["st"] = st
    return d


MAVZULAR = [
    # ------------------------------------------------------------ lenta
    dict(
        id="a1-2.t1", mod="a1-2", t="t1", tag="A1 · Interfeys",
        title="Lentani yig'ish va qaytarish",
        goal="Lentani yig'ib, varaqqa joy ochish va uni yana qaytarishni o'rganasiz.",
        terms=[
            T("Lenta (Ribbon)", "Oyna tepasidagi asboblar paneli. Word'ning barcha buyruqlari shu yerda.", ".ww-ribbon"),
            T("Yorliq (Tab)", "Lentaning bo'limi: Home, Insert, View. Bir vaqtda bittasi ochiq turadi.", ".ww-tabs"),
            T("Guruh (Group)", "Bir-biriga yaqin tugmalar to'plami. Nomi pastda yoziladi.", ".rgrp"),
            T("Tugma (Button)", "Bitta buyruq. Bosilsa, ish darrov bajariladi.", ".rbn"),
            T("Hujjat varag'i", "Matn yoziladigan joy. Lenta yig'ilsa, varaq ko'proq ko'rinadi.", ".ww-canvas"),
        ],
        show=[
            dict(say="Lenta joy egallaydi. O'ng tomondagi ˄ belgisi uni yig'adi.", ev="btn:rbtn"),
            dict(say="Faqat yorliq nomlari qoldi. Varaq kattaroq ko'rinadi.", ev="tab:View"),
            dict(say="Yorliq bosilsa, lenta vaqtincha ochiladi. Varaqni bossangiz, yana yig'iladi.", ev="sheet"),
            dict(say="Lentani doimiy qaytarish: ˅ tugmasi yoki Ctrl+F1.", ev="key:ctrl+f1", cap="Ctrl + F1"),
        ],
        bajar=[
            dict(say="Yorliqlar qatorining o'ng chetidagi <b>˄</b> tugmasini bosing.", ev="btn:rbtn"),
            dict(say="Endi <b>View</b> yorlig'ini bosing. Lenta vaqtincha ochiladi.", ev="tab:View"),
            dict(say="Lentani doimiy qaytaring: <b>Ctrl+F1</b> tugmalarini bosing (pastdagi tugma ham bo'ladi).", ev="key:ctrl+f1", need="Ctrl+F1"),
        ],
        sina=dict(goal="Lentani yig'ing: faqat yorliq nomlari ko'rinsin.", want=dict(ribbon="tabs", peek=False), from_=dict(),
                  ok=["btn:rbtn", "key:ctrl+f1"], help="Yorliqlar qatorining o'ng chetida ˄ belgisi bor.", need="btn:rbtn"),
        takror=dict(goal="Endi lentani qaytaring: hamma tugma doim ko'rinsin.", want=dict(ribbon="full"), from_=dict(ribbon="tabs"),
                    ok=["btn:rbtn", "key:ctrl+f1"], help="Yorliqlar qatorining o'ng chetidagi tugma yoki Ctrl+F1.", need="btn:rbtn"),
        keys=[["Ctrl + F1", "key:ctrl+f1"]],
        cmp=dict(a=dict(ribbon="full"), b=dict(ribbon="tabs"), la="Lenta ochiq", lb="Lenta yig'ilgan"),
        recap="Lenta yig'ilsa, varaq ko'proq joy oladi. Qaytarish: ˅ tugmasi yoki Ctrl+F1.",
    ),
    # ------------------------------------------------------------ chizg'ich
    dict(
        id="a1-6.t2", mod="a1-6", t="t2", tag="A1 · Ko'rinish",
        title="Chizg'ichni ko'rsatish",
        goal="Hujjat tepasida va chetida o'lchov chizg'ichini yoqishni o'rganasiz.",
        terms=[
            T("Chizg'ich (Ruler)", "Sahifaning eni va bo'yini santimetrda ko'rsatadi. Kulrang qism — sahifa maydoni.", ".ww-rh", dict(ruler=True)),
            T("Ko'rinish (View)", "Hujjat qanday ko'rinishini boshqaradigan yorliq.", "[data-ev='tab:View']"),
            T("Show guruhi", "Ruler, Gridlines kabi yordamchi belgilar shu guruhda.", ".rgrp[data-g='Show']", dict(tab="View")),
            T("Print Layout", "Sahifa chop etilgandek ko'rinadigan rejim. Vertikal chizg'ich faqat shu rejimda chiqadi.", "[data-ev='view:print']"),
        ],
        show=[
            dict(say="Chizg'ich View yorlig'ida turadi.", ev="tab:View"),
            dict(say="Show guruhidagi Ruler katakchasini belgilaymiz.", ev="btn:ruler"),
            dict(say="Katakchani yana bossak, chizg'ich yashirinadi.", ev="btn:ruler"),
        ],
        bajar=[
            dict(say="<b>View</b> yorlig'ini bosing.", ev="tab:View"),
            dict(say="<b>Show</b> guruhidagi <b>Ruler</b> katakchasini belgilang.", ev="btn:ruler"),
        ],
        sina=dict(goal="Chizg'ichni ko'rsating.", want=dict(ruler=True), from_=dict(),
                  ok=["tab:View", "btn:ruler"], help="View yorlig'i, Show guruhi, Ruler katakchasi.", need="tab:View"),
        takror=dict(goal="Endi chizg'ichni yashiring.", want=dict(ruler=False), from_=dict(ruler=True, tab="View"),
                    ok=["tab:View", "btn:ruler"], help="Ruler katakchasidagi belgini oling.", need="btn:ruler"),
        keys=[],
        cmp=dict(a=dict(ruler=False), b=dict(ruler=True, tab="View"), la="Chizg'ichsiz", lb="Chizg'ich bilan"),
        recap="Chizg'ich: View › Show › Ruler. Belgi turgan bo'lsa, chizg'ich yoqilgan.",
    ),
    # ------------------------------------------------------------ masshtab
    dict(
        id="a1-9.t2", mod="a1-9", t="t2", tag="A1 · Navigatsiya",
        title="Masshtab: yaqinlashtirish va uzoqlashtirish",
        goal="Varaqni yaqinlashtirish, uzoqlashtirish va 100% ga qaytarishni o'rganasiz.",
        terms=[
            T("Masshtab (Zoom)", "Varaq qanchalik katta ko'rinishi. Matn o'lchami va chop etish o'zgarmaydi.", ".ww-zoomc"),
            T("Holat satri", "Oynaning eng pastki qatori. Sahifa soni, so'zlar va masshtab shu yerda.", ".ww-status"),
            T("Slayder", "Surgich: o'ngga — yaqinlashadi, chapga — uzoqlashadi. Yonida − va + tugmalari bor.", "input[type=range]"),
            T("100%", "Asl o'lcham. View yorlig'idagi tugma bilan bir bosishda qaytariladi.", "[data-ev='btn:zoom100']", dict(tab="View")),
        ],
        show=[
            dict(say="Slayderni o'ngga surilsa, varaq yaqinlashadi.", ev="zoomto:160"),
            dict(say="Chapga surilsa, uzoqlashadi.", ev="zoomto:70"),
            dict(say="Asl holatga qaytarish uchun View yorlig'iga o'tamiz.", ev="tab:View"),
            dict(say="Zoom guruhidagi 100% tugmasi masshtabni asl o'lchamga qaytaradi.", ev="btn:zoom100"),
        ],
        bajar=[
            dict(say="Slayderni taxminan <b>150%</b> ga suring (yoki + tugmasini bosing).", ev="zoom", z=[135, 175], low="Hozir 150% atrofida emas. Slayderni yana suring."),
            dict(say="<b>View</b> yorlig'ini bosing.", ev="tab:View"),
            dict(say="<b>Zoom</b> guruhida <b>100%</b> tugmasini bosing.", ev="btn:zoom100"),
        ],
        sina=dict(goal="Matn mayda ko'rinyapti: varaqni 150% dan kattaroq qiling.", want=dict(zoom=[150, 500]), from_=dict(),
                  ok=["zoom"], help="Holat satrining o'ng chetida slayder bor.", need="zoom"),
        takror=dict(goal="Endi butun sahifa oynaga sig'sin: View › Zoom › One Page.", want=dict(zoom="fit1"), from_=dict(zoom=200),
                    ok=["tab:View", "btn:zoom1p"], help="View yorlig'ida Zoom guruhidagi One Page tugmasi.", need="tab:View"),
        keys=[],
        cmp=dict(a=dict(zoom=100), b=dict(zoom=170), la="100%", lb="170%"),
        recap="Masshtab faqat ko'rinishni o'zgartiradi. Asl holat: View › Zoom › 100%. Ctrl + sichqoncha g'ildiragi ham ishlaydi.",
    ),
    # ------------------------------------------------------------ saqlash
    dict(
        id="a1-3.t3", mod="a1-3", t="t3", tag="A1 · Fayllar",
        title="Hujjatni saqlash",
        goal="Hujjatni birinchi marta nom bilan saqlash va keyin tez saqlashni o'rganasiz.",
        terms=[
            T("Fayl nomi", "Oyna tepasida ko'rinadi. «Hujjat1» — vaqtincha nom; saqlashda o'zgartiriladi.", ".ww-title b"),
            T("File menyusi", "Hujjat bilan ishlash bo'limi: saqlash, ochish, chop etish. Boshqa yorliqlardan farqli, butun oynani egallaydi.", "[data-ev='tab:File']"),
            T("Tezkor kirish paneli", "Chap yuqoridagi kichik tugmalar. Disketa belgisi — Save.", ".ww-qa"),
            T(".docx", "Word hujjatining oddiy fayl turi. Nomdan keyin shu kengaytma avtomatik qo'shiladi.", ".ww-title b"),
        ],
        show=[
            dict(say="Birinchi marta saqlash: File menyusini ochamiz.", ev="tab:File"),
            dict(say="Save ni bosamiz. Hujjat hali nomsiz, shuning uchun nom so'raladi.", ev="bs:save"),
            dict(say="Fayl nomini yozamiz.", ev="type:Hisobot"),
            dict(say="Save tugmasi hujjatni shu nom bilan saqlaydi.", ev="dlg:save"),
        ],
        bajar=[
            dict(say="Chap yuqoridagi <b>File</b> ni bosing.", ev="tab:File"),
            dict(say="<b>Save</b> ni tanlang.", ev="bs:save"),
            dict(say="Fayl nomi qutisiga <b>Hisobot</b> deb yozing.", ev="dlg:name", renamed=True, need="Fayl nomi qutisi"),
            dict(say="<b>Save</b> tugmasini bosing.", ev="dlg:save"),
        ],
        sina=dict(goal="Hujjatni «Hisobot» nomi bilan saqlang.", want=dict(saved=True, nm="hisobot"), from_=dict(),
                  ok=["tab:File", "bs:save", "bs:saveas", "dlg:name", "dlg:save", "qat:save", "key:ctrl+s"],
                  help="File › Save, so'ng nom yozib Save ni bosing. Tezroq: Ctrl+S.", need="tab:File"),
        takror=dict(goal="Hujjatga o'zgartirish kiritildi (nom yonida ●). Uni Ctrl+S bilan qayta saqlang.",
                    want=dict(dirty=False), from_=dict(saved=True, name="Hisobot", dirty=True),
                    ok=["key:ctrl+s", "qat:save", "tab:File", "bs:save"], help="Ctrl+S tugmalari yoki chap yuqoridagi disketa tugmasi.", need="qat:save"),
        keys=[["Ctrl + S", "key:ctrl+s"]],
        cmp=dict(a=dict(name="Hujjat1", saved=False), b=dict(name="Hisobot", saved=True), la="Saqlashdan oldin", lb="Saqlangandan keyin"),
        recap="Birinchi saqlashda nom so'raladi. Keyin Ctrl+S nomni so'ramay saqlaydi. Tez-tez saqlang.",
    ),
    # ------------------------------------------------------------ to'r chiziqlari
    dict(
        id="a1-6.t3", mod="a1-6", t="t3", tag="A1 · Ko'rinish",
        title="To'r chiziqlarini ko'rsatish",
        goal="Sahifada yordamchi to'r chiziqlarini yoqish va o'chirishni o'rganasiz.",
        terms=[
            T("To'r chiziqlari (Gridlines)", "Varaq ustiga chizilgan tekis kataklar. Matn va rasmni tekis joylashtirishga yordam beradi.", ".ww-sheet", dict(grid=True)),
            T("View yorlig'i", "Ko'rinish sozlamalari shu yorliqda turadi.", "[data-ev='tab:View']"),
            T("Show guruhi", "Ruler, Gridlines, Navigation Pane katakchalari shu guruhda.", ".rgrp[data-g='Show']", dict(tab="View")),
        ],
        show=[dict(say="To'r chiziqlari ham View yorlig'ida.", ev="tab:View"),
              dict(say="Show guruhidagi Gridlines katakchasini belgilaymiz.", ev="btn:grid"),
              dict(say="Belgini olsak, chiziqlar yo'qoladi.", ev="btn:grid")],
        bajar=[dict(say="<b>View</b> yorlig'ini bosing.", ev="tab:View"),
               dict(say="<b>Gridlines</b> katakchasini belgilang.", ev="btn:grid")],
        sina=dict(goal="Varaqda to'r chiziqlarini ko'rsating.", want=dict(grid=True), from_=dict(), ok=["tab:View", "btn:grid"],
                  help="View yorlig'i, Show guruhi, Gridlines.", need="tab:View"),
        takror=dict(goal="Endi to'r chiziqlarini yashiring.", want=dict(grid=False), from_=dict(grid=True, tab="View"), ok=["tab:View", "btn:grid"],
                    help="Gridlines katakchasidagi belgini oling.", need="btn:grid"),
        keys=[],
        cmp=dict(a=dict(grid=False), b=dict(grid=True, tab="View"), la="To'rsiz", lb="To'r bilan"),
        recap="To'r chiziqlari: View › Show › Gridlines. Belgi turgan bo'lsa, chiziqlar ko'rinadi.",
    ),
    # ------------------------------------------------------------ ko'rinishlar
    dict(
        id="a1-9.t1", mod="a1-9", t="t1", tag="A1 · Navigatsiya",
        title="Hujjat ko'rinishlari va o'qish rejimi",
        goal="Hujjatni o'qish rejimida ochish va tahrirga qaytishni o'rganasiz.",
        terms=[
            T("Print Layout", "Sahifa chop etilgandek ko'rinadigan, odatiy ish rejimi.", "[data-ev='view:print']", dict(tab="View")),
            T("Read Mode", "Ekranda o'qish uchun rejim. Tahrir asboblari o'rniga ixcham panel chiqadi.", "[data-ev='view:read']", dict(tab="View")),
            T("Draft", "Faqat matn, bezaksiz ko'rinish.", "[data-ev='view:draft']", dict(tab="View")),
            T("Web Layout", "Hujjat veb-sahifa kabi ko'rinadi.", "[data-ev='view:web']", dict(tab="View")),
        ],
        show=[dict(say="Ko'rinishlar View yorlig'ida.", ev="tab:View"),
              dict(say="Read Mode — o'qish uchun qulay rejim.", ev="view:read"),
              dict(say="Tahrirga qaytish: Edit Document.", ev="view:print")],
        bajar=[dict(say="<b>View</b> yorlig'ini bosing.", ev="tab:View"),
               dict(say="<b>Views</b> guruhida <b>Read Mode</b> ni tanlang.", ev="view:read"),
               dict(say="Tahrirga qaytish uchun <b>Edit Document</b> ni bosing.", ev="view:print")],
        sina=dict(goal="Hujjatni o'qish rejimiga o'tkazing.", want=dict(view="read"), from_=dict(), ok=["tab:View", "view:read"],
                  help="View › Views › Read Mode (yoki holat satridagi o'qish belgisi).", need="tab:View"),
        takror=dict(goal="O'qish rejimidan chiqing: tahrirga qayting.", want=dict(view="print"), from_=dict(view="read"), ok=["view:print"],
                    help="Tepadagi Edit Document tugmasi.", need="view:print"),
        keys=[],
        cmp=dict(a=dict(view="print"), b=dict(view="read"), la="Print Layout", lb="Read Mode"),
        recap="O'qish: View › Read Mode. Tahrirga qaytish: View › Edit Document.",
    ),
    # ------------------------------------------------------------ navigatsiya paneli
    dict(
        id="a1-9.t3", mod="a1-9", t="t3", tag="A1 · Navigatsiya",
        title="Navigatsiya paneli",
        goal="Hujjat bo'ylab sarlavhalar orqali yurish uchun panelni ochishni o'rganasiz.",
        terms=[
            T("Navigatsiya paneli", "Hujjatning chap tomonidagi panel. Sarlavhalar va sahifalar ro'yxati shu yerda.", ".ww-nav", dict(navp=True)),
            T("Headings", "Sarlavhalar daraxti. Birini bossangiz, hujjatda o'sha joyga o'tasiz.", ".ww-nav", dict(navp=True)),
            T("Pages", "Sahifalar eskizi. Kerakli sahifani bosib, unga o'tasiz.", ".ww-nav", dict(navp=True)),
        ],
        show=[dict(say="Panelni View yorlig'idan ochamiz.", ev="tab:View"),
              dict(say="Navigation Pane katakchasi belgilanadi — panel chap tomonda paydo bo'ladi.", ev="btn:navp"),
              dict(say="Tezroq yo'l: Ctrl+F.", ev="btn:navp")],
        bajar=[dict(say="<b>View</b> yorlig'ini bosing.", ev="tab:View"),
               dict(say="<b>Navigation Pane</b> katakchasini belgilang.", ev="btn:navp"),
               dict(say="Yopish uchun belgini yana oling.", ev="btn:navp")],
        sina=dict(goal="Navigatsiya panelini oching.", want=dict(navp=True), from_=dict(), ok=["tab:View", "btn:navp", "key:ctrl+f"],
                  help="View › Show › Navigation Pane yoki Ctrl+F.", need="tab:View"),
        takror=dict(goal="Endi panelni yoping.", want=dict(navp=False), from_=dict(navp=True, tab="View"), ok=["tab:View", "btn:navp"],
                    help="Navigation Pane katakchasidagi belgini oling.", need="btn:navp"),
        keys=[["Ctrl + F", "key:ctrl+f"]],
        cmp=dict(a=dict(navp=False), b=dict(navp=True), la="Panelsiz", lb="Panel bilan"),
        recap="Panel: View › Navigation Pane yoki Ctrl+F. Sarlavhani bossangiz, hujjatda shu joyga o'tasiz.",
    ),
    # ------------------------------------------------------------ nusxa saqlash
    dict(
        id="a1-3.t4", mod="a1-3", t="t4", tag="A1 · Fayllar",
        title="Nusxa saqlash: Save a Copy va Save As",
        goal="Hujjatni boshqa nom bilan saqlashni (asl nusxani buzmasdan) o'rganasiz.",
        init=dict(saved=True, name="Hisobot"),
        terms=[
            T("Save a Copy", "File menyusidagi buyruq: hujjatni yangi nom bilan saqlaydi.", "[data-ev='tab:File']"),
            T("Fayl nomi", "Yangi nom bersangiz, alohida fayl hosil bo'ladi. Eski nom bilan saqlasangiz, eskisi almashadi.", ".ww-title b"),
            T("F12", "Shu oynani File menyusisiz ochadigan tugma.", ".ww-title b"),
        ],
        show=[dict(say="File menyusini ochamiz.", ev="tab:File"),
              dict(say="Save a Copy ni tanlaymiz.", ev="bs:copy"),
              dict(say="Nusxaga yangi nom beramiz.", ev="type:Hisobot-nusxa"),
              dict(say="Save bosilsa, nusxa saqlanadi.", ev="dlg:save")],
        bajar=[dict(say="<b>File</b> ni bosing.", ev="tab:File"),
               dict(say="<b>Save a Copy</b> ni tanlang.", ev="bs:copy"),
               dict(say="Boshqa nom yozing, masalan <b>Hisobot2</b>.", ev="dlg:name", renamed=True, need="Fayl nomi qutisi"),
               dict(say="<b>Save</b> tugmasini bosing.", ev="dlg:save")],
        sina=dict(goal="Hujjat nusxasini «Hisobot2» nomi bilan saqlang.", want=dict(saved=True, nm="hisobot2"), from_=dict(),
                  ok=["tab:File", "bs:copy", "bs:saveas", "dlg:name", "dlg:save", "key:f12"], help="File › Save a Copy, nomga Hisobot2 yozing, Save.", need="tab:File"),
        takror=dict(goal="Endi F12 bilan «Hisobot3» nusxasini saqlang.", want=dict(saved=True, nm="hisobot3"), from_=dict(name="Hisobot2"),
                    ok=["key:f12", "dlg:name", "dlg:save", "tab:File", "bs:copy", "bs:saveas"], help="F12 tugmasi (pastdagi tugma ham bo'ladi), nom yozing, Save.", need="key:f12"),
        keys=[["F12", "key:f12"]],
        cmp=dict(a=dict(name="Hisobot", saved=True), b=dict(name="Hisobot2", saved=True), la="Asl nom", lb="Nusxa nomi"),
        recap="Nusxa: File › Save a Copy yoki F12. Yangi nom — yangi fayl.",
    ),
    # ------------------------------------------------------------ PDF
    dict(
        id="a1-4.t4", mod="a1-4", t="t4", tag="A1 · Formatlar",
        title="Hujjatni PDF qilib saqlash",
        goal="Hujjatdan PDF fayl yaratishni o'rganasiz.",
        init=dict(saved=True, name="Hisobot"),
        terms=[
            T("PDF", "Har qurilmada bir xil ko'rinadigan fayl turi. Yuborish va chop etish uchun qulay.", ".ww-title b"),
            T("Turi (Save as type)", "Saqlash oynasidagi ro'yxat. Shu yerdan PDF tanlanadi.", ".ww-title b"),
        ],
        show=[dict(say="File menyusini ochamiz.", ev="tab:File"),
              dict(say="Save a Copy ni tanlaymiz.", ev="bs:copy"),
              dict(say="Turi ro'yxatidan PDF ni tanlaymiz.", ev="sel:dlg:type:pdf"),
              dict(say="Save bosilsa, PDF yaratiladi.", ev="dlg:save")],
        bajar=[dict(say="<b>File</b> ni bosing.", ev="tab:File"),
               dict(say="<b>Save a Copy</b> ni tanlang.", ev="bs:copy"),
               dict(say="<b>Turi</b> ro'yxatidan <b>PDF</b> ni tanlang.", ev="dlg:type", ftype="pdf", low="PDF tanlanmadi. Ro'yxatdan PDF (*.pdf) ni tanlang.", need="Turi ro'yxati"),
               dict(say="<b>Save</b> tugmasini bosing.", ev="dlg:save")],
        sina=dict(goal="Hujjatni PDF qilib saqlang.", want=dict(pdf=True), from_=dict(),
                  ok=["tab:File", "bs:copy", "bs:saveas", "dlg:type", "dlg:save", "key:f12"], help="File › Save a Copy, Turi: PDF, Save.", need="tab:File"),
        takror=dict(goal="Endi F12 yordamida yana PDF yarating.", want=dict(pdf=True), from_=dict(),
                    ok=["key:f12", "dlg:type", "dlg:save"], help="F12, Turi: PDF, Save.", need="key:f12"),
        keys=[["F12", "key:f12"]],
        cmp=dict(a=dict(pdf=False), b=dict(pdf=True), la="Oldin", lb="PDF tayyor"),
        recap="PDF: File › Save a Copy › Turi: PDF. Yana bir yo'l: File › Export › Create PDF/XPS Document.",
    ),
    # ------------------------------------------------------------ qorong'i rejim
    dict(
        id="a1-6.t1", mod="a1-6", t="t1", tag="A1 · Ko'rinish",
        title="Qorong'i rejim",
        goal="Word'ni qorong'i temaga o'tkazish va sahifa fonini almashtirishni o'rganasiz.",
        terms=[
            T("Office Theme", "Office dasturlarining tashqi rangi. Barcha Office dasturlariga birdek ta'sir qiladi.", ".ww-title"),
            T("Black", "Eng qorong'i tema. Tanlansa, lenta va sahifa qorayadi.", ".ww-title", dict(theme="black")),
            T("Switch Modes", "View yorlig'idagi tugma. Qorong'i temada sahifa fonini yorug'/qorong'i qiladi.", "[data-ev='btn:switch']", dict(theme="black", tab="View")),
        ],
        show=[dict(say="File menyusini ochamiz.", ev="tab:File"),
              dict(say="Mavzu sozlamasi Account bo'limida.", ev="bs:account"),
              dict(say="Office Theme ro'yxatidan Black ni tanlaymiz.", ev="sel:theme:black"),
              dict(say="Hujjatga qaytamiz: Word qorong'i bo'ldi.", ev="bs:back"),
              dict(say="Sahifani yorug' qilish kerak bo'lsa: View › Switch Modes.", ev="tab:View"),
              dict(say="Switch Modes bosiladi — sahifa fon rangi almashadi.", ev="btn:switch")],
        bajar=[dict(say="<b>File</b> ni bosing.", ev="tab:File"),
               dict(say="<b>Account</b> bo'limini oching.", ev="bs:account"),
               dict(say="<b>Office Theme</b> ro'yxatidan <b>Black</b> ni tanlang.", ev="theme", theme="black", low="Black tanlanmadi. Ro'yxatdan Black ni tanlang.", need="Office Theme ro'yxati"),
               dict(say="Strelka (←) bilan hujjatga qayting.", ev="bs:back"),
               dict(say="Sahifa fonini almashtirish uchun <b>View</b> yorlig'iga o'ting.", ev="tab:View"),
               dict(say="<b>Switch Modes</b> ni bosing.", ev="btn:switch")],
        sina=dict(goal="Word'ni Black temaga o'tkazing.", want=dict(theme="black"), from_=dict(), ok=["tab:File", "bs:account", "theme"],
                  help="File › Account › Office Theme › Black.", need="tab:File"),
        takror=dict(goal="Tema qorong'i bo'lib qolsin, lekin sahifa yorug' bo'lsin.", want=dict(theme="black", pagelight=True), from_=dict(theme="black"),
                    ok=["tab:View", "btn:switch"], help="View › Switch Modes.", need="tab:View"),
        keys=[],
        cmp=dict(a=dict(theme="colorful"), b=dict(theme="black"), la="Oddiy tema", lb="Black tema"),
        recap="Qorong'i tema: File › Account › Office Theme › Black. Sahifa foni: View › Switch Modes.",
    ),
    # ------------------------------------------------------------ backstage
    dict(
        id="a1-8.t1", mod="a1-8", t="t1", tag="A1 · Backstage",
        title="File menyusi (Backstage)",
        goal="File menyusida yurishni va undan hujjatga qaytishni o'rganasiz.",
        terms=[
            T("Backstage", "File bosilganda butun oynani egallaydigan menyu. Hujjat bilan ishlash buyruqlari shu yerda.", "[data-ev='tab:File']"),
            T("Chap panel", "Info, New, Open, Save, Print va boshqa bo'limlar ro'yxati.", ".ww-title"),
            T("Orqaga strelka", "Backstage'dan chiqib, hujjatga qaytaradi.", ".ww-title"),
        ],
        show=[dict(say="File ni bossak, Backstage ochiladi.", ev="tab:File"),
              dict(say="Chap paneldan Print bo'limini tanlaymiz.", ev="bs:print"),
              dict(say="Yuqori chapdagi strelka hujjatga qaytaradi.", ev="bs:back")],
        bajar=[dict(say="<b>File</b> ni bosing.", ev="tab:File"),
               dict(say="Chap paneldan <b>Print</b> ni tanlang.", ev="bs:print"),
               dict(say="Hujjatga qaytish uchun <b>←</b> strelkasini bosing.", ev="bs:back")],
        sina=dict(goal="Backstage'da Print bo'limiga o'ting.", want=dict(backstage=True, bsPage="print"), from_=dict(), ok=["tab:File", "bs:print"],
                  help="File, so'ng chap paneldan Print.", need="tab:File"),
        takror=dict(goal="Backstage'dan chiqib, hujjatga qayting.", want=dict(backstage=False), from_=dict(backstage=True, bsPage="info"), ok=["bs:back", "bs:print", "bs:info"],
                    help="Chap yuqoridagi ← strelkasi.", need="bs:back"),
        keys=[],
        cmp=dict(a=dict(), b=dict(backstage=True, bsPage="print"), la="Hujjat", lb="Backstage: Print"),
        recap="File ochadi, ← qaytaradi. Chap paneldagi bo'limlar: Info, New, Open, Save, Print, Share.",
    ),
    # ------------------------------------------------------------ qidiruv qutisi
    dict(
        id="a1-8.t2", mod="a1-8", t="t2", tag="A1 · Qidiruv",
        title="Qidiruv qutisi: buyruqni nomi bilan topish",
        goal="Buyruq qayerdaligini bilmasangiz, uni qidiruv orqali topib bajarishni o'rganasiz.",
        terms=[
            T("Qidiruv qutisi", "Oyna tepasidagi lupa. Buyruq nomini yozsangiz, uni topib beradi.", "[data-ev='search:open']"),
            T("Alt + Q", "Qidiruv qutisini klaviaturadan ochish.", "[data-ev='search:open']"),
            T("Natijalar", "Yozganingiz bo'yicha buyruqlar ro'yxati. Birini bossangiz, buyruq bajariladi.", ".ww-srch", dict(search=True, sq="r")),
        ],
        show=[dict(say="Lupa tugmasi qidiruv qutisini ochadi.", ev="search:open"),
              dict(say="Buyruq nomini yozamiz: Ruler.", ev="stype:ruler"),
              dict(say="Natijani bossak, buyruq darrov bajariladi.", ev="search:pick:ruler")],
        bajar=[dict(say="Tepadagi <b>lupa</b> tugmasini bosing.", ev="search:open"),
               dict(say="Qutiga <b>Ruler</b> deb yozing.", ev="search:type", need="Qidiruv qutisi"),
               dict(say="Natijalardan <b>Ruler</b> ni bosing.", ev="search:pick:ruler")],
        sina=dict(goal="Qidiruv orqali Gridlines ni yoqing.", want=dict(grid=True), from_=dict(),
                  ok=["search:open", "search:type", "search:pick:grid", "key:alt+q"], help="Lupa yoki Alt+Q, Gridlines deb yozing, natijani bosing.", need="search:open"),
        takror=dict(goal="Endi qidiruv orqali Navigation Pane ni oching.", want=dict(navp=True), from_=dict(),
                    ok=["search:open", "search:type", "search:pick:navp", "key:alt+q"], help="Lupa yoki Alt+Q, navigation deb yozing.", need="search:open"),
        keys=[["Alt + Q", "key:alt+q"]],
        cmp=dict(a=dict(ruler=False), b=dict(ruler=True), la="Qidiruvdan oldin", lb="Buyruq bajarildi"),
        recap="Qidiruv: lupa yoki Alt+Q. Buyruq nomini yozing va natijani bosing.",
    ),

    # ------------------------------------------------------------ yangi hujjat
    dict(
        id="a1-3.t1", mod="a1-3", t="t1", tag="A1 · Fayllar",
        title="Yangi hujjat yaratish",
        goal="Bo'sh yangi hujjat ochishni o'rganasiz.",
        terms=[
            T("Blank document", "Hech narsa yozilmagan bo'sh hujjat. Eng ko'p ishlatiladigan boshlanish.", ".ww-title b"),
            T("Shablon (template)", "Tayyor andoza: resume, hisobot va hokazo. Matn va dizayni oldindan tayyor.", ".ww-title b"),
            T("Ctrl + N", "Yangi bo'sh hujjatni bir zumda ochadigan tugmalar birikmasi.", ".ww-title b"),
        ],
        show=[dict(say="File menyusini ochamiz.", ev="tab:File"),
              dict(say="New bo'limiga o'tamiz.", ev="bs:new"),
              dict(say="Blank document ni tanlaymiz: bo'sh hujjat ochiladi.", ev="new:blank")],
        bajar=[dict(say="<b>File</b> ni bosing.", ev="tab:File"),
               dict(say="<b>New</b> bo'limini oching.", ev="bs:new"),
               dict(say="<b>Blank document</b> ni bosing.", ev="new:blank")],
        sina=dict(goal="Yangi bo'sh hujjat oching.", want=dict(newdoc="blank"), from_=dict(),
                  ok=["tab:File", "bs:new", "new:blank", "key:ctrl+n"], help="File › New › Blank document.", need="tab:File"),
        takror=dict(goal="Endi tugmalar birikmasi bilan yangi hujjat oching.", want=dict(newdoc="blank"), from_=dict(),
                    ok=["key:ctrl+n"], help="Ctrl+N tugmalarini bosing.", need="key:ctrl+n"),
        keys=[["Ctrl + N", "key:ctrl+n"]],
        cmp=dict(a=dict(), b=dict(newdoc="blank", name="Hujjat2"), la="Eski hujjat", lb="Yangi hujjat"),
        recap="Yangi hujjat: File › New › Blank document yoki Ctrl+N.",
    ),
    # ------------------------------------------------------------ ochish
    dict(
        id="a1-3.t2", mod="a1-3", t="t2", tag="A1 · Fayllar",
        title="Hujjatni ochish va Compatibility Mode",
        goal="Mavjud hujjatni ochish va eski format fayl belgisini ko'rishni o'rganasiz.",
        terms=[
            T("Recent", "Yaqinda ochilgan fayllar ro'yxati. Tez ochish uchun qulay.", ".ww-title b"),
            T("Compatibility Mode", "Eski (.doc) formatdagi fayl ochilganda sarlavhada shu yozuv paydo bo'ladi. Ba'zi yangi imkoniyatlar o'chirilgan bo'ladi.", ".ww-title b"),
        ],
        show=[dict(say="File menyusini ochamiz.", ev="tab:File"),
              dict(say="Open bo'limiga o'tamiz.", ev="bs:open"),
              dict(say="Eski .doc faylni tanlaymiz: sarlavhada Compatibility Mode paydo bo'ladi.", ev="open:f2")],
        bajar=[dict(say="<b>File</b> ni bosing.", ev="tab:File"),
               dict(say="<b>Open</b> bo'limini oching.", ev="bs:open"),
               dict(say="<b>Eski_hisobot.doc</b> faylni tanlang.", ev="open:f2")],
        sina=dict(goal="Eski formatdagi faylni oching: Compatibility Mode paydo bo'lsin.", want=dict(opened="doc"), from_=dict(),
                  ok=["tab:File", "bs:open", "open:f2", "open:f1"], help="File › Open › Eski_hisobot.doc.", need="tab:File"),
        takror=dict(goal="Endi oddiy .docx faylni oching (Compatibility Mode bo'lmaydi).", want=dict(opened="docx"), from_=dict(),
                    ok=["tab:File", "bs:open", "open:f1", "open:f2"], help="File › Open › Hisobot.docx.", need="tab:File"),
        keys=[],
        cmp=dict(a=dict(), b=dict(opened="doc", name="Eski_hisobot", saved=True), la="Oldin", lb="Eski fayl ochildi"),
        recap="Eski .doc fayl ochilsa, sarlavhada [Compatibility Mode] chiqadi. Yangi .docx faylda bu yozuv bo'lmaydi.",
    ),
    # ------------------------------------------------------------ boshqa format
    dict(
        id="a1-3.t5", mod="a1-3", t="t5", tag="A1 · Fayllar",
        title="Boshqa formatda saqlash",
        goal="Hujjatni RTF yoki eski Word formatida saqlashni o'rganasiz.",
        init=dict(saved=True, name="Hisobot"),
        terms=[
            T("RTF", "Ko'p dasturlar ocha oladigan oddiy matn formati. Dizayn qisman saqlanadi.", ".ww-title b"),
            T("Word 97-2003 (.doc)", "Eski Word versiyalari uchun format. Yangi imkoniyatlar yo'qolishi mumkin.", ".ww-title b"),
            T("Turi (Save as type)", "Saqlash oynasidagi ro'yxat: shu yerdan format tanlanadi.", ".ww-title b"),
        ],
        show=[dict(say="File menyusini ochamiz.", ev="tab:File"),
              dict(say="Save a Copy ni tanlaymiz.", ev="bs:copy"),
              dict(say="Turi ro'yxatidan RTF ni tanlaymiz.", ev="sel:dlg:type:rtf"),
              dict(say="Save bosilsa, hujjat shu formatda saqlanadi.", ev="dlg:save")],
        bajar=[dict(say="<b>File</b> ni bosing.", ev="tab:File"),
               dict(say="<b>Save a Copy</b> ni tanlang.", ev="bs:copy"),
               dict(say="<b>Turi</b> ro'yxatidan <b>Rich Text Format</b> ni tanlang.", ev="dlg:type", ftype="rtf", low="RTF tanlanmadi. Ro'yxatdan Rich Text Format (*.rtf) ni tanlang.", need="Turi ro'yxati"),
               dict(say="<b>Save</b> tugmasini bosing.", ev="dlg:save")],
        sina=dict(goal="Hujjatni RTF formatida saqlang.", want=dict(exp="rtf"), from_=dict(),
                  ok=["tab:File", "bs:copy", "bs:saveas", "dlg:type", "dlg:save", "key:f12"], help="File › Save a Copy, Turi: Rich Text Format, Save.", need="tab:File"),
        takror=dict(goal="Endi Word 97-2003 (.doc) formatida saqlang.", want=dict(exp="doc"), from_=dict(),
                    ok=["tab:File", "bs:copy", "bs:saveas", "dlg:type", "dlg:save", "key:f12"], help="F12, Turi: Word 97-2003 Document, Save.", need="key:f12"),
        keys=[["F12", "key:f12"]],
        cmp=dict(a=dict(exp=""), b=dict(exp="rtf"), la="Oldin", lb="RTF saqlandi"),
        recap="Boshqa format: File › Save a Copy › Turi ro'yxatidan RTF yoki Word 97-2003 ni tanlang.",
    ),
    # ------------------------------------------------------------ holat satri
    dict(
        id="a1-9.t4", mod="a1-9", t="t4", tag="A1 · Navigatsiya",
        title="Holat satri",
        goal="Oynaning pastki satridagi ko'rinish tugmalari va masshtabdan foydalanishni o'rganasiz.",
        terms=[
            T("Holat satri (Status Bar)", "Oynaning eng pastki qatori: sahifa soni, so'zlar, ko'rinish tugmalari va masshtab.", ".ww-status"),
            T("Ko'rinish tugmalari", "Read Mode, Print Layout, Web Layout: bir bosishda ko'rinishni almashtiradi.", ".ww-status .sr"),
            T("Masshtab slayderi", "Sahifani kattalashtiradi yoki kichraytiradi.", ".ww-zoomc"),
        ],
        show=[dict(say="Pastdagi holat satrida ko'rinish tugmalari bor. Web Layout ni bosamiz.", ev="view:web"),
              dict(say="Print Layout ga qaytamiz.", ev="view:print"),
              dict(say="Masshtab slayderini 150% ga suramiz.", ev="zoomto:150")],
        bajar=[dict(say="Holat satridagi <b>Web Layout</b> tugmasini bosing (o'ng tomonda).", ev="view:web"),
               dict(say="Endi <b>Print Layout</b> tugmasini bosing.", ev="view:print"),
               dict(say="Masshtab slayderini taxminan <b>150%</b> ga suring (130-200%).", ev="zoom", z=[130, 200], low="Masshtab 130-200% orasida bo'lsin. Slayderni yoki + tugmasini ishlating.", need="Masshtab slayderi")],
        sina=dict(goal="Holat satridan Read Mode ni yoqing.", want=dict(view="read"), from_=dict(),
                  ok=["view:read", "view:print", "view:web", "zoom"], help="Holat satrida ▤ belgisi Read Mode.", need="view:read"),
        takror=dict(goal="Endi Print Layout ga qayting va masshtabni 130-200% qiling.", want=dict(view="print", zoom=[130, 200]), from_=dict(view="read"),
                    ok=["view:print", "zoom", "view:read", "view:web"], help="Holat satrida ▥ Print Layout, so'ng slayder.", need="view:print"),
        keys=[],
        cmp=dict(a=dict(), b=dict(zoom=160), la="100%", lb="160%"),
        recap="Holat satri: pastda ko'rinish tugmalari (Read, Print, Web) va masshtab slayderi.",
    ),
    # ------------------------------------------------------------ office mavzusi
    dict(
        id="a1-9.t5", mod="a1-9", t="t5", tag="A1 · Navigatsiya",
        title="Office mavzusi (tashqi ko'rinish)",
        goal="Word rangini Office Theme orqali o'zgartirishni o'rganasiz.",
        terms=[
            T("Office Theme", "Office dasturlarining umumiy rang ko'rinishi. Colorful, Dark Gray, Black, White.", ".ww-title"),
            T("Account", "File menyusidagi bo'lim. Mavzu shu yerda tanlanadi.", ".ww-title"),
        ],
        show=[dict(say="File menyusini ochamiz.", ev="tab:File"),
              dict(say="Account bo'limiga o'tamiz.", ev="bs:account"),
              dict(say="Office Theme ro'yxatidan Dark Gray ni tanlaymiz.", ev="sel:theme:darkgray"),
              dict(say="Hujjatga qaytamiz.", ev="bs:back")],
        bajar=[dict(say="<b>File</b> ni bosing.", ev="tab:File"),
               dict(say="<b>Account</b> bo'limini oching.", ev="bs:account"),
               dict(say="<b>Office Theme</b> ro'yxatidan <b>Dark Gray</b> ni tanlang.", ev="theme", theme="darkgray", low="Dark Gray tanlanmadi. Ro'yxatdan Dark Gray ni tanlang.", need="Office Theme ro'yxati"),
               dict(say="Orqaga strelkani bosing.", ev="bs:back")],
        sina=dict(goal="Office Theme ni Dark Gray qiling.", want=dict(theme="darkgray", backstage=False), from_=dict(),
                  ok=["tab:File", "bs:account", "theme", "bs:back"], help="File › Account › Office Theme › Dark Gray, so'ng orqaga.", need="tab:File"),
        takror=dict(goal="Endi mavzuni White qilib qaytaring.", want=dict(theme="white", backstage=False), from_=dict(theme="darkgray"),
                    ok=["tab:File", "bs:account", "theme", "bs:back"], help="File › Account › Office Theme › White, so'ng orqaga.", need="tab:File"),
        keys=[],
        cmp=dict(a=dict(), b=dict(theme="darkgray"), la="Colorful", lb="Dark Gray"),
        recap="Mavzu: File › Account › Office Theme. U barcha Office dasturlariga ta'sir qiladi.",
    ),
    # ------------------------------------------------------------ klaviatura
    dict(
        id="a1-8.t4", mod="a1-8", t="t4", tag="A1 · Klaviatura",
        title="Lentada klaviatura bilan ishlash",
        goal="Sichqonchasiz, Alt tugmasi bilan yorliqlarga o'tishni o'rganasiz.",
        terms=[
            T("Alt tugmasi", "Bosilsa, har yorliq ustida kichik harf (kirish tugmasi) paydo bo'ladi.", ".ww-tabs"),
            T("Kirish tugmasi (KeyTip)", "Yorliq ustidagi harf: shu harfni bossangiz, yorliq ochiladi.", ".ww-tabs"),
        ],
        show=[dict(say="Alt tugmasini bosamiz: yorliqlarda harflar paydo bo'ladi.", ev="key:alt", cap="Alt"),
              dict(say="W harfi View yorlig'i uchun.", ev="key:w", cap="W")],
        bajar=[dict(say="<b>Alt</b> tugmasini bosing (pastdagi tugma ham bo'ladi).", ev="key:alt", need="Alt"),
               dict(say="Endi <b>W</b> harfini bosing: View yorlig'i ochiladi.", ev="key:w", need="W")],
        sina=dict(goal="Faqat klaviatura bilan Insert yorlig'iga o'ting.", want=dict(tab="Insert"), from_=dict(),
                  ok=["key:alt", "key:n"], help="Alt, so'ng N harfi.", need="key:alt"),
        takror=dict(goal="Endi Layout yorlig'iga o'ting.", want=dict(tab="Layout"), from_=dict(),
                    ok=["key:alt", "key:p"], help="Alt, so'ng P harfi.", need="key:alt"),
        keys=[["Alt", "key:alt"], ["W", "key:w"], ["N", "key:n"], ["P", "key:p"], ["H", "key:h"]],
        cmp=dict(a=dict(tab="Home"), b=dict(tab="View"), la="Home", lb="Alt › W: View"),
        recap="Alt tugmasi yorliqlarga harf beradi: H Home, N Insert, P Layout, W View, F File.",
    ),
    dict(
        id='a1-2.t3', mod='a1-2', t='t3', tag='A1 · Interfeys',
        title='Tezkor kirish paneli (Quick Access Toolbar)',
        goal="Tez-tez kerak buyruqni panelga qo'shishni o'rganasiz.",
        terms=[T('Quick Access Toolbar', "Oyna tepasidagi kichik panel: tanlangan buyruqlar har doim ko'rinib turadi.", '.ww-qa'), T('Strelka (▾)', "Panelni moslashtiradigan ro'yxatni ochadi.", '.ww-qa')],
        show=[dict(say='Tepadagi panelda ▾ strelka bor. Uni bosamiz.', ev='qat:menu'), dict(say="Open buyrug'ini tanlaymiz.", ev='qat:add:open')],
        bajar=[dict(say='Tezkor panel yonidagi <b>▾</b> strelkani bosing.', ev='qat:menu', need='Strelka (▾)'), dict(say="Ro'yxatdan <b>Open</b> ni tanlang.", ev='qat:add:open', need='Open')],
        sina=dict(goal="Panelga Open tugmasini qo'shing.", want=dict(q_open=True), from_=dict(), ok=['qat:menu', 'qat:add:open'], help="Panel chap tepasidagi ▾ strelka, so'ng Open.", need='qat:menu'),
        takror=dict(goal="Endi panelga New tugmasini ham qo'shing.", want=dict(q_new=True), from_=dict(), ok=['qat:menu', 'qat:add:new'], help="▾ strelka, so'ng New.", need='qat:menu'),
        keys=[],
        cmp=dict(a=dict(), b=dict(qat=['open'], q_open=True), la='Oldin', lb='Open qo\'shildi'),
        recap="Tezkor panel: ▾ strelka orqali kerakli buyruqni qo'shing. Panel lentadagi yorliqdan qat'i nazar doim ko'rinadi.",
    ),
    dict(
        id='a1-3.t6', mod='a1-3', t='t6', tag='A1 · Fayllar',
        title='AutoSave: avtomatik saqlash',
        goal="AutoSave tugmasini yoqish va o'chirishni o'rganasiz.",
        init=dict(cloud=True, saved=True, name='Hisobot'),
        terms=[T('AutoSave', "Microsoft 365 da fayl OneDrive yoki SharePoint ga saqlangan bo'lsa, o'zgarishlar avtomatik saqlanadi.", '.ww-title')],
        show=[dict(say='Sarlavhaning chap tomonida AutoSave tugmasi bor. Uni bosamiz.', ev='as:toggle')],
        bajar=[dict(say='Sarlavhadagi <b>AutoSave</b> tugmasini bosing.', ev='as:toggle', need='AutoSave')],
        sina=dict(goal='AutoSave ni yoqing.', want=dict(autosave=True), from_=dict(), ok=['as:toggle'], help='Sarlavhaning chap chetidagi AutoSave.', need='as:toggle'),
        takror=dict(goal="Endi AutoSave ni o'chiring.", want=dict(autosave=False), from_=dict(autosave=True), ok=['as:toggle'], help='AutoSave tugmasini yana bosing.', need='as:toggle'),
        keys=[],
        cmp=dict(a=dict(autosave=False), b=dict(autosave=True), la='Off', lb='On'),
        recap='AutoSave faqat bulutga (OneDrive/SharePoint) saqlangan fayllarda ishlaydi.',
    ),
    dict(
        id='a1-3.t7', mod='a1-3', t='t7', tag='A1 · Fayllar',
        title='Versiyalar tarixi',
        goal="Fayl oldingi versiyalarini ochishni o'rganasiz.",
        init=dict(cloud=True, saved=True, name='Hisobot'),
        terms=[T('Version History', "Bulutdagi faylning oldingi versiyalari ro'yxati.", '.ww-title'), T('Fayl nomi', 'Sarlavhadagi nomni bossangiz, fayl menyusi ochiladi.', '.ww-title b')],
        show=[dict(say='Sarlavhadagi fayl nomini bosamiz.', ev='title:name'), dict(say='Version History ni tanlaymiz.', ev='title:vh')],
        bajar=[dict(say='Sarlavhadagi <b>fayl nomini</b> bosing.', ev='title:name', need='Fayl nomi'), dict(say='<b>Version History</b> ni tanlang.', ev='title:vh', need='Version History')],
        sina=dict(goal='Versiyalar tarixini oching.', want=dict(pop='vh'), from_=dict(), ok=['title:name', 'title:vh'], help="Fayl nomini bosing, so'ng Version History.", need='title:name'),
        takror=dict(goal='Versiyalar oynasini yoping.', want=dict(pop=''), from_=dict(pop='vh'), ok=['pop:close'], help='Close tugmasi.', need='pop:close'),
        keys=[],
        cmp=dict(a=dict(), b=dict(pop='vh'), la='Oldin', lb='Versiyalar'),
        recap='Version History: fayl nomi › Version History. Bulutda saqlangan fayl uchun ishlaydi.',
    ),
    dict(
        id='a1-3.t8', mod='a1-3', t='t8', tag='A1 · Fayllar',
        title='AutoRecover: saqlanmagan hujjat',
        goal="Saqlanmay qolgan hujjatni tiklashni o'rganasiz.",
        terms=[T('AutoRecover', 'Word ishlash paytida nusxalarni avtomatik saqlab boradi. Dastur uzilsa, ulardan tiklash mumkin.', '.ww-title'), T('Manage Document', 'File › Info ichidagi tugma. Saqlanmagan hujjatlar shu yerda.', '.ww-title')],
        show=[dict(say='File menyusini ochamiz.', ev='tab:File'), dict(say="Info bo'limiga o'tamiz.", ev='bs:info'), dict(say='Manage Document ni bosamiz.', ev='info:man'), dict(say='Recover Unsaved Documents ni tanlaymiz.', ev='info:rec')],
        bajar=[dict(say='<b>File</b> ni bosing.', ev='tab:File'), dict(say="<b>Info</b> bo'limini oching.", ev='bs:info'), dict(say='<b>Manage Document</b> ni bosing.', ev='info:man', need='Manage Document'), dict(say='<b>Recover Unsaved Documents</b> ni tanlang.', ev='info:rec', need='Recover Unsaved Documents')],
        sina=dict(goal="Saqlanmagan hujjatlar ro'yxatini oching.", want=dict(pop='rec'), from_=dict(), ok=['tab:File', 'bs:info', 'info:man', 'info:rec'], help='File › Info › Manage Document › Recover Unsaved Documents.', need='tab:File'),
        takror=dict(goal="Ro'yxatni yoping.", want=dict(pop=''), from_=dict(pop='rec'), ok=['pop:close'], help='Close tugmasi.', need='pop:close'),
        keys=[],
        cmp=dict(a=dict(), b=dict(pop='rec'), la='Oldin', lb='Saqlanmaganlar'),
        recap='Tiklash: File › Info › Manage Document › Recover Unsaved Documents. Ochgach, darrov Save As bilan saqlang.',
    ),
    dict(
        id='a1-8.t3', mod='a1-8', t='t3', tag='A1 · Yordam',
        title='Yordam olish',
        goal="F1 bilan yordam oynasini ochishni o'rganasiz.",
        terms=[T('F1', 'Yordam oynasini ochadigan tugma.', '.ww-title'), T('Help', "Mavzu bo'yicha ko'rsatmalar va qidiruv.", '.ww-title')],
        show=[dict(say='F1 tugmasini bosamiz: yordam oynasi ochiladi.', ev='key:f1')],
        bajar=[dict(say="<b>F1</b> tugmasini bosing (pastdagi tugma ham bo'ladi).", ev='key:f1', need='F1')],
        sina=dict(goal='Yordam oynasini oching.', want=dict(pop='help'), from_=dict(), ok=['key:f1'], help='F1 tugmasi.', need='key:f1'),
        takror=dict(goal='Yordam oynasini yoping.', want=dict(pop=''), from_=dict(pop='help'), ok=['pop:close'], help='Close tugmasi.', need='pop:close'),
        keys=[['F1','key:f1']],
        cmp=dict(a=dict(), b=dict(pop='help'), la='Oldin', lb='Yordam'),
        recap='Yordam: F1. Shuningdek yuqoridagi qidiruv qutisiga savol yozish mumkin.',
    ),
    dict(
        id='a1-9.t6', mod='a1-9', t='t6', tag='A1 · Navigatsiya',
        title="Oynani bo'lish (Split)",
        goal="Hujjat oynasini ikki qismga bo'lishni o'rganasiz.",
        terms=[T('Split', "Bitta hujjatning ikki joyini bir vaqtda ko'rish uchun oynani ikkiga bo'ladi.", "[data-ev='btn:split']"), T('Window guruhi', "View yorlig'idagi oynalar bilan ishlash tugmalari.", "[data-ev='btn:split']")],
        show=[dict(say="View yorlig'iga o'tamiz.", ev='tab:View'), dict(say='Split ni bosamiz.', ev='btn:split')],
        bajar=[dict(say="<b>View</b> yorlig'ini bosing.", ev='tab:View'), dict(say='<b>Split</b> ni bosing.', ev='btn:split', need='Split')],
        sina=dict(goal="Oynani ikkiga bo'ling.", want=dict(split=True), from_=dict(), ok=['tab:View', 'btn:split'], help='View › Window › Split.', need='tab:View'),
        takror=dict(goal="Bo'lishni bekor qiling.", want=dict(split=False), from_=dict(split=True, tab='View'), ok=['tab:View', 'btn:split'], help='Split ni yana bosing.', need='btn:split'),
        keys=[],
        cmp=dict(a=dict(), b=dict(split=True), la='Bitta oyna', lb='Split'),
        recap='Split: View › Window › Split. Bekor qilish uchun yana bosing.',
    ),
    dict(
        id='a1-6.t4', mod='a1-6', t='t4', tag="A1 · Ko'rinish",
        title="Ikki hujjatni yonma-yon ko'rish",
        goal="Ikki hujjatni yonma-yon qo'yishni o'rganasiz.",
        terms=[T('View Side by Side', "Ikki ochiq hujjatni yonma-yon qo'yadi.", "[data-ev='btn:sbs']")],
        show=[dict(say="View yorlig'iga o'tamiz.", ev='tab:View'), dict(say='View Side by Side ni bosamiz.', ev='btn:sbs')],
        bajar=[dict(say="<b>View</b> yorlig'ini bosing.", ev='tab:View'), dict(say='<b>View Side by Side</b> ni bosing.', ev='btn:sbs', need='View Side by Side')],
        sina=dict(goal="Ikki hujjatni yonma-yon qo'ying.", want=dict(sbs=True), from_=dict(), ok=['tab:View', 'btn:sbs'], help='View › Window › View Side by Side.', need='tab:View'),
        takror=dict(goal="Yonma-yon ko'rinishni o'chiring.", want=dict(sbs=False), from_=dict(sbs=True, tab='View'), ok=['tab:View', 'btn:sbs'], help='View Side by Side ni yana bosing.', need='btn:sbs'),
        keys=[],
        cmp=dict(a=dict(), b=dict(sbs=True), la='Bitta hujjat', lb='Yonma-yon'),
        recap="Yonma-yon: View › Window › View Side by Side. Ikki hujjat ochiq bo'lishi kerak.",
    ),
    dict(
        id='a1-10.t1', mod='a1-10', t='t1', tag='A1 · Bulut',
        title="OneDrive'ga saqlash",
        goal="Hujjatni bulutga (OneDrive) saqlashni o'rganasiz.",
        terms=[T('OneDrive', 'Microsoft bulut xotirasi: fayl istalgan qurilmadan ochiladi va ulashish mumkin.', '.ww-title'), T('Saqlash joyi', "Save As oynasidagi ro'yxat: Bu kompyuter yoki OneDrive.", '.ww-title')],
        show=[dict(say='File menyusini ochamiz.', ev='tab:File'), dict(say='Save As ni tanlaymiz.', ev='bs:saveas'), dict(say='Joy sifatida OneDrive ni tanlaymiz.', ev='sel:dlg:loc:od'), dict(say='Save bosamiz: fayl bulutga saqlanadi.', ev='dlg:save')],
        bajar=[dict(say='<b>File</b> ni bosing.', ev='tab:File'), dict(say='<b>Save As</b> ni tanlang.', ev='bs:saveas'), dict(say="<b>Joy</b> ro'yxatidan <b>OneDrive</b> ni tanlang.", ev='dlg:loc', loc='od', low="OneDrive tanlanmadi.", need='Joy ro\'yxati'), dict(say='<b>Save</b> ni bosing.', ev='dlg:save')],
        sina=dict(goal='Hujjatni OneDrive ga saqlang.', want=dict(cloud=True, saved=True), from_=dict(), ok=['tab:File', 'bs:saveas', 'dlg:loc', 'dlg:save', 'key:f12'], help='File › Save As, Joy: OneDrive, Save.', need='tab:File'),
        takror=dict(goal='Endi F12 bilan yana OneDrive ga saqlang.', want=dict(cloud=True, saved=True), from_=dict(), ok=['key:f12', 'dlg:loc', 'dlg:save'], help='F12, Joy: OneDrive, Save.', need='key:f12'),
        keys=[['F12','key:f12']],
        cmp=dict(a=dict(), b=dict(cloud=True, saved=True), la='Kompyuterda', lb='OneDrive da'),
        recap="Bulutga saqlash: File › Save As › OneDrive. Shundan so'ng AutoSave va ulashish ishlaydi.",
    ),
    dict(
        id='a1-10.t2', mod='a1-10', t='t2', tag='A1 · Bulut',
        title='Document Recovery paneli',
        goal="Word kutilmaganda yopilgach hujjatni tiklashni o'rganasiz.",
        init=dict(pop='dr'),
        terms=[T('Document Recovery', 'Word yopilgandan keyin qayta ochilganda chap tomonda chiqadigan tiklash paneli.', '.ww-title')],
        show=[dict(say='Word qayta ochilganda tiklash paneli chiqadi. Tiklanadigan faylni tanlaymiz.', ev='dr:open')],
        bajar=[dict(say="Ro'yxatdagi <b>Hujjat1 [Tiklangan]</b> ni bosing.", ev='dr:open', need='Tiklangan fayl')],
        sina=dict(goal='Tiklangan hujjatni oching.', want=dict(recovered=True), from_=dict(pop='dr'), ok=['dr:open'], help="Ro'yxatdagi tiklangan faylni bosing.", need='dr:open'),
        takror=dict(goal='Yana tiklang va natijani tekshiring.', want=dict(recovered=True), from_=dict(pop='dr'), ok=['dr:open'], help="Ro'yxatdagi tiklangan faylni bosing.", need='dr:open'),
        keys=[],
        cmp=dict(a=dict(pop='dr'), b=dict(recovered=True, name='Hujjat1 (tiklandi)'), la='Panel', lb='Tiklandi'),
        recap="Document Recovery: tiklangan faylni tanlang, so'ng Save As bilan saqlab qo'ying.",
    ),
    dict(
        id='a1-10.t3', mod='a1-10', t='t3', tag='A1 · Bulut',
        title="Himoyalangan ko'rinish (Protected View)",
        goal="Himoyalangan ko'rinishdan tahrirlashga o'tishni o'rganasiz.",
        init=dict(protected=True),
        terms=[T('Protected View', "Internetdan kelgan faylni xavfsizlik uchun faqat o'qish rejimida ochadi.", '.ww-title'), T('Enable Editing', 'Faylga ishonsangiz, tahrirlashni yoqadigan tugma.', '.ww-title')],
        show=[dict(say='Sariq chiziqda Enable Editing tugmasi bor. Uni bosamiz.', ev='pv:enable')],
        bajar=[dict(say='Sariq chiziqdagi <b>Enable Editing</b> ni bosing.', ev='pv:enable', need='Enable Editing')],
        sina=dict(goal='Tahrirlashni yoqing.', want=dict(protected=False), from_=dict(protected=True), ok=['pv:enable'], help='Yuqoridagi sariq chiziqdagi Enable Editing.', need='pv:enable'),
        takror=dict(goal='Yana yoqing.', want=dict(protected=False), from_=dict(protected=True), ok=['pv:enable'], help='Enable Editing.', need='pv:enable'),
        keys=[],
        cmp=dict(a=dict(protected=True), b=dict(protected=False), la='Himoyalangan', lb='Tahrirlash yoqildi'),
        recap='Faqat ishonchli fayllarda Enable Editing bosing: Protected View xavfsizlik uchun.',
    ),
    dict(
        id='a1-2.t2', mod='a1-2', t='t2', tag='A1 · Interfeys',
        title='Lentani moslashtirish',
        goal="Customize Ribbon orqali yangi yorliq (Developer) qo'shishni o'rganasiz.",
        terms=[T('Customize Ribbon', "Options ichidagi bo'lim: yorliq va guruhlarni qo'shish yoki yashirish.", '.ww-title'), T('Developer', "Odatda yashirin yorliq. Moslashtirib ko'rsatiladi.", '.ww-title')],
        show=[dict(say='File menyusini ochamiz.', ev='tab:File'), dict(say="Options ga o'tamiz.", ev='bs:options'), dict(say='Developer tab ni yoqamiz.', ev='opt:dev')],
        bajar=[dict(say='<b>File</b> ni bosing.', ev='tab:File'), dict(say='<b>Options</b> ni oching.', ev='bs:options'), dict(say='<b>Developer tab</b> ni yoqing.', ev='opt:dev', need='Developer tab')],
        sina=dict(goal="Developer yorlig'ini lentaga qo'shing.", want=dict(dev=True), from_=dict(), ok=['tab:File', 'bs:options', 'opt:dev'], help='File › Options › Developer tab.', need='tab:File'),
        takror=dict(goal="Endi Developer yorlig'ini yashiring.", want=dict(dev=False), from_=dict(dev=True), ok=['tab:File', 'bs:options', 'opt:dev'], help='File › Options › Developer tab (belgini oling).', need='tab:File'),
        keys=[],
        cmp=dict(a=dict(), b=dict(dev=True), la='Oldin', lb='Developer qo\'shildi'),
        recap="Lentani moslashtirish: File › Options › Customize Ribbon. Mock'da soddalashtirilgan.",
    ),
    dict(
        id='a1-2.t4', mod='a1-2', t='t4', tag='A1 · Interfeys',
        title="Ekranda ko'rsatish sozlamalari",
        goal="Formatlash belgilarini (¶) ko'rsatishni o'rganasiz.",
        terms=[T('Formatting marks', "Abzas (¶) va bo'sh joy belgilari. Ko'rinmas tuzilishni ko'rsatadi.", '.ww-title'), T('Display', "Options ichidagi ekran sozlamalari bo'limi.", '.ww-title')],
        show=[dict(say='File menyusini ochamiz.', ev='tab:File'), dict(say="Options ga o'tamiz.", ev='bs:options'), dict(say='Formatlash belgilarini yoqamiz.', ev='opt:marks')],
        bajar=[dict(say='<b>File</b> ni bosing.', ev='tab:File'), dict(say='<b>Options</b> ni oching.', ev='bs:options'), dict(say='<b>Show all formatting marks</b> ni yoqing.', ev='opt:marks', need='Formatting marks')],
        sina=dict(goal="Formatlash belgilarini ko'rsating.", want=dict(marks=True), from_=dict(), ok=['tab:File', 'bs:options', 'opt:marks'], help='File › Options › Display › Show all formatting marks.', need='tab:File'),
        takror=dict(goal='Endi belgilarni yashiring.', want=dict(marks=False), from_=dict(marks=True), ok=['tab:File', 'bs:options', 'opt:marks'], help='File › Options, belgini oling.', need='tab:File'),
        keys=[],
        cmp=dict(a=dict(), b=dict(marks=True), la='Belgilarsiz', lb='¶ ko\'rinadi'),
        recap="Belgilar: File › Options › Display. Tezkor yo'l: Ctrl+Shift+8.",
    ),
    dict(
        id='a1-4.t1', mod='a1-4', t='t1', tag='A1 · Formatlar',
        title='Word saqlay oladigan formatlar',
        goal="Oddiy matn (.txt) formatida saqlashni o'rganasiz.",
        init=dict(saved=True, name='Hisobot'),
        terms=[T('Format', 'Fayl turi: .docx, .pdf, .rtf, .txt, .odt va boshqalar.', '.ww-title'), T('Plain Text', 'Faqat matn: dizayn va rasmlar saqlanmaydi.', '.ww-title')],
        show=[dict(say='File menyusini ochamiz.', ev='tab:File'), dict(say='Save a Copy ni tanlaymiz.', ev='bs:copy'), dict(say="Turi ro'yxatidan Plain Text ni tanlaymiz.", ev='sel:dlg:type:txt'), dict(say='Save bosamiz.', ev='dlg:save')],
        bajar=[dict(say='<b>File</b> ni bosing.', ev='tab:File'), dict(say='<b>Save a Copy</b> ni tanlang.', ev='bs:copy'), dict(say="<b>Turi</b> ro'yxatidan <b>Plain Text</b> ni tanlang.", ev='dlg:type', ftype='txt', low='Plain Text tanlanmadi.', need='Turi ro\'yxati'), dict(say='<b>Save</b> ni bosing.', ev='dlg:save')],
        sina=dict(goal='Hujjatni Plain Text (.txt) qilib saqlang.', want=dict(exp='txt'), from_=dict(), ok=['tab:File', 'bs:copy', 'bs:saveas', 'dlg:type', 'dlg:save', 'key:f12'], help='File › Save a Copy, Turi: Plain Text, Save.', need='tab:File'),
        takror=dict(goal='Endi RTF formatida saqlang.', want=dict(exp='rtf'), from_=dict(), ok=['tab:File', 'bs:copy', 'bs:saveas', 'dlg:type', 'dlg:save', 'key:f12'], help='Turi: Rich Text Format.', need='tab:File'),
        keys=[['F12','key:f12']],
        cmp=dict(a=dict(exp=''), b=dict(exp='txt'), la='Oldin', lb='.txt saqlandi'),
        recap="Format Save As/Save a Copy oynasidagi Turi ro'yxatidan tanlanadi.",
    ),
    dict(
        id='a1-4.t2', mod='a1-4', t='t2', tag='A1 · Formatlar',
        title='OpenDocument Text (.odt) saqlash',
        goal="Hujjatni ochiq .odt formatida saqlashni o'rganasiz.",
        init=dict(saved=True, name='Hisobot'),
        terms=[T('ODT', 'LibreOffice va OpenOffice ishlatadigan ochiq format.', '.ww-title')],
        show=[dict(say='File menyusini ochamiz.', ev='tab:File'), dict(say='Save a Copy ni tanlaymiz.', ev='bs:copy'), dict(say="Turi ro'yxatidan ODT ni tanlaymiz.", ev='sel:dlg:type:odt'), dict(say='Save bosamiz.', ev='dlg:save')],
        bajar=[dict(say='<b>File</b> ni bosing.', ev='tab:File'), dict(say='<b>Save a Copy</b> ni tanlang.', ev='bs:copy'), dict(say="<b>Turi</b> ro'yxatidan <b>OpenDocument Text</b> ni tanlang.", ev='dlg:type', ftype='odt', low='ODT tanlanmadi.', need='Turi ro\'yxati'), dict(say='<b>Save</b> ni bosing.', ev='dlg:save')],
        sina=dict(goal='Hujjatni .odt formatida saqlang.', want=dict(exp='odt'), from_=dict(), ok=['tab:File', 'bs:copy', 'bs:saveas', 'dlg:type', 'dlg:save', 'key:f12'], help='Turi: OpenDocument Text.', need='tab:File'),
        takror=dict(goal='F12 bilan yana .odt saqlang.', want=dict(exp='odt'), from_=dict(), ok=['key:f12', 'dlg:type', 'dlg:save'], help='F12, Turi: OpenDocument Text, Save.', need='key:f12'),
        keys=[['F12','key:f12']],
        cmp=dict(a=dict(exp=''), b=dict(exp='odt'), la='Oldin', lb='.odt saqlandi'),
        recap="ODT: Save a Copy › Turi: OpenDocument Text. Ba'zi imkoniyatlar yo'qolishi mumkin.",
    ),
    dict(
        id='a1-4.t5', mod='a1-4', t='t5', tag='A1 · Formatlar',
        title="PDF ni Word'da ochish",
        goal="PDF faylni Word'da tahrirlanadigan hujjatga aylantirishni o'rganasiz.",
        terms=[T('PDF reflow', 'Word PDF dan nusxa yaratadi. Maket asl PDF dan farq qilishi mumkin.', '.ww-title')],
        show=[dict(say='File menyusini ochamiz.', ev='tab:File'), dict(say="Open bo'limiga o'tamiz.", ev='bs:open'), dict(say='Hisobot.pdf ni tanlaymiz.', ev='open:f3'), dict(say='Ogohlantirishga OK deymiz.', ev='pdf:ok')],
        bajar=[dict(say='<b>File</b> ni bosing.', ev='tab:File'), dict(say='<b>Open</b> ni oching.', ev='bs:open'), dict(say='<b>Hisobot.pdf</b> ni tanlang.', ev='open:f3'), dict(say='<b>OK</b> ni bosing.', ev='pdf:ok', need='OK')],
        sina=dict(goal="PDF faylni Word'da oching.", want=dict(opened='pdf'), from_=dict(), ok=['tab:File', 'bs:open', 'open:f3', 'pdf:ok'], help='File › Open › Hisobot.pdf › OK.', need='tab:File'),
        takror=dict(goal="Yana PDF ni Word'da oching.", want=dict(opened='pdf'), from_=dict(), ok=['tab:File', 'bs:open', 'open:f3', 'pdf:ok'], help='File › Open › Hisobot.pdf › OK.', need='tab:File'),
        keys=[],
        cmp=dict(a=dict(), b=dict(opened='pdf', name='Hisobot (PDF)', saved=True), la='PDF', lb='Word hujjati'),
        recap='PDF: File › Open › PDF › OK. Murakkab maketda format siljishi mumkin.',
    ),
    dict(
        id='a1-5.t1', mod='a1-5', t='t1', tag='A1 · Hamkorlik',
        title='Hujjatni ulashish',
        goal="Hujjatni havola orqali ulashishni o'rganasiz.",
        init=dict(cloud=True, saved=True, name='Hisobot'),
        terms=[T('Share', "Hujjatni boshqalarga havola orqali ulashish. Fayl bulutda bo'lishi kerak.", '.ww-title')],
        show=[dict(say='File menyusini ochamiz.', ev='tab:File'), dict(say="Share bo'limini tanlaymiz.", ev='bs:share'), dict(say='Send a link ni bosamiz.', ev='share:link')],
        bajar=[dict(say='<b>File</b> ni bosing.', ev='tab:File'), dict(say='<b>Share</b> ni oching.', ev='bs:share'), dict(say='<b>Send a link</b> ni bosing.', ev='share:link', need='Send a link')],
        sina=dict(goal='Hujjatni ulashing.', want=dict(shared=True), from_=dict(), ok=['tab:File', 'bs:share', 'share:link'], help='File › Share › Send a link.', need='tab:File'),
        takror=dict(goal="Share bo'limidan yana ulashing.", want=dict(shared=True), from_=dict(backstage=True, bsPage='share'), ok=['bs:share', 'share:link'], help='Send a link.', need='share:link'),
        keys=[],
        cmp=dict(a=dict(), b=dict(shared=True), la='Oldin', lb='Ulashildi'),
        recap="Ulashish: File › Share › Send a link. Ruxsatlarni (ko'rish/tahrirlash) tanlashni unutmang.",
    ),
    dict(
        id='a1-5.t2', mod='a1-5', t='t2', tag='A1 · Hamkorlik',
        title='Birgalikda tahrirlash',
        goal="Birga ishlayotganlarni ko'rishni o'rganasiz.",
        init=dict(cloud=True, shared=True, saved=True, name='Hisobot'),
        terms=[T('Co-authoring', 'Bir nechta muallif bir vaqtda bitta hujjatni tahrirlaydi.', '.ww-title'), T('Shared', 'Sarlavhadagi belgi: hujjat ulashilgan.', '.ww-title')],
        show=[dict(say="Shared belgisini bosamiz: kim ishlayotgani ko'rinadi.", ev='co:show')],
        bajar=[dict(say='Sarlavhadagi <b>Shared</b> belgisini bosing.', ev='co:show', need='Shared belgisi')],
        sina=dict(goal="Birga ishlayotganlarni ko'rsating.", want=dict(pop='co'), from_=dict(), ok=['co:show'], help='Sarlavhadagi Shared belgisi.', need='co:show'),
        takror=dict(goal="Ro'yxatni yoping.", want=dict(pop=''), from_=dict(pop='co'), ok=['pop:close'], help='Close tugmasi.', need='pop:close'),
        keys=[],
        cmp=dict(a=dict(), b=dict(pop='co'), la='Oldin', lb='Hamkasblar'),
        recap='Birga tahrirlash faqat bulutdagi (OneDrive/SharePoint) fayllarda ishlaydi.',
    ),
    dict(
        id='a1-7.t1', mod='a1-7', t='t1', tag='A1 · Xossalar',
        title='Hujjat xossalari',
        goal="Hujjat sarlavhasi xossasini yozishni o'rganasiz.",
        terms=[T('Document Properties', "Fayl haqida ma'lumot: sarlavha, muallif, kalit so'zlar.", '.ww-title'), T('Title', 'Xossalar ichidagi hujjat sarlavhasi.', '.ww-title')],
        show=[dict(say='File menyusini ochamiz.', ev='tab:File'), dict(say="Info bo'limiga o'tamiz.", ev='bs:info')],
        bajar=[dict(say='<b>File</b> ni bosing.', ev='tab:File'), dict(say='<b>Info</b> ni oching.', ev='bs:info'), dict(say='<b>Title</b> maydoniga sarlavha yozing.', ev='prop:title', ptitle=1, low='Sarlavha yozing.', need='Title maydoni')],
        sina=dict(goal='Hujjat Title xossasini yozing.', want=dict(ptitled=True), from_=dict(), ok=['tab:File', 'bs:info', 'prop:title'], help='File › Info › Title.', need='tab:File'),
        takror=dict(goal='Title xossasini yana yozing.', want=dict(ptitled=True), from_=dict(), ok=['tab:File', 'bs:info', 'prop:title'], help='File › Info › Title.', need='tab:File'),
        keys=[],
        cmp=dict(a=dict(), b=dict(ptitle='Semestr hisoboti'), la='Oldin', lb='Title yozildi'),
        recap="Xossalar: File › Info. Sarlavha qidiruvda va PDF ga o'tadi.",
    ),
    dict(
        id='a1-11.t4', mod='a1-11', t='t4', tag='A1 · Qulaylik',
        title='Accessibility Checker',
        goal="Qulaylik tekshiruvini ishga tushirishni o'rganasiz.",
        terms=[T('Accessibility Checker', "Hujjatni ko'rishida qiyinchiligi bor o'quvchilar uchun muammolarni topadi.", '.ww-title'), T('Alt matn', "Rasm tavsifi: ekran o'qiydigan dastur uni o'qib beradi.", '.ww-title')],
        show=[dict(say="Review yorlig'iga o'tamiz.", ev='tab:Review'), dict(say='Check Accessibility ni bosamiz.', ev='btn:acc')],
        bajar=[dict(say="<b>Review</b> yorlig'ini bosing.", ev='tab:Review'), dict(say='<b>Check Accessibility</b> ni bosing.', ev='btn:acc', need='Check Accessibility')],
        sina=dict(goal='Qulaylik tekshiruvini ishga tushiring.', want=dict(pop='acc'), from_=dict(), ok=['tab:Review', 'btn:acc'], help='Review › Check Accessibility.', need='tab:Review'),
        takror=dict(goal='Natijalar oynasini yoping.', want=dict(pop=''), from_=dict(pop='acc'), ok=['pop:close'], help='Close tugmasi.', need='pop:close'),
        keys=[],
        cmp=dict(a=dict(), b=dict(pop='acc'), la='Oldin', lb='Natijalar'),
        recap='Review › Check Accessibility. Rasmlarga alt matn yozing, jadvalga sarlavha qatorini belgilang.',
    ),
    dict(
        id='a1-1.t1', mod='a1-1', t='t1', tag='A1 · Tanishuv',
        title='Word nima va unda nima qilish mumkin',
        goal='Word yorliqlarini aylanib, qaysi biri nima uchunligini bilib olasiz.',
        terms=[T('Home', 'Matn va abzasni formatlash.', '.ww-tabs'), T('Insert', "Rasm, jadval va boshqa narsalarni qo'shish.", '.ww-tabs'), T('Layout', "Sahifa tuzilishi: maydon, yo'nalish.", '.ww-tabs'), T('View', "Hujjatni qanday ko'rish.", '.ww-tabs')],
        show=[dict(say="Insert: rasm va jadval qo'shiladi.", ev='tab:Insert'), dict(say='Layout: sahifa sozlanadi.', ev='tab:Layout'), dict(say="View: ko'rinish sozlanadi.", ev='tab:View')],
        bajar=[dict(say='<b>Insert</b>: rasm va jadval shu yerda.', ev='tab:Insert'), dict(say='<b>Layout</b>: sahifa sozlamalari shu yerda.', ev='tab:Layout'), dict(say="<b>View</b>: ko'rinish sozlamalari shu yerda.", ev='tab:View')],
        sina=dict(goal='Sahifa maydonlari tugmasi (Margins) qaysi yorliqda? Shu yorliqni oching.', want=dict(tab='Layout'), from_=dict(), ok=['tab:Layout', 'tab:Insert', 'tab:View', 'tab:Home'], help='Maydonlar sahifa tuzilishiga tegishli.', need='tab:Layout'),
        takror=dict(goal="Jadval qo'shish tugmasi qaysi yorliqda? Shu yorliqni oching.", want=dict(tab='Insert'), from_=dict(tab='View'), ok=['tab:Insert', 'tab:Layout', 'tab:Home', 'tab:View'], help="Jadval qo'shiladigan narsa.", need='tab:Insert'),
        keys=[],
        cmp=dict(a=dict(tab='Home'), b=dict(tab='Insert'), la='Home', lb='Insert'),
        recap="Word: Home formatlash, Insert qo'shish, Layout sahifa, View ko'rinish uchun.",
    ),
    dict(
        id='a1-4.t3', mod='a1-4', t='t3', tag='A1 · Formatlar',
        title='ODT va DOCX farqlari',
        goal="ODT da saqlaganda chiqadigan eslatmani ko'rasiz.",
        init=dict(saved=True, name='Hisobot'),
        terms=[T('ODT va DOCX', "Ikki xil format: ba'zi imkoniyatlar ODT da to'liq saqlanmaydi.", '.ww-title')],
        show=[dict(say='File menyusini ochamiz.', ev='tab:File'), dict(say='Save a Copy ni tanlaymiz.', ev='bs:copy'), dict(say='Turi: ODT.', ev='sel:dlg:type:odt'), dict(say='Save: farq haqida eslatma chiqadi.', ev='dlg:save')],
        bajar=[dict(say='<b>File</b> ni bosing.', ev='tab:File'), dict(say='<b>Save a Copy</b> ni tanlang.', ev='bs:copy'), dict(say='Turini <b>OpenDocument Text</b> qiling.', ev='dlg:type', ftype='odt', low='ODT tanlanmadi.', need='Turi ro\'yxati'), dict(say='<b>Save</b> ni bosing.', ev='dlg:save')],
        sina=dict(goal='Hujjatni .odt qilib saqlang va farq haqidagi eslatmani oching.', want=dict(pop='odtdiff'), from_=dict(), ok=['tab:File', 'bs:copy', 'bs:saveas', 'dlg:type', 'dlg:save', 'key:f12'], help='Save a Copy, Turi: ODT, Save.', need='tab:File'),
        takror=dict(goal='Eslatmani yoping.', want=dict(pop=''), from_=dict(pop='odtdiff'), ok=['pop:close'], help='Close tugmasi.', need='pop:close'),
        keys=[['F12','key:f12']],
        cmp=dict(a=dict(), b=dict(exp='odt', pop='odtdiff'), la='Oldin', lb='Eslatma'),
        recap="ODT: ba'zi imkoniyatlar yo'qolishi mumkin. Aniq ro'yxat Microsoft jadvalida; asl .docx ni ham saqlang.",
    ),
    dict(
        id='a1-11.t1', mod='a1-11', t='t1', tag='A1 · Formatlar',
        title='Open XML formatlari va kengaytmalar',
        goal="Yangi (.docx) va eski (.doc) format farqini saqlashda ko'rasiz.",
        init=dict(saved=True, name='Hisobot'),
        terms=[T('.docx', 'Open XML asosidagi zamonaviy Word formati.', '.ww-title'), T('.doc', 'Eski, Word 97-2003 formati.', '.ww-title')],
        show=[dict(say='File menyusini ochamiz.', ev='tab:File'), dict(say='Save a Copy ni tanlaymiz.', ev='bs:copy'), dict(say="Turi o'zgarmaydi: .docx. Save bosamiz.", ev='dlg:save')],
        bajar=[dict(say='<b>File</b> ni bosing.', ev='tab:File'), dict(say='<b>Save a Copy</b> ni tanlang.', ev='bs:copy'), dict(say='Turi <b>.docx</b> turibdi. <b>Save</b> ni bosing.', ev='dlg:save')],
        sina=dict(goal='Hujjatni zamonaviy .docx formatida saqlang.', want=dict(lastext='docx'), from_=dict(), ok=['tab:File', 'bs:copy', 'bs:saveas', 'dlg:type', 'dlg:save', 'key:f12'], help='Save a Copy, Turi: Word Document (.docx), Save.', need='tab:File'),
        takror=dict(goal='Endi eski .doc formatida saqlang.', want=dict(lastext='doc'), from_=dict(), ok=['tab:File', 'bs:copy', 'bs:saveas', 'dlg:type', 'dlg:save', 'key:f12'], help='Turi: Word 97-2003 Document.', need='tab:File'),
        keys=[['F12','key:f12']],
        cmp=dict(a=dict(lastext=''), b=dict(lastext='docx'), la='Oldin', lb='.docx saqlandi'),
        recap="Open XML: .docx. Eski .doc ni faqat kerak bo'lsa ishlating.",
    ),
    dict(
        id='a1-11.t2', mod='a1-11', t='t2', tag='A1 · Qurilmalar',
        title='Word for the web va desktop Word',
        goal="Brauzerdagi Word dan kompyuter Word iga o'tishni o'rganasiz.",
        init=dict(web=True, cloud=True, saved=True, name='Hisobot'),
        terms=[T('Word for the web', 'Brauzerda ishlaydigan, qisqartirilgan imkoniyatli Word.', '.ww-title'), T('Open in Desktop App', "Hujjatni kompyuterdagi to'liq Word da ochadi.", '.ww-title')],
        show=[dict(say='Yuqoridagi chiziqda Open in Desktop App tugmasi bor. Uni bosamiz.', ev='web:desktop')],
        bajar=[dict(say='<b>Open in Desktop App</b> ni bosing.', ev='web:desktop', need='Open in Desktop App')],
        sina=dict(goal='Hujjatni kompyuterdagi Word da oching.', want=dict(web=False), from_=dict(web=True), ok=['web:desktop'], help='Yuqoridagi chiziqdagi tugma.', need='web:desktop'),
        takror=dict(goal="Yana desktop Word ga o'ting.", want=dict(web=False), from_=dict(web=True), ok=['web:desktop'], help='Open in Desktop App.', need='web:desktop'),
        keys=[],
        cmp=dict(a=dict(web=True), b=dict(web=False), la='Brauzer', lb='Desktop Word'),
        recap="Murakkab ish uchun desktop Word, tez ko'rish va birga tahrir uchun veb-versiya.",
    ),
    dict(
        id='a1-11.t3', mod='a1-11', t='t3', tag='A1 · Qurilmalar',
        title='Word nashrlari va platformalari',
        goal="Qaysi Word nashri o'rnatilganini About oynasidan ko'rishni o'rganasiz.",
        terms=[T('Nashr', 'Microsoft 365, Word 2021, Word 2019 va boshqalar. Imkoniyatlar nashrga qarab farq qiladi.', '.ww-title'), T('About Word', 'Versiya va nashr haqidagi oyna.', '.ww-title')],
        show=[dict(say='File menyusini ochamiz.', ev='tab:File'), dict(say="Account bo'limiga o'tamiz.", ev='bs:account'), dict(say='About Word ni bosamiz.', ev='acc:about')],
        bajar=[dict(say='<b>File</b> ni bosing.', ev='tab:File'), dict(say='<b>Account</b> ni oching.', ev='bs:account'), dict(say='<b>About Word</b> ni bosing.', ev='acc:about', need='About Word')],
        sina=dict(goal='Word nashri haqidagi oynani oching.', want=dict(pop='about'), from_=dict(), ok=['tab:File', 'bs:account', 'acc:about'], help='File › Account › About Word.', need='tab:File'),
        takror=dict(goal='Oynani yoping.', want=dict(pop=''), from_=dict(pop='about'), ok=['pop:close'], help='Close tugmasi.', need='pop:close'),
        keys=[],
        cmp=dict(a=dict(), b=dict(pop='about'), la='Oldin', lb='About'),
        recap="Nashr: File › Account › About Word. Yordam sahifalaridagi «Applies to» ro'yxatiga qarang.",
    ),

]


def esc(s):
    return html.escape(s, quote=True)


def card_src(tid):
    """Modul sahifasidagi kartochkaning manba havolalari (bor bo'lsa)."""
    mod = tid.split(".")[0]
    p = os.path.join(WORD, mod + ".html")
    if not os.path.exists(p):
        return []
    s = io.open(p, encoding="utf-8").read()
    m = re.search(r'data-id="%s".*?<section class="f src">(.*?)</section>' % re.escape(tid), s, re.S)
    if not m:
        return []
    return re.findall(r'<a href="(https?://[^"]+)"', m.group(1))


def head_footer():
    s = io.open(os.path.join(WORD, "a1-1.html"), encoding="utf-8").read()
    hd = re.search(r"<header class=\"top\">.*?</header>", s, re.S).group(0).replace('href="../"', 'href="../../"')
    return hd


def conf(m):
    c = {k: m[k] for k in ("id", "goal", "terms", "show", "bajar", "keys", "cmp", "recap")}
    for k in ("sina", "takror"):
        d = dict(m[k]); d["from"] = d.pop("from_"); c[k] = d
    c["init"] = m.get("init", {})
    c["link"] = "../%s.html#%s" % (m["mod"], m["t"])
    return c


def page(m, hd):
    fn = m["id"].replace(".", "-") + ".html"
    src = card_src(m["id"])
    srch = "".join('<a href="%s" target="_blank" rel="noopener noreferrer">%s</a>' % (esc(u), esc(re.sub(r"^https?://", "", u)[:60])) for u in src)
    title = "%s: amaliy dars" % m["title"]
    desc = "%s Soxta Word oynasida o'zingiz bosib o'rganing: ko'rsat, bajar, sinab ko'r." % m["goal"]
    cfg = json.dumps(conf(m), ensure_ascii=False).replace("</", "<\\/")
    return """<!doctype html><html lang="uz"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>%(title)s | Word darslik | Hakimov B.M.</title>
<meta name="description" content="%(desc)s">
<meta name="author" content="Hakimov Bahtiyorjon Muzaffar o'g'li">
<link rel="canonical" href="%(site)s/word/amaliy/%(fn)s">
<meta property="og:title" content="%(title)s"><meta property="og:description" content="%(desc)s"><meta property="og:url" content="%(site)s/word/amaliy/%(fn)s"><meta property="og:image" content="%(site)s/photo.jpg">
<script>try{var t=localStorage.getItem('eduhakimov.theme');document.documentElement.setAttribute('data-theme',(t==='light')?'light':'dark');var r=localStorage.getItem('eduhakimov.rang');if(r)document.documentElement.setAttribute('data-rang',r)}catch(e){}</script>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&family=Unbounded:wght@600;700;800&family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,800&display=swap"><link rel="stylesheet" href="../../dizayn.css"><link rel="stylesheet" href="../word.css?v=7"><link rel="stylesheet" href="sim.css?v=%(v)s">
</head><body>
%(hd)s
<main class="w">
<nav class='bk'><a href='./'>← Amaliy darslar</a><a href='../%(mod)s.html#%(t)s'>Matnli variant</a><a href='../'>Word darslik</a></nav><span class='tag'>%(tag)s · Amaliy dars</span><h1>%(h1)s</h1><p class='lead'>%(goal)s</p>
<section class="am" id="am"><noscript><p>Bu dars JavaScript bilan ishlaydi. Matnli variant: <a href="../%(mod)s.html#%(t)s">shu yerda</a>.</p></noscript></section>
<p class="srcl">Manba: %(srch)s</p>
</main>
<script type="application/json" id="cfg">%(cfg)s</script>
<script src="../../i18n.js"></script><script src="../../mavzu.js"></script><script src="sim.js?v=%(v)s"></script><script>WordSim.start(document.getElementById('am'),JSON.parse(document.getElementById('cfg').textContent))</script>
</body></html>""" % dict(title=esc(title), desc=esc(desc), site=SITE, fn=fn, v=V, hd=hd, mod=m["mod"], t=m["t"], tag=esc(m["tag"]),
                         h1=esc(m["title"]), goal=esc(m["goal"]), srch=srch or "Microsoft Support", cfg=cfg)


def index(hd):
    items = "".join(
        "<a class='ci' href='%s.html'><b>%s</b><span>%s</span><em>%s</em></a>" % (m["id"].replace(".", "-"), esc(m["title"]), esc(m["goal"]), esc(m["tag"]))
        for m in MAVZULAR)
    return """<!doctype html><html lang="uz"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Amaliy darslar | Word darslik | Hakimov B.M.</title>
<meta name="description" content="Soxta Word oynasida o'zingiz bosib bajaradigan darslar: ko'rsat, bajar, sinab ko'r, takrorla.">
<link rel="canonical" href="%(site)s/word/amaliy/">
<script>try{var t=localStorage.getItem('eduhakimov.theme');document.documentElement.setAttribute('data-theme',(t==='light')?'light':'dark');var r=localStorage.getItem('eduhakimov.rang');if(r)document.documentElement.setAttribute('data-rang',r)}catch(e){}</script>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&family=Unbounded:wght@600;700;800&family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,800&display=swap"><link rel="stylesheet" href="../../dizayn.css"><link rel="stylesheet" href="../word.css?v=7"><link rel="stylesheet" href="sim.css?v=%(v)s">
</head><body>
%(hd)s
<main class="w">
<nav class='bk'><a href='../'>← Word darslik</a><a href='../../'>Bosh sahifa</a></nav><span class='tag'>Amaliy darslar</span><h1>Bosib o'rganing</h1>
<p class='lead'>Har darsda soxta Word oynasi: avval ko'rasiz, keyin o'zingiz bajarasiz, so'ng yordamsiz sinaysiz.</p>
<div class="cl">%(items)s</div>
</main>
<script src="../../i18n.js"></script><script src="../../mavzu.js"></script>
</body></html>""" % dict(site=SITE, v=V, hd=hd, items=items)


def patch_modules():
    """Modul kartochkalariga «Amalda bajar» tugmasi (qayta ishga tushirishga chidamli)."""
    n = 0
    for mod in sorted(set(m["mod"] for m in MAVZULAR)):
        p0 = os.path.join(WORD, mod + ".html")
        t0 = io.open(p0, encoding="utf-8").read()
        io.open(p0, "w", encoding="utf-8", newline=chr(10)).write(re.sub(r"<a class=['\"]amb['\"][^>]*>.*?</a>", "", t0))
    for m in MAVZULAR:
        p = os.path.join(WORD, m["mod"] + ".html")
        s = io.open(p, encoding="utf-8").read()
        btn = "<a class='amb' href='amaliy/%s.html'>Amalda bajaring: simulyator ›</a>" % m["id"].replace(".", "-")
        pat = re.compile(r'(data-id="%s".*?<div class="tbd">)' % re.escape(m["id"]), re.S)
        if btn in s:
            n += 1; continue
        s2, k = pat.subn(lambda mm: mm.group(1) + btn, s, count=1)
        if k:
            io.open(p, "w", encoding="utf-8", newline="\n").write(s2); n += 1
    return n


def main():
    os.makedirs(OUT, exist_ok=True)
    hd = head_footer()
    for m in MAVZULAR:
        io.open(os.path.join(OUT, m["id"].replace(".", "-") + ".html"), "w", encoding="utf-8", newline="\n").write(page(m, hd))
    io.open(os.path.join(OUT, "index.html"), "w", encoding="utf-8", newline="\n").write(index(hd))
    print("amaliy: %d dars, modul tugmalari: %d" % (len(MAVZULAR), patch_modules()))


if __name__ == "__main__":
    main()
