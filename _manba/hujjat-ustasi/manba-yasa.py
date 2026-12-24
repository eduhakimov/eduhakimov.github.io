# -*- coding: utf-8 -*-
"""Hujjat ustasi manbalari: lex.uz dagi AMALDAGI matnni oladi, har modda yoki band borligini va bekor bo'lmaganini tekshiradi,
aniq havolasi va oxirgi tahrir sanasi bilan hujjat-ustasi/manba.js ni yozadi.
python _manba/hujjat-ustasi/manba-yasa.py <kesh papkasi>   (kesh bo'sh bo'lsa, qaytadan yuklab oladi)
Qonun o'zgarsa: keshni bo'shatib qayta ishga tushiring. Modda matni o'zgargan bo'lsa, izohni ham o'qib tekshiring."""
import sys, re, html, json, hashlib, pathlib, datetime, subprocess
sys.stdout.reconfigure(encoding="utf-8")
KESH = pathlib.Path(sys.argv[1]); KESH.mkdir(parents=True, exist_ok=True); BU = pathlib.Path(__file__).resolve().parent
CHIQ = BU.parents[1] / "hujjat-ustasi" / "manba.js"; IZ = BU / "manba-iz.json"
# kalit: (lex.uz raqami, nomi, rekviziti, "m" modda yoki "b" band)
HUJJAT = {
 "murojaat": (3336169, "\"Jismoniy va yuridik shaxslarning murojaatlari to'g'risida\"gi Qonun", "O'RQ-445, 11.09.2017", "m"),
 "mehnat": (6257288, "Mehnat kodeksi", "O'RQ-798, 28.10.2022", "m"),
 "fk1": (111189, "Fuqarolik kodeksi, birinchi qism", "21.12.1995", "m"),
 "fk2": (180552, "Fuqarolik kodeksi, ikkinchi qism", "29.08.1996", "m"),
 "fpk": (3517337, "Fuqarolik protsessual kodeksi", "22.01.2018", "m"),
 "oila": (104720, "Oila kodeksi", "30.04.1998", "m"),
 "jpk": (111460, "Jinoyat-protsessual kodeksi", "22.09.1994", "m"),
 "iste": (4704, "\"Iste'molchilarning huquqlarini himoya qilish to'g'risida\"gi Qonun", "221-I, 26.04.1996", "m"),
 "vm140": (863120, "Ish yuritish bo'yicha namunaviy yo'riqnoma", "Vazirlar Mahkamasi, 140-son, 29.03.1999", "b"),
 "oliy": (8117474, "Oliy ta'lim to'g'risidagi nizom", "ro'yxat raqami 3807, 03.04.2026", "b"),
 "tiklash": (7726569, "O'qishni ko'chirish, qayta tiklash va chetlashtirish nizomi", "Vazirlar Mahkamasi, 578-son, 13.09.2025", "b"),
 "akad": (5443081, "Talabalarga akademik ta'til berish nizomi", "Vazirlar Mahkamasi, 344-son, 03.06.2021", "b"),
 "kontr": (2137212, "To'lov-kontrakt asosida o'qitish nizomi", "ro'yxat raqami 2431, 26.02.2013", "b"),
 "fhdy": (6638940, "Fuqarolik holati dalolatnomalarini qayd etish qoidalari", "Vazirlar Mahkamasi, 550-son, 20.10.2023", "b"),
 "pasport": (4162591, "Xorijga chiqish pasporti to'g'risidagi nizom", "Prezident qarori, PQ-4079, 26.12.2018", "b"),
 "oak": (2622518, "Dissertatsiyani rasmiylashtirish qoidalari", "OAK, ro'yxat raqami 2665", "b"),
}
# "kalit:raqam": (tekshirish uchun shu moddada bo'lishi shart so'z, sahifadagi izoh)
N = {
 "murojaat:3": ("ariza", "Ariza, taklif va shikoyatning farqi."),
 "murojaat:6": ("yashash joyi", "Murojaatda ism, yashash joyi, kimga yozilgani, mohiyati va imzo bo'lishi shart."),
 "murojaat:28": ("oʻn besh kun", "Ariza va shikoyat 15 kunda, qo'shimcha o'rganish kerak bo'lsa, bir oygacha ko'riladi."),
 "murojaat:29": ("Anonim", "Ismi yoki imzosi yo'q murojaat ko'rib chiqilmaydi."),
 "mehnat:117": ("uch", "Ish bilan bog'liq hujjatlar yozma arizadan keyin uch ish kunida beriladi."),
 "mehnat:124": ("pasport", "Ishga kirishda qaysi hujjatlar so'ralishi."),
 "mehnat:140": ("oʻtkaz", "Boshqa ishga o'tkazish tartibi."),
 "mehnat:160": ("oʻn toʻrt kalendar", "Xodim ishdan ketishini 14 kalendar kun oldin yozma bildiradi."),
 "mehnat:217": ("yigirma bir", "Yillik ta'til kamida 21 kalendar kun."),
 "mehnat:241": ("uch oy", "Ish haqi saqlanmaydigan ta'til: kelishuv bilan, bir yilda jami uch oygacha."),
 "mehnat:242": ("ish haqi saqlanmaydigan", "Kimlarga ish haqi saqlanmaydigan ta'til albatta berilishi."),
 "mehnat:405": ("ikki yosh", "Bola ikki yoshgacha nafaqa bilan, uch yoshgacha ish haqisiz ta'til."),
 "mehnat:560": ("uch oy", "Ishga tiklash uchun sudga uch oy ichida murojaat qilinadi."),
 "mehnat:561": ("avvalgi ishiga", "Noqonuniy bo'shatilgan xodim ishiga tiklanadi va ish haqi undiriladi."),
 "fk1:108": ("yozma", "Qaysi bitimlar yozma tuzilishi shart."),
 "fk1:109": ("guvohlar", "Yozma hujjat bo'lmasa, guvoh bilan isbotlab bo'lmaydi."),
 "fk1:134": ("Ishonchnoma", "Ishonchnoma nima va qanday beriladi."),
 "fk1:139": ("uch yil", "Muddati ko'pi bilan uch yil, sanasiz ishonchnoma haqiqiy emas."),
 "fk2:386": ("oldi-sotdi", "Oldi-sotdi shartnomasi va uning shakli."),
 "fk2:502": ("hadya", "Hadya shartnomasi: buyum tekinga beriladi."),
 "fk2:504": ("yozma", "Hadya shartnomasining shakli."),
 "fk2:600": ("Uy-joy", "Uy-joy ijarasi shartnomasi nima."),
 "fk2:603": ("hisob", "Ijara yozma tuziladi va soliq organida hisobga qo'yiladi."),
 "fk2:612": ("besh yil", "Ijara muddati besh yildan oshmaydi."),
 "fk2:615": ("uch oy", "Ijarachi uch oy oldin yozma ogohlantirib, shartnomani bekor qiladi."),
 "fk2:631": ("Pudrat", "Pudrat: usta ishni bajaradi, buyurtmachi qabul qilib haq to'laydi."),
 "fk2:732": ("Qarz", "Qarz shartnomasi nima."),
 "fk2:733": ("tilxat", "Tilxat qarz berilganini tasdiqlaydi."),
 "fk2:735": ("oʻttiz kun", "Muddati yozilmagan qarz talabdan keyin 30 kunda qaytariladi."),
 "fk2:736": ("foiz", "Qarz kechiksa, foiz to'lanadi."),
 "fk2:1124": ("yozma", "Vasiyatnoma yozma, joyi va vaqti ko'rsatilgan bo'ladi."),
 "fk2:1125": ("notarial", "Vasiyatnomani notarius tasdiqlaydi."),
 "fk2:1145": ("meros ochilgan vaqtdan", "Merosxo'r merosni olish huquqiga meros ochilgan kundan ega bo'ladi."),
 "fk2:1146": ("olti oy", "Guvohnoma olti oydan keyin beriladi."),
 "fk2:1147": ("voz kech", "Merosdan voz kechish bekor qilinmaydi va qaytarib olinmaydi."),
 "fpk:33": ("doimiy yashab", "Da'vo javobgar yashaydigan joydagi sudga beriladi."),
 "fpk:34": ("aliment", "Aliment da'vosini o'z yashash joyingizdagi sudga ham berish mumkin."),
 "fpk:171": ("sud buyrugʻi", "Qaysi talablar bo'yicha sud buyrug'i beriladi."),
 "fpk:172": ("undiruvchi", "Sud buyrug'i haqidagi arizada nimalar yozilishi."),
 "fpk:189": ("daʼvogar", "Da'vo arizasida nimalar yozilishi."),
 "fpk:190": ("nusxa", "Arizaga qancha nusxa qo'shilishi."),
 "fpk:223": ("keyinga qoldir", "Sud majlisini keyinga qoldirish asoslari."),
 "oila:24": ("rozili", "Umumiy mulkni sotish ikkinchi er yoki xotinning roziligi bilan bo'ladi."),
 "oila:38": ("nikoh", "Nikohdan ajratish asoslari."),
 "oila:40": ("sud", "Ajratish ishi sudda qanday ko'rilishi."),
 "oila:42": ("fuqarolik holati", "Qachon sudsiz, FHDY organida ajralish mumkinligi."),
 "oila:99": ("toʻrtdan bir", "Aliment miqdori: bir bola uchun 1/4, ikki bola uchun 1/3, uch va undan ko'pga yarmi."),
 "oila:136": ("murojaat", "Aliment sudga murojaat qilingan kundan undiriladi."),
 "jpk:322": ("ariza", "Jinoyat haqida ariza qanday qabul qilinadi."),
 "jpk:324": ("yolgʻon", "Bila turib yolg'on xabar berganlik uchun javobgarlik."),
 "iste:13": ("nuqson", "Nuqsonli tovar bo'yicha xaridor nimalarni talab qila oladi."),
 "iste:14": ("yetti", "Almashtirish yetti kunda, tekshirish kerak bo'lsa, 20 kunda."),
 "iste:18": ("oʻn kun", "Mos kelmagan nooziq-ovqat tovari o'n kun ichida almashtiriladi."),
 "vm140:8": ("turi", "Hujjatda uning turi yoziladi: buyruq, bayonnoma, ma'lumotnoma."),
 "vm140:9": ("sarlavha", "Hujjatda mazmunini bildiruvchi qisqa sarlavha bo'ladi."),
 "vm140:10": ("Bayonnoma", "Matn asos va qarordan iborat, bayonnoma uchinchi shaxsda yoziladi."),
 "vm140:14": ("Ilova", "Ilova borligi va varaqlar soni qanday yozilishi."),
 "vm140:16": ("sana", "Sana qanday yozilishi."),
 "vm140:17": ("lavozimi", "Imzo: lavozim, imzo, ism bosh harflari va familiya."),
 "vm140:20": ("TASDIQLAYMAN", "Tasdiqlanadigan hujjatlar qanday rasmiylashtirilishi."),
 "vm140:21": ("muhr", "Qaysi imzolar muhr bilan tasdiqlanishi."),
 "oliy:23": ("kurs ishi", "Universitetdagi ish turlari: mustaqil ish, kurs ishi, bitiruv ishi."),
 "oliy:39": ("akademik taʼtil", "Akademik ta'til 344-son qaror bo'yicha beriladi."),
 "oliy:42": ("18 soat", "18 soat dars qoldirgan talaba ogohlantiriladi, 30 soatda qat'iy ogohlantiriladi."),
 "tiklash:42": ("15-iyuldan", "Qayta tiklash arizasi yilda ikki marta qabul qilinadi."),
 "tiklash:43": ("transkript", "Arizaga reyting daftarchasi, akademik ma'lumotnoma yoki transkript qo'shiladi."),
 "akad:2": ("harbiy xizmat", "Akademik ta'til faqat shu asoslar bo'yicha beriladi."),
 "akad:6": ("ariza", "Ariza rektor nomiga yoziladi."),
 "akad:7": ("ilova qilinadi", "Arizaga qaysi hujjatlar qo'shilishi."),
 "akad:10": ("bir haftalik", "Ariza bir haftada ko'rib chiqiladi."),
 "kontr:20": ("25 foiz", "Kontraktni bo'lib to'lash mumkin, birinchi to'lov kamida 25 foiz."),
 "kontr:22": ("1-martgacha", "To'lov muddatlari va ularni rektor uzaytirishi mumkinligi."),
 "fhdy:180": ("takroriy guvohnoma", "Takroriy guvohnoma ariza bo'yicha beriladi, my.gov.uz orqali ham."),
 "fhdy:181": ("Tugʻilganlik haqida takroriy", "Takroriy guvohnoma kimlarga berilishi."),
 "pasport:*rozi": ("15 yoshdan 18 yoshgacha", "15-18 yoshli bola yolg'iz chiqishi uchun ota-ona roziligi notarial tasdiqlanadi."),
 "oak:19": ("", "Dissertatsiyada sarlavha va bandlar qanday joylashishi. Referatda odat bo'yicha qo'llanadi."),
}
def ol(k, n):
    p = KESH / (k + ".html")
    if not p.exists(): subprocess.run(["curl", "-sL", "-m", "90", "-A", "Mozilla/5.0", "https://lex.uz/docs/-%d" % n, "-o", str(p)], check=True)
    return p.read_text(encoding="utf-8", errors="ignore")
