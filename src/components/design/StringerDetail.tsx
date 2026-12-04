import { ArrowUpRight, Check } from "@phosphor-icons/react"
import { Link } from "react-router"
import type { StringerDetail as Detail } from "../../data/stringer-details"
import { cn } from "../../lib/cn"
import { Container } from "../layout/Container"
import { Accordion } from "../ui/Accordion"
import { PrimaryLink, SecondaryLink, focusRing } from "../ui/Buttons"
import { Reveal } from "../ui/Reveal"

/** Relative luminance, so a light powder coat keeps dark type and a dark one keeps white. */
const swatchIsLight = (hex: string) => {
  const value = hex.replace("#", "")
  const channel = (start: number) => parseInt(value.slice(start, start + 2), 16) / 255
  const r = channel(0)
  const g = channel(2)
  const b = channel(4)
  return 0.2126 * r + 0.7152 * g + 0.0722 * b > 0.62
}

/**
 * Eight finishes do not sit in two equal columns. The two metallics take the
 * tall tiles; the six matte colours pack around them and into the row below.
 */
const MASONRY_SPANS = [
  "col-span-3 row-span-2 lg:col-span-5",
  "col-span-3 row-span-2 lg:col-span-4",
  "col-span-2 lg:col-span-3",
  "col-span-2 lg:col-span-3",
  "col-span-2 lg:col-span-3",
  "col-span-2 lg:col-span-3",
  "col-span-2 lg:col-span-3",
  "col-span-2 lg:col-span-3",
]

const FinishGrid = ({
  colors,
  fallbackTag,
}: {
  colors: { name: string; hex: string; tag?: string }[]
  fallbackTag: string
}) => {
  if (colors.length < 8) {
    return (
      <ul className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
        {colors.map((color) => (
          <li key={color.name}>
            <div
              className="aspect-square w-full rounded-[var(--radius-card)] border border-line"
              style={{ backgroundColor: color.hex }}
            />
            <p className="mt-2.5 text-sm font-medium text-ink">{color.name}</p>
            <p className="text-xs text-muted">{color.tag ?? fallbackTag}</p>
          </li>
        ))}
      </ul>
    )
  }

  return (
    <ul className="mt-10 grid grid-cols-6 auto-rows-[118px] gap-3 sm:auto-rows-[140px] lg:grid-cols-12 lg:auto-rows-[168px]">
      {colors.map((color, index) => {
        const light = swatchIsLight(color.hex)
        return (
          <li key={color.name} className={cn("min-h-0", MASONRY_SPANS[index] ?? "col-span-2 lg:col-span-3")}>
            <div
              className="relative h-full overflow-hidden rounded-[var(--radius-card)] border border-line"
              style={{ backgroundColor: color.hex }}
            >
              <div
                className={cn(
                  "absolute inset-x-0 bottom-0 px-3.5 py-3",
                  light ? "text-[#171717]" : "bg-gradient-to-t from-black/50 to-transparent text-white",
                )}
              >
                <p className={cn("text-sm font-semibold tracking-tight", index < 2 && "text-base sm:text-lg")}>
                  {color.name}
                </p>
                <p className={cn("text-[11px] font-semibold uppercase tracking-[0.14em]", light ? "text-[#171717]/70" : "text-white/75")}>
                  {color.tag ?? fallbackTag}
                </p>
              </div>
            </div>
          </li>
        )
      })}
    </ul>
  )
}

const SectionHead = ({
  index,
  kicker,
  title,
  lede,
  tone = "light",
}: {
  index: string
  kicker: string
  title: string
  lede?: string
  tone?: "light" | "dark"
}) => (
  <div className="max-w-[46ch]">
    <p
      className={cn(
        "flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.16em]",
        tone === "dark" ? "text-[#e6c98f]" : "text-brass",
      )}
    >
      <span className="tabular-nums" aria-hidden="true">
        {index}
      </span>
      <span
        aria-hidden="true"
        className={cn("h-px w-8", tone === "dark" ? "bg-white/30" : "bg-line")}
      />
      <span>{kicker}</span>
    </p>
    <h2 className={cn("mt-4 text-3xl sm:text-4xl md:text-[2.6rem]", tone === "dark" && "text-white")}>{title}</h2>
    {lede && (
      <p className={cn("mt-4 leading-relaxed", tone === "dark" ? "text-white/70" : "text-muted")}>{lede}</p>
    )}
  </div>
)

