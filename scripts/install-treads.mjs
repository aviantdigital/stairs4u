import sharp from "sharp"
import fs from "node:fs"

// Install generated 2048² candidates as the live 1080² tread photos.
// Same recipe that shipped white oak: lanczos down to 1080², neutral studio
// backdrop lifted to pure white, JPEG q90 4:4:4.
const SPECIES = ["red-oak", "walnut"]
// source override: red oak was re-framed after the render hit the right border
const SRC = { "red-oak": "public/photos/treads/_gen/red-oak-01-framed.png" }

const liftBackdrop = async (buf) => {
  const { data, info } = await sharp(buf).ensureAlpha().raw().toBuffer({ resolveWithObject: true })
  const { width: w, height: h, channels: c } = info
  for (let i = 0; i < data.length; i += c) {
    const r = data[i], g = data[i + 1], b = data[i + 2]
    const max = Math.max(r, g, b), min = Math.min(r, g, b)
    if (max - min > 10) continue // wood is chromatic, leave it alone
    const v = (r + g + b) / 3
    if (v < 222) continue
    let t = (v - 222) / 18
    t = t < 0 ? 0 : t > 1 ? 1 : t
    t = t * t * (3 - 2 * t) // smoothstep
    const out = v + (255 - v) * t
    data[i] = data[i + 1] = data[i + 2] = Math.round(out)
  }
  return sharp(data, { raw: { width: w, height: h, channels: 4 } }).png().toBuffer()
}

for (const id of SPECIES) {
  const src = SRC[id] ?? `public/photos/treads/_gen/${id}-01.png`
  const live = `public/photos/treads/${id}.jpg`
  const backup = `public/photos/treads/_gen/${id}-original.jpg`
  if (!fs.existsSync(src)) throw new Error("missing " + src)
  if (fs.existsSync(live) && !fs.existsSync(backup)) fs.copyFileSync(live, backup)

  const flat = await liftBackdrop(src)
  const out = await sharp(flat)
    .flatten({ background: "#ffffff" })
    .resize(1080, 1080, { fit: "cover", kernel: "lanczos3" })
    .jpeg({ quality: 90, chromaSubsampling: "4:4:4" })
    .toBuffer()
  fs.writeFileSync(live, out)

  const meta = await sharp(live).metadata()
  const probe = await sharp(live).raw().toBuffer({ resolveWithObject: true })
  const p = (x, y) => {
    const i = (y * 1080 + x) * probe.info.channels
    return [probe.data[i], probe.data[i + 1], probe.data[i + 2]].join(",")
  }
  console.log(
    id.padEnd(9),
    `${meta.width}x${meta.height}`,
    (out.length / 1024).toFixed(0) + "KB",
    "corner",
    p(4, 4),
    "| wood",
    p(8, 540),
  )
}
