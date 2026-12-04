import fs from "node:fs"

const file = "src/pages/CheckoutPage.tsx"
let src = fs.readFileSync(file, "utf8")

const from = `        <p className="store-price mt-6 border-t border-line pt-4 text-[2rem]">{money(subtotal)}</p>`
const to = `        <FreeShippingMeter className="mt-6" />
        <p className="store-price mt-4 border-t border-line pt-4 text-[2rem]">{money(subtotal)}</p>`

const importFrom = `import { PrimaryButton, PrimaryLink, focusRing } from "../components/ui/Buttons"`
const importTo = `import { FreeShippingMeter } from "../components/cart/FreeShippingMeter"
import { PrimaryButton, PrimaryLink, focusRing } from "../components/ui/Buttons"`

for (const [a, b] of [
  [from, to],
  [importFrom, importTo],
]) {
  if (!src.includes(a)) {
    console.error(`NO MATCH:\n${a}`)
    process.exit(1)
  }
  src = src.replace(a, b)
}

fs.writeFileSync(file, src)
console.log("patched", file)
