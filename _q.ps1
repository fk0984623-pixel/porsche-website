param([string]$q)
$ErrorActionPreference = 'Continue'
$ProgressPreference = 'SilentlyContinue'
Add-Type -AssemblyName System.Drawing
New-Item -ItemType Directory -Force -Path "$env:TEMP\pv5" | Out-Null
$out = "c:\Users\FAHAD\porshe-website\_img_q.txt"
Add-Content -Path $out -Value "===== $q =====" -Encoding utf8
$H = @{ 'User-Agent' = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)' }
$term = [uri]::EscapeDataString($q)
try {
  $r = Invoke-RestMethod -Uri "https://api.openverse.org/v1/images/?q=$term&filter_dead=false" -Headers $H -TimeoutSec 30
  $i = 0
  foreach ($res in $r.results) {
    if ($i -ge 10) { break }
    $i++
    $url = $res.url
    if ($url -notmatch '\.(jpg|jpeg|png)') { continue }
    if ($url -match 'wikimedia') { continue }
    try {
      $f = "$env:TEMP\pv5\img_$i.bin"
      Invoke-WebRequest -Uri $url -OutFile $f -UseBasicParsing -TimeoutSec 15
      $img = [System.Drawing.Image]::FromFile($f)
      $w = $img.Width; $h = $img.Height
      if ($w -ge 900) {
        $bmp = New-Object System.Drawing.Bitmap($img)
        $step = [Math]::Max(1, [int]($bmp.Width / 24)); $sum = 0; $n = 0
        for ($x = 0; $x -lt $bmp.Width; $x += $step) {
          for ($y = 0; $y -lt $bmp.Height; $y += $step) {
            $px = $bmp.GetPixel($x, $y); $sum += ($px.R + $px.G + $px.B) / 3; $n++
          }
        }
        Add-Content -Path $out -Value "[$i] $($res.title) ${w}x${h} bright=$([math]::Round($sum/$n,1)) :: $url" -Encoding utf8
        $img.Dispose(); $bmp.Dispose()
      } else { $img.Dispose() }
    } catch { }
  }
} catch { Add-Content -Path $out -Value "  QUERY FAIL: $($_.Exception.Message)" -Encoding utf8 }
