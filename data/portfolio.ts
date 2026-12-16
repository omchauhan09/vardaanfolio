export type ProjectCategory =
  | "All"
  | "Edits"
  | "Cinematography"
  | "Short films"
  | "Ads/Promo"
  | "Travel films";

export interface BTSImage {
  src: string;
  alt: string;
  caption: string;
}

export interface ProjectItem {
  slug: string;
  title: string;
  category: Exclude<ProjectCategory, "All">;
  formatTag: string;
  year: string;
  duration: string;
  thumbnail: string;
  thumbnailAlt: string;
  videoProvider: "youtube" | "vimeo";
  videoId: string;
  role: string;
  tools: string[];
  client: string;
  goal: string;
  result: string;
  btsImages: BTSImage[];
}

export interface JourneyItem {
  id: string;
  destination: string;
  region: string;
  coordinates: string;
  /** Percentage position on the bespoke SVG journey map (0-100) */
  mapPin: { x: number; y: number };
  year: string;
  story: string;
  filmTitle: string;
  videoProvider: "youtube" | "vimeo";
  videoId: string;
  photos: {
    src: string;
    alt: string;
    caption: string;
  }[];
}

export interface GradeComparison {
  id: string;
  label: string;
  cameraProfile: string;
  gradeNotes: string;
  rawImage: string;
  rawAlt: string;
  gradedImage: string;
  gradedAlt: string;
}

export interface GearGroup {
  category: string;
  items: {
    name: string;
    spec: string;
  }[];
}

export interface TestimonialItem {
  quote: string;
  author: string;
  role: string;
  projectRef: string;
}

