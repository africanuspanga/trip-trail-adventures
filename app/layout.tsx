import type { Metadata, Viewport } from "next";
import { Fraunces, Manrope } from "next/font/google";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { site, socials } from "@/lib/site";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
  axes: ["SOFT", "WONK", "opsz"],
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | ${site.tagline}`,
    template: `%s · ${site.shortName}`,
  },
  description: site.description,
  applicationName: site.name,
  keywords: [
    "Trip Trail Adventures",
    "Arusha safari company",
    "Tanzania safari",
    "Serengeti safari",
    "Ngorongoro Crater",
    "Kilimanjaro trekking",
    "Northern Circuit safari",
    "Southern Circuit safari",
    "Nyerere National Park",
    "Ruaha National Park",
    "Zanzibar",
  ],
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: site.url,
    siteName: site.name,
    title: `${site.name} | ${site.tagline}`,
    description: site.description,
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} | ${site.tagline}`,
    description: site.description,
  },
  formatDetection: { telephone: false },
};

// Organisation details for search engines (rich results, knowledge panel).
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "TravelAgency",
  "@id": `${site.url}/#organization`,
  name: site.name,
  url: site.url,
  logo: `${site.url}/brand/logo-primary.png`,
  image: `${site.url}/opengraph-image`,
  description: site.description,
  telephone: site.phoneE164,
  email: site.email,
  address: {
    "@type": "PostalAddress",
    addressLocality: site.address.locality,
    addressRegion: site.address.region,
    addressCountry: site.address.country,
  },
  geo: { "@type": "GeoCoordinates", ...site.geo },
  areaServed: { "@type": "Country", name: "Tanzania" },
  contactPoint: {
    "@type": "ContactPoint",
    telephone: site.phoneE164,
    email: site.email,
    contactType: "reservations",
    availableLanguage: ["English", "Swahili"],
  },
  sameAs: socials.flatMap((s) => (s.url ? [s.url] : [])),
};

export const viewport: Viewport = {
  themeColor: "#2a3017",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${fraunces.variable} ${manrope.variable}`}>
      <body className="antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
        {/* Motion writes its entrance styles into the SSR markup, so without JS
            every animated block would stay invisible. Reset them. */}
        <noscript>
          <style
            dangerouslySetInnerHTML={{
              __html:
                "[style*='opacity: 0'],[style*='opacity:0']{opacity:1!important;transform:none!important}",
            }}
          />
        </noscript>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-xl focus:bg-beige-brand focus:px-5 focus:py-2.5 focus:text-sm focus:font-medium focus:text-olive-950"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
        <WhatsAppButton />
      </body>
    </html>
  );
}
