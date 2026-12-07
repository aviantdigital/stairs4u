import type { SpeciesId } from "./catalog"

/**
 * Freight from the Burlington shop (Purolator Toronto terminal).
 *
 * Canada: Purolator LTL Rate Guide, preferred expedited, effective 1 January 2026.
 * Fuel is the published Expedited LTL surcharge for the week of 30 November 2026
 * (47.6%). It applies to the linehaul only. Residential delivery and a tailgate
 * are the Value Added Services in that same guide — homes have no dock.
 *
 * United States: dock-to-dock lane prices published by Qeep Logistics for
 * September–November 2026 (CAD, fuel included), fitted to a minimum plus
 * weight breaks. Home delivery adds a residential charge, a tailgate and a
 * single-entry brokerage fee. Canadian-milled treads are duty-free under CUSMA,
 * so duty is not added.
 *
 * Wood weights are 12% moisture-content averages (lb/ft³). Chargeable weight is
 * the greater of that, plus the crate, and Purolator's 10 lb/ft³ dimensional weight.
 */

const FUEL = 0.476
const RESIDENTIAL_PER_CWT = 5.3
const RESIDENTIAL_MIN = 111.2
const TAILGATE_PER_CWT = 5.3
const TAILGATE_MIN = 84.7

/** Typical 2026 Canadian-carrier accessorials, in CAD, on top of a US dock rate. */
const US_RESIDENTIAL = 140
const US_TAILGATE = 110
const US_BROKERAGE = 95

const DENSITY: Record<SpeciesId, number> = {
  "white-oak": 47,
  quartersawn: 47,
  "red-oak": 44,
  walnut: 38,
  ash: 42,
  maple: 44,
  hickory: 50,
  mahogany: 37,
  teak: 41,
  tigerwood: 54,
  "american-cherry": 35,
  "brazilian-cherry": 57,
  birch: 43,
  sapele: 42,
  cumaru: 68,
}

const STACK_LIMIT_IN = 30
const CRATE_PAD_IN = 4
const CRATE_TARE_LB = 22
const DIM_PCF = 10

export type ShipPiece = {
  species: SpeciesId
  length: number
  width: number
  thickness: number
  qty: number
}

export type ShipCountry = "CA" | "US"

type Lane = {
  label: string
  min: number
  /** Per 100 lb at the LTL, 500, 1,000, 2,000, 5,000 and 10,000 lb breaks. */
  cwt: readonly [number, number, number, number, number, number]
}

const lane = (
  label: string,
  min: number,
  cwt: readonly [number, number, number, number, number, number],
): Lane => ({ label, min, cwt })

const BREAKS = [0, 500, 1000, 2000, 5000, 10000] as const

/** Linehaul for a chargeable weight, including deficit rating into the next break. */
export const linehaulCad = (weightLb: number, row: Lane) => {
  const weight = Math.max(1, weightLb)
  let index = 0
  for (let i = BREAKS.length - 1; i >= 0; i -= 1) {
    if (weight >= BREAKS[i]) {
      index = i
      break
    }
  }
  let charge = (row.cwt[index] * weight) / 100
  const next = index + 1
  if (next < BREAKS.length) {
    const bumped = (row.cwt[next] * BREAKS[next]) / 100
    if (bumped < charge) charge = bumped
  }
  return Math.max(row.min, charge)
}

