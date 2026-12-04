import { thicknessLabel, type Species, type ThicknessInches } from "../../data/catalog"
import { woodSwatchUrl } from "../../lib/wood"

type Pt = [number, number]

const STRIPS = 8

const channel = (hex: string, index: number) => Number.parseInt(hex.replace("#", "").slice(index, index + 2), 16)

const mix = (from: string, to: string, amount: number) => {
  const blend = (start: number) => Math.round(channel(from, start) + (channel(to, start) - channel(from, start)) * amount)
  const part = (value: number) => value.toString(16).padStart(2, "0")
  return `#${part(blend(0))}${part(blend(2))}${part(blend(4))}`
}

/**
 * Exploded cutaway of a sandwich-glued tread.
 *
 * Two solid faces of equal thickness, grain running the length, with the
 * nosing rounded only in the wear face. Between them, narrow strips stand
 * on edge and are glued face to face — not a veneer skin and not a voided core.
 */
export const SandwichTread = ({ species, thickness }: { species: Species; thickness: ThicknessInches }) => {
  const faceIn = Math.min(0.75, Math.max(0.5, thickness * 0.28))
  const coreIn = Math.max(0.4, thickness - faceIn * 2)
  const stack = 150
  const unit = stack / thickness
  const facePx = faceIn * unit
  const corePx = coreIn * unit
  const gap = 28
  const depthW = 148
  const run = 168
  const rise = 64
  const nose = facePx * 0.42

  const balanceTop = facePx
  const coreBottom = balanceTop + gap
  const coreTop = coreBottom + corePx
  const wearBottom = coreTop + gap
  const wearTop = wearBottom + facePx

  const baseX = 36
  const baseY = wearTop + rise + 28
  const width = baseX + depthW + run + 132
  const height = baseY + 20

  const cut = (across: number, up: number): Pt => [baseX + across * depthW, baseY - up]
  const far = (point: Pt): Pt => [point[0] + run, point[1] - rise]
  const line = (points: Pt[]) => points.map((point) => point.join(",")).join(" ")

  const topQuad = (across0: number, across1: number, up: number) =>
    line([cut(across0, up), cut(across1, up), far(cut(across1, up)), far(cut(across0, up))])

  const frontQuad = (up0: number, up1: number) =>
    line([cut(1, up1), far(cut(1, up1)), far(cut(1, up0)), cut(1, up0)])

  const wearProfile = (): Pt[] => {
    const arc: Pt[] = []
    const steps = 8
    for (let step = 0; step <= steps; step += 1) {
      const angle = (Math.PI / 2) * (1 - step / steps)
      arc.push([
        baseX + depthW - nose + Math.cos(angle) * nose,
        baseY - (wearTop - nose) - Math.sin(angle) * nose,
      ])
    }
    return [cut(0, wearTop), ...arc, cut(1, wearBottom), cut(0, wearBottom)]
  }

  const profile = wearProfile()
  const prefix = `sandwich-${species.id}`
  const grainId = `${prefix}-grain`
  const edge = mix(species.grain, "#24180f", 0.28)
  const glue = mix(species.grain, species.pore, 0.55)
  const stripTone = (index: number) => mix(species.base, species.grain, index % 2 === 0 ? 0.05 : 0.2)

  const grainLines = (across0: number, across1: number, up: number, count: number) =>
    Array.from({ length: count }, (_, index) => {
      const across = across0 + ((across1 - across0) * (index + 1)) / (count + 1)
      const near = cut(across, up)
      const away = far(near)
      return { near, away, key: `${across0}-${index}` }
    })

  return (
    <svg viewBox={`0 0 ${width} ${height}`} role="img" className="h-auto w-full" aria-labelledby={`${prefix}-title ${prefix}-desc`}>
      <title id={`${prefix}-title`}>Sandwich-glued {species.name} tread, pulled apart</title>
      <desc id={`${prefix}-desc`}>
        A solid {species.name} wear face with the nosing cut into it, a core of {STRIPS} strips stood on edge and
        glued face to face, and a matching balance face underneath. Clamped, the three layers are one{" "}
        {thicknessLabel(thickness)} tread.
      </desc>
      <defs>
        <pattern id={grainId} patternUnits="userSpaceOnUse" width="128" height="84" patternTransform="rotate(-21)">
          <image href={woodSwatchUrl(species.id)} width="128" height="84" preserveAspectRatio="xMidYMid slice" />
        </pattern>
        <clipPath id={`${prefix}-wear`}>
          <polygon points={line(profile)} />
        </clipPath>
        <clipPath id={`${prefix}-balance`}>
          <polygon points={line([cut(0, balanceTop), cut(1, balanceTop), cut(1, 0), cut(0, 0)])} />
        </clipPath>
        <clipPath id={`${prefix}-core-front`}>
          <polygon points={frontQuad(coreBottom, coreTop)} />
        </clipPath>
        <clipPath id={`${prefix}-balance-front`}>
          <polygon points={frontQuad(0, balanceTop)} />
        </clipPath>
        <clipPath id={`${prefix}-wear-front`}>
          <polygon points={frontQuad(wearBottom, wearTop - nose)} />
        </clipPath>
      </defs>

      {/* Balance face — square edge, same thickness and grain direction as the wear face */}
      <polygon points={topQuad(0, 1, balanceTop)} fill={`url(#${grainId})`} />
      <g clipPath={`url(#${prefix}-balance-front)`}>
        <polygon points={frontQuad(0, balanceTop)} fill={`url(#${grainId})`} />
        <polygon points={frontQuad(0, balanceTop)} fill={species.grain} opacity="0.16" />
      </g>
      <g clipPath={`url(#${prefix}-balance)`}>
        <rect x={baseX} y={baseY - balanceTop} width={depthW} height={facePx} fill={species.base} />
        <GrowthRings cx={cut(0.02, facePx * 0.55)[0]} cy={cut(0.02, facePx * 0.55)[1]} rx={facePx * 1.55} ry={facePx * 0.62} color={species.grain} />
      </g>
      <polygon points={line([cut(0, balanceTop), cut(1, balanceTop), cut(1, 0), cut(0, 0)])} fill="none" stroke={edge} strokeWidth="1" />
      <polygon points={topQuad(0, 1, balanceTop)} fill="none" stroke={edge} strokeWidth="0.8" />

      {/* Core — strips stood on edge, glued face to face. Tops show edge grain. */}
      {Array.from({ length: STRIPS }, (_, index) => {
        const start = index / STRIPS
        const end = (index + 1) / STRIPS
        return (
          <g key={index}>
            <polygon points={topQuad(start, end, coreTop)} fill={stripTone(index)} />
            {grainLines(start, end, coreTop, 4).map((grain) => (
              <line
                key={grain.key}
                x1={grain.near[0]}
                y1={grain.near[1]}
                x2={grain.away[0]}
                y2={grain.away[1]}
                stroke={species.grain}
                strokeWidth="0.8"
                opacity="0.55"
              />
            ))}
            <polygon points={line([cut(start, coreTop), cut(end, coreTop), cut(end, coreBottom), cut(start, coreBottom)])} fill={stripTone(index)} />
            {Array.from({ length: 3 }, (_, mark) => {
              const across = start + ((end - start) * (mark + 1)) / 4
              const top = cut(across, coreTop - 2)
              const bottom = cut(across, coreBottom + 2)
              return (
                <line
                  key={mark}
                  x1={top[0]}
                  y1={top[1]}
                  x2={bottom[0]}
                  y2={bottom[1]}
                  stroke={species.grain}
                  strokeWidth="0.6"
                  opacity="0.4"
                />
              )
            })}
          </g>
        )
      })}
      {Array.from({ length: STRIPS - 1 }, (_, index) => {
        const end = (index + 1) / STRIPS
        const top = cut(end, coreTop)
        const away = far(top)
        const bottom = cut(end, coreBottom)
        return (
          <g key={`glue-${index}`}>
            <line x1={top[0]} y1={top[1]} x2={away[0]} y2={away[1]} stroke={glue} strokeWidth="1.35" />
            <line x1={top[0]} y1={top[1]} x2={bottom[0]} y2={bottom[1]} stroke={glue} strokeWidth="1.35" />
          </g>
        )
      })}
      <g clipPath={`url(#${prefix}-core-front)`}>
        <polygon points={frontQuad(coreBottom, coreTop)} fill={`url(#${grainId})`} />
        <polygon points={frontQuad(coreBottom, coreTop)} fill={species.grain} opacity="0.18" />
      </g>
      <polygon points={frontQuad(coreBottom, coreTop)} fill="none" stroke={edge} strokeWidth="0.8" />
      <polygon points={line([cut(0, coreTop), cut(1, coreTop), cut(1, coreBottom), cut(0, coreBottom)])} fill="none" stroke={edge} strokeWidth="1" />

      {/* Wear face — long grain on top, quarter-round nosing cut only in this layer */}
      <polygon points={topQuad(0, 1 - nose / depthW, wearTop)} fill={`url(#${grainId})`} />
      {Array.from({ length: 8 }, (_, step) => {
        const pointAt = (index: number): Pt => {
          const angle = (Math.PI / 2) * (1 - index / 8)
          return [
            baseX + depthW - nose + Math.cos(angle) * nose,
            baseY - (wearTop - nose) - Math.sin(angle) * nose,
          ]
        }
        const near0 = pointAt(step)
        const near1 = pointAt(step + 1)
        const shade = step / 7
        return (
          <g key={step}>
            <polygon points={line([near0, near1, far(near1), far(near0)])} fill={`url(#${grainId})`} />
            <polygon
              points={line([near0, near1, far(near1), far(near0)])}
              fill={shade < 0.35 ? species.ray ?? "#fffaf3" : species.grain}
              opacity={shade < 0.35 ? 0.12 : (shade - 0.35) * 0.22}
            />
          </g>
        )
      })}
      <g clipPath={`url(#${prefix}-wear-front)`}>
        <polygon points={frontQuad(wearBottom, wearTop - nose)} fill={`url(#${grainId})`} />
        <polygon points={frontQuad(wearBottom, wearTop - nose)} fill={species.grain} opacity="0.16" />
      </g>
      <g clipPath={`url(#${prefix}-wear)`}>
        <rect x={baseX - 1} y={baseY - wearTop - 1} width={depthW + 4} height={facePx + 4} fill={species.base} />
        <GrowthRings
          cx={cut(0.08, wearBottom + facePx * 0.42)[0]}
          cy={cut(0.08, wearBottom + facePx * 0.42)[1]}
          rx={facePx * 1.45}
          ry={facePx * 0.58}
          color={species.grain}
        />
      </g>
      <polygon points={line(profile)} fill="none" stroke={edge} strokeWidth="1" />
      <polygon points={topQuad(0, 1 - nose / depthW, wearTop)} fill="none" stroke={edge} strokeWidth="0.8" />

      <LayerLabel x={far(cut(1, wearTop - facePx / 2))[0] + 14} y={far(cut(1, wearTop - facePx / 2))[1] + 4} title="Wear face" />
      <LayerLabel x={far(cut(1, (coreTop + coreBottom) / 2))[0] + 14} y={far(cut(1, (coreTop + coreBottom) / 2))[1] + 4} title="Strips on edge" />
      <LayerLabel x={far(cut(1, balanceTop / 2))[0] + 14} y={far(cut(1, balanceTop / 2))[1] + 4} title="Balance face" />
    </svg>
  )
}

const GrowthRings = ({ cx, cy, rx, ry, color }: { cx: number; cy: number; rx: number; ry: number; color: string }) => (
  <g fill="none" stroke={color} strokeWidth="0.7" opacity="0.38">
    <ellipse cx={cx} cy={cy} rx={rx} ry={ry} />
    <ellipse cx={cx} cy={cy} rx={rx * 0.62} ry={ry * 0.62} />
    <ellipse cx={cx} cy={cy} rx={rx * 0.3} ry={ry * 0.3} />
  </g>
)

const LayerLabel = ({ x, y, title }: { x: number; y: number; title: string }) => (
  <text x={x} y={y} className="fill-ink text-[12px] font-semibold">
    {title}
  </text>
)
