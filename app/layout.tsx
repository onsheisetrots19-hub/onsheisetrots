import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { SiteHeader } from "../components/site-header";
import { SiteFooter } from "../components/site-footer";
import { siteConfig } from "../lib/site-config";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: "Brouwerij Ons Heise Trots | Speciaalbier uit Deurne",
    template: "%s | Ons Heise Trots",
  },
  description:
    "Ontdek Brouwerij Ons Heise Trots: een lokale speciaalbierbrouwerij uit De Hei in Deurne. Speciale bieren voor speciale momenten.",
  applicationName: siteConfig.name,
  openGraph: {
    title: "Brouwerij Ons Heise Trots | Speciaalbier uit Deurne",
    description:
      "Lokale speciaalbierbrouwerij uit De Hei, Deurne. Ontdek Hoefijzer Tripel en EigenwHEIs.",
    locale: "nl_NL",
    type: "website",
    images: [{ url: "/logo-ons-heise-trots.png", width: 602, height: 158, alt: "Logo van Brouwerij Ons Heise Trots" }],
  },
  robots: { index: true, follow: true },
};

const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: siteConfig.name,
  description:
    "Kleine speciaalbierbrouwerij uit De Hei in Deurne, Noord-Brabant. Ontwikkelt eigen recepten; het bier wordt gebrouwen bij een externe brouwerij.",
  email: siteConfig.email,
  url: siteConfig.siteUrl,
  sameAs: [siteConfig.instagram, siteConfig.facebook],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Deurne",
    addressRegion: "Noord-Brabant",
    addressCountry: "NL",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="nl">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }} />
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}