// Purolator preferred expedited, origin Toronto, 1 January 2026.
const TORONTO = lane("Toronto", 106, [28.39, 21.43, 15.97, 11.25, 6.41, 4.46])
const GREATER_TORONTO = lane("the Greater Toronto Area", 114, [30.41, 23.44, 17.76, 12.91, 7.98, 5.88])
const WOODSTOCK = lane("southwestern Ontario", 106, [30.11, 23.41, 18.11, 13.45, 8.61, 6.02])
const WINDSOR = lane("Windsor", 122, [41.98, 33.98, 27.51, 21.7, 15.51, 10.82])
const CHATHAM = lane("rural southwestern Ontario", 122, [40.52, 32.3, 25.71, 19.84, 13.66, 9.51])
const OTTAWA = lane("Ottawa", 122, [35.95, 30.19, 25.42, 20.97, 16.14, 11.26])
const GREATER_OTTAWA = lane("the Ottawa valley", 138, [37.98, 32.18, 27.22, 22.65, 17.73, 12.68])
const KINGSTON = lane("eastern Ontario", 122, [41.98, 33.98, 27.51, 21.7, 15.51, 10.82])
const SUDBURY = lane("Sudbury", 122, [42.67, 34.8, 28.39, 22.61, 16.43, 11.45])
const SAULT = lane("Sault Ste. Marie", 144, [51.87, 44.72, 42.02, 38.04, 26.37, 18.37])
const TIMMINS = lane("northern Ontario", 166, [61.97, 52.16, 46.78, 42.72, 29.58, 20.61])
const THUNDER_BAY = lane("Thunder Bay", 182, [70.77, 66.6, 65.64, 62.4, 50.73, 35.36])
const KENORA = lane("northwestern Ontario", 204, [96.82, 92.11, 91.26, 87.23, 72, 50.18])
const MONTREAL = lane("Montreal", 122, [34.57, 28.57, 23.69, 19.18, 14.34, 10.01])
const GREATER_MONTREAL = lane("greater Montreal", 128, [36.58, 30.57, 25.48, 20.86, 15.93, 11.43])
const SHERBROOKE = lane("the Eastern Townships", 138, [47.73, 40.66, 34.74, 29.12, 22.95, 15.99])
const QUEBEC_CITY = lane("Quebec City", 144, [40.79, 35.43, 30.74, 26.28, 21.34, 15.19])
const CHICOUTIMI = lane("Saguenay", 166, [63.1, 56.28, 50.2, 44.1, 37, 25.78])
const RIMOUSKI = lane("eastern Quebec", 176, [68.02, 61.2, 55.07, 48.79, 41.4, 28.85])
const SEPT_ILES = lane("the Quebec north shore", 252, [107.42, 99.58, 91.97, 83.53, 73.05, 50.92])
const WINNIPEG = lane("Winnipeg", 153, [60.71, 50.78, 44.25, 37.48, 31.12, 25.98])
const BRANDON = lane("rural Manitoba", 176, [80.74, 68.02, 59.64, 50.9, 42.59, 35.77])
const REGINA = lane("Regina", 160, [79.02, 67.71, 60.23, 52.21, 44.47, 37.89])
const SASKATOON = lane("Saskatoon", 166, [81.1, 70.16, 62.85, 54.91, 47.16, 40.47])
const YORKTON = lane("rural Saskatchewan", 198, [99.79, 84.07, 72.09, 63, 53.6, 45.84])
const CALGARY = lane("Calgary", 176, [87.99, 77.43, 70.31, 62.33, 54.34, 47.17])
const EDMONTON = lane("Edmonton", 176, [87.99, 77.43, 70.31, 62.33, 54.34, 47.17])
const GREATER_EDMONTON = lane("Greater Edmonton", 191, [91.14, 80.55, 73.11, 64.94, 56.79, 49.38])
const RED_DEER = lane("central Alberta", 198, [103.67, 89.77, 78.95, 70.52, 61.51, 53.59])
const STONY_PLAIN = lane("west of Edmonton", 214, [109.56, 94.45, 82.74, 73.63, 63.95, 55.57])
const MEDICINE_HAT = lane("rural Alberta", 204, [112.73, 99.96, 91.3, 81.41, 71.44, 62.35])
const FORT_MCMURRAY = lane("northern Alberta", 236, [132.47, 115.55, 102.31, 91.88, 80.59, 70.53])
const VANCOUVER = lane("Greater Vancouver", 198, [97.9, 89.09, 82.74, 75.13, 67.25, 59.52])
const VICTORIA = lane("Victoria", 274, [146.79, 130.63, 117.69, 107.18, 95.41, 84.41])
const NANAIMO = lane("Vancouver Island", 297, [161.19, 146.68, 132.41, 120.76, 105.44, 92.21])
const KELOWNA = lane("the Okanagan", 198, [99.19, 89.39, 82.71, 74.68, 66.38, 58.51])
const KAMLOOPS = lane("Kamloops", 191, [97.68, 87.65, 80.83, 72.75, 64.45, 56.65])
const CRANBROOK = lane("rural British Columbia", 258, [135.75, 117.88, 103.91, 92.99, 81.25, 70.82])
const MONCTON = lane("New Brunswick", 160, [60.44, 52.01, 46.2, 40.06, 34.21, 29.16])
const HALIFAX = lane("Nova Scotia", 166, [62.84, 54.78, 49.19, 43.14, 37.29, 32.1])
const CHARLOTTETOWN = lane("Prince Edward Island", 166, [60.93, 53, 47.73, 41.88, 36.15, 31.13])
const ST_JOHNS = lane("St. John's", 198, [76.7, 71.26, 67.45, 62.22, 56.49, 50.55])
const CORNER_BROOK = lane("western Newfoundland", 182, [69.13, 62.49, 57.99, 52.47, 46.73, 41.24])
const GANDER = lane("rural Newfoundland", 229, [111.44, 101.81, 94.48, 87.03, 78.86, 70.46])
const WHITEHORSE = lane("Whitehorse", 289, [168.21, 157.65, 150.11, 139.32, 127.21, 114.29])
const YELLOWKNIFE = lane("Yellowknife", 243, [140.76, 126.26, 114.54, 104.89, 93.91, 83.46])

