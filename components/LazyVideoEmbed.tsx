"use client";

import { useState } from "react";
import Image from "next/image";
import { Play } from "lucide-react";

interface LazyVideoEmbedProps {
  provider: "youtube" | "vimeo";
  videoId: string;
  title: string;
  posterSrc: string;
  posterAlt: string;
  duration?: string;
  /** If true, mounts iframe immediately (used inside opened modal) */
  autoPlayOnMount?: boolean;
  priority?: boolean;
}

function buildEmbedUrl(
  provider: "youtube" | "vimeo",
  videoId: string,
  autoplay: boolean
): string {
  if (provider === "vimeo") {
    return `https://player.vimeo.com/video/${videoId}?autoplay=${
      autoplay ? 1 : 0
    }&title=0&byline=0&portrait=0`;
  }
  return `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=${
    autoplay ? 1 : 0
  }&rel=0&modestbranding=1`;
}

export function LazyVideoEmbed({
  provider,
  videoId,
  title,
  posterSrc,
  posterAlt,
  duration,
  autoPlayOnMount = false,
  priority = false,
}: LazyVideoEmbedProps) {
  const [isLoaded, setIsLoaded] = useState(autoPlayOnMount);

  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-border bg-surface">
      {isLoaded ? (
        <iframe
          src={buildEmbedUrl(provider, videoId, true)}
          title={title}
          className="h-full w-full"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          loading="lazy"
        />
      ) : (
        <button
          type="button"
          onClick={() => setIsLoaded(true)}
          className="group relative block h-full w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          <span className="sr-only">Play video: </span>
          <Image
            src={posterSrc}
            alt={posterAlt}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1280px) 85vw, 1120px"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
            priority={priority}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-black/25 transition-opacity group-hover:opacity-90" />

          {/* Center play control */}
          <span className="absolute inset-0 flex items-center justify-center">
            <span className="flex h-16 w-16 items-center justify-center rounded-full border border-white/30 bg-black/60 text-white backdrop-blur-md transition-all duration-300 group-hover:scale-110 group-hover:border-accent group-hover:bg-accent sm:h-20 sm:w-20">
              <Play
                className="ml-1 h-7 w-7 fill-current sm:h-8 sm:w-8"
                aria-hidden="true"
              />
            </span>
          </span>

          {/* Bottom metadata bar */}
          <span className="absolute bottom-3 left-4 right-4 flex items-center justify-between gap-3 sm:bottom-5 sm:left-6 sm:right-6">
            <span className="font-mono text-xs uppercase tracking-widest text-white/90">
              {title}
            </span>
            {duration && (
              <span className="rounded-full border border-white/20 bg-black/65 px-2.5 py-0.5 font-mono text-xs text-white/90 backdrop-blur-sm">
                {duration}
              </span>
            )}
          </span>
        </button>
      )}
    </div>
  );
}
