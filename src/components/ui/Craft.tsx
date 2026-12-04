import { useEffect, useRef, useState, type ReactNode } from "react"
import { Link } from "react-router"
import { useReducedMotion } from "motion/react"
import { SPECIES, fromPrice, type Species } from "../../data/catalog"
import { woodSwatchUrl } from "../../lib/wood"
import { useMoney } from "../../lib/region"
import { cn } from "../../lib/cn"
import { Container } from "../layout/Container"
import { treadPhotoSize } from "./TreadPhoto"

const heroPhotoSize = (photo: string) => treadPhotoSize(photo.split("/").pop()?.replace(".jpg", "") ?? "")

export const PageHero = ({
  photo,
  alt,
  texture = "",
  textureAlt = "",
  eyebrow,
  title,
  lead,
  children,
  compact = false,
  priority = false,
  plain = false,
  titleClassName,
}: {
  photo: string
  alt: string
  texture?: string
  textureAlt?: string
  eyebrow: string
  title: ReactNode
  lead?: string
  children?: ReactNode
  compact?: boolean
  priority?: boolean
  plain?: boolean
  /** overrides the default 14ch measure on the hero H1 */
  titleClassName?: string
}) => {
  void texture
  void textureAlt
  return (
  <section
    data-header-tone="light"
    className={cn(
      "grain-wrap relative flex items-end overflow-hidden text-white",
      compact ? "min-h-[clamp(320px,42vh,460px)]" : "min-h-[clamp(420px,72vh,760px)]",
    )}
  >
    <img
      src={photo}
      alt={alt}
      width={heroPhotoSize(photo)}
      height={heroPhotoSize(photo)}
      fetchPriority={priority ? "high" : "auto"}
      className="absolute inset-0 h-full w-full object-cover object-center"
    />
    <div
      className={cn(
        "absolute inset-0",
        plain
          ? "bg-[linear-gradient(100deg,rgb(20_22_26/0.82)_0%,rgb(20_22_26/0.58)_38%,rgb(20_22_26/0.22)_72%,rgb(20_22_26/0.28)_100%)]"
          : "bg-[linear-gradient(100deg,rgb(20_22_26/0.86)_0%,rgb(20_22_26/0.72)_36%,rgb(20_22_26/0.42)_68%,rgb(20_22_26/0.34)_100%)]",
      )}
      aria-hidden="true"
    />
    <Container className="page-hero relative z-10 w-full pb-10 pt-[calc(8.4rem+env(safe-area-inset-top,0px))] md:pb-14">
      <p className="text-sm font-semibold tracking-[-0.012em] text-[#f5e6c8]">{eyebrow}</p>
      <h1 className={cn("mt-3 text-white", titleClassName ?? "max-w-[14ch]")}>{title}</h1>
      {lead && <p className="mt-4 max-w-[46ch] text-base leading-relaxed text-white/88 md:text-lg">{lead}</p>}
      {children && <div className="mt-7 flex flex-wrap items-center gap-3">{children}</div>}
    </Container>
  </section>
  )
}

const grainWord = (pores: number) => (pores >= 620 ? "Open grain" : pores >= 400 ? "Straight grain" : "Fine grain")

const WoodCard = ({ species, index, clone = false }: { species: Species; index: number; clone?: boolean }) => {
  const money = useMoney()
  const price = money(fromPrice(species.id, 2))

  return (
    <Link
      to={`/treads/${species.id}`}
      className="wood-card"
      tabIndex={clone ? -1 : undefined}
      aria-hidden={clone || undefined}
      aria-label={`${species.name} treads, ${grainWord(species.pores).toLowerCase()}, from ${price}`}
    >
      <span className="wood-card-media">
        <img
          src={woodSwatchUrl(species.id)}
          alt=""
          width={360}
          height={270}
          loading="lazy"
          decoding="async"
          aria-hidden="true"
        />
        <span className="wood-card-index" aria-hidden="true">
          {String(index + 1).padStart(2, "0")}
        </span>
      </span>
      <span className="wood-card-text">
        <span className="wood-card-name">{species.name}</span>
        <span className="wood-card-meta">
          <span>{grainWord(species.pores)}</span>
          <span className="wood-card-sep" aria-hidden="true" />
          <span className="wood-card-price">from {price}</span>
        </span>
      </span>
    </Link>
  )
}

