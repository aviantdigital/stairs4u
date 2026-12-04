import { cn } from "../../lib/cn"

/**
 * Stairs4U graphic lockup — one AI-drawn piece of artwork: a solid staircase
 * glyph in section plus the wordmark "STAIRS4U" baked in, so there is no
 * mark-plus-live-text pair to keep in sync and nothing typeset beside it.
 *
 * The master (brand/stairs4u-logo.png) is pure #000000 ink on true alpha
 * (brand/_gen/key-logo.py strips it to black), so the tone swap is a single
 * CSS filter — `.logo-ink` in styles/hero.css inverts it to pure white over
 * the hero photograph and in the dark theme. Not a second <img>: a second
 * image is exactly what used to render as a duplicate logo next to the first.
 *
 * brand/stairs4u-mark.png / -mark-square.png carry the glyph alone for the
 * favicon, app tile and the schema.org logo.
 */
export const MARK_SRC = "/brand/stairs4u-mark.png"
export const MARK_SQUARE_SRC = "/brand/stairs4u-mark-square.png"
export const LOGO_SRC = "/brand/stairs4u-logo.png"

const LOGO_W = 1335
const LOGO_H = 350

export const Stairs4UMark = ({ className }: { className?: string }) => (
  <img
    src={MARK_SRC}
    alt=""
    aria-hidden="true"
    width={690}
    height={628}
    decoding="async"
    draggable={false}
    className={cn("logo-ink block h-8 w-auto shrink-0 select-none object-contain", className)}
  />
)

type LogoProps = {
  className?: string
  /** Force the inverted (white) artwork — used over the hero photograph. */
  tone?: "on-dark"
}

/** Full lockup: staircase glyph + "STAIRS4U" wordmark, artwork included. */
export const Stairs4ULogo = ({ className, tone }: LogoProps) => (
  <span className={cn("inline-flex shrink-0 items-center", className)} data-logo={tone ?? "auto"}>
    <img
      src={LOGO_SRC}
      alt="Stairs4U"
      width={LOGO_W}
      height={LOGO_H}
      decoding="async"
      draggable={false}
      className="logo-ink block h-8 w-auto select-none object-contain sm:h-9"
    />
  </span>
)
