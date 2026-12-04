import sharp from "sharp"

const pairs = [
  ["ref-tf-red-oak.png", "public/photos/treads/red-oak.jpg", "public/photos/treads/_gen/red-oak-compare.jpg"],
  ["ref-tf-walnut.png", "public/photos/treads/walnut.jpg", "public/photos/treads/_gen/walnut-compare.jpg"],
]

for (const [ref, live, out] of pairs) {
  const S = 900
  const a = await sharp(ref).resize(S, S, { fit: "cover" }).flatten({ background: "#fff" }).toBuffer()
  const b = await sharp(live).resize(S, S, { fit: "cover" }).flatten({ background: "#fff" }).toBuffer()
  await sharp({ create: { width: S * 2 + 24, height: S, channels: 3, background: "#e9e6e1" } })
    .composite([
      { input: a, left: 0, top: 0 },
      { input: b, left: S + 24, top: 0 },
    ])
    .jpeg({ quality: 92 })
    .toFile(out)
  console.log("wrote", out)
}
