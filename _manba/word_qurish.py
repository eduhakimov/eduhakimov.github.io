# -*- coding: utf-8 -*-
"""Word darslik sahifalarini _manba/word-darslik/_qismlar/*.md dan hosil qiladi -> word/*.html

Ishga tushirish (sayt ildizidan):  python _manba/word_qurish.py
Yangi qism tayyor bo'lganda faqat QISMLAR ro'yxatidagi 'tayyor' ni True qiling va qayta ishga tushiring.
Manba matnlari o'zgartirilmaydi: skript faqat o'qiydi va HTML ga aylantiradi.
"""
import re, json, html, os, glob, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, "_manba", "word-darslik", "_qismlar")
OUT = os.path.join(ROOT, "word")
SITE = "https://eduhakimov.github.io"

DARAJALAR = [
    (1, "Foydalanuvchi", "Interfeys, fayllar, matn, jadval va rasmlar bilan ishonchli ishlash.", ["a1", "a2", "a3"]),
    (2, "Mutaxassis", "Uslublar, havolalar, ilmiy apparat, taqriz, pochta birlashtirish va himoya.", ["b1", "b2", "b3"]),
    (3, "Ekspert", "Maydon kodlari, formalar va makroslar, Open XML, xavfsizlik va tiklash.", ["c1", "c2", "c3"]),
    (0, "Amaliy hujjatlar", "Dissertatsiya, BMI, maqola, ish yuritish hujjatlari; AI va xato tuzatish.", ["e1", "e2", "e3", "e4"]),
]
# kod: (fayl prefiksi, qisqa nom, tayyor)
QISMLAR = {
    "a1": ("a1-interfeys-fayllar", "Interfeys va fayllar", True),
    "a2": ("a2-matn-formatlash-sahifa", "Matn, formatlash, sahifa", False),
    "a3": ("a3-jadval-rasm-obyektlar", "Jadval, rasm va obyektlar", True),
    "b1": ("b1-uslublar-tuzilma", "Uslublar va hujjat tuzilmasi", False),
    "b2": ("b2-havolalar-ilmiy-apparat", "Havolalar va ilmiy apparat", True),
    "b3": ("b3-taqriz-mailmerge-himoya", "Taqriz, Mail Merge va himoya", True),
    "c1": ("c1-maydon-kodlari", "Maydon kodlari", True),
    "c2": ("c2-formalar-vba-shablonlar", "Formalar, VBA va shablonlar", False),
    "c3": ("c3-openxml-xavfsizlik-tiklash", "Open XML, xavfsizlik, tiklash", False),
    "e1": ("e1-akademik-talablar", "Akademik hujjat talablari", True),
    "e2": ("e2-ish-yuritish-talablari", "Davlat ish yuritish talablari", True),
    "e3": ("e3-ai-kengaytma-avtomatlashtirish", "AI, kengaytmalar, avtomatlashtirish", False),
    "e4": ("e4-xato-topish-tuzatish", "Xato topish va tuzatish", False),
}
SKIP_H2 = ("REJA", "MANBALAR", "OCHIQ SAVOLLAR")


# ---------------------------------------------------------------- markdown
def esc(s):
    return html.escape(s, quote=False)


def inline(s):
    codes = []

    def keep(m):
        codes.append(m.group(1))
        return "\x00%d\x00" % (len(codes) - 1)

    s = re.sub(r"`([^`]+)`", keep, s)
    s = esc(s)
    s = re.sub(r"\*\*(.+?)\*\*", r"<b>\1</b>", s)

    def link(m):
        u = m.group(0)
        t = ""
        while u and u[-1] in ".,;:)]":
            t = u[-1] + t
            u = u[:-1]
        return '<a href="%s" target="_blank" rel="noopener noreferrer">%s</a>%s' % (u, short(u), t)

    s = re.sub(r"https?://[^\s<>\"]+", link, s)
    s = re.sub(r"\x00(\d+)\x00", lambda m: "<code>%s</code>" % esc(codes[int(m.group(1))]), s)
    return s


def short(u):
    u = u.replace("https://", "").replace("http://", "")
    return u if len(u) <= 58 else u[:56] + "…"


