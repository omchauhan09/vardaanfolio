import type { Metadata } from "next";
import { JetBrains_Mono, Plus_Jakarta_Sans, Syne } from "next/font/google";
import "./globals.css";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(PORTFOLIO_DATA.seo.siteUrl),
  title: {
    default: PORTFOLIO_DATA.seo.title,
    template: `%s | ${PORTFOLIO_DATA.person.name}`,
  },
  description: PORTFOLIO_DATA.seo.description,
  openGraph: {
    type: "website",
    title: PORTFOLIO_DATA.seo.title,
    description: PORTFOLIO_DATA.seo.description,
    url: PORTFOLIO_DATA.seo.siteUrl,
    siteName: PORTFOLIO_DATA.person.name,
    images: [
      {
        url: PORTFOLIO_DATA.seo.ogImage,
        width: 1200,
        height: 630,
        alt: `${PORTFOLIO_DATA.person.name} — Portfolio Cover`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: PORTFOLIO_DATA.seo.title,
    description: PORTFOLIO_DATA.seo.description,
    images: [PORTFOLIO_DATA.seo.ogImage],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: PORTFOLIO_DATA.person.name,
    url: PORTFOLIO_DATA.seo.siteUrl,
    jobTitle: "Video Editor, Cinematographer & Filmmaker",
    description: PORTFOLIO_DATA.seo.description,
    email: PORTFOLIO_DATA.person.email,
    sameAs: PORTFOLIO_DATA.socials.map((s) => s.href),
  };

  return (
    <html
      lang="en"
      className={`dark ${syne.variable} ${jakarta.variable} ${mono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var theme = localStorage.getItem('vc-theme');
                  if (theme === 'light') {
                    document.documentElement.classList.remove('dark');
                  } else {
                    document.documentElement.classList.add('dark');
                  }
                } catch (e) {}
              })();
            `,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen bg-canvas font-sans text-ink antialiased">
        <ThemeProvider>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
          >
            Skip to main content
          </a>
          <Navbar />
          <main id="main-content">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
