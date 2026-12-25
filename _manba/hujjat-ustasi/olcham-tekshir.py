# -*- coding: utf-8 -*-
"""Word fayldagi sonlarni dissertatsiya jadvali bilan solishtiradi (1 pt = 20, 1 sm = 567).
python olcham-tekshir.py <papka>           # papkadagi hamma .docx
python olcham-tekshir.py <papka> --manba   # + jadvalning o'zini dissertatsiya fayli bilan (faqat o'qiydi)"""
import sys, os, re, glob, zipfile
from lxml import etree
W = "{http://schemas.openxmlformats.org/wordprocessingml/2006/main}"
VARAQ = {"w": 11907, "h": 16839, "top": 1134, "right": 850, "bottom": 1134, "left": 1701, "header": 720}
#               oldin keyin satr chap birinchi tekis  yarim-pt qalin kursiv yangi-bet
JADVAL = {
    "Matn":           (0, 0, 360, 0, 709, "both", 28, 0, 0, 0),
    "Izoh":           (0, 0, 360, 0, 709, "both", 28, 0, 0, 0),
    "Heading1":       (0, 240, 360, 0, 0, "center", 28, 1, 0, 1),
    "Band":           (0, 240, 360, 0, 0, "center", 28, 1, 0, 1),
    "Heading2":       (240, 120, 360, 0, 0, "center", 28, 1, 0, 0),
    "MundarijaNomi":  (0, 200, 240, 0, 0, "center", 28, 1, 0, 1),
    "TOC1":           (0, 40, 240, 0, 0, "both", 28, 1, 0, 0),
    "TOC2":           (0, 40, 240, 280, 0, "both", 28, 0, 0, 0),
    "Vazifa":         (0, 0, 360, 0, 709, "both", 28, 0, 0, 0),
    "AdabiyotGuruhi": (120, 0, 360, 0, 0, "center", 28, 1, 0, 0),
    "Royxat":         (0, 0, 360, 0, 709, "both", 28, 0, 0, 0),
    "JadvalRaqami":   (120, 0, 240, 0, 0, "right", 24, 0, 1, 0),
    "JadvalNomi":     (0, 80, 240, 0, 0, "center", 24, 1, 0, 0),
    "Rasm":           (120, 40, 240, 0, 0, "center", 28, 0, 0, 0),
    "RasmNomi":       (0, 160, 240, 0, 0, "center", 24, 1, 0, 0),
    "Formula":        (60, 60, 240, 0, 0, "left", 28, 0, 0, 0),
    "Kod":            (0, 0, 240, 360, 0, "left", 20, 0, 0, 0),
    "IlovaRaqami":    (0, 0, 240, 0, 0, "right", 28, 1, 1, 0),
    "IlovaNomi":      (0, 120, 240, 0, 0, "center", 28, 1, 0, 0),
    "FootnoteText":   (0, 0, 240, 0, 0, "both", 20, 0, 0, 0),
    "Footer":         (0, 0, 240, 0, 0, "center", 28, 0, 0, 0),
    "TitulTashkilot": (0, 240, 240, 0, 0, "center", 28, 1, 0, 0),
    "TitulKafedra":   (0, 800, 240, 0, 0, "center", 28, 1, 0, 0),
    "TitulMuallif":   (0, 480, 240, 0, 0, "center", 28, 1, 0, 0),
    "TitulMavzu":     (0, 480, 240, 0, 0, "center", 32, 1, 0, 0),
    "TitulFan":       (0, 120, 240, 0, 0, "center", 28, 0, 0, 0),
    "TitulTur":       (720, 1200, 240, 0, 0, "center", 32, 1, 0, 0),   # oldin: dissertatsiyadagi ikki bo'sh satr
    "TitulShaxsNomi": (0, 40, 240, 5000, 0, "left", 28, 1, 0, 0),
    "TitulShaxs":     (0, 400, 240, 5000, 0, "left", 28, 0, 0, 0),     # keyin: 40 va bitta bo'sh satr
    "TitulJoy":       (0, 0, 240, 0, 0, "center", 28, 1, 0, 0),
}
ARIZA = {   # foydalanuvchi tuzatgan ariza namunasi (2026-12-25): shu varaqda oraliq 1,15
    "Manzil": (0, 40, 276, 4535, 425, "both", 28, 0, 0, 0), "ArizaNomi": (480, 480, 276, 0, 0, "center", 28, 1, 0, 0),
    "Matn": (0, 0, 276, 0, 709, "both", 28, 0, 0, 0), "Izoh": (0, 0, 276, 0, 709, "both", 28, 0, 0, 0), "SanaImzo": (1200, 0, 276, 709, 0, "left", 28, 1, 0, 0),
}
# foydalanuvchining o'z hujjatlaridan (SXEMA.md, 6-bo'lim): 2026-12-25 qoidalari
JADVAL.update({
    "Nom":            (240, 240, 240, 0, 0, "center", 28, 1, 0, 0),
    "ImzoQ":          (480, 0, 240, 0, 0, "left", 28, 1, 0, 0),
    "KimBosh":        (0, 0, 360, 0, 709, "both", 28, 1, 0, 0),
    "Tugilgan":       (0, 160, 240, 0, 0, "right", 28, 1, 1, 0),
    "Nuqtali":        (0, 0, 360, 0, 709, "both", 28, 0, 0, 0),
    "MatnNomi":       (0, 0, 360, 0, 709, "both", 28, 1, 0, 0),
})
TAB = {"TOC1": [("right", 9345)], "TOC2": [("right", 9345)], "Royxat": [("left", 1134)], "Vazifa": [("left", 1134)], "Formula": [("center", 4677), ("right", 9354)]}
KEYIN = {"Heading1", "Band", "Heading2", "AdabiyotGuruhi", "JadvalRaqami", "JadvalNomi", "Rasm"}
NOM = ("oldin", "keyin", "satr", "chap", "birinchi", "tekis", "kegl", "qalin", "kursiv", "yangi bet")


