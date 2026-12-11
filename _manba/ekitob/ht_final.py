# -*- coding: utf-8 -*-
"""Tuzatilgan bloklardan yakuniy kitob JSON'larini yig'adi."""
import json,os,re,sys
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from ht_core import load,rows_of
from wordfreq import zipf_frequency as z
SP=os.environ["SP"]
OUT=os.environ.get("OUT",os.path.join(SP,"final"))
os.makedirs(OUT,exist_ok=True)

BOOKS={
 "h1":dict(id="ht1",no=1,title="Hot Topics 1",off=9,
   ch=[("Pampered Pets","Love me? Love my dog!",10),("Silly Sports","Can you really call this a sport?",22),("Modern Marriage","Until death do us part?",34),("Shopping","The new drug of choice",46),("Las Vegas","Sin City",58),("Shoplifting","Why is the price tag still on your hat?",70),("Gluttony","You are what you eat!",82),("Get-Rich-Quick Scams","Have I got a deal for YOU!",93),("Sports Doping","Does it matter if you win or lose?",105),("White-Collar Crime","When A LOT just isn't enough!",117),("The Homeless","It's not their choice",130),("Beauty Contests","The business of beauty",141),("Drug Trends","Legal but lethal",153),("Nature","Paradise Lost\u2014Can we get it back?",165)],
   app=[("Appendix","CNN Video Activities",178)],end=191),
 "h2":dict(id="ht2",no=2,title="Hot Topics 2",off=9,
   ch=[("Reality TV","Would you be a survivor?",10),("Violence in Sports","When is a game not a game?",19),("Advertising","We know what you want before you do!",30),("Fashion","You mean you're wearing THAT?",43),("Work","Is it interfering with your life?",53),("Internet Dating","Is this really YOUR photo?",65),("Anger","I'm not angry! You're angry!",76),("Psychics","What do they know that we don't?",88),("Beauty","Mirror, mirror, on the wall",100),("Lying","What's THAT on your resume?",112),("Intelligence","How important is it?",124),("Graffiti","You call this ART?",136),("Child Labor","Who made your sneakers?",148),("Infidelity","Our cheating hearts",160)],
   app=[("Appendix I","Guess Meaning from Context\u2014Matching Exercises",172),("Appendix II","CNN Video Activities",177)],end=190),
 "h3":dict(id="ht3",no=3,title="Hot Topics 3",off=13,
   ch=[("The Cruelty of Strangers","Who can you trust?",14),("Crime and Punishment","Justice for all?",27),("Fertility Now","Babies by design",41),("Gambling","Wanna' bet?",56),("The Disabled","Handicapped? Not us!",67),("Marriage","Why marry just one?",80),("Prostitution","Looking for a good time?",92),("Education","Is everyone cheating?",104),("Gender","Are women weak? Are men necessary?",118),("Immigration","Is it time to shut the door?",132),("Business","Globalization or cultural imperialism?",145),("Sex Education","How much do we need to know?",160),("Cults","Path to God or somewhere else?",174),("Strange Brains","Unlocking the secrets",190)],
   app=[("Appendix","CNN Video Activities",203)],end=217)}

def known(w):
    w=w.lower().strip("'’-")
    return not w or z(w,"en")>0 or ("-" in w and all(z(p,"en")>0 for p in w.split("-") if p)) or (w.endswith("'s") and z(w[:-2],"en")>0)
def unkratio(s):
    ws=re.findall(r"[A-Za-z][A-Za-z'’\-]*[A-Za-z]",s)
    return (sum(1 for w in ws if not known(w))/len(ws)) if ws else 0
def btext(b):
    if b[0]=="tbl": return " ".join(c for r in b[1] for c in r)
    if b[0]=="rd": return " ".join(t for n,t in b[1])
    return b[1]
ROM=re.compile(r"^(?:[ivxl]{1,5})$")
def printed(foot,pdf,off):
    exp=pdf-off
    best=None
    for t in re.findall(r"(?<![\w])(\d{1,3})(?![\w])",foot):
        n=int(t)
        if abs(n-exp)<=2 and (best is None or abs(n-exp)<abs(best-exp)): best=n
    return best
def clean_blocks(bl,opener):
    out=[]
    for b in bl:
        t=btext(b)
        if b[0] in("p","h1","h2") and len(t)>=8 and unkratio(t)>=0.55 and len(t.split())>=2: continue   # axlat
        if re.fullmatch(r"[\W_o0aeqcz•]+",t.strip() or "-") : continue
        out.append(b)
    if opener:
        k=None
        for n,b in enumerate(out[:10]):
            if re.search(r"(?i)\bPREVIEW\b",btext(b)): k=n; break
        if k is not None: out=out[k:]
    return out
def fix_list(b):
    if b[0]=="p" and re.match(r"^(IO|I0)[.)]\s",b[1]): b=["li",b[1].replace("IO.","10.",1).replace("I0.","10.",1)]
    return b
def build(tag):
    cfg=BOOKS[tag]
    pages=json.load(open(os.path.join(SP,"blocksF_%s.json"%tag),encoding="utf-8"))
    starts=[c[2] for c in cfg["ch"]]+[a[2] for a in cfg["app"]]
    secs=[]
    first=starts[0]
    secs.append(dict(kind="front",no=None,t="Kirish qismi",sub="Titul, mundarija, ustozga, minnatdorchilik, rasm manbalari",a=1,z=first-1))
    for n,(t,s,a) in enumerate(cfg["ch"],1):
        nxt=starts[n]
        secs.append(dict(kind="chapter",no=n,t=t,sub=s,a=a,z=nxt-1))
    allst=starts+[cfg["end"]+1]
    for n,(t,s,a) in enumerate(cfg["app"]):
        idx=len(cfg["ch"])+n
        secs.append(dict(kind="appendix",no=None,t=t,sub=s,a=a,z=allst[idx+1]-1))
    by={p["i"]:p for p in pages}
    for sc in secs:
        sc["pages"]=[]
        for i in range(sc["a"],sc["z"]+1):
            p=by.get(i)
            if not p: continue
            bl=[fix_list(b) for b in clean_blocks(p["b"],i==sc["a"] and sc["kind"]!="front")]
            pr=printed(p["f"],i,cfg["off"])
            if pr is None and sc["kind"]!="front": pr=i-cfg["off"]
            if sc["kind"]=="front":
                m=re.search(r"(?<![\w])([ivxl]{1,5})(?![\w])",p["f"]); pr=m.group(1) if m else None
            sc["pages"].append({"i":i,"p":pr,"b":bl})
    return dict(id=cfg["id"],no=cfg["no"],title=cfg["title"],secs=secs)
if __name__=="__main__":
    for tag in BOOKS:
        b=build(tag)
        json.dump(b,open(os.path.join(OUT,b["id"]+".json"),"w",encoding="utf-8"),ensure_ascii=False,separators=(",",":"))
        n=sum(len(s["pages"]) for s in b["secs"]); nb=sum(len(p["b"]) for s in b["secs"] for p in s["pages"])
        print(b["id"],len(b["secs"]),"bo'lim",n,"sahifa",nb,"blok",os.path.getsize(os.path.join(OUT,b["id"]+".json"))//1024,"KB")
