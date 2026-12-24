# -*- coding: utf-8 -*-
"""Word darslik v2 (kartochka-darslar). Manba: _manba/word-darslik/_qismlar/*.md  ->  word/*.html, word/qidiruv.json, word/mashq.json

Ishga tushirish (sayt ildizidan):  python _manba/word_v2.py
word_qurish.py dagi markdown yordamchilari (inline/blocks/parse_part) qayta ishlatiladi. Manba matni o'zgarmaydi.
"""
import sys, os, re, json, html, glob, random, hashlib

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import word_qurish as W
import word_lugat as L

ROOT, OUT, SITE = W.ROOT, W.OUT, W.SITE
esc = W.esc

TABS = ["File", "Home", "Insert", "Draw", "Design", "Layout", "References", "Mailings", "Review", "View", "Developer", "Help"]
CTX = re.compile(r"^(Table (Design|Layout)|Picture Format|Shape Format|Header (&|and) Footer|Chart Design|Format|Equation)$", re.I)
MOD = {"Ctrl", "Alt", "Shift", "⌘", "⌥", "⇧", "⌃", "Cmd", "Command", "Option", "Control", "Fn", "Win", "Windows"}
MACK = {"⌘", "⌥", "⌃", "Cmd", "Command", "Option", "Control", "Fn"}
LEVELS = ["Yangi boshlovchi", "Qoralama", "Muharrir", "Maketchi", "Mutaxassis", "Ekspert", "Ustoz"]


def rnd(seed):
    return random.Random(int(hashlib.md5(seed.encode()).hexdigest()[:8], 16))


def plain(s):
    s = re.sub(r"`([^`]*)`", r"\1", s)
    s = re.sub(r"\*\*([^*]*)\*\*", r"\1", s)
    return re.sub(r"\s+", " ", s).strip()


def short_title(t):
    m = re.match(r"^(.*?)\s*\(([^()]*)\)\s*$", t)
    return (m.group(1), m.group(2)) if m else (t, "")


def sections(lines):
    secs, cur = [], None
    for ln in lines:
        m = W.LBL.match(ln.strip())
        if m:
            cur = [m.group(1), [m.group(2)] if m.group(2) else []]
            secs.append(cur)
        elif cur is None:
            if ln.strip():
                cur = ["", [ln]]; secs.append(cur)
        else:
            cur[1].append(ln)
    return secs


STOP = {"Klaviatura yorliqlari", "Eslatmalar va cheklovlar", "Versiya farqlari", "Manba", "Nima", "Qayerda", "Talablar", "Misol", "Misollar", "Sintaksis"}


def merge_steps(secs):
    """Qadamlar ichidagi **Variant:** sarlavhalari alohida bo'lim bo'lib ketmasin."""
    out, inq = [], False
    for lab, body in secs:
        if lab == "Qadamlar":
            inq = True; out.append([lab, list(body)]); continue
        if inq and lab not in STOP:
            out[-1][1] += ["", "**%s:**" % lab] + body; continue
        inq = False
        out.append([lab, body])
    return out


def first_path(text):
    for m in re.finditer(r"\*\*([^*]*?→[^*]*?)\*\*", text):
        segs = [re.sub(r"\s*\([^)]*\)\s*", "", s).strip() for s in m.group(1).split("→")]
        segs = [s for s in segs if s]
        if len(segs) >= 2:
            return segs
    return None


def kbd_chip(txt):
    parts = [p.strip() for p in txt.split("+")]
    if len(parts) < 2 or any(not p or len(p) > 14 for p in parts):
        return None
    if parts[0] not in MOD and not re.match(r"^F\d{1,2}$", parts[0]):
        return None
    mac = any(p in MACK for p in parts)
    return '<span class="kb%s">%s</span>' % (" mac" if mac else "", "".join("<kbd>%s</kbd>" % esc(p) for p in parts))


def post(h):
    """Kalit kombinatsiyalarini kbd ga, yo'llarni chip ga aylantiradi."""
    def b(m):
        t = html.unescape(m.group(1))
        if "→" in t:
            segs = [s.strip() for s in t.split("→")]
            return '<span class="pth">%s</span>' % '<s>›</s>'.join(esc(s) for s in segs)
        return kbd_chip(t) or m.group(0)
    h = re.sub(r"<b>([^<]+)</b>", b, h)
    h = re.sub(r"<code>([^<]+)</code>", lambda m: kbd_chip(html.unescape(m.group(1))) or m.group(0), h)
    return h


def ykeys(h):
    def td(m):
        txt = html.unescape(m.group(1))
        parts = re.split(r"\s+yoki\s+", txt)
        out = [kbd_chip(x.strip()) or esc(x) for x in parts]
        if not any(kbd_chip(x.strip()) for x in parts):
            return m.group(0)
        return "<td>%s</td>" % " yoki ".join(out)
    return re.sub(r"<td>([^<]+)</td>", td, h)


