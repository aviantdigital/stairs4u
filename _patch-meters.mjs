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

/* ---------- cart drawer ---------- */
patch(
  "src/components/cart/CartDrawer.tsx",
  `import { PrimaryLink, focusRing } from "../ui/Buttons"`,
  `import { FreeShippingMeter } from "./FreeShippingMeter"
import { PrimaryLink, focusRing } from "../ui/Buttons"`,
)

patch(
  "src/components/cart/CartDrawer.tsx",
  `                <p className="text-sm text-muted">Sample total in {currency}. Nothing is charged.</p>`,
  `                <FreeShippingMeter className="mb-4" />
                <p className="text-sm text-muted">Sample total in {currency}. Nothing is charged.</p>`,
)

/* ---------- cart page ---------- */
patch(
  "src/pages/CartPage.tsx",
  `import { PrimaryLink, focusRing } from "../components/ui/Buttons"`,
  `import { FreeShippingMeter } from "../components/cart/FreeShippingMeter"
import { PrimaryLink, focusRing } from "../components/ui/Buttons"`,
)

patch(
  "src/pages/CartPage.tsx",
  `          <h2>Order summary</h2>
          <p className="mt-4 flex items-center justify-between text-sm">`,
  `          <h2>Order summary</h2>
          {lines.length > 0 && <FreeShippingMeter className="mt-4" />}
          <p className="mt-4 flex items-center justify-between text-sm">`,
)
