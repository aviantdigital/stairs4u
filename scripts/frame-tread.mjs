import sharp from "sharp"
import fs from "node:fs"

// Snap a generated tread render onto the exact framing the shipped white-oak
// photo uses, so every species lines up in the same grid:
//   - object ~70% of the frame tall, top edge at 13.5%
//   - and wide enough to run off the left and right edges of the frame
// A near-white studio sweep is lifted to pure #ffffff first, so the object edge
// can be found on renders that came back on a light-grey background.
const W = 2048, H = 2048
const T = { heightPct: 0.695, topPct: 0.135, bleedPct: 1.02, maxHeightPct: 0.9 }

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

const bboxFrom = async (src) => {
  const { data, info } = await sharp(src).ensureAlpha().raw().toBuffer({ resolveWithObject: true })
  const { width: w, height: h, channels: c } = info
  let minx = w, miny = h, maxx = 0, maxy = 0
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const i = (y * w + x) * c
      const v = (data[i] + data[i + 1] + data[i + 2]) / 3; const chroma = Math.max(data[i], data[i + 1], data[i + 2]) - Math.min(data[i], data[i + 1], data[i + 2]); if (chroma > 12 || v < 140) {
        if (x < minx) minx = x
        if (x > maxx) maxx = x
        if (y < miny) miny = y
        if (y > maxy) maxy = y
      }
    }
  }
  return { minx, miny, maxx, maxy, w, h }
}

for (const file of process.argv.slice(2)) {
  const lifted = await liftBackdrop(fs.readFileSync(file))
  const b = await bboxFrom(lifted)
  const objW = b.maxx - b.minx + 1
  const objH = b.maxy - b.miny + 1

  const heightScale = (T.heightPct * H) / objH
  const bleedScale = (T.bleedPct * W) / objW
  let scale = Math.max(heightScale, bleedScale)
  if (objH * scale > T.maxHeightPct * H) scale = heightScale

  const sw = Math.round(b.w * scale)
  const sh = Math.round(b.h * scale)
  const left = W / 2 - ((b.minx + b.maxx) / 2) * scale
  const top = T.topPct * H - b.miny * scale

  const padL = Math.max(0, Math.ceil(left)) + 8
  const padT = Math.max(0, Math.ceil(top)) + 8
  const padR = Math.max(0, Math.ceil(W - sw - left)) + 8
  const padB = Math.max(0, Math.ceil(H - sh - top)) + 8

  const scaled = await sharp(lifted).resize(sw, sh, { fit: "fill", kernel: "lanczos3" }).png().toBuffer()
  const canvas = await sharp(scaled)
    .extend({ top: padT, bottom: padB, left: padL, right: padR, background: "#ffffff" })
    .png()
    .toBuffer()
  const out = await sharp(canvas)
    .extract({ left: padL - Math.round(left), top: padT - Math.round(top), width: W, height: H })
    .png()
    .toBuffer()
  fs.writeFileSync(file, out)

  const a = await bboxFrom(fs.readFileSync(file))
  console.log(
    file.split("/").pop().padEnd(26),
    `${b.w}x${b.h}`,
    "obj",
    `${objW}x${objH}`,
    "scale",
    scale.toFixed(3),
    "->",
    `${(((a.maxx - a.minx + 1) / W) * 100).toFixed(0)}x${(((a.maxy - a.miny + 1) / H) * 100).toFixed(0)}%`,
    "top",
    ((a.miny / H) * 100).toFixed(1) + "%",
    "left",
    ((a.minx / W) * 100).toFixed(1) + "%",
  )
}