def ribbon(segs):
    """Word oynasi maketi (barcha darslarda bir xil). segs berilsa kerakli tab/guruh/tugma sariq yonadi."""
    segs = segs or []
    t = segs[0] if segs else "Home"
    ctx = bool(CTX.match(t))
    if t not in TABS and not ctx:
        segs, t = [], "Home"
    gen = not segs
    tabs = TABS[:] + ([t] if ctx else [])
    th = "".join('<span data-tab="%s" class="%s%s">%s</span>' % (esc(x), "on" if x == t else "", " cx" if (x == t and ctx) else "", esc(x)) for x in tabs)
    rest = segs[1:]
    ph = lambda n: "".join("<i></i>" for _ in range(n))
    if t == "File" and not gen:
        items = ["Info", "New", "Open", "Save", "Save As", "Print", "Share", "Options"]
        g = rest[0] if rest else ""
        if g and g not in items:
            items[3] = g
        lst = "".join('<b class="%s">%s</b>' % ("hit" if x == g else "", esc(x)) for x in items)
        body = '<div class="bs" data-r="ribbon"><div class="bl">%s</div><div class="bp"><u></u><u></u><u></u></div></div>' % lst
        extra = rest[1:]
    else:
        grp = rest[0] if rest else ""
        btn = rest[1] if len(rest) > 1 else ""
        extra = rest[2:]
        tg = '<div class="g hitg" data-r="group"><div class="ib">%s%s%s</div><label>%s<em class="la" data-r="dl">↘</em></label></div>' % (
            ph(2), '<b class="hit" data-r="btn"></b>' if not gen else "<i></i>", ph(1), esc(grp or "Paragraph"))
        body = '<div class="rbb" data-r="ribbon"><div class="g"><div class="ib">%s</div><label>Clipboard</label></div>%s<div class="g"><div class="ib">%s</div><label>Styles</label></div><div class="g"><div class="ib">%s</div><label>Editing</label></div></div>' % (ph(3), tg, ph(4), ph(2))
        if btn:
            body += '<div class="tip"><span>%s</span></div>' % esc(btn)
    ex = ""
    if extra:
        ex = '<div class="dlg"><small>Oynada:</small>%s</div>' % "".join("<span>%s</span>" % esc(x) for x in extra)
    win = ('<div class="wm" aria-hidden="true"><div class="wt" data-r="titlebar"><span class="qa" data-r="qat"><i></i><i></i><i></i></span><b>Hujjat1 — Word</b></div>'
           '<div class="rt" data-r="tabs">%s</div>%s'
           '<div class="wbd"><div class="wn" data-r="navpane"><u></u><u></u><u></u></div><div class="ws" data-r="sheet"><p></p><p></p><p class="s"></p><p></p></div><div class="wr" data-r="rpane"><u></u><u></u></div></div>'
           '<div class="wsb" data-r="status"><span>1-sahifa</span><span>24 so&#x27;z</span><span class="zm">100%%</span></div></div>' % (th, body))
    return win + ex


def cut(s, n=170):
    s = re.sub(r"^Simptom:\s*", "", plain(s))
    s = s[:1].upper() + s[1:]
    m = re.match(r"^(.{40,%d}?[.!?])(\s|$)" % n, s)
    if m:
        return m.group(1)
    return s if len(s) <= n else s[:n].rsplit(" ", 1)[0] + "…"


def checklist(body):
    """Talablar jadvali -> belgilanadigan chek-list."""
    lines = body
    out, i = [], 0
    rows, head = [], None
    buf = []
    for ln in lines:
        if ln.strip().startswith("|"):
            buf.append(ln)
        else:
            if buf:
                out.append(("t", buf)); buf = []
            out.append(("p", ln))
    if buf:
        out.append(("t", buf))
    res = []
    para = []
    for kind, v in out:
        if kind == "p":
            para.append(v)
            continue
        if para:
            res.append(W.blocks(para)); para = []
        tb = [W.cells(x) for x in v]
        tb = [r for r in tb if not all(re.match(r"^:?-+:?$", c) for c in r if c)]
        if len(tb) < 2 or len(tb[0]) < 2:
            res.append(W.blocks(v)); continue
        head, rws = tb[0], tb[1:]
        hs = "".join('<label class="ck"><input type="checkbox"><span class="cb"></span><span class="ct"><b>%s</b><em>%s</em>%s</span></label>' % (
            W.inline(r[0]), W.inline(r[1]) if len(r) > 1 else "",
            ("<small>%s: %s</small>" % (esc(head[2]) if len(head) > 2 else "", W.inline(" · ".join(x for x in r[2:] if x)))) if len(r) > 2 and any(r[2:]) else "") for r in rws)
        res.append('<div class="chl"><div class="chh">Tekshirish ro\'yxati <span class="cc"></span></div>%s</div>' % hs)
    if para:
        res.append(W.blocks(para))
    return "\n".join(res)


class Topic:
    pass


