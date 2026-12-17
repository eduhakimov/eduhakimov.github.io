# Sayt skriptlari: qanday ishlatiladi

## 1. Steam skrinshotlari saytga

Qo'lda (tavsiya):
- `scripts/skrinshot-sinxron.bat` ni ikki marta bosing.
- U yangi skrinshotlarni topadi, kichraytiradi, o'yinga qo'shadi va saytga yuboradi (30-60 soniyadan keyin saytda chiqadi).
- Saytga yubormasdan sinash: `python scripts/skrinshot-sinxron.py --no-push`

Rasmni yashirish: `data/steam/hide.json` ga fayl nomini yozing, masalan `["20261218020446_1.jpg"]`, keyin skriptni yana ishga tushiring.

Avtomatik (ixtiyoriy):
- PowerShell'da: `powershell -ExecutionPolicy Bypass -File scripts/avtomatik-yoqish.ps1`
- Har kuni 21:00 da o'zi ishga tushadi. Kompyuter o'chiq bo'lsa, yoqilganda bajaradi.
- O'chirish: `Unregister-ScheduledTask -TaskName "Sayt-skrinshot" -Confirm:$false`

## 2. Qayta o'rnatgandan keyin

1. Git o'rnating va GitHub'ga kiring (eduhakimov@gmail.com).
2. `git clone https://github.com/eduhakimov/eduhakimov.github.io` (papka nomi shunday bo'lsin).
3. `pip install pillow`
4. Steam'ga kiring. Skript qaytadan ishlaydi.

## 3. Boshqa avtomatlashtirishlarni zahiralash

Hamma narsa shu papkada saqlansa, GitHub zahira bo'lib xizmat qiladi:
- Skriptlar: `scripts/` (har biri bitta vazifa, `.bat` bilan ishga tushadi).
- Ma'lumot fayllari: `data/` (Steam statistikasi, o'yin sozlamalari).
- Yangi skript qo'shilganda shu faylga bir qator yozib qo'ying.

Eslatma: Discord havolalari `data/oyinlar.json` da; parol va tokenlarni hech qachon repoga yozmang.
