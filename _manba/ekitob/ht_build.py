# -*- coding: utf-8 -*-
"""OCR qatorlaridan (Windows OCR, 300 dpi) sahifa bloklarini quradi."""
import json,glob,os,re,statistics,sys
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from ht_core import load,rows_of
from ht_cols import split_columns

LIST=re.compile(r"^(\(?\d{1,2}|[a-hA-H]|[IVX]{1,4})[.)]\s+\S")
NUMFIX={"IO":10,"I0":10,"lO":10,"l0":10}
def tonum(s):
    s=s.strip()
    if re.fullmatch(r"\d{1,3}",s): return int(s)
    t=s.replace("I","1").replace("l","1").replace("O","0").replace("S","5").replace("o","0")
    if re.fullmatch(r"\d{1,3}",t) and s not in ("I","l"): return int(t)
    if s in ("I","l","|"): return 1
    return None
LNRE=re.compile(r"^(\d{1,3}|IO|I|l)\s+(\S.*)$")
def is_ln(r,hb):
    """qator boshidagi chekka raqami (5,10,15...): (son, qolgan matn) yoki None"""
    it=r["items"]; t=" ".join(i["t"] for i in it)
    m=LNRE.match(t)
    if not m: return None
    s=m.group(1); n=tonum(s)
    if n is None or not (n==1 or (n%5==0 and 5<=n<=200)): return None
    if n==1 and not m.group(2)[0].isupper(): return None
    return (n,m.group(2))
def titlecase(t):
    w=t.split()
    if not 1<=len(w)<=7 or t[-1] in ".,;" : return False
    small={"of","the","a","an","and","or","to","in","on","for","from","with","at","by","is","are","your","you","what","how","why","who","do","does","it","as","vs."}
    return all(x[0].isupper() or x.lower() in small or not x[0].isalpha() for x in w) and w[0][0].isupper()

def build_page(j,hb):
    j=split_columns(j) if os.environ.get('NOCOLS')!='1' else j
    H=j["h"]; W=j["w"]; FY=j.get('foot_y',0.935*H)
    rows=rows_of(j)
    body=[];foot=[]
    for r in rows:
        if r["y0"]>=FY and r["h"]<70: foot.append(r)
        elif r["y1"]<0.025*H: continue
        else: body.append(r)
    pitch=[b["c"]-a["c"] for a,b in zip(body,body[1:]) if 0<b["c"]-a["c"]<130]
    P=statistics.median(pitch) if pitch else 62
    nln=sum(1 for r in body if is_ln(r,hb) and is_ln(r,hb)[0]!=1)
    rdmode=nln>=2
    blocks=[]; cur=None; prev=None
    def flush():
        nonlocal cur
        if cur: blocks.append(cur); cur=None
    for r in body:
        it=r["items"]; L_=is_ln(r,hb) if rdmode else None; ln=L_[0] if L_ else None
        tabbed=any(b["x0"]-a["x1"]>3.2*hb for a,b in zip(it,it[1:])) and not ln
        txt=" ".join(i["t"] for i in it) if not tabbed else None
        if ln: txt=L_[1]
        gap=(r["c"]-prev["c"]) if prev else 999
        big=r["h"]>=1.5*hb and not (rdmode and r["h"]<64)
        if tabbed:
            cells=[]; c=it[0]["t"]
            for a,b in zip(it,it[1:]):
                if b["x0"]-a["x1"]>3.2*hb: cells.append(c); c=b["t"]
                else: c+=" "+b["t"]
            cells.append(c)
            if cur and cur[0]=="tbl" and gap<2.6*P: cur[1].append(cells)
            else: flush(); cur=["tbl",[cells]]
        elif big and len(txt.split())<=9:
            if cur and cur[0]=="h1" and gap<1.6*P: cur[1]+=" "+txt
            else: flush(); cur=["h1",txt]
        elif rdmode and (ln or r["h"]>=1.12*hb and len(txt)>20) and not titlecase(txt) :
            if cur and cur[0]=="rd" and gap<1.9*P: cur[1].append([ln,txt])
            else: flush(); cur=["rd",[[ln,txt]]]
        elif cur and cur[0]=="rd" and gap<1.3*P and not (titlecase(txt) and len(it)==1 and gap>1.25*P):
            cur[1].append([ln,txt])
        else:
            m=LIST.match(txt)
            sub=titlecase(txt) and len(it)==1 and gap>1.25*P and not m
            if sub: flush(); blocks.append(["h2",txt]); cur=None
            elif m:
                flush(); cur=["li",txt]
            elif cur and cur[0] in("p","li") and gap<1.75*P:
                cur[1]+="\n"+txt
            else:
                flush(); cur=["p",txt]
        prev=r
    flush()
    ft=" ".join(" ".join(i["t"] for i in r["items"]) for r in foot)
    return blocks,ft

def build_book(tag,hb):
    pages=load(os.path.join(os.environ["SP"],"ocrM",tag))
    out=[]
    for k,j in enumerate(pages,1):
        b,f=build_page(j,hb); out.append({"i":k,"b":b,"f":f})
    return out
if __name__=="__main__":
    tag,hb=sys.argv[1],float(sys.argv[2])
    book=build_book(tag,hb)
    json.dump(book,open(os.path.join(os.environ["SP"],"blocks_%s.json"%tag),"w",encoding="utf-8"),ensure_ascii=False)
    # text dump
    L=[]
    for p in book:
        L.append("\n=========== PDF %d | footer: %s"%(p["i"],p["f"]))
        for b in p["b"]:
            if b[0]=="tbl": L.append("[TBL] "+" // ".join(" | ".join(r) for r in b[1]))
            elif b[0]=="rd": L.append("[RD] "+" ".join(((str(n)+"⟩ ") if n else "")+t for n,t in b[1]))
            else: L.append("[%s] %s"%(b[0].upper(),b[1].replace("\n"," ")))
    open(os.path.join(os.environ["SP"],"dump_%s.txt"%tag),"w",encoding="utf-8").write("\n".join(L))
    print(tag,len(book),"pages")
