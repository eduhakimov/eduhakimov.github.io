# -*- coding: utf-8 -*-
import json,os,re,collections
SP=os.environ["SP"]
ff=json.load(open(os.path.join(SP,"fixfinal.json")))
MAN={"agamst":"against","chddren":"children","childrgn":"children","clarifr":"clarify","identifring":"identifying","identifr":"identify","dcvcloping":"developing","frrther":"further","garncs":"games","legimitze":"legitimize","powefful":"powerful","powerfil":"powerful","powerfill":"powerful","poverw":"poverty","problens":"problems","proccdurcs":"procedures","prozram":"program","ptofessprs":"professors","rcmovc":"remove","reconunend":"recommend","reqtures":"requires","short-cerm":"short-term","successfid":"successful","thinlc":"think","tryma":"trying","vcar":"year","vcars":"years","wbcte":"where","woere":"where","wtnntng":"winning","wtnning":"winning","exacdy":"exactly","fictor":"factor","dupters":"chapters","fbrever":"forever","fiad":"had","hapter":"Chapter","evemhing":"everything","eveMhing":"everything","eveo'thing":"everything","evewthing":"everything","evetything":"everything","decnmtnaltze":"decriminalize","nents":"ments","permissionre":"permission"}
SUB=[("n•ansmitted","transmitted"),("su•engthened","strengthened"),("conu•aception","contraception"),("conu•oversial","controversial"),("contfaception","contraception"),("vo cabulary","vocabulary"),("(weFd)","(weed)"),("sü•ategy","strategy"),("psycholog.","psychology.")]
def fixtext(s):
    for a,b in SUB: s=s.replace(a,b)
    def rep(m):
        w=m.group(0); lw=w.lower()
        if w in MAN: return MAN[w]
        if lw in ff["ok"]:
            r=ff["ok"][lw]
            return r.capitalize() if w[0].isupper() else r
        return w
    return re.sub(r"[A-Za-z][A-Za-z'’\-]*[A-Za-z]|[A-Za-z]",rep,s)
json.dump({"MAN":MAN,"SUB":SUB},open(os.path.join(SP,"manual.json"),"w"),ensure_ascii=False)
if __name__=="__main__":
    n=0
    for tag in ("h1","h2","h3"):
        b=json.load(open(os.path.join(SP,"blocks_%s.json"%tag),encoding="utf-8"))
        for p in b:
            nb=[]
            for blk in p["b"]:
                if blk[0]=="tbl": blk=[blk[0],[[fixtext(c) for c in r] for r in blk[1]]]
                elif blk[0]=="rd": blk=[blk[0],[[x,fixtext(t)] for x,t in blk[1]]]
                else: blk=[blk[0],fixtext(blk[1])]
                nb.append(blk)
            p["b"]=nb
        json.dump(b,open(os.path.join(SP,"blocksF_%s.json"%tag),"w",encoding="utf-8"),ensure_ascii=False)
    print("ok")
