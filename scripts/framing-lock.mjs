import sharp from "sharp"

// Framing lock check: every live tread photo against the white-oak reference the
// species edits were derived from, at the size the catalogue actually renders.
const N = 1080
const prep = async (p) =>
  sharp(p).flatten({ background: "#ffffff" }).resize(N, N, { fit: "cover", kernel: "lanczos3" }).removeAlpha().raw().toBuffer()

const sil = (d) => {
  const a = new Uint8Array(N * N)
  for (let p = 0, i = 0; p < N * N; p++, i += 3) a[p] = 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2] < 247 ? 1 : 0
  return a
}

const ref = sil(await prep("public/photos/treads/white-oak.jpg"))
for (const id of ["white-oak", "red-oak", "walnut", "ash", "maple", "hickory", "quartersawn", "teak", "mahogany", "american-cherry", "birch", "sapele", "brazilian-cherry", "cumaru"]) {
  const d = await prep(`public/photos/treads/${id}.jpg`)
  const s = sil(d)
  let diff = 0
  for (let i = 0; i < ref.length; i++) if (ref[i] !== s[i]) diff++
  console.log(id.padEnd(16), "framing diff vs white-oak", (100 * diff / ref.length).toFixed(2) + "%")
}
