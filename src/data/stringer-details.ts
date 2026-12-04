// Detailed, page-level content for individual steel stringer designs.
// Chicago content is transcribed and re-written from the Prestige Metal LCH
// product page (https://prestigemetal.com/en/steel-stringers/285-chicago.html):
// the floating (concealed) lateral stringer, its configurations, measurements,
// wall build-up and finish options.

export type StringerConfig = {
  name: string
  code: string
  note: string
  image: string
}

export type StringerDetail = {
  id: string
  /** <title> for this design's page */
  seoTitle: string
  eyebrow: string
  title: string
  lede: string
  hero: { photo: string; alt: string }
  facts: { label: string; value: string }[]
  intro: { heading: string; body: string[]; photo: string; alt: string }
  anatomy: {
    heading: string
    lede: string
    steps: { title: string; body: string }[]
    photo: string
    alt: string
  }
  gallery: { heading: string; note: string; photos: { photo: string; alt: string }[] }
  configs: { heading: string; lede: string; note: string; items: StringerConfig[] }
  specs: { heading: string; rows: { label: string; value: string }[]; wall: { heading: string; body: string; items: string[] } }
  finishes: {
    heading: string
    body: string
    /** fallback chip label under each swatch */
    tag?: string
    colors: { name: string; hex: string; tag?: string }[]
  }
  faq: { question: string; answer: string }[]
}

