export const LENGTHS = [36, 42, 48, 60] as const

export const WIDTHS = [
  { inches: 10.5, label: "10-1/2 in" },
  { inches: 11.5, label: "11-1/2 in" },
  { inches: 12.5, label: "12-1/2 in" },
] as const

export const THICKNESSES = [
  { inches: 2, label: '2"' },
  { inches: 2.25, label: '2-1/4"' },
  { inches: 2.5, label: '2.5"' },
  { inches: 3, label: '3"' },
  { inches: 3.5, label: '3.5"' },
  { inches: 4, label: '4"' },
  { inches: 5, label: '5"' },
  { inches: 6, label: '6"' },
] as const

export const STYLES = [
  { id: "standard", label: "Standard" },
  { id: "butcher-block", label: "Butcher Block" },
  { id: "cascade", label: "Cascade" },
] as const

export const FINISHES = [
  { id: "unfinished", label: "Unfinished" },
  { id: "stained", label: "Stained to match" },
] as const

export type LengthInches = (typeof LENGTHS)[number]
export type WidthInches = (typeof WIDTHS)[number]["inches"]
export type ThicknessInches = (typeof THICKNESSES)[number]["inches"]
export type StyleId = (typeof STYLES)[number]["id"]
export type FinishId = (typeof FINISHES)[number]["id"]

export type SpeciesId =
  | "white-oak"
  | "walnut"
  | "red-oak"
  | "ash"
  | "maple"
  | "hickory"
  | "mahogany"
  | "teak"
  | "tigerwood"
  | "american-cherry"
  | "brazilian-cherry"
  | "quartersawn"
  | "birch"
  | "sapele"
  | "cumaru"

export type Species = {
  id: SpeciesId
  name: string
  blurb: string
  base: string
  grain: string
  pore: string
  ray?: string
  pores: number
  seed: number
  factor: number
}

export type TreadConfig = {
  species: SpeciesId
  length: LengthInches
  width: WidthInches
  thickness: ThicknessInches
  style: StyleId
  finish: FinishId
}

export const SPECIES: Species[] = [
  {
    id: "white-oak",
    name: "White Oak",
    blurb: "Open grain and a pale face. The tread most floating stairs start with.",
    base: "#cbb892",
    grain: "#7d5b34",
    pore: "#5a4024",
    ray: "#e4d2b0",
    pores: 700,
    seed: 11,
    factor: 1,
  },
  {
    id: "walnut",
    name: "Walnut",
    blurb: "Dark heartwood with a fine grain. A strong face on a thick floating tread.",
    base: "#6b4b36",
    grain: "#2e1d14",
    pore: "#1c110c",
    pores: 360,
    seed: 37,
    factor: 1.52,
  },
  {
    id: "red-oak",
    name: "Red Oak",
    blurb: "Pink-brown grain and a hard face. A practical thick tread for busy stairs.",
    base: "#c49a74",
    grain: "#8a5434",
    pore: "#5c3824",
    pores: 760,
    seed: 19,
    factor: 0.76,
  },
  {
    id: "ash",
    name: "Ash",
    blurb: "Light wood with bold grain lines. Shows clearly on a thick nosing.",
    base: "#e2d3b6",
    grain: "#8d734c",
    pore: "#6a5538",
    pores: 520,
    seed: 29,
    factor: 0.94,
  },
  {
    id: "maple",
    name: "Maple",
    blurb: "Pale and even, with a hard surface for stairs in daily use.",
    base: "#e6d3b4",
    grain: "#b89a74",
    pore: "#8d7354",
    pores: 180,
    seed: 41,
    factor: 0.9,
  },
  {
    id: "hickory",
    name: "Hickory",
    blurb: "Varied color and a very hard face. The grain moves from board to board.",
    base: "#d7b48a",
    grain: "#8a5a30",
    pore: "#5c3a22",
    pores: 440,
    seed: 47,
    factor: 0.98,
  },
  {
    id: "mahogany",
    name: "Mahogany",
    blurb: "Red-brown wood with a quiet ribbon. Used when the stair should read as one tone.",
    base: "#8d4b34",
    grain: "#5c2c1c",
    pore: "#3d1c12",
    pores: 280,
    seed: 59,
    factor: 1.34,
  },
  {
    id: "teak",
    name: "Teak",
    blurb: "Golden brown and oily. A dense tread for a stair that stays indoors.",
    base: "#c4a36a",
    grain: "#7a5a2c",
    pore: "#4e3818",
    pores: 240,
    seed: 61,
    factor: 1.68,
  },
  {
    id: "tigerwood",
    name: "Tigerwood",
    blurb: "Strong dark stripes on a warm ground. A tread that carries the pattern.",
    base: "#c9864a",
    grain: "#4a2412",
    pore: "#2c140c",
    pores: 320,
    seed: 71,
    factor: 1.42,
  },
  {
    id: "american-cherry",
    name: "American Cherry",
    blurb: "Red-brown wood that deepens after the stair is in use.",
    base: "#a15b3c",
    grain: "#6a341f",
    pore: "#4a2416",
    pores: 260,
    seed: 53,
    factor: 1.18,
  },
  {
    id: "brazilian-cherry",
    name: "Brazilian Cherry",
    blurb: "Deeper red than American cherry, with a tighter, harder face.",
    base: "#7a2e22",
    grain: "#4a1812",
    pore: "#2c0e0a",
    pores: 300,
    seed: 73,
    factor: 1.36,
  },
  {
    id: "quartersawn",
    name: "Quartersawn",
    blurb: "Quartersawn white oak. Straight grain and flake, cut for a quiet face.",
    base: "#d4c4a4",
    grain: "#6d5738",
    pore: "#4a3b28",
    ray: "#efe4cf",
    pores: 480,
    seed: 23,
    factor: 1.16,
  },
  {
    id: "birch",
    name: "Birch",
    blurb: "A pale, fine face. Useful when the stair should stay light.",
    base: "#f0e4d0",
    grain: "#c4ae90",
    pore: "#a89074",
    pores: 140,
    seed: 83,
    factor: 0.86,
  },
  {
    id: "sapele",
    name: "Sapele",
    blurb: "Ribbon figure in a red-brown wood. The grain shifts as you pass the stair.",
    base: "#a85a3c",
    grain: "#6a301c",
    pore: "#3e1c10",
    pores: 220,
    seed: 89,
    factor: 1.26,
  },
  {
    id: "cumaru",
    name: "Cumaru",
    blurb: "Dense golden-brown wood. A heavy tread for a thick floating profile.",
    base: "#8a6230",
    grain: "#4a3014",
    pore: "#2c1c0c",
    pores: 200,
    seed: 97,
    factor: 1.5,
  },
]

