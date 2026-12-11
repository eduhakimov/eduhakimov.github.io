# -*- coding: utf-8 -*-
"""Reading bosh sahifasiga "Hot Topics" kitobini oddiy kitoblar qatoriga qo'shadi (qayta ishga tushirsa ham xavfsiz).
    python -X utf8 _manba/reading_ekitob_yamoq.py"""
import io,os,re
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
F=os.path.join(R,"lingvix-reading","index.html")
s=io.open(F,encoding="utf-8",newline="").read()
if "HOTTOPICS" in s: print("allaqachon bor"); raise SystemExit
# eski variant (alohida "Elektron kitoblar" bo'limi) bo'lsa, olib tashlanadi
s=re.sub(r"const EKIT = .*?\r?\n","",s)
i=s.find("    el('h2', { class: 'sec tight' }, 'Elektron kitoblar'")
if i>=0:
    j=s.index(".filter(Boolean));",i)
    s=s[:i].rstrip()[:-1]+"]"+s[j:]   # oldingi "})),"  ->  "}))]" (ro'yxat yopiladi)
    s=s.replace("})))]"+".filter(Boolean));","}))].filter(Boolean));") if False else s
a="""+ " to'liq matnli"); }))].filter(Boolean));"""
assert s.count(a)==1, "joy topilmadi"
card="""el('button', { class: 'book', onclick: () => { location.href = 'kitoblar/'; } }, el('em', null, '0' + (BOOKS.length + 1)), el('strong', null, 'Hot Topics'), el('small', null, 'Cheryl Pavlik · 3 qism (Hot Topics 1, 2, 3)'), el('small', null, "598 bet · to'liq matn va rasmlar"))"""
s=s.replace(a,"""+ " to'liq matnli"); }).concat(%s))].filter(Boolean));/*HOTTOPICS*/"""%card)
io.open(F,"w",encoding="utf-8",newline="").write(s); print("qo'shildi")
