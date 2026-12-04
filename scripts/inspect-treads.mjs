import sharp from "sharp"
import fs from "node:fs"

// Describe framing of every live tread photo + any reference passed on argv.
// Output: size, background corner, object bbox/aspect, mean wood colour.
const files = process.argv.slice(2).length
  ? process.argv.slice(2)
  : fs.readdirSync("public/photos/treads").filter((f) => f.endsWith(".jpg")).map((f) => "public/photos/treads/" + f)

for (const f of files) {
  const img = sharp(f)
  const meta = await img.metadata()
  const { data, info } = await img.ensureAlpha().raw().toBuffer({ resolveWithObject: true })
  const { width: w, height: h, channels: c } = info
  let minx = w, miny = h, maxx = 0, maxy = 0
  let sr = 0, sg = 0, sb = 0, n = 0
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const i = (y * w + x) * c
      const d = w - 255 // unused placeholder
      void d
      const dr = 255 - data[i], dg = 255 - data[i + 1], db = 255 - data[i + 2]
      if (dr + dg + db > 33) {
        if (x < minx) minx = x
        if (x > maxx) maxx = x
        if (y < miny) miny = y
        if (y > maxy) maxy = y
        sr += data[i]; sg += data[i + 1]; sb += data[i + 2]; n++
      }
    }
  }
  const bw = maxx - minx + 1, bh = maxy - miny + 1
  const p = (x, y) => {
    const i = (y * w + x) * c
    return [data[i], data[i + 1], data[i + 2]].join(",")
  }
  const band = []
  for (const fx of [0.03, 0.5, 0.97]) {
    const x = Math.round(minx + (bw - 1) * fx)
    let top = -1, bot = -1
    for (let y = 0; y < h; y++) {
      const i = (y * w + x) * c
      const dr = 255 - data[i], dg = 255 - data[i + 1], db = 255 - data[i + 2]
      if (dr + dg + db > 33) { if (top < 0) top = y; bot = y }
    }
    band.push(`${(fx * 100) | 0}%:${bot - top + 1}`)
  }
  console.log(
    f.split("/").pop().padEnd(22),
    `${w}x${h}`.padEnd(10),
    (fs.statSync(f).size / 1024).toFixed(0).padStart(4) + "KB",
    "corner", p(3, 3).padEnd(12),
    "bbox", `${minx},${miny},${maxx},${maxy}`.padEnd(22),
    "obj", `${((bw / w) * 100).toFixed(0)}x${((bh / h) * 100).toFixed(0)}%`.padEnd(8),
    "mean", [sr / n, sg / n, sb / n].map((v) => Math.round(v)).join(",").padEnd(12),
    "cols", band.join(" "),
  )
}