def build_topic(code, mslug, k, tp):
    t = Topic()
    t.code, t.mslug, t.tid = code, mslug, "t%d" % k
    t.id = "%s.%s" % (mslug.replace(".html", ""), t.tid)
    t.title = tp["title"]
    t.uz, t.en = short_title(tp["title"])
    t.secs = merge_steps(sections(tp["lines"]))
    t.d = {}
    for lab, body in t.secs:
        t.d.setdefault(lab, []).extend(body)
    nima = "\n".join(t.d.get("Nima", []))
    t.nima = nima
    t.sim = t.sab = None
    m = re.match(r"^\s*Simptom:\s*(.*?)\s*Sabab:\s*(.*)$", nima, re.S)
    if m and code == "e4":
        t.sim, t.sab = plain(m.group(1)), plain(m.group(2))
    t.goal = cut(t.sim if t.sim else nima) if nima else ""
    t.extra = []
    nreq = sum(1 for x in t.d.get("Talablar", []) if x.strip().startswith("|")) - 2
    if not t.goal and nreq > 0:
        t.goal = "%d ta talab. Bajarganingni belgilab bor." % nreq
    qa = "\n".join(t.d.get("Qayerda", []))
    t.qa = qa
    t.path = first_path(qa)
    ky = "\n".join(t.d.get("Klaviatura yorliqlari", []))
    t.keys = ky
    t.winkey = None
    for m2 in re.finditer(r"\*\*([^*]+)\*\*", ky):
        c = html.unescape(m2.group(1)).strip()
        ch = kbd_chip(c)
        if ch and "mac" not in ch.split('"')[1]:
            t.winkey = c; break
    t.nsteps = sum(1 for ln in t.d.get("Qadamlar", []) if re.match(r"^\s*\d+\.\s", ln))
    return t


def topic_html(t, mk):
    body = []
    if t.sim:
        body.append('<section class="f sym"><h4>Hujjatda nima bo\'ladi</h4><p>%s</p></section>' % W.inline(t.sim))
        body.append('<div class="why" data-sab="%s"></div>' % html.escape(t.sab, quote=True))
    body.append('<section class="f where"><h4>Word oynasida</h4>%s%s</section>' % (
        ribbon(t.path), ('<div class="crumb">%s</div>' % post("<b>%s</b>" % esc(" → ".join(t.path)))) if t.path else ""))
    if t.d.get("Qadamlar"):
        st = W.blocks(t.d["Qadamlar"])
        if st.strip():
            body.append('<section class="f stp"><h4>%s</h4>%s</section>' % ("Tuzatish qadamlari" if t.sim else "Qadamlar", post(st)))
    if t.keys.strip():
        kh = W.blocks(t.d["Klaviatura yorliqlari"])
        _kp = re.sub(r"<[^>]+>", "", kh).strip().lower()
        if re.match(r"manbada( \(o'qilgan qismda\))? ko'rsatil(magan|gan emas)", _kp):
            # bo'sh ma'lumot: blok yashiriladi; qavs ichida foydali tafsilot bo'lsa, faqat shu qoladi
            _m = re.search(r"\((.*)\)", re.sub(r"<[^>]+>", "", kh), re.S)
            kh = ("<p>%s</p>" % esc(_m.group(1).strip().replace("bu sahifada faqat", "Manbada faqat"))) if _m and "ctrl" in _m.group(1).lower() else ""
        if kh.strip():
            body.append('<section class="f keys"><h4>Tezkor tugmalar</h4>%s</section>' % post(kh))
    skip = {"Nima", "Qayerda", "Qadamlar", "Klaviatura yorliqlari", "Eslatmalar va cheklovlar", "Versiya farqlari", "Manba"}
    for lab, bd in t.secs:
        if lab in skip or lab == "" and not any(x.strip() for x in bd):
            continue
        if lab == "Hujjat (manba)":
            t.extra.append('<section class="f"><h4>%s</h4>%s</section>' % (esc(lab), post(W.blocks(bd))))
            continue
        if lab in ("Talablar",):
            h = checklist(bd)
            body.append('<section class="f req"><h4>%s</h4>%s</section>' % (esc(lab), post(h)))
            continue
        inner = W.blocks(bd)
        if not inner.strip():
            continue
        cls = " sheet" if lab in ("Misol", "Misollar", "Hujjatda", "Tuzilma") else ""
        body.append('<section class="f%s">%s%s</section>' % (cls, "<h4>%s</h4>" % esc(lab) if lab else "", post(inner)))
    if t.quiz:
        body.append('<div class="qz" data-q="%s"></div>' % html.escape(json.dumps(t.quiz, ensure_ascii=False, separators=(",", ":")), quote=True))
    more = list(t.extra)
    if t.nima and not t.sim:
        more.append('<section class="f"><h4>Batafsil</h4>%s</section>' % post(W.blocks(t.d["Nima"])))
    if t.path and len(plain(t.qa)) > len(" → ".join(t.path)) + 12:
        more.append('<section class="f"><h4>Boshqa yo\'llar</h4>%s</section>' % post(W.blocks(t.d["Qayerda"])))
    for lab, cl in (("Eslatmalar va cheklovlar", " note"), ("Versiya farqlari", " ver")):
        if t.d.get(lab):
            more.append('<section class="f%s"><h4>%s</h4>%s</section>' % (cl, esc(lab), post(W.blocks(t.d[lab]))))
    if more:
        body.append('<details class="more"><summary>Batafsil, cheklovlar, versiyalar</summary>%s</details>' % "".join(more))
    if t.d.get("Manba"):
        body.append('<section class="f src"><h4>Manba</h4>%s</section>' % W.blocks(t.d["Manba"]))
    inner = "".join(body)
    inner, found = wrap_terms(inner)
    gt = [tid for tid, rx in TERMRE if rx.search(t.goal) and tid not in found]
    t.terms = L.closure(found + gt)
    t.found = found
    if t.terms:
        strip = ('<section class="f pre"><h4>Avval shuni bil</h4><div class="pc">%s</div></section>' %
                 "".join('<button type="button" class="term chip" data-t="%s">%s</button>' % (i2, esc(L.BY_ID[i2]["nom"])) for i2 in t.terms))
        inner = strip + inner
    body = [inner]
    chips = []
    if t.nsteps:
        chips.append("<i>%d qadam</i>" % t.nsteps)
    if t.winkey:
        chips.append("<i>tugma</i>")
    if t.quiz:
        chips.append("<i>test</i>")
    if t.sim:
        chips.append("<i>xato topish</i>")
    return ('<details class="tc" id="%s" data-id="%s"><summary><span class="ok" aria-hidden="true"></span>'
            '<span class="tt"><b>%s</b>%s<span class="gl">%s</span></span><span class="chs">%s</span></summary>'
            '<div class="tbd">%s<div class="done"><button type="button" class="dnb">Bajardim</button></div></div></details>'
            % (t.tid, t.id, esc(t.uz), ("<small>%s</small>" % esc(t.en)) if t.en else "", esc(t.goal), "".join(chips), "".join(body)))


