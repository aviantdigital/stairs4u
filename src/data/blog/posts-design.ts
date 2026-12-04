import type { BlogPost } from "./types"

export const designPosts: BlogPost[] = [
  {
    slug: "stair-railing-guide-ontario",
    title: "Glass, cable or steel? A stair railing guide for Ontario homes",
    seoTitle: "Stair Railing Guide for Ontario Homes: Glass, Cable, Steel",
    description:
      "Guard heights, handrail limits and the 100 mm sphere rule explained, plus side-by-side cost and upkeep for glass, cable, steel and wood railings.",
    category: "Design",
    published: "2026-09-24",
    readMinutes: 9,
    hero: {
      src: "/gallery/st-2.jpg",
      alt: "Modern stair railing with slim posts and a continuous handrail",
    },
    intro:
      "A railing is two different things wearing one name: a guard, which stops you falling, and a handrail, which you hold. Ontario treats them separately, with separate heights and separate rules. Get those right and the rest is choosing what you want to look at for the next twenty years.",
    takeaways: [
      "Guards are required where the drop is more than 600 mm, and are 900 mm high inside a dwelling unit — 1 070 mm elsewhere.",
      "A handrail is a separate element, 865–1 070 mm above the nosing line, and must be graspable and continuous.",
      "No opening in a guard may pass a 100 mm sphere, so cable spacing and glass gaps are code dimensions, not style choices.",
      "Glass guards must be laminated or tempered safety glass; frameless glass needs a structural channel or bottom rail.",
    ],
    body: [
      { kind: "h2", text: "Guard vs handrail, in code terms" },
      {
        kind: "p",
        text: "A guard is the barrier around an open side. It is required wherever the difference in elevation is more than 600 mm, measured within 1.2 m of the walking surface. A handrail is the graspable rail you hold — usually mounted on the guard on a residential stair, but it can also sit on a wall.",
      },
      {
        kind: "table",
        caption: "Ontario Building Code 2024 — the numbers that govern railings",
        head: ["Element", "Requirement", "Code reference"],
        rows: [
          ["Guard required", "Where drop exceeds 600 mm", "9.8.8.1.(1)"],
          ["Guard height, inside a dwelling unit", "900 mm minimum", "9.8.8.3.(2)"],
          ["Guard height, everywhere else", "1 070 mm minimum", "9.8.8.3.(1)"],
          ["Guard height, exterior stairs more than 10 m above grade", "1 500 mm minimum", "9.8.8.3.(3.1)"],
          ["Openings in a guard", "No opening may pass a 100 mm sphere", "9.8.8.5.(1)"],
          ["Tread-to-guard triangle", "No opening may pass a 150 mm sphere", "9.8.8.5.(2)"],
          ["Handrail height", "865–1 070 mm above the nosing line", "9.8.7.4.(2)"],
          ["Handrails required", "One, on stairs inside a dwelling unit", "Table 9.8.7.1"],
          ["Handrails not required", "Interior stairs of 2 or fewer risers", "9.8.7.1.(3)"],
          ["Glass in guards", "Laminated or tempered safety glass (CAN/CGSB-12.1)", "9.8.8.7."],
        ],
      },
      {
        kind: "p",
        text: "The 900 mm guard height surprises people who have seen 1 070 mm quoted everywhere online. Both numbers are real: 900 mm applies within dwelling units, 1 070 mm to common corridors, balconies serving multiple units, and most commercial work. If your stair is in a house and you want 1 070 mm anyway, that is fine and often looks better — it just is not required.",
      },
      {
        kind: "callout",
        title: "The rule that kills design ideas",
        text: "Guards must also be designed so nothing between 140 mm and 900 mm above the floor facilitates climbing. Horizontal cable looks wonderful and is a ladder for a determined four-year-old. If there are small children in the house, plan the infill accordingly — or accept that the guard is a design feature with a supervision requirement.",
      },

      { kind: "h2", text: "What each option gives you" },
      {
        kind: "table",
        caption: "Railing types for a residential stair",
        head: ["Type", "Cost feel", "Strengths", "Weaknesses"],
        rows: [
          ["Steel posts + wood handrail", "Lowest", "Warm, repairable, matches treads, forgiving of a slightly uneven floor", "Posts interrupt the view; wood rail needs re-oiling"],
          ["Horizontal cable", "Mid", "Visually light, industrial, good with a black spine", "Needs tensioning; climbing concern; frame must be stiff"],
          ["Glass panels", "Highest", "Nothing between you and the room; daylight; easy to clean", "Cost, weight, fingerprints, needs structural bottom rail"],
          ["Perforated / mesh metal", "Mid–high", "Durable, no tensioning, hides a messy edge", "Looks industrial; not for every house"],
          ["Solid wood balustrade", "Mid", "Traditional, quiet, easy to repair", "Visually heavy on a floating stair"],
        ],
      },
      {
        kind: "p",
        text: "Glass is the option people ask for and then reconsider once they see the number. A two-sided glass guard on a straight flight commonly lands at $5 000–$8 000 installed, because the panels are tempered, the base shoe or bottom rail has to be structural and the hardware is not cheap. It is worth it when the stair is the thing you want to look at. It is a poor use of money on a basement stair.",
      },
      {
        kind: "p",
        text: "Cable is the middle path and the one that needs the most discipline in fabrication. Cable at 3 in (76 mm) spacing satisfies the 100 mm sphere rule, but the top rail has to be stiff enough that the cables do not sag when someone leans on it, and every cable needs a tensioner that will still hold in three years. Cheap cable railing looks great on day one and rattles by year two.",
      },

      { kind: "h2", text: "Matching the railing to the stair" },
      {
        kind: "list",
        items: [
          "A mono stringer stair wants the guard to be as light as the treads: glass, cable or a single wood rail on slim posts.",
          "A closed-stringer stair can carry a heavier guard without looking like it is wearing a coat.",
          "Black powder-coated steel is the safe partner for walnut and for any stain that looks modern.",
          "Brushed stainless disappears against pale oak and looks dated against dark floors.",
          "Keep the handrail timber consistent with the treads. Mixing an oak handrail with walnut treads is the most common mismatch we are asked to fix.",
        ],
      },

      { kind: "h2", text: "Installation details that decide whether it feels solid" },
      {
        kind: "p",
        text: "A guard is only as good as what it is bolted to. On a wood stair we block between stringers or into the rim before the drywall goes on; on a steel stair the posts are welded or through-bolted to the spine with a plate, not lagged into a tread. Newel posts get a mechanical connection, not just adhesive and a couple of screws.",
      },
      {
        kind: "p",
        text: "Then check the graspability: a handrail must be continuously graspable, with a profile a hand can close around — roughly 30–40 mm round, or an equivalent perimeter if it is rectangular. A 2×4 on edge is not a handrail, no matter how well it is fixed.",
      },

      { kind: "h2", text: "Ontario winters, exterior railings and the long view" },
      {
        kind: "p",
        text: "Exterior guards serving a single dwelling are 900 mm high where the walking surface is no more than 1 800 mm above grade, and jump to 1 500 mm on exterior stairs and landings more than 10 m above adjacent ground. Salt, freeze-thaw and UV are brutal on exterior finishes: powder coat over galvanised steel, stainless hardware, and a wood species that can take wetting. Glass outdoors needs regular cleaning and a frame that drains.",
      },
      {
        kind: "p",
        text: "For interior work, the maintenance calculus is simple: wood needs oil every few years, steel needs nothing, cable needs occasional tensioning, glass needs a cloth. Choose the one whose upkeep you will actually do.",
      },
      {
        kind: "p",
        text: "We build and install railings with our stairs across Toronto, Burlington, Oakville, Mississauga, Hamilton, Milton, Guelph, Kitchener-Waterloo and Barrie, and fabricate steel components in Burlington for projects elsewhere in Ontario. If you have a stair and are deciding what to put beside it, send a photo through the [quote form](/contact) — we will price two or three options so you can see the real spread.",
      },
    ],
    faqs: [
      {
        q: "How high does a stair railing have to be in Ontario?",
        a: "A guard inside a dwelling unit is at least 900 mm; elsewhere it is 1 070 mm, and 1 500 mm for exterior stairs and landings more than 10 m above grade. A separate handrail must sit 865–1 070 mm above the nosing line.",
      },
      {
        q: "Can I use horizontal cable on a residential stair?",
        a: "Yes, provided no opening passes a 100 mm sphere and the guard is not designed in a way that facilitates climbing. Many inspectors and insurers treat closely spaced horizontal members as climbable, so plan the layout with that in mind.",
      },
      {
        q: "What kind of glass is allowed in a stair guard?",
        a: "Laminated or tempered safety glass conforming to CAN/CGSB-12.1, or wired safety glass to CAN/CGSB-12.11-M. Ordinary annealed glass is not permitted in a guard.",
      },
      {
        q: "Do I need a handrail on both sides of my stairs?",
        a: "Inside a dwelling unit, one handrail is the minimum for a straight or curved stair, regardless of width. In all other locations, stairs 1 100 mm wide or more need handrails on both sides.",
      },
      {
        q: "Is a 900 mm guard high enough on a balcony?",
        a: "For a balcony within a single dwelling unit, 900 mm is the code minimum. Many designers still specify 1 070 mm because it feels safer and matches commercial expectations — but confirm the applicable requirement with your local building department.",
      },
    ],
    keywords: [
      "stair railing Ontario",
      "guard height Ontario building code",
      "glass stair railing cost",
      "cable stair railing Ontario",
      "handrail height code",
    ],
    related: ["open-riser-stairs-ontario", "mono-stringer-stair-cost-ontario", "stair-tread-dimensions-ontario"],
  },
]
