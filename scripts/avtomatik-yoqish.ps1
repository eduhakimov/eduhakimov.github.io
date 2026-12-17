# Skrinshot sinxronini har kuni 21:00 da avtomatik ishga tushiradi (Windows Task Scheduler).
# Ishga tushirish: powershell -ExecutionPolicy Bypass -File scripts\avtomatik-yoqish.ps1
$root = Split-Path -Parent $PSScriptRoot
$py = (Get-Command python -ErrorAction Stop).Source
$act = New-ScheduledTaskAction -Execute $py -Argument "scripts\skrinshot-sinxron.py" -WorkingDirectory $root
$trg = New-ScheduledTaskTrigger -Daily -At 21:00
$set = New-ScheduledTaskSettingsSet -StartWhenAvailable -AllowStartIfOnBatteries
Register-ScheduledTask -TaskName "Sayt-skrinshot" -Action $act -Trigger $trg -Settings $set -Force | Out-Null
Write-Host "Yoqildi: har kuni 21:00 (kompyuter o'chiq bo'lsa, yoqilganda)."
