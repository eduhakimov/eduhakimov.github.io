# -*- coding: utf-8 -*-
"""Ikki ustunli sahifalarni bir ustunga aylantiradi: avval chap, keyin o'ng ustun (zona bo'yicha)."""
import statistics,copy
def split_columns(j):
    W,H=j["w"],j["h"]
    L=[l for l in j["lines"] if l["t"].strip()]
    body=[l for l in L if not(l["y0"]>0.935*H and (l["y1"]-l["y0"])<70) and l["y1"]>=0.025*H]
    if len(body)<16: return j
    # yo'lak (gutter) qidirish
    best=None
    for gx in range(int(0.35*W),int(0.65*W),8):
        cross=sum(1 for l in body if l["x0"]<gx-6 and l["x1"]>gx+6)
        if best is None or cross<best[0]: best=(cross,gx)
    cross,g=best
    left=[l for l in body if l["x1"]<=g+6]; right=[l for l in body if l["x0"]>=g-6]
    if len(left)<6 or len(right)<6: return j
    ml=statistics.median(len(l["t"]) for l in left); mr=statistics.median(len(l["t"]) for l in right)
    if ml<22 or mr<22 or cross>0.35*len(body): return j
    # chap/o'ng ustun kengligi: ikkalasi ham yetarlicha keng bo'lsin
    if statistics.median(l["x1"]-l["x0"] for l in left)<0.17*W or statistics.median(l["x1"]-l["x0"] for l in right)<0.17*W: return j
    bar=sorted([l for l in body if l["x0"]<g-6 and l["x1"]>g+6],key=lambda l:l["y0"])
    # zonalar
    bounds=[0]+[x for b in bar for x in(b["y0"],b["y1"])]+[H*3]
    zones=[(bounds[i],bounds[i+1]) for i in range(0,len(bounds),2)]
    out=[]; off=0; emitted=set(); boff=[]
    barset={id(b) for b in bar}
    P=statistics.median(l["y1"]-l["y0"] for l in body)*1.45
    for zi,(za,zb) in enumerate(zones):
        zl=[l for l in left if za<=(l["y0"]+l["y1"])/2<zb and id(l) not in barset]
        zr=[l for l in right if za<=(l["y0"]+l["y1"])/2<zb and id(l) not in barset]
        if len(zl)>=3 and len(zr)>=3:
            lmax=max(l["y1"] for l in zl); rmin=min(l["y0"] for l in zr)
            shift=max(0,lmax-rmin)+1.5*P
        else: shift=0
        ids={id(l) for l in zl}|{id(l) for l in zr}
        for l in body:
            if id(l) in barset or id(l) in ids or not(za<=(l["y0"]+l["y1"])/2<zb): continue
        for l in zl: n=dict(l); n["y0"]+=off; n["y1"]+=off; out.append(n)
        for l in zr: n=dict(l); n["y0"]+=off+shift; n["y1"]+=off+shift; out.append(n)
        # zonadagi boshqa (o'rtadagi) satrlar o'z joyida
        for l in body:
            if id(l) in barset or id(l) in ids: continue
            if za<=(l["y0"]+l["y1"])/2<zb: n=dict(l); n["y0"]+=off+(shift if l["x0"]>=g-6 else 0); n["y1"]+=off+(shift if l["x0"]>=g-6 else 0); out.append(n)
        off+=shift
        for l in zl+zr: emitted.add(id(l))
        for l in body:
            if id(l) not in barset and id(l) not in ids and za<=(l["y0"]+l["y1"])/2<zb: emitted.add(id(l))
        if zi<len(bar):
            b=dict(bar[zi]); b["y0"]+=off; b["y1"]+=off; out.append(b); emitted.add(id(bar[zi])); boff.append(off)
    # barrier qatori bilan bir balandlikdagi satrlar: shu qatorning siljishida
    for l in body:
        if id(l) in emitted: continue
        c=(l["y0"]+l["y1"])/2; o=off
        for bi,b in enumerate(bar):
            if b["y0"]<=c<=b["y1"]: o=boff[bi]; break
        n=dict(l); n["y0"]+=o; n["y1"]+=o; out.append(n); emitted.add(id(l))
    used={id(x) for x in body}
    for l in L:
        if id(l) not in used: n=dict(l); n["y0"]+=off; n["y1"]+=off; out.append(n)
    # tekshiruv: hamma satr hisobga olinganmi
    if len(out)!=len(L): return j
    k=dict(j); k["lines"]=out; k["foot_y"]=0.935*H+off; k["h"]=H+off; k["cols"]=g
    return k
