/* Varaq tekshirgich: rasmni alohida oqimda o'qiydi, sahifa qotib qolmaydi. */
importScripts('maket.js?v=1', 'omr.js?v=1');
var oxirgi = null;
onmessage = function (e) {
  var m = e.data, r;
  try {
    if (m.tur === 'oqi') {
      var d = new Uint8ClampedArray(m.buf); r = OMR.oqi(OMR.kulrang(d, m.w, m.h), m.w, m.h, { jonli: m.jonli, navbat: m.navbat, F: true });
      oxirgi = r.ok ? { d: d, w: m.w, h: m.h, F: r.F } : null; delete r.F; postMessage({ id: m.id, r: r });
    } else if (m.tur === 'tekis') {
      if (!oxirgi) { postMessage({ id: m.id, r: null }); return; }
      r = OMR.tekisRasm(oxirgi.d, oxirgi.w, oxirgi.h, oxirgi.F, m.s || 4); postMessage({ id: m.id, r: { buf: r.d.buffer, w: r.w, h: r.h } }, [r.d.buffer]);
    }
  } catch (x) { postMessage({ id: m.id, xato: String(x && x.message || x) }); }
};