def matn(s): return re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]*>", " ", s))).strip()
AXLAT = re.compile(r"(?i)taklif yuborish|таклиф юбориш|OKOZ|TSZ|LexUZ sharhi|qarang\)")
eski = json.loads(IZ.read_text(encoding="utf-8")) if IZ.exists() else {}; iz = {}; xato = []; chiq = {}; bugun = datetime.date.today()
for k, (n, nom, rek, tur) in HUJJAT.items():
    h = ol(k, n); bosh = matn(h[:400000])[:6000]
    E = [(int(m.group(3)), int(m.group(2)), int(m.group(1))) for m in re.finditer(r"\b(\d\d)\.(\d\d)\.((?:19|20)\d\d)\b", bosh)]
    E = sorted({datetime.date(*e) for e in E if e[1] <= 12}); t = max(e for e in E if e <= bugun)
    if re.search(r"(?i)hujjat (?:oʻz )?kuchini yoʻqotgan|Акт утратил", bosh): xato.append(k + ": hujjat bekor bo'lgan")
    P = [(m.group(1), matn(m.group(2))) for m in re.finditer(r'(?s)<div[^>]*\bid="(-?\d+)"[^>]*>(.*?)</div>', h)]
    P = [(i, x) for i, x in P if x and not AXLAT.search(x)]
    modda = {}
    for r, (soz, izoh) in N.items():
        kk, raqam = r.split(":")
        if kk != k: continue
        if raqam.startswith("*"): J = [j for j, (i, x) in enumerate(P) if soz in x]; belgi = ""
        else:
            q = re.compile(r"^%s\s*-\s*modda\b" % raqam if tur == "m" else r"^%s\.\s" % raqam); J = [j for j, (i, x) in enumerate(P) if q.match(x)]
        eng = None
        for j in J:   # sarlavha mundarijada ham bor: matni bilan kelgani olinadi
            kei = re.compile(r"^\d+(?:\s*-\s*\d+)?\s*-\s*modda\b" if tur == "m" else r"^\d+(?:-\d+)?\.\s"); T = [P[j][1]]
            if not raqam.startswith("*"):
                for i, x in P[j + 1:]:
                    if kei.match(x): break
                    T.append(x)
            T = " ".join(T)
            if soz.lower() in T.lower() and (eng is None or len(T) > len(eng[1])): eng = (P[j][0], T)
        if not eng: xato.append("%s: topilmadi yoki '%s' so'zi yo'q (%d nomzod)" % (r, soz, len(J))); continue
        if re.search(r"kuchini yoʻqotgan", eng[1][:260]): xato.append(r + ": modda bekor bo'lgan")
        iz[r] = hashlib.sha1(eng[1].encode()).hexdigest()[:12]
        if r in eski and eski[r] != iz[r]: print("DIQQAT", r, "matni o'zgargan, izohni qayta o'qing")
        modda[raqam.replace("*rozi", "")] = [eng[0], izoh]
    chiq[k] = {"nom": nom, "rek": rek, "url": "https://lex.uz/docs/-%d" % n, "tahrir": t.isoformat(), "tur": "modda" if tur == "m" else "band", "q": modda}
    print("%-9s tahrir %s, %d ta %s" % (k, t, len(modda), chiq[k]["tur"]))
if xato: print("\n".join(["XATO"] + xato)); sys.exit(1)
IZ.write_text(json.dumps(iz, indent=0), encoding="utf-8")
CHIQ.write_text("/* Yasalgan fayl: _manba/hujjat-ustasi/manba-yasa.py. Qo'lda o'zgartirmang. Raqam: [lex.uz dagi joyi, izoh] */\n(function (G) {\n  G.HU = G.HU || {};\n  G.HU.MANBA_KUN = '%s';\n  G.HU.MANBA = %s;\n})(typeof globalThis !== 'undefined' ? globalThis : window);\n" % (bugun, json.dumps(chiq, ensure_ascii=False, indent=1)), encoding="utf-8", newline="\n")
print("yozildi:", len(N), "manba joyi")
