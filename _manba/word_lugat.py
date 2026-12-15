# -*- coding: utf-8 -*-
"""Word darslik lug'ati: termin -> bitta jumla + vizual demo. word_v2.py ishlatadi.
Maydonlar: id, nom, re (matndagi shakllar), gap (1 jumla), region (maketda yonadigan joy), demo (lugat.js dagi kalit),
req (avval bilinishi kerak bo'lgan terminlar), oldin/keyin (qisqa real misol)."""

REGIONS = {  # maket qismlari (word_v2.wm() dagi data-r qiymatlari)
    "titlebar": "Sarlavha satri", "qat": "Tezkor kirish paneli", "tabs": "Yorliqlar qatori", "ribbon": "Lenta",
    "group": "Guruh", "btn": "Tugma", "navpane": "Chap panel", "sheet": "Hujjat varag'i", "rpane": "O'ng panel", "status": "Holat satri",
}

T = [
    dict(id="lenta", nom="Lenta", re=r"lenta[\w']*|ribbon", gap="Lenta — oyna tepasidagi buyruqlar paneli: tugmalar guruhlarga, guruhlar yorliqlarga yig'ilgan.", region="ribbon", demo="map", req=[]),
    dict(id="tab", nom="Yorliq (tab)", re=r"tab(?:i|ini|ida|dan|lar[\w']*)\b|yorliq(?:ni|ka|da)\s+tab", gap="Yorliq (tab) — lentaning tepadagi nomlari: File, Home, Insert… Biriga bossangiz, lenta o'zgaradi.", region="tabs", demo="map", req=["lenta"]),
    dict(id="guruh", nom="Guruh", re=r"guruh[\w']*|group\b", gap="Guruh — yorliq ichidagi bir mavzuli tugmalar to'plami; nomi pastida yozilgan (masalan Paragraph).", region="group", demo="map", req=["tab"]),
    dict(id="tugma", nom="Tugma", re=r"tugma(?!lar\b)[\w']*", gap="Tugma — lentadagi bitta buyruq. Bossangiz, buyruq belgilangan matnga qo'llanadi.", region="btn", demo="map", req=["guruh"]),
    dict(id="dialog", nom="Dialog oynasi", re=r"dialog[\w']*", gap="Dialog oynasi — guruh burchagidagi kichik strelka bosilganda ochiladigan to'liq sozlamalar oynasi.", region="group", demo="dialog", req=["guruh"]),
    dict(id="varaq", nom="Hujjat varag'i", re=r"varaq[\w']*|varag[\w']*", gap="Hujjat varag'i — oynaning o'rtasidagi oq maydon: matn shu yerga yoziladi va chop etiladi.", region="sheet", demo="map", req=[]),
    dict(id="panel", nom="Panel", re=r"panel[\w']*", gap="Panel — varaqning chap yoki o'ng tomonida ochiladigan yordamchi oyna (Navigation, Styles va h.k.).", region="navpane", demo="map", req=["varaq"]),
    dict(id="holat", nom="Holat satri", re=r"holat satri[\w']*|status bar", gap="Holat satri — oynaning eng pastidagi chiziq: sahifa soni, so'zlar soni, masshtab shu yerda.", region="status", demo="map", req=["varaq"]),
    dict(id="qat", nom="Tezkor kirish paneli", re=r"quick access[\w' ]*toolbar|tezkor kirish[\w' ]*", gap="Tezkor kirish paneli — sarlavha yonidagi kichik tugmalar qatori (Saqlash, Bekor qilish).", region="qat", demo="map", req=["tugma"]),
    dict(id="hoshiya", nom="Hoshiya (margin)", re=r"hoshiya[\w']*|margin[\w']*", gap="Hoshiya — varaq chetidan matngacha bo'lgan bo'sh joy.", region="sheet", demo="margin", req=["varaq"], oldin="Matn varaq chetiga tegib turadi", keyin="Chetda 2,5 sm bo'sh joy"),
    dict(id="abzas", nom="Abzas", re=r"abzas[\w']*|paragraph\b", gap="Abzas — Enter bilan tugaydigan matn bo'lagi; ¶ belgisi uning oxirini ko'rsatadi.", region="sheet", demo="paragraph", req=["varaq"]),
    dict(id="qator", nom="Qator oralig'i", re=r"qator oralig[\w']*|line spacing", gap="Qator oralig'i — matn qatorlari orasidagi masofa.", region="sheet", demo="linespace", req=["abzas"]),
    dict(id="shrift", nom="Shrift", re=r"shrift[\w']*|font\b", gap="Shrift — harflar ko'rinishi: turi, o'lchami, qalin yoki kursiv.", region="sheet", demo="font", req=["abzas"]),
    dict(id="tekislash", nom="Tekislash", re=r"tekisla[\w']*|alignment|justify", gap="Tekislash — matn qatorlari chapga, o'rtaga, o'ngga yoki ikki chetga qarab turishi.", region="sheet", demo="align", req=["abzas"]),
    dict(id="chekinish", nom="Chekinish", re=r"chekinish[\w']*|indent[\w']*", gap="Chekinish — abzas (yoki birinchi qator) chetdan ichkariga surilishi.", region="sheet", demo="indent", req=["abzas", "hoshiya"]),
    dict(id="royxat", nom="Ro'yxat darajasi", re=r"ro'yxat darajas[\w']*|ko'p darajali|marker(?:li)?[\w']*|raqamli ro'yxat[\w']*|bullet[\w']*", gap="Ro'yxat darajasi — ro'yxat bandining qanchalik ichkarida turishi: asosiy band yoki uning ostidagi kichik band.", region="sheet", demo="list", req=["abzas", "chekinish"]),
    dict(id="uslub", nom="Uslub (style)", re=r"uslub[\w']*", gap="Uslub — shrift, o'lcham va oraliqning tayyor to'plami: bir bosish bilan butun abzasga qo'llanadi.", region="ribbon", demo="style", req=["abzas", "shrift"]),
    dict(id="kolontitul", nom="Kolontitul", re=r"kolontitul[\w']*|header(?:/footer)?\b|footer\b", gap="Kolontitul — har sahifaning tepa va pastki chetidagi takrorlanuvchi joy (nom, sana, sahifa raqami).", region="sheet", demo="header", req=["varaq", "hoshiya"]),
    dict(id="raqam", nom="Sahifa raqami", re=r"sahifa raqam[\w']*|page number[\w']*", gap="Sahifa raqami — kolontitulga qo'yiladigan va avtomatik o'zgaradigan sahifa tartib soni.", region="sheet", demo="pagenum", req=["kolontitul"]),
    dict(id="uzilish", nom="Sahifa va bo'lim uzilishi", re=r"bo'lim uzilish[\w']*|sahifa uzilish[\w']*|section break[\w']*|page break[\w']*", gap="Uzilish — matnni majburan yangi sahifaga yoki mustaqil bo'limga o'tkazadigan belgi.", region="sheet", demo="breaks", req=["varaq", "kolontitul"]),
    dict(id="maydon", nom="Maydon (field)", re=r"maydon[\w']*|field\b|fields\b", gap="Maydon — Word o'zi hisoblab yozadigan matn (sana, sahifa raqami, mundarija). Kodi {} ichida turadi.", region="sheet", demo="field", req=["varaq"]),
    dict(id="mundarija", nom="Mundarija", re=r"mundarija[\w']*|table of contents|\bTOC\b", gap="Mundarija — sarlavhalardan avtomatik yig'iladigan, sahifa raqamli ro'yxat.", region="sheet", demo="toc", req=["uslub", "maydon", "raqam"]),
    dict(id="jadval", nom="Jadval", re=r"jadval[\w']*|table\b", gap="Jadval — qator va ustunlardan iborat katakli to'r; har katakka alohida matn yoziladi.", region="sheet", demo="table", req=["varaq"]),
    dict(id="orash", nom="Matnni o'rash (wrap)", re=r"o'rash[\w']*|wrap[\w']*", gap="O'rash — rasm atrofida matn qanday oqishini belgilaydi: rasm ustida, yonida yoki ichida.", region="sheet", demo="wrap", req=["varaq"]),
    dict(id="snoska", nom="Snoska (footnote)", re=r"snoska[\w']*|footnote[\w']*|oxirgi izoh[\w']*|endnote[\w']*", gap="Snoska — matndagi raqam va sahifa pastidagi izoh: manba yoki tushuntirish uchun.", region="sheet", demo="footnote", req=["varaq"]),
    dict(id="kuzatish", nom="Ko'rib chiqish rejimi (Track Changes)", re=r"o'zgarishlarni kuzat[\w']*|track changes|kuzatish rejim[\w']*|ko'rib chiqish rejim[\w']*", gap="Ko'rib chiqish rejimi — har bir o'zgartirish ranglab ko'rsatiladi; keyin qabul yoki rad etiladi.", region="ribbon", demo="track", req=["abzas", "tab"]),
    dict(id="shablon", nom="Shablon", re=r"shablon[\w']*|template[\w']*", gap="Shablon — tayyor tuzilmali namuna: undan yangi hujjat ochsangiz, asl nusxa o'zgarmaydi.", region="sheet", demo="template", req=["varaq"]),
    dict(id="kontekst", nom="Kontekst menyu", re=r"kontekst menyu[\w']*|o'ng tugma[\w']*|right-click", gap="Kontekst menyu — obyektga sichqonchaning o'ng tugmasini bosganda chiqadigan tezkor buyruqlar ro'yxati.", region="sheet", demo="context", req=["tugma"]),
    dict(id="masshtab", nom="Masshtab (zoom)", re=r"masshtab[\w']*|zoom\b", gap="Masshtab — varaqni kattalashtirib yoki kichraytirib ko'rsatish; hujjatning o'zi o'zgarmaydi.", region="status", demo="zoom", req=["holat"]),
    dict(id="bufer", nom="Almashish buferi (Clipboard)", re=r"clipboard[\w']*|almashish bufer[\w']*|nusxa ko'chir[\w']*", gap="Bufer — nusxa olingan yoki kesilgan narsa vaqtincha turadigan joy; Paste bilan boshqa joyga qo'yiladi.", region="ribbon", demo="clipboard", req=["tugma"]),
]

BY_ID = {t["id"]: t for t in T}


def closure(ids):
    """Berilgan terminlar + ularning talablari, talab oldin keladigan tartibda."""
    out = []

    def add(i):
        if i in out:
            return
        for r in BY_ID[i]["req"]:
            add(r)
        out.append(i)
    for i in ids:
        add(i)
    return out