TERMRE = [(t["id"], re.compile(r"(?<![\w'])(?:%s)" % t["re"], re.I)) for t in L.T]
SKIPTAGS = {"a", "button", "code", "pre", "kbd", "h4", "summary", "script", "style"}
SKIPCLS = ("pth", "kb", "wm", "term", "tip", "dlg", "crumb")
VOID = {"br", "img", "input", "hr", "meta", "link"}


def wrap_terms(h):
    """Har termin matnda birinchi uchraganida <button class=term> bilan o'raydi; topilgan terminlar ro'yxatini qaytaradi."""
    parts = re.split(r"(<[^>]+>)", h)
    stack, found, out = [], [], []
    done = set()
    for p in parts:
        if p.startswith("<") and p.endswith(">"):
            m = re.match(r"<(/?)([a-zA-Z0-9]+)([^>]*)>", p)
            if m:
                cl, tag, attrs = m.group(1), m.group(2).lower(), m.group(3)
                if cl:
                    for k in range(len(stack) - 1, -1, -1):
                        if stack[k][0] == tag:
                            del stack[k:]; break
                elif tag not in VOID and not attrs.rstrip().endswith("/"):
                    c = re.search(r'class="([^"]*)"', attrs)
                    sk = tag in SKIPTAGS or (c and any(x in c.group(1).split() for x in SKIPCLS))
                    stack.append((tag, bool(sk)))
            out.append(p); continue
        if any(x[1] for x in stack) or not p.strip():
            out.append(p); continue
        # matn tuguni: eng erta mos keladigan terminlar
        pos, res = 0, []
        hits = []
        for tid, rx in TERMRE:
            if tid in done:
                continue
            m = rx.search(p)
            if m:
                hits.append((m.start(), m.end(), tid))
        hits.sort()
        last = 0
        for st, en, tid in hits:
            if st < last or tid in done:
                continue
            res.append(p[last:st]); res.append('<button type="button" class="term" data-t="%s">%s</button>' % (tid, p[st:en]))
            last = en; done.add(tid); found.append(tid)
        res.append(p[last:])
        out.append("".join(res))
    return "".join(out), found


def make_quizzes(all_topics):
    by_code = {}
    for t in all_topics:
        by_code.setdefault(t.code, []).append(t)
    keypool = [t for t in all_topics if t.winkey]
    sabpool = [t for t in all_topics if t.sab]
    for t in all_topics:
        t.quiz = []
        r = rnd(t.id)
        if t.sab and len(sabpool) > 4:
            wrong = [x for x in r.sample(sabpool, 8) if x is not t and x.sab[:50] != t.sab[:50]][:3]
            opts = [cut(t.sab, 130)] + [cut(x.sab, 130) for x in wrong]
            ans = opts[0]; r.shuffle(opts)
            t.quiz.append(["Sababi nima? «%s»" % t.sim[:140], opts, opts.index(ans)])
            continue
        if t.path:
            pool = [x for x in by_code[t.code] if x.path and x is not t and x.path != t.path]
            wrong = []
            for x in r.sample(pool, min(len(pool), 12)):
                p = " → ".join(x.path)
                if p != " → ".join(t.path) and p not in wrong:
                    wrong.append(p)
                if len(wrong) == 3:
                    break
            if len(wrong) >= 2:
                opts = [" → ".join(t.path)] + wrong
                ans = opts[0]; r.shuffle(opts)
                t.quiz.append(["«%s» qayerdan topiladi?" % t.uz, opts, opts.index(ans)])
        if t.winkey and len(keypool) > 5:
            wrong = []
            for x in r.sample(keypool, min(len(keypool), 14)):
                if x.winkey != t.winkey and x.winkey not in wrong:
                    wrong.append(x.winkey)
                if len(wrong) == 3:
                    break
            if len(wrong) >= 2:
                opts = [t.winkey] + wrong
                ans = opts[0]; r.shuffle(opts)
                t.quiz.append(["«%s» uchun tezkor tugma qaysi?" % t.uz, opts, opts.index(ans)])
        t.quiz = t.quiz[:2]


