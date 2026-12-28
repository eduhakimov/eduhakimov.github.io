"""Lug'at tarjimalaridagi imlo xatolarini tuzatadi: PYTHONUTF8=1 python _manba/imlo_tuzat.py [--sinov]"""
import io, re, sys, collections, json
A = "['ʻʼ‘’`ʽ]"
# butun so'z
BUTUN = """qadli qadrli|aralasggan aralashgan|bermaydugan bermaydigan|buznes biznes|e'tbor e'tibor|kuzatiish kuzatish|mavze maqbara
mug'ombir mug'ambir|mutoiba mutoyiba|mutloq mutlaq|nagaqa nafaqa|ommoviy ommaviy|oqitgan o'qitgan|oqiydigan o'qiydigan|oqimishli o'qimishli
oylashga o'ylashga|pasaib pasayib|kerar kerak|xol hol|xolsa holda|yolida yo'lida|yutkazgan yutqazgan|yutkazmoq yutqazmoq|erda yerda|erdan yerdan
changida chang'ida|to'kka tokka|tolgan to'lgan|kochaga ko'chaga|jidamoq chidamoq|ketgazmoq ketkazmoq|maydlamoq maydalamoq|senariy ssenariy
singigan singgan|singimoq singmoq|sokavijimalka blender|shotka cho'tka|raspovoye raps|xizmaat xizmat|xoxshi xohishi|xohshi xohishi|xoxish xohish|hohish xohish
hoholash xoxolash|hijolat xijolat|huddi xuddi|hayoli xayoli|jiddiyt jiddiy|gruh guruh|ovqatm ovqat|boshamoq bo'shamoq|qutilib qutulib|qutilmoq qutulmoq
tanaffuz tanaffus|tushinib tushunib|tushinrmoq tushunmoq|tushintirmoq tushuntirmoq|uyatchang uyatchan|tayyorlamor tayyorlamoq|rejalashtirilhan rejalashtirilgan
qiziqtirayotgam qiziqtirayotgan|qiziqiarli qiziqarli|kechiqtirmoq kechiktirmoq|changyutkich changyutgich|ajoyiblanarli ajablanarli|ilmiybo'lmagan ilmiy~bo'lmagan
qoqkich qoqqich|roxat rohat|rozgor ro'zg'or|ruhsat ruxsat|tajtiba tajriba|tadbiq tatbiq|qobilyat qobiliyat|qarsgi qarshi|axiyri axiri|antena antenna|jamadon chamadon
etkazmoq yetkazmoq|etishtirilgan yetishtirilgan|etishtiruvchi yetishtiruvchi|soglik sog'liq|soglikni sog'liqni|xaqi haqi""".replace('\n', '|')
# shu harflar bilan boshlangan hamma so'z
BOSH = """axamiyat ahamiyat|baxhslash bahslash|daromod daromad|hayojon hayajon|hashoratlar hasharotlar|izoxla izohla|maxkam mahkam|maxsulot mahsulot|murojat murojaat
muxojir muhojir|muxtoj muhtoj|namoish namoyish|printsip prinsip|sharxla sharhla|shubxa shubha|stratetegik strategik|taasurot taassurot|turberkulyoz tuberkulyoz|vaxshiy vahshiy
vikdonsiz vijdonsiz|xakam hakam|xamdard hamdard|xaqiqat haqiqat|xarakat harakat|xasharot hasharot|xashorat hasharot|xashamat hashamat|xayvon hayvon|xidla hidla|xisob hisob
xoxla xohla|xoyinlik xoinlik|xozir hozir|xokimiyat hokimiyat|xafsala hafsala""".replace('\n', '|')
def rx(w): return re.escape(w).replace("'", A)
Q = [(re.compile(r"(?<![\w'ʻʼ‘’`ʽ])" + rx(a) + (r"(?![\w'ʻʼ‘’`ʽ])" if t else ''), re.I), b.replace('~', ' '))
     for m, t in ((BUTUN, 1), (BOSH, 0)) for a, b in (x.split(' ') for x in m.split('|'))]
SON = collections.Counter()
def tuzat(s):
    for r, b in Q:
        def f(m):
            SON[b] += 1
            return b[0].upper() + b[1:] if m[0][0].isupper() else b
        s = r.sub(f, s)
    s, n = re.subn(r"\b([Vv]oyaga )et(gan|kaz)", r"\1yet\2", s); SON['voyaga yet'] += n
    s, n = re.subn(r"gʺroyib", "g'aroyib", s); SON["g'aroyib"] += n
    s, n = re.subn(r"bog" + A + "orchilik", "bog'dorchilik", s); SON["bog'dorchilik"] += n
    s, n = re.subn(r'("Full of sth","(?:[^"]*",")?)tola"', r'\1to' + "'la\"", s); SON["to'la qator"] += n
    def sav(m):
        SON["to'la savol"] += m[0].count('"tola"'); return m[0].replace('"tola"', '"to\'la"')
    return re.sub(r'\{"q":\d+,(?:(?!\{"q":).)*?"en":"Full of sth".*?(?=\{"q":|</script>|$)', sav, s) if 0 else re.sub(r'\{"q":\d+,"stem":"Full of sth"(?:(?!\{"q":)[^\n])*', sav, s)
if __name__ == '__main__':
    for f in ('lingvix-vocabulary/index.html', 'kutubxona/kitob/lx.json', 'ingliz-oyin.json'):
        if 'vocab' in f:
            import vocabulary_bolish as VB   # so'zlar malumot/ da: yig'ib tuzatiladi, keyin qayta ajratiladi
        s = VB.yigilgan() if 'vocab' in f else io.open(f, encoding='utf-8', newline='').read(); SON.clear(); n = tuzat(s)
        print(f, sum(SON.values()), dict(SON.most_common(200)) if 'vocab' in f else '')
        assert tuzat(n) == n, 'qayta ishlaganda o\'zgardi'
        if '--sinov' not in sys.argv and 'vocab' in f: VB.yoz(n)
        elif '--sinov' not in sys.argv: io.open(f, 'w', encoding='utf-8', newline='').write(n)