const THICK_BASE: Record<ThicknessInches, number> = {
  2: 275,
  2.25: 300,
  2.5: 325,
  3: 430,
  3.5: 480,
  4: 530,
  5: 639,
  6: 1324,
}

const LENGTH_FACTOR: Record<LengthInches, number> = { 36: 1, 42: 1.08, 48: 1.16, 60: 1.34 }
const WIDTH_FACTOR: Record<WidthInches, number> = { 10.5: 1, 11.5: 1.06, 12.5: 1.12 }
const STYLE_FACTOR: Record<StyleId, number> = { standard: 1, "butcher-block": 1.08, cascade: 1.05 }
const FINISH_FACTOR: Record<FinishId, number> = { unfinished: 1, stained: 1.1 }

export const speciesById = (id: SpeciesId) => {
  const species = SPECIES.find((item) => item.id === id)
  if (!species) throw new Error(`Unknown species: ${id}`)
  return species
}

export const productById = (id: string) => SPECIES.find((item) => item.id === id)

export const thicknessFromParam = (value: string | undefined) =>
  THICKNESSES.find((item) => String(item.inches) === value)

export const productPath = (species: SpeciesId, thickness: ThicknessInches) =>
  `/treads/${species}/${thickness}`

export const defaultConfig = (species: SpeciesId): TreadConfig => ({
  species,
  length: 42,
  width: 11.5,
  thickness: 3,
  style: "standard",
  finish: "unfinished",
})

export const priceFor = (config: TreadConfig) => {
  const species = speciesById(config.species)
  return Math.round(
    THICK_BASE[config.thickness] *
      species.factor *
      LENGTH_FACTOR[config.length] *
      WIDTH_FACTOR[config.width] *
      STYLE_FACTOR[config.style] *
      FINISH_FACTOR[config.finish],
  )
}

export const fromPrice = (id: SpeciesId, thickness: ThicknessInches = 2) =>
  priceFor({
    species: id,
    length: 36,
    width: 10.5,
    thickness,
    style: "standard",
    finish: "unfinished",
  })

export const widthLabel = (inches: WidthInches) =>
  WIDTHS.find((item) => item.inches === inches)?.label ?? `${inches} in`

export const thicknessLabel = (inches: ThicknessInches) =>
  THICKNESSES.find((item) => item.inches === inches)?.label ?? `${inches}"`

export const styleLabel = (id: StyleId) => STYLES.find((item) => item.id === id)?.label ?? id

export const finishLabel = (id: FinishId) => FINISHES.find((item) => item.id === id)?.label ?? id

export const leadTime = (finish: FinishId) =>
  finish === "unfinished" ? "About 2 weeks unfinished." : "About 3 weeks stained to match."

export const describeConfig = (config: TreadConfig) =>
  `${styleLabel(config.style)}, ${config.length} in long, ${widthLabel(config.width)} wide, ${finishLabel(config.finish).toLowerCase()}`

export const FEATURED: Array<{ species: SpeciesId; thickness: ThicknessInches }> = [
  { species: "walnut", thickness: 3 },
  { species: "walnut", thickness: 4 },
  { species: "walnut", thickness: 3.5 },
  { species: "walnut", thickness: 2 },
  { species: "white-oak", thickness: 3 },
  { species: "white-oak", thickness: 2 },
  { species: "white-oak", thickness: 4 },
  { species: "white-oak", thickness: 2.25 },
  { species: "red-oak", thickness: 3 },
  { species: "red-oak", thickness: 2 },
  { species: "red-oak", thickness: 4 },
  { species: "red-oak", thickness: 2.5 },
]
