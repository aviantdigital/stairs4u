import { linehaulCad, quoteShipping, type ShipPiece } from "../src/data/shipping-rates.ts"

const oak: ShipPiece = {
  species: "white-oak",
  length: 42,
  width: 11.5,
  thickness: 3,
  qty: 1,
}

const quote = (country: "CA" | "US", province: string, postal: string, displayedSubtotal = 400) =>
  quoteShipping({
    pieces: [oak],
    country,
    province,
    postal,
    displayedSubtotal,
    floridaFreeAt: 1500,
  })

const expectQuoted = (label: string, result: ReturnType<typeof quote>, cad: number, place: string) => {
  if (result.status !== "quoted") throw new Error(`${label} was ${result.status}`)
  if (result.cad !== cad) throw new Error(`${label} cad ${result.cad} !== ${cad} (${result.chargeableLb} lb, ${result.place})`)
  if (result.place !== place) throw new Error(`${label} place ${result.place} !== ${place}`)
  if (result.chargeableLb !== 62) throw new Error(`${label} weight ${result.chargeableLb}`)
  console.log("ok", label, result.cad, result.place)
}

expectQuoted("Toronto", quote("CA", "ON", "M5V 2L7"), 268, "Toronto")
expectQuoted("Burlington", quote("CA", "ON", "L7P 1A5"), 279, "the Greater Toronto Area")
expectQuoted("London", quote("CA", "ON", "N6A 1A1"), 268, "southwestern Ontario")
expectQuoted("Windsor", quote("CA", "ON", "N9A 1A1"), 291, "Windsor")
expectQuoted("Vancouver", quote("CA", "BC", "V6B 1A1"), 403, "Greater Vancouver")
expectQuoted("Victoria", quote("CA", "BC", "V8W 1A1"), 516, "Victoria")
expectQuoted("Halifax", quote("CA", "NS", "B3H 1A1"), 356, "Nova Scotia")
expectQuoted("St. John's", quote("CA", "NL", "A1A 1A1"), 403, "St. John's")
expectQuoted("Calgary", quote("CA", "AB", "T2P 1A1"), 371, "Calgary")
expectQuoted("Whitehorse", quote("CA", "YT", "Y1A 1A1"), 538, "Whitehorse")

const florida = quote("US", "FL", "33181", 400)
expectQuoted("Florida", florida, 755, "Florida")

const free = quote("US", "FL", "33181", 1500)
if (free.status !== "quoted" || !free.free || free.cad !== 0 || free.ratedCad !== 755) {
  throw new Error(`Florida free failed ${JSON.stringify(free)}`)
}
console.log("ok Florida free", free.ratedCad)

const portland = quote("US", "OR", "97201")
expectQuoted("Portland", portland, 865, "Oregon")

const nyc = quote("US", "NY", "10001")
expectQuoted("New York", nyc, 655, "New York")

const longTread = quoteShipping({
  pieces: [{ ...oak, length: 60 }],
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