export const STRINGER_DETAILS: Record<string, StringerDetail> = {
  chicago: {
    id: "chicago",
    seoTitle: "Chicago — concealed floating steel stringer | Stairs4U",
    eyebrow: "LCH series · Concealed lateral stringer",
    title: "Chicago",
    lede:
      "The floating stair, built on steel you never see. The stringer bolts to the wall and runs concealed behind the tread line, so the whole flight reads as a run of suspended steps — up to 54 inches wide, on one wall.",
    hero: {
      photo: "/photos/stringers/chicago/install-1.webp",
      alt: "Chicago concealed steel stringer carrying wide floating hardwood treads",
    },
    facts: [
      { label: "Max tread width", value: "54 in" },
      { label: "Configurations", value: "5" },
      { label: "Weight per step", value: "≈28 lb" },
      { label: "Finish", value: "Primer coat" },
    ],
    intro: {
      heading: "The steel you never see",
      body: [
        "The Chicago is a lateral stringer, and a concealed one. It anchors to the wall structure rather than hanging between two rails, so the entire support sits behind the nosing line. From the room you read a clean sequence of open treads; from the side, one continuous steel spine carrying every step.",
        "Because it is wall-mounted rather than central, the tread is supported along its full width instead of down the middle. That is what lets one Chicago carry 54-inch treads — the comfortable, family-stair width a mono-stringer cannot reach without a visible spine or a second support.",
        "Nothing here is adapted from a standard kit. We take your floor-to-floor rise and run, weld the stringer to those numbers, and cut the treads to match the spacing. Steel and timber are ordered together so the nosing line, the gap between treads and the finish all agree.",
      ],
      photo: "/photos/stringers/chicago/install-2.webp",
      alt: "Floating treads on a concealed Chicago stringer beside an open stairwell",
    },
    anatomy: {
      heading: "How a stair floats",
      lede:
        "Three parts do all the work. Only one of them is ever in view — and it is the tread, not the steel.",
      steps: [
        {
          title: "The wall plate",
          body:
            "A welded steel plate anchors the stringer into the structure. It takes the full load of the flight and it is buried inside the wall, so nothing shows on the stair side.",
        },
        {
          title: "The concealed spine",
          body:
            "The primed stringer is welded to that plate and runs up the wall underneath the tread edge. It is sized so the tread overhangs it completely — the steel is always in the tread's shadow.",
        },
        {
          title: "The tread on top",
          body:
            "Treads fasten down onto the stringer's top with two screws per step. Fasteners are supplied with the stringer, and the joint disappears under the overhang.",
        },
      ],
      photo: "/photos/stringers/chicago/series.webp",
      alt: "Chicago stringer assembly showing the welded wall plate and concealed spine",
    },
    gallery: {
      heading: "The stringer, stripped back",
      note: "Primed steel, welded wall plate, no visible support. Every view below is the same profile.",
      photos: [
        { photo: "/photos/stringers/chicago/profile-1.webp", alt: "Chicago steel stringer, profile view" },
        { photo: "/photos/stringers/chicago/profile-2.webp", alt: "Chicago steel stringer, wall plate detail" },
        { photo: "/photos/stringers/chicago/profile-3.webp", alt: "Chicago steel stringer, tread fixing detail" },
        { photo: "/photos/stringers/chicago/profile-4.webp", alt: "Chicago steel stringer, full length view" },
      ],
    },
    configs: {
      heading: "Five ways to turn",
      lede:
        "The Chicago is a family of shapes, not one fixed flight. Straight runs, landings and winders all use the same concealed stringer — the geometry changes, the detail behind the tread does not.",
      note:
        "Runs under 9 in, 9–10 in and 10–11 in are all available with no maximum number of treads. Landings, two-winders and three-winders are supported on every length.",
      items: [
        {
          name: "Straight flight",
          code: "LCH · DR",
          note: "One straight run between floors. The purest read of the floating effect — and the fastest to fabricate.",
          image: "/photos/stringers/chicago/cfg-straight.webp",
        },
        {
          name: "180° switchback with landing",
          code: "LCH · P180",
          note: "Up to a half-landing, then straight back over itself. The most compact footprint for a full storey.",
          image: "/photos/stringers/chicago/cfg-180.webp",
        },
        {
          name: "90° turn with winders",
          code: "LCH · P090 · G",
          note: "A quarter turn taken in winders rather than a landing, so the stair never stalls on a flat platform.",
          image: "/photos/stringers/chicago/cfg-90-winders.webp",
        },
        {
          name: "90° turn with landing",
          code: "LCH · D",
          note: "A quarter turn with a square landing. The easiest version to detail, build and inspect.",
          image: "/photos/stringers/chicago/cfg-90-landing.webp",
        },
        {
          name: "Double 90° with winders",
          code: "LCH · P090 · G ×2",
          note: "Two quarter turns, both taken in winders — for a tight shaft, or a stair that returns on itself twice.",
          image: "/photos/stringers/chicago/cfg-double-90.webp",
        },
      ],
    },
    specs: {
      heading: "Measurements",
      rows: [
        { label: "Reference", value: "LCH — Chicago" },
        { label: "Profile", value: "Concealed lateral stringer" },
        { label: "Maximum tread width", value: "54 in" },
        { label: "Estimated weight per step", value: "28 lb" },
        { label: "Estimated weight per wall plate", value: "100 lb / 5 treads" },
        { label: "Treads per stringer", value: "No maximum" },
        { label: "Run depths supported", value: "Under 9 in · 9–10 in · 10–11 in" },
        { label: "Finishes", value: "Primer coat only" },
        { label: "Fixings", value: "Fasteners included" },
        { label: "Code", value: "Conforms to the National Building Code" },
      ],
      wall: {
        heading: "What the wall has to be",
        body:
          "A concealed stringer is only as stiff as the wall it hangs on. The Chicago is designed for a reinforced section — not for a finished drywall face — and that section is structural.",
        items: [
          "Solid 2×6 studs, full length of the flight",
          "3/4 in plywood over the studs, screwed and glued on each side",
          "No furred, floating or furring-strip partitions",
          "We check your wall build-up from the drawings before anything is cut",
        ],
      },
    },
    finishes: {
      heading: "Primed in four colours",
      body:
        "The Chicago ships with a primer coat, so the steel arrives sealed rather than raw. Choose black, white, grey or brown and take it straight to a painted finish — or have us top-coat it to your colour before it leaves the shop.",
      colors: [
        { name: "Black", hex: "#1b1c1f" },
        { name: "White", hex: "#f0eeea" },
        { name: "Grey", hex: "#8d8f92" },
        { name: "Brown", hex: "#5b4635" },
      ],
    },
    faq: [
      {
        question: "Will a floating stair feel solid underfoot?",
        answer:
          "Yes. The treads are carried on a steel stringer bolted into the structure, not on a bracket, so the tread itself does not flex. Any movement you would feel comes from the wall — which is why the reinforced 2×6 and plywood section is a requirement, and why we confirm your wall build-up before we quote.",
      },
      {
        question: "How wide can the treads be?",
        answer:
          "Up to 54 inches on a single wall-mounted stringer. Beyond that we add a second stringer or move to a central spine, because a single concealed stringer stops being the economical answer for the span.",
      },
      {
        question: "Does it meet code?",
        answer:
          "The profile conforms to the National Building Code. Rise, going, nosing, guard height and headroom are checked against the code that applies where you are building, and that check happens before fabrication — not after installation.",
      },
      {
        question: "Can I have winders or a landing?",
        answer:
          "Both, on any length. Straight runs, 180° landings, two-winders and three-winders all use the same concealed stringer, and there is no maximum number of treads at run depths under 9 inches, 9–10 inches or 10–11 inches.",
      },
      {
        question: "Which treads work on it?",
        answer:
          "Any solid-wood tread from our shop — 2 in to 6 in thick, in fifteen species, cut to the stringer's spacing. Ordering the steel and the timber together is what keeps the nosing line consistent and the species matching across the flight.",
      },
      {
        question: "How long does it take?",
        answer:
          "The stringer is fabricated to your rise and run after the site measure or approved drawings, then the treads are cut to it and finished. That order matters, so we confirm the date with the quote rather than at the end.",
      },
    ],
  },
  "new-york": {
    id: "new-york",
    seoTitle: "New York — central steel stringer with recessed treads | Stairs4U",
    eyebrow: "LNY series · Central stringer · Recessed treads",
    title: "New York",
    lede:
      "One steel spine down the centre of the stair, with every tread set down into it. No tread plate, no bracket, no screw head on the stair side, so from the room you see a run of floating boards over a single flush line of steel.",
    hero: {
      photo: "/gl-77.webp",
      alt: "Glass rail and lit oak treads on a central steel mono stringer",
    },
    facts: [
      { label: "Max tread width", value: "54 in" },
      { label: "Weight per step", value: "≈24 lb" },
      { label: "Treads per stringer", value: "Up to 17" },
      { label: "Finishes", value: "8 powder coats" },
    ],
    intro: {
      heading: "The tread sits inside the steel",
      body: [
        "The New York is a central mono stringer: one spine under the middle of each tread, carrying both edges of it, so the stair needs nothing at either side. What separates it from the rest of our central profiles is the joint. The tread does not sit on top of the stringer — it is recessed down over it, so the top of the steel finishes flush with the top of the tread.",
        "That is why the New York is the quietest of the mono stringers. There is no visible tread plate and no exposed fixing: the screws come up from underneath, inside the recess, and the joint closes itself. From across the room the steel becomes one uninterrupted line with the treads floating on it.",
        "Because the tread is captured rather than bolted flat on top, it has to be cut to the stringer and not just to the spacing. We notch your treads to the profile in our shop, in the same species and thickness as the rest of the flight, so the steel and the timber arrive as one assembly rather than two parts to reconcile on site.",
      ],
      photo: "/photos/stringers/new-york/install-2.webp",
      alt: "Floating stair on a New York recessed-tread central stringer",
    },
    anatomy: {
      heading: "Three parts, one flush line",
      lede:
        "The spine carries the stair, the recess hides the joint, and a thin plate closes the riser. Only the tread and that plate are ever in view.",
      steps: [
        {
          title: "The spine",
          body:
            "A single powder-coated steel stringer, cut and welded to your rise and run, running under the middle of every tread. Because the load is taken dead centre, the tread is carried symmetrically and neither edge needs a support.",
        },
        {
          title: "The recess",
          body:
            "The top of the stringer sets into a recess cut in the underside of the tread. The tread drops down over it, its top face finishing flush with the steel, and the fasteners go up from underneath, so from the tread side the joint is invisible.",
        },
        {
          title: "The riser plate",
          body:
            "A 1/16 in steel plate fixes to the front of each riser. It stiffens the tread edge, closes the gap between steps and gives the flight its shadow line. It is the only other steel you see.",
        },
      ],
      photo: "/photos/stringers/new-york/series.webp",
      alt: "New York steel stringer profile showing the recessed tread seat and riser plate",
    },
    gallery: {
      heading: "The stringer, stripped back",
      note:
        "Powder-coated steel, concealed fasteners, no visible tread plate. Four views of the same profile.",
      photos: [
        { photo: "/photos/stringers/new-york/profile-1.webp", alt: "New York steel stringer, full profile" },
        { photo: "/photos/stringers/new-york/profile-2.webp", alt: "New York stringer, tread recess detail" },
        { photo: "/photos/stringers/new-york/profile-3.webp", alt: "New York stringer, riser plate fixing" },
        { photo: "/photos/stringers/new-york/profile-4.webp", alt: "New York stringer, base connection" },
      ],
    },
    configs: {
      heading: "Five ways to build it",
      lede:
        "Straight runs, landings and winders all run on the same recessed-tread stringer. The plan changes shape; the joint under the tread does not.",
      note:
        "Plan for 17 treads per stringer at run depths under 9 in, and 16 at 9–10 in or 10–11 in. A landing may need a bolted connection between sections.",
      items: [
        {
          name: "Straight flight",
          code: "LNY · DR",
          note:
            "One straight run between floors. The clearest way to see the recessed joint, and the version we build most.",
          image: "/photos/stringers/new-york/cfg-straight.webp",
        },
        {
          name: "180° switchback with landing",
          code: "LNY · P180",
          note:
            "Up to a half-landing and straight back over itself. Compact, and the easiest of the five layouts to detail and inspect.",
          image: "/photos/stringers/new-york/cfg-180-landing.webp",
        },
        {
          name: "90° turn in winders",
          code: "LNY · P090 · G",
          note:
            "A quarter turn taken in winders, so the stair keeps climbing instead of stalling on a flat platform.",
          image: "/photos/stringers/new-york/cfg-90-winders.webp",
        },
        {
          name: "Two-winder turn",
          code: "LNY · 2MA",
          note:
            "Two winders do the work of a landing where a platform will not fit — the tightest turn in the range.",
          image: "/photos/stringers/new-york/cfg-2winders.webp",
        },
        {
          name: "Three-winder turn",
          code: "LNY · 3MA",
          note:
            "The gentlest of the winder turns: three steps carry the change of direction without a flat landing.",
          image: "/photos/stringers/new-york/cfg-3winders.webp",
        },
      ],
    },
    specs: {
      heading: "Measurements",
      rows: [
        { label: "Reference", value: "LNY — New York" },
        { label: "Profile", value: "Central stringer · recessed treads" },
        { label: "Maximum tread width", value: "54 in" },
        { label: "Tread thickness", value: "2 – 4 in" },
        { label: "Estimated weight per step", value: "24 lb" },
        { label: "Treads per stringer", value: "17 at < 9 in · 16 at 9–11 in" },
        { label: "Tread plate", value: "None visible" },
        { label: "Riser plate", value: "1/16 in, fixed to the riser front" },
        { label: "Finish", value: "Baked powder coat, 8 colours" },
        { label: "Fixings", value: "Fasteners included" },
        { label: "Code", value: "Conforms to the National Building Code" },
      ],
      wall: {
        heading: "What it has to land on",
        body:
          "A central stringer carries the entire stair on one line, so both ends have to reach structure. Reinforcement is required at all times — the stringer is never fixed to a finished floor, a subfloor edge or drywall on its own.",
        items: [
          "Structural bearing at the foot — joist, header, or set down into the slab",
          "A header or blocking at the top landing sized for the full flight load",
          "Mechanical connections to landings and corner steps; bolted where the plan needs it",
          "Guards and railings fixed to the stair or the structure — never to the treads alone",
        ],
      },
    },
    finishes: {
      heading: "Eight baked powder coats",
      body:
        "The New York arrives in a high-temperature baked powder coating, so the steel is sealed and colour-fast rather than primed for a painter. Two metallics and six matte urban tones, from chalk white to carbon black. Ask for swatches if you are matching a floor or a railing, or send us a colour and we will confirm the nearest.",
      tag: "Powder coat",
      colors: [
        { name: "Metallic Carbon", hex: "#3b3e43", tag: "Metallic" },
        { name: "Metallic Chestnut", hex: "#5b4133", tag: "Metallic" },
        { name: "Pewter", hex: "#8e9297", tag: "Matte" },
        { name: "Urban Grey", hex: "#7c7f83", tag: "Matte" },
        { name: "Urban Carbon", hex: "#3c3e42", tag: "Matte" },
        { name: "Urban Chestnut", hex: "#6b4c39", tag: "Matte" },
        { name: "Urban Black", hex: "#1a1b1d", tag: "Matte" },
        { name: "Urban White", hex: "#eeede8", tag: "Matte" },
      ],
    },
    faq: [
      {
        question: "How is this different from the Paris or the Seattle?",
        answer:
          "All three are central stringers, so at a glance they look alike. The Paris is a slim spine the treads sit down onto; the Seattle and the Kansas carry the tread on top of, or through, a heavier spine. The New York is the one where the tread is recessed into the steel, so the top of the stringer finishes flush with the tread. If you want the joint to disappear, this is the profile.",
      },
      {
        question: "Will the treads creak or feel loose?",
        answer:
          "The tread is captured in a recess rather than bolted flat onto a plate, so it cannot rock on the steel, and the screws drive up from underneath into solid timber. What you could feel is movement at the ends of the flight — which is why we confirm the bearing at the foot and the header at the top before anything is cut.",
      },
      {
        question: "How wide can the treads be?",
        answer:
          "54 inches on a single central stringer, in 2 to 4 inch thickness. Past that we would move the stair to a wall-mounted profile such as the Chicago, because one centre spine stops spanning comfortably and starts needing a second support.",
      },
      {
        question: "Can I have winders or a landing?",
        answer:
          "Both. Landings, two-winder and three-winder turns use the same recessed-tread stringer. Plan on 17 treads per stringer where the run is under 9 inches and 16 above that; where a landing splits the flight, the sections are bolted and that connection appears in the quote.",
      },
      {
        question: "Does it meet code?",
        answer:
          "The profile conforms to the National Building Code. We measure your rise, run, nosing, guard height and headroom against the code your municipality enforces while the steel is still on paper, so a failed inspection is never how you find out.",
      },
      {
        question: "Which treads should go on it?",
        answer:
          "Any solid timber we stock, 2 to 4 inches thick, in fifteen species. Because the tread is notched into the stringer, the treads and the steel are made as one job — order them together and the recess, the spacing, the nosing line and the finish all agree.",
      },
    ],
  },
}

