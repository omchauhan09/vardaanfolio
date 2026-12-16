import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";

export function Footer() {
  const { person, socials } = PORTFOLIO_DATA;

  return (
    <footer className="border-t border-border bg-surface/50">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 py-10 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div>
          <p className="font-display text-base font-semibold text-ink">
            {person.name}
          </p>
          <p className="mt-1 font-mono text-xs text-muted">
            © {new Date().getFullYear()} {person.name}. All rights reserved.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-5">
          {socials.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-medium text-muted transition-colors hover:text-accent"
            >
              {social.label}
            </a>
          ))}

          <Link
            href="/#top"
            aria-label="Back to top"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border bg-surface text-muted transition-colors hover:border-accent hover:text-accent"
          >
            <ArrowUp className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </footer>
  );
}
