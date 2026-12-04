import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import { Plus } from "@phosphor-icons/react"
import { useId, useState } from "react"
import { cn } from "../../lib/cn"
import { focusRing } from "./Buttons"

export type AccordionItem = { question: string; answer: string }

/**
 * Single-open FAQ accordion.
 * - Buttons are the only interactive elements (native keyboard/AT support).
 * - Height animation is height-auto safe (grid-rows trick) with a quick ease.
 * - aria-expanded / aria-controls are wired for screen readers.
 */
export const Accordion = ({ items, className }: { items: AccordionItem[]; className?: string }) => {
  const baseId = useId()
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const reduce = useReducedMotion()

  return (
    <div className={cn("border-t border-line", className)}>
      {items.map((item, index) => {
        const open = openIndex === index
        const buttonId = `${baseId}-q-${index}`
        const panelId = `${baseId}-a-${index}`
        return (
          <div key={item.question} className="border-b border-line">
            <button
              type="button"
              id={buttonId}
              aria-expanded={open}
              aria-controls={panelId}
              onClick={() => setOpenIndex(open ? null : index)}
              className={cn(
                "group flex w-full items-center gap-4 py-5 text-left transition-colors duration-300",
                "hover:text-brass",
                focusRing,
              )}
            >
              <span
                aria-hidden="true"
                className="font-display text-sm font-semibold text-brass tabular-nums"
              >
                0{index + 1}
              </span>
              <span className="font-display flex-1 text-2xl tracking-[-0.016em]">{item.question}</span>
              <motion.span
                aria-hidden="true"
                animate={{ rotate: open ? 45 : 0 }}
                transition={{ duration: reduce ? 0 : 0.3, ease: [0.16, 1, 0.3, 1] }}
                className={cn(
                  "flex size-8 shrink-0 items-center justify-center rounded-full border border-line transition-colors duration-300",
                  "group-hover:border-brass group-hover:bg-brass group-hover:text-white",
                  open && "border-brass bg-brass text-white",
                )}
              >
                <Plus size={16} weight="bold" />
              </motion.span>
            </button>
            <AnimatePresence initial={false}>
              {open && (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  key="panel"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={
                    reduce
                      ? { duration: 0 }
                      : { height: { duration: 0.35, ease: [0.16, 1, 0.3, 1] }, opacity: { duration: 0.25 } }
                  }
                  className="overflow-hidden"
                >
                  <p className="max-w-[62ch] pb-6 pl-9 pr-4 leading-relaxed text-muted">{item.answer}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )
      })}
    </div>
  )
}
