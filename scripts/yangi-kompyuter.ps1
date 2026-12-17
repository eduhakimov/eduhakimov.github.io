# Yangi yoki qayta o'rnatilgan kompyuterda hamma narsani tiklaydi:
#   Git va Python (yo'q bo'lsa winget bilan), pillow, saytni yuklab olish, avtomatik skrinshotni yoqish.
# Ishga tushirish (PowerShell):
#   powershell -ExecutionPolicy Bypass -File yangi-kompyuter.ps1
# Eslatma: GitHub'ga birinchi push'da brauzer orqali kirish so'raladi, parolni o'zingiz kiritasiz.
$ErrorActionPreference = 'Stop'
$repo = 'https://github.com/eduhakimov/eduhakimov.github.io'
$dir = Join-Path $HOME 'eduhakimov.github.io'

function Need($cmd, $id) {
  if (-not (Get-Command $cmd -ErrorAction SilentlyContinue)) {
    Write-Host "$cmd o'rnatilmoqda..."
    winget install --id $id -e --accept-package-agreements --accept-source-agreements
    $env:Path = [Environment]::GetEnvironmentVariable('Path','Machine') + ';' + [Environment]::GetEnvironmentVariable('Path','User')
  }
}
Need git Git.Git
Need python Python.Python.3.12

if (-not (Test-Path "$dir\.git")) {
  if (Test-Path "$PSScriptRoot\..\.git") { $dir = Resolve-Path "$PSScriptRoot\.." }
  else { git clone $repo $dir }
}
python -m pip install --quiet --target (Join-Path $dir 'scripts\_libs') pillow
git -C $dir config user.email 'eduhakimov@gmail.com'
git -C $dir config user.name 'eduhakimov'

powershell -ExecutionPolicy Bypass -File (Join-Path $dir 'scripts\avtomatik-yoqish.ps1')
Write-Host "Tayyor. Sayt papkasi: $dir"
