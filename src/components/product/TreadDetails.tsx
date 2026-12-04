import { Ruler, Scissors, Stack, Truck } from "@phosphor-icons/react"
import {
  LENGTHS,
  THICKNESSES,
  WIDTHS,
  finishLabel,
  leadTime,
  styleLabel,
  thicknessLabel,
  widthLabel,
  type Species,
  type TreadConfig,
} from "../../data/catalog"
import { useMoney } from "../../lib/region"
import { Accordion } from "../ui/Accordion"
import { PrimaryButton, SecondaryLink } from "../ui/Buttons"

const eyebrow = "text-xs font-semibold uppercase tracking-[0.16em] text-brass"

/**
 * Long-form "why this tread" block under the buy panel.
 *
 * The tread is glue-laminated as a sandwich (solid face / glued strip core / solid
 * face), so the copy leads with the two things that actually sell it: it stays flat,
 * and every face is finished — including the underside you see on a floating stair.
 */
export const TreadDetails = ({
  species,
  config,
  price,
  onAdd,
}: {
  species: Species
  config: TreadConfig
  price: number
  onAdd: () => void
}) => {
  const money = useMoney()
  const face = `linear-gradient(92deg, ${species.base} 0%, ${species.grain} 52%, ${species.base} 100%)`
  const core = `repeating-linear-gradient(90deg, ${species.base} 0 12px, ${species.grain} 12px 14px)`

  const values = [
    {
      icon: Stack,
      title: "Balanced three-layer build",
      body: `A solid ${species.name} face top and bottom over a glued strip core. The faces pull against each other, so the panel resists cupping instead of fighting it.`,
    },
    {
      icon: Ruler,
      title: "Nosed, then hand-sanded",
      body: "A 1/8 in round-over on the nose, every face and edge sanded by hand, and the underside finished too — it is the face you look at from below.",
    },
    {
      icon: Scissors,
      title: "Cut to your opening",
      body: "36 in to 60 in long, 10-1/2 in to 12-1/2 in deep, 2 in to 6 in thick. We cut and nose to the size you send us, not a stock size.",
    },
    {
      icon: Truck,
      title: "Two to three weeks",
      body: "About 2 weeks unfinished, about 3 weeks stained to match. Crating and freight quoted with your order, no surprises at the dock.",
    },
  ]

  const steps = [
    {
      title: "Mill and match",
      body: `Boards are graded and colour-matched for the ${species.name} face, then milled flat. Core strips are kiln-dried to interior moisture, so nothing moves after the tread is in your stair.`,
    },
    {
      title: "Glue the sandwich",
      body: "Face, core, face. The stack is clamped flat while the glue cures — pressure and a tight joint are what keep a long tread from twisting, and the cured glue line is stronger than the wood around it.",
    },
    {
      title: "Nose, caliper, sand",
      body: "Ripped to width, the nose rounded over, checked against a caliper, then sanded through the grits on all six sides. The core never shows.",
    },
    {
      title: "Finish or wrap",
      body: "Left raw for your own finisher, or stained to match your floor. Then wrapped, crated and booked in with a freight partner.",
    },
  ]

  const specs: Array<[string, string]> = [
    ["Wood", species.name],
    ["Build", "Three-layer glue-laminated sandwich"],
    ["Thickness", `${thicknessLabel(config.thickness)} (${THICKNESSES.map((item) => item.label).join(", ")})`],
    ["Lengths", `${LENGTHS.map((item) => `${item} in`).join(", ")}`],
    ["Widths", WIDTHS.map((item) => item.label).join(", ")],
    ["Style", styleLabel(config.style)],
    ["Finish", config.finish === "unfinished" ? "Unfinished — ready to sand and coat" : "Stained to match your sample"],
    ["Nosing", "1/8 in round-over, both long edges on request"],
    ["Lead time", leadTime(config.finish)],
  ]

  const faqs = [
    {
      question: "What does sandwich-glued mean?",
      answer: `Three layers, one glue-up: a solid ${species.name} face on top, a core of glued edge-grain strips in the middle, and a second solid face underneath. The layers are clamped flat while the adhesive cures. It is not a hollow box and not a veneered panel — the wear surface is solid wood, and the core does the work of holding the tread flat.`,
    },
    {
      question: "Will a thick tread cup or twist?",
      answer:
        "A balanced sandwich is far more stable than a single slab of the same thickness, because the top and bottom faces move together instead of one side pulling the other. Keep the stair in normal indoor conditions — roughly 35–55% relative humidity — and it will stay flat. Wide temperature swings and a dry construction site are what move any wood.",
    },
    {
      question: "Can I trim it on site?",
      answer:
        "Length, yes — up to about an inch, as long as you keep the nosing intact and re-seal the cut end. Don't rip the width down: that exposes the core. Send us the finished opening when you order and we'll cut and nose it before it ships.",
    },
    {
      question: "How should it be finished?",
      answer:
        `Sanded to 150–180 grit before coating. A hardwax oil gives the most natural ${species.name} look; a satin water-based poly is the tougher choice for a busy stair. Seal the end grain and the underside too — on a floating stair, people see it. Always test on an offcut first.`,
    },
    {
      question: "Lead time, freight and samples",
      answer: `${leadTime(config.finish)} We can send a ${species.name} sample before you commit, and we'll quote freight against your delivery postcode — treads ship crated, not boxed.`,
    },
  ]

  return (
    <section className="bg-canvas pb-20 md:pb-28">
      <div className="border-t border-line pt-12 md:pt-16">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <p className={eyebrow}>Why this tread</p>
            <h2 className="mt-3 max-w-[24ch] text-3xl sm:text-4xl">Solid where you walk. Stable where it counts.</h2>
            <p className="mt-4 max-w-[52ch] leading-relaxed text-muted">
              Every Stairs4U tread is glue-laminated as a sandwich: a solid {species.name} face top and bottom, a glued
              strip core in the middle. It is why a {thicknessLabel(config.thickness)} tread can span an open stair and
              still sit dead flat years later — and why it feels as solid underfoot as it looks.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted">
              <span className="inline-flex items-center gap-2">
                <span className="size-1.5 rounded-full bg-brass" aria-hidden="true" />
                Solid wood face, not a veneer
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="size-1.5 rounded-full bg-brass" aria-hidden="true" />
                Finished on every face
              </span>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="grid gap-px overflow-hidden rounded-[var(--radius-card)] bg-line sm:grid-cols-2">
              {values.map(({ icon: Icon, title, body }) => (
                <div key={title} className="bg-elev p-5">
                  <Icon size={20} weight="light" aria-hidden="true" className="text-brass" />
                  <h3 className="mt-3 font-display text-base font-semibold tracking-[-0.01em]">{title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">{body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ---------------------------- How it's built --------------------------- */}
        <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <p className={eyebrow}>The build</p>
            <h2 className="mt-3 text-2xl sm:text-3xl">Inside the sandwich</h2>

            <figure className="mt-6 rounded-[var(--radius-card)] border border-line bg-elev p-5">
              <div className="flex items-stretch gap-4">
                <div className="min-w-0 flex-1">
                  <div className="h-7 rounded-t-[3px]" style={{ background: face }} />
                  <div className="h-px bg-brass/70" />
                  <div className="h-24" style={{ background: core }} />
                  <div className="h-px bg-brass/70" />
                  <div className="h-7 rounded-b-[3px]" style={{ background: face }} />
                </div>
                <div className="flex w-10 shrink-0 flex-col items-center justify-between border-l border-dashed border-line pl-3 text-[11px] text-muted">
                  <span aria-hidden="true">—</span>
                  <span className="font-semibold text-ink">{thicknessLabel(config.thickness)}</span>
                  <span aria-hidden="true">—</span>
                </div>
              </div>

              <dl className="mt-5 grid gap-2.5 text-sm">
                {[
                  ["01", "Wear face", `Solid ${species.name}, grain running the length of the tread`],
                  ["02", "Core", "Edge-glued strips set on edge — no voids, no honeycomb"],
                  ["03", "Balance face", "Same species underneath, so the panel pulls against itself"],
                ].map(([index, term, detail]) => (
                  <div key={term} className="grid grid-cols-[1.5rem_1fr] gap-3">
                    <dt className="font-display text-xs font-semibold text-brass tabular-nums">{index}</dt>
                    <dd className="text-muted">
                      <span className="font-medium text-ink">{term}.</span> {detail}
                    </dd>
                  </div>
                ))}
              </dl>
              <figcaption className="mt-4 border-t border-line pt-3 text-xs text-muted">
                Glue lines are clamped under pressure, so the bond ends up stronger than the wood either side of it.
              </figcaption>
            </figure>
          </div>

          <div className="lg:col-span-7">
            <p className={eyebrow}>Shop process</p>
            <h2 className="mt-3 text-2xl sm:text-3xl">Four passes before it ships</h2>
            <ol className="mt-6">
              {steps.map((step, index) => (
                <li key={step.title} className="grid grid-cols-[2.5rem_1fr] gap-4 border-b border-line py-5 first:border-t">
                  <span className="font-display text-sm font-semibold text-brass tabular-nums">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-semibold tracking-[-0.01em]">{step.title}</h3>
                    <p className="mt-1 max-w-[56ch] text-sm leading-relaxed text-muted">{step.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* ------------------------------- Spec + CTA ---------------------------- */}
        <div className="mt-14 grid gap-px overflow-hidden rounded-[var(--radius-card)] border border-line bg-line lg:grid-cols-12">
          <div className="bg-elev p-6 lg:col-span-7 lg:p-8">
            <h2 className="font-display text-lg font-semibold tracking-[-0.01em]">Specification</h2>
            <dl className="mt-4 grid gap-x-8 gap-y-3 text-sm sm:grid-cols-[9rem_1fr]">
              {specs.map(([term, detail]) => (
                <div key={term} className="grid sm:col-span-2 sm:grid-cols-subgrid">
                  <dt className="text-muted">{term}</dt>
                  <dd className="font-medium text-ink">{detail}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="flex flex-col justify-between gap-6 bg-elev p-6 lg:col-span-5 lg:p-8">
            <div>
              <p className={eyebrow}>Your build</p>
              <p className="mt-2 font-display text-2xl font-semibold tracking-[-0.02em]">
                {thicknessLabel(config.thickness)} {species.name}
              </p>
              <p className="mt-1 text-sm text-muted">
                {config.length} in long · {widthLabel(config.width)} wide · {styleLabel(config.style)} ·{" "}
                {finishLabel(config.finish)}
              </p>
              <p className="mt-4 font-display text-3xl font-semibold tracking-[-0.03em] tabular-nums">
                {money(price)}
              </p>
              <p className="mt-1 text-sm text-muted">{leadTime(config.finish)}</p>
            </div>
            <div className="grid gap-3">
              <PrimaryButton onClick={onAdd} className="w-full justify-between">
                <span>Add to cart · {money(price)}</span>
              </PrimaryButton>
              <SecondaryLink to="/contact" className="w-full justify-between">
                Ask about a custom run
              </SecondaryLink>
            </div>
          </div>
        </div>

        {/* -------------------------------- FAQ ---------------------------------- */}
        <div className="mt-14 max-w-3xl">
          <p className={eyebrow}>Good to know</p>
          <h2 className="mb-4 mt-3 text-2xl sm:text-3xl">Questions we get before ordering</h2>
          <Accordion items={faqs} />
        </div>
      </div>
    </section>
  )
}
