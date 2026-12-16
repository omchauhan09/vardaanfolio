"use client";

import Link from "next/link";
import { ArrowDownRight, Play } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { LazyVideoEmbed } from "./LazyVideoEmbed";

export function Hero() {
  const { person, showreel } = PORTFOLIO_DATA;

  return (
    <section
      id="top"
      className="relative mx-auto max-w-7xl px-4 pb-16 pt-10 sm:px-6 sm:pb-24 sm:pt-16 lg:px-8"
    >
      {/* Subtle ambient glow behind showreel */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-12 -z-10 h-72 w-72 rounded-full bg-accent/10 blur-[110px]"
      />

      <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-8">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3.5 py-1.5">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            <span className="font-mono text-xs tracking-wide text-muted">
              {person.availability}
            </span>
          </div>

          <h1 className="font-display text-4xl font-bold leading-[1.02] tracking-tight text-ink sm:text-6xl lg:text-7xl">
            {person.name}
          </h1>

          <p className="mt-3 font-mono text-xs uppercase tracking-[0.2em] text-accent sm:text-sm">
            {person.roleLine}
          </p>

          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl">
            {person.tagline}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 lg:col-span-4 lg:justify-end">
          <Link
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full bg-accent-solid px-6 py-3.5 text-sm font-semibold uppercase tracking-wider text-white transition-colors hover:bg-accent-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
          >
            Hire me
            <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
          </Link>

          <a
            href="#showreel"
            className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-5 py-3.5 text-sm font-medium text-ink transition-colors hover:border-accent/60 hover:text-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <Play className="h-4 w-4 fill-current" aria-hidden="true" />
            Watch Reel ({showreel.duration})
          </a>
        </div>
      </div>

      {/* Showreel hero player */}
      <div id="showreel" className="mt-10 sm:mt-12">
        <LazyVideoEmbed
          provider={showreel.videoProvider}
          videoId={showreel.videoId}
          title={showreel.title}
          posterSrc={showreel.posterImage}
          posterAlt={showreel.posterAlt}
          duration={showreel.duration}
          priority
        />
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-muted">
          <span className="font-mono uppercase tracking-wider">
            {person.location}
          </span>
          <span className="font-mono">
            Click poster to load {showreel.videoProvider.toUpperCase()} player ·
            Zero autoplay bandwidth waste
          </span>
        </div>
      </div>
    </section>
  );
}
