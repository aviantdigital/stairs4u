import sharp from "sharp"
import fs from "node:fs"

// Install the white-oak-matched ASH render as the live 1080² tread photo.
// Recipe identical to the batch installer: neutral studio backdrop lifted to
// pure white, lanczos to 1080², JPEG q90 4:4:4. A light unsharp pass recovers
// the crispness lost because the render came back at 1024.
const SRC = process.argv[2] ?? "public/photos/treads/_gen/sh-v2-a.png"
const OUT = process.argv[3] ?? "public/photos/treads/ash.jpg"
const BACKUP = "public/photos/treads/_gen/ash-v1-tf.jpg"

const liftBackdrop = async (buf) => {
  const { data, info } = await sharp(buf).ensureAlpha().raw().toBuffer({ resolveWithObject: true })
  const { width: w, height: h, channels: c } = info
  for (let i = 0; i < data.length; i += c) {
    const r = data[i], g = data[i + 1], b = data[i + 2]
    const max = Math.max(r, g, b), min = Math.min(r, g, b)
    if (max - min > 10) continue
    const v = (r + g + b) / 3
    if (v < 222) continue
    let t = (v - 222) / 18
    t = t < 0 ? 0 : t > 1 ? 1 : t
    t = t * t * (3 - 2 * t)
    const out2 = v + (255 - v) * t
    data[i] = data[i + 1] = data[i + 2] = Math.round(out2)
  }
  return sharp(data, { raw: { width: w, height: h, channels: 4 } }).png().toBuffer()
}

if (fs.existsSync(OUT) && !fs.existsSync(BACKUP)) fs.copyFileSync(OUT, BACKUP)

const flat = await liftBackdrop(fs.readFileSync(SRC))
const out = await sharp(flat)
  .flatten({ background: "#ffffff" })
  .resize(1080, 1080, { fit: "cover", kernel: "lanczos3" })
  .sharpen({ sigma: 0.8, m1: 0.6, m2: 0.35 })
  .jpeg({ quality: 90, chromaSubsampling: "4:4:4" })
  .toBuffer()
fs.writeFileSync(OUT, out)

const meta = await sharp(OUT).metadata()
const probe = await sharp(OUT).raw().toBuffer({ resolveWithObject: true })
const p = (x, y) => {
  const i = (y * 1080 + x) * probe.info.channels
  return [probe.data[i], probe.data[i + 1], probe.data[i + 2]].join(",")
}
console.log(OUT, `${meta.width}x${meta.height}`, (out.length / 1024).toFixed(0) + "KB", "corner", p(4, 4), "| wood", p(90, 540))