def cells(line):
    line = line.strip()
    if line.startswith("|"): line = line[1:]
    if line.endswith("|"): line = line[:-1]
    return [c.strip() for c in re.split(r"(?<!\\)\|", line)]


def blocks(lines):
    """Markdown bo'lagini HTML ga o'giradi."""
    out, i, n = [], 0, len(lines)
    para = []

    def flush():
        if para:
            out.append("<p>%s</p>" % inline(" ".join(x.strip() for x in para)))
            para.clear()

    while i < n:
        ln = lines[i]
        st = ln.strip()
        if not st:
            flush(); i += 1; continue
        if st.startswith("```"):
            flush(); buf = []; i += 1
            while i < n and not lines[i].strip().startswith("```"):
                buf.append(lines[i]); i += 1
            i += 1
            out.append("<pre><code>%s</code></pre>" % esc("\n".join(buf)))
            continue
        if st.startswith("|") and i + 1 < n and re.match(r"^\s*\|?[\s:\-|]+\|?\s*$", lines[i + 1]) and "-" in lines[i + 1]:
            flush()
            head = cells(st); i += 2; rows = []
            while i < n and lines[i].strip().startswith("|"):
                rows.append(cells(lines[i])); i += 1
            t = "<div class='tw'><table><thead><tr>%s</tr></thead><tbody>" % "".join("<th>%s</th>" % inline(c) for c in head)
            for r in rows:
                r = (r + [""] * len(head))[:max(len(head), len(r))]
                t += "<tr>%s</tr>" % "".join("<td>%s</td>" % inline(c) for c in r)
            out.append(t + "</tbody></table></div>")
            continue
        m = re.match(r"^(\s*)([-*]|\d+\.)\s+(.*)$", ln)
        if m:
            flush()
            items = []  # (indent, ordered, text)
            while i < n:
                m = re.match(r"^(\s*)([-*]|\d+\.)\s+(.*)$", lines[i])
                if m:
                    items.append([len(m.group(1).replace("\t", "    ")), m.group(2)[0].isdigit(), m.group(3)]); i += 1
                elif lines[i].strip() and lines[i].startswith((" ", "\t")) and items:
                    items[-1][2] += " " + lines[i].strip(); i += 1
                else:
                    break
            out.append(render_list(items))
            continue
        if st.startswith(">"):
            flush(); buf = []
            while i < n and lines[i].strip().startswith(">"):
                buf.append(lines[i].strip().lstrip(">").strip()); i += 1
            out.append("<blockquote>%s</blockquote>" % inline(" ".join(buf)))
            continue
        m = re.match(r"^(#{4,6})\s+(.*)$", st)
        if m:
            flush(); out.append("<h4 class='sub'>%s</h4>" % inline(m.group(2))); i += 1; continue
        if re.match(r"^-{3,}$", st):
            flush(); i += 1; continue
        para.append(ln); i += 1
    flush()
    return "\n".join(out)


def render_list(items):
    res, stack = [], []  # stack: (indent, tag)
    for ind, ordered, text in items:
        tag = "ol" if ordered else "ul"
        while stack and ind < stack[-1][0]:
            res.append("</li></%s>" % stack.pop()[1])
        if stack and ind == stack[-1][0]:
            res.append("</li>")
        elif not stack or ind > stack[-1][0]:
            res.append("<%s>" % tag); stack.append((ind, tag))
        res.append("<li>%s" % inline(text))
    while stack:
        res.append("</li></%s>" % stack.pop()[1])
    return "".join(res)


LBL = re.compile(r"^\*\*([^*]{2,60}?):\*\*\s*(.*)$")


def topic_html(lines):
    """Mavzu tanasi: **Belgi:** bilan boshlangan qismlarni bo'limlarga ajratadi."""
    secs, cur = [], None
    for ln in lines:
        m = LBL.match(ln.strip())
        if m:
            cur = [m.group(1), [m.group(2)] if m.group(2) else []]
            secs.append(cur)
        elif cur is None:
            cur = ["", [ln]]; secs.append(cur)
        else:
            cur[1].append(ln)
    res = []
    for lab, body in secs:
        cls = {"Manba": " src", "Versiya farqlari": " ver", "Eslatmalar va cheklovlar": " note",
               "Klaviatura yorliqlari": " keys"}.get(lab, "")
        inner = blocks(body)
        if not inner.strip():
            continue
        h = "<h4>%s</h4>" % esc(lab) if lab else ""
        res.append("<section class='f%s'>%s%s</section>" % (cls, h, inner))
    return "\n".join(res)


