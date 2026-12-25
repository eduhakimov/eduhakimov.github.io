# -*- coding: utf-8 -*-
"""Word PDF bilan sahifadagi varaq PDF'ini satrma-satr solishtiradi: python solishtir.py <papka>
X.pdf (Word) va X-varaq.pdf (sahifa). Pastga 3,2 pt, yonga 11 pt dan oshsa (abzasning oxirgi satrida probel varaqda sal tor) yoki satr boshqacha bo'linsa, xato."""
import sys, glob, os, re, pymupdf as fitz
sys.stdout.reconfigure(encoding="utf-8")


def satrlar(p):
    r = []
    for n, b in enumerate(fitz.open(p)):
        S = {}
        for w in b.get_text("words"):
            if re.fullmatch(r"[._]+", w[4]): continue
            k = next((k for k in S if abs(k - w[3]) < 4), w[3]); S.setdefault(k, []).append(w)
        for k in sorted(S):
            W = sorted(S[k]); r.append((n + 1, k, W[0][0], W[-1][2], re.sub(r"[._]{3,}|\s", "", "".join(w[4] for w in W))))
    return r


xato = 0
for v in sorted(glob.glob(os.path.join(sys.argv[1], "*-varaq.pdf"))):
    a, b = satrlar(v.replace("-varaq.pdf", ".pdf")), satrlar(v); nom = os.path.basename(v)[:-10]
    if [(x[0], x[4]) for x in a] != [(x[0], x[4]) for x in b]:
        xato += 1; f = next(((x, y) for x, y in zip(a, b) if (x[0], x[4]) != (y[0], y[4])), (len(a), len(b))); print("XATO", nom, "satr farqi: Word", f[0], "varaq", f[1]); continue
    y = max((abs(p[1] - q[1]), p[4][:30]) for p, q in zip(a, b)); x = max((max(abs(p[2] - q[2]), abs(p[3] - q[3])), p[4][:30]) for p, q in zip(a, b))
    yomon = y[0] > 3.2 or x[0] > 11; xato += yomon
    print("XATO" if yomon else "OK  ", "%-26s %3d satr; eng katta farq: pastga %.1f pt (%s), yonga %.1f pt (%s)" % (nom, len(a), y[0], y[1], x[0], x[1]))
sys.exit(bool(xato))