export type DesignConfigurations = {
  id: string
  title: string
  heading: string
  lede: string
  note: string
  items: StringerConfig[]
}

/** Layout diagrams shown on the portfolio, under the design profiles. */
export const DESIGN_CONFIGURATIONS: DesignConfigurations[] = [
  {
    id: "new-york",
    title: STRINGER_DETAILS["new-york"].title,
    ...STRINGER_DETAILS["new-york"].configs,
  },
  {
    id: "chicago",
    title: STRINGER_DETAILS.chicago.title,
    ...STRINGER_DETAILS.chicago.configs,
  },
  {
    id: "seattle",
    title: "Seattle",
    heading: "Five ways to turn",
    lede:
      "One heavy spine, with straight runs, landings and winders on the same stringer. The plan changes; the joint under the tread does not.",
    note:
      "16 treads per stringer where the run is under 9 in, and 15 at 9–10 in. A landing may need a bolted connection between sections.",
    items: [
      {
        name: "Straight flight",
        code: "LSE · DR",
        note: "One straight run between floors. The clearest read of the Seattle spine, and the version we build most.",
        image: "/photos/stringers/seattle/cfg-straight.webp",
      },
      {
        name: "180° switchback with landing",
        code: "LSE · P180",
        note: "Up to a half-landing and straight back over itself. The two sections meet with a bolted connection.",
        image: "/photos/stringers/seattle/cfg-180.webp",
      },
      {
        name: "90° turn with landing",
        code: "LSE · P90",
        note: "A quarter turn on a square landing, with a run of treads on either side.",
        image: "/photos/stringers/seattle/cfg-90.webp",
      },
      {
        name: "Two-winder turn",
        code: "LSE · 2MA",
        note: "Two winders do the work of a landing where a platform will not fit.",
        image: "/photos/stringers/seattle/cfg-2winders.webp",
      },
      {
        name: "Three-winder turn",
        code: "LSE · 3MA",
        note: "Three wedge treads carry the change of direction, then the flight continues straight.",
        image: "/photos/stringers/seattle/cfg-3winders.webp",
      },
    ],
  },
]
