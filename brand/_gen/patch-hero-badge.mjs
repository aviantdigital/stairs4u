import { readFileSync, writeFileSync } from "node:fs"

const path = "src/pages/HomePage.tsx"
let src = readFileSync(path, "utf8")

const oldBlock = `          <motion.div
            {...step(5)}
            className="hero-verified mt-9 flex flex-col items-center gap-2 sm:flex-row sm:justify-center sm:gap-3 md:mt-11"
          >
            <img
              src="/Home-Stars-Certified.webp"
              alt="HomeStars verified"
              width={320}
              height={320}
              className="h-12 w-auto shrink-0 md:h-14 lg:h-16"
            />
            <p className="text-[11px] font-medium uppercase leading-snug tracking-[0.14em] text-white/85 sm:text-xs">
              HomeStars verified
            </p>
          </motion.div>`

const newBlock = `          <motion.div {...step(5)} className="hero-verified mt-9 flex flex-wrap items-center gap-x-5 gap-y-3 md:mt-11">
            <div className="flex items-center gap-3">
              <img
                src="/Home-Stars-Certified.webp"
                alt="HomeStars verified"
                width={320}
                height={320}
                className="h-12 w-auto shrink-0 md:h-14 lg:h-16"
              />
              <p className="text-[11px] font-medium uppercase leading-snug tracking-[0.14em] text-white/85 sm:text-xs">
                HomeStars verified
              </p>
            </div>
            <span className="hero-trust-rule" aria-hidden="true" />
            <GoogleReviewsBadge className="hero-google-badge" />
          </motion.div>`

if (!src.includes(oldBlock)) {
  console.error("hero block not found")
  process.exit(1)
}
src = src.replace(oldBlock, newBlock)

const importAnchor = 'import { ScrollRow } from "../components/ui/ScrollRow"'
if (!src.includes('GoogleReviewsBadge"')) {
  src = src.replace(importAnchor, `${importAnchor}\nimport { GoogleReviewsBadge } from "../components/ui/GoogleReviewsBadge"`)
}

writeFileSync(path, src)
console.log("patched", path)
