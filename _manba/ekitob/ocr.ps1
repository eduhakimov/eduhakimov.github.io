param([string]$In,[string]$Out)
Add-Type -AssemblyName System.Runtime.WindowsRuntime
$null=[Windows.Media.Ocr.OcrEngine,Windows.Foundation,ContentType=WindowsRuntime]
$null=[Windows.Graphics.Imaging.BitmapDecoder,Windows.Foundation,ContentType=WindowsRuntime]
$null=[Windows.Storage.StorageFile,Windows.Foundation,ContentType=WindowsRuntime]
$asTask=([System.WindowsRuntimeSystemExtensions].GetMethods()|?{$_.Name -eq 'AsTask' -and $_.GetParameters().Count -eq 1 -and $_.GetParameters()[0].ParameterType.Name -eq 'IAsyncOperation`1'})[0]
function Await($op,$type){ $t=$asTask.MakeGenericMethod($type).Invoke($null,@($op)); $t.Wait(-1)|Out-Null; $t.Result }
$eng=[Windows.Media.Ocr.OcrEngine]::TryCreateFromUserProfileLanguages()
New-Item -ItemType Directory -Force $Out | Out-Null
foreach($f in Get-ChildItem $In -Filter *.png | Sort-Object Name){
  $o=Join-Path $Out ($f.BaseName+'.json'); if(Test-Path $o){continue}
  $file=Await ([Windows.Storage.StorageFile]::GetFileFromPathAsync($f.FullName)) ([Windows.Storage.StorageFile])
  $st=Await ($file.OpenAsync([Windows.Storage.FileAccessMode]::Read)) ([Windows.Storage.Streams.IRandomAccessStream])
  $dec=Await ([Windows.Graphics.Imaging.BitmapDecoder]::CreateAsync($st)) ([Windows.Graphics.Imaging.BitmapDecoder])
  $bmp=Await ($dec.GetSoftwareBitmapAsync()) ([Windows.Graphics.Imaging.SoftwareBitmap])
  $r=Await ($eng.RecognizeAsync($bmp)) ([Windows.Media.Ocr.OcrResult])
  $lines=@(); foreach($l in $r.Lines){ $w=@($l.Words); $x0=($w|%{$_.BoundingRect.X}|measure -Minimum).Minimum; $y0=($w|%{$_.BoundingRect.Y}|measure -Minimum).Minimum; $x1=($w|%{$_.BoundingRect.X+$_.BoundingRect.Width}|measure -Maximum).Maximum; $y1=($w|%{$_.BoundingRect.Y+$_.BoundingRect.Height}|measure -Maximum).Maximum; $lines+=[pscustomobject]@{t=$l.Text;x0=[int]$x0;y0=[int]$y0;x1=[int]$x1;y1=[int]$y1} }
  [pscustomobject]@{w=$bmp.PixelWidth;h=$bmp.PixelHeight;lines=$lines}|ConvertTo-Json -Depth 5 -Compress|Set-Content $o -Encoding utf8
  $st.Dispose()
}
