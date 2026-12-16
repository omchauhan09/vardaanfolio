import { Quote } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";

export function Testimonials() {
  return (
    <section
      id="testimonials"
      className="mx-auto max-w-7xl border-t border-border px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
    >
      <div>
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
          06 / Collaborations &amp; Voices
        </p>
        <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
          Trusted by Creators &amp; Brands
        </h2>
      </div>

      {/* Collaborator strip */}
      <div className="mt-8 flex flex-wrap items-center gap-3">
        {PORTFOLIO_DATA.collaborators.map((brand) => (
          <span
            key={brand}
            className="rounded-full border border-border bg-surface px-4 py-2 font-mono text-xs text-muted"
          >
            {brand}
          </span>
        ))}
      </div>

      {/* Quote cards */}
      <div className="mt-10 grid gap-6 lg:grid-cols-3">
        {PORTFOLIO_DATA.testimonials.map((item) => (
          <blockquote
            key={item.author}
            className="flex flex-col justify-between rounded-2xl border border-border bg-surface p-6"
          >
            <div>
              <Quote className="h-6 w-6 text-accent/70" aria-hidden="true" />
              <p className="mt-4 text-sm leading-relaxed text-ink sm:text-base">
                &ldquo;{item.quote}&rdquo;
              </p>
            </div>

            <footer className="mt-6 border-t border-border pt-4">
              <p className="font-display text-sm font-semibold text-ink">
                {item.author}
              </p>
              <p className="mt-0.5 text-xs text-muted">{item.role}</p>
              <p className="mt-1 font-mono text-[11px] text-accent">
                Project: {item.projectRef}
              </p>
            </footer>
          </blockquote>
        ))}
      </div>
    </section>
  );
}
