import sharp from "sharp"
import fs from "node:fs"

// Install a white-oak-derived tread render as a live species photo.
//
// The candidates are direct edits of public/photos/treads/white-oak.jpg, so the
// framing, camera and contact shadow already match the reference to within a
// pixel. What still needs work is the tone: the image model lands a bit warm and
// saturated, so the wood body is mapped per-channel onto the species target
// colour, the studio backdrop is re-lifted to pure white, and the frame is
// resampled to the 1080² catalogue size.
//
//   node scripts/install-species.mjs <src.png> <out.jpg> <#targetHex> [sat]
//
// sat < 1 desaturates around the wood's own mean grey (keeps the light/dark
// streaking of a species while dropping an orange cast).

const [SRC, OUT, TARGET, SATARG] = process.argv.slice(2)
if (!SRC || !OUT || !TARGET) {
  console.error("usage: node scripts/install-species.mjs <src> <out> <#hex> [sat]")
  process.exit(1)
}
const SAT = SATARG ? Number(SATARG) : 1

const hex2rgb = (h) => {
  const v = h.replace("#", "")
  return [parseInt(v.slice(0, 2), 16), parseInt(v.slice(2, 4), 16), parseInt(v.slice(4, 6), 16)]
}
const target = hex2rgb(TARGET)

const isWood = (r, g, b) => {
  const lum = 0.299 * r + 0.587 * g + 0.114 * b
  return lum >= 60 && lum <= 243
}
const medianOf = (data, c) => {
  const ch = []
  for (let i = 0; i < data.length; i += c) {
    if (!isWood(data[i], data[i + 1], data[i + 2])) continue
    ch.push([data[i], data[i + 1], data[i + 2]])
  }
  const med = (k) => {
    const a = ch.map((v) => v[k]).sort((x, y) => x - y)
    return a[a.length >> 1]
  }
  return [med(0), med(1), med(2)]
}

// 1. normalise to the catalogue frame
let buf = await sharp(SRC)
  .flatten({ background: "#ffffff" })
  .resize(1080, 1080, { fit: "cover", kernel: "lanczos3" })
  .removeAlpha()
  .raw()
  .toBuffer({ resolveWithObject: true })

const before = medianOf(buf.data, buf.info.channels)

// 2. per-channel gain onto the species target, plus optional saturation trim
const gain = [0, 1, 2].map((k) => Math.min(1.4, Math.max(0.7, target[k] / Math.max(20, before[k]))))
{
  const { data, info } = buf
  const c = info.channels
  for (let i = 0; i < data.length; i += c) {
    const r = data[i], g = data[i + 1], b = data[i + 2]
    if (!isWood(r, g, b)) continue
    const grey = (r + g + b) / 3
    for (let k = 0; k < 3; k++) {
      const src = data[i + k]
      const sat = grey + (src - grey) * SAT
      data[i + k] = Math.max(0, Math.min(255, Math.round(sat * gain[k])))
    }
  }
}

// 3. lift the neutral studio backdrop back to pure white (the grade tints it)
{
  const { data, info } = buf
  const c = info.channels
  for (let i = 0; i < data.length; i += c) {
    const r = data[i], g = data[i + 1], b = data[i + 2]
    const max = Math.max(r, g, b), min = Math.min(r, g, b)
    if (max - min > 12) continue
    const v = (r + g + b) / 3
    if (v < 214) continue
    let t = (v - 214) / 26
    t = t < 0 ? 0 : t > 1 ? 1 : t
    t = t * t * (3 - 2 * t)
    const o = Math.round(v + (255 - v) * t)
    data[i] = data[i + 1] = data[i + 2] = o
  }
}

// 4. re-grain crispness lost in the downscale, write the catalogue JPEG
const png = await sharp(buf.data, { raw: { width: 1080, height: 1080, channels: buf.info.channels } }).png().toBuffer()
const out = await sharp(png)
  .flatten({ background: "#ffffff" })
  .sharpen({ sigma: 0.8, m1: 0.6, m2: 0.35 })
  .jpeg({ quality: 90, chromaSubsampling: "4:4:4" })
  .toBuffer()
fs.writeFileSync(OUT, out)

const after = await sharp(OUT).removeAlpha().raw().toBuffer({ resolveWithObject: true })
const m = medianOf(after.data, after.info.channels)
const lum = (v) => (0.299 * v[0] + 0.587 * v[1] + 0.114 * v[2]).toFixed(0)
const dist = Math.hypot(m[0] - target[0], m[1] - target[1], m[2] - target[2])

// backdrop check: a white product tile must not carry a dirty wash
const px = after.data, ch = after.info.channels
const corner = [0, 1, 2].map((k) => px[(4 * 1080 + 4) * ch + k])
const edge = [0, 1, 2].map((k) => px[(1070 * 1080 + 540) * ch + k])

console.log(OUT, "1080x1080", (out.length / 1024).toFixed(0) + "KB")
console.log("  median  was", before.join(","), "→ now", m.join(","), "| target", target.join(","), "| dist", dist.toFixed(1))
console.log("  lum     was", lum(before), "→ now", lum(m), "| gain", gain.map((g) => g.toFixed(3)).join(","), "| sat", SAT)
console.log("  backdrop corner", corner.join(","), "bottom-edge", edge.join(","))
