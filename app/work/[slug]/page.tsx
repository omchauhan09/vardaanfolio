import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { LazyVideoEmbed } from "@/components/LazyVideoEmbed";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return PORTFOLIO_DATA.projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = PORTFOLIO_DATA.projects.find((p) => p.slug === slug);
  if (!project) return {};

  return {
    title: project.title,
    description: `${project.role} — ${project.goal}`,
    openGraph: {
      title: project.title,
      description: project.goal,
      images: [{ url: project.thumbnail }],
    },
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = PORTFOLIO_DATA.projects.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <article className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-20 lg:px-8">
      <Link
        href="/#work"
        className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-muted transition-colors hover:text-accent"
      >
        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
        Back to all projects
      </Link>

      <header className="mt-6">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
          {project.category} · {project.formatTag} · {project.year}
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-5xl">
          {project.title}
        </h1>
      </header>

      <div className="mt-8">
        <LazyVideoEmbed
          provider={project.videoProvider}
          videoId={project.videoId}
          title={project.title}
          posterSrc={project.thumbnail}
          posterAlt={project.thumbnailAlt}
          duration={project.duration}
          priority
        />
      </div>

      <div className="mt-8 grid gap-5 rounded-2xl border border-border bg-surface p-6 sm:grid-cols-3">
        <div>
          <p className="font-mono text-xs uppercase tracking-wider text-muted">
            Client
          </p>
          <p className="mt-1 text-sm font-semibold text-ink">{project.client}</p>
        </div>
        <div>
          <p className="font-mono text-xs uppercase tracking-wider text-muted">
            Role
          </p>
          <p className="mt-1 text-sm font-semibold text-ink">{project.role}</p>
        </div>
        <div>
          <p className="font-mono text-xs uppercase tracking-wider text-muted">
            Tools
          </p>
          <div className="mt-1.5 flex flex-wrap gap-1.5">
            {project.tools.map((tool) => (
              <span
                key={tool}
                className="rounded-md border border-border bg-elevated px-2 py-0.5 font-mono text-xs text-ink"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-8 grid gap-8 sm:grid-cols-2">
        <section>
          <h2 className="font-mono text-xs uppercase tracking-wider text-accent">
            Client Goal
          </h2>
          <p className="mt-2 text-base leading-relaxed text-muted">
            {project.goal}
          </p>
        </section>
        <section>
          <h2 className="font-mono text-xs uppercase tracking-wider text-accent">
            Result &amp; Impact
          </h2>
          <p className="mt-2 text-base leading-relaxed text-ink">
            {project.result}
          </p>
        </section>
      </div>

      {project.btsImages.length > 0 && (
        <section className="mt-12">
          <h2 className="font-mono text-xs uppercase tracking-wider text-muted">
            Behind the Scenes
          </h2>
          <div className="mt-4 grid gap-5 sm:grid-cols-2">
            {project.btsImages.map((img, idx) => (
              <figure
                key={idx}
                className="overflow-hidden rounded-xl border border-border bg-surface"
              >
                <div className="relative aspect-video w-full">
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, 480px"
                    className="object-cover"
                  />
                </div>
                <figcaption className="px-4 py-3 text-xs text-muted">
                  {img.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}

      <div className="mt-12 flex justify-end border-t border-border pt-8">
        <Link
          href="/#contact"
          className="inline-flex items-center gap-2 rounded-full bg-accent-solid px-6 py-3 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-accent-hover"
        >
          Discuss a similar project
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
