import { readFileSync, writeFileSync } from "node:fs"

const p = "src/styles/hero.css"
let css = readFileSync(p, "utf8")

const start = css.indexOf("/* Header logo tone.")
const end = css.indexOf("@media (prefers-reduced-motion: reduce)")
if (start === -1 || end === -1 || end < start) throw new Error("anchor not found")

const block = `/* Logo tone.
   The lockup ships as two baked artworks — ink + brass for light grounds,
   paper + brass for dark grounds — and CSS swaps them instead of filtering a
   single file, because a filter would flatten the brass accent to white.
   Three triggers, one outcome: the dark theme, the frame's scroll state
   (data-logo-tone="on-dark" while the header floats over the hero photo), and
   an explicit <Stairs4ULogo tone="on-dark"> for bespoke placements. */
.logo-on-dark {
  display: none;
}

html.dark .logo-on-light,
[data-logo-tone="on-dark"] .logo-on-light,
[data-logo="on-dark"] .logo-on-light {
  display: none;
}

html.dark .logo-on-dark,
[data-logo-tone="on-dark"] .logo-on-dark,
[data-logo="on-dark"] .logo-on-dark {
  display: block;
}

`

css = css.slice(0, start) + block + css.slice(end)
writeFileSync(p, css)
console.log("hero.css updated")
