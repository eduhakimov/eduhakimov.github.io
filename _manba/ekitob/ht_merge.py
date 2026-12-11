# -*- coding: utf-8 -*-
import json,os,re,sys
from wordfreq import zipf_frequency as z
SP=os.environ["SP"]
_c={}
def kn(w):
    w=w.lower().strip("'’-.,;:!?\"()")
    if w in _c: return _c[w]
    r= z(w,"en")>0 or ("-" in w and all(z(p,"en")>0 for p in w.split("-") if p)) or (w.endswith("'s") and z(w[:-2],"en")>0)
    _c[w]=r; return r
def score(texts):
    k=u=0
    for t in texts:
        for w in re.findall(r"[A-Za-z][A-Za-z'’\-]+",t):
            if kn(w): k+=1
            else: u+=1
        junk=len(re.findall(r"[^\w\s.,;:!?'’\"()$%&/\-–—½]",t)); u+=junk/3
    return k-2*u
def ov(a,b):
    vy=min(a["y1"],b["y1"])-max(a["y0"],b["y0"]); hx=min(a["x1"],b["x1"])-max(a["x0"],b["x0"])
    return vy>0.5*min(a["y1"]-a["y0"],b["y1"]-b["y0"]) and hx>0.2*min(a["x1"]-a["x0"],b["x1"]-b["x0"])
def merge(A,*Bs):
    srcs=[A]+list(Bs)
    L=[(si,l) for si,s in enumerate(srcs) for l in s]; n=len(L); par=list(range(n))
    def f(x):
        while par[x]!=x: par[x]=par[par[x]]; x=par[x]
        return x
    for i in range(n):
        for j in range(i+1,n):
            if L[i][0]!=L[j][0] and ov(L[i][1],L[j][1]): par[f(i)]=f(j)
    cl={}
    for i in range(n): cl.setdefault(f(i),[]).append(L[i])
    out=[]
    for c in cl.values():
        groups={}
        for si,l in c: groups.setdefault(si,[]).append(l)
        best=None
        for si,g in sorted(groups.items()):
            sc=score([l["t"] for l in g])+(0.5 if si==0 else 0)
            if best is None or sc>best[0]: best=(sc,g)
        g=best[1]
        if len(groups)>1 or score([l["t"] for l in g])>=-1.5 or re.search(r"\d",g[0]["t"]): out+=g
    return out
for tag in sys.argv[1:]:
    rec=json.load(open(os.path.join(SP,"recovered_%s.json"%tag),encoding="utf-8"))
    od=os.path.join(SP,"ocrM",tag); os.makedirs(od,exist_ok=True); nb=0;tot=0
    N=len([f for f in os.listdir(os.path.join(SP,"ocr3",tag))])
    for k in range(1,N+1):
        ja=json.load(open(os.path.join(SP,"ocr3",tag,"p%03d.json"%k),encoding="utf-8-sig"))
        jb=json.load(open(os.path.join(SP,"ocrC",tag,"p%03d.json"%k),encoding="utf-8-sig"))
        jb0=json.load(open(os.path.join(SP,"ocrB",tag,"p%03d.json"%k),encoding="utf-8-sig"))
        A=list(ja["lines"])
        for a in rec.get(str(k),[]):
            if a.get("m") or (len(re.findall(r"[A-Za-z0-9]",a["t"]))>=3 and not re.fullmatch(r"[•\W\sOoe]+",a["t"])): A.append(a)
        M=merge(A,jb["lines"],jb0["lines"])
        tot+=len(A); nb+=len(M)
        json.dump({"w":ja["w"],"h":ja["h"],"lines":M},open(os.path.join(od,"p%03d.json"%k),"w",encoding="utf-8"),ensure_ascii=False)
    print(tag,"A",tot,"-> M",nb)

