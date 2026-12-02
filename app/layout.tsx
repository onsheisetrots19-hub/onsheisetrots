import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Ons Heise Trots | Speciaalbier uit De Hei",
    template: "%s | Ons Heise Trots",
  },
  description:
    "Ontdek Ons Heise Trots: een kleine speciaalbierbrouwerij uit De Hei in Deurne. Speciale bieren voor speciale momenten.",
  applicationName: "Ons Heise Trots",
  openGraph: {
    title: "Ons Heise Trots | Speciaalbier uit De Hei",
    description:
      "Kleine speciaalbierbrouwerij uit De Hei, Deurne. Speciale bieren voor speciale momenten.",
    locale: "nl_NL",
    type: "website",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="nl">
      <body>{children}</body>
    </html>
  );
}
