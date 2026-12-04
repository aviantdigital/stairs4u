import sharp from "sharp"

// Texture report for a tread photo: luminance mean/sd, how much of the wood body
// falls into the dark-grain band, and overall dynamic range. Used to judge whether
// a species reads as fine-grained (maple) or boldly streaked (hickory).
const files = process.argv.slice(2)
for (const p of files) {
  const { data } = await sharp(p)
    .flatten({ background: "#ffffff" })
    .resize(400, 400, { fit: "fill" })
    .removeAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true })
  let n = 0, sum = 0, sum2 = 0, dark = 0, min = 255, max = 0
  for (let i = 0; i < data.length; i += 3) {
    const l = 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2]
    if (l > 243 || l < 60) continue
    n++; sum += l; sum2 += l * l
    if (l < 150) dark++
    if (l < min) min = l
    if (l > max) max = l
  }
  const mean = sum / n
  const sd = Math.sqrt(sum2 / n - mean * mean)
  console.log(
    p.split(/[\\/]/).pop().padEnd(20),
    "px", String(n).padStart(6),
    "lum", mean.toFixed(0),
    "sd", sd.toFixed(1),
    "dark<150", (dark / n * 100).toFixed(1) + "%",
    "range", min.toFixed(0) + "-" + max.toFixed(0),
  )
}