const WoodRail = () => (
  <div className="wood-rail">
    <span className="wood-rail-mark" aria-hidden="true" />
    <span className="wood-rail-text">
      <span className="wood-rail-kicker">The wood library</span>
      <span className="wood-rail-title">{SPECIES.length} species, cut to order</span>
      <span className="wood-rail-meta">All faces finished · 2 in to 6 in</span>
    </span>
    <span className="wood-rail-drag" aria-hidden="true">
      <span aria-hidden="true">&#8249;</span> Drag to browse <span aria-hidden="true">&#8250;</span>
    </span>
  </div>
)

/** idle drift speed of the shelf, px per millisecond */
const DRIFT_SPEED = 0.03
/** how long the shelf waits after a drag before it drifts again, ms */
const RESUME_DELAY = 2800

export const SpeciesMarquee = () => {
  const reduce = useReducedMotion()

  if (reduce) {
    return (
      <section className="wood-band" aria-label="The wood library">
        <Container className="wood-band-row">
          <WoodRail />
          <ul className="wood-static">
            {SPECIES.map((species, index) => (
              <li key={species.id}>
                <WoodCard species={species} index={index} />
              </li>
            ))}
          </ul>
        </Container>
      </section>
    )
  }

  return <WoodShelf />
}

/**
 * The drifting shelf. One pass of cards is duplicated so the strip can wrap
 * seamlessly; the offset is driven by rAF (not a CSS animation) so the same
 * strip can also be grabbed, dragged, flicked or nudged with the keyboard.
 */
