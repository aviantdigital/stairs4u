import { readFileSync, writeFileSync, copyFileSync } from "node:fs"

const path = "src/index.css"
copyFileSync(path, "src/index.css.bak")
let css = readFileSync(path, "utf8")
const before = (css.match(/@font-face/g) || []).length
// Remove every compiled @font-face block that points at dist /assets/ hashed files.
css = css.replace(/@font-face\s*\{[^}]*\}/g, (block) => (block.includes("/assets/") ? "" : block))
const after = (css.match(/@font-face/g) || []).length
writeFileSync(path, css)
console.log({ before, after, bytes: css.length })