// Dock rates in CAD, fuel already inside the published quotes. Home delivery is added after.
const US_NORTHEAST = lane("the Northeast", 420, [120, 90, 65, 32, 22, 18])
const US_MIDWEST = lane("the Midwest", 480, [175, 120, 85, 55, 35, 28])
const US_SOUTHEAST = lane("the Southeast", 520, [145, 115, 80, 52, 34, 28])
const US_SOUTH = lane("the South", 570, [160, 126, 88, 57, 38, 30])
const US_MOUNTAIN = lane("the Mountain states", 590, [165, 125, 90, 58, 38, 30])
const US_PACIFIC = lane("the Pacific coast", 630, [160, 110, 78, 52, 36, 28])

const US_ZONE: Record<string, Lane> = {}
for (const code of ["CT", "DC", "DE", "MA", "MD", "ME", "NH", "NJ", "NY", "PA", "RI", "VT"]) US_ZONE[code] = US_NORTHEAST
for (const code of ["IA", "IL", "IN", "KS", "MI", "MN", "MO", "ND", "NE", "OH", "SD", "WI"]) US_ZONE[code] = US_MIDWEST
for (const code of ["AL", "FL", "GA", "KY", "MS", "NC", "SC", "TN", "VA", "WV"]) US_ZONE[code] = US_SOUTHEAST
for (const code of ["AR", "LA", "OK", "TX"]) US_ZONE[code] = US_SOUTH
for (const code of ["AZ", "CO", "ID", "MT", "NM", "NV", "UT", "WY"]) US_ZONE[code] = US_MOUNTAIN
for (const code of ["CA", "OR", "WA"]) US_ZONE[code] = US_PACIFIC

const ROADLESS = new Set(["AK", "HI", "NU"])

export const PROVINCES: ReadonlyArray<{ code: string; name: string }> = [
  { code: "AB", name: "Alberta" },
  { code: "BC", name: "British Columbia" },
  { code: "MB", name: "Manitoba" },
  { code: "NB", name: "New Brunswick" },
  { code: "NL", name: "Newfoundland and Labrador" },
  { code: "NS", name: "Nova Scotia" },
  { code: "NT", name: "Northwest Territories" },
  { code: "NU", name: "Nunavut" },
  { code: "ON", name: "Ontario" },
  { code: "PE", name: "Prince Edward Island" },
  { code: "QC", name: "Quebec" },
  { code: "SK", name: "Saskatchewan" },
  { code: "YT", name: "Yukon" },
]