export const StringerDetail = ({ detail }: { detail: Detail }) => (
  <article>
    {/* ---------------------------------- Hero --------------------------------- */}
    <section className="bg-canvas pt-[calc(8rem+env(safe-area-inset-top,0px))]">
      <Container>
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-2 text-sm text-muted">
            <li>
              <Link to="/stairs" className={cn("rounded hover:text-ink", focusRing)}>
                Stairs
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li className="text-ink" aria-current="page">
              {detail.title}
            </li>
          </ol>
        </nav>

        <div className="mt-4 grid items-center gap-8 pb-10 lg:grid-cols-12 lg:gap-12 lg:pb-14">
          {/* Photo first on small screens — it sells the design better than a paragraph. */}
          <div className="order-first lg:order-last lg:col-span-6 xl:col-span-7">
            <div className="relative overflow-hidden rounded-[var(--radius-card)] border border-line bg-elev">
              <img
                src={detail.hero.photo}
                alt={detail.hero.alt}
                width={1200}
                height={1200}
                fetchPriority="high"
                decoding="async"
                className="aspect-square w-full object-cover"
              />
              <span className="pointer-events-none absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full bg-white/92 px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#171717] shadow-[0_2px_10px_rgba(20,22,26,0.12)] backdrop-blur-sm">
                <span className="size-1.5 rounded-full bg-brass" aria-hidden="true" />
                Floating stair
              </span>
            </div>
          </div>

          <div className="lg:col-span-6 xl:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brass">{detail.eyebrow}</p>
            <h1 className="mt-4">
              {detail.title}
            </h1>
            <p className="mt-5 max-w-[46ch] text-base leading-relaxed text-muted md:text-lg">{detail.lede}</p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <PrimaryLink to="/contact" className="w-full justify-between sm:w-auto">
                Request a quote
              </PrimaryLink>
              <SecondaryLink to="#configurations" className="w-full justify-center sm:w-auto">
                See the five layouts
              </SecondaryLink>
            </div>

            <p className="mt-6 text-sm leading-relaxed text-muted">
              Fabricated to your rise and run. Treads cut to the stringer in any of our species.
            </p>
          </div>
        </div>
      </Container>

      {/* ------------------------------- Fact strip ------------------------------ */}
      <div className="border-y border-line bg-elev">
        <Container>
          <dl className="grid grid-cols-2 gap-x-6 gap-y-6 py-7 sm:grid-cols-4">
            {detail.facts.map((fact) => (
              <div key={fact.label}>
                <dt className="text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-muted">
                  {fact.label}
                </dt>
                <dd className="mt-1.5 font-display text-lg font-semibold tracking-[-0.02em] text-ink tabular-nums">
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>
        </Container>
      </div>
    </section>

    {/* ---------------------------------- Intro -------------------------------- */}
    <section className="store-section">
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-6">
            <SectionHead index="01" kicker="The design" title={detail.intro.heading} />
            <div className="mt-6 grid gap-4">
              {detail.intro.body.map((paragraph) => (
                <p key={paragraph.slice(0, 24)} className="max-w-[56ch] leading-relaxed text-muted">
                  {paragraph}
                </p>
              ))}
            </div>
          </Reveal>
          <Reveal className="lg:col-span-5 lg:col-start-8" delay={0.08}>
            <img
              src={detail.intro.photo}
              alt={detail.intro.alt}
              width={1200}
              height={1200}
              loading="lazy"
              className="aspect-[4/5] w-full rounded-[var(--radius-card)] border border-line object-cover"
            />
          </Reveal>
        </div>
      </Container>
    </section>

    {/* --------------------------------- Anatomy ------------------------------- */}
    <section className="store-section">
      <Container>
        <SectionHead
          index="02"
          kicker="How it works"
          title={detail.anatomy.heading}
          lede={detail.anatomy.lede}
        />
        <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-6">
            <ol className="grid gap-0">
              {detail.anatomy.steps.map((step, index) => (
                <li key={step.title} className="grid gap-3 border-t border-line py-6 first:border-t-0 first:pt-0 sm:grid-cols-[3rem_minmax(0,1fr)]">
                  <span
                    aria-hidden="true"
                    className="font-display text-sm font-semibold text-brass tabular-nums"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="text-xl">{step.title}</h3>
                    <p className="mt-2 max-w-[48ch] text-sm leading-relaxed text-muted">{step.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>
          <Reveal className="lg:col-span-6" delay={0.08}>
            <div className="overflow-hidden rounded-[var(--radius-card)] border border-line bg-elev">
              <img
                src={detail.anatomy.photo}
                alt={detail.anatomy.alt}
                width={1000}
                height={1000}
                loading="lazy"
                className="aspect-square w-full object-contain p-4"
              />
            </div>
          </Reveal>
        </div>

        {/* ------------------------------- Small gallery ------------------------------ */}
        <div className="mt-14 border-t border-line pt-10">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h3 className="text-2xl">{detail.gallery.heading}</h3>
            <p className="max-w-[42ch] text-sm leading-relaxed text-muted">{detail.gallery.note}</p>
          </div>
          <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {detail.gallery.photos.map((photo) => (
              <img
                key={photo.photo}
                src={photo.photo}
                alt={photo.alt}
                width={900}
                height={900}
                loading="lazy"
                decoding="async"
                className="aspect-square w-full rounded-[10px] border border-line bg-elev object-cover"
              />
            ))}
          </div>
        </div>
      </Container>
    </section>

    {/* ------------------------------ Configurations --------------------------- */}
    <section id="configurations" className="scroll-mt-28 border-y border-line bg-warm py-[clamp(4rem,7vw,6.5rem)]">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHead index="03" kicker="Configurations" title={detail.configs.heading} lede={detail.configs.lede} />
          <p className="max-w-[34ch] rounded-[10px] border border-line bg-elev px-4 py-3 text-sm leading-relaxed text-muted">
            {detail.configs.note}
          </p>
        </div>

        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {detail.configs.items.map((config, index) => (
            <li key={config.name}>
              <Reveal className="h-full" delay={index * 0.04}>
                <div className="group flex h-full flex-col overflow-hidden rounded-[var(--radius-card)] border border-line bg-elev shadow-[var(--shadow-card)] transition-[box-shadow,transform] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:shadow-[var(--shadow-card-hover)]">
                  <img
                    src={config.image}
                    alt={`${config.name} — ${detail.title} steel stringer layout`}
                    width={1110}
                    height={500}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[111/50] w-full border-b border-line bg-white object-contain"
                  />
                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-baseline justify-between gap-3">
                      <h3 className="text-lg">{config.name}</h3>
                      <span className="shrink-0 font-display text-[0.7rem] font-semibold uppercase tracking-[0.1em] text-brass tabular-nums">
                        {config.code}
                      </span>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{config.note}</p>
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </section>

    {/* ------------------------- Measurements & wall build ---------------------- */}
    <section className="store-section">
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <SectionHead index="04" kicker="Specification" title={detail.specs.heading} />
            <dl className="mt-8">
              {detail.specs.rows.map((row) => (
                <div
                  key={row.label}
                  className="flex items-baseline justify-between gap-6 border-b border-line py-3.5 first:border-t"
                >
                  <dt className="text-sm text-muted">{row.label}</dt>
                  <dd className="text-right text-sm font-semibold text-ink tabular-nums">{row.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-[var(--radius-card)] bg-[#14161a] p-7 text-white sm:p-8">
              <p className="text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-[#e6c98f]">
                Site requirement
              </p>
              <h3 className="mt-3 text-2xl text-white">{detail.specs.wall.heading}</h3>
              <p className="mt-3 text-sm leading-relaxed text-white/70">{detail.specs.wall.body}</p>
              <ul className="mt-6 grid gap-3">
                {detail.specs.wall.items.map((item) => (
                  <li key={item} className="flex gap-3 text-sm leading-relaxed text-white/85">
                    <span
                      aria-hidden="true"
                      className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-white/10 text-[#e6c98f]"
                    >
                      <Check size={12} weight="bold" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <Link
                to="/contact"
                className={cn(
                  "mt-7 inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-5 text-sm font-semibold text-[#171717] transition-colors hover:bg-[#f5e6c8]",
                  focusRing,
                )}
              >
                Send us your drawings
                <ArrowUpRight size={16} weight="light" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </section>

    {/* -------------------------------- Finishes ------------------------------- */}
    <section className="store-section">
      <Container>
        <SectionHead index="05" kicker="Finish" title={detail.finishes.heading} />
        <p className="mt-5 max-w-[52ch] leading-relaxed text-muted">{detail.finishes.body}</p>
        <FinishGrid colors={detail.finishes.colors} fallbackTag={detail.finishes.tag ?? "Primer"} />
      </Container>
    </section>

    {/* ----------------------------------- FAQ --------------------------------- */}
    <section className="store-section">
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <SectionHead index="06" kicker="Questions" title="Before you commit" />
            <p className="mt-5 max-w-[36ch] text-sm leading-relaxed text-muted">
              The things buyers ask us before a floating stair is quoted — answered the way we answer them
              on the phone.
            </p>
          </div>
          <div className="lg:col-span-8">
            <Accordion items={detail.faq} />
          </div>
        </div>
      </Container>
    </section>
  </article>
)