# ---------------------------------------------------------------- manba
def parse_part(code):
    fn = QISMLAR[code][0]
    text = open(os.path.join(SRC, fn + ".md"), encoding="utf-8").read().replace("\r\n", "\n")
    mods, cur_mod, cur_top = [], None, None
    for ln in text.split("\n"):
        if ln.startswith("## "):
            title = ln[3:].strip()
            cur_top = None
            if any(title.upper().startswith(x) for x in SKIP_H2):
                cur_mod = None; continue
            cur_mod = {"title": re.sub(r"^Modul:\s*", "", title), "topics": []}
            mods.append(cur_mod)
        elif ln.startswith("### ") and cur_mod is not None:
            cur_top = {"title": ln[4:].strip(), "lines": []}
            cur_mod["topics"].append(cur_top)
        elif cur_top is not None:
            cur_top["lines"].append(ln)
        elif cur_mod is not None and ln.strip() and not ln.startswith("#"):
            cur_mod.setdefault("intro", []).append(ln)
    return [m for m in mods if m["topics"]]


# ---------------------------------------------------------------- shablon
ICON = {"moon": '<svg class="ic-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg><svg class="ic-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4.2"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>'}

HEAD = """<!doctype html><html lang="uz"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{title} | Hakimov B.M.</title>
<meta name="description" content="{desc}">
<meta name="author" content="Hakimov Bahtiyorjon Muzaffar o'g'li">
<link rel="canonical" href="{site}/word/{fn}">
<meta property="og:title" content="{title}"><meta property="og:description" content="{desc}"><meta property="og:url" content="{site}/word/{fn}"><meta property="og:image" content="{site}/photo.jpg">
<script>try{{var t=localStorage.getItem('eduhakimov.theme');if(t==='dark'||t==='light')document.documentElement.setAttribute('data-theme',t);var r=localStorage.getItem('eduhakimov.rang');if(r)document.documentElement.setAttribute('data-rang',r)}}catch(e){{}}</script>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&family=Unbounded:wght@600;700;800&display=swap"><link rel="stylesheet" href="../dizayn.css"><link rel="stylesheet" href="word.css">
</head><body>
<header class="top"><div class="wrap"><a class="logo" href="../"><i>BH</i><span>Bahtiyorjon Hakimov</span></a><div class="tr"><div data-i18n-sw></div><button class="tema" type="button" data-tema aria-label="Qorong'i rejim">""" + ICON["moon"] + """</button></div></div></header>
"""
FOOT = """<footer class="pg">Muallif: Bahtiyorjon Hakimov. Material rasmiy manbalardan (Microsoft Support, Microsoft Learn, lex.uz va boshqalar) o'z so'zim bilan qayta bayon qilingan; har mavzuda manba havolasi bor. Dastur interfeysi vaqt o'tishi bilan o'zgarishi mumkin.</footer>
</main>
<script src="../i18n.js"></script><script src="../mavzu.js"></script><script src="word.js"></script>
</body></html>"""


def page(fn, title, desc, body):
    return HEAD.format(title=esc(title), desc=esc(desc), site=SITE, fn=fn) + '<main class="w">\n' + body + "\n" + FOOT


