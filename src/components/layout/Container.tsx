import type { ReactNode } from "react"
import { cn } from "../../lib/cn"

export const Container = ({
  children,
  className,
  id,
}: {
  children: ReactNode
  className?: string
  id?: string
}) => (
  <div id={id} className={cn("mx-auto w-full max-w-[1400px] px-4 lg:px-8", className)}>
    {children}
  </div>
)
