import sharp from "sharp"

// Match a candidate tread render's LOW-FREQUENCY lighting to the reference
// photo (same studio light, same shadow on the end face) while keeping the
// candidate's own high-frequency grain. Hue/chroma of the candidate is kept.
//
// usage: node tools/match-tread-tone.mjs <ref> <cand> <out> [sigma] [strength]

const [refPath, candPath, outPath, sigmaArg, strengthArg] = process.argv.slice(2)
if (!refPath || !candPath || !outPath) {
  console.error("usage: node tools/match-tread-tone.mjs <ref> <cand> <out> [sigma=36] [strength=1]")
  process.exit(1)
}
const SIGMA = Number(sigmaArg ?? 36) // low-frequency radius
const STRENGTH = Number(strengthArg ?? 1) // 0..1
const N = 1080

const prep = async (p) =>
  sharp(p)
    .flatten({ background: "#ffffff" })
    .resize(N, N, { fit: "fill", kernel: "lanczos3" })
    .removeAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true })

const lum = (buf) => {
  const out = new Float32Array(N * N)
  for (let i = 0, p = 0; i < buf.length; i += 3, p++)
    out[p] = 0.299 * buf[i] + 0.587 * buf[i + 1] + 0.114 * buf[i + 2]
  return out
}

// gaussian blur of a single-channel float map via sharp (encode as 8-bit grey)
const blurOf = async (map) => {
  const bytes = Buffer.alloc(N * N)
  for (let p = 0; p < N * N; p++) bytes[p] = Math.max(0, Math.min(255, Math.round(map[p])))
  const { data } = await sharp(bytes, { raw: { width: N, height: N, channels: 1 } })
    .blur(SIGMA)
    .raw()
    .toBuffer({ resolveWithObject: true })
  const out = new Float32Array(N * N)
  for (let p = 0; p < N * N; p++) out[p] = data[p]
  return out
}

const refBuf = (await prep(refPath)).data
const candBuf = (await prep(candPath)).data
const Lref = lum(refBuf)
const Lc = lum(candBuf)

// subject mask from the reference (the tread occupancy we want to keep lit the same)
const mask = await (async () => {
  const bytes = Buffer.alloc(N * N)
  for (let p = 0; p < N * N; p++) bytes[p] = Lref[p] < 247 ? 255 : 0
  const { data } = await sharp(bytes, { raw: { width: N, height: N, channels: 1 } })
    .blur(3)
    .raw()
    .toBuffer({ resolveWithObject: true })
  const m = new Float32Array(N * N)
  for (let p = 0; p < N * N; p++) m[p] = data[p] / 255
  return m
})()

const Bref = await blurOf(Lref)
const Bc = await blurOf(Lc)

// gain per pixel, multiplicative so hue survives; clamped so nothing blows up
const out = Buffer.alloc(N * N * 3)
let dSum = 0, dBefore = 0
for (let p = 0; p < N * N; p++) {
  const i = p * 3
  const d = (Bref[p] - Bc[p]) * STRENGTH * mask[p]
  dSum += Math.abs(d)
  const gain = Math.max(0.55, Math.min(1.6, (Lc[p] + d) / Math.max(24, Lc[p])))
  for (let k = 0; k < 3; k++) {
    let v = candBuf[i + k] * gain
    out[i + k] = Math.max(0, Math.min(255, Math.round(v)))
  }
}
// how much low-frequency error was there before / after (inside the mask)
let lfBefore = 0, lfAfter = 0, n = 0
for (let p = 0; p < N * N; p++) {
  if (mask[p] < 0.5) continue
  lfBefore += (Bref[p] - Bc[p]) ** 2
  const lo = Math.round(Math.max(0, Math.min(255, Lc[p] + (Bref[p] - Bc[p]) * STRENGTH)))
  lfAfter += (Bref[p] - lo) ** 2
  n++
}

await sharp(out, { raw: { width: N, height: N, channels: 3 } })
  .jpeg({ quality: 92, chromaSubsampling: "4:4:4" })
  .toFile(outPath)

console.log("wrote", outPath)
console.log("  low-freq RMS vs ref  before", Math.sqrt(lfBefore / n).toFixed(2), "-> after", Math.sqrt(lfAfter / n).toFixed(2))
console.log("  mean |gain delta|    ", (dSum / n).toFixed(2))