export const STATES: ReadonlyArray<{ code: string; name: string }> = [
  { code: "AL", name: "Alabama" },
  { code: "AK", name: "Alaska" },
  { code: "AZ", name: "Arizona" },
  { code: "AR", name: "Arkansas" },
  { code: "CA", name: "California" },
  { code: "CO", name: "Colorado" },
  { code: "CT", name: "Connecticut" },
  { code: "DE", name: "Delaware" },
  { code: "DC", name: "District of Columbia" },
  { code: "FL", name: "Florida" },
  { code: "GA", name: "Georgia" },
  { code: "HI", name: "Hawaii" },
  { code: "ID", name: "Idaho" },
  { code: "IL", name: "Illinois" },
  { code: "IN", name: "Indiana" },
  { code: "IA", name: "Iowa" },
  { code: "KS", name: "Kansas" },
  { code: "KY", name: "Kentucky" },
  { code: "LA", name: "Louisiana" },
  { code: "ME", name: "Maine" },
  { code: "MD", name: "Maryland" },
  { code: "MA", name: "Massachusetts" },
  { code: "MI", name: "Michigan" },
  { code: "MN", name: "Minnesota" },
  { code: "MS", name: "Mississippi" },
  { code: "MO", name: "Missouri" },
  { code: "MT", name: "Montana" },
  { code: "NE", name: "Nebraska" },
  { code: "NV", name: "Nevada" },
  { code: "NH", name: "New Hampshire" },
  { code: "NJ", name: "New Jersey" },
  { code: "NM", name: "New Mexico" },
  { code: "NY", name: "New York" },
  { code: "NC", name: "North Carolina" },
  { code: "ND", name: "North Dakota" },
  { code: "OH", name: "Ohio" },
  { code: "OK", name: "Oklahoma" },
  { code: "OR", name: "Oregon" },
  { code: "PA", name: "Pennsylvania" },
  { code: "RI", name: "Rhode Island" },
  { code: "SC", name: "South Carolina" },
  { code: "SD", name: "South Dakota" },
  { code: "TN", name: "Tennessee" },
  { code: "TX", name: "Texas" },
  { code: "UT", name: "Utah" },
  { code: "VT", name: "Vermont" },
  { code: "VA", name: "Virginia" },
  { code: "WA", name: "Washington" },
  { code: "WV", name: "West Virginia" },
  { code: "WI", name: "Wisconsin" },
  { code: "WY", name: "Wyoming" },
]

const regionName = (country: ShipCountry, code: string) => {
  const list = country === "CA" ? PROVINCES : STATES
  return list.find((item) => item.code === code)?.name ?? code
}

/** ZIP3 → state, district, or a non-road code (PR, VI, GU, AA). */
const ZIP_RANGES: ReadonlyArray<readonly [number, number, string]> = [
  [5, 5, "NY"],
  [6, 7, "PR"],
  [8, 8, "VI"],
  [9, 9, "PR"],
  [10, 27, "MA"],
  [28, 29, "RI"],
  [30, 38, "NH"],
  [39, 49, "ME"],
  [50, 59, "VT"],
  [60, 69, "CT"],
  [70, 89, "NJ"],
  [90, 98, "AA"],
  [100, 149, "NY"],
  [150, 196, "PA"],
  [197, 199, "DE"],
  [200, 205, "DC"],
  [206, 219, "MD"],
  [220, 246, "VA"],
  [247, 268, "WV"],
  [270, 289, "NC"],
  [290, 299, "SC"],
  [300, 319, "GA"],
  [320, 349, "FL"],
  [350, 369, "AL"],
  [370, 385, "TN"],
  [386, 397, "MS"],
  [398, 399, "GA"],
  [400, 427, "KY"],
  [430, 459, "OH"],
  [460, 479, "IN"],
  [480, 499, "MI"],
  [500, 528, "IA"],
  [530, 549, "WI"],
  [550, 567, "MN"],
  [570, 577, "SD"],
  [580, 588, "ND"],
  [590, 599, "MT"],
  [600, 629, "IL"],
  [630, 658, "MO"],
  [660, 679, "KS"],
  [680, 693, "NE"],
  [700, 714, "LA"],
  [716, 729, "AR"],
  [730, 749, "OK"],
  [750, 799, "TX"],
  [800, 816, "CO"],
  [820, 831, "WY"],
  [832, 838, "ID"],
  [840, 847, "UT"],
  [850, 865, "AZ"],
  [870, 884, "NM"],
  [885, 885, "TX"],
  [889, 898, "NV"],
  [900, 961, "CA"],
  [962, 966, "AA"],
  [967, 968, "HI"],
  [969, 969, "GU"],
  [970, 979, "OR"],
  [980, 994, "WA"],
  [995, 999, "AK"],
]

