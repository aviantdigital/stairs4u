import sharp from "sharp"

for (const f of ["ref-tf-white-oak.png", "public/photos/treads/_gen/white-oak-v3.png"]) {
  const { data, info } = await sharp(f).removeAlpha().resize(64, 64, { fit: "fill" }).raw().toBuffer({ resolveWithObject: true })
  const c = info.channels
  console.log("\n==", f)
  // print RGB for a few sample points across the frame (normalized coords)
  for (const [fx, fy, label] of [
    [0.2, 0.3, "upper-left face"],
    [0.45, 0.45, "mid face"],
    [0.7, 0.6, "lower-right area"],
    [0.85, 0.68, "far right dark"],
    [0.9, 0.8, "bottom right dark"],
    [0.55, 0.75, "under-nose"],
  ]) {
    const x = Math.round(fx * 63), y = Math.round(fy * 63)
    const i = (y * 64 + x) * c
    console.log(`  ${label.padEnd(18)} rgb(${data[i]},${data[i + 1]},${data[i + 2]})`)
  }
}