def main():
    os.makedirs(OUT, exist_ok=True)
    for f in glob.glob(os.path.join(OUT, "*.html")):
        os.remove(f)
    data, index, stats = {}, [], {"topics": 0, "pages": 0}
    # --- modul sahifalari
    for code, (fn, nm, ready) in QISMLAR.items():
        if not ready:
            continue
        mods = parse_part(code)
        data[code] = mods
        for k, m in enumerate(mods, 1):
            m["slug"] = "%s-%d.html" % (code, k)
    # tartib: prev/next butun darslik bo'ylab (daraja tartibida)
    seq = []
    for lv, nm, ds, codes in DARAJALAR:
        for c in codes:
            for m in data.get(c, []):
                seq.append((c, m))
    for si, (code, m) in enumerate(seq):
        fn, pname, _ = QISMLAR[code]
        lvl = next(l for l in DARAJALAR if code in l[3])
        lvname = ("%d-daraja · %s" % (lvl[0], lvl[1])) if lvl[0] else lvl[1]
        toc, body = [], []
        for t, tp in enumerate(m["topics"], 1):
            tid = "t%d" % t
            toc.append('<a href="#%s">%s</a>' % (tid, esc(tp["title"])))
            body.append("<article class='tp' id='%s'><h2>%s</h2>\n%s\n</article>" % (tid, esc(tp["title"]), topic_html(tp["lines"])))
            nima = ""
            for ln in tp["lines"]:
                mm = LBL.match(ln.strip())
                if mm and mm.group(1) == "Nima":
                    nima = re.sub(r"[*`]", "", mm.group(2))[:150]; break
            index.append([tp["title"], m["title"], code.upper(), m["slug"] + "#" + tid, nima])
            stats["topics"] += 1
        prev = seq[si - 1][1] if si else None
        nxt = seq[si + 1][1] if si + 1 < len(seq) else None
        nav = "<nav class='pn'>%s%s</nav>" % (
            ("<a class='p' href='%s'><small>← Oldingi modul</small><b>%s</b></a>" % (prev["slug"], esc(prev["title"]))) if prev else "<span></span>",
            ("<a class='n' href='%s'><small>Keyingi modul →</small><b>%s</b></a>" % (nxt["slug"], esc(nxt["title"]))) if nxt else "<span></span>")
        h = ("<nav class='bk'><a href='./'>← Word darslik</a><a href='../'>Bosh sahifa</a></nav>"
             "<span class='tag'>%s · %s</span><h1>%s</h1>"
             "<p class='lead'>%d ta mavzu. Har mavzuda: nima, qayerda, qadamlar, klaviatura yorliqlari, cheklovlar va rasmiy manba.</p>"
             "<div class='lay'><aside class='toc'><details open><summary>Mavzular</summary>%s</details></aside><div class='cnt'>%s</div></div>%s"
             % (esc(lvname), esc(code.upper() + " · " + pname), esc(m["title"]), len(m["topics"]), "".join(toc), "\n".join(body), nav))
        open(os.path.join(OUT, m["slug"]), "w", encoding="utf-8").write(
            page(m["slug"], "%s — Word darslik" % m["title"], "Microsoft Word: %s. %s, %s." % (m["title"], lvname, pname), h))
        stats["pages"] += 1
    # --- yorliqlar
    ytext = open(os.path.join(ROOT, "_manba", "word-darslik", "yorliqlar.md"), encoding="utf-8").read().replace("\r\n", "\n")
    secs, cur = [], None
    for ln in ytext.split("\n"):
        if ln.startswith("## "):
            t = ln[3:].strip()
            if any(t.upper().startswith(x) for x in SKIP_H2):
                cur = None; continue
            cur = {"title": t, "lines": []}; secs.append(cur)
        elif cur is not None:
            cur["lines"].append(ln)
    ybody, ytoc = [], []
    for i, s in enumerate(secs, 1):
        ytoc.append('<a href="#y%d">%s</a>' % (i, esc(s["title"])))
        ybody.append("<article class='tp' id='y%d'><h2>%s</h2>\n%s\n</article>" % (i, esc(s["title"]), blocks(s["lines"])))
        index.append([s["title"], "Klaviatura yorliqlari", "D1", "yorliqlar.html#y%d" % i, ""])
        stats["topics"] += 1
    yh = ("<nav class='bk'><a href='./'>← Word darslik</a><a href='../'>Bosh sahifa</a></nav>"
          "<span class='tag'>Yorliqlar · Windows va Mac</span><h1>Word <em>klaviatura yorliqlari</em></h1>"
          "<p class='lead'>Windows va Mac uchun Microsoft rasmiy ro'yxati. Pastdagi qidiruv jadvallar qatorlarini filtrlaydi.</p>"
          "<div class='fl'><input id='yq' type='search' placeholder='Yorliq yoki amalni qidiring: Ctrl+S, saqlash, bold…' aria-label='Yorliqlar qidiruvi'><span id='yc'></span></div>"
          "<div class='lay'><aside class='toc'><details open><summary>Bo'limlar</summary>%s</details></aside><div class='cnt' id='ytab'>%s</div></div>" % ("".join(ytoc), "\n".join(ybody)))
    open(os.path.join(OUT, "yorliqlar.html"), "w", encoding="utf-8").write(
        page("yorliqlar.html", "Word klaviatura yorliqlari (Windows va Mac) — Word darslik", "Microsoft Word klaviatura yorliqlari: Windows, macOS, mobil va veb. Qidiruv bilan.", yh))
    stats["pages"] += 1
    # --- bosh sahifa
    cards = []
    for lv, nm, ds, codes in DARAJALAR:
        rows = []
        for c in codes:
            fn, pname, ready = QISMLAR[c]
            if ready:
                mods = data[c]
                n = sum(len(m["topics"]) for m in mods)
                ml = "".join("<li><a href='%s'>%s<small>%d</small></a></li>" % (m["slug"], esc(m["title"]), len(m["topics"])) for m in mods)
                rows.append("<details class='pt'><summary><i>%s</i><span>%s</span><em>%d mavzu</em></summary><ul class='ml'>%s</ul></details>" % (c.upper(), esc(pname), n, ml))
            else:
                rows.append("<div class='pt soon'><div class='sm'><i>%s</i><span>%s</span><em>tez orada</em></div></div>" % (c.upper(), esc(pname)))
        badge = str(lv) if lv else "+"
        cards.append("<section class='lv l%d'><div class='lh'><b>%s</b><div><h2>%s</h2><p>%s</p></div></div>%s</section>"
                     % (lv, badge, ("%d-daraja · " % lv if lv else "") + esc(nm), esc(ds), "".join(rows)))
    ih = ("<nav class='bk'><a href='../'>← Bosh sahifa</a><a href='yorliqlar.html'>Klaviatura yorliqlari</a></nav>"
          "<span class='tag'>Interaktiv darslik</span>"
          "<h1>Microsoft <em>Word</em> darslik</h1>"
          "<p class='lead'>Uch darajali o'quv qo'llanma: oddiy foydalanuvchidan ekspertgacha. Real akademik (maqola, BMI, dissertatsiya, titul varag'i) va davlat ish yuritish hujjatlari bilan bog'langan; tezkor tugmalar, xatoni topib tuzatish, AI va kengaytmalar ham bor.</p>"
          "<div class='stat'><span><b>%d</b> mavzu</span><span><b>%d</b> sahifa</span><span><b>3</b> daraja</span><span><b>Win + Mac</b> yorliqlar</span></div>"
          "<div class='sq'><input id='q' type='search' placeholder='Mavzu qidiring: jadval, mundarija, Mail Merge, TOC maydoni…' aria-label='Mavzu qidiruvi' autocomplete='off'></div>"
          "<div id='qr' class='qr' hidden></div>"
          "<div class='lvs' id='lvs'>%s</div>"
          "<a class='ykb' href='yorliqlar.html'><b>⌨ Klaviatura yorliqlari</b><span>Windows va Mac, qidiruv bilan →</span></a>"
          "<p class='note2'>Ba'zi bo'limlar hali tayyorlanmoqda («tez orada»): ular tayyor bo'lgach shu yerga qo'shiladi.</p>"
          % (stats["topics"], stats["pages"] + 1, "".join(cards)))
    open(os.path.join(OUT, "index.html"), "w", encoding="utf-8").write(
        page("", "Microsoft Word darslik — 3 daraja", "Microsoft Word bo'yicha uch darajali o'zbekcha darslik: foydalanuvchi, mutaxassis, ekspert. Maydon kodlari, ilmiy apparat, ish yuritish hujjatlari, klaviatura yorliqlari.", ih))
    json.dump(index, open(os.path.join(OUT, "qidiruv.json"), "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
    print("sahifa:", stats["pages"] + 1, "mavzu:", stats["topics"])


if __name__ == "__main__":
    main()
