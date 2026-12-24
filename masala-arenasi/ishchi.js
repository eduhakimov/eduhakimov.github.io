/* Masala arenasi: alohida ishchi oqim. Python (Pyodide, MPL-2.0) shu yerda ishlaydi, sahifa qotmaydi. (c) 2026 Hakimov B.M.
   Kirish: {t:'yukla'} | {t:'tekshir',q,kod,s:[{a|g,e|h}]} | {t:'sina',q,kod,arg}
   Chiqish: yuk, tayyor, bosqich, nat, tugadi, sinov, yiqildi */
'use strict';
var ASOS = 'https://cdn.jsdelivr.net/pyodide/v0.26.4/full/';
var JAMI = 13670000, olindi = 0, oxirgi = 0;   // ochilgan holdagi hajm (bayt), foiz uchun
var py = null, H = null;
function ayt(o) { self.postMessage(o); }
var asl = self.fetch.bind(self);
self.fetch = function (u, o) {                 // yuklanish foizini sanash uchun
  return asl(u, o).then(function (r) {
    if (!r.ok || !r.body || py) { return r; }
    var oq = r.body.pipeThrough(new TransformStream({ transform: function (b, c) {
      olindi += b.byteLength; var f = Math.min(99, Math.round(olindi / JAMI * 100));
      if (f !== oxirgi) { oxirgi = f; ayt({ t: 'yuk', f: f }); } c.enqueue(b);
    } }));
    return new Response(oq, { status: r.status, statusText: r.statusText, headers: r.headers });
  });
};
var KOD = String.raw`
import sys, io, json, copy, zlib, time, random, builtins, traceback

class _Chiq(io.TextIOBase):
    def __init__(self): self.b = []; self.n = 0
    def write(self, s):
        if self.n < 8000:
            self.b.append(s[:8000 - self.n])
        self.n += len(s)
        return len(s)
    def ol(self):
        s = "".join(self.b); k = self.n > 8000
        self.b = []; self.n = 0
        return s + ("\n..." if k else "")
_c = _Chiq()

def _input(*a): raise EOFError("input")

def _qisqa(v, n=400):
    try: r = repr(v)
    except Exception as e: r = "?"
    return r if len(r) <= n else r[:n] + "..."

def _norm(v):
    if isinstance(v, (list, tuple)): return [_norm(x) for x in v]
    if isinstance(v, dict): return {k: _norm(x) for k, x in v.items()}
    return v

def _teng(a, b):
    if isinstance(a, bool) != isinstance(b, bool): return False
    if isinstance(a, (int, float)) and isinstance(b, (int, float)):
        return a == b or (isinstance(a, float) and abs(a - b) < 1e-9)
    return type(a) is type(b) and a == b

def _tur(v): return "NoneType" if v is None else type(v).__name__

def _tashxis(r, e, chiq):
    """Javob nega to'g'ri emasligi haqida umumiy ishora (to'g'ri javobning o'zi aytilmaydi)."""
    if r is None: return "nonep" if chiq.strip() else "none"
    x = _norm(r)
    son = lambda v: isinstance(v, (int, float)) and not isinstance(v, bool)
    if son(e):
        if not son(x): return "tur:int:" + _tur(r)
        if isinstance(x, float) and x != int(x): return "kasr"
        if abs(x - e) == 1: return "birga"
        return "katta" if x > e else "kichik"
    if type(x) is not type(e): return "tur:" + _tur(e) + ":" + _tur(r)
    if isinstance(e, bool): return "teskari"
    if isinstance(e, list):
        if len(x) != len(e): return "uzun" if len(x) > len(e) else "qisqa"
        try:
            if sorted(x) == sorted(e): return "tartib"
        except TypeError: pass
        return "qisman"
    if isinstance(e, dict):
        if set(x) != set(e): return "kalit"
        return "qisman"
    if isinstance(e, str):
        if x.strip().lower() == e.strip().lower(): return "harf"
        if len(x) != len(e): return "uzun" if len(x) > len(e) else "qisqa"
        return "qisman"
    return "qisman"

def _xato(e):
    q = 0; tur = type(e).__name__; m = str(e)
    if isinstance(e, SyntaxError) and e.filename == "yechim.py": q = e.lineno or 0
    else:
        for fr in traceback.extract_tb(e.__traceback__):
            if fr.filename == "yechim.py": q = fr.lineno
    if isinstance(e, NameError) and getattr(e, "name", None):
        m = e.name + "|" + m
        import difflib
        ns = list(_hol.get("ns", {})) + dir(builtins)
        y = difflib.get_close_matches(e.name, [n for n in ns if not n.startswith("_")], 1, .75)
        if y: m = y[0] + "|" + m
        else: m = "|" + m
    return {"tur": tur, "m": m[:400], "q": q}

_hol = {}
def _tayyorla(kod):
    sys.stdout = sys.stderr = _c; builtins.input = _input; _c.ol()
    sys.setrecursionlimit(1000)
    ns = {"__name__": "yechim"}; _hol.clear(); _hol["ns"] = ns
    try:
        exec(compile(kod, "yechim.py", "exec"), ns)
    except BaseException as e:
        return json.dumps({"x": _xato(e), "chiq": _c.ol()})
    if not callable(ns.get("yechim")): return json.dumps({"yoq": 1, "chiq": _c.ol()})
    return json.dumps({"chiq": _c.ol()})

def _argla(s):
    s = json.loads(s)
    m = {"__builtins__": {k: getattr(builtins, k) for k in ("range", "sorted", "list", "min", "max")}}
    if "g" in s: m["R"] = random.Random(2026)
    _hol["a"] = eval(s.get("g") or s["a"], m); _hol["s"] = s

def _bitta():
    s = _hol["s"]
    if "b" in s: s["e"] = int(s["b"])
    f = _hol["ns"]["yechim"]; a = _hol.pop("a")
    t = time.perf_counter()
    try:
        r = f(*a)
    except BaseException as e:
        return json.dumps({"ok": 0, "x": _xato(e), "ms": (time.perf_counter() - t) * 1000, "chiq": _c.ol()})
    ms = (time.perf_counter() - t) * 1000
    chiq = _c.ol()
    try:
        if "h" in s: ok = zlib.crc32(repr(_norm(r)).encode()) == s["h"]
        else: ok = _teng(_norm(r), s["e"])
    except Exception: ok = False
    d = {"ok": int(ok), "ms": ms, "chiq": chiq}
    if not ok:
        d["r"] = _qisqa(r); d["d"] = "qisman" if "h" in s else _tashxis(r, s["e"], chiq)
    return json.dumps(d)

def _sina(arg):
    try:
        a = eval("(" + arg + "\n,)" if arg.strip() else "()", {})
    except BaseException as e:
        return json.dumps({"arg": 1, "x": {"tur": type(e).__name__, "m": str(e)[:300], "q": 0}})
    t = time.perf_counter()
    try: r = _hol["ns"]["yechim"](*a)
    except BaseException as e: return json.dumps({"x": _xato(e), "chiq": _c.ol()})
    return json.dumps({"r": _qisqa(r, 3000), "ms": (time.perf_counter() - t) * 1000, "chiq": _c.ol()})

def _tezlik():
    eng = 9
    for _ in range(3):
        t = time.perf_counter(); s = 0
        for i in range(100000): s += i % 7
        eng = min(eng, time.perf_counter() - t)
    return eng * 1000
`;
var yuklash = null;
function yukla() {
  return yuklash || (yuklash = Promise.resolve().then(function () {
    ayt({ t: 'yuk', f: 1 });
    importScripts(ASOS + 'pyodide.js');
    return loadPyodide({ indexURL: ASOS });
  }).then(function (p) {
    p.runPython(KOD); H = {};
    ['_tayyorla', '_argla', '_bitta', '_sina', '_tezlik'].forEach(function (n) { H[n] = p.globals.get(n); });
    py = p; ayt({ t: 'tayyor' });
  }));
}
function qiymat(e) { return /recursion|call stack|RangeError/i.test(String(e)) ? 'RecursionError' : /memory|allocation/i.test(String(e)) ? 'MemoryError' : 'SystemError'; }
self.onmessage = function (ev) {
  var m = ev.data;
  yukla().then(function () {
    if (m.t === 'yukla') { return; }
    var q = m.q, i = -1, d;
    try {
      ayt({ t: 'bosqich', q: q, i: -1, k: H._tezlik() });
      d = JSON.parse(H._tayyorla(m.kod)); d.t = 'kod'; d.q = q; ayt(d);
      if (d.x || d.yoq) { ayt({ t: 'tugadi', q: q }); return; }
      if (m.t === 'sina') {
        d = JSON.parse(H._sina(m.arg)); d.t = 'sinov'; d.q = q; ayt(d); return;
      }
      for (i = 0; i < m.s.length; i++) {
        H._argla(JSON.stringify(m.s[i]));
        ayt({ t: 'bosqich', q: q, i: i });
        d = JSON.parse(H._bitta()); d.t = 'nat'; d.q = q; d.i = i; ayt(d);
        if (!d.ok) { break; }
      }
      ayt({ t: 'tugadi', q: q });
    } catch (e) { ayt({ t: 'yiqildi', q: q, i: i, tur: qiymat(e), m: String(e).slice(0, 300) }); }
  }, function (e) { yuklash = null; ayt({ t: 'yuklanmadi', m: String(e).slice(0, 200) }); });
};
