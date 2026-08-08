$ErrorActionPreference = 'Continue'
$ProgressPreference = 'SilentlyContinue'
Add-Type -AssemblyName System.Drawing
New-Item -ItemType Directory -Force -Path "$env:TEMP\pv4" | Out-Null
$out = "c:\Users\FAHAD\porshe-website\_imgs2.txt"
Remove-Item $out -ErrorAction SilentlyContinue
$H = @{ 'User-Agent' = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)' }
$models = @('Porsche Taycan', 'Porsche Panamera', 'Porsche Cayenne', 'Porsche Macan', 'Porsche 718 Cayman')

foreach ($q in $models) {
  "===== $q =====" | Out-File $out -Append -Encoding utf8
  $term = [uri]::EscapeDataString($q)
  $r = $null
  for ($try = 1; $try -le 4; $try++) {
    try {
      $r = Invoke-RestMethod -Uri "https://api.openverse.org/v1/images/?q=$term&filter_dead=false" -Headers $H -TimeoutSec 25
      break
    } catch {
      Start-Sleep -Seconds ($try * 4)
    }
  }
  if ($null -eq $r) { "  QUERY FAIL after retries" | Out-File $out -Append -Encoding utf8; continue }
  $i = 0
  foreach ($res in $r.results) {
    if ($i -ge 10) { break }
    $i++
    $url = $res.url
    if ($url -notmatch '\.(jpg|jpeg|png)') { continue }
    if ($url -match 'wikimedia') { continue }
    try {
      $f = "$env:TEMP\pv4\img_$i.bin"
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
        "[$i] $($res.title) ${w}x${h} bright=$([math]::Round($sum/$n,1)) :: $url" | Out-File $out -Append -Encoding utf8
        $img.Dispose(); $bmp.Dispose()
      } else { $img.Dispose() }
    } catch { }
  }
  Start-Sleep -Seconds 3
}
"done"
