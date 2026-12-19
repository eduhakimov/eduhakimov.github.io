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

## 2. Qayta o'rnatgandan keyin yoki boshqa kompyuterda

Bitta buyruq hammasini tiklaydi (Git, Python, kutubxona, sayt papkasi, avtomatik ishga tushirish):

    powershell -ExecutionPolicy Bypass -File yangi-kompyuter.ps1

Fayl `scripts/yangi-kompyuter.ps1` da. Sayt hali yuklanmagan bo'lsa, faylni GitHub'dan alohida yuklab oling (repo: https://github.com/eduhakimov/eduhakimov.github.io). GitHub'ga birinchi yuborishda brauzer orqali kirishni o'zingiz qilasiz. Steam'ga ham kirgan bo'lishingiz kerak.

## 3. Boshqa avtomatlashtirishlarni zahiralash

Hamma narsa shu papkada saqlansa, GitHub zahira bo'lib xizmat qiladi:
- Skriptlar: `scripts/` (har biri bitta vazifa, `.bat` bilan ishga tushadi).
- Ma'lumot fayllari: `data/` (Steam statistikasi, o'yin sozlamalari).
- Yangi skript qo'shilganda shu faylga bir qator yozib qo'ying.

Eslatma: Discord havolalari `data/oyinlar.json` da; parol va tokenlarni hech qachon repoga yozmang.

## 4. Sayt qobig'i (har sahifada bo'lishi shart)

Har bir sahifa `mavzu.js` ni ulaydi (u `eh-uy.js` ni yuklaydi): chap-pastdagi tugmalar, fasl foni, bosh sahifaga o'tish, ko'rinish sozlamalari, qidiruv, til tanlash. Yangi sahifa yaratgandan keyin:

    python scripts/qobiq-tekshir.py          # hisobot
    python scripts/qobiq-tekshir.py --tuzat  # yo'q sahifalarga o'zi qo'shadi

Istisno: `word/panel/` (Word ichidagi yon panel).
