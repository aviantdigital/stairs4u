import sharp from "sharp"
import fs from "node:fs"

// How busy a tread photo reads: luminance spread across the top face (p5..p95
// over p50). A catalogue row of white-studio treads should sit in a similar
// band; anything far above it reads as noisy grain on a product tile.
const extra = process.argv.slice(2)
const files = [
  ...fs.readdirSync("public/photos/treads").filter((f) => f.endsWith(".jpg")).map((f) => "public/photos/treads/" + f),
  ...extra,
]

const rows = []
for (const f of files) {
  const { data, info } = await sharp(f).flatten({ background: "#fff" }).resize(540, 540).raw().toBuffer({ resolveWithObject: true })
  const w = 540, c = info.channels
  const a = []
  for (let y = Math.round(540 * 0.28); y < Math.round(540 * 0.55); y++) {
    for (let x = Math.round(540 * 0.08); x < Math.round(540 * 0.7); x++) {
      const i = (y * w + x) * c
      const l = 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2]
      if (l > 40 && l < 246) a.push(l)
    }
  }
  a.sort((x, y) => x - y)
  const p = (q) => a[Math.floor(a.length * q)]
  const p5 = p(0.05), p50 = p(0.5), p95 = p(0.95)
  rows.push([f.split(/[\\/]/).pop(), p5.toFixed(0), p50.toFixed(0), p95.toFixed(0), ((p95 - p5) / p50) * 100])
}
rows.sort((a, b) => b[4] - a[4])
console.log("file".padEnd(30), "p5   p50  p95   spread")
for (const r of rows) console.log(r[0].padEnd(30), r[1].padStart(3), r[2].padStart(5), r[3].padStart(4), r[4].toFixed(0).padStart(6) + "%")
