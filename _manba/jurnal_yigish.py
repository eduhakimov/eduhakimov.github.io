# -*- coding: utf-8 -*-
"""Kunlik jurnalni hamma saytlarning commitlaridan yig'adi. Repo ildizidan:

    py -3.12 -X utf8 _manba/jurnal_yigish.py [boshlanish-kuni]

Har kun uchun _manba/jurnal/YYYY-MM-DD.md faylida <!--COMMITLAR--> belgisidan keyingi qism yangilanadi,
undan oldingi qo'lda yozilgan matnga tegilmaydi. Faqat GitHub'ga ulangan omborlar olinadi.
Chiqarilmagan (push qilinmagan) commitlar "hali chiqarilmagan" deb belgilanadi.
"""
import datetime, glob, io, os, subprocess, sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
PARENT = os.path.dirname(ROOT)
BELGI = "<!--COMMITLAR-->"


def git(d, *a):
    r = subprocess.run(["git", "-c", "safe.directory=*", "-C", d, *a], capture_output=True)
    return r.stdout.decode("utf-8", "replace") if r.returncode == 0 else ""


def main():
    bosh = sys.argv[1] if len(sys.argv) > 1 else (datetime.date.today() - datetime.timedelta(days=1)).isoformat()
    kun = {}
    for g in sorted(glob.glob(os.path.join(PARENT, "*", ".git")) + glob.glob(os.path.join(ROOT, "*", ".git"))):
        d = os.path.dirname(g)
        nom = os.path.basename(d)
        if nom.startswith("_") or not git(d, "remote").strip():
            continue
        yangi = set(git(d, "log", "@{u}..HEAD", "--format=%h").split())
        for q in git(d, "log", "--no-merges", f"--since={bosh}T00:00", "--date=short", "--format=%ad\t%h\t%s").splitlines():
            k, h, s = q.split("\t", 2)
            if k >= bosh:
                kun.setdefault(k, {}).setdefault(nom, []).append(f"- `{h}` {s}" + (" (hali chiqarilmagan)" if h in yangi else ""))
    for k, r in sorted(kun.items()):
        p = os.path.join(HERE, "jurnal", k + ".md")
        eski = io.open(p, encoding="utf-8").read() if os.path.exists(p) else f"# {k}\n\n"
        t = eski.split(BELGI)[0].rstrip() + "\n\n" + BELGI + "\n## Commitlar\n"
        for nom, l in r.items():
            t += f"\n### {nom}\n" + "\n".join(reversed(l)) + "\n"
        io.open(p, "w", encoding="utf-8", newline="\n").write(t)
        print(k, sum(map(len, r.values())), "commit")


if __name__ == "__main__":
    main()
