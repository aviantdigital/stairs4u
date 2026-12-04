// Bakes the small grain swatches used by the wood-library ribbon.
// Same grading math as src/lib/wood.ts (gradeWoodPixel / woodGradeScale),
// so a swatch matches the color the 3D tread shows for that species.
//
//   node scripts/bake-wood-swatches.mjs
//
// Needs ffmpeg on PATH. Writes public/photos/grain/<speciesId>.webp (260x260).

import { execFileSync } from "node:child_process"
import { mkdirSync, rmSync, writeFileSync } from "node:fs"
import { tmpdir } from "node:os"
import { join } from "node:path"

const INCH = 0.0254
const SIZE = 260

const TEXTURE = {
  "white-oak": "white_oak_veneer",
  walnut: "walnut_veneer",
  "red-oak": "red_oak_veneer",
  ash: "ash_veneer",
  maple: "white_maple_veneer",
  hickory: "oak_veneer_01",
  mahogany: "rosewood_veneer1",
  teak: "teak_veneer",
  tigerwood: "teak_veneer",
  "american-cherry": "cherry_veneer",
  "brazilian-cherry": "sapele_veneer",
  quartersawn: "white_oak_veneer",
  birch: "white_maple_veneer",
  sapele: "sapele_veneer_02",
  cumaru: "teak_veneer",
}

const PHOTO_RGB = {
  white_oak_veneer: [144, 121, 98],
  red_oak_veneer: [195, 171, 145],
  walnut_veneer: [138, 106, 81],
  ash_veneer: [172, 149, 125],
  white_maple_veneer: [227, 212, 185],
  oak_veneer_01: [161, 126, 87],
  rosewood_veneer1: [109, 50, 16],
  teak_veneer: [176, 130, 87],
  cherry_veneer: [224, 176, 132],
  sapele_veneer: [198, 129, 89],
  sapele_veneer_02: [178, 116, 88],
}

const FACE_COLOR = {
  "white-oak": "#c4a06c",
  walnut: "#8d6348",
  "red-oak": "#c47a58",
  ash: "#e6d4b6",
  maple: "#ead9be",
  hickory: "#c9a06e",
  mahogany: "#8f4a30",
  teak: "#c4a06c",
  tigerwood: "#b8733a",
  "american-cherry": "#a85c3c",
  "brazilian-cherry": "#8a3828",
  quartersawn: "#dcc9a6",
  birch: "#f2e6d4",
  sapele: "#a45a38",
  cumaru: "#8d6434",
}

const hexToRgb = (hex) => {
  const value = hex.replace("#", "")
  return [
    Number.parseInt(value.slice(0, 2), 16),
    Number.parseInt(value.slice(2, 4), 16),
    Number.parseInt(value.slice(4, 6), 16),
  ]
}

const linearByte = (value) => Math.pow(value / 255, 2.2)

const tintFor = (speciesId) => {
  const photo = PHOTO_RGB[TEXTURE[speciesId]]
  const face = hexToRgb(FACE_COLOR[speciesId])
  const clamp = (value) => Math.min(2.7, Math.max(0.28, value))
  return [
    clamp(linearByte(face[0]) / linearByte(photo[0])),
    clamp(linearByte(face[1]) / linearByte(photo[1])),
    clamp(linearByte(face[2]) / linearByte(photo[2])),
  ]
}

const studioByte = (linear, mean) => {
  const desat = Math.min(0.35, mean)
  const mixed = linear * (1 - desat) + mean * desat
  const lit = mixed * 1.75 + 0.01
  const shaped = lit / (1 + Math.max(0, lit - 0.55) * 0.6)
  return Math.round(Math.pow(Math.min(Math.max(shaped, 0), 1), 1 / 2.2) * 255)
}

const smoothStep = (edge0, edge1, value) => {
  const amount = Math.min(1, Math.max(0, (value - edge0) / (edge1 - edge0)))
  return amount * amount * (3 - 2 * amount)
}

const tigerStripe = (across, along) => {
  const span = 11.5 * INCH
  const width = (across - 0.5) * span
  const length = (along - 0.5) * span
  const wave = Math.sin(width * 78 + Math.sin(length * 6))
  return 0.62 + 0.38 * smoothStep(-0.2, 0.85, wave)
}

const gradeWoodPixel = (red, green, blue, scale, band = 1) => {
  const linR = Math.pow(red / 255, 2.2) * scale[0] * band
  const linG = Math.pow(green / 255, 2.2) * scale[1] * band
  const linB = Math.pow(blue / 255, 2.2) * scale[2] * band
  const mean = (linR + linG + linB) / 3
  return [studioByte(linR, mean), studioByte(linG, mean), studioByte(linB, mean)]
}

const outDir = "public/photos/grain"
mkdirSync(outDir, { recursive: true })
const rawPath = join(tmpdir(), `stairs4u-wood-${process.pid}.rgb`)

for (const speciesId of Object.keys(TEXTURE)) {
  const textureId = TEXTURE[speciesId]
  const source = `public/textures/wood/${textureId}_diff.jpg`

  const raw = execFileSync(
    "ffmpeg",
    [
      "-v",
      "error",
      "-i",
      source,
      "-vf",
      `crop='min(iw,ih)*0.6':'min(iw,ih)*0.6',scale=${SIZE}:${SIZE}:flags=lanczos`,
      "-f",
      "rawvideo",
      "-pix_fmt",
      "rgb24",
      "-",
    ],
    { maxBuffer: 64 * 1024 * 1024 },
  )

  const scale = tintFor(speciesId)
  const striped = speciesId === "tigerwood"

  for (let pixel = 0; pixel < SIZE * SIZE; pixel += 1) {
    const index = pixel * 3
    const x = pixel % SIZE
    const y = Math.floor(pixel / SIZE)
    const band = striped ? tigerStripe(y / (SIZE - 1), x / (SIZE - 1)) : 1
    const [red, green, blue] = gradeWoodPixel(raw[index], raw[index + 1], raw[index + 2], scale, band)
    raw[index] = red
    raw[index + 1] = green
    raw[index + 2] = blue
  }

  writeFileSync(rawPath, raw)
  execFileSync("ffmpeg", [
    "-v",
    "error",
    "-y",
    "-f",
    "rawvideo",
    "-pix_fmt",
    "rgb24",
    "-s",
    `${SIZE}x${SIZE}`,
    "-i",
    rawPath,
    "-c:v",
    "libwebp",
    "-quality",
    "82",
    join(outDir, `${speciesId}.webp`),
  ])
  console.log("baked", `${speciesId}.webp`)
}

rmSync(rawPath, { force: true })
