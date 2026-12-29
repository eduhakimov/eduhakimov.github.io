/* Yangi yil dasturxoniga taklif: bosh sahifada 9 soniya ko'rinadi. (c) 2026 Hakimov B.M.
   Kuniga bir marta; yopilsa yoki bosilsa qayta chiqmaydi; 2027-yil 5-yanvardan keyin o'zi to'xtaydi. */
(function () {
  'use strict';
  var e = document.getElementById('taklif'), K = 'eduhakimov.taklif.yy27', SON = 9000, qoldi = SON, bosh = 0, kut = 0;
  if (!e || Date.now() > Date.parse('2027-01-05T00:00:00+05:00')) return;
  var bugun = new Date().toDateString(), h = ''; try { h = localStorage.getItem(K) || ''; } catch (x) { }
  if (h === 'boldi' || h === bugun) return;
  window.TAKLIF = true;   // kuzatuv.js: kirish eslatmasi taklif yopilguncha kutadi
  function yoz(v) { try { localStorage.setItem(K, v); } catch (x) { } }
  function yop() { clearTimeout(kut); e.classList.remove('bor'); setTimeout(function () { e.hidden = true; window.TAKLIF = false; }, 420); }
  function yur() { if (bosh || document.hidden) return; bosh = Date.now(); e.classList.remove('tur'); kut = setTimeout(yop, qoldi); }
  function tur() { if (!bosh) return; clearTimeout(kut); qoldi = Math.max(1500, qoldi - (Date.now() - bosh)); bosh = 0; e.classList.add('tur'); }
  function och() {
    if (document.hidden) { document.addEventListener('visibilitychange', och, { once: true }); return; }
    var r = e.querySelector('img'); r.src = r.dataset.src;
    (r.decode ? r.decode().catch(function () { }) : Promise.resolve()).then(function () { e.hidden = false; e.offsetWidth; e.classList.add('bor'); yoz(bugun); yur(); });
  }
  e.querySelector('button').addEventListener('click', function () { yoz('boldi'); yop(); });
  e.querySelector('a').addEventListener('click', function () { yoz('boldi'); });
  e.addEventListener('mouseenter', tur); e.addEventListener('mouseleave', yur); e.addEventListener('focusin', tur); e.addEventListener('focusout', yur);
  document.addEventListener('visibilitychange', function () { if (e.hidden) return; if (document.hidden) tur(); else yur(); });
  if (document.readyState === 'complete') setTimeout(och, 1200); else addEventListener('load', function () { setTimeout(och, 1200); });
})();
