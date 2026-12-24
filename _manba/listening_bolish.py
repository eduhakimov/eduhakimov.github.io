# -*- coding: utf-8 -*-
"""Lingvix Listening: testlar matnini index.html dan alohida fayllarga ajratadi.

index.html da faqat yengil ro'yxat qoladi (darajalar, mavzular, savollar soni); test matni
lingvix-listening/daraja/<daraja>.json da turadi va shu daraja ochilganda yuklanadi.
listening_qurish.py dan keyin ishga tushiriladi. Qayta ishlatish xavfsiz: ajratilgan sahifaga tegmaydi.

  python -X utf8 _manba/listening_bolish.py
"""
import hashlib, json, os, re

ILOVA = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "lingvix-listening")
SAHIFA = os.path.join(ILOVA, "index.html")
RE = re.compile(r'(<script id="lsn-book" type="application/json">)(.*?)(</script>)', re.S)


def toliq():
    """To'liq kitob (boshqa skriptlar shundan foydalanadi)."""
    kitob = json.loads(RE.search(open(SAHIFA, encoding="utf-8").read())[2])
    for lv in kitob["levels"]:
        if lv.get("fayl"):
            with open(os.path.join(ILOVA, lv["fayl"].split("?")[0]), encoding="utf-8") as f:
                lv["tests"] = json.load(f)
            del lv["fayl"]
    return kitob


def yengil(t):
    """Ro'yxat uchun yetarli qism: bo'limlar soni va turi, savollar soni."""
    y = {k: v for k, v in t.items() if k != "parts"}
    y["parts"] = [{"items": []} if "items" in p else {} for p in t["parts"]]
    return y


def main():
    s = open(SAHIFA, encoding="utf-8", newline="").read()
    m = RE.search(s)
    kitob = json.loads(m[2])
    if any(lv.get("fayl") for lv in kitob["levels"]):
        print("allaqachon ajratilgan")
        return
    os.makedirs(os.path.join(ILOVA, "daraja"), exist_ok=True)
    for lv in kitob["levels"]:
        if not lv["tests"]:
            continue
        matn = json.dumps(lv["tests"], ensure_ascii=False, separators=(",", ":"))
        nom = "daraja/%s.json" % lv["id"].lower()
        with open(os.path.join(ILOVA, nom), "w", encoding="utf-8", newline="\n") as f:
            f.write(matn)
        lv["fayl"] = "%s?v=%s" % (nom, hashlib.sha1(matn.encode("utf-8")).hexdigest()[:8])
        lv["tests"] = [yengil(t) for t in lv["tests"]]
        print(nom, len(matn) // 1024, "KB,", len(lv["tests"]), "test")
    yangi = json.dumps(kitob, ensure_ascii=False, separators=(",", ":")).replace("</", "<\\/")
    s = s[:m.start(2)] + yangi + s[m.end(2):]
    with open(SAHIFA, "w", encoding="utf-8", newline="") as f:
        f.write(s)
    print("index.html", len(s) // 1024, "KB")


if __name__ == "__main__":
    main()