def son(e, yol, at, d=0):
    x = e.find(yol) if e is not None else None
    v = x.get(W + at) if x is not None else None
    return d if v is None else (int(v) if v.lstrip("-").isdigit() else v)


def bor(e, teg):
    x = e.find(teg) if e is not None else None
    return int(x is not None and x.get(W + "val") not in ("0", "false"))


def olch(pp, rp):
    return (son(pp, W + "spacing", "before"), son(pp, W + "spacing", "after"), son(pp, W + "spacing", "line", 360), son(pp, W + "ind", "left"), son(pp, W + "ind", "firstLine"),
            son(pp, W + "jc", "val", "left"), son(rp, W + "sz", "val", 28), bor(rp, W + "b"), bor(rp, W + "i"), bor(pp, W + "pageBreakBefore"))


def tekshir(fayllar):
    x = []
    for p in fayllar:
        f = os.path.basename(p); z = zipfile.ZipFile(p); st = etree.fromstring(z.read("word/styles.xml")); doc = etree.fromstring(z.read("word/document.xml"))
        U = {s.get(W + "styleId"): s for s in st.findall(W + "style")}; ishlatilgan = {e.get(W + "val") for e in doc.iter(W + "pStyle")}
        ilmiy = "MundarijaNomi" in ishlatilgan
        n = olch(U["Normal"].find(W + "pPr"), None)
        if n[1:3] not in ((0, 360), (0, 276)): x.append("%s: Normal %s" % (f, n))
        for k, kut in (ARIZA if ishlatilgan & {'Manzil', 'ArizaNomi', 'ArizaNomiO'} else JADVAL).items():
            if k not in U:
                if ilmiy or k in ishlatilgan: x.append("%s: %s uslubi yo'q" % (f, k))
                continue
            pp = U[k].find(W + "pPr"); q = olch(pp, U[k].find(W + "rPr"))
            x += ["%s: %s %s = %s, jadvalda %s" % (f, k, NOM[i], a, b) for i, (a, b) in enumerate(zip(q, kut)) if a != b]
            tab = [(t.get(W + "val"), int(t.get(W + "pos"))) for t in pp.iter(W + "tab")]
            if k in TAB and tab != TAB[k]: x.append("%s: %s tab %s" % (f, k, tab))
            if k in KEYIN and not bor(pp, W + "keepNext"): x.append("%s: %s keepNext yo'q" % (f, k))
        for s in doc.iter(W + "sectPr"):
            g, m = s.find(W + "pgSz"), s.find(W + "pgMar")
            q = {k: int((g if k in "wh" else m).get(W + k)) for k in VARAQ}
            if q != VARAQ: x.append("%s: varaq %s" % (f, q))
    return x


