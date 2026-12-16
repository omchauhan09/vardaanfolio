# Application & User Flow (`flow.md`)

This document illustrates how visitors navigate the portfolio, how components interact, and how content updates flow from `data/portfolio.ts` to the rendered UI.

---

## 1. Visitor Journey & Conversion Flow

```mermaid
flowchart TD
    A["Visitor lands on / (Hero + Showreel)"] --> B{"Watches Showreel?"}
    B -- "Clicks Poster" --> C["LazyVideoEmbed mounts YouTube/Vimeo iframe"]
    B -- "Clicks Hire me" --> K["Scrolls to #contact"]
    A --> D["Explores #work (Filterable Grid: 8 Projects)"]
    D --> E["Clicks Project Card"]
    E --> F["ProjectModal opens (Video + Role + Tools + Result + BTS)"]
    F -- "Open standalone URL" --> G["/work/[slug] Static Case Study Page"]
    F -- "Book similar project" --> K
    D --> H["#journeys (Interactive Map Pins + Trip Story + Stills + Film)"]
    H --> I["#grade (Raw Log vs Graded Interactive Slider)"]
    I --> J["#gear -> #about -> #testimonials -> #services (4-Step Process)"]
    J --> K["#contact (Formspree Inquiry / Email / WhatsApp / Rate Card PDF)"]
```

---

## 2. Content & Data Flow (`data/portfolio.ts`)

```mermaid
flowchart LR
    Data["data/portfolio.ts (Single Source of Truth)"] --> Layout["app/layout.tsx (SEO, OG, JSON-LD)"]
    Data --> Sitemap["app/sitemap.ts (/work/[slug] URLs)"]
    Data --> Home["app/page.tsx"]
    Data --> WorkPage["app/work/[slug]/page.tsx"]
    Home --> Hero["Hero.tsx"]
    Home --> Work["FeaturedWork.tsx -> ProjectModal.tsx"]
    Home --> Journeys["TravelJourneys.tsx"]
    Home --> Grade["BeforeAfterSlider.tsx"]
    Home --> Gear["SkillsAndGear.tsx"]
    Home --> About["AboutSection.tsx"]
    Home --> Testimonials["Testimonials.tsx"]
    Home --> Services["ServicesAndProcess.tsx"]
    Home --> Contact["ContactSection.tsx"]
```

---

## 3. Lazy Video Playback Flow (Performance Guardrail)

1. **Initial Page Load:**
   - `LazyVideoEmbed` renders an optimized `<Image>` poster from `public/images/*.webp` with an accessible `<button>` overlay.
   - Zero YouTube/Vimeo `<iframe>` elements are mounted on first paint.
2. **User Clicks Play (or Opens `ProjectModal`):**
   - State flips `isLoaded = true`.
   - Component mounts `<iframe src="https://www.youtube-nocookie.com/embed/{id}?autoplay=1" ... />` (or `player.vimeo.com`).
3. **Modal Close:**
   - Closing `ProjectModal` (`X`, backdrop click, or `Esc`) unmounts the modal and stops video playback immediately.

---

## 4. Contact Form Submission Flow (Formspree)

1. Visitor fills out **Name**, **Email**, **Project Type**, **Budget**, and **Brief**, then clicks **Send Inquiry**.
2. `ContactSection.tsx` checks `PORTFOLIO_DATA.contactForm.formspreeEndpoint`:
   - If still `YOUR_FORMSPREE_ID`, displays a clear setup notice and directs the visitor to Email/WhatsApp.
   - If configured, sends `POST` with `FormData` and `Accept: application/json` to Formspree.
3. On HTTP `200 OK`: resets form and renders confirmation banner (`role="status"`).
4. On network or validation error: displays actionable error banner (`role="alert"`) without clearing user input.

---

## 5. Theme & Accessibility Flow

- **Default Theme:** Dark Slate (`<html class="dark">`) applied via blocking inline script in `app/layout.tsx` before paint.
- **Toggle:** Clicking the Sun/Moon button in `Navbar.tsx` toggles `.dark` on `<html>` and persists `"vc-theme"` in `localStorage`.
- **Reduced Motion:** `app/globals.css` disables smooth-scroll and transitions/animations when `@media (prefers-reduced-motion: reduce)` is active.
- **Keyboard Navigation:** Skip-to-content link, visible `:focus-visible` terracotta rings, `Esc` modal dismissal, and keyboard arrow-key support on the Before/After comparison range slider.
