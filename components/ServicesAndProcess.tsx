import { PORTFOLIO_DATA } from "@/data/portfolio";

export function ServicesAndProcess() {
  return (
    <section
      id="services"
      className="mx-auto max-w-7xl border-t border-border px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
    >
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
            07 / Services &amp; Process
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            How We Work Together
          </h2>
        </div>
        <p className="max-w-md text-sm leading-relaxed text-muted">
          Modular support for post-production only, or full end-to-end shooting,
          editing, and color grading.
        </p>
      </div>

      {/* 4 Core Services */}
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {PORTFOLIO_DATA.services.map((service) => (
          <div
            key={service.title}
            className="flex flex-col justify-between rounded-2xl border border-border bg-surface p-6 transition-colors hover:border-accent/50"
          >
            <div>
              <h3 className="font-display text-xl font-bold text-ink">
                {service.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {service.description}
              </p>
            </div>

            <div className="mt-5 flex flex-wrap gap-1.5 border-t border-border pt-4">
              {service.deliverables.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md border border-border bg-elevated px-2 py-0.5 font-mono text-[11px] text-muted"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* 4-Step Process */}
      <div className="mt-14 rounded-2xl border border-border bg-surface p-6 sm:p-8">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
          4-Step Production Workflow
        </p>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PORTFOLIO_DATA.processSteps.map((step) => (
            <div key={step.step} className="relative">
              <span className="font-mono text-2xl font-bold text-accent">
                {step.step}
              </span>
              <h3 className="mt-2 font-display text-base font-semibold text-ink">
                {step.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-muted sm:text-sm">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