const zipState = (zip3: number) => {
  for (const [start, end, code] of ZIP_RANGES) {
    if (zip3 >= start && zip3 <= end) return code
  }
  return null
}

const compactPostal = (postal: string) => postal.toUpperCase().replace(/[\s-]/g, "")

const CA_POSTAL = /^[ABCEGHJ-NPRSTVXY]\d[ABCEGHJ-NPRSTV-Z]\d[ABCEGHJ-NPRSTV-Z]\d$/

const postalProgress = (country: ShipCountry, compact: string): "empty" | "partial" | "invalid" | "complete" => {
  if (!compact) return "empty"
  if (country === "US") {
    if (!/^\d+$/.test(compact)) return "invalid"
    if (compact.length < 5) return "partial"
    if (compact.length === 5 || compact.length === 9) return "complete"
    return "invalid"
  }
  if (compact.length > 6) return "invalid"
  const pattern = [
    /[ABCEGHJ-NPRSTVXY]/,
    /\d/,
    /[ABCEGHJ-NPRSTV-Z]/,
    /\d/,
    /[ABCEGHJ-NPRSTV-Z]/,
    /\d/,
  ]
  for (let i = 0; i < compact.length; i += 1) {
    if (!pattern[i].test(compact[i])) return "invalid"
  }
  if (compact.length < 6) return "partial"
  return CA_POSTAL.test(compact) ? "complete" : "invalid"
}

/** Province or state a complete postal code belongs to, or null when it isn't complete. */
export const regionCodeForPostal = (country: ShipCountry, postal: string) => {
  const compact = compactPostal(postal)
  if (postalProgress(country, compact) !== "complete") return null
  if (country === "US") return zipState(Number(compact.slice(0, 3)))
  return canadaProvince(compact)
}

const canadaProvince = (compact: string) => {
  const head = compact.slice(0, 3)
  if (head === "X0A" || head === "X0B" || head === "X0C") return "NU"
  if (head === "X0E" || head === "X0G" || head === "X1A") return "NT"
  const letter = compact[0]
  const byLetter: Record<string, string> = {
    A: "NL",
    B: "NS",
    C: "PE",
    E: "NB",
    G: "QC",
    H: "QC",
    J: "QC",
    K: "ON",
    L: "ON",
    M: "ON",
    N: "ON",
    P: "ON",
    R: "MB",
    S: "SK",
    T: "AB",
    V: "BC",
    Y: "YT",
  }
  return byLetter[letter] ?? null
}

const canadaLane = (compact: string): Lane | null => {
  const fsa = compact.slice(0, 3)
  const area = fsa[0]
  const district = fsa[1]
  if (area === "M") return TORONTO
  if (area === "L") return GREATER_TORONTO
  if (area === "N") {
    if (district === "8" || district === "9") return WINDSOR
    if (district === "0") return CHATHAM
    return WOODSTOCK
  }
  if (area === "K") {
    if (district === "1" || district === "2" || district === "4") return OTTAWA
    if (district === "0") return GREATER_OTTAWA
    return KINGSTON
  }
  if (area === "P") {
    if (district === "7") return THUNDER_BAY
    if (district === "9") return KENORA
    if (district === "4") return SAULT
    if (district === "3") return SUDBURY
    return TIMMINS
  }
  if (area === "H") return district === "0" ? GREATER_MONTREAL : MONTREAL
  if (area === "J") {
    if (district === "8" || district === "9") return GREATER_OTTAWA
    if (district === "0") return SHERBROOKE
    return GREATER_MONTREAL
  }
  if (area === "G") {
    if ("1236".includes(district)) return QUEBEC_CITY
    if (district === "8") return CHICOUTIMI
    if (district === "4") return SEPT_ILES
    return RIMOUSKI
  }
  if (area === "R") return district === "2" || district === "3" ? WINNIPEG : BRANDON
  if (area === "S") {
    if (district === "4") return REGINA
    if (district === "7") return SASKATOON
    return YORKTON
  }
  if (area === "T") {
    if (district === "2" || district === "3") return CALGARY
    if (district === "5" || district === "6") return EDMONTON
    if (district === "8") return GREATER_EDMONTON
    if (district === "1" || district === "4") return RED_DEER
    if (district === "7") return STONY_PLAIN
    if (district === "9") return FORT_MCMURRAY
    return MEDICINE_HAT
  }
  if (area === "V") {
    if ("34567".includes(district)) return VANCOUVER
    if (district === "8") return VICTORIA
    if (district === "9") return NANAIMO
    if (district === "1") return KELOWNA
    if (district === "2") return KAMLOOPS
    return CRANBROOK
  }
  if (area === "E") return MONCTON
  if (area === "B") return HALIFAX
  if (area === "C") return CHARLOTTETOWN
  if (area === "A") {
    if (district === "1") return ST_JOHNS
    if (district === "2") return CORNER_BROOK
    return GANDER
  }
  if (area === "Y") return WHITEHORSE
  if (fsa === "X1A" || fsa === "X0E" || fsa === "X0G") return YELLOWKNIFE
  return null
}

