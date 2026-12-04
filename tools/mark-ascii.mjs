// ASCII proof of the Stairs4U mark geometry (no image libs needed).
const pts = [
  [4, 25],
  [10, 25],
  [10, 19],
  [16, 19],
  [16, 13],
  [22, 13],
  [22, 7],
  [28, 7],
]
const stroke = 2.4
const brassSeg = 6 // last segment (22,7)->(28,7) is the brass top tread

const segDist = (px, py, [x1, y1], [x2, y2]) => {
  const dx = x2 - x1
  const dy = y2 - y1
  const len = dx * dx + dy * dy
  let t = len ? ((px - x1) * dx + (py - y1) * dy) / len : 0
  t = Math.max(0, Math.min(1, t))
  return Math.hypot(px - (x1 + t * dx), py - (y1 + t * dy))
}

const W = 72
const H = 34
let out = ""
for (let gy = 0; gy < H; gy++) {
  let line = ""
  for (let gx = 0; gx < W; gx++) {
    const x = (gx / (W - 1)) * 32
    const y = (gy / (H - 1)) * 32
    let best = Infinity
    let bestSeg = -1
    for (let i = 0; i < pts.length - 1; i++) {
      const d = segDist(x, y, pts[i], pts[i + 1])
      if (d < best) {
        best = d
        bestSeg = i
      }
    }
    const half = stroke / 2
    const ink = bestSeg === brassSeg ? "O" : "#"
    if (best <= half) line += ink
    else if (best <= half + 0.7) line += bestSeg === brassSeg ? "o" : "+"
    else line += "."
  }
  out += line + "\n"
}
console.log("O = brass top tread, # = ink steps, . = transparent")
console.log(out)
