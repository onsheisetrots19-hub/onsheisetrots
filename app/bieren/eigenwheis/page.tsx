import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "../../../lib/site-config";

export const metadata: Metadata = {
  title: "EigenwHEIs tarwebier uit Deurne",
  description:
    "Ontdek EigenwHEIs, een soepel tarwebier van 6,2% met gerst, tarwe en hop. Ontwikkeld door Ons Heise Trots uit De Hei in Deurne.",
};

const product = {
  "@context": "https://schema.org",
  "@type": "Product",
  name: "EigenwHEIs",
  category: "Tarwebier",
  description: "Soepel tarwebier van 6,2% met gerst, tarwe en hop, ontwikkeld door Ons Heise Trots uit De Hei in Deurne.",
  image: siteConfig.siteUrl + "/eigenwheis.png",
  brand: { "@type": "Brand", name: siteConfig.name },
  manufacturer: { "@type": "Organization", name: siteConfig.name },
  additionalProperty: [
    { "@type": "PropertyValue", name: "Alcoholpercentage", value: "6,2% vol." },
    { "@type": "PropertyValue", name: "Inhoud", value: "33 cl" },
  ],
};

export default function EigenwheisPage() {
  return (
    <main className="page-main">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(product) }} />
      <section className="product-detail product-detail--blue">
        <div className="detail-copy">
          <p className="eyebrow eyebrow--blue">Speciaalbier · geïntroduceerd in 2025</p>
          <h1>EigenwHEIs</h1>
          <p className="detail-lead">Een soepel tarwebier van 6,2%, ontwikkeld in De Hei.</p>
          <p>EigenwHEIs is een zacht en soepel tarwebier, gemaakt met gerst, tarwe en hop. De toegankelijke smaak maakt het een fijne kennismaking met speciaalbier. We ontwikkelen het recept zelf en laten het bier brouwen bij een externe brouwerij.</p>
          <div className="specs"><span>Bierstijl<strong>Tarwebier</strong></span><span>Alcohol<strong>6,2% vol.</strong></span><span>Inhoud<strong>33 cl</strong></span><span>Herkomst<strong>De Hei, Deurne</strong></span></div>
          <div className="beer-advice">
            <div><span>Verpakking</span><p>Losse fles · sixpack · doos van 24</p></div>
            <div><span>Schenkadvies</span><p>6–8 °C in ons eigen tulpglas</p></div>
          </div>
          <div className="detail-actions">
            <a className="button button--blue" href={"mailto:" + siteConfig.email + "?subject=Bestellen%20EigenwHEIs"}>Vraag via e-mail <span>↗</span></a>
            <a className="button button--outline" href={siteConfig.instagram} target="_blank" rel="noreferrer">DM via Instagram <span>↗</span></a>
            <Link className="text-link" href="/verkooppunten">Waar verkrijgbaar? <span>↗</span></Link>
          </div>
        </div>
        <div className="detail-image detail-image--blue">
          <span className="detail-glow" />
          <Image src="/eigenwheis.png" alt="EigenwHEIs fles van Ons Heise Trots, 6,2% alcohol" width={900} height={1350} priority sizes="(max-width: 760px) 90vw, 45vw" />
        </div>
      </section>
      <section className="section eigenwheis-memory" aria-labelledby="onthulling-title">
        <div className="memory-heading">
          <div>
            <p className="eyebrow eyebrow--blue">Terugblik · 7 november 2025</p>
            <h2 id="onthulling-title">De onthulling van EigenwHEIs</h2>
          </div>
          <p className="memory-lead">
            Een tweede eigen bierke, onthuld met een vleugje mysterie en gevierd met een proeverij in Deurne.
          </p>
        </div>
        <div className="memory-story">
          <p>
            Tussen een praatje aan de bar en een idee tijdens een lange avond ontstond de vraag: zouden we zelf een tweede bierke brouwen? Het plan groeide uit tot EigenwHEIs: een bier vol vriendschap, trots en een tikkeltje eigenwijsheid.
          </p>
          <p>
            Op vrijdag 7 november 2025, vanaf 20.00 uur bij TPC Op Dreef in Deurne, kwamen drie monniken binnen. Zij onthulden het nieuwe bier. Dat mysterieuze moment maakte de presentatie extra bijzonder en luidde een avond vol proeven, bijpraten en samen het glas heffen in.
          </p>
        </div>
        <div className="memory-ticket">
          <div>
            <p className="eyebrow eyebrow--blue">Proeven met een Heise Ticket</p>
            <p>Bezoekers droegen hun Heise Ticket als ketting. De proeverij begon met de Hoefijzer Tripel, ging verder met EigenwHEIs en eindigde met een bier naar keuze.</p>
          </div>
          <Image
            src="/heise-ticket-eigenwheis.png"
            alt="Heise Ticket met Hoefijzer Tripel, EigenwHEIs als verrassing en daarna een bier naar keuze"
            width={1240}
            height={1748}
            sizes="(max-width: 760px) 90vw, 360px"
          />
        </div>
        <div className="memory-gallery" aria-label="Foto's van de presentatieavond van EigenwHEIs">
          <figure>
            <Image src="/eigenwheis-onthulling-monniken.jpg" alt="De drie monniken tijdens de onthulling van EigenwHEIs" width={1600} height={1067} sizes="(max-width: 760px) 90vw, 33vw" />
            <figcaption>Het mysterieuze onthullingsmoment</figcaption>
          </figure>
          <figure>
            <Image src="/eigenwheis-presentatie-proeverij.jpg" alt="Bezoekers proeven speciaalbier tijdens de presentatieavond van EigenwHEIs" width={1600} height={1024} sizes="(max-width: 760px) 90vw, 33vw" />
            <figcaption>Samen proeven bij TPC Op Dreef</figcaption>
          </figure>
          <figure>
            <Image src="/eigenwheis-presentatie-flessen.jpg" alt="Flessen EigenwHEIs klaar voor de presentatieavond in Deurne" width={1600} height={1067} sizes="(max-width: 760px) 90vw, 33vw" />
            <figcaption>EigenwHEIs klaar om ontdekt te worden</figcaption>
          </figure>
        </div>
      </section>
      <section className="section detail-footer"><p>Je kunt EigenwHEIs rechtstreeks bij ons bestellen via e-mail of Instagram-DM. Flesjes en verpakkingen voor thuis zijn ook verkrijgbaar bij PLUS Bouwmans in Sint Jozef, Toeristisch Deurne en BOP Liessel. Je vindt ons bier daarnaast bij sportkantines en horecazaken. De voorraad kan per locatie verschillen.</p><Link className="text-link" href="/verkooppunten">Bekijk verkooppunten <span>↗</span></Link></section>
    </main>
  );
}
