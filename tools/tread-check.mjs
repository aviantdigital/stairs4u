import sharp from "sharp"

// Compare a candidate tread render against the white-oak reference:
// silhouette overlap (framing/pose), and the colour of the wood body.
const [refPath, candPath, ...rest] = process.argv.slice(2)
if (!refPath || !candPath) {
  console.error("usage: node tools/tread-check.mjs <ref> <candidate> [targetHex]")
  process.exit(1)
}
const targetHex = rest[0] ?? "#e6d4b6"
const N = 400

const load = async (p) => {
  const { data, info } = await sharp(p)
    .flatten({ background: "#ffffff" })
    .resize(N, N, { fit: "fill" })
    .removeAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true })
  return data
}

const hex2rgb = (h) => {
  const v = h.replace("#", "")
  return [parseInt(v.slice(0, 2), 16), parseInt(v.slice(2, 4), 16), parseInt(v.slice(4, 6), 16)]
}

// subject mask: anything meaningfully darker than paper white
const maskOf = (buf) => {
  const m = new Uint8Array(N * N)
  for (let i = 0, p = 0; i < buf.length; i += 3, p++) {
    const lum = 0.299 * buf[i] + 0.587 * buf[i + 1] + 0.114 * buf[i + 2]
    m[p] = lum < 246 ? 1 : 0
  }
  return m
}

const bboxOf = (m) => {
  let x0 = N, y0 = N, x1 = -1, y1 = -1, area = 0
  for (let y = 0; y < N; y++)
    for (let x = 0; x < N; x++)
      if (m[y * N + x]) {
        area++
        if (x < x0) x0 = x
        if (x > x1) x1 = x
        if (y < y0) y0 = y
        if (y > y1) y1 = y
      }
  return { x0, y0, x1, y1, w: x1 - x0 + 1, h: y1 - y0 + 1, area }
}

// wood body: subject pixels that are neither shadow-dark nor near-white paper
const woodStats = (buf, m) => {
  let r = 0, g = 0, b = 0, n = 0
  const vals = []
  for (let i = 0, p = 0; i < buf.length; i += 3, p++) {
    if (!m[p]) continue
    const lum = 0.299 * buf[i] + 0.587 * buf[i + 1] + 0.114 * buf[i + 2]
    if (lum < 70 || lum > 243) continue
    r += buf[i]; g += buf[i + 1]; b += buf[i + 2]; n++
    vals.push([buf[i], buf[i + 1], buf[i + 2]])
  }
  if (!n) return null
  // median (robust to a few bright specular pixels)
  const med = (k) => {
    const a = vals.map((v) => v[k]).sort((x, y) => x - y)
    return a[a.length >> 1]
  }
  return {
    mean: [Math.round(r / n), Math.round(g / n), Math.round(b / n)],
    median: [med(0), med(1), med(2)],
    px: n,
  }
}

const lumOf = ([r, g, b]) => 0.299 * r + 0.587 * g + 0.114 * b
const dist = (a, b) => Math.sqrt((a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2 + (a[2] - b[2]) ** 2)

const ascii = (m, cols = 56) => {
  const rows = Math.round((cols * N) / N / 2)
  const cw = N / cols, ch = N / rows
  let out = ""
  for (let ry = 0; ry < rows; ry++) {
    let line = ""
    for (let rx = 0; rx < cols; rx++) {
      let on = 0, tot = 0
      for (let y = Math.floor(ry * ch); y < (ry + 1) * ch; y++)
        for (let x = Math.floor(rx * cw); x < (rx + 1) * cw; x++) {
          tot++
          on += m[y * N + x]
        }
      const f = on / tot
      line += f > 0.66 ? "#" : f > 0.33 ? "+" : f > 0.08 ? "." : " "
    }
    out += line + "\n"
  }
  return out
}

const refBuf = await load(refPath)
const refM = maskOf(refBuf)
const refB = bboxOf(refM)
const refW = woodStats(refBuf, refM)

let inter = 0, union = 0
const cands = [candPath, ...rest.slice(1)]
for (const c of cands) {
  const buf = await load(c)
  const m = maskOf(buf)
  const b = bboxOf(m)
  inter = 0; union = 0
  for (let p = 0; p < N * N; p++) {
    const a = refM[p], d = m[p]
    if (a && d) inter++
    if (a || d) union++
  }
  const w = woodStats(buf, m)
  const tgt = hex2rgb(targetHex)
  console.log("\n=== " + c)
  console.log("  bbox ref ", `x${refB.x0}-${refB.x1} y${refB.y0}-${refB.y1}`, `w${refB.w} h${refB.h}`, `fill ${((refB.area / (refB.w * refB.h)) * 100).toFixed(0)}%`)
  console.log("  bbox cand", `x${b.x0}-${b.x1} y${b.y0}-${b.y1}`, `w${b.w} h${b.h}`, `fill ${((b.area / (b.w * b.h)) * 100).toFixed(0)}%`)
  console.log("  silhouette IoU", ((inter / union) * 100).toFixed(1) + "%")
  console.log("  ref  wood median", refW?.median.join(","), "lum", lumOf(refW?.median ?? [0, 0, 0]).toFixed(0))
  console.log("  cand wood median", w?.median.join(","), "lum", lumOf(w?.median ?? [0, 0, 0]).toFixed(0))
  console.log("  vs ash target", targetHex, "dist", dist(w?.median ?? [0, 0, 0], tgt).toFixed(1))
  console.log("  vs ref white oak dist", dist(w?.median ?? [0, 0, 0], refW?.median ?? [0, 0, 0]).toFixed(1))
  console.log(ascii(m))
}
