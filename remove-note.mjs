import fs from "fs"
const files = [
  "src/components/cart/CartDrawer.tsx",
  "src/pages/TreadsPage.tsx",
  "src/pages/CheckoutPage.tsx",
  "src/pages/ProductPage.tsx",
  "src/pages/QuotePage.tsx",
  "src/pages/HomePage.tsx",
]
for (const f of files) {
  let t = fs.readFileSync(f, "utf8")
  t = t
    .split("\n")
    .filter((l) => !l.includes("MockupNote"))
    .join("\n")
  t = t.replace(/lead="Mockup only[^"]*"\n\s*/, "")
  fs.writeFileSync(f, t)
}
try { fs.unlinkSync("src/components/ui/MockupNote.tsx") } catch {}
console.log("done")
