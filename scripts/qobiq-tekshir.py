"""Sayt qobig'i tekshiruvi: har bir HTML sahifa umumiy qobiqni (mavzu.js, u eh-uy.js ni yuklaydi:
chap-pastdagi tugmalar, fasl foni, bosh sahifaga o'tish, ko'rinish sozlamalari, qidiruv, til) ulaganini tekshiradi.

Ishlatish (sayt papkasidan):
  python scripts/qobiq-tekshir.py          # faqat hisobot, yo'q bo'lsa 1 bilan chiqadi
  python scripts/qobiq-tekshir.py --tuzat  # yo'q sahifalarga i18n.js va mavzu.js ni </body> oldidan qo'shadi

Yangi sahifa yaratgandan keyin shuni ishga tushiring: shunda har bir sahifada qobiq avtomatik bo'ladi."""
import os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SKIP_DIRS = {".git", "_arxiv", "_manba", "node_modules", "scripts", "data", "i18n", "_libs"}
SKIP_FILES = {"offline.html", "404.html"}
# Word ichidagi tor yon panel (add-in): u yerga suzuvchi tugmalar mos kelmaydi
SKIP_PATHS = ("word/panel/", "yangi-yil/dasturxon/", "yangi-yil/oyin/", "yangi-yil/klub/", "yangi-yil/mafiya/", "zarhal-globus/", "sokin-klaviatura/", "kulolchilik/", "kochish/", "__/")  # yangi-yil: butun ekranli ilova
OK = ("mavzu.js", "eh-uy.js")

def sahifalar():
    for r, ds, fs in os.walk(ROOT):
        ds[:] = [d for d in ds if d not in SKIP_DIRS]
        for f in fs:
            if f.endswith(".html") and f not in SKIP_FILES:
                p = os.path.join(r, f)
                if not any(k in p.replace("\\", "/") for k in SKIP_PATHS):
                    yield p

def yoq(p):
    s = open(p, encoding="utf-8", errors="ignore").read()
    if any(k in s for k in OK):
        return False
    if re.search(r'http-equiv=["\']refresh', s, re.I):  # yo'naltiruvchi sahifa
        return False
    return "</body>" in s

def tuzat(p):
    s = open(p, encoding="utf-8", newline="").read()
    nl = "\r\n" if "\r\n" in s else "\n"
    rel = os.path.relpath(ROOT, os.path.dirname(p)).replace("\\", "/")
    pre = "" if rel == "." else rel + "/"
    blok = '<script src="%si18n.js"></script>%s<script src="%smavzu.js"></script>%s' % (pre, nl, pre, nl)
    i = s.rfind("</body>")
    open(p, "w", encoding="utf-8", newline="").write(s[:i] + blok + s[i:])

if __name__ == "__main__":
    bor = [p for p in sahifalar() if yoq(p)]
    for p in bor:
        print(("TUZATILDI " if "--tuzat" in sys.argv else "YO'Q ") + os.path.relpath(p, ROOT).replace("\\", "/"))
        if "--tuzat" in sys.argv:
            tuzat(p)
    print("Qobiq yo'q sahifalar: %d" % len(bor))
    sys.exit(1 if bor and "--tuzat" not in sys.argv else 0)
