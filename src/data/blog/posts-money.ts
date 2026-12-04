import type { BlogPost } from "./types"

export const moneyPosts: BlogPost[] = [
  {
    slug: "mono-stringer-stair-cost-ontario",
    title: "What a mono stringer stair costs in Ontario, line by line",
    seoTitle: "Mono Stringer Stair Cost in Ontario (2026 Breakdown)",
    description:
      "A 2026 cost breakdown for a mono stringer stair in Ontario — steel spine, hardwood treads, railing, finish and install — with the numbers we quote.",
    category: "Cost & planning",
    published: "2026-10-28",
    readMinutes: 9,
    hero: {
      src: "/photos/stringers/new-york.webp",
      alt: "Mono stringer stair with a central steel spine and floating wood treads",
    },
    intro:
      "A mono stringer stair is five budgets stapled together: steel, treads, railing, finish and installation. Most quotes blur them, which is why two numbers for the 'same' stair can differ by $12 000 and both be legitimate. Here is our own breakdown, and what each piece costs in Ontario in 2026.",
    takeaways: [
      "A straight 14-riser mono stringer stair with hardwood treads and a simple guard lands roughly $14 000–$25 000 installed.",
      "The steel spine is 20–30% of the total and the least negotiable part — it is what the whole stair hangs from.",
      "Treads are the easiest line to move: species and thickness swing the price by a factor of two.",
      "Glass railing can cost more than the treads it sits beside.",
    ],
    body: [
      { kind: "h2", text: "The five budgets inside one stair" },
      {
        kind: "table",
        caption: "Straight mono stringer, 14 risers, 900 mm wide, typical Ontario range 2026",
        head: ["Component", "What it covers", "Typical range"],
        rows: [
          ["Steel spine and brackets", "Fabricated beam, seat plates, primer and paint or powder coat", "$4 500 – $7 500"],
          ["Hardwood treads", "14 treads, milled, sanded, edges finished", "$3 800 – $9 200"],
          ["Railing and guard", "Posts, infill, handrail, glass or cable", "$3 000 – $8 000"],
          ["Finish", "Stain and topcoat on site, or factory finish", "$1 200 – $2 500"],
          ["Installation", "Setting, anchoring, levelling, site trimming", "$1 800 – $3 500"],
          ["Total, installed", "", "$14 000 – $25 000"],
        ],
      },
      {
        kind: "p",
        text: "Those are ranges, not a quote. A stair that curves, that lands on a switchback, that has to fit inside an existing opening with a steel beam in the way, or that goes into a building with an elevator booking and a loading dock, is a different job. Curved and helical mono stairs usually start around $28 000 and go up from there.",
      },

      { kind: "h2", text: "Steel: the part you should not shop hard" },
      {
        kind: "p",
        text: "The spine carries everything. On a 900 mm wide flight with hardwood treads, a fabricated steel beam with welded seat plates at every step will typically come in around 20–30% of the total. It is also where a cheap quote hides: undersized plate, bolted-on brackets instead of welded, no primer under the paint, and holes that were drilled to nominal dimensions rather than to the treads.",
      },
      {
        kind: "list",
        items: [
          "Ask for the plate thickness and the bracket detail in writing. 'Heavy duty' is not a spec.",
          "Slot the tread holes, or you will fight seasonal movement for the life of the stair.",
          "Powder coat costs more than paint and survives better on a stair that gets knocked by furniture.",
          "If the stair is in a new build, the steel has to be set before the finished floor and before the drywall is closed on the wall side.",
        ],
      },

      { kind: "h2", text: "Treads: where the budget moves" },
      {
        kind: "p",
        text: "Our catalogue makes this easy to see. A 36 in × 10-1/2 in standard tread, unfinished:"
      },
      {
        kind: "table",
        caption: "Per-tread price from our catalogue, 36 in × 10-1/2 in",
        head: ["Species", "2 in", "2-1/2 in", "3 in"],
        rows: [
          ["Red oak", "$209", "$247", "$327"],
          ["White oak", "$275", "$325", "$430"],
          ["Walnut", "$418", "$494", "$654"],
        ],
      },
      {
        kind: "p",
        text: "Multiply by 14 for a full flight. Red oak at 2 in is $2 926; walnut at 3 in is $9 156. That single decision — species and thickness — moves the budget by more than the steel does, which is why we ask about it before we ask about railing.",
      },
      {
        kind: "callout",
        title: "Two hidden costs in treads",
        text: "Wider treads (11-1/2 in and 12-1/2 in) add 6–12%, and a stained finish adds about 10% because it doubles the handling. Neither appears in a per-square-foot comparison, and both matter on a mono stair where every tread is visible from below.",
      },

      { kind: "h2", text: "Railing: the wildcard" },
      {
        kind: "table",
        caption: "Guard options for a typical 4 m run, both sides",
        head: ["Type", "Cost feel", "Why people choose it"],
        rows: [
          ["Steel posts with wood handrail", "Lowest", "Warm, matches the treads, easy to repair"],
          ["Horizontal cable", "Mid", "Minimal visually; needs tensioning and a proper frame"],
          ["Glass panels", "Highest", "Nothing between you and the room; needs a structural bottom rail or channel"],
          ["Perforated or mesh metal", "Mid–high", "Industrial look, good with black steel spines"],
        ],
      },
      {
        kind: "p",
        text: "A two-sided glass guard on a straight flight tends to land around $5 000–$8 000 once the panels, the shoe and the hardware are counted. It still has to stop a 100 mm sphere and carry the load cases in the code, and none of that comes cheap. Cable is the cheaper purchase and the dearer relationship if the top rail is not stiff.",
      },

      { kind: "h2", text: "What usually is not in the number" },
      {
        kind: "list",
        items: [
          "Structural work to enlarge or reframe the floor opening.",
          "Drywall repair, patching and painting around the new stair.",
          "Removal and disposal of the old stair, which on a plaster-era house can be a half-day of labour alone.",
          "A permit, if the geometry or the opening changes.",
          "Flooring repair at the bottom step where the old nosing sat.",
        ],
      },

      { kind: "h2", text: "How to compare two quotes fairly" },
      {
        kind: "p",
        text: "Put both quotes side by side on species, thickness, tread count, steel section, bracket detail, railing type, finish system and whether installation and disposal are included. If one number is dramatically lower, at least one of those lines is different — usually thickness, steel section or railing. A quote that does not state the tread thickness and the steel plate size is not a quote yet.",
      },
      {
        kind: "p",
        text: "We fabricate in Burlington and install across Toronto, Mississauga, Oakville, Hamilton, Milton, Guelph, Kitchener-Waterloo, Barrie and the rest of southern Ontario, and we ship treads province-wide for stairs built by other trades. Pick a [stringer profile](/stairs) or send a photo of the space through the [quote form](/contact) and we will price it line by line.",
      },
    ],
    faqs: [
      {
        q: "How much does a mono stringer staircase cost in Ontario?",
        a: "For a straight 14-riser stair with hardwood treads and a simple guard, most of our 2026 projects land between $14 000 and $25 000 installed. Curved, helical and switchback designs typically start around $28 000.",
      },
      {
        q: "Is a mono stringer stair more expensive than a closed stringer stair?",
        a: "Yes, usually 30–50% more for the same flight. The steel spine, the fabricated brackets and the thicker treads all cost more than two timber stringers, and the railing detail is more involved.",
      },
      {
        q: "How long does it take?",
        a: "Typically 6–8 weeks from approved drawings to installation for a straight flight: two to three weeks of steel fabrication and finishing, two to three weeks for treads, and a day or two on site. Curved work and glass guards add time.",
      },
      {
        q: "Can I buy just the treads for my own steel stair?",
        a: "Yes. Send the bracket spacing, the span between supports, the tread length and the finished floor heights, and we will mill treads with slotted fixing holes to suit the frame you already have.",
      },
    ],
    keywords: [
      "mono stringer stair cost Ontario",
      "mono stringer staircase price",
      "floating stair cost Toronto",
      "custom stair cost Ontario 2026",
    ],
    related: ["stair-tread-thickness-guide", "stair-railing-guide-ontario", "white-oak-vs-walnut-stair-treads"],
  },

  {
    slug: "refinish-or-replace-staircase",
    title: "Refinish, re-tread or rebuild? A decision guide for old Ontario stairs",
    seoTitle: "Refinish or Replace Your Staircase? Ontario Guide",
    description:
      "When sanding a staircase is enough, when new treads make sense, and when the stringers force a rebuild — with costs for each option in Ontario.",
    category: "Cost & planning",
    published: "2026-09-09",
    readMinutes: 8,
    hero: {
      src: "/gallery/st-3.jpg",
      alt: "Renovated wood staircase with new treads and a modern railing",
    },
    intro:
      "Every week someone sends us a photo of a 1950s oak stair and asks whether it can be saved. Often it can — sanded, re-nosed and re-oiled, it will outlast the kitchen. Sometimes it cannot, and the reason is almost never cosmetic. Here is the test we run before we quote anything.",
    takeaways: [
      "If the stair is structurally sound and the rise and run already comply, refinishing is by far the cheapest good outcome.",
      "If the geometry is substandard, new treads will not fix it — the flight has to be reset or rebuilt.",
      "Creaks usually mean movement at the tread-to-stringer joint, which is repairable without a rebuild.",
      "A full rebuild is justified by layout change and code compliance far more often than by wear.",
    ],
    body: [
      { kind: "h2", text: "Start with structure, not finish" },
      {
        kind: "p",
        text: "Stand at the bottom and push hard sideways on the handrail, then walk the flight slowly, feeling for movement underfoot. Then look at the stringers from below with a light. What you are checking for is deflection, splits at the notches, water staining, and whether the treads are bearing on a proper seat rather than hanging from nails.",
      },
      {
        kind: "table",
        caption: "What the symptoms usually mean",
        head: ["Symptom", "Likely cause", "Verdict"],
        rows: [
          ["Squeak on two or three steps", "Tread rubbing against stringer or riser", "Repair — glue and re-fix, or add blocking"],
          ["Whole flight flexes", "Undersized stringers or a lost centre support", "Rebuild the stringers, keep the treads"],
          ["Treads cupped or split at the nosing", "Moisture, or a nosing worn through", "Re-tread"],
          ["Rise creeping taller at the top", "A floor was added without trimming the stringer", "Reset the flight — code issue"],
          ["Run around 210 mm", "Built before the 2022 change", "Rebuild for compliance if the stair is being altered"],
          ["Loose newel post", "Guard connection failure", "Structural repair before anything cosmetic"],
        ],
      },

      { kind: "h2", text: "Option one: refinish" },
      {
        kind: "p",
        text: "Sanding and refinishing costs a fraction of replacement — typically $1 200–$2 800 for a 14-tread flight in Ontario, depending on how much hand-scraping the spindles need. It is the right answer when the wood is sound, the geometry is compliant and the client likes the existing profile. What it cannot do: change the rise and run, widen the stair, remove a wall, or turn a closed stair into an open one.",
      },
      {
        kind: "list",
        items: [
          "Refinishing hides scratches and grey weathering, but not dents — those have to be steamed or filled.",
          "If the nosing has worn through to the point where the bevel is gone, it needs re-machining or a new tread.",
          "Painted risers and stained treads is the cheapest refresh that still looks deliberate.",
          "Ask what finish is on there now. A 1970s varnish may be lacquer, and lacquer dissolves under the wrong stripper.",
        ],
      },

      { kind: "h2", text: "Option two: re-tread" },
      {
        kind: "p",
        text: "Re-treading keeps the stringers and the layout, replaces the walking surface and lets you change species and thickness. Cost is basically the price of the treads plus labour: a 14-tread flight in red oak at 2 in is about $2 930 in material, in walnut at 3 in about $9 160, plus installation and finish.",
      },
      {
        kind: "p",
        text: "Re-treading is the sweet spot for a stair from the 1980s or 1990s that is structurally fine but dated, and for any stair where the owners want a thicker, modern profile without moving walls. It is not a fix for bad geometry — if the existing run is 210 mm, the new treads will simply be installed onto a non-compliant stair.",
      },
      {
        kind: "callout",
        title: "The re-tread trap",
        text: "A thicker tread raises every riser by the difference in thickness. Going from a 25 mm tread to a 38 mm tread on the same stringers makes each step 13 mm taller, and the top and bottom steps change differently. Either the stringers get re-notched or the thickness stays the same as the original.",
      },

      { kind: "h2", text: "Option three: rebuild" },
      {
        kind: "p",
        text: "A rebuild is justified when the layout has to change, when the opening has to grow, when the stair is carrying a guard that no longer works, or when the existing flight cannot meet the current rise and run. On a mono stringer or open-riser design the numbers climb quickly — $14 000–$25 000 installed for a straight flight, more for curved work.",
      },
      {
        kind: "p",
        text: "It is also the option that fixes the things nobody photographs: the stair that is 30 mm narrower than the code minimum, the headroom that fails at the sixth step, the guard that a child could climb. If you are already opening ceilings and moving walls, rebuilding the stair costs less than rebuilding around it later.",
      },

      { kind: "h2", text: "A realistic sequence" },
      {
        kind: "p",
        text: "Measure the flight, check it against the current [rise and run limits](/blog/stair-tread-dimensions-ontario), inspect the stringers, then decide. In our experience about half the enquiries we get for full replacement end up as a re-tread or a refinish once the measurements are on the table — and the other half turn out to have a geometry problem that no cosmetic work would have solved.",
      },
      {
        kind: "p",
        text: "Send photos of the flight from below, a photo of a tape measure on the first and last riser, and the length of the opening. We will tell you which of the three you actually need — we would rather sell a $2 000 refinish than a $20 000 stair that was not necessary. [Request an assessment](/contact).",
      },
    ],
    faqs: [
      {
        q: "How much does it cost to refinish a staircase in Ontario?",
        a: "Typically $1 200–$2 800 for a 14-tread interior flight, depending on the number of spindles, the condition of the existing finish and whether the risers are being painted.",
      },
      {
        q: "Can I put new treads on old stringers?",
        a: "Provided the existing rise and run already comply and nothing under the flight is split or deflecting. Keep the new treads the same thickness as the originals, or the stringers need re-notching to hold every riser at the same height.",
      },
      {
        q: "Does a new staircase add value in Ontario?",
        a: "A visible, well-built stair is one of the few renovations buyers notice immediately, and a code-compliant stair removes an issue at inspection. It rarely returns its full cost on its own, but it supports the price of a finished basement or second-storey renovation that would otherwise be discounted.",
      },
      {
        q: "How do I stop a staircase from squeaking?",
        a: "Find where the tread moves — usually at a stringer notch or against a riser — and fix it with construction adhesive, screws from below and solid blocking. Powdered graphite or talc quietens friction squeaks but does not fix movement.",
      },
    ],
    keywords: [
      "refinish or replace staircase",
      "staircase refinishing cost Ontario",
      "replace stair treads on existing stringers",
      "old staircase renovation Ontario",
    ],
    related: ["stair-tread-dimensions-ontario", "hardwood-floor-to-stair-transition", "mono-stringer-stair-cost-ontario"],
  },
]
