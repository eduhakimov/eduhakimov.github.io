"""Kitob o'qigichi (kutubxona/kitob) uchun Daily Warm-Ups va IELTS darslarini lingvix-reading ma'lumotidan ajratadi.
Ishlatish: py -3.12 -X utf8 _manba/kutubxona_kitob.py"""
import io, json, os
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
s = io.open(os.path.join(R, "lingvix-reading", "index.html"), encoding="utf-8").read()
D = json.JSONDecoder().raw_decode(s[s.index('<script id="data" type="application/json">') + 42:].lstrip())[0]
for b in ("dwu", "ielts"):
    L = []
    for t in D:
        if t["b"] != b: continue
        x = {"i": t["id"], "t": t["t"], "g": t.get("sec", ""), "p": t.get("px", ""), "s": t.get("ins", "")}
        x["q"] = [{k: q[k] for k in ("n", "qt", "o", "a", "s", "e") if q.get(k)} for q in t["q"]]; L.append(x)
    io.open(os.path.join(R, "kutubxona", "kitob", b + ".json"), "w", encoding="utf-8", newline="\n").write(json.dumps(L, ensure_ascii=False, separators=(",", ":")))
    print(b, len(L), sum(1 for x in L if len(x["p"]) > 200), "matnli", {type(x["s"]).__name__ for x in L}, sum(1 for x in L for q in x["q"] if not q.get("qt")), "savolsiz")
