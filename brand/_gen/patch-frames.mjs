import { readFileSync, writeFileSync } from "node:fs"

const p = "src/components/layout/SiteFrame.tsx"
let s = readFileSync(p, "utf8")
const before = s
s = s.replace('<Stairs4ULogo markClassName="sm:h-[2.125rem]" />', "<Stairs4ULogo />")
if (s === before) throw new Error("no change")
writeFileSync(p, s)
console.log("SiteFrame updated")
