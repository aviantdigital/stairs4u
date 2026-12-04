import { readFileSync } from "node:fs"

const files = process.argv.slice(2)
for (const f of files) {
  let txt = ""
  try { txt = readFileSync(f, "utf8") } catch { console.log(`${f}: missing`); continue }
  const v = [...txt.matchAll(/lavfi\.signalstats\.YAVG=([\d.]+)/g)].map(m => +m[1])
  if (!v.length) { console.log(`${f}: no samples`); continue }
  const mean = v.reduce((a, b) => a + b, 0) / v.length
  const q = (p) => v.slice().sort((a, b) => a - b)[Math.floor(p * (v.length - 1))]
  const drift = ((v.slice(-Math.max(1, Math.floor(v.length / 4))).reduce((a, b) => a + b, 0) / Math.max(1, Math.floor(v.length / 4))) / (v.slice(0, Math.max(1, Math.floor(v.length / 4))).reduce((a, b) => a + b, 0) / Math.max(1, Math.floor(v.length / 4)))).toFixed(2)
  console.log(`${f}\n  frames=${v.length} mean=${mean.toFixed(2)} p50=${q(0.5).toFixed(2)} p95=${q(0.95).toFixed(2)} max=${Math.max(...v).toFixed(2)} endStartRatio=${drift}`)
}
