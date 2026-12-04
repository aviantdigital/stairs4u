import { CaretLeft, CaretRight } from "@phosphor-icons/react"
import { useReducedMotion } from "motion/react"
import {
  Children,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type MouseEvent,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from "react"
import { cn } from "../../lib/cn"
import { focusRing } from "./Buttons"

type Drag = {
  active: boolean
  pointerId: number
  startX: number
  startScroll: number
  lastX: number
  lastT: number
  velocity: number
  moved: boolean
}

const idleDrag = (): Drag => ({
  active: false,
  pointerId: -1,
  startX: 0,
  startScroll: 0,
  lastX: 0,
  lastT: 0,
  velocity: 0,
  moved: false,
})

export const ScrollRow = ({ label, children }: { label: string; children: ReactNode }) => {
  const reduce = useReducedMotion()
  const trackRef = useRef<HTMLDivElement>(null)
  const drag = useRef<Drag>(idleDrag())
  const fling = useRef(0)
  const [atStart, setAtStart] = useState(true)
  const [atEnd, setAtEnd] = useState(false)
  const count = Children.count(children)

  const syncEnds = () => {
    const track = trackRef.current
    if (!track) return
    setAtStart(track.scrollLeft <= 2)
    setAtEnd(track.scrollLeft + track.clientWidth >= track.scrollWidth - 2)
  }

  useEffect(() => {
    const track = trackRef.current
    if (!track) return
    track.addEventListener("scroll", syncEnds, { passive: true })
    const observer = new ResizeObserver(syncEnds)
    observer.observe(track)
    const frame = requestAnimationFrame(syncEnds)
    return () => {
      cancelAnimationFrame(frame)
      track.removeEventListener("scroll", syncEnds)
      observer.disconnect()
      cancelAnimationFrame(fling.current)
    }
  }, [count])

  const cardDelta = () => {
    const track = trackRef.current
    const card = track?.querySelector<HTMLElement>(".carousel-item")
    if (!track || !card) return 300
    const styles = getComputedStyle(track)
    const gap = Number.parseFloat(styles.columnGap || styles.gap || "0") || 0
    return card.getBoundingClientRect().width + gap
  }

  const scrollByCard = (direction: number) => {
    trackRef.current?.scrollBy({
      left: direction * cardDelta(),
      behavior: reduce ? "auto" : "smooth",
    })
  }

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return
    const track = trackRef.current
    if (!track) return
    event.preventDefault()
    const direction = event.key === "ArrowRight" ? 1 : -1
    const items = [...track.querySelectorAll<HTMLElement>(".carousel-item")]
    const current = items.findIndex((item) => item.contains(document.activeElement))
    const nextIndex = Math.min(items.length - 1, Math.max(0, (current < 0 ? 0 : current) + direction))
    const next = items[nextIndex]
    if (!next) return
    next.scrollIntoView({ inline: "start", block: "nearest", behavior: reduce ? "auto" : "smooth" })
    next.querySelector<HTMLElement>("a, button")?.focus()
  }

  const onPointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (reduce || event.pointerType === "touch") return
    const track = trackRef.current
    if (!track || event.button !== 0) return
    cancelAnimationFrame(fling.current)
    drag.current = {
      active: true,
      pointerId: event.pointerId,
      startX: event.clientX,
      startScroll: track.scrollLeft,
      lastX: event.clientX,
      lastT: performance.now(),
      velocity: 0,
      moved: false,
    }
    // Pointer capture is NOT taken here: capturing on press retargets the
    // later click event to the track container, so links inside the row
    // never receive the click and navigation silently fails. Capture is
    // taken lazily in onPointerMove once an actual drag begins.
  }

  const onPointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const state = drag.current
    const track = trackRef.current
    if (!state.active || !track || event.pointerId !== state.pointerId) return
    const now = performance.now()
    const dx = event.clientX - state.lastX
    const dt = Math.max(1, now - state.lastT)
    state.velocity = dx / dt
    state.lastX = event.clientX
    state.lastT = now
    if (Math.abs(event.clientX - state.startX) > 6) {
      state.moved = true
      // Take capture only now that this press is a real drag, so plain
      // clicks still dispatch to the card links underneath.
      if (!track.hasPointerCapture(event.pointerId)) track.setPointerCapture(event.pointerId)
    }
    track.scrollLeft = state.startScroll - (event.clientX - state.startX)
  }

  const onPointerUp = (event: ReactPointerEvent<HTMLDivElement>) => {
    const state = drag.current
    const track = trackRef.current
    if (!state.active || event.pointerId !== state.pointerId) return
    state.active = false
    if (track?.hasPointerCapture(event.pointerId)) track.releasePointerCapture(event.pointerId)
    if (!track || !state.moved || reduce) return
    let velocity = -state.velocity * 1000
    const step = () => {
      velocity *= 0.94
      if (Math.abs(velocity) < 24) return
      track.scrollLeft += velocity / 60
      fling.current = requestAnimationFrame(step)
    }
    fling.current = requestAnimationFrame(step)
  }

  const onClickCapture = (event: MouseEvent<HTMLDivElement>) => {
    if (!drag.current.moved) return
    event.preventDefault()
    event.stopPropagation()
    drag.current.moved = false
  }

  return (
    <div
      className="carousel"
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      onKeyDown={onKeyDown}
    >
      <div className="carousel-fade carousel-fade-start" aria-hidden="true" />
      <div className="carousel-fade carousel-fade-end" aria-hidden="true" />
      <div
        ref={trackRef}
        className={cn("carousel-track", !reduce && "carousel-track-drag")}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onClickCapture={onClickCapture}
      >
        {Children.map(children, (child) => (
          <div className="carousel-item">{child}</div>
        ))}
      </div>
      <div className="carousel-nav">
        <button
          type="button"
          className={cn("carousel-arrow", focusRing)}
          aria-label="Previous"
          disabled={atStart}
          onClick={() => scrollByCard(-1)}
        >
          <CaretLeft size={18} weight="bold" aria-hidden="true" />
        </button>
        <button
          type="button"
          className={cn("carousel-arrow", focusRing)}
          aria-label="Next"
          disabled={atEnd}
          onClick={() => scrollByCard(1)}
        >
          <CaretRight size={18} weight="bold" aria-hidden="true" />
        </button>
      </div>
    </div>
  )
}
