/* Lingvix ilovalari: brauzer va sichqonchaning "orqaga" tugmasi ilova ichida bir qadam qaytaradi.
   (c) 2026 Hakimov B.M. */
(function () {
  'use strict';

  function boshqaruv(a) {
    var yozuv = [{ k: a.kalit(), s: a.olish(), y: 0 }], i = 0;
    var kutish = false, tiklanyapti = false, tegilgan = false;
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    history.replaceState({ lx: 0 }, '');
    var yuklash = Math.random().toString(36).slice(2);
    function holat(n) { return { lx: n, id: yuklash }; }
    history.replaceState(holat(0), '');

    function kuzat() {
      if (kutish || tiklanyapti) return;
      var k = a.kalit();
      if (k === yozuv[i].k) { yozuv[i].s = a.olish(); return; }
      // ilova ichidagi tugma bilan avvalgi ekranga qaytildi: tarix ham qaytadi, uzayib ketmaydi
      for (var j = i - 1; j >= 0; j--) {
        if (yozuv[j].k === k) {
          var qadam = j - i, y = yozuv[j].y;
          i = j; yozuv[i].s = a.olish(); kutish = true; history.go(qadam);
          setTimeout(function () { window.scrollTo(0, y); }, 80);
          return;
        }
      }
      var yangi = { k: k, s: a.olish(), y: 0 };
      // sahifa ochilayotgandagi o'tishlar va test seansi ichidagi o'tishlar yangi qadam emas
      if (!tegilgan || (a.almashtir && a.almashtir(yozuv[i].k, k))) {
        yozuv[i] = yangi; history.replaceState(holat(i), '');
      } else {
        yozuv.length = i + 1; yozuv.push(yangi); i++; history.pushState(holat(i), '');
      }
    }

    window.addEventListener('popstate', function (e) {
      if (kutish) { kutish = false; kuzat(); return; }
      var d = e.state;
      if (!d || typeof d.lx !== 'number') return;
      // sahifa yangilanishidan oldingi eski yozuvlar o'tkazib yuboriladi
      if (d.id !== yuklash || !yozuv[d.lx]) { history.back(); return; }
      var n = d.lx;
      if (n === i) return;
      var toxta = n < i && a.toxtat && a.toxtat();
      if (toxta) { kutish = true; history.go(i - n); toxta(); return; }
      var yon = n < i ? -1 : 1;
      i = n;
      if (n > 0 && !a.mumkin(yozuv[n].s)) { history.go(yon); return; }
      tiklanyapti = true;
      var tugat = function () {
        tiklanyapti = false;
        yozuv[i].k = a.kalit();
        window.scrollTo(0, yozuv[i].y);
      };
      Promise.resolve(a.tiklash(yozuv[i].s)).then(tugat, tugat);
    });

    window.addEventListener('scroll', function () {
      if (!kutish && !tiklanyapti && a.kalit() === yozuv[i].k) yozuv[i].y = window.scrollY;
    }, { passive: true });

    ['pointerdown', 'keydown'].forEach(function (t) {
      window.addEventListener(t, function () { tegilgan = true; }, true);
    });
    ['click', 'keyup', 'close'].forEach(function (t) {
      document.addEventListener(t, function () {
        setTimeout(function () { if (!a.bosishda || a.bosishda(yozuv[i].k)) kuzat(); }, 0);
      }, true);
    });
    return kuzat;
  }

  /* ---------- Lingvix va Lingvix Listening (state + render) ---------- */
  function ilova() {
    var SEANS = /^(pretest|exam|exit-confirm|result|cards)\b/;
    var MAYDON = ['screen', 'shelf', 'book', 'part', 'libTab', 'learnSec', 'wordId', 'wordFrom', 'testIdx', 'settingsOpen', 'isVirtual', 'levelFilter', 'search'];
    function lsn() { return typeof LSN !== 'undefined' && LSN.nav ? LSN : null; }
    function popup() { return typeof DICT_POP !== 'undefined' && DICT_POP.length > 0; }
    function kalit() {
      var s = state, k = s.screen;
      if (k === 'shelf') k += ':' + s.shelf;
      else if (k === 'book') k += ':' + s.book;
      else if (k === 'testlist') k += ':' + s.book + ':' + s.part;
      else if (k === 'library') k += ':' + s.libTab;
      else if (k === 'learn') k += ':' + s.learnSec;
      else if (k === 'word') k += ':' + s.wordId;
      else if (k === 'lsn' && lsn()) {
        var v = lsn().nav();
        k += ':' + v.view;
        if (v.view !== 'levels') k += ':' + v.level;
        if (v.view === 'mode' || v.view === 'part' || v.view === 'result') k += ':' + v.test;
      }
      return k + (s.settingsOpen ? '|s' : '') + (popup() ? '|p' : '');
    }
    function olish() {
      var f = {};
      MAYDON.forEach(function (m) { f[m] = state[m]; });
      f.wordHist = (state.wordHist || []).slice();
      return { f: f, v: lsn() ? lsn().nav() : null };
    }
    function almashtir(eski, yangi) {
      if (/\|[sp]/.test(eski + yangi)) return false;
      return (SEANS.test(eski) && SEANS.test(yangi)) || (/^lsn:(part|result):/.test(eski) && /^lsn:(part|result):/.test(yangi));
    }
    function mumkin(x) {
      var ekran = x.f.screen;
      if (ekran === 'result') return state.testIdx === x.f.testIdx && !!(state.order && state.order.length);
      if (SEANS.test(ekran)) return state.screen === ekran; // tark etilgan testning ichiga qaytilmaydi
      if (ekran === 'lsn' && x.v && (x.v.view === 'part' || x.v.view === 'result')) {
        var v = lsn().nav();
        return v.level === x.v.level && v.test === x.v.test;
      }
      return true;
    }
    function tiklash(x) {
      if (popup()) wordPopClose();
      var faqatOyna = state.screen === x.f.screen && state.settingsOpen !== x.f.settingsOpen;
      if (!faqatOyna) {
        if (typeof stopTimer === 'function') stopTimer();
        if (typeof setBodyScroll === 'function') setBodyScroll(false);
        if (lsn()) lsn().stop();
      }
      Object.assign(state, x.f, { wordHist: x.f.wordHist.slice() });
      if (x.v && lsn()) lsn().setNav(x.v);
      return render();
    }
    function toxtat() {
      // test ketayotganda "orqaga" avval chiqishni so'raydi (javoblar saqlanadi)
      if (state.screen === 'exam' && !state.settingsOpen && !popup() && typeof exitExam === 'function') return exitExam;
      return null;
    }
    var kuzat = boshqaruv({
      kalit: kalit, olish: olish, almashtir: almashtir, mumkin: mumkin, tiklash: tiklash, toxtat: toxtat,
      bosishda: function (k) { return popup() !== /\|p/.test(k); }
    });
    var asl = window.render;
    window.render = function () { kuzat(); return asl.apply(this, arguments); };
  }

  /* ---------- Lingvix Reading (oynalar va telefondagi bo'limlar) ---------- */
  function reading() {
    var OYNA = ['sozlama', 'yakun', 'kart'];
    function el(id) { return document.getElementById(id); }
    function ochiq() {
      var r = OYNA.filter(function (id) { return el(id) && el(id).open; });
      if (el('varaq') && !el('varaq').hidden) r.push('varaq');
      return r;
    }
    function olish() { return { o: ochiq(), savol: document.body.classList.contains('savol') }; }
    boshqaruv({
      kalit: function () { var x = olish(); return x.o.join(',') + (x.savol ? '|savol' : ''); },
      olish: olish,
      mumkin: function (x) { var bor = ochiq(); return x.o.every(function (id) { return bor.indexOf(id) >= 0; }); },
      tiklash: function (x) {
        OYNA.forEach(function (id) { if (el(id) && el(id).open && x.o.indexOf(id) < 0) el(id).close(); });
        if (el('varaq') && x.o.indexOf('varaq') < 0) el('varaq').hidden = true;
        if (typeof tab === 'function') tab(x.savol);
      }
    });
  }

  if (typeof state !== 'undefined' && typeof window.render === 'function') ilova();
  else if (document.getElementById('varaq')) reading();
})();
