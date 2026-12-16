import Image from "next/image";
import { PORTFOLIO_DATA } from "@/data/portfolio";

export function AboutSection() {
  const { about, person } = PORTFOLIO_DATA;

  return (
    <section
      id="about"
      className="mx-auto max-w-7xl border-t border-border px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
    >
      <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
        {/* Portrait */}
        <div className="lg:col-span-5">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-border bg-surface">
            <Image
              src={about.portrait}
              alt={about.portraitAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 460px"
              className="object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent p-5">
              <p className="font-display text-base font-semibold text-white">
                {person.name}
              </p>
              <p className="font-mono text-xs text-white/80">{person.location}</p>
            </div>
          </div>
        </div>

        {/* Bio & Style */}
        <div className="lg:col-span-7">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
            05 / About
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            {about.heading}
          </h2>

          <div className="mt-6 space-y-4 text-base leading-relaxed text-muted">
            {about.paragraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          {/* Key Proof Stats */}
          <div className="mt-8 grid grid-cols-1 gap-4 border-t border-border pt-8 sm:grid-cols-3">
            {about.stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl border border-border bg-surface p-4"
              >
                <p className="font-display text-2xl font-bold text-accent sm:text-3xl">
                  {stat.value}
                </p>
                <p className="mt-1 text-xs text-muted">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
