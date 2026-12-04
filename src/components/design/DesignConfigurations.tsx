import { DESIGN_CONFIGURATIONS } from "../../data/stringer-details"
import { Reveal } from "../ui/Reveal"

export const DesignConfigurations = () => (
  <div id="design-configurations" className="mt-16 border-t border-line pt-14">
    <div className="max-w-[46ch]">
      <h3 className="text-2xl sm:text-3xl">Layouts for New York, Chicago and Seattle</h3>
      <p className="mt-3 leading-relaxed text-muted">
        The same profile, drawn for a straight run, a landing, or a turn. These are the plans those three stringers are built in.
      </p>
    </div>

    <div className="mt-12 grid gap-16">
      {DESIGN_CONFIGURATIONS.map((group) => (
        <div key={group.id} id={`${group.id}-configurations`} className="scroll-mt-28">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-[46ch]">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brass">{group.title}</p>
              <h4 className="mt-3 text-2xl sm:text-3xl">{group.heading}</h4>
              <p className="mt-3 leading-relaxed text-muted">{group.lede}</p>
            </div>
            <p className="max-w-[34ch] rounded-[10px] border border-line bg-elev px-4 py-3 text-sm leading-relaxed text-muted">
              {group.note}
            </p>
          </div>

          <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {group.items.map((config, index) => (
              <li key={config.code}>
                <Reveal className="h-full" delay={index * 0.04}>
                  <div className="group flex h-full flex-col overflow-hidden rounded-[var(--radius-card)] border border-line bg-elev shadow-[var(--shadow-card)] transition-[box-shadow,transform] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:shadow-[var(--shadow-card-hover)]">
                    <img
                      src={config.image}
                      alt={`${config.name} — ${group.title} steel stringer layout`}
                      width={1110}
                      height={500}
                      loading="lazy"
                      decoding="async"
                      className="aspect-[111/50] w-full border-b border-line bg-white object-contain"
                    />
                    <div className="flex flex-1 flex-col p-5">
                      <div className="flex items-baseline justify-between gap-3">
                        <h5 className="text-lg">{config.name}</h5>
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
        </div>
      ))}
    </div>
  </div>
)
