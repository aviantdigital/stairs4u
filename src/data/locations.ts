/**
 * Stairs4U services two markets off the same bench:
 *
 *   ontario — Burlington workshop, installs across the GTA and Ontario
 *   florida — Miami studio, installs across Miami-Dade, Broward & Palm Beach
 *
 * Everything region-specific (address, phone, hours, currency, service
 * areas, copy) lives here so no page has to hard-code a city again.
 */

export type RegionId = "ontario" | "florida"
export type Currency = "CAD" | "USD"

export type Region = {
  id: RegionId
  /** Tight label for the switcher chip */
  chip: string
  /** Full market name used in sentences */
  name: string
  /** Short market name for headings */
  short: string
  country: string
  countryCode: "CA" | "US"
  regionCode: string
  currency: Currency
  /** og:locale value, e.g. en_CA */
  locale: string
  /** <html lang> value, e.g. en-CA */
  htmlLang: string
  timezone: string
  /** "Burlington, ON" */
  hub: string
  /** What the address is — workshop, studio, showroom */
  place: string
  addressLines: string[]
  /** Google Maps query built from the address */
  maps: string
  phone: string
  phoneHref: string
  email: string
  hours: { day: string; time: string }[]
  /** One line: where a project physically gets built */
  build: string
  /** One line: where we install */
  install: string
  /** One line: how far the treads travel */
  ship: string
  /** The building code we detail to */
  code: string
  /** Why local conditions change the spec */
  climate: string
  /** Service-area chips */
  areas: string[]
  /** Cities grouped by county, when a flat list is hard to scan */
  areaGroups?: { label: string; areas: string[] }[]
}

const FLORIDA_AREA_GROUPS: NonNullable<Region["areaGroups"]> = [
  {
    label: "Miami-Dade",
    areas: [
      "Miami",
      "Miami Beach",
      "Brickell",
      "Coral Gables",
      "Coconut Grove",
      "North Miami",
      "Aventura",
      "Bal Harbour",
      "Sunny Isles Beach",
      "Key Biscayne",
    ],
  },
  {
    label: "Broward",
    areas: ["Fort Lauderdale", "Hollywood"],
  },
  {
    label: "Palm Beach",
    areas: ["Boca Raton", "West Palm Beach"],
  },
]

export const REGIONS: Record<RegionId, Region> = {
  ontario: {
    id: "ontario",
    chip: "Ontario",
    name: "Ontario, Canada",
    short: "Ontario",
    country: "Canada",
    countryCode: "CA",
    regionCode: "ON",
    currency: "CAD",
    locale: "en_CA",
    htmlLang: "en-CA",
    timezone: "America/Toronto",
    hub: "Burlington, ON",
    place: "Workshop & showroom",
    addressLines: ["2408 Industrial St", "Burlington, ON L7P 1A5"],
    maps: "2408 Industrial St, Burlington, ON L7P 1A5",
    phone: "(905) 334-0114",
    phoneHref: "tel:+19053340114",
    email: "info@stairs4u.ca",
    hours: [
      { day: "Monday – Friday", time: "9:00 AM – 6:00 PM" },
      { day: "Saturday", time: "11:00 AM – 4:00 PM" },
      { day: "Sunday", time: "Closed" },
    ],
    build: "Steel bent and wood milled in Burlington, Ontario.",
    install: "Installed across Toronto, the GTA and southern Ontario.",
    ship: "Treads ship anywhere in Canada, crated from Burlington. Checkout rates the delivery postal code.",
    code: "Detailing to the Ontario Building Code (OBC 2024) and local municipal inspection.",
    climate: "Stairs here live through a dry February and a humid August, so we slot fixings and leave the wood room to move.",
    areas: [
      "Toronto",
      "Burlington",
      "Oakville",
      "Mississauga",
      "Brampton",
      "Milton",
      "Halton Hills",
      "Hamilton",
      "Guelph",
      "Kitchener–Waterloo",
      "Barrie",
      "Niagara",
      "Ottawa",
      "London",
    ],
  },
  florida: {
    id: "florida",
    chip: "Miami, FL",
    name: "Miami, Florida",
    short: "Miami",
    country: "United States",
    countryCode: "US",
    regionCode: "FL",
    currency: "USD",
    locale: "en_US",
    htmlLang: "en-US",
    timezone: "America/New_York",
    hub: "Miami, FL",
    place: "Miami studio",
    // NOTE: swap these three fields for the live Miami address / line / inbox
    // before launch — everything else on the site reads from here.
    addressLines: ["1801 NE 123rd St, Suite 210", "North Miami, FL 33181"],
    maps: "1801 NE 123rd St, North Miami, FL 33181",
    phone: "(305) 555-0142",
    phoneHref: "tel:+13055550142",
    email: "miami@stairs4u.ca",
    hours: [
      { day: "Monday – Friday", time: "8:30 AM – 5:30 PM" },
      { day: "Saturday", time: "By appointment" },
      { day: "Sunday", time: "Closed" },
    ],
    build: "Treads cut in Burlington, steel fabricated to Florida shop drawings.",
    install: "Installed across Miami-Dade, Broward and Palm Beach counties.",
    ship: "Treads ship to any US state, crated from Burlington. Checkout rates the delivery ZIP code.",
    code: "Detailing to the Florida Building Code, with Miami-Dade NOA product approvals where the High-Velocity Hurricane Zone applies.",
    climate: "Salt air, driving rain and year-round AC mean sealed end grain and stainless or powder-coated steel — not the same spec as a Toronto basement.",
    areas: FLORIDA_AREA_GROUPS.flatMap((group) => group.areas),
    areaGroups: FLORIDA_AREA_GROUPS,
  },
}

export const REGION_LIST: Region[] = [REGIONS.ontario, REGIONS.florida]

export const regionById = (id: RegionId) => REGIONS[id]

/** Base catalogue prices are Canadian. US visitors see the converted figure. */
export const USD_PER_CAD = 0.72

export const rateFor = (currency: Currency) => (currency === "USD" ? USD_PER_CAD : 1)

/** Both markets, for footers, schema and the locations page. */
export const MARKETS = "Ontario, Canada & Miami, Florida"
