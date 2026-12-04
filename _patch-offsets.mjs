import fs from "node:fs"

const patchAll = (file, pairs) => {
  let src = fs.readFileSync(file, "utf8")
  for (const [from, to] of pairs) {
    if (!src.includes(from)) {
      console.error(`NO MATCH in ${file}: ${from}`)
      process.exit(1)
    }
    src = src.split(from).join(to)
  }
  fs.writeFileSync(file, src)
  console.log(`patched ${file}`)
}

// the announcement bar adds 2rem to the fixed header, so every page that
// starts under it keeps the same breathing room
patchAll("src/index.css", [[".page-pad{padding-top:calc(5.75rem", ".page-pad{padding-top:calc(7.75rem"]])
patchAll("src/pages/ProductPage.tsx", [["pt-[calc(6rem+env", "pt-[calc(8rem+env"]])
patchAll("src/components/design/StringerDetail.tsx", [["pt-[calc(6rem+env", "pt-[calc(8rem+env"]])
patchAll("src/components/ui/Craft.tsx", [["pt-[calc(6.4rem+env", "pt-[calc(8.4rem+env"]])
patchAll("src/pages/HomePage.tsx", [["pt-[calc(6.4rem+env", "pt-[calc(8.4rem+env"]])
