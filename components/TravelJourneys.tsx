"use client";

import { useState } from "react";
import Image from "next/image";
import { Compass, MapPin } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { LazyVideoEmbed } from "./LazyVideoEmbed";

export function TravelJourneys() {
  const [activeId, setActiveId] = useState(PORTFOLIO_DATA.journeys[0].id);

  const activeJourney =
    PORTFOLIO_DATA.journeys.find((j) => j.id === activeId) ??
    PORTFOLIO_DATA.journeys[0];

  return (
    <section
      id="journeys"
      className="mx-auto max-w-7xl border-t border-border px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
    >
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
            02 / Travel &amp; Field Notes
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            Journeys in Motion
          </h2>
        </div>
        <p className="max-w-md text-sm leading-relaxed text-muted">
          Select a pin on the map or a destination tab to explore field stories,
          location stills, and travel films from each expedition.
        </p>
      </div>

      {/* Interactive Journey Map + Destination Selector */}
      <div className="mt-10 grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-5">
          {/* Stylized lightweight SVG world/coordinate canvas */}
          <div className="relative overflow-hidden rounded-2xl border border-border bg-surface p-5">
            <div className="mb-3 flex items-center justify-between text-xs text-muted">
              <span className="inline-flex items-center gap-1.5 font-mono uppercase tracking-wider">
                <Compass className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                Expedition Log
              </span>
              <span className="font-mono">{activeJourney.coordinates}</span>
            </div>

            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-border bg-canvas">
              {/* Subtle topographic grid + stylized landmass silhouettes */}
              <svg
                viewBox="0 0 800 450"
                className="h-full w-full text-border"
                aria-hidden="true"
              >
                <defs>
                  <pattern
                    id="map-grid"
                    width="40"
                    height="40"
                    patternUnits="userSpaceOnUse"
                  >
                    <path
                      d="M 40 0 L 0 0 0 40"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="0.6"
                      strokeOpacity="0.45"
                    />
                  </pattern>
                </defs>
                <rect width="800" height="450" fill="url(#map-grid)" />
                {/* Simplified minimalist continents for visual orientation */}
                <g fill="currentColor" fillOpacity="0.32">
                  {/* North America */}
                  <path d="M90,75 L220,65 L260,120 L215,195 L165,215 L120,165 Z" />
                  {/* South America */}
                  <path d="M195,235 L255,245 L285,310 L235,405 L195,380 L185,295 Z" />
                  {/* Europe & Africa */}
                  <path d="M365,85 L445,75 L465,135 L385,155 Z" />
                  <path d="M375,175 L475,170 L505,255 L445,355 L395,320 L370,235 Z" />
                  {/* Asia */}
                  <path d="M460,70 L680,75 L715,165 L635,235 L535,230 L485,155 Z" />
                  {/* Oceania */}
                  <path d="M615,295 L705,295 L715,360 L635,365 Z" />
                </g>

                {/* Flight arc connecting locations */}
                <path
                  d="M216,360 Q360,180 408,130 T552,175 T672,166"
                  fill="none"
                  stroke="var(--accent)"
                  strokeWidth="1.5"
                  strokeDasharray="4 6"
                  strokeOpacity="0.5"
                />
              </svg>

              {/* Interactive Pins */}
              {PORTFOLIO_DATA.journeys.map((journey) => {
                const isSelected = journey.id === activeJourney.id;
                return (
                  <button
                    key={journey.id}
                    type="button"
                    onClick={() => setActiveId(journey.id)}
                    style={{
                      left: `${journey.mapPin.x}%`,
                      top: `${journey.mapPin.y}%`,
                    }}
                    aria-label={`Select journey: ${journey.destination}`}
                    aria-pressed={isSelected}
                    className={`group absolute -translate-x-1/2 -translate-y-1/2 focus:outline-none`}
                  >
                    <span
                      className={`flex h-7 w-7 items-center justify-center rounded-full border transition-all ${
                        isSelected
                          ? "scale-110 border-white bg-accent-solid text-white shadow-lg"
                          : "border-border bg-surface/90 text-muted hover:border-accent hover:text-accent"
                      }`}
                    >
                      <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Destination List */}
            <div className="mt-4 grid grid-cols-2 gap-2.5">
              {PORTFOLIO_DATA.journeys.map((journey) => {
                const isSelected = journey.id === activeJourney.id;
                return (
                  <button
                    key={journey.id}
                    type="button"
                    onClick={() => setActiveId(journey.id)}
                    aria-pressed={isSelected}
                    className={`rounded-xl border px-3.5 py-3 text-left transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                      isSelected
                        ? "border-accent bg-accent-muted"
                        : "border-border bg-elevated/40 hover:border-accent/40"
                    }`}
                  >
                    <p className="font-display text-sm font-semibold text-ink">
                      {journey.destination}
                    </p>
                    <p className="mt-0.5 font-mono text-[11px] text-muted">
                      {journey.region} · {journey.year}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Active Journey Story, Stills & Film */}
        <div className="space-y-6 lg:col-span-7">
          <div className="rounded-2xl border border-border bg-surface p-5 sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="font-mono text-xs uppercase tracking-widest text-accent">
                  {activeJourney.region} · {activeJourney.year}
                </p>
                <h3 className="mt-1 font-display text-2xl font-bold text-ink">
                  {activeJourney.destination}
                </h3>
              </div>
              <span className="rounded-full border border-border bg-elevated px-3 py-1 font-mono text-xs text-muted">
                {activeJourney.coordinates}
              </span>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
              {activeJourney.story}
            </p>

            {/* 3 Photos from trip */}
            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {activeJourney.photos.map((photo, idx) => (
                <figure
                  key={idx}
                  className="overflow-hidden rounded-xl border border-border bg-elevated"
                >
                  <div className="relative aspect-[4/3] w-full">
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, 240px"
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="px-3 py-2 text-[11px] text-muted">
                    {photo.caption}
                  </figcaption>
                </figure>
              ))}
            </div>

            {/* Film from this trip */}
            <div className="mt-6">
              <p className="mb-2.5 font-mono text-xs uppercase tracking-wider text-muted">
                Film from this trip
              </p>
              <LazyVideoEmbed
                key={activeJourney.id}
                provider={activeJourney.videoProvider}
                videoId={activeJourney.videoId}
                title={activeJourney.filmTitle}
                posterSrc={activeJourney.photos[0].src}
                posterAlt={activeJourney.photos[0].alt}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