export interface ServiceItem {
  title: string;
  description: string;
  deliverables: string[];
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export const PORTFOLIO_DATA = {
  seo: {
    siteUrl: "https://vardaanchauhan.example.com",
    title: "Vardaan Chauhan — Video Editor, Cinematographer & Filmmaker",
    description:
      "[PLACEHOLDER] Portfolio of Vardaan Chauhan, a video editor, cinematographer, filmmaker, and traveller crafting cinematic brand films, YouTube documentaries, and visual travel stories.",
    ogImage: "/images/og-cover.webp",
  },

  person: {
    name: "Vardaan Chauhan",
    monogram: "VC",
    roleLine: "Video Editor · Cinematographer · Filmmaker · Traveller",
    tagline:
      "[PLACEHOLDER] Shaping raw light and movement into stories people feel—from commercial sets to 15,000-foot mountain passes.",
    availability: "[PLACEHOLDER] Open for freelance & production bookings — 2027",
    location: "[PLACEHOLDER] New Delhi & Mumbai, India · Available Worldwide",
    email: "hello.placeholder@vardaanchauhan.com",
    emailDisplay: "[PLACEHOLDER] hello.placeholder@vardaanchauhan.com",
    whatsappNumber: "919999900000",
    whatsappDisplay: "[PLACEHOLDER] +91 99999 00000",
    resumeUrl: "/assets/vardaan-chauhan-rate-card-placeholder.pdf",
    resumeLabel: "Download Rate Card & CV (PDF)",
  },

  /**
   * Formspree endpoint for the contact form.
   * Replace YOUR_FORMSPREE_ID with your live Formspree form ID (e.g., https://formspree.io/f/abcdwxyz).
   */
  contactForm: {
    formspreeEndpoint: "https://formspree.io/f/YOUR_FORMSPREE_ID",
  },

  socials: [
    {
      label: "Instagram",
      handle: "[PLACEHOLDER] @vardaanchauhan.film",
      href: "https://instagram.com/",
    },
    {
      label: "YouTube",
      handle: "[PLACEHOLDER] Vardaan Chauhan Films",
      href: "https://youtube.com/",
    },
    {
      label: "LinkedIn",
      handle: "[PLACEHOLDER] /in/vardaanchauhan",
      href: "https://linkedin.com/",
    },
    {
      label: "Vimeo",
      handle: "[PLACEHOLDER] vimeo.com/vardaanchauhan",
      href: "https://vimeo.com/",
    },
  ],

  showreel: {
    title: "[PLACEHOLDER] 2026 Director & Editor Showreel",
    duration: "00:52",
    videoProvider: "youtube" as const,
    videoId: "LXb3EKWsInQ",
    posterImage: "/images/showreel-poster.webp",
    posterAlt: "[PLACEHOLDER] Frame from Vardaan Chauhan 2026 Showreel",
  },

  categories: [
    "All",
    "Edits",
    "Cinematography",
    "Short films",
    "Ads/Promo",
    "Travel films",
  ] as ProjectCategory[],

  projects: [
    {
      slug: "ladakh-above-15000",
      title: "[PLACEHOLDER] Ladakh: Above 15,000 Feet",
      category: "Travel films",
      formatTag: "Documentary Travel Film",
      year: "2026",
      duration: "04:18",
      thumbnail: "/images/project-ladakh.webp",
      thumbnailAlt:
        "[PLACEHOLDER] High-altitude mountain ridge at twilight in Ladakh",
      videoProvider: "youtube",
      videoId: "LXb3EKWsInQ",
      role: "Director, Cinematographer, Editor & Colorist",
      tools: ["Sony FX3", "DJI Mavic 3 Pro", "DaVinci Resolve", "Premiere Pro"],
      client: "[PLACEHOLDER] Independent / Tourism Collaboration",
      goal: "[PLACEHOLDER] Capture the quiet isolation and human warmth of winter crossings across high Himalayan passes without typical fast-cut travel clichés.",
      result:
        "[PLACEHOLDER] 420K+ organic views, 68% average view duration, featured in two mountain film showcases.",
      btsImages: [
        {
          src: "/images/bts-1.webp",
          alt: "[PLACEHOLDER] Rigging camera on cold dawn ridge",
          caption: "[PLACEHOLDER] Pre-dawn rigging at -12°C near Chang La.",
        },
        {
          src: "/images/bts-2.webp",
          alt: "[PLACEHOLDER] Color grading node tree in DaVinci Resolve",
          caption: "[PLACEHOLDER] Halation & film-print curve pass in Resolve.",
        },
      ],
    },
    {
      slug: "nomad-gear-alpine-launch",
      title: "[PLACEHOLDER] Nomad Gear Co. — Alpine Launch",
      category: "Ads/Promo",
      formatTag: "Commercial Brand Spot",
      year: "2026",
      duration: "01:05",
      thumbnail: "/images/project-nomad.webp",
      thumbnailAlt:
        "[PLACEHOLDER] Outdoor technical shell jacket commercial frame in mist",
      videoProvider: "youtube",
      videoId: "aqz-KE-bpKQ",
      role: "Lead Editor & Sound Designer",
      tools: ["Premiere Pro", "After Effects", "DaVinci Resolve"],
      client: "[PLACEHOLDER] Nomad Gear Co.",
      goal: "[PLACEHOLDER] Deliver a visceral 60-second hero launch film plus 9:16 paid social cutdowns emphasizing tactile fabric sound and weather resilience.",
      result:
        "[PLACEHOLDER] 3.4x ROAS during launch week and 41% thumb-stop rate across Instagram Reels ads.",
      btsImages: [
        {
          src: "/images/bts-2.webp",
          alt: "[PLACEHOLDER] Sound design foley layers timeline",
          caption: "[PLACEHOLDER] Layered wind, zipper, and boot-crunch foley.",
        },
        {
          src: "/images/bts-1.webp",
          alt: "[PLACEHOLDER] On-set monitor reference still",
          caption: "[PLACEHOLDER] 2.39:1 framing check on set.",
        },
      ],
    },
    {
      slug: "himalayan-solo-youtube-doc",
      title: "[PLACEHOLDER] 14 Days Solo on the Old Silk Route",
      category: "Edits",
      formatTag: "Long-Form YouTube Edit",
      year: "2026",
      duration: "18:42",
      thumbnail: "/images/project-youtube.webp",
      thumbnailAlt:
        "[PLACEHOLDER] Winding mountain road documentary thumbnail frame",
      videoProvider: "youtube",
      videoId: "ScMzIvxBSi4",
      role: "Story Editor & Motion Graphics",
      tools: ["Premiere Pro", "After Effects"],
      client: "[PLACEHOLDER] Creator Partner (1.2M Subscribers)",
      goal: "[PLACEHOLDER] Structure 18 hours of raw field footage into a tightly paced 18-minute narrative with custom map animations and tension arcs.",
      result:
        "[PLACEHOLDER] 910K views in 30 days and +19% improvement in 3-minute hook retention.",
      btsImages: [
        {
          src: "/images/bts-1.webp",
          alt: "[PLACEHOLDER] Narrative beat sheet and rough cut markers",
          caption: "[PLACEHOLDER] Three-act story assembly from 18h raw footage.",
        },
        {
          src: "/images/bts-2.webp",
          alt: "[PLACEHOLDER] Animated route map overlay",
          caption: "[PLACEHOLDER] Custom 3D topographic route graphics in AE.",
        },
      ],
    },
    {
      slug: "the-last-lantern",
      title: "[PLACEHOLDER] The Last Lantern",
      category: "Short films",
      formatTag: "Narrative Short Film",
      year: "2025",
      duration: "09:30",
      thumbnail: "/images/project-lantern.webp",
      thumbnailAlt:
        "[PLACEHOLDER] Warm tungsten lantern light in a dark workshop",
      videoProvider: "youtube",
      videoId: "ysz5S6PUM-U",
      role: "Director of Photography & Colorist",
      tools: ["Sony FX3", "Sirui Anamorphic", "DaVinci Resolve"],
      client: "[PLACEHOLDER] Independent Festival Short",
      goal: "[PLACEHOLDER] Establish an intimate, motivated tungsten-vs-twilight visual language on a lean two-person crew.",
      result:
        "[PLACEHOLDER] Official Selection at 3 regional independent film festivals.",
      btsImages: [
        {
          src: "/images/bts-1.webp",
          alt: "[PLACEHOLDER] Practical tungsten lighting setup",
          caption: "[PLACEHOLDER] Single diffused practical key with negative fill.",
        },
        {
          src: "/images/bts-2.webp",
          alt: "[PLACEHOLDER] Anamorphic lens flare test",
          caption: "[PLACEHOLDER] 1.33x anamorphic test frame prior to shoot.",
        },
      ],
    },
    {
      slug: "dusk-over-spiti",
      title: "[PLACEHOLDER] Dusk Over Spiti — Anamorphic Study",
      category: "Cinematography",
      formatTag: "Cinematography Reel",
      year: "2025",
      duration: "02:14",
      thumbnail: "/images/project-spiti.webp",
      thumbnailAlt:
        "[PLACEHOLDER] Dramatic blue hour valley silhouettes in Spiti",
      videoProvider: "youtube",
      videoId: "jNQXAC9IVRw",
      role: "Cinematographer & Colorist",
      tools: ["Sony FX3", "24-70mm GM II", "DJI RS 4 Pro", "DaVinci Resolve"],
      client: "[PLACEHOLDER] Spec Cinematography Piece",
      goal: "[PLACEHOLDER] Showcase natural-light exposure control, handheld-to-gimbal fluidity, and highlight roll-off in harsh altitude light.",
      result:
        "[PLACEHOLDER] Booked 4 commercial cinematography retainers directly from this piece.",
      btsImages: [
        {
          src: "/images/bts-2.webp",
          alt: "[PLACEHOLDER] Handheld rig configuration",
          caption: "[PLACEHOLDER] Stripped-down handheld cage for steep climbs.",
        },
        {
          src: "/images/bts-1.webp",
          alt: "[PLACEHOLDER] Scopes waveform check",
          caption: "[PLACEHOLDER] S-Log3 exposure balanced 1.5 stops over middle grey.",
        },
      ],
    },
    {
      slug: "kora-roasters-craft",
      title: "[PLACEHOLDER] Kora Roasters — Morning Ritual",
      category: "Ads/Promo",
      formatTag: "Product Commercial",
      year: "2025",
      duration: "00:45",
      thumbnail: "/images/project-kora.webp",
      thumbnailAlt:
        "[PLACEHOLDER] Macro espresso extraction in warm morning light",
      videoProvider: "youtube",
      videoId: "M7lc1UVf-VE",
      role: "Director, DP & Editor",
      tools: ["Sony FX3", "Macro 90mm", "Premiere Pro", "DaVinci Resolve"],
      client: "[PLACEHOLDER] Kora Specialty Coffee",
      goal: "[PLACEHOLDER] Craft a tactile, macro-driven 45-second sensory commercial for café screens and digital launch.",
      result:
        "[PLACEHOLDER] Featured on homepage hero and drove a 28% lift in subscription starter packs.",
      btsImages: [
        {
          src: "/images/bts-1.webp",
          alt: "[PLACEHOLDER] Tabletop macro lighting rig",
          caption: "[PLACEHOLDER] Hard Fresnel backlight through steam haze.",
        },
        {
          src: "/images/bts-2.webp",
          alt: "[PLACEHOLDER] Speed-ramp edit timeline",
          caption: "[PLACEHOLDER] 120fps speed-ramps synced to percussion.",
        },
      ],
    },
    {
      slug: "tokyo-48-hours-reels",
      title: "[PLACEHOLDER] 48 Hours in Tokyo — Creator Reels",
      category: "Edits",
      formatTag: "Short-Form Reels Series",
      year: "2026",
      duration: "00:58",
      thumbnail: "/images/project-tokyo.webp",
      thumbnailAlt:
        "[PLACEHOLDER] Rainy Shibuya neon reflections at night",
      videoProvider: "youtube",
      videoId: "LXb3EKWsInQ",
      role: "Editor, Sound Design & Grade",
      tools: ["Premiere Pro", "After Effects", "DaVinci Resolve"],
      client: "[PLACEHOLDER] Travel Creator Series (6 Reels)",
      goal: "[PLACEHOLDER] Build an unmistakable rhythmic visual signature—match cuts, whip pans, and sub-bass transitions—for 9:16 social feeds.",
      result:
        "[PLACEHOLDER] 2.1M combined views and 180K+ saves across the 6-part mini-series.",
      btsImages: [
        {
          src: "/images/bts-2.webp",
          alt: "[PLACEHOLDER] Audio beat-grid alignment",
          caption: "[PLACEHOLDER] Frame-accurate match cuts on 128 BPM track.",
        },
        {
          src: "/images/bts-1.webp",
          alt: "[PLACEHOLDER] Neon halation color pass",
          caption: "[PLACEHOLDER] Controlled highlight bloom for rainy street lights.",
        },
      ],
    },
    {
      slug: "monsoon-rails-konkan",
      title: "[PLACEHOLDER] Monsoon Rails — Konkan Coast",
      category: "Travel films",
      formatTag: "Atmospheric Visual Essay",
      year: "2025",
      duration: "03:40",
      thumbnail: "/images/project-monsoon.webp",
      thumbnailAlt:
        "[PLACEHOLDER] Emerald hills and train window in coastal monsoon mist",
      videoProvider: "youtube",
      videoId: "aqz-KE-bpKQ",
      role: "Filmmaker, Editor & Sound Recordist",
      tools: ["Sony A7S III", "Sennheiser MKH 416", "DaVinci Resolve"],
      client: "[PLACEHOLDER] Personal Travel Film",
      goal: "[PLACEHOLDER] Tell a zero-dialogue visual story driven entirely by rain, train rhythms, and coastal color contrast.",
      result:
        "[PLACEHOLDER] Staff pick feature on creator newsletter; licensed clips for travel campaign.",
      btsImages: [
        {
          src: "/images/bts-1.webp",
          alt: "[PLACEHOLDER] Weather-sealed rain cover setup",
          caption: "[PLACEHOLDER] Shooting from open train doorways in heavy squalls.",
        },
        {
          src: "/images/bts-2.webp",
          alt: "[PLACEHOLDER] Field audio recording",
          caption: "[PLACEHOLDER] Wild track capture of thunder and rail clatter.",
        },
      ],
    },
  ] as ProjectItem[],

  journeys: [
    {
      id: "ladakh",
      destination: "Ladakh & Spiti",
      region: "Indian Himalayas",
      coordinates: "34.15° N, 77.57° E · 4,500m",
      mapPin: { x: 69, y: 39 },
      year: "2026",
      story:
        "[PLACEHOLDER] Three weeks living out of backpacks along high mountain passes. Waking at 4 AM in sub-zero valleys taught me patience—waiting for the exact five minutes when amber sunlight grazes snow ridges before harsh noon light hits.",
      filmTitle: "[PLACEHOLDER] Ladakh: Above 15,000 Feet",
      videoProvider: "youtube",
      videoId: "LXb3EKWsInQ",
      photos: [
        {
          src: "/images/journey-ladakh-1.webp",
          alt: "[PLACEHOLDER] Sunrise ridge over Pangong valley",
          caption: "[PLACEHOLDER] First light over eastern ridge",
        },
        {
          src: "/images/journey-ladakh-2.webp",
          alt: "[PLACEHOLDER] Winding mountain pass switchbacks",
          caption: "[PLACEHOLDER] High-altitude pass road at dusk",
        },
        {
          src: "/images/journey-ladakh-3.webp",
          alt: "[PLACEHOLDER] Monastery wall in warm afternoon light",
          caption: "[PLACEHOLDER] Quiet afternoon textures in Spiti",
        },
      ],
    },
    {
      id: "dolomites",
      destination: "The Dolomites",
      region: "Northern Italy",
      coordinates: "46.54° N, 11.83° E · 2,800m",
      mapPin: { x: 51, y: 29 },
      year: "2025",
      story:
        "[PLACEHOLDER] Shooting fast-moving fog across limestone spires demanded lightweight rigging and quick lens swaps. Every frame was planned around alpine alpenglow and quiet human scale against monumental rock.",
      filmTitle: "[PLACEHOLDER] Alpenglow — Dolomites Field Notes",
      videoProvider: "youtube",
      videoId: "aqz-KE-bpKQ",
      photos: [
        {
          src: "/images/journey-dolomites-1.webp",
          alt: "[PLACEHOLDER] Jagged limestone peaks emerging from fog",
          caption: "[PLACEHOLDER] Mist clearing at Seceda ridgeline",
        },
        {
          src: "/images/journey-dolomites-2.webp",
          alt: "[PLACEHOLDER] Alpine cabin glowing at twilight",
          caption: "[PLACEHOLDER] Blue-hour refuge glow",
        },
        {
          src: "/images/journey-dolomites-3.webp",
          alt: "[PLACEHOLDER] Aerial view of pine valley",
          caption: "[PLACEHOLDER] Mavic 3 Pro top-down study",
        },
      ],
    },
    {
      id: "kyoto",
      destination: "Kyoto & Alps",
      region: "Japan",
      coordinates: "35.01° N, 135.76° E",
      mapPin: { x: 84, y: 37 },
      year: "2026",
      story:
        "[PLACEHOLDER] Contrasting bamboo quiet at 5:30 AM with rain-slicked neon alleys at midnight. This trip shaped my hybrid approach—pairing documentary stillness with high-precision match-cut editing.",
      filmTitle: "[PLACEHOLDER] Rain & Cedar — Kyoto After Hours",
      videoProvider: "youtube",
      videoId: "ScMzIvxBSi4",
      photos: [
        {
          src: "/images/journey-kyoto-1.webp",
          alt: "[PLACEHOLDER] Lantern-lit wet cobblestone alley in Kyoto",
          caption: "[PLACEHOLDER] Midnight reflections in Gion",
        },
        {
          src: "/images/journey-kyoto-2.webp",
          alt: "[PLACEHOLDER] Morning mist over cedar mountain forest",
          caption: "[PLACEHOLDER] Cedar mist at dawn",
        },
        {
          src: "/images/journey-kyoto-3.webp",
          alt: "[PLACEHOLDER] Shinkansen motion blur frame",
          caption: "[PLACEHOLDER] Kinetic transit study",
        },
      ],
    },
    {
      id: "patagonia",
      destination: "Patagonia",
      region: "Southern Chile",
      coordinates: "50.94° S, 73.40° W",
      mapPin: { x: 27, y: 80 },
      year: "2025",
      story:
        "[PLACEHOLDER] 80 km/h winds and four seasons inside a single afternoon. Patagonia tested every weather seal and taught me how raw ambient wind audio can carry an entire sequence without music.",
      filmTitle: "[PLACEHOLDER] Edge of the Wind — Patagonia",
      videoProvider: "youtube",
      videoId: "jNQXAC9IVRw",
      photos: [
        {
          src: "/images/journey-patagonia-1.webp",
          alt: "[PLACEHOLDER] Granite towers under dramatic storm clouds",
          caption: "[PLACEHOLDER] Storm front rolling across granite",
        },
        {
          src: "/images/journey-patagonia-2.webp",
          alt: "[PLACEHOLDER] Glacial lake reflection at sunrise",
          caption: "[PLACEHOLDER] Rare calm on glacial water",
        },
        {
          src: "/images/journey-patagonia-3.webp",
          alt: "[PLACEHOLDER] Hiker silhouette on windswept ridge",
          caption: "[PLACEHOLDER] Scale against the southern steppe",
        },
      ],
    },
  ] as JourneyItem[],

  gradeComparisons: [
    {
      id: "spiti-dusk",
      label: "[PLACEHOLDER] Spiti Valley — High-Altitude Dusk",
      cameraProfile: "Sony S-Log3 / S-Gamut3.Cine → Custom 2383 Emulation",
      gradeNotes:
        "[PLACEHOLDER] Recovered sky highlight roll-off, warm terracotta skin & rock separation, deep cool slate shadows, and subtle 35mm halation.",
      rawImage: "/images/grade-raw-1.webp",
      rawAlt: "[PLACEHOLDER] Flat ungraded S-Log3 mountain frame before color grading",
      gradedImage: "/images/grade-final-1.webp",
      gradedAlt: "[PLACEHOLDER] Color-graded cinematic mountain frame with warm highlights and deep slate shadows",
    },
    {
      id: "tokyo-rain",
      label: "[PLACEHOLDER] Tokyo Rain — Night Street Study",
      cameraProfile: "Sony S-Log3 / 10-bit 4:2:2 → Split-Tone Film Curve",
      gradeNotes:
        "[PLACEHOLDER] Balanced mixed sodium/LED street practicals, controlled neon clipping, and sculpted midtone contrast.",
      rawImage: "/images/grade-raw-2.webp",
      rawAlt: "[PLACEHOLDER] Flat ungraded night street footage before color grading",
      gradedImage: "/images/grade-final-2.webp",
      gradedAlt: "[PLACEHOLDER] Color-graded rainy night street frame with rich crimson neon contrast",
    },
  ] as GradeComparison[],

  gearGroups: [
    {
      category: "Post-Production & Color",
      items: [
        { name: "DaVinci Resolve Studio", spec: "Color Grading, ACES, Film Emulation" },
        { name: "Adobe Premiere Pro", spec: "Long-Form Narrative, Commercial & Reels" },
        { name: "Adobe After Effects", spec: "Title Design, Tracking, Clean-Up & Maps" },
        { name: "Frame.io & Audition", spec: "Client Review & Dialogue Mastering" },
      ],
    },
    {
      category: "Cameras & Lenses",
      items: [
        { name: "[PLACEHOLDER] Sony FX3", spec: "Primary Cinema Body · 4K 120fps S-Log3" },
        { name: "[PLACEHOLDER] Sony A7S III", spec: "B-Cam / Compact Travel & Gimbal Body" },
        { name: "[PLACEHOLDER] Sony 24–70mm f/2.8 GM II", spec: "Run-and-Gun Documentary Workhorse" },
        { name: "[PLACEHOLDER] 35mm f/1.4 GM + Sirui Anamorphic", spec: "Narrative & Low-Light Character" },
      ],
    },
    {
      category: "Aerial, Motion & Audio",
      items: [
        { name: "[PLACEHOLDER] DJI Mavic 3 Pro Cine", spec: "Apple ProRes Aerial Cinematography" },
        { name: "[PLACEHOLDER] DJI RS 4 Pro", spec: "Stabilized Tracking & Dynamic Moves" },
        { name: "[PLACEHOLDER] Sennheiser MKH 416 + Rode Pro", spec: "Field Foley, Ambience & Wireless Voice" },
        { name: "[PLACEHOLDER] Atomos Ninja V + PolarPro VND", spec: "ProRes Monitoring & Exposure Control" },
      ],
    },
  ] as GearGroup[],

  about: {
    portrait: "/images/vardaan-portrait.webp",
    portraitAlt: "[PLACEHOLDER] Portrait of Vardaan Chauhan holding a cinema camera outdoors",
    heading: "[PLACEHOLDER] Storyteller first, technician second.",
    paragraphs: [
      "[PLACEHOLDER] I'm Vardaan Chauhan—a video editor, cinematographer, and independent filmmaker splitting time between commercial sets, creator studios, and remote mountain trails.",
      "[PLACEHOLDER] Over the past [X] years, I've learned that audiences remember rhythm and emotion long after they forget specs. Whether I'm cutting a 20-minute YouTube documentary for maximum retention, lighting a moody short film, or filming a brand launch at 4,500 meters, every cut serves the feeling.",
      "[PLACEHOLDER] Travelling shapes how I see light and pacing—bringing raw naturalism into commercial work and cinema-grade polish into travel storytelling.",
    ],
    stats: [
      { value: "[PLACEHOLDER] 60+", label: "Commercial & Creator Films" },
      { value: "[PLACEHOLDER] 14+", label: "Regions & Expedition Shoots" },
      { value: "[PLACEHOLDER] 10M+", label: "Combined Organic Views" },
    ],
  },

  testimonials: [
    {
      quote:
        "[PLACEHOLDER] Vardaan didn't just cut our footage—he found the emotional spine of the entire expedition. Our audience retention jumped nearly 20% on his first episode with us.",
      author: "[PLACEHOLDER] Aarav Mehta",
      role: "Travel YouTuber (1.2M+ Subscribers)",
      projectRef: "Old Silk Route Documentary",
    },
    {
      quote:
        "[PLACEHOLDER] Rare combination of sharp editorial pacing and real on-set cinematography instincts. He delivered our launch film and social cutdowns ahead of schedule with zero hand-holding.",
      author: "[PLACEHOLDER] Elena Vance",
      role: "Brand Lead, Nomad Gear Co.",
      projectRef: "Alpine Launch Campaign",
    },
    {
      quote:
        "[PLACEHOLDER] His color grade completely elevated our short film. The skin tones and practical lamp glow looked like we shot on celluloid.",
      author: "[PLACEHOLDER] Kabir Sen",
      role: "Independent Film Director",
      projectRef: "The Last Lantern",
    },
  ] as TestimonialItem[],

  collaborators: [
    "[PLACEHOLDER] Nomad Gear Co.",
    "[PLACEHOLDER] Kora Roasters",
    "[PLACEHOLDER] Mountain Culture Collective",
    "[PLACEHOLDER] Indie Frame Studios",
    "[PLACEHOLDER] Horizon Creator Lab",
  ],

  services: [
    {
      title: "Video Editing",
      description:
        "[PLACEHOLDER] Narrative pacing, retention-focused YouTube documentaries, kinetic Reels, and sound design built to hold attention.",
      deliverables: ["YouTube Long-Form", "Brand Cutdowns", "9:16 Reels / Shorts", "Sound Design"],
    },
    {
      title: "Cinematography",
      description:
        "[PLACEHOLDER] Lean, agile production from solo documentary unit to full commercial crew—crafted lighting and intentional camera movement.",
      deliverables: ["Commercial Shoots", "Documentary DP", "Aerial Drone", "4K 10-bit S-Log3"],
    },
    {
      title: "Color Grading",
      description:
        "[PLACEHOLDER] Shot-matching, clean skin tones, and bespoke film emulation in DaVinci Resolve Studio for commercial and indie projects.",
      deliverables: ["Look Development", "Shot Matching", "Film Emulation", "HDR / Rec.709 Masters"],
    },
    {
      title: "Travel & Brand Films",
      description:
        "[PLACEHOLDER] End-to-end expedition filmmaking for tourism boards, outdoor brands, and creators needing self-sufficient field storytelling.",
      deliverables: ["Concept & Scouting", "Field Filming", "Story Edit", "Photo + Video Stills"],
    },
  ] as ServiceItem[],

  processSteps: [
    {
      step: "01",
      title: "Discovery & Creative Brief",
      description:
        "[PLACEHOLDER] We align on audience, references, deliverables, timeline, and visual mood before rolling a single frame or cut.",
    },
    {
      step: "02",
      title: "Shoot or Footage Ingest",
      description:
        "[PLACEHOLDER] Either on-location production with my compact cinema kit or organized proxy/raw ingest via high-speed cloud transfer.",
    },
    {
      step: "03",
      title: "Assembly, Sound & Grade",
      description:
        "[PLACEHOLDER] Story lock first, followed by layered sound design, custom motion graphics, and DaVinci Resolve color grading.",
    },
    {
      step: "04",
      title: "Review & Master Delivery",
      description:
        "[PLACEHOLDER] Frame-accurate feedback rounds via Frame.io, then clean master exports tailored for web, cinema, and social ratios.",
    },
  ] as ProcessStep[],
};
