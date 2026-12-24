"""Sayt xaritasini avtomatik yaratadi.
   python scripts/sitemap_qurish.py
   Natija (asosiy ombor ildizida):
     sitemap.xml          - sitemap-INDEKS (qidiruv robotlari uchun kirish nuqtasi)
     sitemap-asosiy.xml   - asosiy ombordagi barcha sahifalar (word/ ham, chunki u shu manzil ostida)
   Qo'shni kurs omborlari: o'zining sitemap.xml fayli bo'lsa indeksga havola qilinadi,
   bo'lmasa bosh sahifasi sitemap-asosiy.xml ga qo'shiladi.
   Kiritilmaydi: noindex sahifalar, _ bilan boshlanuvchi papkalar, scripts, word/panel, eski nusxalar."""
import datetime, os, re, subprocess, sys
from xml.sax.saxutils import escape

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PARENT = os.path.dirname(ROOT)
HOST = "https://eduhakimov.github.io"

SKIP_DIRS = {"scripts", "node_modules", "audio", "panel", "eski", "i18n", "data", "logo", "qidiruv", "pc", "img"}
SKIP_SIBLINGS = {"eduhakimov.github.io", "eduhakimov.github.io-ru", "lingvix-reading-qoralama", "oquv-materiallar",
                 "lingvix-listening-a2", "lingvix-listening-b1-pet", "lingvix-listening-b2", "lingvix-listening-starters",
                 "dizayn", "dasturlash-qurish", "savodxonlik-qurish", "test-master",
                 "afsun-arena", "hujjatlar-sahifasi"}  # oxirgi ikkisi: saytda ochilmaydi (404)
NOINDEX = re.compile(r"<meta[^>]+name=[\"']robots[\"'][^>]*noindex", re.I)

def lastmod(path):
    return datetime.date.fromtimestamp(os.path.getmtime(path)).isoformat()

def page_url(rel):
    rel = rel.replace(os.sep, "/")
    if rel == "index.html":
        return HOST + "/"
    if rel.endswith("/index.html"):
        return HOST + "/" + rel[: -len("index.html")]
    return HOST + "/" + rel

def kuzatilgan():
    """Git'ga qo'shilgan sahifalar (asosiy ombor va uning ichidagi alohida omborlar: word/ va hokazo).
    Hali commit qilinmagan qoralamalar xaritaga tushmaydi: saytda ular 404 bo'ladi."""
    out = set()
    ichki = [d + "/" for d in os.listdir(ROOT) if os.path.isdir(os.path.join(ROOT, d, ".git"))]
    for old in [""] + ichki:
        papka = os.path.join(ROOT, old).replace(os.sep, "/").rstrip("/")
        r = subprocess.run(["git", "-c", "safe.directory=" + papka, "-c", "core.quotepath=off", "ls-files", "*.html"],
                           cwd=papka, capture_output=True, check=True)
        out |= {old + x for x in r.stdout.decode("utf-8").splitlines()}
    return out

def scan_main():
    out, bor = [], kuzatilgan()
    for base, dirs, files in os.walk(ROOT):
        rel_dir = os.path.relpath(base, ROOT)
        dirs[:] = [d for d in dirs if not d.startswith((".", "_")) and d not in SKIP_DIRS]
        for f in files:
            if not f.endswith(".html") or f in ("404.html", "offline.html"):
                continue
            p = os.path.join(base, f)
            rel = f if rel_dir == "." else os.path.join(rel_dir, f)
            if rel.replace(os.sep, "/") not in bor:
                continue
            try:
                head = open(p, encoding="utf-8", errors="ignore").read(6000)
            except OSError:
                continue
            if NOINDEX.search(head):
                continue
            out.append((page_url(rel), lastmod(p)))
    return sorted(out)

def chiqarilgan(papka):
    """Ombor GitHub'ga kamida bir marta push qilinganmi (origin/... belgisi bor)."""
    g = os.path.join(papka, ".git")
    if os.path.isdir(os.path.join(g, "refs", "remotes", "origin")):
        return True
    try:
        return "refs/remotes/origin/" in open(os.path.join(g, "packed-refs"), encoding="utf-8").read()
    except OSError:
        return False

def siblings():
    sm, plain = [], []
    for d in sorted(os.listdir(PARENT)):
        full = os.path.join(PARENT, d)
        if d.startswith((".", "_")) or d in SKIP_SIBLINGS or not os.path.isdir(full):
            continue
        if os.path.exists(os.path.join(full, "nashr", "index.html")):  # naqsh-ustasi: ochiq qismi nashr/ ichida
            full = os.path.join(full, "nashr")
        if not os.path.exists(os.path.join(full, "index.html")):
            continue
        if not chiqarilgan(full):  # hali push qilinmagan kurs: Google 404 ko'rmasin
            continue
        s = os.path.join(full, "sitemap.xml")
        if os.path.exists(s):
            sm.append((f"{HOST}/{d}/sitemap.xml", lastmod(s)))
        else:
            plain.append((f"{HOST}/{d}/", lastmod(os.path.join(full, "index.html"))))
    return sm, plain

def main():
    pages = scan_main()
    sm, plain = siblings()
    have = {u for u, _ in pages}
    pages += [x for x in plain if x[0] not in have]
    body = "".join(
        f"  <url><loc>{escape(u)}</loc><lastmod>{m}</lastmod>{'<priority>1.0</priority>' if u == HOST + '/' else ''}</url>\n"
        for u, m in sorted(pages))
    with open(os.path.join(ROOT, "sitemap-asosiy.xml"), "w", encoding="utf-8", newline="\n") as f:
        f.write('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + body + "</urlset>\n")
    idx = [(f"{HOST}/sitemap-asosiy.xml", datetime.date.today().isoformat())] + sm
    with open(os.path.join(ROOT, "sitemap.xml"), "w", encoding="utf-8", newline="\n") as f:
        f.write('<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
                "".join(f"  <sitemap><loc>{escape(u)}</loc><lastmod>{m}</lastmod></sitemap>\n" for u, m in idx) + "</sitemapindex>\n")
    # robots.txt: indeksdan tashqari har bir xarita alohida e'lon qilinadi. Google indeks faylini
    # o'qiy olmasa ham (Search Console'da "Couldn't fetch" bo'lgan), qolganlarini mustaqil topadi.
    rp = os.path.join(ROOT, "robots.txt")
    qator = [q for q in open(rp, encoding="utf-8").read().splitlines() if q.strip() and not q.lower().startswith("sitemap:")]
    with open(rp, "w", encoding="utf-8", newline="\n") as f:
        f.write("\n".join(qator + [""] + [f"Sitemap: {HOST}/sitemap.xml"] + [f"Sitemap: {u}" for u, _ in idx]) + "\n")
    print(f"sitemap-asosiy.xml: {len(pages)} sahifa; indeks: {len(idx)} sitemap ({len(sm)} kurs xaritasi, {len(plain)} oddiy)")

if __name__ == "__main__":
    main()
