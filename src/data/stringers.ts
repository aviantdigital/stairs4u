export type StringerDesign = {
  id: string
  name: string
  summary: string
  photo: string
  alt: string
}

// Steel stringer designs, sourced from Prestige Metal's steel stringers catalogue
// (https://prestigemetal.com/en/18-steel-stringers). Photos live in /photos/stringers.
export const STRINGERS: StringerDesign[] = [
  {
    id: "chicago",
    name: "Chicago",
    summary: "Concealed floating stringer — the support hides behind the treads for a clean, floating look.",
    photo: "/photos/stringers/chicago.webp",
    alt: "Chicago concealed floating steel stringer staircase",
  },
  {
    id: "kansas",
    name: "Kansas",
    summary: "Central mono stair stringer — one spine down the middle, treads cantilevered to both sides.",
    photo: "/gallery/st-11a.jpg",
    alt: "Central mono stair with a glass rail and oak treads",
  },
  {
    id: "madrid",
    name: "Madrid",
    summary: "Dual stair stringer — two stringers, one on each side, for a classic open-riser stair.",
    photo: "/photos/stringers/madrid.webp",
    alt: "Madrid dual steel stair stringer",
  },
  {
    id: "new-york",
    name: "New York",
    summary: "Central stringer with recessed treads — the tread drops over the spine and hides the fixing.",
    photo: "/photos/stringers/new-york.webp",
    alt: "New York central stringer with recessed treads",
  },
  {
    id: "oslo",
    name: "Oslo",
    summary: "Two narrow stringers run side by side with an open frame between them, so the underside stays visible.",
    photo: "/photos/stringers/oslo.webp",
    alt: "Oslo open central double steel stair stringer",
  },
  {
    id: "paris",
    name: "Paris",
    summary: "The slimmest spine we make. Treads land on both sides of one narrow steel line.",
    photo: "/photos/stringers/paris.webp",
    alt: "Paris central mono steel stair stringer",
  },
  {
    id: "san-diego",
    name: "San Diego",
    summary: "Side stringer with grooves for glass railing — the stringer is cut to hold glass panels directly.",
    photo: "/photos/stringers/san-diego.webp",
    alt: "San Diego side stringer with grooves for glass railing",
  },
  {
    id: "seattle",
    name: "Seattle",
    summary: "One heavy spine, carried at the foot by a pair of steel columns.",
    photo: "/photos/stringers/seattle.webp",
    alt: "Seattle central single steel stair stringer with two columns",
  },
  {
    id: "tokyo",
    name: "Tokyo",
    summary: "Tubular stringer — round steel tube carries the stair for a lighter, industrial silhouette.",
    photo: "/photos/stringers/tokyo.webp",
    alt: "Tokyo tubular steel stringer staircase",
  },
]
