import sharp from "sharp"

for (const f of ["ref-tf-white-oak.png", "public/photos/treads/white-oak.jpg"]) {
  const { data, info } = await sharp(f).raw().toBuffer({ resolveWithObject: true })
  const { width: w, height: h, channels: c } = info
  let minx = w, miny = h, maxx = 0, maxy = 0
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const i = (y * w + x) * c
      const r = data[i], g = data[i + 1], b = data[i + 2]
      if (Math.abs(r - 255) > 10 || Math.abs(g - 255) > 10 || Math.abs(b - 255) > 10) {
        if (x < minx) minx = x
        if (x > maxx) maxx = x
        if (y < miny) miny = y
        if (y > maxy) maxy = y
      }
    }
  }
  console.log(f, w + "x" + h, "channels", c)
  console.log("  corner px:", data[0], data[1], data[2])
  console.log("  bbox:", minx, miny, maxx, maxy, "->", maxx - minx + 1, "x", maxy - miny + 1)
  console.log("  object w%:", (((maxx - minx + 1) / w) * 100).toFixed(1), " h%:", (((maxy - miny + 1) / h) * 100).toFixed(1))
  // vertical profile of object height at 5 x positions
  for (const fx of [0.1, 0.3, 0.5, 0.7, 0.9]) {
    const x = Math.round(minx + (maxx - minx) * fx)
    let top = -1, bot = -1
    for (let y = 0; y < h; y++) {
      const i = (y * w + x) * c
      const d = Math.abs(data[i] - 255) + Math.abs(data[i + 1] - 255) + Math.abs(data[i + 2] - 255)
      if (d > 30) { if (top < 0) top = y; bot = y }
    }
    console.log("   x@" + (fx * 100) + "% y range", top, bot, "height", bot - top + 1)
  }
}