DISS = r"D:\2. Universitet\2. Magistrlik dissertatsiyasi\MAGISTRLIK DISSERTATSIYASI\1 Dissertatsiya\Dissertatsiya Hakimov B v3.docx"
# jadvaldagi satr -> dissertatsiyadagi shu turdagi abzaslar (matn qolipi)
QOLIP = {"Heading2": r"^\d\.\d.?§", "AdabiyotGuruhi": r"^I\. ", "Royxat": r"^\d+\.\t", "JadvalRaqami": r"^\d\.\d\.\d.?jadval", "RasmNomi": r"^\d\.\d\.\d.?rasm",
         "TitulFan": r"^70610101", "TitulShaxsNomi": r"^Ilmiy rahbar:$", "MundarijaNomi": r"^MUNDARIJA$"}


def manba():
    z = zipfile.ZipFile(DISS); st = etree.fromstring(z.read("word/styles.xml")); doc = etree.fromstring(z.read("word/document.xml")); x = []
    U = {s.get(W + "styleId"): s for s in st.findall(W + "style")}
    def yigma(p):
        """uslub + abzas + birinchi matnli bo'lak"""
        pp, rp = etree.Element("p"), etree.Element("r")
        def qosh(ota, e):
            for c in (e if e is not None else []):
                eski = ota.find(c.tag)
                if eski is None: ota.append(etree.fromstring(etree.tostring(c)))
                else:
                    for k, v in c.attrib.items(): eski.set(k, v)
        ps = p.find(W + "pPr/" + W + "pStyle"); s = U.get(ps.get(W + "val") if ps is not None else "Normal")
        for u in ([U["Normal"], s] if s is not U["Normal"] else [s]): qosh(pp, u.find(W + "pPr")); qosh(rp, u.find(W + "rPr"))
        qosh(pp, p.find(W + "pPr")); r = [r for r in p.iter(W + "r") if r.find(W + "t") is not None]; qosh(rp, r[0].find(W + "rPr") if r else None)
        return olch(pp, rp)
    for k, q in QOLIP.items():
        n = 0; farq = {}
        for p in doc.iter(W + "p"):
            t = "".join("\t" if e.tag == W + "tab" else "-" if e.tag == W + "noBreakHyphen" else e.text or "" for e in p.iter(W + "t", W + "tab", W + "noBreakHyphen") if e.getparent().tag == W + "r")
            ps = p.find(W + "pPr/" + W + "pStyle")
            if k == "Heading2" and (ps is None or ps.get(W + "val") != k): continue
            if not re.match(q, t) or (ps is not None and ps.get(W + "val").startswith("TOC")): continue
            n += 1; a = yigma(p)
            for i in range(9):
                if a[i] != JADVAL[k][i] and not (k == "RasmNomi" and i == 7): farq[NOM[i]] = (a[i], JADVAL[k][i])
        print("  %-15s dissertatsiyada %3d ta, farq: %s" % (k, n, farq or "yo'q"))
        if not n or farq: x.append("manba %s: %s ta, %s" % (k, n, farq))
    return x


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    F = glob.glob(os.path.join(sys.argv[1], "**", "*.docx"), recursive=True); F = [f for f in F if "chekka-olcham" not in f]
    X = tekshir(F) + (manba() if "--manba" in sys.argv else [])
    print("\n".join(X[:40]) if X else "O'LCHAMLAR JADVALGA MOS: %d fayl" % len(F)); sys.exit(bool(X))
