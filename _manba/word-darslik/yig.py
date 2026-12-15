import re,os,io
D='.'; Q='_qismlar/'
def rd(n): return open(Q+n+'.md',encoding='utf8').read()
parts={'a1':'a1-interfeys-fayllar','a2':'a2-matn-formatlash-sahifa','a3':'a3-jadval-rasm-obyektlar','b1':'b1-uslublar-tuzilma','b2':'b2-havolalar-ilmiy-apparat','b3':'b3-taqriz-mailmerge-himoya','c1':'c1-maydon-kodlari','c2':'c2-formalar-vba-shablonlar','c3':'c3-openxml-xavfsizlik-tiklash','e1':'e1-akademik-talablar','e2':'e2-ish-yuritish-talablari','e3':'e3-ai-kengaytma-avtomatlashtirish','e4':'e4-xato-topish-tuzatish'}
def split(t):
    m=re.search(r'\n## (REJA|MANBALAR|OCHIQ SAVOLLAR)\b',t)
    body=t[:m.start()] if m else t
    def sec(n):
        m=re.search(r'\n## '+n+r'\s*\n(.*?)(?=\n## (?:REJA|MANBALAR|OCHIQ SAVOLLAR)\b|\Z)',t,re.S)
        return m.group(1).strip() if m else ''
    return body.strip(),sec('REJA'),sec('MANBALAR'),sec('OCHIQ SAVOLLAR')
data={}
for k,n in parts.items():
    t=rd(n); body,r,m,o=split(t)
    title=re.match(r'# (.*)',body).group(1).strip()
    body=re.sub(r'^# .*\n','',body,count=1)
    data[k]=(title,body,r,m,o)
def rows(tbl): return [l for l in tbl.split('\n') if l.startswith('|') and not l.startswith('|---') and not l.startswith('| Modul') and not l.startswith('| URL')]
groups=[('1-foydalanuvchi','1-daraja: Foydalanuvchi',['a1','a2','a3']),('2-mutaxassis','2-daraja: Mutaxassis',['b1','b2','b3']),('3-ekspert','3-daraja: Ekspert',['c1','c2','c3']),('4-amaliy-hujjatlar-va-ai','Qo\'shimcha: amaliy hujjat talablari, AI/kengaytmalar, xato tuzatish',['e1','e2','e3','e4'])]
hdr="> Holat: qismlar `_qismlar/` dan `yig.py` skripti bilan yig'ilgan. Manba: faqat rasmiy. Mavzu soni yetarli bo'lmagan qismlar OCHIQ SAVOLLAR da qayd etilgan.\n"
for f,tt,ks in groups:
    out='# %s — yig\'ilgan rasmiy material\n%s\n'%(tt,hdr)
    for k in ks:
        title,body,*_=data[k]
        out+='---\n\n## Qism %s: %s\n\n%s\n\n'%(k.upper(),title,re.sub(r'^> Yig.*\n','',body,count=0).strip())
    open(f+'.md','w',encoding='utf8').write(out)
# reja
out="# Word darslik — o'quv reja (yig'ilgan materiallar bo'yicha)\n\n> Holat: `_qismlar/` dan `yig.py` bilan yig'ilgan; barcha 13 qism REJA/MANBALAR/OCHIQ SAVOLLAR bilan. Manba: faqat rasmiy; 2026-12-12 va 2026-12-15 kunlari ochilgan.\n\nDaraja ↔ qismlar: 1-Foydalanuvchi = a1,a2,a3; 2-Mutaxassis = b1,b2,b3; 3-Ekspert = c1,c2,c3; amaliy qo'shimcha = e1–e4; yorliqlar = d1; imtihon tayanchi = d2 (MO-100/110/101/111).\n\n"
for f,tt,ks in groups:
    out+='## %s\n\n'%tt
    for k in ks:
        title,body,r,m,o=data[k]
        out+='### Qism %s: %s\n\n| Modul | Mavzu | Qisqa tavsif | Manba |\n|---|---|---|---|\n%s\n\n'%(k.upper(),title,'\n'.join(rows(r)))
open('00-reja.md','w',encoding='utf8').write(out)
# manbalar
seen={};
for k in parts:
    for l in rows(data[k][3]):
        c=[x.strip() for x in l.strip('|').split('|')]
        if len(c)>=3 and c[0] not in seen: seen[c[0]]=(c[1],c[2],k)
out="# Manbalar\nBarcha qismlarda ochilgan rasmiy sahifalar (takrorlari birlashtirilgan).\n\nJami noyob URL: %d\n\n| URL | Sahifa nomi | Ko'rilgan sana | Qism |\n|---|---|---|---|\n"%len(seen)
for u in sorted(seen): out+='| %s | %s | %s | %s |\n'%(u,seen[u][0],seen[u][1],seen[u][2])
open('manbalar.md','w',encoding='utf8').write(out)
out="# Ochiq savollar\n\nTopilmagan, ziddiyatli yoki foydalanuvchi hal qilishi kerak bo'lgan narsalar (qismlar bo'yicha).\n\n"
for k,n in parts.items(): out+='## Qism %s (%s)\n\n%s\n\n'%(k.upper(),n,data[k][4])
import os
if os.path.exists('_zaxira/ochiq-savollar.md'):
    _o=open('_zaxira/ochiq-savollar.md',encoding='utf8').read()
    for _k in ('D1','D2'):
        _m=re.search(r'## Qism '+_k+r' .*?(?=\n## Qism |\Z)',_o,re.S)
        if _m: out=out.rstrip()+'\n\n'+_m.group(0).strip()+'\n'
open('ochiq-savollar.md','w',encoding='utf8').write(out)
print({k:len(re.findall(r'^### ',data[k][1],re.M)) for k in data},len(seen))
