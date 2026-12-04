import sharp from "sharp"
import fs from "node:fs"

// Install the generated 2K renders as the live 1080² tread photos.
// Same recipe that shipped white oak / red oak / walnut: neutral studio
// backdrop lifted to pure white, lanczos down to 1080², JPEG q90 4:4:4.
const SRC = {
  ash: "ash-01.png",
  maple: "maple-01.png",
  hickory: "hickory-01.png",
  mahogany: "mahogany-02.png",
  tigerwood: "tigerwood-01.png",
  "brazilian-cherry": "brazilian-cherry-01.png",
  "american-cherry": "american-cherry-02.png",
  quartersawn: "quartersawn-01.png",
  teak: "teak-01.png",
  sapele: "sapele-02.png",
}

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
    const out = v + (255 - v) * t
    data[i] = data[i + 1] = data[i + 2] = Math.round(out)
  }
  return sharp(data, { raw: { width: w, height: h, channels: 4 } }).png().toBuffer()
}

for (const [id, name] of Object.entries(SRC)) {
  const src = `public/photos/treads/_gen/${name}`
  const live = `public/photos/treads/${id}.jpg`
  const backup = `public/photos/treads/_gen/${id}-original.jpg`
  if (!fs.existsSync(src)) throw new Error("missing " + src)
  if (fs.existsSync(live) && !fs.existsSync(backup)) fs.copyFileSync(live, backup)

  const flat = await liftBackdrop(fs.readFileSync(src))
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
  console.log(id.padEnd(17), `${meta.width}x${meta.height}`, (out.length / 1024).toFixed(0) + "KB", "corner", p(4, 4), "| wood", p(8, 540))
}
