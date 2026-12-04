import { readFileSync } from "node:fs"

const old = readFileSync("src/index.css.bak", "utf8")
console.log("keyframes:", [...old.matchAll(/@keyframes\s+([\w-]+)/g)].map((m) => m[1]))
console.log("font-face:", (old.match(/@font-face/g) || []).length)
// Top-level rules after @layer utilities that are not generated utilities (no escaped Tailwind syntax)
const custom = [...old.matchAll(/(^|\})\s*(\.[a-zA-Z][\w-]*(?:[\s,.:>+~][^{]*)?)\{/g)].map((m) => m[2].trim())
const uniq = [...new Set(custom)].filter((s) => !/\\/.test(s) && !/^\.(sr-only|container|hidden|flex|grid|block|inline|absolute|fixed|relative|static|invisible|visible|collapse|overflow|rounded|border|shadow|text|bg|font|tracking|leading|gap|space|mt|mb|mx|my|p|px|py|pt|pb|pl|pr|m|w|h|min|max|size|z|inset|top|bottom|left|right|flex|grid|items|justify|self|order|col|row|aspect|object|opacity|transition|duration|ease|cursor|select|pointer|touch|scroll|whitespace|break|truncate|list|underline|no|outline|ring|divide|fill|stroke|blur|backdrop|transform|translate|rotate|scale|skew|origin|will|animate|appearance|content|align|place|from|to|via)/.test(s))
console.log("custom selectors:", uniq.slice(0, 80))
