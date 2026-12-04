import sharp from "sharp"

const files = [
  "ref-tf-white-oak.png",
  "public/photos/treads/_gen/white-oak-v3.png",
  "ref-tf-red-oak.png",
  "public/photos/treads/_gen/red-oak-01.png",
  "ref-tf-walnut.png",
  "public/photos/treads/_gen/walnut-01.png",
]

for (const f of files) {
  const { data, info } = await sharp(f).ensureAlpha().raw().toBuffer({ resolveWithObject: true })
  const { width: w, height: h, channels: c } = info
  let minx = w, miny = h, maxx = 0, maxy = 0
  let sr = 0, sg = 0, sb = 0, n = 0
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const i = (y * w + x) * c
      const d = Math.abs(data[i] - 255) + Math.abs(data[i + 1] - 255) + Math.abs(data[i + 2] - 255)
      if (d > 30) {
        if (x < minx) minx = x
        if (x > maxx) maxx = x
        if (y < miny) miny = y
        if (y > maxy) maxy = y
        sr += data[i]; sg += data[i + 1]; sb += data[i + 2]; n++
      }
    }
  }
  const bw = maxx - minx + 1, bh = maxy - miny + 1
  console.log("== " + f, w + "x" + h)
  console.log("  corner px", data[0], data[1], data[2], "| alpha", data[3])
  console.log("  bbox", minx, miny, maxx, maxy, "->", bw + "x" + bh)
  console.log("  object w%", ((bw / w) * 100).toFixed(1), "h%", ((bh / h) * 100).toFixed(1))
  console.log("  mean rgb", [sr / n, sg / n, sb / n].map((v) => Math.round(v)).join(","))
  const prof = []
  for (const fx of [0.02, 0.25, 0.5, 0.75, 0.98]) {
    const x = Math.round(minx + (bw - 1) * fx)
    let top = -1, bot = -1
    for (let y = 0; y < h; y++) {
      const i = (y * w + x) * c
      const d = Math.abs(data[i] - 255) + Math.abs(data[i + 1] - 255) + Math.abs(data[i + 2] - 255)
      if (d > 30) { if (top < 0) top = y; bot = y }
    }
    prof.push(`x${(fx * 100) | 0}%:${bot - top + 1}`)
  }
  console.log("  column heights", prof.join("  "))
}
