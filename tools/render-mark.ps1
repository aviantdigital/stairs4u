param([string]$Out = "public/brand/stairs4u-mark.png", [int]$Size = 512)
Add-Type -AssemblyName System.Drawing

$bmp = New-Object System.Drawing.Bitmap($Size, $Size, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
$g = [System.Drawing.Graphics]::FromImage($bmp)
$g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
$g.Clear([System.Drawing.Color]::Transparent)

# 32-unit design grid scaled to $Size
$s = $Size / 32.0
$pts = @(
  @(4, 25), @(10, 25), @(10, 19), @(16, 19), @(16, 13), @(22, 13), @(22, 7), @(28, 7)
)
$all = New-Object System.Collections.Generic.List[System.Drawing.PointF]
foreach ($p in $pts) { $all.Add((New-Object System.Drawing.PointF([float]($p[0] * $s), [float]($p[1] * $s)))) }

function New-StairPen([string]$hex) {
  $c = [System.Drawing.ColorTranslator]::FromHtml($hex)
  $pen = New-Object System.Drawing.Pen($c, [float](2.4 * $s))
  $pen.LineJoin = [System.Drawing.Drawing2D.LineJoin]::Miter
  $pen.StartCap = [System.Drawing.Drawing2D.LineCap]::Flat
  $pen.EndCap = [System.Drawing.Drawing2D.LineCap]::Flat
  $pen
}

# ink zig-zag (all but the last tread), then the brass top tread on top
$ink = New-StairPen "#171717"
$g.DrawLines($ink, $all.GetRange(0, 7).ToArray())
$brass = New-StairPen "#b98a45"
$g.DrawLine($brass, $all[6], $all[7])

$g.Dispose()
$bmp.Save((Join-Path (Get-Location) $Out), [System.Drawing.Imaging.ImageFormat]::Png)
$bmp.Dispose()
$ink.Dispose()
$brass.Dispose()
Write-Output "wrote $Out ($Size x $Size, transparent)"