HEAD = W.HEAD.replace("if(t==='dark'||t==='light')document.documentElement.setAttribute('data-theme',t);",
                      "document.documentElement.setAttribute('data-theme',(t==='light')?'light':'dark');").replace(
    "family=Manrope:wght@400;500;600;700;800&family=Unbounded:wght@600;700;800&display=swap",
    "family=Manrope:wght@400;500;600;700;800&family=Unbounded:wght@600;700;800&family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,800&display=swap").replace(
    '<link rel="stylesheet" href="word.css">', '<link rel="stylesheet" href="word.css?v=7">')
FOOT = W.FOOT.replace('<script src="word.js">', '<script src="word.js?v=4">')


def page(fn, title, desc, body, cls=""):
    return (HEAD.format(title=esc(title), desc=esc(desc), site=SITE, fn=fn) + '<main class="w %s">\n' % cls + body + "\n" + FOOT)


PROJECTS = [
    ("referat", "Referat yoki kurs ishi", "Titul varag'idan mundarija va manbalargacha: topshirishga tayyor hujjat.",
     [("Hoshiyalarni sozla", "a2-2.t8"), ("Qator va abzas oralig'ini qo'y", "a2-2.t1"), ("Sarlavhalarni uslub bilan belgila", "b1-3.t1"),
      ("Sarlavhalarni raqamla", "b1-3.t4"), ("Sahifa raqamlarini qo'y", "a2-2.t15"), ("Bo'limlarga bo'l va kolontitul qo'y", "b1-2.t4"),
      ("Rasm va jadvalga nom ber", "b2-3.t1"), ("Mundarija maydonini qo'y", "c1-7.t1"), ("Manba va bibliografiya", "b2-2.t6"), ("PDF qilib saqla", "a1-4.t4")]),
    ("ariza", "Ariza va rezyume", "Bir sahifali, toza va rasmiy ko'rinadigan hujjat.",
     [("Tayyor shablondan boshla", "a1-3.t1"), ("Matnni tekisla", "a2-3.t8"), ("Tab to'xtash joylari bilan ustunlar", "a2-2.t4"),
      ("Marker va raqamli ro'yxat", "a2-2.t5"), ("Tekshirish tilini belgila", "b3-10.t2"), ("PDF qilib saqla", "a1-4.t4")]),
    ("taklifnoma", "Taklifnoma va poster", "Ko'zni tortadigan, kam matnli vizual hujjat.",
     [("Sahifa yo'nalishini tanla", "a2-2.t7"), ("Rasm qo'y", "a3-3.t1"), ("Rasmga uslub ber", "a3-3.t4"), ("Shakl qo'sh", "a3-5.t1"),
      ("Matn qutisi", "a3-5.t6"), ("WordArt sarlavha", "a3-5.t7"), ("Sahifa fon rangi", "a2-3.t9"), ("Sahifa chegarasi", "a2-3.t6")]),
    ("hisobot", "Hisobot", "Jadvallar, diagrammalar va ko'p sahifali tuzilma.",
     [("Bo'lim uzilishlari", "b1-2.t1"), ("Jadval qo'y", "a3-1.t1"), ("Sarlavha qatori har sahifada", "a3-2.t5"), ("Diagramma qo'y", "a3-6.t2"),
      ("Navigatsiya paneli bilan tuzilma", "b1-3.t2"), ("O'zgarishlarni kuzat", "b3-1.t1"), ("Izoh qoldir", "b3-2.t2"), ("Parol bilan shifrla", "b3-4.t2")]),
]


