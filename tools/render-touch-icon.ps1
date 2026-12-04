param([int]$Size = 180)
Add-Type -AssemblyName System.Drawing

$bmp = New-Object System.Drawing.Bitmap($Size, $Size, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
$g = [System.Drawing.Graphics]::FromImage($bmp)
$g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
$g.Clear([System.Drawing.Color]::Transparent)

# dark tile
$tile = New-Object System.Drawing.SolidBrush([System.Drawing.ColorTranslator]::FromHtml("#171717"))
$r = [int]($Size * 7 / 32)
$path = New-Object System.Drawing.Drawing2D.GraphicsPath
$d = $r * 2
$path.AddArc(0, 0, $d, $d, 180, 90)
$path.AddArc($Size - $d, 0, $d, $d, 270, 90)
$path.AddArc($Size - $d, $Size - $d, $d, $d, 0, 90)
$path.AddArc(0, $Size - $d, $d, $d, 90, 90)
$path.CloseFigure()
$g.FillPath($tile, $path)

$s = $Size / 32.0
$pts = @(@(4, 25), @(10, 25), @(10, 19), @(16, 19), @(16, 13), @(22, 13), @(22, 7), @(28, 7))
$all = New-Object System.Collections.Generic.List[System.Drawing.PointF]
foreach ($p in $pts) { $all.Add((New-Object System.Drawing.PointF([float]($p[0] * $s), [float]($p[1] * $s)))) }

function New-Pen([string]$hex) {
  $pen = New-Object System.Drawing.Pen([System.Drawing.ColorTranslator]::FromHtml($hex), [float](2.4 * $s))
  $pen.LineJoin = [System.Drawing.Drawing2D.LineJoin]::Miter
  $pen.StartCap = [System.Drawing.Drawing2D.LineCap]::Flat
  $pen.EndCap = [System.Drawing.Drawing2D.LineCap]::Flat
  $pen
}

$white = New-Pen "#ffffff"
$g.DrawLines($white, $all.GetRange(0, 7).ToArray())
$brass = New-Pen "#b98a45"
$g.DrawLine($brass, $all[6], $all[7])

$g.Dispose()
$bmp.Save((Join-Path (Get-Location) "public/apple-touch-icon.png"), [System.Drawing.Imaging.ImageFormat]::Png)
$bmp.Dispose()
$white.Dispose(); $brass.Dispose(); $tile.Dispose(); $path.Dispose()
Write-Output "wrote public/apple-touch-icon.png ($Size x $Size)"
