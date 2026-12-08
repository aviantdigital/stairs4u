import { ArrowUpRight } from "@phosphor-icons/react"
import type { ReactNode } from "react"
import { Link } from "react-router"
import { cn } from "../../lib/cn"

export const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus)]"

const primaryClass =
  "group inline-flex min-h-11 items-center gap-3 rounded-full bg-cta py-1.5 pl-5 pr-1.5 text-sm font-semibold text-on-cta transition-[transform,background-color] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-[#a87432] active:scale-[0.98] focus-visible:outline-[var(--bg)]"

const secondaryClass =
  "inline-flex min-h-11 items-center rounded-full border border-line bg-elev/40 px-5 text-sm font-medium text-ink transition-[transform,background-color,border-color] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-brass hover:bg-elev active:scale-[0.98]"

const IconWell = () => (
  <span className="flex size-8 items-center justify-center rounded-full bg-cta-well">
    <ArrowUpRight
      size={16}
      weight="light"
      aria-hidden="true"
      className="transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
    />
  </span>
)

export const PrimaryLink = ({
  to,
  children,
  className,
  onClick,
}: {
  to: string
  children: ReactNode
  className?: string
  onClick?: () => void
}) => (
  <Link to={to} onClick={onClick} className={cn(primaryClass, focusRing, className)}>
    {children}
    <IconWell />
  </Link>
)

export const SecondaryLink = ({ to, children, className }: { to: string; children: ReactNode; className?: string }) => (
  <Link to={to} className={cn(secondaryClass, focusRing, className)}>
    {children}
  </Link>
)

export const PrimaryButton = ({
  children,
  type = "button",
  onClick,
  className,
  disabled = false,
}: {
  children: ReactNode
  type?: "button" | "submit"
  onClick?: () => void
  className?: string
  disabled?: boolean
}) => (
  <button
    type={type}
    onClick={onClick}
    disabled={disabled}
    className={cn(primaryClass, focusRing, "disabled:cursor-not-allowed disabled:opacity-60", className)}
  >
    {children}
    <IconWell />
  </button>
)
