# -*- coding: utf-8 -*-
"""Hujjat ustasi sinovi (SXEMA.md, 9-bo'lim, 1-5).
python _manba/hujjat-ustasi/sinov.py <papka>          # fayl tuzilishi
python _manba/hujjat-ustasi/sinov.py <papka> --word   # + haqiqiy Word: ochish, moslik, bet soni, PDF
Word ishlab turgan bo'lsa sinov boshlanmaydi: foydalanuvchining oynasiga tegilmaydi."""
import sys, os, json, re, subprocess, zipfile
import xml.dom.minidom as X
from docx import Document
from docx.shared import Cm
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import importlib
olcham_tekshir = importlib.import_module("olcham-tekshir")
sys.stdout.reconfigure(encoding="utf-8")
BU = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.abspath(sys.argv[1])
xato = []


def bor(shart, f, nima):
    if not shart:
        xato.append("%s: %s" % (f, nima))


subprocess.run(["node", os.path.join(BU, "namuna-yasa.js"), OUT], check=True)
R = json.load(open(os.path.join(OUT, "royxat.json"), encoding="utf-8"))
for r in R:
    f = r["f"]; p = os.path.join(OUT, f)
    z = zipfile.ZipFile(p); bor(z.testzip() is None, f, "ZIP buzuq")
    for n in z.namelist():
        X.parseString(z.read(n))
    bor(b'w:name="compatibilityMode"' in z.read("word/settings.xml"), f, "moslik yo'q")
    d = Document(p); s = d.sections[-1]
    for nom, q in (("top_margin", 2), ("bottom_margin", 2), ("left_margin", 3), ("right_margin", 1.5)):
        r["sahifa"] or bor(abs(getattr(s, nom) - Cm(q)) < 2000, f, nom)
    (r["sahifa"] or {}).get("yotiq") or bor(abs(s.page_width - Cm(21)) < 2000 and abs(s.page_height - Cm(29.7)) < 2000, f, "A4 emas")
    doc = z.read("word/document.xml").decode("utf-8")
    for ab in re.findall(r"<w:p>.*?</w:p>", doc, re.S):
        t = "".join(re.findall(r"<w:t[ >][^<]*", ab))
        bor("<w:t" in ab or "<w:tab/>" in ab or '"Oxiri"' in ab or '"KOx"' in ab or '<w:drawing>' in ab or '"Katak' in ab or '"Jad' in ab or '"Kichik' in ab or '"Orta"' in ab, f, "bo'sh abzas")   # imzo chizig'i: faqat tab
        bor('<w:pStyle w:val="' in ab, f, "uslubsiz abzas")
        ichki = re.sub(r"<w:sectPr>.*?</w:sectPr>", "", ab)
        bor(not re.search(r"<w:(jc|ind|spacing|sz|b)[ /]", ichki), f, "qo'lda berilgan format")
    idlar = {st.style_id for st in d.styles}
    bor(set(re.findall(r'<w:pStyle w:val="(\w+)"', doc)) <= idlar, f, "noma'lum uslub")
    for m in r["matn"]:
        bor(not re.search(r"  |undefined|null|NaN|\[object", m), f, "yomon matn: " + m[:80])
        bor(r["holat"] == "yomon" or not re.search(r"[a-z]['`]", m), f, "tutuq belgisi: " + m[:80])
xato += olcham_tekshir.tekshir([os.path.join(OUT, r["f"]) for r in R if not r["sahifa"]])
print("tuzilish:", len(R), "fayl,", len(xato), "xato")

if "--word" in sys.argv:
    if "WINWORD" in subprocess.run(["tasklist"], capture_output=True, text=True, errors="ignore").stdout.upper():
        sys.exit("Word ochiq turibdi: sinov to'xtatildi, avval uni foydalanuvchi yopsin.")
    import win32com.client as w32
    w = w32.DispatchEx("Word.Application")
    try:
        w.Visible = False; w.DisplayAlerts = 0
        print("Word", w.Version)
        for r in R:
            p = os.path.join(OUT, r["f"])
            try:   # OpenAndRepair=False: buzuq fayl tuzatilmaydi, xato beradi
                d = w.Documents.Open(p, ConfirmConversions=False, ReadOnly=True, AddToRecentFiles=False, OpenAndRepair=False)
            except Exception as e:
                bor(False, r["f"], "Word ochmadi: %s" % e); continue
            n = d.ComputeStatistics(2); r["word"] = n
            bor(d.CompatibilityMode == 15, r["f"], "moslik %s" % d.CompatibilityMode)
            bor(r["holat"] == "yomon" or not r["bet"] or n == r["bet"], r["f"], "bet %s, kutilgan %s" % (n, r["bet"]))
            if d.TablesOfContents.Count:
                olish = lambda: [q.Range.Text.strip().replace("\r", "") for q in d.TablesOfContents(1).Range.Paragraphs if q.Range.Text.strip()]
                d.ActiveWindow.View.Type = 3   # o'qish ko'rinishida Word bet raqamini yozmaydi
                a = olish(); d.TablesOfContents(1).Update(); b = olish()
                bor(a == b, r["f"], "mundarija yangilanganda o'zgardi:\n   %s\n   %s" % (a, b))
            d.ExportAsFixedFormat(p[:-5] + ".pdf", 17)
            print("  %-34s bet %s" % (r["f"], n)); d.Close(False)
    finally:
        w.Quit(False)
json.dump({r["f"]: r.get("word") for r in R}, open(os.path.join(OUT, "betlar.json"), "w"))   # brauzer.py dagi bet soni bilan solishtirish uchun
print("\n".join(xato) if xato else "HAMMASI TO'G'RI"); sys.exit(1 if xato else 0)
