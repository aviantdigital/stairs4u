import sharp from "sharp"
import fs from "node:fs"

// Variant: same ash render, wood body nudged slightly deeper so the species
// reads warm-pale rather than bleached next to white oak. The studio backdrop
// is re-lifted to pure white afterwards, so only the timber is affected.
const SRC = process.argv[2]
const OUT = process.argv[3]
const K = Number(process.argv[4] ?? 0.94) // luminance multiplier for timber
const SAT = Number(process.argv[5] ?? 1.08)

const liftBackdrop = async (buf) => {
  const { data, info } = await sharp(buf).ensureAlpha().raw().toBuffer({ resolveWithObject: true })
  const { width: w, height: h, channels: c } = info
  for (let i = 0; i < data.length; i += c) {
    const r = data[i], g = data[i + 1], b = data[i + 2]
    const max = Math.max(r, g, b), min = Math.min(r, g, b)
    if (max - min > 10) continue
    const v = (r + g + b) / 3
    if (v < 215) continue
    let t = (v - 215) / 25
    t = t < 0 ? 0 : t > 1 ? 1 : t
    t = t * t * (3 - 2 * t)
    const out = v + (255 - v) * t
    data[i] = data[i + 1] = data[i + 2] = Math.round(out)
  }
  return sharp(data, { raw: { width: w, height: h, channels: 4 } }).png().toBuffer()
}

const src = await sharp(SRC).flatten({ background: "#ffffff" }).resize(1080, 1080, { fit: "cover", kernel: "lanczos3" })
  .removeAlpha().raw().toBuffer({ resolveWithObject: true })
const { data, info } = src
const { width: w, height: h, channels: c } = info
for (let i = 0; i < data.length; i += c) {
  const lum = 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2]
  if (lum > 246) continue // paper stays paper
  const g = (0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2])
  const target = g * K
  const ratio = target / Math.max(12, g)
  const mean = (data[i] + data[i + 1] + data[i + 2]) / 3
  for (let k = 0; k < 3; k++) {
    const grey = mean
    const tinted = grey + (data[i + k] - grey) * SAT
    data[i + k] = Math.max(0, Math.min(255, Math.round(tinted * ratio)))
  }
}

const graded = await sharp(data, { raw: { width: w, height: h, channels: c } }).png().toBuffer()
const flat = await liftBackdrop(graded)
const out = await sharp(flat)
  .flatten({ background: "#ffffff" })
  .sharpen({ sigma: 0.8, m1: 0.6, m2: 0.35 })
  .jpeg({ quality: 90, chromaSubsampling: "4:4:4" })
  .toBuffer()
fs.writeFileSync(OUT, out)
const m = await sharp(OUT).metadata()
console.log(OUT, `${m.width}x${m.height}`, (out.length / 1024).toFixed(0) + "KB")
