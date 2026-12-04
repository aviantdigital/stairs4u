import sharp from "sharp"

// Texture / colour sanity for a tread render: grain contrast, warm-cast share,
// paper purity. usage: node tools/tread-texture.mjs <file> [...files]
const files = process.argv.slice(2)
const N = 512

for (const f of files) {
  const { data, info } = await sharp(f)
    .flatten({ background: "#ffffff" })
    .resize(N, N, { fit: "fill" })
    .removeAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true })

  const lums = []
  let warm = 0, wood = 0
  for (let i = 0; i < data.length; i += 3) {
    const r = data[i], g = data[i + 1], b = data[i + 2]
    const lum = 0.299 * r + 0.587 * g + 0.114 * b
    if (lum < 70 || lum > 243) continue
    wood++
    lums.push(lum)
    if (r - b > 65 && r - g > 35) warm++ // golden / honey oak cast
  }
  const mean = lums.reduce((a, c) => a + c, 0) / lums.length
  const sd = Math.sqrt(lums.reduce((a, c) => a + (c - mean) ** 2, 0) / lums.length)

  // local grain contrast: mean |dLum| between neighbouring pixels on the top face band
  let gsum = 0, gn = 0
  const y0 = Math.floor(N * 0.30), y1 = Math.floor(N * 0.55)
  const x0 = Math.floor(N * 0.30), x1 = Math.floor(N * 0.72)
  for (let y = y0; y < y1; y++)
    for (let x = x0; x < x1; x++) {
      const i = (y * N + x) * 3, j = (y * N + x + 4) * 3
      const a = 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2]
      const b = 0.299 * data[j] + 0.587 * data[j + 1] + 0.114 * data[j + 2]
      if (a > 243 || b > 243) continue
      gsum += Math.abs(a - b); gn++
    }

  const corner = (x, y) => {
    const i = (y * N + x) * 3
    return [data[i], data[i + 1], data[i + 2]].join(",")
  }

  console.log(
    f.replace(/.*[\\/]/, "").padEnd(22),
    "lum", mean.toFixed(0),
    "sd", sd.toFixed(1),
    "grainContrast", (gsum / gn).toFixed(2),
    "warmCast", ((warm / wood) * 100).toFixed(1) + "%",
    "corners", corner(3, 3), corner(N - 4, 3), corner(3, N - 4), corner(N - 4, N - 4)
  )
}
