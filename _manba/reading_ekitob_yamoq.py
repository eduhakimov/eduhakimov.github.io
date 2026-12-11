# -*- coding: utf-8 -*-
"""Reading bosh sahifasiga "Elektron kitoblar" kartalarini qo'shadi (qayta ishga tushirsa ham xavfsiz).
    python -X utf8 _manba/reading_ekitob_yamoq.py"""
import io,os
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
F=os.path.join(R,"lingvix-reading","index.html")
s=io.open(F,encoding="utf-8",newline="").read()
if "EKIT" in s: print("allaqachon bor"); raise SystemExit
eol="\r\n" if "\r\n" in s else "\n"
a=""" + " to'liq matnli"); }))].filter(Boolean));"""
a2="""ts.filter(t => t.full).length + " to'liq matnli"); }))].filter(Boolean));"""
assert s.count(a2)==1
new="""ts.filter(t => t.full).length + " to'liq matnli"); })),
    el('h2', { class: 'sec tight' }, 'Elektron kitoblar', el('small', null, "to'liq matn · ustoz topshirig'i bilan")),
    el('div', { class: 'books', style: 'margin-top:10px' }, EKIT.map((k, i) => el('button', { class: 'book', onclick: () => { location.href = 'kitoblar/#' + k[0]; } }, el('em', null, '0' + (i + 1)), el('strong', null, k[1]), el('small', null, 'Cheryl Pavlik · Heinle, Cengage Learning'), el('small', null, k[2]))))].filter(Boolean));"""
s=s.replace(a2,new)
b="const bookCard = "
assert s.count(b)==1
s=s.replace(b,"const EKIT = [['ht1', 'Hot Topics 1', '14 bob · 191 bet'], ['ht2', 'Hot Topics 2', '14 bob · 190 bet'], ['ht3', 'Hot Topics 3', '14 bob · 217 bet']];"+eol+b)
io.open(F,"w",encoding="utf-8",newline="").write(s); print("qo'shildi")
