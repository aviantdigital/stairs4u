import sharp from "sharp"

// Numeric report for white-oak-derived species candidates: framing lock vs the
// reference (silhouette diff), wood median tone, and backdrop cleanliness.
//   node scripts/probe-v3.mjs
const N = 1080
const prep = async (p) =>
  sharp(p).flatten({ background: "#ffffff" }).resize(N, N, { fit: "cover", kernel: "lanczos3" }).removeAlpha().raw().toBuffer({ resolveWithObject: true })

const med = (d) => {
  const ch = []
  for (let i = 0; i < d.data.length; i += 3) {
    const r = d.data[i], g = d.data[i + 1], b = d.data[i + 2]
    const l = 0.299 * r + 0.587 * g + 0.114 * b
    if (l < 60 || l > 243) continue
    ch.push([r, g, b])
  }
  const m = (k) => {
    const a = ch.map((v) => v[k]).sort((x, y) => x - y)
    return a[a.length >> 1]
  }
  return [[m(0), m(1), m(2)], ch.length]
}

const sil = (d) => {
  const a = new Uint8Array(N * N)
  for (let p = 0, i = 0; p < N * N; p++, i += 3) a[p] = 0.299 * d.data[i] + 0.587 * d.data[i + 1] + 0.114 * d.data[i + 2] < 247 ? 1 : 0
  return a
}

const ref = await prep("public/photos/treads/white-oak.jpg")
const rs = sil(ref)
const refMeta = await sharp("public/photos/treads/white-oak.jpg").metadata()
console.log("REF white-oak", `${refMeta.width}x${refMeta.height}`, "median", med(ref)[0].join(","), "woodpx", med(ref)[1])

const ids = process.argv.slice(2)
const list = ids.length ? ids : ["mahogany", "teak", "quartersawn", "american-cherry", "birch"]
for (const id of list) {
  const p = `public/photos/treads/_gen/${id}-v3.png`
  const meta = await sharp(p).metadata()
  const d = await prep(p)
  const [m, n] = med(d)
  const ds = sil(d)
  let diff = 0
  for (let i = 0; i < rs.length; i++) if (rs[i] !== ds[i]) diff++
  const i4 = (4 * N + 4) * 3
  const i5 = ((N - 10) * N + N / 2) * 3
  console.log(
    id.padEnd(16),
    `${meta.width}x${meta.height}`,
    "median", m.join(","),
    "lum", (0.299 * m[0] + 0.587 * m[1] + 0.114 * m[2]).toFixed(0),
    "woodpx", n,
    "sil-diff", (100 * diff / rs.length).toFixed(2) + "%",
    "corner", [d.data[i4], d.data[i4 + 1], d.data[i4 + 2]].join(","),
    "edge", [d.data[i5], d.data[i5 + 1], d.data[i5 + 2]].join(","),
  )
}
