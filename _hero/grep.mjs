import { readFileSync } from "node:fs"
const t = readFileSync(process.argv[2], "utf8")
console.log((t.match(/stairs-hero[\w.-]*/g) || []).filter((v, i, a) => a.indexOf(v) === i).join("\n"))
