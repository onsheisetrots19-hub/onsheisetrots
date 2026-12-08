import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { SiteHeader } from "../components/site-header";
import { SiteFooter } from "../components/site-footer";
import { siteConfig } from "../lib/site-config";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: "Ons Heise Trots | Homepage",
    template: "%s | Ons Heise Trots",
  },
  description:
    "Ontdek de speciaalbieren van Ons Heise Trots, een biermerk uit De Hei in Deurne. We ontwikkelen eigen recepten en laten onze bieren brouwen bij een externe brouwerij.",
  applicationName: "Ons Heise Trots",
  openGraph: {
    title: "Ons Heise Trots | Homepage",
    siteName: "Ons Heise Trots",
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
    "Speciaalbiermerk uit De Hei in Deurne, Noord-Brabant. Ontwikkelt eigen recepten; het bier wordt gebrouwen bij een externe brouwerij.",
  email: siteConfig.email,
  url: siteConfig.siteUrl,
  logo: siteConfig.siteUrl + "/logo-ons-heise-trots.png",
  sameAs: [siteConfig.instagram, siteConfig.facebook, siteConfig.untappd],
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

