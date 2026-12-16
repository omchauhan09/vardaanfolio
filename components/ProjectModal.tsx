"use client";

import { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, X } from "lucide-react";
import { ProjectItem } from "@/data/portfolio";
import { LazyVideoEmbed } from "./LazyVideoEmbed";

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/80 p-3 backdrop-blur-sm sm:p-6 lg:p-10"
      onClick={onClose}
    >
      <div
        className="relative my-auto w-full max-w-4xl overflow-hidden rounded-2xl border border-border bg-surface shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-start justify-between gap-4 border-b border-border px-5 py-4 sm:px-7">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-accent">
              {project.category} · {project.formatTag} · {project.year}
            </p>
            <h3
              id="project-modal-title"
              className="mt-1 font-display text-xl font-bold text-ink sm:text-2xl"
            >
              {project.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border bg-elevated text-muted transition-colors hover:border-accent hover:text-ink focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="space-y-7 p-5 sm:p-7">
          <LazyVideoEmbed
            provider={project.videoProvider}
            videoId={project.videoId}
            title={project.title}
            posterSrc={project.thumbnail}
            posterAlt={project.thumbnailAlt}
            duration={project.duration}
            autoPlayOnMount
          />

          {/* Metadata grid */}
          <div className="grid gap-4 rounded-xl border border-border bg-elevated/60 p-4 sm:grid-cols-3 sm:p-5">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-wider text-muted">
                Client / Production
              </p>
              <p className="mt-1 text-sm font-medium text-ink">
                {project.client}
              </p>
            </div>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-wider text-muted">
                Role
              </p>
              <p className="mt-1 text-sm font-medium text-ink">
                {project.role}
              </p>
            </div>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-wider text-muted">
                Tools
              </p>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {project.tools.map((tool) => (
                  <span
                    key={tool}
                    className="rounded-md border border-border bg-surface px-2 py-0.5 font-mono text-[11px] text-ink"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Goal & Result */}
          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <h4 className="font-mono text-xs uppercase tracking-wider text-accent">
                Brief & Creative Goal
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {project.goal}
              </p>
            </div>
            <div>
              <h4 className="font-mono text-xs uppercase tracking-wider text-accent">
                Outcome & Result
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-ink">
                {project.result}
              </p>
            </div>
          </div>

          {/* Behind the scenes */}
          {project.btsImages.length > 0 && (
            <div>
              <h4 className="font-mono text-xs uppercase tracking-wider text-muted">
                Behind the Scenes & Timeline Stills
              </h4>
              <div className="mt-3 grid gap-4 sm:grid-cols-2">
                {project.btsImages.map((img, idx) => (
                  <figure
                    key={idx}
                    className="overflow-hidden rounded-xl border border-border bg-elevated"
                  >
                    <div className="relative aspect-video w-full">
                      <Image
                        src={img.src}
                        alt={img.alt}
                        fill
                        sizes="(max-width: 640px) 100vw, 420px"
                        className="object-cover"
                      />
                    </div>
                    <figcaption className="px-3.5 py-2.5 text-xs text-muted">
                      {img.caption}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          )}

          {/* Footer CTA */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border pt-5">
            <Link
              href={`/work/${project.slug}`}
              className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-muted underline-offset-4 hover:text-ink hover:underline"
            >
              Open standalone project URL
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>

            <Link
              href="/#contact"
              onClick={onClose}
              className="inline-flex items-center gap-2 rounded-full bg-accent-solid px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-accent-hover"
            >
              Book a project like this
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
