# -*- coding: utf-8 -*-
"""Lingvix Listening uchun yopiq o'qituvchi sahifasi.

Ishga tushirish:  python -X utf8 _manba/listening_oqituvchi.py
Natija: lingvix-listening/oqituvchi/index.html (ma'lumot AES-256 bilan shifrlangan).
Kalit repodan TASHQARIDA saqlanadi (KALIT fayli); havola: URL#k=<kalit>.
openssl kerak (Git for Windows bilan keladi).
"""
import base64, gzip, json, os, re, secrets, shutil, subprocess

import listening_bolish

REPO = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
APP = os.path.join(REPO, "lingvix-listening")
KALIT = os.path.join(os.path.dirname(REPO), "lingvix-oqituvchi-kalit.txt")
SHABLON = os.path.join(REPO, "_manba", "listening_oqituvchi.html")
URL = "https://eduhakimov.github.io/lingvix-listening/oqituvchi/"
NOMI = {"Pre-A1": "Starters", "A1": "Elementary", "A2": "Pre-intermediate",
        "B1": "Intermediate", "B2": "Upper-intermediate"}


def malumot():
    s = open(os.path.join(APP, "index.html"), encoding="utf-8").read()

    def blok(i):
        m = re.search(r'<script id="%s"[^>]*>' % i, s)
        return json.loads(s[m.end():s.find("</script>", m.end())])

    kitob, rasm, aud = listening_bolish.toliq(), blok("lsn-img"), blok("lsn-aud")

    def toza(h):
        return re.sub(r'(?is)<script.*?</script>|<img[^>]*>|\son\w+="[^"]*"', "", h or "")

    darajalar = []
    for lv in kitob["levels"]:
        testlar = []
        for t in lv["tests"]:
            qismlar = []
            for p in t["parts"]:
                savollar = {str(q["n"]): q for q in p.get("questions") or []}
                q = []
                for it in p.get("items") or []:
                    q.append({"n": str(it["n"]), "t": it["t"], "a": it.get("s") or it.get("k") or "", "L": it.get("L")})
                for n, a in (p.get("answers") or {}).items():
                    harf = bool(re.fullmatch(r"[A-H]", a))
                    x = {"n": str(n), "t": "o" if harf else "w", "a": a, "L": "ABC" if harf else None}
                    sv = savollar.get(str(n))
                    if sv:
                        x["s"] = sv.get("stem")
                        x["v"] = sv.get("options")
                    q.append(x)
                au = p.get("audio")
                qismlar.append({
                    "no": p["no"], "kind": p.get("kind") or "", "intro": toza(p.get("intro")),
                    "q": q, "key": toza(p.get("key")),
                    "ki": ["../" + rasm[k] for k in p.get("keyimg") or [] if k in rasm],
                    "sc": toza(p.get("script")),
                    "au": "../" + aud.get(au, "") + "audio/" + au + ".mp3" if au else "",
                })
            testlar.append({"num": t.get("num") or t.get("n"), "topic": t.get("topic") or "", "p": qismlar})
        darajalar.append({"id": lv["id"], "name": NOMI.get(lv["id"], lv["id"]), "t": testlar})
    return darajalar


def kalit():
    if os.path.exists(KALIT):
        k = re.search(r"#k=([0-9a-f]{64})", open(KALIT, encoding="utf-8").read())
        if k:
            return k.group(1)
    k = secrets.token_hex(32)
    with open(KALIT, "w", encoding="utf-8") as f:
        f.write("Lingvix Listening - o'qituvchi sahifasi (faqat o'qituvchilarga bering):\n%s#k=%s\n" % (URL, k))
    return k


def main():
    xom = gzip.compress(json.dumps(malumot(), ensure_ascii=False, separators=(",", ":")).encode(), 9, mtime=0)
    k, iv = kalit(), secrets.token_hex(16)
    openssl = shutil.which("openssl") or r"C:\Program Files\Git\usr\bin\openssl.exe"
    sir = subprocess.run([openssl, "enc", "-aes-256-cbc", "-K", k, "-iv", iv], input=xom,
                         capture_output=True, check=True).stdout
    html = open(SHABLON, encoding="utf-8").read()
    html = html.replace("__IV__", iv).replace("__DATA__", base64.b64encode(sir).decode())
    os.makedirs(os.path.join(APP, "oqituvchi"), exist_ok=True)
    with open(os.path.join(APP, "oqituvchi", "index.html"), "w", encoding="utf-8", newline="\n") as f:
        f.write(html)
    print("tayyor: %.1f MB; havola fayli: %s" % (len(html) / 2**20, KALIT))


if __name__ == "__main__":
    main()
