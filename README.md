# Vardaan Chauhan — Video Editor, Cinematographer & Filmmaker Portfolio

A production-ready, mobile-first portfolio website built with **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS**, featuring a **Deep Slate + Terracotta Crimson** cinema-inspired palette (with an optional light theme toggle).

All copy, projects, gear, journeys, testimonials, and links are centralized in [`data/portfolio.ts`](./data/portfolio.ts) so you can update content without touching any UI code.

---

## 1. Quick Start (Run Locally)

### Prerequisites
- **Node.js 18.18+** (tested on Node v22)
- **npm**

### Commands
```bash
# Install dependencies
npm install

# Run development server (http://localhost:3000)
npm run dev

# Build for production
npm run build

# Start production server locally
npm start

# Lint code
npm run lint
```

---

## 2. How to Edit Content

Open [`data/portfolio.ts`](./data/portfolio.ts). Every `[PLACEHOLDER]` item is marked clearly:

- **Personal Info & Tagline:** Edit `PORTFOLIO_DATA.person` (`tagline`, `availability`, `location`, `email`, `whatsappNumber`, `resumeUrl`).
- **Showreel:** Edit `PORTFOLIO_DATA.showreel` (`videoProvider`: `"youtube"` or `"vimeo"`, `videoId`, `posterImage`, `duration`).
- **Featured Projects (6–9 recommended):** Add, remove, or edit objects inside `PORTFOLIO_DATA.projects`.
  - Categories: `"Edits"`, `"Cinematography"`, `"Short films"`, `"Ads/Promo"`, `"Travel films"`.
  - Each project automatically gets both a lightbox modal and a dedicated SEO route at `/work/[slug]`.
- **Travel Journeys:** Edit `PORTFOLIO_DATA.journeys` (destination, coordinates, `mapPin` percentage `{ x, y }`, story, 3 photos, and trip film ID).
- **Before / After Color Grading:** Edit `PORTFOLIO_DATA.gradeComparisons` (`rawImage` and `gradedImage`).
- **Skills & Gear:** Edit `PORTFOLIO_DATA.gearGroups`.
- **About, Testimonials, Services & Process:** Edit `about`, `testimonials`, `collaborators`, `services`, and `processSteps`.
- **SEO & Domain:** Update `PORTFOLIO_DATA.seo.siteUrl` to your final domain (used for `sitemap.xml`, `robots.txt`, and Open Graph tags).

---

## 3. Setting Up the Contact Form (Formspree)

1. Sign up for a free account at [formspree.io](https://formspree.io/).
2. Create a new form and copy your form endpoint (looks like `https://formspree.io/f/xxxxxxxx`).
3. Open [`data/portfolio.ts`](./data/portfolio.ts) and replace `YOUR_FORMSPREE_ID`:
   ```ts
   contactForm: {
     formspreeEndpoint: "https://formspree.io/f/your_actual_id",
   },
   ```
4. Submit a test inquiry on your live or local site and confirm receipt in Formspree.

---

## 4. Assets Checklist (What You Need to Provide)

Replace the generated `[PLACEHOLDER]` WebP files in `public/images/` and PDF in `public/assets/` with your real media (keep filenames the same or update paths in `data/portfolio.ts`):

### Videos (Hosted on YouTube or Vimeo — No Heavy Self-Hosted Files)
- [ ] **Showreel (30–60s)** — YouTube or Vimeo video ID (`showreel.videoId`)
- [ ] **6–9 Project Videos** — YouTube or Vimeo video IDs (`projects[].videoId`)
- [ ] **4 Travel Films** — YouTube or Vimeo video IDs (`journeys[].videoId`)

### Photos & Stills (Export as `.webp` for best speed)
- [ ] **Showreel Poster:** `public/images/showreel-poster.webp` (`1280×720` or `1920×1080`)
- [ ] **Open Graph Social Cover:** `public/images/og-cover.webp` (`1200×630`)
- [ ] **Portrait Photo (About section):** `public/images/vardaan-portrait.webp` (`960×1200`, 4:5 vertical)
- [ ] **Project Thumbnails (8 files):** `public/images/project-*.webp` (`1280×720`, 16:9)
- [ ] **Behind-the-Scenes Stills:** `public/images/bts-1.webp`, `bts-2.webp` (or per-project BTS stills)
- [ ] **Journey Photos (3 per trip):** `public/images/journey-*.webp` (`1200×900`, 4:3)
- [ ] **Color Grading Pairs (exact same frame exported twice):**
  - `public/images/grade-raw-1.webp` & `public/images/grade-final-1.webp` (`1280×720`)
  - `public/images/grade-raw-2.webp` & `public/images/grade-final-2.webp` (`1280×720`)

### Brand & Documents
- [ ] **Logo / Monogram (Optional):** Currently renders a crisp `VC` monogram badge in `Navbar.tsx`; can be swapped for an SVG logo mark.
- [ ] **Rate Card & Resume PDF:** Replace `public/assets/vardaan-chauhan-rate-card-placeholder.pdf`.

---

## 5. Free Deployment on Vercel

1. Push this repository to a GitHub, GitLab, or Bitbucket repository.
2. Go to [vercel.com](https://vercel.com/) and sign in with your Git provider.
3. Click **Add New → Project** and select your repository.
4. Keep the default **Next.js** framework preset (`npm run build`). No extra environment variables are required.
5. Click **Deploy**. Your site will be live on a free `*.vercel.app` URL in ~1 minute.
6. *(Optional)* Add a custom domain under **Project Settings → Domains** and update `PORTFOLIO_DATA.seo.siteUrl` in `data/portfolio.ts`.

---

## Related Documentation
- [`decision.md`](./decision.md) — Design, architecture, and technology decisions
- [`flow.md`](./flow.md) — User journeys, data flow, and system diagrams
