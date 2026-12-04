import sharp from "sharp"
import fs from "node:fs"

// Stripe/grain strength independent of overall shading: high-pass the top face
// (luminance minus a blurred copy) and report the typical deviation. This is the
// honest "how busy is the wood" number — a full p5..p95 spread is polluted by
// the shadowed underside of the tread.
const files = [
  ...fs.readdirSync("public/photos/treads").filter((f) => f.endsWith(".jpg")).map((f) => "public/photos/treads/" + f),
  ...process.argv.slice(2),
]

const rows = []
for (const f of files) {
  const W = 540
  const base = await sharp(f).flatten({ background: "#fff" }).resize(W, W).greyscale().raw().toBuffer({ resolveWithObject: true })
  const blur = await sharp(base.data, { raw: { width: W, height: W, channels: 1 } }).blur(9).raw().toBuffer()
  const d = []
  for (let y = Math.round(W * 0.28); y < Math.round(W * 0.55); y++) {
    for (let x = Math.round(W * 0.06); x < Math.round(W * 0.68); x++) {
      const i = y * W + x
      const l = base.data[i]
      if (l < 45 || l > 246) continue
      d.push(Math.abs(l - blur[i]))
    }
  }
  d.sort((a, b) => a - b)
  const p = (q) => d[Math.floor(d.length * q)]
  rows.push([f.split(/[\\/]/).pop(), (d.reduce((a, b) => a + b, 0) / d.length).toFixed(1), p(0.5).toFixed(0), p(0.95).toFixed(0)])
}
rows.sort((a, b) => Number(b[1]) - Number(a[1]))
console.log("file".padEnd(30), "mean  med  p95")
for (const r of rows) console.log(r[0].padEnd(30), r[1].padStart(4), r[2].padStart(4), r[3].padStart(4))
