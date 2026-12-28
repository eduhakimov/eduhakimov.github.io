# -*- coding: utf-8 -*-
"""Lingvix Vocabulary: og'ir ma'lumotni index.html dan alohida fayllarga ajratadi.

index.html da faqat yengil ro'yxat qoladi (kitob, qism, test nomi, savollar soni). Qolgani
lingvix-vocabulary/malumot/ da turadi va kerak bo'lganda yuklanadi:
  <kitob>.json              testlarning savollari, so'z ro'yxati va matnlari (kitob ochilganda)
  lugat.json                lexdata: transkripsiya, sinonim, misol
  til-ru|en|zh.json         tarjimalar, faqat shu til tanlanganda
Manzil oxiridagi ?v= fayl mazmunidan olinadi: o'zgarmagan fayl qayta yuklanmaydi.

Boshqa skriptlar uchun:
  yigilgan()  -> eski ko'rinishdagi bitta to'liq HTML matni (testdata, lexdata, rudata, endata, zhdata bloklari bilan)
  bloklar()   -> shu beshta blok, JSON holida
  yoz(html)   -> to'liq HTML ni bo'laklarga ajratib, diskka yozadi

  python -X utf8 _manba/vocabulary_bolish.py          bo'laklash (qayta ishlatish xavfsiz)
  python -X utf8 _manba/vocabulary_bolish.py --yig F  to'liq HTML ni F fayliga yozish
"""
import hashlib, io, json, os, re, sys

ILOVA = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "lingvix-vocabulary")
SAHIFA = os.path.join(ILOVA, "index.html")
JOY = os.path.join(ILOVA, "malumot")
OGIR = ("questions", "glossary", "passages")
IDS = ("testdata", "lexdata", "rudata", "endata", "zhdata")


def ich(s, i):
    m = re.search(r'<script id="%s" type="application/json">(.*?)</script>' % i, s, re.S)
    return m and (m.span(1), m[1])


def oqi():
    return io.open(SAHIFA, encoding="utf-8", newline="").read()


def matn(d):
    return json.dumps(d, ensure_ascii=False, separators=(",", ":"))


def fayl_nomi(kitob):
    return re.sub(r"[^a-z0-9]+", "-", re.sub(r"[ʻʼ‘’'`]", "", kitob.lower())).strip("-")


def bloklar(s=None):
    s = s or oqi()
    m = ich(s, "malumot")
    if not m:
        return {i: json.loads(ich(s, i)[1]) for i in IDS}
    M = json.loads(m[1])
    ol = lambda u: json.load(io.open(os.path.join(ILOVA, u.split("?")[0]), encoding="utf-8"))
    kitob = {b: iter(ol(u)) for b, u in M["kitob"].items()}
    T = []
    for t in json.loads(ich(s, "testdata")[1]):
        g = next(kitob[t["book"]])
        assert g["label"] == t["label"], t["label"]
        n = t["questions"]
        t = {k: (g[k] if k in OGIR else v) for k, v in t.items()}      # kalitlar tartibi ham asl holida qoladi
        assert len(t["questions"]) == n
        T.append(t)
    D = {"testdata": T, "lexdata": ol(M["lugat"])}
    for l, u in M["til"].items():
        D[l + "data"] = ol(u)
        D[l + "data"].pop("q", None)
    return D


def yigilgan():
    s = oqi()
    m = ich(s, "malumot")
    if not m:
        return s
    D = bloklar(s)
    qism = "\n".join('<script id="%s" type="application/json">%s</script>' % (i, matn(D[i]).replace("</", "<\\/")) for i in IDS)
    a = s.index('<script id="malumot"')
    e = s.index("</script>", s.index('<script id="testdata"')) + 9
    return s[:a] + qism + s[e:]


def yoz(s):
    if ich(s, "malumot"):
        print("allaqachon ajratilgan"); return
    D = {i: json.loads(ich(s, i)[1]) for i in IDS}
    os.makedirs(JOY, exist_ok=True)
    yozilgan = set()

    def saqla(nom, d):
        t = matn(d)
        io.open(os.path.join(JOY, nom), "w", encoding="utf-8", newline="\n").write(t)
        yozilgan.add(nom)
        return "malumot/%s?v=%s" % (nom, hashlib.sha1(t.encode("utf-8")).hexdigest()[:8])

    kitob, yengil = {}, []
    for t in D["testdata"]:
        kitob.setdefault(t["book"], []).append({"part": t.get("part"), "label": t["label"], **{k: t[k] for k in OGIR if k in t}})
        yengil.append({k: (len(v) if k == "questions" else 0 if k in OGIR else v) for k, v in t.items()})
    assert len({fayl_nomi(b) for b in kitob}) == len(kitob)
    # ustoz bergan ruscha ma'nolar savolning o'zida turadi: savollar yuklanmasa ham lug'atda ko'rinsin
    qr = [[q["en"], q["uz"], q["ru"]] for t in D["testdata"] for q in t["questions"] if q.get("ru") and q.get("en") and q.get("uz")]
    M = {"kitob": {b: saqla(fayl_nomi(b) + ".json", v) for b, v in kitob.items()},
         "lugat": saqla("lugat.json", D["lexdata"]),
         "til": {l: saqla("til-%s.json" % l, dict(D[l + "data"], q=qr) if l == "ru" else D[l + "data"]) for l in ("ru", "en", "zh")}}
    for f in os.listdir(JOY):
        if f not in yozilgan:
            os.remove(os.path.join(JOY, f))
    a = s.index('<script id="testdata"')
    e = s.index("</script>", s.index('<script id="zhdata"')) + 9
    s = s[:a] + '<script id="malumot" type="application/json">%s</script>\n<script id="testdata" type="application/json">%s</script>' % (
        matn(M).replace("</", "<\\/"), matn(yengil).replace("</", "<\\/")) + s[e:]
    io.open(SAHIFA, "w", encoding="utf-8", newline="").write(s)
    print("index.html", len(s.encode("utf-8")) // 1024, "KB;", len(yengil), "test,", len(kitob), "kitob,", len(yozilgan), "fayl")


if __name__ == "__main__":
    if "--yig" in sys.argv:
        io.open(sys.argv[sys.argv.index("--yig") + 1], "w", encoding="utf-8", newline="").write(yigilgan())
    else:
        yoz(oqi())
