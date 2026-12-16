"use client";

import { useState } from "react";
import Image from "next/image";
import { MoveHorizontal } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";

export function BeforeAfterSlider() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [sliderPos, setSliderPos] = useState(52);

  const comparison = PORTFOLIO_DATA.gradeComparisons[activeIndex];

  return (
    <section
      id="grade"
      className="mx-auto max-w-7xl border-t border-border px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
    >
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
            03 / Color Grading
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            Raw Log vs. Final Grade
          </h2>
        </div>

        {/* Comparison selector */}
        <div className="flex flex-wrap gap-2">
          {PORTFOLIO_DATA.gradeComparisons.map((item, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveIndex(index)}
                className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                  isActive
                    ? "border-accent-solid bg-accent-solid text-white"
                    : "border-border bg-surface text-muted hover:border-accent/50 hover:text-ink"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-10 rounded-2xl border border-border bg-surface p-4 sm:p-6">
        {/* Interactive Comparison Frame */}
        <div className="relative aspect-video w-full select-none overflow-hidden rounded-xl border border-border bg-black">
          {/* Graded (After) Layer — Full Background */}
          <Image
            src={comparison.gradedImage}
            alt={comparison.gradedAlt}
            fill
            sizes="(max-width: 768px) 100vw, 1180px"
            className="object-cover"
          />

          {/* Raw (Before) Layer — Clipped */}
          <div
            className="absolute inset-0"
            style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
          >
            <Image
              src={comparison.rawImage}
              alt={comparison.rawAlt}
              fill
              sizes="(max-width: 768px) 100vw, 1180px"
              className="object-cover"
            />
          </div>

          {/* Corner Labels */}
          <span className="pointer-events-none absolute left-4 top-4 rounded-full border border-white/20 bg-black/65 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-white backdrop-blur-sm">
            Raw / Log
          </span>
          <span className="pointer-events-none absolute right-4 top-4 rounded-full border border-accent-solid/40 bg-accent-solid px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-white backdrop-blur-sm">
            Graded Master
          </span>

          {/* Divider Line & Handle */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 top-0 w-0.5 bg-white shadow-[0_0_12px_rgba(0,0,0,0.8)]"
            style={{ left: `${sliderPos}%` }}
          >
            <div className="absolute left-1/2 top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-accent text-white shadow-xl">
              <MoveHorizontal className="h-4 w-4" />
            </div>
          </div>

          {/* Accessible Range Slider Overlay (Pointer + Touch + Arrow Keys) */}
          <label htmlFor="grade-slider" className="sr-only">
            Slide to compare raw log footage and color-graded output
          </label>
          <input
            id="grade-slider"
            type="range"
            min={0}
            max={100}
            value={sliderPos}
            onChange={(e) => setSliderPos(Number(e.target.value))}
            aria-label="Color grading comparison percentage"
            className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
          />
        </div>

        {/* Grade Metadata */}
        <div className="mt-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="font-mono text-xs text-accent">
              {comparison.cameraProfile}
            </p>
            <p className="mt-1 text-sm text-muted">{comparison.gradeNotes}</p>
          </div>
          <span className="shrink-0 font-mono text-xs text-muted">
            Split: {sliderPos}% Raw / {100 - sliderPos}% Graded
          </span>
        </div>
      </div>
    </section>
  );
}
