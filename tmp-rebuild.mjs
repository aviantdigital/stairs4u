import { readFileSync, writeFileSync } from "node:fs"

const orig = readFileSync("src/index.css.bak", "utf8")

// Return [start, end) of the balanced {...} block that opens at or after `from`.
const blockEnd = (s, open) => {
  let depth = 0
  for (let i = open; i < s.length; i++) {
    if (s[i] === "{") depth++
    else if (s[i] === "}") {
      depth--
      if (depth === 0) return i + 1
    }
  }
  return s.length
}

let s = orig

// 1) remove compiled @font-face (they point at dist /assets/ and 404 in dev)
s = s.replace(/@font-face\s*\{[^}]*\}/g, "")

// 2) remove the old fontsource @imports (re-added in the header)
s = s.replace(/@import\s+"@fontsource\/montserrat\/[^"]+";\s*/g, "")

// 3) pull out the token :root block that holds the colour/shadow tokens
let tokenRoot = ""
for (const m of s.matchAll(/:root[^{]*\{/g)) {
  const open = m.index + m[0].length - 1
  const end = blockEnd(s, open)
  const block = s.slice(m.index, end)
  if (block.includes("--bg:")) {
    tokenRoot = block
    break
  }
}

// 4) unwrap compiled layers: drop properties/theme/base/components wrappers entirely,
//    keep the contents of utilities (and bare rules) so custom component CSS survives.
const dropLayers = ["properties", "theme", "base"]
for (const name of dropLayers) {
  const re = new RegExp(`@layer ${name}\\s*\\{`, "g")
  let m
  while ((m = re.exec(s))) {
    const open = m.index + m[0].length - 1
    const end = blockEnd(s, open)
    s = s.slice(0, m.index) + s.slice(end)
    re.lastIndex = m.index
  }
}
s = s.replace(/@layer components;\s*/g, "")
// unwrap @layer utilities{ ... } -> keep inner content
{
  const re = /@layer utilities\s*\{/g
  let m
  while ((m = re.exec(s))) {
    const open = m.index + m[0].length - 1
    const end = blockEnd(s, open)
    const inner = s.slice(open + 1, end - 1)
    s = s.slice(0, m.index) + inner + s.slice(end)
    re.lastIndex = m.index
  }
}

const header = `@import "@fontsource/montserrat/latin-400.css";
@import "@fontsource/montserrat/latin-500.css";
@import "@fontsource/montserrat/latin-600.css";
@import "@fontsource/montserrat/latin-700.css";
@import "@fontsource/montserrat/latin-800.css";
@import "tailwindcss";

/* Theme mappings so Tailwind generates utilities for the design tokens. */
@theme {
  --font-display: Montserrat, ui-sans-serif, system-ui, sans-serif;
  --color-ink: var(--ink);
  --color-muted: var(--muted);
  --color-line: var(--line);
  --color-canvas: var(--bg);
  --color-elev: var(--elev);
  --color-brass: var(--brass);
  --color-cta: var(--cta);
  --color-on-cta: var(--on-cta);
  --color-cta-well: var(--cta-well);
  --color-danger: var(--danger);
  --color-soft: var(--soft);
  --color-band: var(--band);
  --color-focus: var(--focus);
  --color-oak: var(--oak);
  --color-umber: var(--umber);
  --breakpoint-nav: 55rem;
}

`

const out = header + tokenRoot + "\n\n" + s.trimStart()
writeFileSync("src/index.css", out)
console.log({
  originalBytes: orig.length,
  newBytes: out.length,
  hasTokens: tokenRoot.length > 0,
  customGlassNav: out.includes(".glass-nav"),
  customStoreCard: out.includes(".store-card"),
  customSpecies: out.includes(".species-card"),
  keyframesMarquee: out.includes("@keyframes marquee"),
  fontFaceLeft: (out.match(/@font-face/g) || []).length,
  layersLeft: [...out.matchAll(/@layer [a-z]+/g)].map((m) => m[0]),
})