def main():
    os.makedirs(OUT, exist_ok=True)
    for f in glob.glob(os.path.join(OUT, "*.html")):
        os.remove(f)
    data, alltopics, mods_flat = {}, [], []
    for code in W.QISMLAR:
        mods = W.parse_part(code)
        data[code] = mods
        for k, m in enumerate(mods, 1):
            m["slug"] = "%s-%d.html" % (code, k)
            m["tops"] = [build_topic(code, m["slug"], j, tp) for j, tp in enumerate(m["topics"], 1)]
            alltopics += m["tops"]
    make_quizzes(alltopics)
    seq = [(c, m) for lv, nm, ds, codes in W.DARAJALAR for c in codes for m in data.get(c, [])]
    index, mashq = [], []
    nq = 0
    # ---- modul sahifalari
    for si, (code, m) in enumerate(seq):
        pname = W.QISMLAR[code][1]
        lvl = next(l for l in W.DARAJALAR if code in l[3])
        lvname = ("%d-daraja · %s" % (lvl[0], lvl[1])) if lvl[0] else lvl[1]
        cards = "\n".join(topic_html(t, m) for t in m["tops"])
        for t in m["tops"]:
            index.append([t.uz + (" (%s)" % t.en if t.en else ""), m["title"], code.upper(), m["slug"] + "#" + t.tid, t.goal[:130]])
            for q in t.quiz:
                nq += 1
                mashq.append([q[0], q[1], q[2], m["slug"] + "#" + t.tid, t.uz])
        prev = seq[si - 1][1] if si else None
        nxt = seq[si + 1][1] if si + 1 < len(seq) else None
        nav = "<nav class='pn'>%s%s</nav>" % (
            ("<a class='p' href='%s'><small>← Oldingi modul</small><b>%s</b></a>" % (prev["slug"], esc(prev["title"]))) if prev else "<span></span>",
            ("<a class='n' href='%s'><small>Keyingi modul →</small><b>%s</b></a>" % (nxt["slug"], esc(nxt["title"]))) if nxt else "<span></span>")
        h = ("<nav class='bk'><a href='./'>← Yo'l</a><a href='../'>Bosh sahifa</a><a href='yorliqlar.html'>Yorliqlar</a></nav>"
             "<span class='tag'>%s · %s</span><h1>%s</h1>"
             "<div class='mhd'><div class='ring' data-ring='%s.' data-n='%d'><b>0</b><span>/ %d</span></div>"
             "<div class='wtools'><input id='mf' type='search' placeholder='Shu moduldan qidirish…' aria-label='Modul ichida qidirish'>"
             "<button type='button' id='fast' aria-pressed='false' title='Faqat maqsad, qadamlar va tugmalar'>1 daqiqada</button>"
             "<button type='button' id='osb' aria-pressed='false' title='Mac tugmalarini ajratib ko\"rsatish'>Mac</button>"
             "<button type='button' id='opn'>Hammasini ochish</button></div></div>"
             "<div class='cards' id='cards'>%s</div>%s"
             % (esc(lvname), esc(code.upper() + " · " + pname), esc(m["title"]), m["slug"][:-5], len(m["tops"]), len(m["tops"]), cards, nav))
        open(os.path.join(OUT, m["slug"]), "w", encoding="utf-8").write(
            page(m["slug"], "%s — Word darslik" % m["title"], "Microsoft Word: %s. %s, %s." % (m["title"], lvname, pname), h, "mod"))
    # ---- yorliqlar
    ytext = open(os.path.join(ROOT, "_manba", "word-darslik", "yorliqlar.md"), encoding="utf-8").read().replace("\r\n", "\n")
    secs, cur = [], None
    for ln in ytext.split("\n"):
        if ln.startswith("## "):
            t = ln[3:].strip()
            if any(t.upper().startswith(x) for x in W.SKIP_H2):
                cur = None; continue
            cur = {"title": t, "lines": []}; secs.append(cur)
        elif cur is not None:
            cur["lines"].append(ln)
    ybody, ytoc = [], []
    for i, s in enumerate(secs, 1):
        ytoc.append('<a href="#y%d">%s</a>' % (i, esc(s["title"])))
        ybody.append("<article class='tp' id='y%d'><h2>%s</h2>\n%s\n</article>" % (i, esc(s["title"]), ykeys(post(W.blocks(s["lines"])))))
        index.append([s["title"], "Klaviatura yorliqlari", "D1", "yorliqlar.html#y%d" % i, ""])
    yh = ("<nav class='bk'><a href='./'>← Yo'l</a><a href='../'>Bosh sahifa</a></nav>"
          "<span class='tag'>Yorliqlar · Windows va Mac</span><h1>Klaviatura yorliqlari</h1>"
          "<p class='lead'>Microsoft rasmiy ro'yxati. Qidiruv jadval qatorlarini filtrlaydi.</p>"
          "<div class='fl'><input id='yq' type='search' placeholder='Ctrl+S, saqlash, qalin…' aria-label='Yorliqlar qidiruvi'><span id='yc'></span></div>"
          "<div class='lay'><aside class='toc'><details open><summary>Bo'limlar</summary>%s</details></aside><div class='cnt' id='ytab'>%s</div></div>" % ("".join(ytoc), "\n".join(ybody)))
    open(os.path.join(OUT, "yorliqlar.html"), "w", encoding="utf-8").write(
        page("yorliqlar.html", "Word klaviatura yorliqlari (Windows va Mac) — Word darslik", "Microsoft Word klaviatura yorliqlari: Windows, macOS va veb. Qidiruv bilan.", yh, "yor"))
    # ---- loyihalar
    ph = []
    byid = {t.id: t for t in alltopics}
    for pid, pn, pd, steps in PROJECTS:
        li = []
        for lab, tid in steps:
            hit = byid[tid]
            li.append("<li><label class='ck'><input type='checkbox' data-pk='%s.%d'><span class='cb'></span><span class='ct'><b>%s</b><em><a href='%s#%s'>%s</a></em></span></label></li>" % (
                pid, len(li), esc(lab), hit.mslug, hit.tid, esc(hit.uz)))
        ph.append("<section class='pj'><h2>%s</h2><p>%s</p><ol class='chl'>%s</ol></section>" % (esc(pn), esc(pd), "".join(li)))
    lh = ("<nav class='bk'><a href='./'>← Yo'l</a><a href='../'>Bosh sahifa</a></nav><span class='tag'>Mini-loyihalar</span><h1>Real hujjat yasab o'rgan</h1>"
          "<p class='lead'>Mavzularni ketma-ket emas, vazifa atrofida o'rgan. Qadamni belgila, havola mavzuni ochadi.</p><div class='pjs'>%s</div>" % "".join(ph))
    open(os.path.join(OUT, "loyihalar.html"), "w", encoding="utf-8").write(
        page("loyihalar.html", "Word mini-loyihalar — Word darslik", "Referat, ariza va rezyume, taklifnoma, hisobot: real hujjat yasash orqali Word o'rganing.", lh, "pjp"))
    # ---- bosh sahifa (yo'l)
    modsj = []
    lvh = []
    total = len(alltopics)
    for lv, nm, ds, codes in W.DARAJALAR:
        rows, ln = [], 0
        for c in codes:
            ms = data.get(c, [])
            n = sum(len(m["tops"]) for m in ms)
            ln += n
            ml = "".join("<li><a href='%s' data-m='%s' data-n='%d'><span>%s</span><em><b>0</b>/%d</em></a></li>" % (
                m["slug"], m["slug"][:-5], len(m["tops"]), esc(m["title"]), len(m["tops"])) for m in ms)
            rows.append("<details class='pt'><summary><i>%s</i><span>%s</span><em data-part='%s' data-n='%d'><b>0</b>/%d</em></summary><ul class='ml'>%s</ul></details>" % (
                c.upper(), esc(W.QISMLAR[c][1]), c, n, n, ml))
        badge = str(lv) if lv else "+"
        lvh.append("<section class='lv l%d' data-lv='%d' data-n='%d'><div class='lh'><b>%s</b><div><h2>%s</h2><p>%s</p></div><span class='lp'>0%%</span></div>"
                   "<div class='bar'><i></i></div>%s</section>" % (lv, lv, ln, badge, ("%d-daraja · " % lv if lv else "") + esc(nm), esc(ds), "".join(rows)))
    hero = ribbon(["Home", "Paragraph", "Show/Hide ¶"])
    ih = ("<nav class='bk'><a href='../'>← Bosh sahifa</a><a href='loyihalar.html'>Mini-loyihalar</a><a href='lugat.html'>Lug'at</a><a href='hujjatlar/'>Hujjat namunalari</a><a href='../hujjat-ustasi/'>Hujjat ustasi</a><a href='olchov/'>Hujjat o'lchamlari</a><a href='panel/'>Hujjat tekshirgich</a><a href='yorliqlar.html'>Yorliqlar</a></nav>"
          "<section class='whero'><div class='ht'><span class='tag'>Microsoft Word · 3 daraja</span>"
          "<h1>Word'ni ko'rib, bosib, o'rgan</h1>"
          "<p class='lead'>%d ta qisqa kartochka. Har birida qayerga bosish, qadamlar, tugmalar va mini-test. Natijang shu brauzerda saqlanadi.</p>"
          "<div class='acts'><a class='wbtn pri' id='go' href='a1-1.html'>Boshlash</a><button type='button' class='wbtn' id='rnd'>Tasodifiy mavzu</button></div></div>"
          "<div class='hv' id='hv'>%s</div></section>"
          "<section class='me' id='me' aria-label='Mening natijam'><div class='lvl'><b id='lvn'>Yangi boshlovchi</b><span id='lvx'>0 XP</span><div class='bar'><i id='xpb'></i></div></div>"
          "<div class='st'><span><b id='stk'>0</b> kun ketma-ket</span><span><b id='dn'>0</b> / %d mavzu</span></div><div class='bg' id='bg'></div></section>"
          "<section class='dq' id='dq' hidden><h2>Bugungi savol</h2><div class='qz' id='dqq'></div></section>"
          "<div class='sq'><input id='q' type='search' placeholder='Mavzu qidiring: jadval, mundarija, Mail Merge…' aria-label='Mavzu qidiruvi' autocomplete='off'></div>"
          "<div id='qr' class='qr' hidden></div>"
          "<h2 class='wsh'>Yo'l</h2><div class='lvs' id='lvs'>%s</div>"
          "<a class='ykb' href='yorliqlar.html'><b>Klaviatura yorliqlari</b><span>Windows va Mac, qidiruv bilan</span></a>"
          % (total, hero, total, "".join(lvh)))
    open(os.path.join(OUT, "index.html"), "w", encoding="utf-8").write(
        page("", "Microsoft Word darslik — 3 daraja", "Microsoft Word bo'yicha uch darajali o'zbekcha interaktiv darslik: qayerga bosish, qadamlar, yorliqlar, mini-testlar.", ih, "home"))
    json.dump(index, open(os.path.join(OUT, "qidiruv.json"), "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
    json.dump(mashq, open(os.path.join(OUT, "mashq.json"), "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
    # ---- lug'at: json + sahifa
    gen = ribbon(None)
    json.dump({"terms": [{k: v for k, v in x.items() if k != "re"} for x in L.T], "regions": L.REGIONS, "map": gen},
              open(os.path.join(OUT, "lugat.json"), "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
    tiles = "".join("<details class='lt' data-t='%s'><summary><b>%s</b><span>%s</span></summary><div class='ltb'></div></details>" % (x["id"], esc(x["nom"]), esc(x["gap"])) for x in L.T)
    gh = ("<nav class='bk'><a href='./'>← Yo'l</a><a href='../'>Bosh sahifa</a></nav><span class='tag'>Lug'at · %d termin</span><h1>Terminlar: ko'rib anglash</h1>"
          "<p class='lead'>Har termin: bitta jumla va sinab ko'riladigan mini-demo. Bosing va o'zingiz sinang.</p><div class='lts'>%s</div>" % (len(L.T), tiles))
    open(os.path.join(OUT, "lugat.html"), "w", encoding="utf-8").write(
        page("lugat.html", "Word terminlari lug'ati — Word darslik", "Word terminlari: lenta, abzas, uslub, kolontitul, maydon — mini-demo bilan ko'rib anglash.", gh, "lugp"))
    for x in L.T:
        index.append([x["nom"] + " — termin", "Lug'at", "LUG'AT", "lugat.html#" + x["id"], x["gap"][:130]])
    json.dump(index, open(os.path.join(OUT, "qidiruv.json"), "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
    # ---- lint
    import collections
    rep = ["# Lug'at lint (word_v2.py): tushuntirilmagan terminlar tekshiruvi", ""]
    bad = 0
    for t in alltopics:
        pos = {i: k for k, i in enumerate(t.terms)}
        for i in t.terms:
            for r in L.BY_ID[i]["req"]:
                if r not in pos or pos[r] > pos[i]:
                    bad += 1; rep.append("TARTIB: %s da '%s' dan oldin '%s' kerak" % (t.id, i, r))
        for i in t.found:
            if i not in t.terms:
                bad += 1; rep.append("YO'Q: %s da '%s' matnda bor, 'Avval shuni bil' da yo'q" % (t.id, i))
    rep.append("Qoidabuzarlik: %d" % bad)
    cnt = collections.Counter()
    for t in alltopics:
        for lab, bd in t.secs:
            if lab in ("Qadamlar", "Nima", "Qayerda"):
                for m in re.finditer(r"\*\*([^*]{3,40})\*\*", chr(10).join(bd)):
                    w = m.group(1).strip().rstrip(":").lower()
                    if "→" in w or "+" in w or any(rx.search(w) for _, rx in TERMRE) or re.match(r"^[a-z0-9 &/.,'-]+$", w, re.I) and w[:1].isupper():
                        continue
                    cnt[w] += 1
    rep += ["", "## Lug'atda yo'q, lekin matnda qalin yozilgan so'zlar (ko'p uchraganlari) — yangi termin nomzodlari:"]
    rep += ["%4d  %s" % (n, w) for w, n in cnt.most_common(70)]
    rep += ["", "## Termin qamrovi: terminli kartochkalar %d / %d" % (sum(1 for t in alltopics if t.terms), len(alltopics))]
    open(os.path.join(ROOT, "_manba", "lugat_lint.txt"), "w", encoding="utf-8").write(chr(10).join(rep))
    print("lint qoidabuzarlik:", bad)
    # ---- sitemap
    sp = os.path.join(ROOT, "sitemap.xml")
    sm = open(sp, encoding="utf-8").read()
    sm = re.sub(r"<url><loc>https://eduhakimov\.github\.io/word/[^<]*</loc>.*?</url>", "", sm)
    pages = [""] + [m["slug"] for _, m in seq] + ["yorliqlar.html", "loyihalar.html", "lugat.html"]
    add = "".join("<url><loc>%s/word/%s</loc><lastmod>2026-12-15</lastmod><priority>0.7</priority></url>" % (SITE, p) for p in pages)
    open(sp, "w", encoding="utf-8").write(sm.replace("</urlset>", add + "</urlset>"))
    withq = sum(1 for t in alltopics if t.quiz)
    print("modul:", len(seq), "mavzu:", total, "testli mavzu:", withq, "savol:", nq, "yo'l/ribbon:", sum(1 for t in alltopics if t.path), "tugma:", sum(1 for t in alltopics if t.winkey))


if __name__ == "__main__":
    main()
