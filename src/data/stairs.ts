export const STAIRS = [
  {
    id: "design-i",
    numeral: "I",
    name: "Center spine",
    summary:
      "A square steel spine carries open treads. The stair reads as one line through the room.",
    variant: "tube",
  },
  {
    id: "design-ii",
    numeral: "II",
    name: "Plate stringer",
    summary:
      "A folded steel plate takes the place of the tube. Treads rest on the plate.",
    variant: "plate",
  },
  {
    id: "design-iii",
    numeral: "III",
    name: "Timber on steel",
    summary: "Thick wood treads on a slim spine. The tread carries the visual weight.",
    variant: "timber",
  },
  {
    id: "design-iv",
    numeral: "IV",
    name: "Offset spine",
    summary: "The stringer shifts toward one side, so the other edge of the tread stays clear.",
    variant: "offset",
  },
  {
    id: "design-v",
    numeral: "V",
    name: "Quarter turn",
    summary: "One spine, a mid landing, then a turn. For floors that change direction.",
    variant: "landing",
  },
] as const

export type StairVariant = (typeof STAIRS)[number]["variant"]
export type StairDesign = (typeof STAIRS)[number]
