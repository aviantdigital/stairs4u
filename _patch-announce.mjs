import fs from "node:fs"

const patch = (file, from, to) => {
  const src = fs.readFileSync(file, "utf8")
  if (!src.includes(from)) {
    console.error(`NO MATCH in ${file}:\n${from}`)
    process.exit(1)
  }
  fs.writeFileSync(file, src.replace(from, to))
  console.log(`patched ${file}`)
}

patch(
  "src/components/layout/SiteFrame.tsx",
  `        style={{ ...headerPaint(paint), color: onPhoto ? "#fff" : "var(--ink)" }}
      >
        <nav`,
  `        style={{ ...headerPaint(paint), color: onPhoto ? "#fff" : "var(--ink)" }}
      >
        <AnnouncementBar />
        <nav`,
)

patch(
  "src/components/layout/SiteFrame.tsx",
  `import { Container } from "./Container"`,
  `import { AnnouncementBar } from "./AnnouncementBar"
import { Container } from "./Container"`,
)

// the mobile menu panel starts below the header — the bar adds 2rem to it
patch(
  "src/components/layout/SiteFrame.tsx",
  `px-5 pb-8 pt-[calc(4.5rem+env(safe-area-inset-top,0px))]`,
  `px-5 pb-8 pt-[calc(6.5rem+env(safe-area-inset-top,0px))]`,
)
