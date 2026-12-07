import { linehaulCad, quoteShipping, type ShipPiece } from "../src/data/shipping-rates.ts"

const oak = (qty: number, length = 42): ShipPiece => ({
  species: "white-oak",
  length,
  width: 11.5,
  thickness: 3,
  qty,
})

const quote = (country: "CA" | "US", province: string, postal: string, qty = 1, displayedSubtotal = 400) =>
  quoteShipping({
    pieces: [oak(qty)],
    country,
    province,
    postal,
    displayedSubtotal,
    floridaFreeAt: 1500,
  })

const expectQuoted = (label: string, result: ReturnType<typeof quote>, cad: number, place: string, lb: number) => {
  if (result.status !== "quoted") throw new Error(`${label} was ${result.status}`)
  if (result.cad !== cad) throw new Error(`${label} cad ${result.cad} !== ${cad} (${result.chargeableLb} lb, ${result.place})`)
  if (result.place !== place) throw new Error(`${label} place ${result.place} !== ${place}`)
  if (result.chargeableLb !== lb) throw new Error(`${label} weight ${result.chargeableLb} !== ${lb}`)
  console.log("ok", label, result.cad, result.place, result.chargeableLb)
}

expectQuoted("Toronto", quote("CA", "ON", "M5V 2L7"), 268, "Toronto", 62)
expectQuoted("Burlington", quote("CA", "ON", "L7P 1A5"), 279, "the Greater Toronto Area", 62)
expectQuoted("London", quote("CA", "ON", "N6A 1A1"), 268, "southwestern Ontario", 62)
expectQuoted("Windsor", quote("CA", "ON", "N9A 1A1"), 291, "Windsor", 62)
expectQuoted("Vancouver", quote("CA", "BC", "V6B 1A1"), 403, "Greater Vancouver", 62)
expectQuoted("Victoria", quote("CA", "BC", "V8W 1A1"), 516, "Victoria", 62)
expectQuoted("Halifax", quote("CA", "NS", "B3H 1A1"), 356, "Nova Scotia", 62)
expectQuoted("St. John's", quote("CA", "NL", "A1A 1A1"), 403, "St. John's", 62)
expectQuoted("Calgary", quote("CA", "AB", "T2P 1A1"), 371, "Calgary", 62)
expectQuoted("Whitehorse", quote("CA", "YT", "Y1A 1A1"), 538, "Whitehorse", 62)
expectQuoted("Florida", quote("US", "FL", "33181"), 755, "Florida", 62)
expectQuoted("Portland", quote("US", "OR", "97201"), 865, "Oregon", 62)
expectQuoted("New York", quote("US", "NY", "10001"), 655, "New York", 62)

// Under $1,500 the stair still pays the crate. At $1,500 Florida delivery is free
// and the rated amount stays on the quote so checkout can show it struck through.
const stair = quote("US", "FL", "33181", 14)
expectQuoted("Florida stair", stair, 1030, "Florida", 596)

const free = quote("US", "FL", "33181", 1, 1500)
if (free.status !== "quoted" || !free.free || free.cad !== 0 || free.ratedCad !== 755) {
  throw new Error(`Florida free failed ${JSON.stringify(free)}`)
}
console.log("ok Florida free", free.ratedCad)

const freeStair = quote("US", "FL", "33181", 14, 1500)
if (freeStair.status !== "quoted" || !freeStair.free || freeStair.cad !== 0 || freeStair.ratedCad !== 1030) {
  throw new Error(`Florida free stair failed ${JSON.stringify(freeStair)}`)
}
console.log("ok Florida free stair", freeStair.ratedCad)

const almost = quote("US", "FL", "33181", 14, 1499)
if (almost.status !== "quoted" || almost.free || almost.cad !== 1030) {
  throw new Error(`Florida just under failed ${JSON.stringify(almost)}`)
}
console.log("ok Florida just under", almost.cad)

const four = quote("US", "FL", "33181", 4)
expectQuoted("Florida four", four, 865, "Florida", 180)
if (four.cad <= 755) throw new Error("four treads should cost more to ship than one")

const torontoStair = quote("CA", "ON", "M5V 2L7", 14)
expectQuoted("Toronto stair", torontoStair, 384, "Toronto", 596)
if (torontoStair.cad <= 268) throw new Error("a heavier Toronto crate should cost more than one tread")

const longTread = quoteShipping({
  pieces: [oak(1, 60)],
  country: "CA",
  province: "ON",
  postal: "M5V 2L7",
  displayedSubtotal: 400,
  floridaFreeAt: 1500,
})
if (longTread.status !== "quoted" || longTread.cad !== 352 || !longTread.method.includes("tailgate")) {
  throw new Error(`long tread failed ${JSON.stringify(longTread)}`)
}
console.log("ok 60 in tailgate", longTread.cad)

const mismatch = quote("CA", "BC", "M5V 2L7")
if (mismatch.status !== "invalid" || !mismatch.message.includes("Ontario")) {
  throw new Error(`mismatch failed ${JSON.stringify(mismatch)}`)
}
console.log("ok mismatch")

const nunavut = quote("CA", "NU", "X0A 0H0")
if (nunavut.status !== "manual" || !nunavut.message.includes("Nunavut")) {
  throw new Error(`nunavut failed ${JSON.stringify(nunavut)}`)
}
console.log("ok Nunavut")

const alaska = quote("US", "AK", "99501")
if (alaska.status !== "manual") throw new Error(`alaska failed ${JSON.stringify(alaska)}`)
console.log("ok Alaska")

const partial = quote("CA", "ON", "L7P")
if (partial.status !== "incomplete") throw new Error(`partial failed ${partial.status}`)
console.log("ok partial")

// Deficit rating: 490 lb on the Toronto lane is cheaper bumped to the 500 lb break.
const toronto = { label: "Toronto", min: 106, cwt: [28.39, 21.43, 15.97, 11.25, 6.41, 4.46] as const }
const at490 = linehaulCad(490, toronto)
const at500 = linehaulCad(500, toronto)
if (Math.abs(at490 - 107.15) > 0.001) throw new Error(`deficit ${at490}`)
if (Math.abs(at500 - 107.15) > 0.001) throw new Error(`break ${at500}`)
console.log("ok deficit", at490)

console.log("shipping checks passed")
