import sharp from "sharp"

// Fidelity check: does each enhanced photo still show the SAME staircase?
// Both images are reduced to a 48x60 grayscale thumbnail; the mean absolute
// difference is the drift score. < 18 = same composition, > 35 = redesigned.
const IDS = ["chicago", "kansas", "madrid", "new-york", "oslo", "paris", "san-diego", "seattle", "tokyo"]
const EXT = { chicago: "webp", kansas: "png", madrid: "png", "new-york": "webp", oslo: "webp", paris: "webp", "san-diego": "webp", seattle: "webp", tokyo: "png" }

const thumb = async (p) =>
  (await sharp(p).resize(48, 60, { fit: "fill" }).greyscale().raw().toBuffer({ resolveWithObject: true })).data

const rows = []
for (const id of IDS) {
  const a = await thumb(`public/photos/stringers/_gen/${id}-original.${EXT[id]}`)
  const b = await thumb(`public/photos/stringers/_gen/${id}-01.png`)
  let sum = 0
  for (let i = 0; i < a.length; i++) sum += Math.abs(a[i] - b[i])
  const drift = sum / a.length
  const verdict = drift < 18 ? "same composition" : drift < 35 ? "minor reframe" : "CHECK - redesigned?"
  rows.push({ id, drift: +drift.toFixed(1), verdict })
}
console.table(rows)
