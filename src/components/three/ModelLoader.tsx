import { motion, useReducedMotion } from "motion/react"

const faces = [
  "M28 36 L132 18 L152 32 L48 50 Z",
  "M48 50 L152 32 L152 46 L48 64 Z",
  "M28 36 L48 50 L48 64 L28 50 Z",
]

const grain = ["M44 39 L136 23", "M54 46 L146 30"]

export const ModelLoader = () => {
  const reduce = useReducedMotion()

  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-5 bg-elev text-ink" role="status">
      <svg viewBox="0 0 180 88" className="h-16 w-36" aria-hidden="true">
        {faces.map((d, index) => (
          <motion.path
            key={d}
            d={d}
            fill="none"
            stroke="currentColor"
            strokeWidth="1.25"
            strokeLinejoin="miter"
            initial={reduce ? false : { pathLength: 0, opacity: 0.2 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{
              duration: reduce ? 0 : 0.85,
              ease: [0.16, 1, 0.3, 1],
              delay: reduce ? 0 : index * 0.12,
            }}
          />
        ))}
        {grain.map((d, index) => (
          <motion.path
            key={d}
            d={d}
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            strokeLinejoin="miter"
            initial={reduce ? false : { pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 0.45 }}
            transition={{
              duration: reduce ? 0 : 0.7,
              ease: [0.16, 1, 0.3, 1],
              delay: reduce ? 0 : 0.45 + index * 0.1,
            }}
          />
        ))}
      </svg>
      <div className="grid justify-items-center gap-3">
        <p className="text-sm text-muted">Loading the tread</p>
        <div className="relative h-px w-28 overflow-hidden bg-line">
          {reduce ? (
            <span className="absolute inset-0 bg-ink" />
          ) : (
            <motion.span
              className="absolute inset-y-0 left-0 w-8 bg-ink"
              initial={{ x: -32 }}
              animate={{ x: 144 }}
              transition={{ duration: 1.15, repeat: Infinity, ease: [0.16, 1, 0.3, 1] }}
            />
          )}
        </div>
      </div>
    </div>
  )
}
