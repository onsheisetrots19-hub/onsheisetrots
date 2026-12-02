import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "../../../lib/site-config";

export const metadata: Metadata = {
  title: "Hoefijzer Tripel",
  description:
    "Hoefijzer Tripel is het speciaalbier van Brouwerij Ons Heise Trots uit Deurne, sinds 2022. Ontdek het bier en vraag naar de actuele beschikbaarheid.",
};

const product = {
  "@context": "https://schema.org",
  "@type": "Product",
  name: "Hoefijzer Tripel",
  category: "Tripel",
  description: "Eigen tripel van Brouwerij Ons Heise Trots uit De Hei in Deurne.",
  image: siteConfig.siteUrl + "/hoefijzer-tripel.png",
  brand: { "@type": "Brand", name: siteConfig.name },
  manufacturer: { "@type": "Organization", name: siteConfig.name },
  additionalProperty: { "@type": "PropertyValue", name: "Alcoholpercentage", value: "8,3% vol." },
};

export default function HoefijzerTripelPage() {
  return (
    <main className="page-main">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(product) }} />
      <section className="product-detail product-detail--orange">
        <div className="detail-copy">
          <p className="eyebrow eyebrow--orange">Tripel · sinds 2022</p>
          <h1>Hoefijzer<br />Tripel</h1>
          <p className="detail-lead">Een eigen tripel van Ons Heise Trots uit De Hei.</p>
          <p>Hoefijzer Tripel is sinds 2022 onderdeel van ons assortiment. De fles bevat 8,3% alcohol. Vraag ons naar de actuele beschikbaarheid en verkooppunten.</p>
          <div className="specs"><span>Bierstijl<strong>Tripel</strong></span><span>Alcohol<strong>8,3% vol.</strong></span><span>Herkomst<strong>De Hei, Deurne</strong></span></div>
          <div className="detail-actions">
            <a className="button button--orange" href={"mailto:" + siteConfig.email + "?subject=Bestellen%20Hoefijzer%20Tripel"}>Vraag naar beschikbaarheid <span>↗</span></a>
            <Link className="text-link" href="/verkooppunten">Waar verkrijgbaar? <span>↗</span></Link>
          </div>
        </div>
        <div className="detail-image detail-image--orange">
          <span className="detail-glow" />
          <Image src="/hoefijzer-tripel.png" alt="Hoefijzer Tripel fles van Ons Heise Trots, 8,3% alcohol" width={1000} height={1500} priority sizes="(max-width: 760px) 90vw, 45vw" />
        </div>
      </section>
      <section className="section detail-footer"><p>Hoefijzer Tripel is verkrijgbaar bij verkooppunten in Deurne en omgeving. De voorraad kan per locatie verschillen.</p><Link className="text-link" href="/contact">Stel ons een vraag <span>↗</span></Link></section>
    </main>
  );
}
