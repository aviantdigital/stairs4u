import sharp from "sharp"
import fs from "node:fs"

// Install a white-oak-derived tread render for a species whose render is much
// more saturated/red than the catalogue tone.
//
// install-species.mjs maps the wood median onto the target with a clamped
// per-channel gain. For tigerwood the render lands at r/g ≈ 2.08 while the TF
// reference sits at ≈ 1.62, so the green gain needs 1.67 — past the 1.4 clamp —
// and the result reads terracotta instead of amber-striped tigerwood.
//
// This variant matches in HSL instead: hue is rotated by the difference between
// the render's wood median and the target, S and L are scaled by their ratios,
// highlights get a soft knee so the nosing specular doesn't clip into the white
// backdrop, then the studio backdrop is re-lifted to pure white.
//
//   node scripts/install-tigerwood.mjs <src.png> <out.jpg> <#targetHex> [contrast]

const [SRC, OUT, TARGET, CARG, FARG] = process.argv.slice(2)
if (!SRC || !OUT || !TARGET) {
  console.error("usage: node scripts/install-tigerwood.mjs <src> <out> <#hex> [contrast]")
  process.exit(1)
}
const CONTRAST = CARG ? Number(CARG) : 1
const FLOOR = FARG ? Number(FARG) : 60

const hex2rgb = (h) => {
  const v = h.replace("#", "")
  return [parseInt(v.slice(0, 2), 16), parseInt(v.slice(2, 4), 16), parseInt(v.slice(4, 6), 16)]
}
const target = hex2rgb(TARGET)

const isWood = (r, g, b) => {
  const lum = 0.299 * r + 0.587 * g + 0.114 * b
  return lum >= FLOOR && lum <= 243
}

const rgb2hsl = (r, g, b) => {
  r /= 255; g /= 255; b /= 255
  const max = Math.max(r, g, b), min = Math.min(r, g, b)
  const l = (max + min) / 2
  if (max === min) return [0, 0, l]
  const d = max - min
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min)
  let h
  if (max === r) h = ((g - b) / d + (g < b ? 6 : 0)) / 6
  else if (max === g) h = ((b - r) / d + 2) / 6
  else h = ((r - g) / d + 4) / 6
  return [h, s, l]
}

const hsl2rgb = (h, s, l) => {
  if (s === 0) { const v = Math.round(l * 255); return [v, v, v] }
  const q = l < 0.5 ? l * (1 + s) : l + s - l * s
  const p = 2 * l - q
  const f = (t) => {
    if (t < 0) t += 1
    if (t > 1) t -= 1
    if (t < 1 / 6) return p + (q - p) * 6 * t
    if (t < 1 / 2) return q
    if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6
    return p
  }
  return [f(h + 1 / 3), f(h), f(h - 1 / 3)].map((v) => Math.round(Math.max(0, Math.min(1, v)) * 255))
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
const pct = (data, c, q) => {
  const a = []
  for (let i = 0; i < data.length; i += c) {
    if (!isWood(data[i], data[i + 1], data[i + 2])) continue
    a.push(0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2])
  }
  a.sort((x, y) => x - y)
  return a[Math.floor(a.length * q)]
}

// 1. catalogue frame
let buf = await sharp(SRC)
  .flatten({ background: "#ffffff" })
  .resize(1080, 1080, { fit: "cover", kernel: "lanczos3" })
  .removeAlpha()
  .raw()
  .toBuffer({ resolveWithObject: true })

const before = medianOf(buf.data, buf.info.channels)
const [bh, bs, bl] = rgb2hsl(before[0], before[1], before[2])
const [th, ts, tl] = rgb2hsl(target[0], target[1], target[2])

// 2. hue rotate + S/L scale, with a soft knee on the top of the range
{
  const { data, info } = buf
  const c = info.channels
  const dh = th - bh
  const ks = bs > 0.02 ? ts / bs : 1
  const kl = bl > 0.02 ? tl / bl : 1
  for (let i = 0; i < data.length; i += c) {
    const r = data[i], g = data[i + 1], b = data[i + 2]
    if (!isWood(r, g, b)) continue
    let [h, s, l] = rgb2hsl(r, g, b)
    if (s > 0.02) {
      h += dh
      if (h < 0) h += 1
      if (h > 1) h -= 1
      // midtone contrast around the wood median keeps the tiger stripes readable
      s = Math.min(1, Math.max(0, s * ks))
      l = bl + (l - bl) * CONTRAST
      l *= kl
      if (l > 0.86) l = 0.86 + (l - 0.86) * 0.32
    }
    const out = hsl2rgb(h, Math.min(1, Math.max(0, s)), Math.min(1, Math.max(0, l)))
    data[i] = out[0]; data[i + 1] = out[1]; data[i + 2] = out[2]
  }
}

// 3. studio backdrop back to pure white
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

// 4. crispness + catalogue JPEG
const png = await sharp(buf.data, { raw: { width: 1080, height: 1080, channels: buf.info.channels } }).png().toBuffer()
const out = await sharp(png)
  .flatten({ background: "#ffffff" })
  .sharpen({ sigma: 0.8, m1: 0.6, m2: 0.35 })
  .jpeg({ quality: 90, chromaSubsampling: "4:4:4" })
  .toBuffer()
fs.writeFileSync(OUT, out)

const after = await sharp(OUT).removeAlpha().raw().toBuffer({ resolveWithObject: true })
const m = medianOf(after.data, after.info.channels)
const dist = Math.hypot(m[0] - target[0], m[1] - target[1], m[2] - target[2])
const px = after.data, ch = after.info.channels
const corner = [0, 1, 2].map((k) => px[(4 * 1080 + 4) * ch + k])
const edge = [0, 1, 2].map((k) => px[(1070 * 1080 + 540) * ch + k])

console.log(OUT, "1080x1080", (out.length / 1024).toFixed(0) + "KB")
console.log("  median  was", before.join(","), "→ now", m.join(","), "| target", target.join(","), "| dist", dist.toFixed(1))
console.log("  hue     was", (bh * 360).toFixed(1), "→ target", (th * 360).toFixed(1), "| S", bs.toFixed(2), "→", ts.toFixed(2), "| L", bl.toFixed(3), "→", tl.toFixed(3), "| contrast", CONTRAST)
console.log("  lum     p10/p50/p90", [0.1, 0.5, 0.9].map((q) => pct(after.data, ch, q).toFixed(0)).join("/"))
console.log("  backdrop corner", corner.join(","), "bottom-edge", edge.join(","))
