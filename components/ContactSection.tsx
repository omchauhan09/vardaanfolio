"use client";

import React, { useState } from "react";
import {
  ArrowUpRight,
  CheckCircle2,
  Download,
  Mail,
  MessageCircle,
  Send,
} from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";

type FormStatus = "idle" | "submitting" | "success" | "error" | "unconfigured";

export function ContactSection() {
  const { person, socials, contactForm } = PORTFOLIO_DATA;
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;

    if (contactForm.formspreeEndpoint.includes("YOUR_FORMSPREE_ID")) {
      setStatus("unconfigured");
      return;
    }

    setStatus("submitting");
    setErrorMessage("");

    try {
      const formData = new FormData(form);
      const response = await fetch(contactForm.formspreeEndpoint, {
        method: "POST",
        body: formData,
        headers: {
          Accept: "application/json",
        },
      });

      if (response.ok) {
        setStatus("success");
        form.reset();
      } else {
        const data = await response.json().catch(() => ({}));
        setErrorMessage(
          data?.errors?.[0]?.message ||
            "Could not submit right now. Please email or message on WhatsApp directly."
        );
        setStatus("error");
      }
    } catch {
      setErrorMessage(
        "Network error while sending message. Please use the direct email or WhatsApp links."
      );
      setStatus("error");
    }
  };

  return (
    <section
      id="contact"
      className="mx-auto max-w-7xl border-t border-border px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
    >
      <div className="grid gap-10 lg:grid-cols-12">
        {/* Left: Direct channels & Rate Card */}
        <div className="lg:col-span-5">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
            08 / Contact &amp; Booking
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            Let&apos;s Make Something Worth Watching
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
            Share your project brief, shoot dates, or editing timeline. Usually
            responds within 24 hours.
          </p>

          {/* Direct Links */}
          <div className="mt-8 space-y-3">
            <a
              href={`mailto:${person.email}`}
              className="flex items-center justify-between rounded-xl border border-border bg-surface px-4 py-3.5 transition-colors hover:border-accent"
            >
              <span className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-accent" aria-hidden="true" />
                <span>
                  <span className="block font-mono text-[11px] uppercase text-muted">
                    Email
                  </span>
                  <span className="text-sm font-medium text-ink">
                    {person.emailDisplay}
                  </span>
                </span>
              </span>
              <ArrowUpRight className="h-4 w-4 text-muted" aria-hidden="true" />
            </a>

            <a
              href={`https://wa.me/${person.whatsappNumber}?text=Hi%20Vardaan%2C%20I%27d%20like%20to%20discuss%20a%20video%20project.`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between rounded-xl border border-border bg-surface px-4 py-3.5 transition-colors hover:border-accent"
            >
              <span className="flex items-center gap-3">
                <MessageCircle
                  className="h-4 w-4 text-accent"
                  aria-hidden="true"
                />
                <span>
                  <span className="block font-mono text-[11px] uppercase text-muted">
                    WhatsApp
                  </span>
                  <span className="text-sm font-medium text-ink">
                    {person.whatsappDisplay}
                  </span>
                </span>
              </span>
              <ArrowUpRight className="h-4 w-4 text-muted" aria-hidden="true" />
            </a>

            <a
              href={person.resumeUrl}
              download
              className="flex items-center justify-between rounded-xl border border-accent/40 bg-accent-muted px-4 py-3.5 transition-colors hover:border-accent"
            >
              <span className="flex items-center gap-3">
                <Download className="h-4 w-4 text-accent" aria-hidden="true" />
                <span className="text-sm font-semibold text-ink">
                  {person.resumeLabel}
                </span>
              </span>
              <span className="font-mono text-[11px] uppercase text-accent">
                PDF
              </span>
            </a>
          </div>

          {/* Social links */}
          <div className="mt-8">
            <p className="font-mono text-xs uppercase tracking-wider text-muted">
              Elsewhere
            </p>
            <div className="mt-3 flex flex-wrap gap-2.5">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-3.5 py-1.5 text-xs font-medium text-ink transition-colors hover:border-accent hover:text-accent"
                >
                  {social.label}
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Formspree Form */}
        <div className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-border bg-surface p-6 sm:p-8"
          >
            {/* Formspree spam honeypot */}
            <input type="text" name="_gotcha" className="hidden" tabIndex={-1} autoComplete="off" />

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block font-mono text-xs uppercase tracking-wider text-muted"
                >
                  Your Name *
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  placeholder="Alex Rivera"
                  className="mt-2 w-full rounded-xl border border-border bg-canvas px-4 py-3 text-sm text-ink placeholder:text-muted/60 focus:border-accent focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block font-mono text-xs uppercase tracking-wider text-muted"
                >
                  Email Address *
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  placeholder="alex@brand.com"
                  className="mt-2 w-full rounded-xl border border-border bg-canvas px-4 py-3 text-sm text-ink placeholder:text-muted/60 focus:border-accent focus:outline-none"
                />
              </div>
            </div>

            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-service"
                  className="block font-mono text-xs uppercase tracking-wider text-muted"
                >
                  Project Type
                </label>
                <select
                  id="contact-service"
                  name="projectType"
                  defaultValue="Video Editing"
                  className="mt-2 w-full rounded-xl border border-border bg-canvas px-4 py-3 text-sm text-ink focus:border-accent focus:outline-none"
                >
                  <option value="Video Editing">Video Editing (YouTube / Reels)</option>
                  <option value="Cinematography">Cinematography / Shoot</option>
                  <option value="Commercial / Brand Film">Commercial / Brand Film</option>
                  <option value="Color Grading">Color Grading</option>
                  <option value="Travel Film">Travel / Expedition Film</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="contact-budget"
                  className="block font-mono text-xs uppercase tracking-wider text-muted"
                >
                  Estimated Budget / Retainer
                </label>
                <input
                  id="contact-budget"
                  name="budget"
                  type="text"
                  placeholder="e.g. $1,500 – $3,000 or Monthly"
                  className="mt-2 w-full rounded-xl border border-border bg-canvas px-4 py-3 text-sm text-ink placeholder:text-muted/60 focus:border-accent focus:outline-none"
                />
              </div>
            </div>

            <div className="mt-5">
              <label
                htmlFor="contact-message"
                className="block font-mono text-xs uppercase tracking-wider text-muted"
              >
                Project Brief, Links &amp; Timeline *
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                required
                placeholder="Tell me about your story, deliverables, reference links, and target deadline..."
                className="mt-2 w-full rounded-xl border border-border bg-canvas px-4 py-3 text-sm text-ink placeholder:text-muted/60 focus:border-accent focus:outline-none"
              />
            </div>

            {/* Status Feedback */}
            {status === "success" && (
              <div
                role="status"
                className="mt-5 flex items-center gap-2.5 rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-400"
              >
                <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                Message sent! Thank you for reaching out—Vardaan will reply soon.
              </div>
            )}

            {status === "unconfigured" && (
              <div
                role="status"
                className="mt-5 rounded-xl border border-accent/40 bg-accent-muted px-4 py-3 text-xs leading-relaxed text-ink"
              >
                <strong>Formspree setup pending:</strong> Replace{" "}
                <code className="font-mono text-accent">YOUR_FORMSPREE_ID</code>{" "}
                in <code className="font-mono">data/portfolio.ts</code> to
                enable live form submissions, or reach out via Email / WhatsApp
                on the left.
              </div>
            )}

            {status === "error" && (
              <div
                role="alert"
                className="mt-5 rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-400"
              >
                {errorMessage}
              </div>
            )}

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <p className="font-mono text-[11px] text-muted">
                Powered by Formspree · Protected against spam
              </p>

              <button
                type="submit"
                disabled={status === "submitting"}
                className="inline-flex items-center gap-2 rounded-full bg-accent-solid px-6 py-3 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-60 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                {status === "submitting" ? "Sending..." : "Send Inquiry"}
                <Send className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
