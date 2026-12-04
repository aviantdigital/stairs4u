import { useEffect, useRef } from "react"
import { useReducedMotion } from "motion/react"
import "../../styles/hero.css"

export const HeroFilm = () => {
  const reduce = useReducedMotion()
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const node = videoRef.current
    if (!node || reduce) return
    void node.play().catch(() => undefined)
  }, [reduce])

  if (reduce) {
    return (
      <>
        <img
          src="/video/stairs-hero.jpg"
          alt="Mono-stringer stair in a finished interior"
          width={1920}
          height={1080}
          className="absolute inset-0 h-full w-full object-cover object-[28%_42%] lg:object-left"
        />
        <div className="hero-scrim" aria-hidden="true" />
      </>
    )
  }

  return (
    <>
      <video
        ref={videoRef}
        className="absolute inset-0 h-full w-full object-cover object-[28%_42%] lg:object-left"
        autoPlay
        muted
        loop
        playsInline
        poster="/video/stairs-hero.jpg"
        preload="auto"
        aria-hidden="true"
      >
        <source src="/video/stairs-hero.mp4" type="video/mp4" />
      </video>
      <div className="hero-scrim" aria-hidden="true" />
    </>
  )
}
