import type { Metadata } from "next";
import { JetBrains_Mono, Manrope, Montserrat } from "next/font/google";
import { SiteFooter } from "@/components/site-footer";
import { Intro, IntroScript } from "@/components/intro";
import { RevealObserver } from "@/components/reveal-observer";
import { SiteHeader } from "@/components/site-header";
import { SmoothScroll } from "@/components/smooth-scroll";
import { Spotlight } from "@/components/spotlight";
import { contact, site } from "@/lib/site";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["300", "500"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Centricon — AI video production studio, Karachi",
    template: "%s — Centricon",
  },
  description: site.description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "Centricon",
    title: "Centricon — AI video production studio, Karachi",
    description: site.description,
  },
  twitter: { card: "summary_large_image" },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${site.url}/#business`,
  name: "Centricon",
  url: site.url,
  logo: `${site.url}/brand/centricon-logo-on-dark.svg`,
  image: `${site.url}/opengraph-image.jpg`,
  email: contact.email,
  telephone: contact.phoneDisplay,
  address: { "@type": "PostalAddress", addressLocality: "Karachi", addressCountry: "PK" },
  areaServed: [
    { "@type": "City", name: "Karachi" },
    { "@type": "Country", name: "Pakistan" },
    "Worldwide",
  ],
  knowsAbout: ["AI video production", "Product ads", "Brand films", "Short-form video editing", "AI avatars", "Video localisation"],
  sameAs: [contact.linkedin],
  description: site.description,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${manrope.variable} ${montserrat.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <IntroScript />
        <Intro />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-amber focus:px-5 focus:py-3 focus:text-on-amber"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main" className="flex-1">
          {children}
        </main>
        <SiteFooter />
        <RevealObserver />
        <SmoothScroll />
        <Spotlight />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
      </body>
    </html>
  );
}
