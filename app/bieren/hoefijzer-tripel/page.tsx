import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "../../../lib/site-config";

export const metadata: Metadata = {
  title: "Hoefijzer Tripel uit Deurne",
  description:
    "Ontdek Hoefijzer Tripel, een Belgische tripel van 8,3% met subtiele hop en een vleugje zoethoutwortel, van Ons Heise Trots uit Deurne.",
};

const product = {
  "@context": "https://schema.org",
  "@type": "Product",
  name: "Hoefijzer Tripel",
  category: "Tripel",
  description: "Belgische tripel van 8,3% met een subtiele hoptoets en een vleugje zoethoutwortel, van Ons Heise Trots uit De Hei in Deurne.",
  image: siteConfig.siteUrl + "/hoefijzer-tripel.png",
  brand: { "@type": "Brand", name: siteConfig.name },
  manufacturer: { "@type": "Organization", name: siteConfig.name },
  additionalProperty: [
    { "@type": "PropertyValue", name: "Alcoholpercentage", value: "8,3% vol." },
    { "@type": "PropertyValue", name: "Inhoud", value: "33 cl" },
  ],
};

export default function HoefijzerTripelPage() {
  return (
    <main className="page-main">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(product) }} />
      <section className="product-detail product-detail--orange">
        <div className="detail-copy">
          <p className="eyebrow eyebrow--orange">Tripel · sinds 2022</p>
          <h1>Hoefijzer<br />Tripel</h1>
          <p className="detail-lead">Een Belgische tripel van 8,3% uit De Hei.</p>
          <p>Hoefijzer Tripel is een soepele Belgische tripel met zoete tonen van zoethoutwortel en een subtiele hoptoets. De smaak is toegankelijk voor wie een tripel wil ontdekken. We ontwikkelen het recept zelf en laten het bier brouwen bij een externe brouwerij.</p>
          <div className="specs"><span>Bierstijl<strong>Tripel</strong></span><span>Alcohol<strong>8,3% vol.</strong></span><span>Inhoud<strong>33 cl</strong></span><span>Herkomst<strong>De Hei, Deurne</strong></span></div>
          <div className="beer-advice">
            <div><span>Verpakking</span><p>Losse fles · sixpack · doos van 24</p></div>
            <div><span>Schenkadvies</span><p>5 °C in ons eigen tulpglas</p></div>
          </div>
          <div className="detail-actions">
            <a className="button button--orange" href={"mailto:" + siteConfig.email + "?subject=Bestellen%20Hoefijzer%20Tripel"}>Vraag via e-mail <span>↗</span></a>
            <a className="button button--outline" href={siteConfig.instagram} target="_blank" rel="noreferrer">DM via Instagram <span>↗</span></a>
            <Link className="text-link" href="/verkooppunten">Waar verkrijgbaar? <span>↗</span></Link>
          </div>
        </div>
        <div className="detail-image detail-image--orange">
          <span className="detail-glow" />
          <Image src="/hoefijzer-tripel.png" alt="Hoefijzer Tripel fles van Ons Heise Trots, 8,3% alcohol" width={1000} height={1500} priority sizes="(max-width: 760px) 90vw, 45vw" />
        </div>
      </section>
      <section className="section detail-footer"><p>Je kunt Hoefijzer Tripel rechtstreeks bij ons bestellen via e-mail of Instagram-DM. Flesjes en verpakkingen voor thuis zijn ook verkrijgbaar bij PLUS Bouwmans in Sint Jozef, Toeristisch Deurne en BOP Liessel. Je vindt ons bier daarnaast bij sportkantines en horecazaken. De voorraad kan per locatie verschillen.</p><Link className="text-link" href="/verkooppunten">Bekijk verkooppunten <span>↗</span></Link></section>
    </main>
  );
}