const prettyPostal = (country: ShipCountry, compact: string) => {
  if (country === "CA" && compact.length >= 6) return `${compact.slice(0, 3)} ${compact.slice(3, 6)}`
  if (country === "US") return compact.slice(0, 5)
  return compact
}

export type ShippingQuote =
  | { status: "incomplete" }
  | { status: "invalid"; message: string }
  | { status: "manual"; place: string; message: string }
  | {
      status: "quoted"
      /** What the customer pays, in CAD. Zero when Florida free delivery applies. */
      cad: number
      /** Rated freight before a free-delivery waiver, in CAD. */
      ratedCad: number
      free: boolean
      place: string
      chargeableLb: number
      skids: number
      detail: string
      method: string
    }

export type QuoteInput = {
  pieces: ShipPiece[]
  country: ShipCountry
  province: string
  postal: string
  /** Cart subtotal already converted into the currency on screen. */
  displayedSubtotal: number
  /** Free-delivery threshold in that same currency. */
  floridaFreeAt: number
}

const canadaMethod = (tailgate: boolean) =>
  `Purolator expedited LTL from Burlington, on the January 2026 tariff. Fuel is 47.6%, the surcharge for the week of 30 November 2026, plus residential delivery${tailgate ? " and a tailgate" : ""}.`

const usMethod = (tailgate: boolean) =>
  `Cross-border LTL from Burlington, from published 2026 lane quotes, plus residential delivery${tailgate ? ", a tailgate" : ""} and customs brokerage. Canadian-milled treads enter duty-free under CUSMA.`

const needsTailgate = (pieces: ShipPiece[], chargeableLb: number, skids: number) => {
  const longest = pieces.reduce((max, piece) => Math.max(max, piece.length), 0)
  return skids > 1 || chargeableLb >= 150 || longest >= 60
}

const packShipment = (pieces: ShipPiece[]) => {
  let woodLb = 0
  let thicknessIn = 0
  let maxLength = 0
  let maxWidth = 0
  for (const piece of pieces) {
    const qty = Math.max(0, piece.qty)
    const volume = (piece.length * piece.width * piece.thickness * qty) / 1728
    woodLb += volume * DENSITY[piece.species]
    thicknessIn += piece.thickness * qty
    maxLength = Math.max(maxLength, piece.length)
    maxWidth = Math.max(maxWidth, piece.width)
  }
  const skids = Math.max(1, Math.ceil(thicknessIn / STACK_LIMIT_IN))
  let dimLb = 0
  let remaining = thicknessIn
  const length = maxLength + CRATE_PAD_IN
  const width = maxWidth + CRATE_PAD_IN
  for (let i = 0; i < skids; i += 1) {
    const stack = Math.min(STACK_LIMIT_IN, remaining)
    remaining -= stack
    dimLb += ((length * width * (stack + CRATE_PAD_IN)) / 1728) * DIM_PCF
  }
  const chargeableLb = Math.ceil(Math.max(woodLb + skids * CRATE_TARE_LB, dimLb))
  return { chargeableLb, skids }
}

const canadaAllIn = (weightLb: number, row: Lane, tailgate: boolean) => {
  const base = linehaulCad(weightLb, row)
  const fuel = base * FUEL
  const residential = Math.max(RESIDENTIAL_MIN, (RESIDENTIAL_PER_CWT * weightLb) / 100)
  const tail = tailgate ? Math.max(TAILGATE_MIN, (TAILGATE_PER_CWT * weightLb) / 100) : 0
  return Math.round(base + fuel + residential + tail)
}

