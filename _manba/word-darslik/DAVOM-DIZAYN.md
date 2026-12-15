# Word darslik v2 — holat (2026-12-15)

Lokal commitlar (push YO'Q): d5886e8 (v2 dizayn), 09f2a75 (lug'at, oyna maketi, qadamlar, lint).
Qayta yaratish: `python _manba/word_v2.py` (sayt ildizidan). Ko'rish: `python -m http.server 8791` -> /word/.

## Bajarilgan
- Kartochka darslar, stepper (.lk gating), mini-test, XP/streak, loyihalar, chek-listlar
- 31 termin lug'ati (_manba/word_lugat.py, word/lugat.js, lugat.html), term popover + demolar
- Bir xil Word oyna maketi (.wm), .lit yoritish, "Avval shuni bil", lint (_manba/lugat_lint.txt: 0 buzilish)

## Qolgan ishlar
- Desktopda va yorug' temada yangi komponentlarni ko'zdan kechirish; boshqa termin demolari
- Maket 375px da balandligi; hover bilan yoritish (hozir faqat bosish)
- 49 kartochkada termin yo'q; lint maqsad matnini tekshirmaydi; qo'shimcha terminlar (bookmark, content control, mail merge)
- Push — faqat foydalanuvchi tasdig'idan keyin
