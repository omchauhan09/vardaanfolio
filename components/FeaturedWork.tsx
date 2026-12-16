"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { Play } from "lucide-react";
import {
  PORTFOLIO_DATA,
  ProjectCategory,
  ProjectItem,
} from "@/data/portfolio";
import { ProjectModal } from "./ProjectModal";

export function FeaturedWork() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  const filteredProjects = useMemo(() => {
    if (activeCategory === "All") return PORTFOLIO_DATA.projects;
    return PORTFOLIO_DATA.projects.filter(
      (project) => project.category === activeCategory
    );
  }, [activeCategory]);

  return (
    <section
      id="work"
      className="mx-auto max-w-7xl border-t border-border px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
    >
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
            01 / Featured Work
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            Selected Films &amp; Cuts
          </h2>
        </div>

        {/* Category filter tabs */}
        <div
          role="group"
          aria-label="Filter projects by category"
          className="flex flex-wrap gap-2"
        >
          {PORTFOLIO_DATA.categories.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveCategory(category)}
                className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                  isActive
                    ? "border-accent-solid bg-accent-solid text-white"
                    : "border-border bg-surface text-muted hover:border-accent/50 hover:text-ink"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      {/* Project grid */}
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filteredProjects.map((project) => (
          <article
            key={project.slug}
            className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-surface transition-colors hover:border-accent/60"
          >
            <button
              type="button"
              onClick={() => setSelectedProject(project)}
              className="relative aspect-video w-full overflow-hidden bg-elevated text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <span className="sr-only">Open project details for {project.title} — </span>
              <Image
                src={project.thumbnail}
                alt={project.thumbnailAlt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent opacity-80 transition-opacity group-hover:opacity-95" />

              {/* Top badges */}
              <div className="absolute left-3.5 right-3.5 top-3.5 flex items-center justify-between gap-2">
                <span className="rounded-full border border-white/15 bg-black/60 px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-wider text-white backdrop-blur-sm">
                  {project.category}
                </span>
                <span className="rounded-full border border-white/15 bg-black/60 px-2.5 py-0.5 font-mono text-[11px] text-white backdrop-blur-sm">
                  {project.duration}
                </span>
              </div>

              {/* Hover play pill */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-accent text-white shadow-lg">
                  <Play className="ml-0.5 h-5 w-5 fill-current" aria-hidden="true" />
                </span>
              </div>

              <div className="absolute bottom-3 left-3.5 right-3.5">
                <span className="font-mono text-[11px] text-white/80">
                  {project.formatTag} · {project.year}
                </span>
              </div>
            </button>

            <div className="flex flex-1 flex-col justify-between p-5">
              <div>
                <h3 className="font-display text-lg font-semibold leading-snug text-ink transition-colors group-hover:text-accent">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="text-left focus:outline-none"
                  >
                    {project.title}
                  </button>
                </h3>
                <p className="mt-1.5 text-xs font-medium text-muted">
                  {project.role}
                </p>
              </div>

              <div className="mt-4 border-t border-border pt-3.5">
                <p className="line-clamp-2 text-xs leading-relaxed text-muted">
                  <span className="font-semibold text-ink">Impact: </span>
                  {project.result}
                </p>
              </div>
            </div>
          </article>
        ))}
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
