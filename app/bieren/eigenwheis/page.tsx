import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "../../../lib/site-config";

export const metadata: Metadata = {
  title: "EigenwHEIs",
  description:
    "EigenwHEIs is een eigen speciaalbier van Ons Heise Trots uit De Hei in Deurne. Ontdek het bier en vraag naar de actuele beschikbaarheid.",
};

const product = {
  "@context": "https://schema.org",
  "@type": "Product",
  name: "EigenwHEIs",
  category: "Speciaalbier",
  description: "Eigen speciaalbier van Brouwerij Ons Heise Trots uit De Hei in Deurne.",
  image: siteConfig.siteUrl + "/eigenwheis.png",
  brand: { "@type": "Brand", name: siteConfig.name },
  manufacturer: { "@type": "Organization", name: siteConfig.name },
  additionalProperty: { "@type": "PropertyValue", name: "Alcoholpercentage", value: "6,2% vol." },
};

export default function EigenwheisPage() {
  return (
    <main className="page-main">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(product) }} />
      <section className="product-detail product-detail--blue">
        <div className="detail-copy">
          <p className="eyebrow eyebrow--blue">Speciaalbier · geïntroduceerd in 2025</p>
          <h1>EigenwHEIs</h1>
          <p className="detail-lead">Een eigen bier van Ons Heise Trots, geworteld in De Hei.</p>
          <p>EigenwHEIs werd in 2025 aan ons assortiment toegevoegd. De naam en het bier horen bij onze eigenheid en onze plek in De Hei. De fles bevat 6,2% alcohol.</p>
          <div className="specs"><span>Alcohol<strong>6,2% vol.</strong></span><span>Herkomst<strong>De Hei, Deurne</strong></span></div>
          <div className="detail-actions">
            <a className="button button--blue" href={"mailto:" + siteConfig.email + "?subject=Bestellen%20EigenwHEIs"}>Vraag naar beschikbaarheid <span>↗</span></a>
            <Link className="text-link" href="/verkooppunten">Waar verkrijgbaar? <span>↗</span></Link>
          </div>
        </div>
        <div className="detail-image detail-image--blue">
          <span className="detail-glow" />
          <Image src="/eigenwheis.png" alt="EigenwHEIs fles van Ons Heise Trots, 6,2% alcohol" width={900} height={1350} priority sizes="(max-width: 760px) 90vw, 45vw" />
        </div>
      </section>
      <section className="section detail-footer"><p>EigenwHEIs is verkrijgbaar bij verkooppunten in Deurne en omgeving. De voorraad kan per locatie verschillen.</p><Link className="text-link" href="/contact">Stel ons een vraag <span>↗</span></Link></section>
    </main>
  );
}