const usAllIn = (weightLb: number, row: Lane, tailgate: boolean) =>
  Math.round(linehaulCad(weightLb, row) + US_RESIDENTIAL + (tailgate ? US_TAILGATE : 0) + US_BROKERAGE)

const manualMessage = (country: ShipCountry, code: string) => {
  const name = regionName(country, code)
  if (code === "NU") {
    return "Nunavut has no all-season road from Burlington. Submit the request and we confirm freight before the crate leaves the shop."
  }
  if (code === "AK" || code === "HI") {
    return `${name} ships by air or barge, not the road lanes. Submit the request and we confirm freight before the crate leaves the shop.`
  }
  return "That destination is outside the road lanes we rate. Submit the request and we confirm freight before the crate leaves the shop."
}

export const quoteShipping = (input: QuoteInput): ShippingQuote => {
  const compact = compactPostal(input.postal)
  const progress = postalProgress(input.country, compact)
  if (progress === "empty" || progress === "partial") return { status: "incomplete" }
  if (progress === "invalid") {
    return {
      status: "invalid",
      message: input.country === "CA" ? "Enter a postal code like L7P 1A5." : "Enter a ZIP code like 33181.",
    }
  }

  const detected = input.country === "CA" ? canadaProvince(compact) : zipState(Number(compact.slice(0, 3)))
  const shown = prettyPostal(input.country, compact)
  if (!detected) {
    return {
      status: "invalid",
      message: input.country === "CA" ? `${shown} is not a postal code we can rate.` : `${shown} is not a ZIP code we can rate.`,
    }
  }

  const listed = (input.country === "CA" ? PROVINCES : STATES).some((item) => item.code === detected)
  if (!listed) {
    return {
      status: "manual",
      place: "Outside the road network",
      message: `${shown} is outside the states and provinces we rate automatically. Submit the request and we confirm freight before crating.`,
    }
  }

  if (input.province && detected !== input.province) {
    const found = regionName(input.country, detected)
    const chosen = regionName(input.country, input.province)
    const kind = input.country === "CA" ? "postal code" : "ZIP code"
    const article = /^[AEIOU]/i.test(chosen) ? "an" : "a"
    return {
      status: "invalid",
      message: `${shown} is in ${found}. Choose ${found}, or enter ${article} ${chosen} ${kind}.`,
    }
  }

  if (!input.province) return { status: "incomplete" }

  if (ROADLESS.has(detected)) {
    return { status: "manual", place: regionName(input.country, detected), message: manualMessage(input.country, detected) }
  }

  const row = input.country === "CA" ? canadaLane(compact) : US_ZONE[detected]
  if (!row) {
    return { status: "invalid", message: `${shown} is not a code we can rate.` }
  }

  if (input.pieces.length === 0) return { status: "incomplete" }
  const shipment = packShipment(input.pieces)
  const tailgate = needsTailgate(input.pieces, shipment.chargeableLb, shipment.skids)
  const ratedCad =
    input.country === "CA"
      ? canadaAllIn(shipment.chargeableLb, row, tailgate)
      : usAllIn(shipment.chargeableLb, row, tailgate)
  // Florida orders at the advertised threshold ship free. Every other lane, and
  // Florida orders under that amount, still pay the crate.
  const free =
    input.country === "US" &&
    detected === "FL" &&
    input.floridaFreeAt > 0 &&
    input.displayedSubtotal >= input.floridaFreeAt
  const place = input.country === "CA" ? row.label : regionName("US", detected)

  return {
    status: "quoted",
    cad: free ? 0 : ratedCad,
    ratedCad,
    free,
    place,
    chargeableLb: shipment.chargeableLb,
    skids: shipment.skids,
    detail: `${shipment.skids === 1 ? "1 crate" : `${shipment.skids} crates`}, ${shipment.chargeableLb.toLocaleString("en-US")} lb, to ${place}`,
    method: free
      ? `Free delivery to Florida on orders of $${input.floridaFreeAt.toLocaleString("en-US")} or more.`
      : input.country === "CA"
        ? canadaMethod(tailgate)
        : usMethod(tailgate),
  }
}
