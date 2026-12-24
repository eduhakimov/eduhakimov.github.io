/* Kitob o'qish zali: PDF faqat foydalanuvchi qurilmasida ochiladi va saqlanadi (IndexedDB). (c) Hakimov B.M. */
import * as P from "https://cdn.jsdelivr.net/npm/pdfjs-dist@4.10.38/build/pdf.min.mjs";
P.GlobalWorkerOptions.workerSrc = "https://cdn.jsdelivr.net/npm/pdfjs-dist@4.10.38/build/pdf.worker.min.mjs";
const D = window.KZ_T, lang = () => { const l = (document.documentElement.lang || "uz").slice(0, 2); return D[l] ? l : "uz"; }, T = k => D[lang()][k] || D.uz[k] || k;
const $ = (s, r = document) => r.querySelector(s), esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const el = (h) => { const t = document.createElement("template"); t.innerHTML = h.trim(); return t.content.firstChild; };
/* --- ombor --- */
const db = new Promise((ok, no) => { const r = indexedDB.open("eduhakimov-kutubxona", 1); r.onupgradeneeded = () => { r.result.createObjectStore("kitob", { keyPath: "id" }); r.result.createObjectStore("fayl"); }; r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); });
const tx = async (st, m, f) => { const d = await db; return new Promise((ok, no) => { const t = d.transaction(st, m), q = f(t.objectStore(st)); t.oncomplete = () => ok(q && q.result); t.onerror = t.onabort = () => no(t.error); }); };
const all = () => tx("kitob", "readonly", s => s.getAll()), putB = b => tx("kitob", "readwrite", s => s.put(b));
/* --- javon --- */
async function shelf() {
  const L = (await all()).sort((a, b) => b.t - a.t), box = $("#kzShelf"); box.innerHTML = ""; $("#kzMy").hidden = !L.length;
  for (const b of L) {
    const e = el(`<div class="kz-b"><button class="op" type="button"><span class="cv"><img alt="" src="${b.cover}"></span><b>${esc(b.name)}</b><small>${b.page} / ${b.n} ${T("page")}${b.links.length ? " · " + b.links.length + " " + T("lesk") : ""}</small></button><button class="rm" type="button" aria-label="${esc(T("del") + ": " + b.name)}">×</button></div>`);
    $(".op", e).onclick = () => open(b.id);
    $(".rm", e).onclick = async () => { if (confirm(T("delq") + "\n" + b.name)) { await tx("kitob", "readwrite", s => s.delete(b.id)); await tx("fayl", "readwrite", s => s.delete(b.id)); shelf(); } };
    box.append(e);
  }
}
async function add(files, kat) {
  const m = $("#kzMsg"); let last;
  for (const f of files) {
    if (!/pdf$/i.test(f.type) && !/\.pdf$/i.test(f.name)) { m.textContent = T("notpdf"); continue; }
    m.textContent = T("load");
    try {
      const buf = await f.arrayBuffer(), id = f.name + "|" + f.size, old = (await all()).find(x => x.id === id);
      if (!old) {
        const d = await P.getDocument({ data: buf.slice(0) }).promise, pg = await d.getPage(1), v = pg.getViewport({ scale: 360 / pg.getViewport({ scale: 1 }).width }), c = document.createElement("canvas"); c.width = v.width; c.height = v.height;
        await pg.render({ canvasContext: c.getContext("2d"), viewport: v }).promise;
        await tx("fayl", "readwrite", s => s.put(new Blob([buf], { type: "application/pdf" }), id));
        await putB({ id, name: f.name.replace(/\.pdf$/i, "").replace(/_+/g, " "), n: d.numPages, page: 1, t: Date.now(), cover: c.toDataURL("image/jpeg", .82), ink: {}, notes: [], marks: [], links: [], kat }); d.destroy();
        if (navigator.storage && navigator.storage.persist) navigator.storage.persist();
      }
      last = id; m.textContent = "";
    } catch (e) { m.textContent = e && e.name === "PasswordException" ? T("pass") : e && /quota/i.test(e.name) ? T("quota") : T("bad"); }
  }
  await shelf(); if (last && files.length === 1) open(last);
}
/* --- kitoblar katalogi --- */
const KAT = window.KZ_KAT, KI = { dwu: ["kitob", 0], ht1: ["kitob", 1], ht2: ["kitob", 2], ht3: ["kitob", 3], en1: ["mavzu", 0], en2: ["mavzu", 1], en3: ["mavzu", 2], en4: ["mavzu", 3] };
const KR = { tm: /test ?master/, tyv: /test.your.voc/, nav: /navigate/ };
const getBog = async () => bog = bog || await (await fetch("bog.json?v=1")).json();
const mine = (b, id) => { if (b.kat) return b.kat === id; const nm = b.name.toLowerCase(), q = KI[id]; if (!q) return !!KR[id] && KR[id].test(nm); const x = bog && bog[q[0]][q[1]]; return !!x && (!x.n || x.n === b.n) && new RegExp(x.re).test(nm); };
async function book(id) {
  const [name, url] = KAT[id], q = KI[id]; let L = [], err = 0;
  if (url) try { const g = await getBog(); L = q ? g[q[0]][q[1]].l : g.test.map(x => [x[0] + ". " + x[1], x[2]]); } catch (_) { err = 1; }
  const own = (await all()).find(b => mine(b, id));
  const m = el(`<dialog class="kz-bk" aria-label="${esc(name)}"><header><img src="muqova/${id}.webp?v=1" alt="" width="60" height="80"><h2>${esc(name)}</h2><button type="button" class="x" aria-label="${esc(T("close"))}">×</button></header><div class="ac">${url ? `<a class="kz-btn" href="${esc(url)}">${T("k_open")}</a>` : ""}<button type="button" class="kz-btn ${url ? "gh" : ""}" data-pdf>${T(own ? "k_pdf" : "k_add")}</button><input type="file" accept="application/pdf,.pdf" hidden></div>${err || !url ? `<p>${T(err ? "k_err" : "k_no")}</p>` : `<input class="q" type="text" enterkeyhint="search" placeholder="${esc(T("k_f"))}" aria-label="${esc(T("k_f"))}"><ol>${L.map(l => `<li><a href="${esc(l[1])}">${esc(l[0])}</a></li>`).join("")}</ol>`}</dialog>`);
  const f = $("input[type=file]", m); m.onclose = () => m.remove(); $(".x", m).onclick = () => m.close(); m.onclick = v => { if (v.target === m) m.close(); };
  $("[data-pdf]", m).onclick = () => { if (own) { m.close(); open(own.id); } else f.click(); };
  f.onchange = () => { if (f.files.length) { const F = [...f.files]; m.close(); add(F, id === "ielts" ? undefined : id); } };
  const s = $(".q", m); if (s) s.oninput = () => { const w = s.value.trim().toLowerCase(); m.querySelectorAll("li").forEach(x => x.hidden = !x.textContent.toLowerCase().includes(w)); };
  document.body.append(m); m.showModal();
}
document.querySelectorAll("[data-kitob]").forEach(b => b.onclick = () => book(b.dataset.kitob));
/* tanish kitobga raqamli darslarni o'zi ulaydi (bog.json) */
let bog; const norm = s => s.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
async function match(b) {
  try { await getBog(); } catch (_) { return; }
  const nm = b.name.toLowerCase(), k = bog.kitob.find((x, i) => x.n === b.n && (b.kat ? KI[b.kat] && KI[b.kat][0] === "kitob" && KI[b.kat][1] === i : new RegExp(x.re).test(nm))), m = /^\s*(\d{1,3})\s*[-.]\s*(.+)$/.exec(b.name), t = m && bog.test.find(x => x[0] === +m[1] && norm(x[1]).slice(0, 14) === norm(m[2]).slice(0, 14));
  b.pick = (bog.mavzu.find((x, i) => b.kat ? KI[b.kat] && KI[b.kat][0] === "mavzu" && KI[b.kat][1] === i : new RegExp(x.re).test(nm)) || {}).l || null;
  if (b.bog) return; if (k) b.links.push(...k.l.map(l => ({ s: l[0], u: l[1], a: l[2], b: l[3] }))); else if (t) b.links.push({ s: t[1], u: t[2], a: 1, b: b.n });
  if (k || t) { b.bog = 1; await putB(b); }
}
/* --- o'quvchi oynasi --- */
const I = { back: "M15 5l-7 7 7 7", prev: "M15 5l-7 7 7 7", next: "M9 5l7 7-7 7", sel: "M5 3l6 17 2.500-6.500L20 11z", pen: "M4 20l1-5L16 4l4 4L9 19z", hi: "M4 21h16M7 16l-1-4L15 3l5 5-9 9z", line: "M5 19L19 5", box: "M4 6h16v12H4z", er: "M8 20h12M4 14L14 4l6 6-9 9H8z", note: "M5 4h14v11l-5 5H5zM14 20v-5h5", laser: "M12 9v6M9 12h6M12 2v3M12 19v3M2 12h3M19 12h3", spot: "M12 7a5 5 0 100 10 5 5 0 000-10zM12 1v2M12 21v2M1 12h2M21 12h2", cur: "M4 4h16M6 4v9h12V4M12 13v7", undo: "M8 5L4 9l4 4M4 9h10a6 6 0 010 12h-3", trash: "M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13", zin: "M11 4a7 7 0 100 14 7 7 0 000-14zM21 21l-5-5M8 11h6M11 8v6", zout: "M11 4a7 7 0 100 14 7 7 0 000-14zM21 21l-5-5M8 11h6", fit: "M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5", two: "M12 5v15M3 5h18v15H3z", moon: "M20 14A8 8 0 0110 4a8 8 0 1010 10z", mark: "M7 3h10v18l-5-4-5 4z", side: "M3 5h18v14H3zM15 5v14", full: "M8 3H3v5M16 3h5v5M8 21H3v-5M16 21h5v-5", time: "M12 6a8 8 0 100 16 8 8 0 000-16zM12 10v4l3 2M9 2h6" };
const ib = (a, k, x = "") => `<button class="kz-i ${x}" type="button" data-a="${a}" title="${esc(T(k))}" aria-label="${esc(T(k))}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${I[a] || I[k]}"/></svg></button>`;
const COL = ["#e5342b", "#1769e0", "#12924a", "#111111", "#ffd21f", "#ff8a1f"];
let R, B, doc, st, busy = 0, tab = "th", timer, thObs, saveT;
const TOOLS = ["sel", "pen", "hi", "line", "box", "er", "note", "laser"];
const save = () => { clearTimeout(saveT); saveT = setTimeout(() => B && putB(B), 350); };
async function open(id) {
  const L = await all(); B = L.find(x => x.id === id); const f = await tx("fayl", "readonly", s => s.get(id)); if (!B || !f) return;
  B.t = Date.now(); await match(B); doc = await P.getDocument({ data: await f.arrayBuffer(), cMapUrl: "https://cdn.jsdelivr.net/npm/pdfjs-dist@4.10.38/cmaps/", cMapPacked: true, standardFontDataUrl: "https://cdn.jsdelivr.net/npm/pdfjs-dist@4.10.38/standard_fonts/" }).promise;
  st = { t: "sel", c: "#e5342b", w: 3, two: B.two == null ? innerWidth > 1100 && innerWidth > innerHeight * 1.3 : B.two, z: 0, fit: innerWidth < 760 ? "width" : "page", bg: 0, q: "", undo: [] };
  R && R.remove(); R = el(`<div class="kz" role="dialog" aria-modal="true" aria-label="${esc(B.name)}" data-t="sel">
<div class="kz-top">${ib("back", "back")}<span class="nm">${esc(B.name)}</span><span class="kz-tm" hidden></span>${ib("time", "time", "big")}<span class="kz-seg" role="group" aria-label="${esc(T("view"))}"><button type="button" data-a="v1" title="${esc(T("v1"))} (1)">${T("v1")}</button><button type="button" data-a="v2" title="${esc(T("v2"))} (2)">${T("v2")}</button></span>${ib("moon", "moon")}${ib("mark", "mark")}${ib("side", "side")}${ib("full", "full")}</div>
<div class="kz-st" tabindex="0"><div class="kz-in"></div></div><aside class="kz-sd" hidden><div class="kz-tb" role="tablist">${["th", "toc", "find", "my", "les"].map(k => `<button type="button" role="tab" data-tab="${k}">${T("t_" + k)}</button>`).join("")}</div><div class="kz-bd"></div></aside><section class="kz-fr" hidden><div><b></b><a class="kz-i" target="_blank" rel="noopener" style="color:inherit;text-decoration:none">↗</a><button class="kz-i" type="button" data-a="frx" aria-label="${T("close")}">×</button></div><iframe title="${T("t_les")}" allow="fullscreen; autoplay"></iframe></section>
<div class="kz-bar">${ib("prev", "prev")}<span class="kz-pg"><input inputmode="numeric" aria-label="${T("page")}"> / ${doc.numPages}</span>${ib("next", "next")}<span class="kz-sep"></span>${TOOLS.map(k => ib(k, k)).join("")}<span class="kz-sep"></span>${COL.map(c => `<button class="kz-c" type="button" style="--c:${c}" data-c="${c}" aria-label="${T("color")} ${c}"></button>`).join("")}<input class="kz-w" type="range" min="1" max="12" value="3" aria-label="${T("width")}"><span class="kz-sep"></span>${ib("undo", "undo")}${ib("trash", "trash")}<span class="kz-sep"></span>${ib("spot", "spot")}${ib("cur", "cur")}<span class="kz-sep"></span>${ib("zout", "zout")}<select class="kz-z" aria-label="${esc(T("zoom"))}"><option value="cur" hidden></option><option value="page">${T("zpage")}</option><option value="width">${T("zwidth")}</option>${[50, 75, 100, 125, 150, 200, 300, 400].map(z => `<option value="${z}">${z}%</option>`).join("")}</select>${ib("zin", "zin")}</div></div>`);
  document.body.append(R); document.documentElement.style.overflow = "hidden"; document.documentElement.classList.add("kz-on"); bind(); ui(); await draw(); $(".kz-st", R).focus();
}
function close() { if (document.fullscreenElement) document.exitFullscreen(); clearInterval(timer); putB(B).then(shelf); doc.destroy(); R.remove(); R = null; document.documentElement.style.overflow = ""; document.documentElement.classList.remove("kz-on"); }
const pages = () => { let p = B.page; if (!st.two) return [p]; if (p === 1) return [1]; p -= p % 2; return p + 1 <= doc.numPages ? [p, p + 1] : [p]; };
function go(p) { p = Math.max(1, Math.min(doc.numPages, p | 0)); B.page = p; save(); $(".kz-st", R).scrollTo(0, 0); draw(); }
const step = d => { const p = pages(); go(d > 0 ? p[p.length - 1] + 1 > doc.numPages ? p[0] : p[p.length - 1] + 1 : st.two && p[0] > 2 ? p[0] - 2 : p[0] - 1); };
async function draw() {
  const my = ++busy, S = $(".kz-st", R), ps = pages(), g = await Promise.all(ps.map(n => doc.getPage(n))); if (my !== busy || !R) return;
  const b = g.map(p => p.getViewport({ scale: 1 })), W = S.clientWidth - 32 - (ps.length - 1) * 4, H = S.clientHeight - 32, tw = b.reduce((a, v) => a + v.width, 0), mh = Math.max(...b.map(v => v.height)), fit = st.fit === "width" ? W / tw : Math.min(W / tw, H / mh), k = st.k = st.z ? st.z : fit, fr = document.createDocumentFragment(), jobs = [];
  g.forEach((p, i) => {
    const v = p.getViewport({ scale: k }), dpr = Math.min(devicePixelRatio || 1, 2, 5000 / Math.max(v.width, v.height)), e = el(`<div class="kz-p" data-p="${ps[i]}" style="width:${v.width}px;height:${v.height}px"><canvas class="pdf"></canvas><div class="kz-tl"></div><canvas class="ink"></canvas></div>`), c = $(".pdf", e), n = $(".ink", e);
    c.width = n.width = v.width * dpr | 0; c.height = n.height = v.height * dpr | 0; fr.append(e);
    jobs.push(async () => { await p.render({ canvasContext: c.getContext("2d"), viewport: v, transform: [dpr, 0, 0, dpr, 0, 0] }).promise; if (my !== busy) return; const tl = $(".kz-tl", e); tl.style.setProperty("--scale-factor", k); const t = new P.TextLayer({ textContentSource: await p.getTextContent(), container: tl, viewport: v }); await t.render(); hl(tl); });
    setTimeout(() => ink(e)); notes(e);
  });
  const N = $(".kz-in", R); N.replaceChildren(fr); $(".kz-pg input", R).value = ps.join("-"); ui(); lessons();
  for (const j of jobs) await j().catch(() => { });
  if (tab === "th" && !$(".kz-sd", R).hidden) side();
}
function hl(tl) { const q = st.q.toLowerCase(); if (q) tl.querySelectorAll("span").forEach(s => { const t = s.textContent, i = t.toLowerCase().indexOf(q); if (i >= 0 && !s.children.length) s.innerHTML = esc(t.slice(0, i)) + "<mark>" + esc(t.slice(i, i + q.length)) + "</mark>" + esc(t.slice(i + q.length)); }); }
/* belgilar: koordinatalar sahifaga nisbatan 0..1 */
function ink(e, live) {
  const c = $(".ink", e), x = c.getContext("2d"), w = c.width, h = c.height; x.clearRect(0, 0, w, h); x.lineCap = x.lineJoin = "round";
  for (const s of (B.ink[e.dataset.p] || []).concat(live || [])) {
    x.globalAlpha = s.t === "hi" ? .42 : 1; x.strokeStyle = s.c; x.lineWidth = s.w * w / (s.t === "hi" ? 260 : 900); x.beginPath(); const a = s.p;
    if (s.t === "box" && a[1]) x.rect(a[0][0] * w, a[0][1] * h, (a[1][0] - a[0][0]) * w, (a[1][1] - a[0][1]) * h);
    else a.forEach((q, i) => i ? x.lineTo(q[0] * w, q[1] * h) : x.moveTo(q[0] * w, q[1] * h)); if (a.length === 1) x.lineTo(a[0][0] * w + .1, a[0][1] * h); x.stroke();
  } x.globalAlpha = 1;
}
function notes(e) { e.querySelectorAll(".kz-n").forEach(n => n.remove()); B.notes.forEach((n, i) => { if (n.p != e.dataset.p) return; const b = el(`<button class="kz-n" type="button" style="left:${n.x * 100}%;top:${n.y * 100}%" title="${esc(n.s)}" aria-label="${esc(T("note") + ": " + n.s)}">${i + 1}</button>`); b.onclick = v => { v.stopPropagation(); note(n); }; e.append(b); }); }
function note(n, fresh) {
  const d = el(`<dialog class="kz-dl"><form method="dialog"><textarea aria-label="${T("note")}" placeholder="${T("notep")}"></textarea><button class="kz-btn" value="ok">${T("save")}</button><button class="kz-i" style="width:100%" value="del">${T("del")}</button></form></dialog>`), a = $("textarea", d); a.value = n.s; R.append(d); d.showModal(); a.focus();
  d.onclose = () => { n.s = a.value.trim(); if (d.returnValue === "del" || !n.s) B.notes = B.notes.filter(z => z !== n); else if (fresh && !B.notes.includes(n)) B.notes.push(n); d.remove(); save(); R.querySelectorAll(".kz-p").forEach(notes); if (tab === "my") side(); };
}
function bind() {
  const S = $(".kz-st", R); let cur, pt, pe, sx, multi = 0;
  const at = (v, e) => { const r = e.getBoundingClientRect(); return [(v.clientX - r.left) / r.width, (v.clientY - r.top) / r.height]; };
  const rub = (e, q) => { const L = B.ink[e.dataset.p] || [], r = e.clientHeight / e.clientWidth, seg = (a, b) => { const X = b[0] - a[0], Y = (b[1] - a[1]) * r, l = X * X + Y * Y, u = l ? Math.max(0, Math.min(1, ((q[0] - a[0]) * X + (q[1] - a[1]) * r * Y) / l)) : 0; return Math.hypot(q[0] - a[0] - u * X, (q[1] - a[1]) * r - u * Y); }, hit = s => { let p = s.p; if (s.t === "box" && p[1]) { const [a, b] = p; p = [a, [b[0], a[1]], b, [a[0], b[1]], a]; } return p.some((z, i) => seg(p[Math.max(0, i - 1)], z) < .014); }, K = L.filter(s => !hit(s)); if (K.length !== L.length) { st.undo.push([e.dataset.p, L]); B.ink[e.dataset.p] = K; ink(e); save(); } };
  S.addEventListener("pointerdown", v => {
    if (v.target.closest(".kz-n,.kz-cur,.kz-go")) return; const e = v.target.closest(".kz-p"); sx = [v.clientX, v.clientY, v.pointerType];
    if (st.t === "note" && e) { const q = at(v, e); return note({ p: +e.dataset.p, x: q[0], y: q[1], s: "" }, 1); }
    if (!e || !["pen", "hi", "line", "box", "er"].includes(st.t) || v.button) return; v.preventDefault(); S.setPointerCapture(v.pointerId); pe = e; pt = v.pointerId;
    if (st.t === "er") return rub(e, at(v, e)); cur = { t: st.t, c: st.c, w: st.w, p: [at(v, e)] }; ink(e, cur);
  });
  S.addEventListener("pointermove", v => {
    if (st.t === "laser" || st.spot) { const l = $(".kz-ls", R); if (l) { l.style.left = v.clientX + "px"; l.style.top = v.clientY + "px"; } const q = $(".kz-sp", R); if (q) { const r = S.getBoundingClientRect(); q.style.setProperty("--x", v.clientX - r.left + "px"); q.style.setProperty("--y", v.clientY - r.top + "px"); } }
    if (v.pointerId !== pt || !pe) return; if (st.t === "er") return rub(pe, at(v, pe)); if (!cur) return;
    (v.getCoalescedEvents && v.getCoalescedEvents().length ? v.getCoalescedEvents() : [v]).forEach(z => { const q = at(z, pe); if (st.t === "line" || st.t === "box") cur.p[1] = q; else cur.p.push(q); }); ink(pe, cur);
  });
  const up = v => { if (v.pointerId === pt && cur) { if (cur.p.length > 1 || cur.t === "pen") { const k = pe.dataset.p, L = B.ink[k] || []; st.undo.push([k, L]); cur.p = cur.p.map(q => q.map(n => Math.round(n * 1e4) / 1e4)); B.ink[k] = L.concat(cur); save(); } ink(pe); } else if (sx && sx[2] === "touch" && st.t === "sel" && !st.z && Math.abs(v.clientX - sx[0]) > 70 && Math.abs(v.clientY - sx[1]) < 60 && !String(getSelection())) step(v.clientX < sx[0] ? 1 : -1); cur = pe = pt = sx = null; };
  S.addEventListener("pointerup", up); S.addEventListener("pointercancel", () => { if (pe) ink(pe); cur = pe = pt = sx = null; });
  S.addEventListener("wheel", v => { if (v.ctrlKey) { v.preventDefault(); zoom(v.deltaY < 0 ? 1.12 : .89); } }, { passive: false });
  R.addEventListener("click", v => {
    const b = v.target.closest("button"); if (!b) return; if (b.dataset.c) { st.c = b.dataset.c; if (!["pen", "hi", "line", "box"].includes(st.t)) tool("pen"); return ui(); } if (b.dataset.tab) { tab = b.dataset.tab; return side(); } const a = b.dataset.a; if (a) act(a);
  });
  $(".kz-w", R).oninput = v => { st.w = +v.target.value; };
  $(".kz-z", R).onchange = v => { const x = v.target.value; if (x === "page" || x === "width") { st.z = 0; st.fit = x; } else st.z = +x / 100 * 96 / 72; draw(); v.target.blur(); };
  S.addEventListener("dblclick", v => { if (st.t !== "sel" || v.target.closest(".kz-tl span,.kz-n")) return; if (st.z) { st.z = 0; draw(); } else zoom(2); });
  const pi = $(".kz-pg input", R); pi.onchange = () => { const n = parseInt(pi.value); n ? go(n) : draw(); pi.blur(); };
}
function tool(t) { st.t = t; R.dataset.t = t; $(".kz-ls", R)?.remove(); if (t === "laser") R.append(el('<i class="kz-ls"></i>')); ui(); }
function zoom(f) { st.z = Math.max(.3, Math.min(6, (st.z || st.k) * f)); draw(); }
function act(a) {
  if (TOOLS.includes(a)) return tool(a); const S = $(".kz-st", R);
  if (a === "back") close(); else if (a === "prev") step(-1); else if (a === "next") step(1); else if (a === "zin") zoom(1.2); else if (a === "zout") zoom(1 / 1.2); else if (a === "fit") { st.z = 0; st.fit = "page"; draw(); } else if (a === "v1" || a === "v2") { st.two = B.two = a === "v2"; st.z = 0; save(); draw(); }
  else if (a === "moon") { st.bg = (st.bg + 1) % 3; R.style.setProperty("--pf", ["none", "sepia(.45) brightness(.94)", "invert(.9) hue-rotate(180deg)"][st.bg]); R.style.setProperty("--ib", st.bg === 2 ? "normal" : "multiply"); }
  else if (a === "mark") { const p = B.page, i = B.marks.indexOf(p); i < 0 ? B.marks.push(p) : B.marks.splice(i, 1); B.marks.sort((x, y) => x - y); save(); if (tab === "my") side(); }
  else if (a === "side") { const s = $(".kz-sd", R); s.hidden = !s.hidden; if (!s.hidden) side(); draw(); }
  else if (a === "full") document.fullscreenElement ? document.exitFullscreen() : R.requestFullscreen && R.requestFullscreen();
  else if (a === "undo") { const u = st.undo.pop(); if (u) { B.ink[u[0]] = u[1]; save(); const e = $(`.kz-p[data-p="${u[0]}"]`, R); e && ink(e); } }
  else if (a === "trash") pages().forEach(p => { if ((B.ink[p] || []).length) { st.undo.push([p, B.ink[p]]); B.ink[p] = []; save(); ink($(`.kz-p[data-p="${p}"]`, R)); } });
  else if (a === "spot") { st.spot = !st.spot; $(".kz-sp", R)?.remove(); if (st.spot) { const q = el('<div class="kz-sp"></div>'); q.style.cssText = `inset:auto;position:fixed;pointer-events:none`; const r = S.getBoundingClientRect(); Object.assign(q.style, { left: r.left + "px", top: r.top + "px", width: r.width + "px", height: r.height + "px" }); q.style.setProperty("--r", Math.min(r.width, r.height) / 4 + "px"); R.append(q); } }
  else if (a === "cur") { const c = $(".kz-cur", R); if (c) c.remove(); else { const n = el(`<div class="kz-cur" role="separator" aria-label="${T("cur")}" style="position:fixed"></div>`), r = S.getBoundingClientRect(); Object.assign(n.style, { left: r.left + "px", right: innerWidth - r.right + "px", bottom: innerHeight - r.bottom + "px", height: r.height / 2 + "px" }); n.onpointerdown = v => { n.setPointerCapture(v.pointerId); n.onpointermove = z => { n.style.height = Math.max(26, Math.min(r.height, r.bottom - z.clientY)) + "px"; }; n.onpointerup = () => { n.onpointermove = null; }; }; R.append(n); } }
  else if (a === "time") { const t = $(".kz-tm", R); clearInterval(timer); if (!t.hidden) { t.hidden = true; return ui(); } const m = parseFloat(prompt(T("mins"), "10")); if (!m) return; let e = Date.now() + m * 6e4; t.hidden = false; const f = () => { const s = Math.max(0, Math.round((e - Date.now()) / 1000)); t.textContent = (s / 60 | 0) + ":" + String(s % 60).padStart(2, "0"); t.classList.toggle("end", s < 11); if (!s) clearInterval(timer); }; f(); timer = setInterval(f, 500); }
  else if (a === "frx") { const f = $(".kz-fr", R); f.hidden = true; $("iframe", f).src = "about:blank"; draw(); }
  if (R) ui();
}
function ui() {
  const on = { [st.t]: 1, v1: !st.two, v2: st.two, moon: st.bg > 0, mark: B.marks.includes(B.page), side: !$(".kz-sd", R).hidden, spot: st.spot, cur: !!$(".kz-cur", R), time: !$(".kz-tm", R).hidden };
  R.querySelectorAll("[data-a]").forEach(b => { if (b.dataset.a in on || TOOLS.includes(b.dataset.a) || ["spot", "cur", "mark", "side", "v1", "v2", "moon", "time"].includes(b.dataset.a)) b.setAttribute("aria-pressed", !!on[b.dataset.a]); });
  R.querySelectorAll(".kz-c").forEach(b => b.setAttribute("aria-pressed", b.dataset.c === st.c)); const p = pages(); $("[data-a=prev]", R).disabled = p[0] === 1; $("[data-a=next]", R).disabled = p[p.length - 1] === doc.numPages; $("[data-a=undo]", R).disabled = !st.undo.length;
  const zs = $(".kz-z", R); if (st.k) { zs.options[0].textContent = Math.round(st.k * 72 / 96 * 100) + "%"; zs.value = st.z ? "cur" : st.fit; }
}
/* --- yon panel --- */
const row = (t, s, f, x) => { const r = el(`<div class="kz-li"><button class="g" type="button">${esc(t)}${s ? `<small>${esc(s)}</small>` : ""}</button>${x ? `<button class="x" type="button" aria-label="${T("del")}">×</button>` : ""}</div>`); $(".g", r).onclick = f; if (x) $(".x", r).onclick = x; return r; };
async function side() {
  const bd = $(".kz-bd", R); R.querySelectorAll("[data-tab]").forEach(b => b.setAttribute("aria-selected", b.dataset.tab === tab)); thObs && thObs.disconnect(); bd.innerHTML = "";
  if (tab === "th") {
    const g = el('<div class="kz-th"></div>'), ps = pages(); thObs = new IntersectionObserver(L => L.forEach(async v => { if (!v.isIntersecting || v.target.dataset.ok) return; v.target.dataset.ok = 1; const p = await doc.getPage(+v.target.dataset.n), w = p.getViewport({ scale: 1 }), q = p.getViewport({ scale: 220 / w.width }), c = document.createElement("canvas"); c.width = q.width; c.height = q.height; $("i", v.target).append(c); p.render({ canvasContext: c.getContext("2d"), viewport: q }).promise.catch(() => { }); }), { root: bd, rootMargin: "300px" });
    for (let n = 1; n <= doc.numPages; n++) { const b = el(`<button type="button" data-n="${n}"${ps.includes(n) ? ' aria-current="page"' : ""}><i></i><small>${n}</small></button>`); b.onclick = () => go(n); g.append(b); thObs.observe(b); } bd.append(g); const c = $("[aria-current]", g); c && c.scrollIntoView({ block: "center" });
  } else if (tab === "toc") {
    const o = await doc.getOutline(); if (tab !== "toc") return; if (!o || !o.length) return void (bd.innerHTML = `<p>${T("notoc")}</p>`);
    const f = (L, d) => L.forEach(i => { const r = row(i.title, "", async () => { const z = typeof i.dest === "string" ? await doc.getDestination(i.dest) : i.dest; if (z) go(await doc.getPageIndex(z[0]) + 1); }); r.style.paddingLeft = d * 14 + "px"; bd.append(r); if (i.items && d < 3) f(i.items, d + 1); }); f(o, 0);
  } else if (tab === "find") {
    const i = el(`<input type="search" placeholder="${T("findp")}" aria-label="${T("t_find")}">`), out = el("<div></div>"); i.value = st.q; let job = 0; bd.append(i, out);
    i.onchange = async () => { const q = st.q = i.value.trim(), my = ++job, k = q.toLowerCase(); out.innerHTML = q ? `<p>${T("load")}</p>` : ""; if (!q) return draw(); let n = 0, any = 0; const box = []; for (let p = 1; p <= doc.numPages && my === job && R; p++) { const t = (await (await doc.getPage(p)).getTextContent()).items.map(z => z.str).join(" ").replace(/\s+/g, " "); any += t.length; const j = t.toLowerCase().indexOf(k); if (j >= 0) { n++; box.push(row(p + " " + T("page"), "…" + t.slice(Math.max(0, j - 40), j + q.length + 50) + "…", () => go(p))); } } if (my !== job || !R) return; out.innerHTML = n ? "" : `<p>${T(any < 40 ? "scan" : "nofind")}</p>`; out.append(...box); draw(); }; i.focus();
  } else if (tab === "my") {
    const x = el(`<div class="two"><button class="kz-btn" type="button">${T("exp")}</button><button class="kz-btn" type="button">${T("imp")}</button></div>`), [e, m] = x.children; bd.append(x);
    e.onclick = () => { const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([JSON.stringify({ kz: 1, name: B.name, n: B.n, ink: B.ink, notes: B.notes, marks: B.marks, links: B.links })], { type: "application/json" })); a.download = B.name + " - " + T("t_my") + ".json"; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); };
    m.onclick = () => { const f = el('<input type="file" accept=".json,application/json">'); f.onchange = async () => { try { const j = JSON.parse(await f.files[0].text()); if (!j.kz || typeof j.ink !== "object" || !Array.isArray(j.notes)) throw 0; if (!confirm(T("impq"))) return; B.ink = j.ink; B.notes = j.notes.map(n => ({ p: +n.p, x: +n.x, y: +n.y, s: String(n.s) })); B.marks = (j.marks || []).map(Number); B.links = (j.links || []).filter(l => /^https?:\/\//.test(l.u)); save(); draw(); side(); } catch (_) { alert(T("bad")); } }; f.click(); };
    B.marks.forEach(p => bd.append(row(p + " " + T("page"), T("mark"), () => go(p), () => { B.marks = B.marks.filter(z => z !== p); save(); ui(); side(); }))); B.notes.slice().sort((a, b) => a.p - b.p).forEach(n => bd.append(row(n.s, n.p + " " + T("page"), () => go(n.p), () => { B.notes = B.notes.filter(z => z !== n); save(); draw(); side(); })));
    if (!B.marks.length && !B.notes.length) bd.append(el(`<p>${T("nomy")}</p>`));
  } else {
    bd.append(el(`<p>${T("lesp")}</p>`)); const f = el(`<form><select aria-label="${T("les")}"><option value="">${T("lesc")}</option>${(B.pick || []).concat(window.KZ_DARS).map(d => `<option value="${esc(d[1])}">${esc(d[0])}</option>`).join("")}</select><input name="n" placeholder="${T("lesn")}" required><input name="u" type="url" placeholder="https://" required><div class="two"><input name="a" type="number" min="1" max="${doc.numPages}" value="${B.page}" aria-label="${T("from")}"><input name="b" type="number" min="1" max="${doc.numPages}" value="${B.page}" aria-label="${T("to")}"></div><button class="kz-btn">${T("attach")}</button></form>`);
    $("select", f).onchange = v => { const o = v.target.selectedOptions[0]; if (o.value) { f.u.value = o.value; f.n.value = o.textContent; } }; f.onsubmit = v => { v.preventDefault(); if (!/^https?:\/\//.test(f.u.value)) return; const a = +f.a.value || 1, b = +f.b.value || a; B.links.push({ s: f.n.value, u: f.u.value, a: Math.min(a, b), b: Math.max(a, b) }); save(); lessons(); side(); }; bd.append(f);
    B.links.slice().sort((x, y) => x.a - y.a).forEach(l => bd.append(row(l.s, l.a + (l.b > l.a ? "-" + l.b : "") + " " + T("page"), () => { go(l.a); lesson(l); }, () => { B.links = B.links.filter(z => z !== l); save(); lessons(); side(); })));
  }
}
function lessons() { $(".kz-go", R)?.remove(); if (!$(".kz-fr", R).hidden) return; const p = pages(), L = B.links.filter(l => p.some(n => n >= l.a && n <= l.b)).slice(0, 4); if (!L.length) return; const g = el('<div class="kz-go"></div>'); L.forEach(l => { const b = el(`<button type="button">${esc(l.s)}</button>`); b.onclick = () => lesson(l); g.append(b); }); R.append(g); }
function lesson(l) { const f = $(".kz-fr", R); $(".kz-sd", R).hidden = true; f.hidden = false; $("b", f).textContent = l.s; $("a", f).href = l.u; $("iframe", f).src = l.u; draw(); ui(); }
addEventListener("keydown", v => {
  if (!R || /^(INPUT|TEXTAREA|SELECT)$/.test(v.target.tagName) || $("dialog", R)) return; const k = v.key;
  if (["ArrowRight", "PageDown", " "].includes(k)) step(1); else if (["ArrowLeft", "PageUp"].includes(k)) step(-1); else if (k === "Home") go(1); else if (k === "End") go(doc.numPages); else if (k === "+" || k === "=") zoom(1.2); else if (k === "-") zoom(1 / 1.2); else if (k === "0") act("fit"); else if (k === "1") act("v1"); else if (k === "2") act("v2"); else if (k === "9") { st.z = 0; st.fit = "width"; draw(); } else if ((v.ctrlKey || v.metaKey) && k.toLowerCase() === "z") act("undo"); else if (v.ctrlKey || v.metaKey || v.altKey) return; else if (k === "Escape") { if (document.fullscreenElement) return; tool("sel"); } else { const m = { v: "sel", p: "pen", h: "hi", l: "line", r: "box", e: "er", n: "note", z: "laser", s: "spot", c: "cur", f: "full", b: "mark" }[k.toLowerCase()]; if (!m) return; act(m); } v.preventDefault(); v.stopPropagation();
}, true);
let rz; addEventListener("resize", () => { clearTimeout(rz); rz = setTimeout(() => { if (R) { $(".kz-cur", R)?.remove(); if (st.spot) act("spot"); draw(); } }, 160); });
const dz = $("#kzDrop"), fi = $("#kzFile"); $("#kzAdd").onclick = () => fi.click(); fi.onchange = () => { add([...fi.files]); fi.value = ""; };
["dragenter", "dragover"].forEach(n => addEventListener(n, v => { v.preventDefault(); dz.classList.add("on"); })); addEventListener("dragleave", v => { if (!v.relatedTarget) dz.classList.remove("on"); }); addEventListener("drop", v => { v.preventDefault(); dz.classList.remove("on"); if (!R) add([...v.dataTransfer.files]); });
new MutationObserver(() => shelf()).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] }); shelf().catch(() => { $("#kzMsg").textContent = T("nodb"); });
window.__kz = { add };
