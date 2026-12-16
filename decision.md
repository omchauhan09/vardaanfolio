# Architecture & Design Decisions (`decision.md`)

This document records the key technical, UX, and design decisions made while building Vardaan Chauhan's portfolio website.

---

## 1. Visual System: Deep Slate + Terracotta Crimson
- **Decision:** Default dark theme (`#0C0D10` canvas, `#15171D` elevated cards, `#F5F5F7` primary text) paired with a single **Terracotta Crimson** accent (`#E05A47`) and an optional light theme toggle (`#FAFAFA` / `#C84331`).
- **Why:**
  - Colorists, cinematographers, and editors evaluate footage best against neutral dark charcoal rather than pure `#000000` (which exaggerates contrast) or bright white (which causes eye strain and washes out dark stills).
  - Terracotta Crimson evokes camera tally lights and warm cinema practicals without clashing with teal/blue/amber film stills.
  - A zero-flash inline script in `app/layout.tsx` reads `localStorage` before hydration so returning light-theme visitors do not see a dark-to-light flash.

## 2. Typography Pairing (`next/font/google`)
- **Decision:** `Syne` (display headings), `Plus Jakarta Sans` (body/UI), and `JetBrains Mono` (timecodes, coordinates, gear specs).
- **Why:**
  - `next/font/google` self-hosts fonts at build time, eliminating external Google Fonts network round-trips and preventing Cumulative Layout Shift (CLS).
  - `Syne` provides strong editorial character at display sizes while `Plus Jakarta Sans` ensures crisp readability on mobile viewports.

## 3. Video Performance Strategy: Facade Lazy Embed (`LazyVideoEmbed.tsx`)
- **Decision:** Render a lightweight `.webp` poster thumbnail inside a fixed `aspect-video` container and mount the YouTube (`youtube-nocookie.com`) or Vimeo iframe **only when the visitor clicks Play** (or opens a project modal).
- **Why:**
  - Mounting 8+ YouTube/Vimeo iframes on initial page load downloads megabytes of third-party player scripts and hurts Lighthouse Performance and Total Blocking Time (TBT).
  - Using `youtube-nocookie.com` improves visitor privacy and reduces cookie overhead.
  - Fixed `aspect-video` containers guarantee `0` layout shift (CLS).

## 4. Hybrid Project Viewing: Lightbox Modal + `/work/[slug]` Pages
- **Decision:** Clicking a project card opens an accessible lightbox modal (`ProjectModal.tsx`) for instant viewing without losing scroll position, while also exposing a standalone `/work/[slug]` static page for each project.
- **Why:**
  - Clients browsing a portfolio want instant video playback without full page reloads.
  - Production houses and recruiters frequently share direct links to a specific film or commercial case study—having static `/work/[slug]` routes included in `sitemap.xml` enables SEO indexing and clean link sharing.

## 5. Single-Source Content File (`data/portfolio.ts`)
- **Decision:** Store all text, `[PLACEHOLDER]` fields, projects, journeys, gear, testimonials, services, and contact settings in a strongly typed TypeScript file (`data/portfolio.ts`).
- **Why:**
  - TypeScript catches missing fields or broken categories at build time while keeping content updates trivial for non-component edits.

## 6. Accessible Before / After Color Grading Slider (`BeforeAfterSlider.tsx`)
- **Decision:** Layer the Raw Log frame over the Graded frame using CSS `clip-path: inset(...)` driven by a full-overlay `<input type="range">` (`0–100`).
- **Why:**
  - Unlike custom drag listeners alone, a native `<input type="range">` works seamlessly with mouse drag, mobile touch swipes, screen readers, and keyboard arrow keys out of the box.
  - `clip-path` crops without resizing or squishing images, preventing reflow.

## 7. Contact Form Integration: Formspree
- **Decision:** Use client-side `fetch` submission to a configurable Formspree endpoint (`PORTFOLIO_DATA.contactForm.formspreeEndpoint`), with a spam honeypot (`_gotcha`) and explicit handling when the placeholder ID has not yet been replaced.
- **Why:**
  - Keeps the Next.js site 100% static/serverless-friendly for free Vercel hosting without managing backend SMTP credentials.
  - Gracefully guides the site owner if `YOUR_FORMSPREE_ID` is still set, while always offering immediate fallback channels (Email + WhatsApp).

## 8. Lightweight Bespoke SVG Journey Map
- **Decision:** Built a custom lightweight vector coordinate map inside `TravelJourneys.tsx` rather than importing Mapbox GL or Leaflet.
- **Why:**
  - Third-party map SDKs add 200KB–500KB+ of JS and require API tokens. A custom SVG map renders instantly with zero external API keys, matches the Deep Slate + Terracotta Crimson aesthetic, and keeps Lighthouse scores high.
