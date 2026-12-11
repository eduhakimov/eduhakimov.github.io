# -*- coding: utf-8 -*-
import json,os,re,itertools
from wordfreq import zipf_frequency as z
SP=os.environ["SP"]
CONF={"t":"irlf","i":"tlj1","l":"it1I","r":"nti","n":"rhu","m":"n","u":"nv","c":"eo","e":"co","o":"c0a","a":"oe","h":"bn","b":"h","f":"t","j":"i","v":"y","y":"v","d":"c","g":"q","q":"g","k":"h","s":"5"}
def zf(w): return z(w,"en")
def cands(w):
    lw=w.lower(); out=set()
    for i,ch in enumerate(lw):
        for r in CONF.get(ch,""):
            out.add(lw[:i]+r+lw[i+1:])
    for i in range(len(lw)):                       # rn->m, m->rn
        if lw[i:i+2]=="rn": out.add(lw[:i]+"m"+lw[i+2:])
        if lw[i]=="m": out.add(lw[:i]+"rn"+lw[i+1:])
        if lw[i:i+2]=="vv": out.add(lw[:i]+"w"+lw[i+2:])
        if lw[i:i+2]=="tn": out.add(lw[:i]+"m"+lw[i+2:])
        if lw[i:i+2]=="ii": out.add(lw[:i]+"u"+lw[i+2:])
        if lw[i] in "tr" :                          # ortiqcha harf
            out.add(lw[:i]+lw[i+1:])
    for i in range(len(lw)):                       # kamaygan i/t
        for r in "it": out.add(lw[:i]+r+lw[i:])
    for a,b in (("cl","d"),("d","cl"),("ri","n"),("n","ri"),("li","h"),("h","li"),("tt","u"),("ct","d"),("rr","n"),("in","m"),("ni","m"),("ol","d"),("ii","n"),("lt","h")):
        for m in re.finditer(a,lw): out.add(lw[:m.start()]+b+lw[m.end():])
    out.discard(lw)
    return out
def best(w):
    cs=[(zf(c),c) for c in cands(w) if zf(c)>=2.5 and c.isalpha()]
    cs.sort(reverse=True)
    if not cs: return None
    if len(cs)>1 and cs[0][0]-cs[1][0]<0.6: return ("AMBIG",[c for _,c in cs[:4]])
    return ("OK",cs[0][1])
unk=json.load(open(os.path.join(SP,"unk.json")))
ok={};amb={};none=[]
for w,c in unk.items():
    if not re.fullmatch(r"[a-z]+",w): none.append((w,c)); continue
    r=best(w)
    if not r: none.append((w,c))
    elif r[0]=="OK": ok[w]=(r[1],c)
    else: amb[w]=(r[1],c)
json.dump({"ok":ok,"amb":amb,"none":none},open(os.path.join(SP,"fixplan.json"),"w"),ensure_ascii=False)
print(len(ok),len(amb),len(none))
print("OK:",{k:v[0] for k,v in list(ok.items())})
print("AMB:",{k:v[0] for k,v in amb.items()})
