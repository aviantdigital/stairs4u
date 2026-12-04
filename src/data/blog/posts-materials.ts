import type { BlogPost } from "./types"

export const materialPosts: BlogPost[] = [
  {
    slug: "white-oak-vs-walnut-stair-treads",
    title: "White oak vs walnut stair treads: a straight comparison",
    seoTitle: "White Oak vs Walnut Stair Treads: Which to Choose",
    description:
      "Hardness, colour shift, grain, price and upkeep compared for white oak and walnut stair treads, with real per-tread pricing from our Ontario shop.",
    category: "Materials",
    published: "2026-10-08",
    readMinutes: 8,
    hero: {
      src: "/photos/treads/white-oak.jpg",
      alt: "White oak stair tread with straight grain and a rounded front edge",
    },
    intro:
      "These two species cover most of the custom stairs we build, and they are almost opposites: white oak is pale, hard and forgiving, walnut is dark, softer and dramatic. Picking between them is less about taste than about how the stair will be used for the next twenty years.",
    takeaways: [
      "White oak is roughly 35% harder on the Janka scale (1 360 vs 1 010) and takes abuse better in a busy house.",
      "Walnut costs about 50% more per tread at the same thickness — around $2 000 more on a typical 14-tread flight.",
      "Both change colour: white oak warms toward straw, walnut lightens under sunlight in the first year.",
      "If the stair gets direct sun, white oak is the lower-risk choice; if the room is dark, walnut carries it.",
    ],
    body: [
      { kind: "h2", text: "Hardness, in plain terms" },
      {
        kind: "table",
        caption: "Janka hardness — the force needed to embed a steel ball halfway into the wood",
        head: ["Species", "Janka (lbf)", "How it behaves on a stair"],
        rows: [
          ["Hickory", "1 820", "Hardest common choice; busy grain, tones vary a lot"],
          ["Hard maple", "1 450", "Very hard and fine-grained, but dents show as sharp dings"],
          ["White oak", "1 360", "Hard, dense, holds the nosing edge; the workhorse"],
          ["Red oak", "1 290", "Close to white oak, warmer tone, more open grain"],
          ["Black walnut", "1 010", "Softer; takes marks more easily, especially on a nosing"],
          ["American cherry", "950", "Soft and darkens fast; beautiful, high maintenance"],
        ],
      },
      {
        kind: "p",
        text: "A stair nosing takes a beating no floor board sees: it is hit by shoes, vacuum cleaners and the occasional laundry basket at exactly the same radius. Walnut's 1 010 lbf is not fragile — it is a furniture-grade hardwood — but on a nosing that gets 40 hits a week, a dent in walnut is more visible than a dent in oak because the wood under the surface is much lighter than the finish.",
      },

      { kind: "h2", text: "Colour, grain and what happens in five years" },
      {
        kind: "p",
        text: "White oak is not white. Freshly finished it comes up pale straw with a green-grey undertone, and it has a genuinely open grain with prominent rays when quarter-sawn. Under a clear finish and normal daylight it warms slightly toward honey and then stabilises. It hides dust, hides scratches, and photographs badly in a way that makes it look better in person.",
      },
      {
        kind: "p",
        text: "Walnut is chocolate to purple-brown when it comes out of the shop, with a straight-to-wavy grain and much smaller pores. It lightens noticeably in the first 6–18 months of UV exposure — a stair that looks almost black in March looks warm brown by the following summer. Plan the stain or oil around that, or you will spend a year thinking something went wrong.",
      },
      {
        kind: "callout",
        title: "Two facts most showrooms skip",
        text: "White oak is tannin-rich, which means it can be fumed or ebonised to near-black with ammonia — a real option if you want the walnut look with oak's hardness. Walnut is photosensitive from day one, so sample boards must be compared after ageing, not straight off the bench.",
      },

      { kind: "h2", text: "What they cost, from our price list" },
      {
        kind: "p",
        text: "Prices below are a 36 in × 10-1/2 in tread, standard build, unfinished — the same basis we quote [all treads](/treads) on. The gap is consistent: walnut lands about 52% above white oak.",
      },
      {
        kind: "table",
        caption: "Per-tread price, unfinished, 36 in × 10-1/2 in",
        head: ["Thickness", "White oak", "Walnut", "Difference"],
        rows: [
          ["2 in", "$275", "$418", "+$143"],
          ["2-1/2 in", "$325", "$494", "+$169"],
          ["3 in", "$430", "$654", "+$224"],
        ],
      },
      {
        kind: "p",
        text: "On a 14-tread straight flight at 3 in that is $6 020 in white oak against $9 156 in walnut — a $3 100 difference before you touch the railing. In a room where the stair is the only piece of wood, walnut earns it. In a house with white oak flooring through the main floor, mixing walnut treads looks like a mistake more often than it looks like a feature.",
      },

      { kind: "h2", text: "Finishing and upkeep" },
      {
        kind: "list",
        items: [
          "Hardwax oil on both species gives a matte, repairable surface. On walnut it keeps the wood from going glossy and plasticky.",
          "A 2-part polyurethane is harder-wearing on oak treads in a busy household but is harder to spot-repair.",
          "Walnut needs re-oiling more often if the stair is in direct sun, because the oil migrates as the wood expands and contracts.",
          "Neither species likes a soaked mop. A damp cloth and a neutral cleaner is all a stair ever needs.",
          "Stain is easier to match on oak. Walnut already has so much colour that staining it usually flattens the grain.",
        ],
      },

      { kind: "h2", text: "How we choose on a project" },
      {
        kind: "p",
        text: "White oak for anything with kids, dogs, a rental unit or a stair that faces a window. Walnut for a stair that is meant to be the focal object in a room with its own light, and for clients who accept that patina is part of the deal. If the answer is 'walnut look, oak hardiness', we ebonise or darken white oak — it is not a compromise, it is a specification.",
      },
      {
        kind: "p",
        text: "Both species are milled to thickness in Burlington and ship anywhere in Ontario, so a change of species is a change of board, not of lead time. Compare the two side by side at [white oak treads](/treads/white-oak) and [walnut treads](/treads/walnut), or [send us the room](/contact) and we will tell you which one we would put in our own house.",
      },
    ],
    faqs: [
      {
        q: "Is walnut too soft for stair treads?",
        a: "No — at about 1 010 lbf on the Janka scale it is a proper hardwood, and plenty of walnut stairs last decades. It dents more than white oak and a dent shows more clearly because the exposed wood is lighter, so it suits a household that is a bit gentler on finishes.",
      },
      {
        q: "Does white oak turn yellow?",
        a: "It warms toward straw and honey under a clear finish, mostly in the first year, then settles. Oil-based finishes amber more than water-based ones; a water-clear finish keeps it closer to the fresh-milled tone.",
      },
      {
        q: "Which is cheaper, white oak or walnut?",
        a: "White oak, consistently — roughly half the price per tread in our list. A 3 in × 36 in tread is $430 in white oak against $654 in walnut.",
      },
      {
        q: "Can I use walnut treads with oak floors?",
        a: "You can, but the two woods read as separate materials unless the oak is stained dark or the walnut is kept away from the oak visually. Most of our projects use one species for the stair and a different one, if any, on a floor that the stair does not touch.",
      },
    ],
    keywords: [
      "white oak vs walnut stair treads",
      "walnut stair treads Ontario",
      "best wood for stair treads",
      "hardwood stair tread comparison",
    ],
    related: ["stair-tread-thickness-guide", "hardwood-floor-to-stair-transition", "mono-stringer-stair-cost-ontario"],
  },

  {
    slug: "hardwood-floor-to-stair-transition",
    title: "Where hardwood meets the stairs: getting the top step right",
    seoTitle: "Hardwood Floor to Stair Transition: Nosing Guide",
    description:
      "How to transition hardwood flooring into a stair nosing without breaking riser heights — profiles, thickness mismatches and the Ontario humidity rules.",
    category: "Design",
    published: "2026-09-17",
    readMinutes: 7,
    hero: {
      src: "/gallery/st-9a.jpg",
      alt: "Hardwood flooring meeting the top step of a wood staircase",
    },
    intro:
      "The joint between a new hardwood floor and an existing stair is where two trades, two thicknesses and one very strict code dimension all collide. Get it right and nobody notices. Get it wrong and the top step is 19 mm taller than the rest of the flight — which is exactly what an inspector measures first.",
    takeaways: [
      "Every riser in a flight must be uniform, so adding floor thickness at the top landing changes the top riser height.",
      "A stair nosing should cover the joint and still keep the tread depth within run + 25 mm.",
      "Match the finish, not necessarily the board: a nosing in the same species and stain is usually enough.",
      "Leave room for seasonal movement — Ontario swings from very dry winters to humid summers.",
    ],
    body: [
      { kind: "h2", text: "The dimension that causes the trouble" },
      {
        kind: "p",
        text: "A finished hardwood floor adds 19 mm (3/4 in) or more on top of the subfloor. If the stair was built to the bare subfloor, that new floor makes the top riser 19 mm shorter than the rest of the flight; if the floor was there and the stair was built to it, no problem. On renovations this is where flights go out of tolerance, and the fix has to happen at the stringer, not at the nosing.",
      },
      {
        kind: "p",
        text: "The rule is simple to state and annoying to execute: measure the finished floor at the top and the finished floor at the bottom, and set the flight so that all risers are equal within the tolerance. Then make the nosing sit flush at the top and overhang cleanly at the bottom.",
      },
      {
        kind: "callout",
        title: "Check this before the floor goes down",
        text: "If you are installing new hardwood on the upper floor and keeping the existing stair, tell the flooring installer to stop at the stair nosing and leave the nosing to the stair trade. Two trades each leaving a 3 mm step at the same joint is how a 6 mm trip edge gets built.",
      },

      { kind: "h2", text: "The three transition profiles" },
      {
        kind: "table",
        caption: "Nosing options at the top of a flight",
        head: ["Profile", "When it is right", "Watch out for"],
        rows: [
          ["Overlap stair nosing", "Floor runs to the riser, nosing caps the joint", "Must not push tread depth past run + 25 mm"],
          ["Flush nosing", "Floor and nosing machined to the same level", "Needs the floor thickness known before the stringer is cut"],
          ["End cap / reducer", "Floor is thinner than the tread, as at a landing", "Looks like a patch unless the profile matches the tread edge"],
        ],
      },
      {
        kind: "p",
        text: "For solid hardwood treads we usually machine the nosing as part of the tread — one piece, same board, same finish. It is stronger than a separate strip, it keeps the colour continuous and it removes a joint that would otherwise open and close with the seasons.",
      },

      { kind: "h2", text: "Matching the finish" },
      {
        kind: "p",
        text: "A stair and a floor in the same species will not match out of the box, because the tread is end-grain-ish at the nosing and the floor is a different cut, and because two installers rarely use the same sheen. Decide one finish schedule for both. If the floor is already down, tint the tread finish to it rather than re-staining the floor — and always approve a physical sample on the actual wood, viewed in the actual room.",
      },
      {
        kind: "list",
        items: [
          "Sheen matters more than colour. A 10° matte floor with a semi-gloss stair looks broken even when the stain is identical.",
          "Send a scrap of the installed floor to whoever is finishing the treads. Photos lie.",
          "If the floor is prefinished with an aluminium-oxide finish, ask whether the stair should be site-finished to match — a factory finish rarely matches a site finish.",
          "Engineered flooring at 1/2 in over a 3/4 in tread needs a reducer, not a nosing. Plan it at the drawing stage.",
        ],
      },

      { kind: "h2", text: "Movement, squeaks and the bottom step" },
      {
        kind: "p",
        text: "Leave a 10 mm gap at the wall under the baseboard and never pin a tread hard against two fixed surfaces. Ontario's indoor humidity can drop under 20% in February and sit near 60% in August, and a 10-1/2 in wide tread moves a couple of millimetres across its width over that range. A tread that has nowhere to go will either cup or squeak.",
      },
      {
        kind: "p",
        text: "At the bottom of the flight, the first tread usually gets a bullnose so the step finishes cleanly over the flooring rather than a board dropped into a hole. If the bottom step lands on a landing rather than a floor, keep the nosing projection consistent with every other step — uniformity is a code requirement and it is also what your feet expect.",
      },
      {
        kind: "p",
        text: "We machine nosings and treads together in Burlington and ship across Ontario, which is the easiest way to guarantee a floor-to-stair joint that actually lines up. Send the flooring sample and the floor build-up with your [quote request](/contact), or start from the [tread catalogue](/treads).",
      },
    ],
    faqs: [
      {
        q: "Does a new floor change the top stair riser height?",
        a: "Yes. Adding 19 mm of hardwood at the top landing shortens the top riser by that amount relative to the others, which breaks the uniformity requirement unless the stringer is trimmed or the flight is reset.",
      },
      {
        q: "Can I use a T-moulding at the stairs?",
        a: "Not usually at the nosing. A T-moulding is designed for flat floor-to-floor joints; at a stair it leaves a thin lip exactly where feet land and it does not tie into the tread. A proper stair nosing, machined as part of the tread, is the durable answer.",
      },
      {
        q: "How much gap should a stair tread have at the wall?",
        a: "About 10 mm under the finish, hidden by skirting or a stringer, so the tread can expand and contract seasonally. Never fit a tread tight between two walls.",
      },
      {
        q: "Should the stair nosing match the tread or the floor?",
        a: "The tread. The nosing is part of the stair and sees the same traffic and re-finishing schedule, so machining it from the tread stock keeps colour and wear consistent.",
      },
    ],
    keywords: [
      "hardwood floor to stair transition",
      "stair nosing thickness",
      "top step riser height",
      "stair nosing Ontario",
    ],
    related: ["stair-tread-dimensions-ontario", "white-oak-vs-walnut-stair-treads", "refinish-or-replace-staircase"],
  },
]