const WoodShelf = () => {
  const ribbonRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const shelf = useRef({
    offset: 0,
    pass: 0,
    vel: 0,
    dragging: false,
    hovered: false,
    resumeAt: 0,
    lastX: 0,
    lastT: 0,
    moved: 0,
    swallowClick: false,
  })

  /* measure one full pass so the wrap point is exact at every breakpoint */
  useEffect(() => {
    const track = trackRef.current
    const pass = track?.querySelector<HTMLElement>(".wood-pass")
    if (!track || !pass) return
    const measure = () => {
      shelf.current.pass = pass.getBoundingClientRect().width
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(pass)
    window.addEventListener("resize", measure)
    return () => {
      observer.disconnect()
      window.removeEventListener("resize", measure)
    }
  }, [])

  /* rAF loop: idle drift, drag momentum, seamless wrap */
  useEffect(() => {
    const track = trackRef.current
    if (!track) return
    let frame = 0
    let last = performance.now()

    const run = (now: number) => {
      const state = shelf.current
      const dt = Math.min(64, Math.max(0, now - last))
      last = now
      const span = state.pass

      if (span > 0) {
        if (!state.dragging) {
          if (Math.abs(state.vel) > 0.004) {
            state.offset += state.vel * dt
            state.vel *= Math.exp(-dt / 150)
            if (Math.abs(state.vel) <= 0.004) state.vel = 0
          } else if (!state.hovered && now >= state.resumeAt) {
            state.offset += DRIFT_SPEED * dt
          }
        }
        state.offset = ((state.offset % span) + span) % span
        track.style.transform = `translate3d(${-state.offset.toFixed(2)}px, 0, 0)`
      }
      frame = requestAnimationFrame(run)
    }

    frame = requestAnimationFrame(run)
    return () => cancelAnimationFrame(frame)
  }, [])

  /* press and hold to drag: mouse, trackpad, pen and touch */
  useEffect(() => {
    const ribbon = ribbonRef.current
    if (!ribbon) return

    const move = (event: PointerEvent) => {
      const state = shelf.current
      if (!state.dragging) return
      const now = performance.now()
      const dx = event.clientX - state.lastX
      const dt = Math.max(8, now - state.lastT)
      state.offset -= dx
      state.vel = Math.max(-3.5, Math.min(3.5, -dx / dt))
      state.moved += Math.abs(dx)
      if (state.moved > 6) state.swallowClick = true
      state.lastX = event.clientX
      state.lastT = now
    }

    const end = () => {
      const state = shelf.current
      if (!state.dragging) return
      state.dragging = false
      state.resumeAt = performance.now() + RESUME_DELAY
      if (Math.abs(state.vel) < 0.05) state.vel = 0
      delete ribbon.dataset.dragging
      /* a touch drag never fires a click, so release the guard for the next real tap */
      if (state.swallowClick) {
        window.setTimeout(() => {
          shelf.current.swallowClick = false
        }, 160)
      }
      window.removeEventListener("pointermove", move)
      window.removeEventListener("pointerup", end)
      window.removeEventListener("pointercancel", end)
    }

    const start = (event: PointerEvent) => {
      if (event.pointerType === "mouse" && event.button !== 0) return
      const state = shelf.current
      state.dragging = true
      state.vel = 0
      state.moved = 0
      state.lastX = event.clientX
      state.lastT = performance.now()
      ribbon.dataset.dragging = "true"
      window.addEventListener("pointermove", move, { passive: true })
      window.addEventListener("pointerup", end)
      window.addEventListener("pointercancel", end)
    }

    /* a drag must never fire the card link underneath the finger */
    const swallow = (event: MouseEvent) => {
      const state = shelf.current
      if (!state.swallowClick) return
      state.swallowClick = false
      event.preventDefault()
      event.stopPropagation()
    }

    const key = (event: KeyboardEvent) => {
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return
      const state = shelf.current
      if (state.pass <= 0) return
      event.preventDefault()
      state.vel = 0
      state.resumeAt = performance.now() + RESUME_DELAY
      state.offset += event.key === "ArrowRight" ? 150 : -150
    }

    /* two-finger horizontal trackpad swipes move the shelf, vertical keeps scrolling the page */
    const wheel = (event: WheelEvent) => {
      if (Math.abs(event.deltaX) <= Math.abs(event.deltaY)) return
      event.preventDefault()
      const state = shelf.current
      state.vel = 0
      state.resumeAt = performance.now() + RESUME_DELAY
      state.offset += event.deltaX
    }

    const enter = () => {
      shelf.current.hovered = true
    }
    const leave = () => {
      shelf.current.hovered = false
      shelf.current.resumeAt = performance.now() + RESUME_DELAY
    }
    const focusIn = () => {
      shelf.current.hovered = true
    }
    const focusOut = (event: FocusEvent) => {
      if (!ribbon.contains(event.relatedTarget as Node | null)) shelf.current.hovered = false
    }

    /* stop the browser starting a native image/link drag with the same gesture */
    const noDrag = (event: DragEvent) => event.preventDefault()

    ribbon.addEventListener("pointerdown", start)
    ribbon.addEventListener("click", swallow, true)
    ribbon.addEventListener("dragstart", noDrag)
    ribbon.addEventListener("keydown", key)
    ribbon.addEventListener("wheel", wheel, { passive: false })
    ribbon.addEventListener("pointerenter", enter)
    ribbon.addEventListener("pointerleave", leave)
    ribbon.addEventListener("focusin", focusIn)
    ribbon.addEventListener("focusout", focusOut)

    return () => {
      ribbon.removeEventListener("pointerdown", start)
      ribbon.removeEventListener("click", swallow, true)
      ribbon.removeEventListener("dragstart", noDrag)
      ribbon.removeEventListener("keydown", key)
      ribbon.removeEventListener("wheel", wheel)
      ribbon.removeEventListener("pointerenter", enter)
      ribbon.removeEventListener("pointerleave", leave)
      ribbon.removeEventListener("focusin", focusIn)
      ribbon.removeEventListener("focusout", focusOut)
      window.removeEventListener("pointermove", move)
      window.removeEventListener("pointerup", end)
      window.removeEventListener("pointercancel", end)
    }
  }, [])

  return (
    <section className="wood-band" aria-label="The wood library">
      <Container className="wood-band-row">
        <WoodRail />
        <div
          className="wood-ribbon"
          ref={ribbonRef}
          role="group"
          aria-label="Wood types — drag to browse the full shelf"
        >
          <div className="wood-track" ref={trackRef}>
            {[0, 1].map((pass) => (
              <div className="wood-pass" key={pass} aria-hidden={pass === 1 || undefined}>
                {SPECIES.map((species, index) => (
                  <span className="wood-unit" key={`${pass}-${species.id}`}>
                    <WoodCard species={species} index={index} clone={pass === 1} />
                    <span className="wood-dot" aria-hidden="true" />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}

export const StatValue = ({ value }: { value: number }) => {
  const reduce = useReducedMotion()
  const ref = useRef<HTMLSpanElement>(null)
  const [shown, setShown] = useState(reduce ? value : 0)
  const [active, setActive] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) setActive(true)
      },
      { threshold: 0.5 },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!active) return
    if (reduce) {
      setShown(value)
      return
    }
    let frame = 0
    const start = performance.now()
    const run = (now: number) => {
      const progress = Math.min(1, (now - start) / 1100)
      const eased = 1 - (1 - progress) ** 3
      setShown(Math.round(value * eased))
      if (progress < 1) frame = requestAnimationFrame(run)
    }
    frame = requestAnimationFrame(run)
    return () => cancelAnimationFrame(frame)
  }, [active, reduce, value])

  return (
    <span ref={ref} className="tabular-nums">
      {shown}
    </span>
  )
}
