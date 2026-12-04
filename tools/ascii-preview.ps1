param([string]$Path, [int]$W = 56)
Add-Type -AssemblyName System.Drawing
$src = [System.Drawing.Bitmap]::FromFile((Resolve-Path $Path))
$H = [int]($W * $src.Height / $src.Width / 2)
$dst = New-Object System.Drawing.Bitmap $src, $W, $H
$chars = ' .:-=+*#%@'
Write-Output "--- $Path ($($src.Width)x$($src.Height)) ---"
for ($y = 0; $y -lt $H; $y++) {
  $line = ''
  for ($x = 0; $x -lt $W; $x++) {
    $p = $dst.GetPixel($x, $y)
    if ($p.A -lt 16) { $line += ' '; continue }
    $l = (0.299 * $p.R + 0.587 * $p.G + 0.114 * $p.B) / 255.0
    $i = [int]([math]::Round((1 - $l) * ($chars.Length - 1)))
    if ($i -lt 0) { $i = 0 }
    if ($i -ge $chars.Length) { $i = $chars.Length - 1 }
    $line += $chars[$i]
  }
  Write-Output $line
}
$src.Dispose(); $dst.Dispose()
