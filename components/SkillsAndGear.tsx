import { Camera, Film, Sliders } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";

const GROUP_ICONS = [Sliders, Camera, Film];

export function SkillsAndGear() {
  return (
    <section
      id="gear"
      className="mx-auto max-w-7xl border-t border-border px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
    >
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
            04 / Tools &amp; Kit
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            Software &amp; Production Gear
          </h2>
        </div>
        <p className="max-w-md text-sm leading-relaxed text-muted">
          A compact, travel-ready 4K/6K cinema kit paired with an end-to-end
          post-production pipeline.
        </p>
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-3">
        {PORTFOLIO_DATA.gearGroups.map((group, idx) => {
          const Icon = GROUP_ICONS[idx % GROUP_ICONS.length];
          return (
            <div
              key={group.category}
              className="rounded-2xl border border-border bg-surface p-6"
            >
              <div className="flex items-center gap-3 border-b border-border pb-4">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-muted text-accent">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="font-display text-lg font-semibold text-ink">
                  {group.category}
                </h3>
              </div>

              <ul className="mt-5 space-y-4">
                {group.items.map((item) => (
                  <li key={item.name}>
                    <p className="text-sm font-semibold text-ink">
                      {item.name}
                    </p>
                    <p className="mt-0.5 font-mono text-xs text-muted">
                      {item.spec}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
}
