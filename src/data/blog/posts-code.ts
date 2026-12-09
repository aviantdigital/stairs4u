import type { BlogPost } from "./types"

export const codePosts: BlogPost[] = [
  {
    slug: "stair-tread-dimensions-ontario",
    title: "Stair tread dimensions in Ontario: the numbers that actually get inspected",
    seoTitle: "Stair Tread Dimensions in Ontario (2024 OBC Explained)",
    description:
      "Rise, run, tread depth, nosing bevel and thickness limits for Ontario stairs, explained with the 2024 OBC numbers and a worked basement-stair example.",
    category: "Code & compliance",
    published: "2026-11-04",
    readMinutes: 9,
    hero: {
      src: "/gallery/st-8a.jpg",
      alt: "Glass rail and oak treads on a central steel mono stringer",
    },
    intro:
      "Most stair problems in Ontario renovations are dimensional, not cosmetic. The stair looks fine, walks fine, and still fails an inspection because one riser is 12 mm out or the run was carried over from a 1998 plan. Here are the numbers an inspector comes to measure, and how they translate into tread blanks you can order.",
    takeaways: [
      "Private stairs in a dwelling unit: rise 125–200 mm, run 255–355 mm, and every step in the flight must match.",
      "Tread depth is not the run — it may be the run plus up to 25 mm, which is where the nosing comes from.",
      "A wood tread is 25 mm minimum, and 38 mm where the risers are open and the stringers sit more than 750 mm apart.",
      "The top and bottom steps are where renovations fail, because finished flooring changes the riser height by 19 mm or more.",
    ],
    body: [
      { kind: "h2", text: "The short version" },
      {
        kind: "p",
        text: "If you only remember five numbers, remember these: 200 mm maximum rise, 255 mm minimum run, 6–14 mm nosing bevel, 1 950 mm headroom, 860 mm clear width. Everything else is detail — important detail, but detail.",
      },
      {
        kind: "table",
        caption: "Ontario Building Code 2024 limits for stairs inside a dwelling unit",
        head: ["What is measured", "Requirement", "Code reference"],
        rows: [
          ["Rise (nosing to nosing)", "125–200 mm (4-7/8 – 7-7/8 in)", "Table 9.8.4.1"],
          ["Run", "255–355 mm (10 – 14 in)", "Table 9.8.4.1"],
          ["Tread depth", "Not less than the run, not more than run + 25 mm", "9.8.4.2.(2)"],
          ["Nosing edge", "Rounded or bevelled, 6–14 mm from the front", "9.8.4.8.(1)"],
          ["Uniformity", "Risers and runs equal within the flight", "9.8.4.4."],
          ["Clear width", "860 mm minimum", "9.8.2.1."],
          ["Headroom", "1 950 mm minimum", "9.8.2.2."],
          ["Wood tread thickness", "25 mm; 38 mm with open risers and stringers over 750 mm apart", "9.8.9.5."],
        ],
      },
      {
        kind: "p",
        text: "Those are Part 9 rules for houses and small buildings. If your stair is in a commercial interior, a multi-unit common area or anything treated as a public stair, the rise drops to 180 mm maximum and the run rises to 280 mm minimum. That is a different stair entirely, and it is why a stair salvaged from a commercial fit-out rarely passes in a house.",
      },

      { kind: "h2", text: "The 255 mm run is newer than most of the stairs we replace" },
      {
        kind: "p",
        text: "Ontario tightened the minimum run to 255 mm for private stairs, effective for permits from 2022 onward. Plenty of GTA and Hamilton homes still have stairs built to the older 210 mm run: they walk steeply, the ball of your foot hangs over the edge, and they are now substandard if the stair is rebuilt rather than repaired.",
      },
      {
        kind: "p",
        text: "In practice this decides your project before you choose a species. A 2 700 mm floor-to-floor drop needs 14 risers at 193 mm. At a 255 mm run that is 13 runs, or 3 315 mm of horizontal travel, plus an 860 mm landing at the bottom. At the old 210 mm run it was 2 730 mm. That 585 mm difference is often the difference between a stair that fits the hallway and one that lands in the powder-room door, so measure the opening before you fall in love with a design.",
      },

      { kind: "h2", text: "Tread depth is not the run" },
      {
        kind: "p",
        text: "The run is the horizontal distance between two adjacent nosings. The physical depth of the board is allowed to be larger — up to 25 mm larger — because the nosings project past the riser below. So a 255 mm run stair usually carries a 267–280 mm deep tread, with the extra 12–25 mm forming the nosing over the riser.",
      },
      {
        kind: "p",
        text: "Two consequences matter when you order treads. First, the board is wider than the code number, so a 10-1/2 in tread does not give you a 10-1/2 in run. Second, that projecting edge has to be rounded or bevelled between 6 mm and 14 mm measured horizontally from the front — a sharp, square nosing on a hardwood tread is a code failure even though it looks crisp in a showroom.",
      },
      {
        kind: "callout",
        title: "Our standard nosing, in the shop",
        text: "Every Stairs4U tread leaves the shop with an 8 mm round-over on the front edge unless a drawing asks for something else, and 3 mm eased edges on the long sides. It is inside the code window, it does not catch a sock, and it survives a stair that gets sanded and refinished twice in its life.",
      },

      { kind: "h2", text: "A worked example: a 2.7 m basement stair" },
      {
        kind: "p",
        text: "Floor to floor 2 700 mm (about 8 ft 10 in) between finished surfaces. Divide by 14 risers and you get 192.9 mm — comfortably inside 125–200 mm. That means 13 runs at 255 mm minimum, 3 315 mm total, and a 270 mm deep tread blank at a 255 mm run plus a 15 mm nosing.",
      },
      {
        kind: "table",
        caption: "Stair check — 2 700 mm rise, 14 risers",
        head: ["Item", "Value", "Inside limits?"],
        rows: [
          ["Individual rise", "192.9 mm", "Yes (125–200)"],
          ["Total run at 255 mm", "3 315 mm", "Yes (255 min per step)"],
          ["Tread blank depth", "270 mm", "Yes (255 – 280)"],
          ["Tread length for a 3 ft stair", "36 in blank, 34 in clear between stringers", "Yes (860 mm clear)"],
          ["Headroom under the floor opening", "1 950 mm minimum through the whole flight", "Check on site"],
        ],
      },
      {
        kind: "p",
        text: "That last line catches more basement stairs than any other. Headroom is measured vertically from the nosing line to the underside of the floor above, all the way up the flight — not just at the bottom where it looks generous. If the opening has to grow by 300 mm, that is a framing conversation before it is a stair conversation.",
      },

      { kind: "h2", text: "Measure the stair you have, not the stair you drew" },
      {
        kind: "p",
        text: "On renovation work we measure every single step, nosing to nosing, and write the numbers down. Older stringers are rarely uniform: a 6 mm variation between the third and fourth rise is normal in a 1960s house and it is exactly the kind of variation that a new set of equal-thickness treads makes worse rather than better. Where the stringer is out, we either shim to a corrected line or replace the stringer, and we say which before we cut anything.",
      },
      {
        kind: "list",
        items: [
          "Measure from the top of the finished floor at both ends — not from the subfloor. Engineered hardwood and tile both change the number.",
          "If the top landing is gaining 19 mm of flooring, the top riser loses 19 mm. Trim the stringer, do not shim the tread.",
          "Check the stair width between finished surfaces at the narrowest point, usually at a handrail bracket or a piece of casing.",
          "Photograph a tape measure on the first, middle and last riser. It settles arguments later.",
        ],
      },

      { kind: "h2", text: "Where we work" },
      {
        kind: "p",
        text: "We fabricate in Burlington and deliver solid-wood treads anywhere in Ontario, from Ottawa and Kingston to London, Windsor, Sudbury and Thunder Bay. Full stairs — steel stringer, treads, railing — are installed across Toronto, Mississauga, Oakville, Hamilton, Milton, Brampton, Guelph, Kitchener-Waterloo, Barrie and the surrounding regions, with the same drawings and the same inspection-ready dimensions on every job.",
      },
      {
        kind: "p",
        text: "If you want the treads sized to a stair that already exists, send the measurements and a photo of each end of the flight through our [quote form](/contact) and we will come back with a cutting list. If you are starting from scratch, start with the [steel stringer designs](/stairs) and we will size the treads to the profile.",
      },
    ],
    faqs: [
      {
        q: "What is the minimum stair run in Ontario?",
        a: "255 mm (10 in) for a private stair inside a dwelling unit under the 2024 Ontario Building Code, with a maximum of 355 mm (14 in). Public stairs require 280 mm minimum. The 255 mm figure is the newer one; older stairs were commonly built at 210 mm.",
      },
      {
        q: "How thick does a wood stair tread have to be?",
        a: "25 mm minimum for lumber treads in a dwelling unit, and 38 mm where the risers are open and the stringers are more than 750 mm apart. Those are floors, not design advice: a tread cantilevering off a mono stringer usually needs more thickness than a tread spanning between two side stringers.",
      },
      {
        q: "Does a tread need a nosing?",
        a: "The nosing edge has to be rounded or bevelled between 6 mm and 14 mm measured horizontally from the front of the nosing. Resilient coverings may reduce that to 3 mm. A square, sharp edge does not comply.",
      },
      {
        q: "Can I keep my old stair and just replace the treads?",
        a: "Usually yes, if the stringers are sound and the geometry already meets the current rise and run limits. If the existing run is around 210 mm, new treads will not fix the stair and an inspector may require the flight to be rebuilt. We check that before quoting treads.",
      },
      {
        q: "Do I need a permit to replace stair treads in Ontario?",
        a: "Replacing treads on an existing stair in kind is generally cosmetic work, but changing the geometry, cutting a floor opening or altering a guard usually needs a building permit. Ask your municipality's building department — requirements vary between Burlington, Toronto, Hamilton and Ottawa.",
      },
    ],
    keywords: [
      "stair tread dimensions Ontario",
      "Ontario Building Code stair rise and run",
      "stair tread depth code Ontario",
      "255 mm stair run",
      "wood stair tread thickness OBC",
    ],
    related: ["stair-tread-thickness-guide", "open-riser-stairs-ontario", "mono-stringer-stair-cost-ontario"],
  },

  {
    slug: "stair-tread-thickness-guide",
    title: "2 in, 2-1/2 in or 3 in? Choosing stair tread thickness that lasts",
    seoTitle: "Stair Tread Thickness Guide: 2\", 2.5\" and 3\" Compared",
    description:
      "How thick a wood stair tread should be for side stringers, mono stringers and open risers — with span limits, deflection, cost and the look each thickness gives.",
    category: "Materials",
    published: "2026-10-21",
    readMinutes: 7,
    hero: {
      src: "/photos/treads/white-oak.jpg",
      alt: "Solid white oak stair tread with a continuous face and a rounded nosing",
    },
    intro:
      "Thickness is the one spec that changes a stair's price, its stiffness and its silhouette all at once. A 2 in tread on a mono stringer looks like a shelf. The same species at 3 in looks like it was milled into the house. How we choose, from the code floor up to the thick slab look.",
    takeaways: [
      "Code minimum is 25 mm (1 in nominal), or 38 mm (1-1/2 in) with open risers and stringers more than 750 mm apart.",
      "Structure, not aesthetics, sets the real minimum: how far the tread spans or cantilevers decides deflection.",
      "2 in is the value choice for side-stringer stairs. 2-1/2 to 3 in is what a floating or mono-stringer stair needs to look intentional.",
      "Above 3 in you are buying cabinetry, and the riser and stringer details have to be redrawn to match.",
    ],
    body: [
      { kind: "h2", text: "Start with the code floor, then ignore it" },
      {
        kind: "p",
        text: "Ontario's Part 9 rules put a wood tread at 25 mm minimum, and at 38 mm where the risers are open and the stringers are more than 750 mm apart. Those numbers exist so nothing fails on paper. They are not a structural design, and any stair that visibly bounces is under-built no matter what the bylaw says.",
      },
      {
        kind: "p",
        text: "Deflection is what people actually feel. Our rule of thumb for solid hardwood at a normal 900 mm stair width: keep the unsupported span under about 10 times the thickness for a stiff, dead-feeling tread. A 38 mm tread is comfortable spanning roughly 380 mm between supports; a 50 mm tread handles about 500 mm. Past that, or when a tread cantilevers off one side, thickness alone stops being the answer and the bracket design has to carry the load.",
      },
      {
        kind: "table",
        caption: "Where each thickness belongs",
        head: ["Thickness", "Typical use", "Notes"],
        rows: [
          ["2 in (51 mm)", "Side stringers, closed risers, renovation treads", "Best value; needs continuous bearing along both sides"],
          ["2-1/4 in (57 mm)", "Mid-century and older homes matching existing stock", "We keep it for renovations where 2 in looks thin against the originals"],
          ["2-1/2 in (64 mm)", "Modern closed-riser stairs, steel plate stringers", "Enough mass to read as solid without dominating the room"],
          ["3 in (76 mm)", "Mono stringer and floating treads", "The standard thickness for our centre-spine stairs"],
          ["3-1/2 to 4 in", "Statement floating stairs, wide cantilevers", "Budget for the riser and guard detailing to change with it"],
          ["5 to 6 in", "Sculptural mono stairs, thick-slab aesthetic", "Usually paired with hidden steel and a curved or tapering plan"],
        ],
      },

      { kind: "h2", text: "What thickness costs" },
      {
        kind: "p",
        text: "Thickness is not a linear multiplier, but it is close. On our current list a 36 in × 10-1/2 in white oak tread goes from $275 at 2 in, to $325 at 2-1/2 in, to $430 at 3 in. Walnut over the same three thicknesses runs $418, $494 and $654. For a 14-tread flight that is the difference between roughly $3 850 and $6 020 in white oak, before finish and installation.",
      },
      {
        kind: "p",
        text: "The jump from 2-1/2 in to 3 in is the expensive one, because it usually means bigger stock, more waste and a different nosing detail. If the stair is closed-riser and side-supported, most homeowners cannot tell 2-1/2 in from 3 in once the risers are painted and the house is furnished. If the treads float, they can, instantly.",
      },
      {
        kind: "callout",
        title: "The silhouette test",
        text: "Stand at the bottom of the stair and look up at the underside. On a floating tread, thickness is the only thing between the eye and the ceiling — 2 in looks like plywood, 3 in looks like joinery. On a closed stair, the tread edge is a 19 mm painted band and nobody is measuring.",
      },

      { kind: "h2", text: "Riser thickness has to agree" },
      {
        kind: "p",
        text: "A 3 in tread with a 3/4 in riser looks tacked on. We normally match the riser to somewhere between the tread thickness and the guard post size — 1 in to 1-1/2 in in solid stock, or a continuous plywood riser set back so the tread nose overhangs it cleanly. On open-riser stairs there is no riser at all, so the tread edge and the bracket become the whole visual, which is why we machine a consistent round-over rather than sanding by eye.",
      },

      { kind: "h2", text: "Edges, expansion and the last 2 mm" },
      {
        kind: "list",
        items: [
          "A thicker tread moves more across its width. Allow a 2–3 mm gap at each wall or stringer on a 10-1/2 in tread and never pinch it between two fixed surfaces.",
          "Finish all six faces. An unfinished underside pulls moisture unevenly and the tread cups, which is far more visible on a 3 in slab than on a 2 in board.",
          "Slot the fixing holes in steel brackets so the wood can move seasonally. Ontario humidity swings from a dry February to an August with the windows open.",
          "Keep the nosing bevel the same regardless of thickness — 6 to 14 mm, rounded, so every edge belongs to the same family.",
        ],
      },

      { kind: "h2", text: "Choosing for a real house" },
      {
        kind: "p",
        text: "For a reno with existing side stringers we usually recommend 2 in in [white oak](/treads/white-oak) or red oak and put the savings into a better finish. For a new [mono stringer stair](/stairs), 3 in is the default and 3-1/2 in is worth the step up when the flight is straight and the stringer is heavy steel. Between the two, 2-1/2 in is the sleeper: thick enough to look deliberate on a plate stringer, thin enough that the price per flight stays sane.",
      },
      {
        kind: "p",
        text: "We mill and finish in Burlington and ship treads across Ontario, so a thickness change is a cutting-list change rather than a new supplier. Send us the span between supports and the width and we will tell you which thickness we would put our name on — [quote request here](/contact).",
      },
    ],
    faqs: [
      {
        q: "Is a 2 inch stair tread strong enough?",
        a: "For a tread supported along both sides on side stringers at a normal 900–1 000 mm width, yes. On a mono stringer or a floating tread it depends on the bracket spacing and the cantilever, and we normally go to 3 in or thicker.",
      },
      {
        q: "What is the standard thickness of a hardwood stair tread?",
        a: "The common replacement tread sold in North America is 1 in (25 mm) after surfacing, because it is the code minimum. Custom treads for modern stairs are more often 2 in, 2-1/2 in or 3 in.",
      },
      {
        q: "Does a thicker tread make a stair quieter?",
        a: "Noticeably. Mass damps the drumming that thin treads transmit, especially over open risers. Thickness is not a substitute for proper fastening and isolation pads, but it helps more than most people expect.",
      },
      {
        q: "Can I mix tread thicknesses on one stair?",
        a: "Not visibly, and not safely on the same flight. Every riser must stay uniform within tolerance, so mixing thicknesses means re-cutting the stringer notches. We keep one thickness per flight.",
      },
    ],
    keywords: [
      "stair tread thickness",
      "how thick should stair treads be",
      "3 inch stair treads",
      "2.5 inch stair tread",
      "solid wood stair tread Ontario",
    ],
    related: ["stair-tread-dimensions-ontario", "white-oak-vs-walnut-stair-treads", "refinish-or-replace-staircase"],
  },

  {
    slug: "open-riser-stairs-ontario",
    title: "Open riser stairs in Ontario: what the code allows and what it costs you",
    seoTitle: "Open Riser Stairs in Ontario: Code Rules & Real Costs",
    description:
      "Open risers are legal inside an Ontario dwelling unit, but the guard openings, tread thickness and dust load all change. What renovators need to know.",
    category: "Design",
    published: "2026-09-30",
    readMinutes: 8,
    hero: {
      src: "/photos/stringers/paris.webp",
      alt: "Open riser mono stringer stair with floating wood treads",
    },
    intro:
      "Open risers are the most requested detail on the stairs we build, and the one most likely to go wrong at the drawing stage. They are legal in Ontario houses, with conditions. This is where the line sits, why the tread has to get thicker, and the downsides nobody posts about.",
    takeaways: [
      "Open risers are permitted for stairs serving one dwelling unit or a house with a secondary suite.",
      "Guards still have to stop a 100 mm sphere, and the triangular gap between treads and the guard bottom is limited to a 150 mm sphere.",
      "Wood treads jump to 38 mm minimum where the stringers are more than 750 mm apart.",
      "Expect more dust, more sound transmission and a stair that shows every scuff — plan the finish accordingly.",
    ],
    body: [
      { kind: "h2", text: "What Ontario allows" },
      {
        kind: "p",
        text: "For stairs inside a dwelling unit or a house with a secondary suite, risers may be open. The restrictions arrive through the guard rules rather than the riser rule: any opening through a required guard has to prevent the passage of a 100 mm sphere, and the triangular openings formed by the treads, risers and the bottom element of the guard are limited to a 150 mm sphere.",
      },
      {
        kind: "table",
        caption: "The numbers that govern an open riser stair",
        head: ["Rule", "Limit", "Where it bites"],
        rows: [
          ["Open risers permitted", "Dwelling units and houses with a secondary suite", "Not in common corridors or commercial stairs"],
          ["Guard openings", "100 mm sphere must not pass", "At the open side of the flight"],
          ["Tread / guard triangle", "150 mm sphere must not pass", "The gap between the tread edge and the bottom rail"],
          ["Wood tread thickness", "38 mm where stringers exceed 750 mm apart", "Mono stringers and wall-floating treads"],
          ["Headroom", "1 950 mm minimum", "Measured from the nosing line upward"],
        ],
      },
      {
        kind: "p",
        text: "That 150 mm triangle rule is the one that ruins drawings. A 100 mm gap at the tread line combined with a floating glass guard and a bottom rail placed purely for looks will often leave a triangle a child could post through. We set the bottom rail and the first tread centre to satisfy the sphere test before we send anything to the shop.",
      },

      { kind: "h2", text: "Why the tread gets thicker" },
      {
        kind: "p",
        text: "With a closed riser, the riser braces the tread and hides the edge. With open risers, the tread cantilevers between brackets with nothing behind it, and the eye sees the full edge as a thickness. That is why the code itself steps up to 38 mm when the stringers are far apart, and why we usually end up at 3 in or 3-1/2 in on a mono stringer.",
      },
      {
        kind: "p",
        text: "There is a second reason, and it is the one that shows up after a year: stiffness. An open-riser flight has no riser to tie the treads together, so the whole assembly relies on the stringer and the tread brackets. We weld a proper seat plate at every step, isolate the wood with a neoprene pad and fasten from below through slotted holes. That combination does more for the feel of the stair than another quarter inch of oak.",
      },
      {
        kind: "callout",
        title: "Where that money goes",
        text: "An open riser stair is not cheaper than a closed one. You save the riser material and the labour to fit it, and you spend more on tread thickness, bracket fabrication and the guard detail. Budget for the guard first — it is the largest variable and the one that has to pass inspection.",
      },

      { kind: "h2", text: "The day-to-day reality" },
      {
        kind: "list",
        items: [
          "Dust and crumbs drop straight through onto the floor below. On a stair to a finished basement, that is a weekly vacuum, not an annual one.",
          "Sound travels with the dust. Two-storey open stairs carry conversation and TV noise in both directions.",
          "Heat stratifies faster: an open stair is a chimney between floors, which helps in summer and hurts in January.",
          "Toddlers and small pets find open risers climbable. The 100 mm sphere rule limits a full body passing, not a determined cat.",
          "Every scuff on a tread edge is visible in profile. A harder finish and a slightly larger round-over both help.",
        ],
      },

      { kind: "h2", text: "Design choices that make it work" },
      {
        kind: "p",
        text: "The stairs that age well share a few traits: fewer, wider treads rather than many thin ones; a stringer heavy enough to look structural; a guard whose bottom line is set to the sphere rule rather than to a round number; and a species whose grain has something to say, because there is no riser to break up the field. Our [Paris](/stairs/paris) and [New York](/stairs/new-york) profiles both take open risers cleanly; the [plate stringer](/stairs/new-york) version is the easier one to get through inspection on a narrow plan.",
      },
      {
        kind: "p",
        text: "For species, white oak and walnut dominate open-riser work for good reasons: oak takes a hard finish and holds a crisp edge, walnut hides scuffs and gives the floating treads enough visual weight. Both are in stock in thicknesses from 2 in to 6 in, milled in Burlington and delivered across Ontario — start at [treads](/treads) or send us a plan.",
      },
    ],
    faqs: [
      {
        q: "Are open riser stairs legal in Ontario homes?",
        a: "Yes, for stairs serving a single dwelling unit or a house with a secondary suite. The dimensional rules — rise, run, headroom, tread thickness — still apply, and the guard has to stop a 100 mm sphere with the tread-to-guard triangle limited to 150 mm.",
      },
      {
        q: "How much gap is allowed between open risers?",
        a: "The riser opening itself is not given a single dimension, but the guard rules control it: no opening through the guard may pass a 100 mm sphere, and the triangular opening formed by treads, risers and the guard's bottom element may not pass a 150 mm sphere.",
      },
      {
        q: "Are open risers more expensive?",
        a: "Generally yes. You save on riser material and fitting, and you spend more on thicker treads, fabricated brackets and a guard that satisfies the sphere rules. On a mono stringer the tread thickness alone can add 30–50% to the tread cost.",
      },
      {
        q: "Do open riser stairs feel less safe?",
        a: "Structurally they are as safe as a closed stair if they are built properly. Visually they feel more open, which is the point — but that also means no place to hide a badly fitted tread or a flexing bracket.",
      },
    ],
    keywords: [
      "open riser stairs Ontario",
      "open riser stair code Ontario",
      "open riser stair cost",
      "floating stair treads Ontario",
    ],
    related: ["stair-tread-dimensions-ontario", "stair-railing-guide-ontario", "stair-tread-thickness-guide"],
  },
]
