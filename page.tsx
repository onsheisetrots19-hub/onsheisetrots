import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ProductCard } from "../components/product-card";
import { products, salesPoints, siteConfig, upcomingEvents } from "../lib/site-config";

export const metadata: Metadata = {
  title: { absolute: "Ons Heise Trots | Homepage" },
  description:
    "Maak kennis met Brouwerij Ons Heise Trots uit De Hei in Deurne. Ontdek Hoefijzer Tripel en EigenwHEIs, vind verkooppunten en neem contact op.",
};

const questions = [
  ["Waar komt Ons Heise Trots vandaan?", "Ons Heise Trots is een lokale speciaalbierbrouwerij uit De Hei in Deurne, Noord-Brabant."],
  ["Welke bieren brouwt Ons Heise Trots?", "Ons assortiment bestaat momenteel uit Hoefijzer Tripel en EigenwHEIs."],
  ["Waar kan ik Ons Heise Trots kopen?", "Onze bieren zijn verkrijgbaar bij verkooppunten in Deurne en omgeving. Bekijk het actuele overzicht op de pagina Verkooppunten."],
  ["Hoe kan ik rechtstreeks bestellen?", "Stuur ons een e-mail of bericht via Instagram of Facebook. We laten je weten wat op dat moment beschikbaar is."],
];

export default function Home() {
  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Ons Heise Trots",
    alternateName: "Brouwerij Ons Heise Trots",
    url: siteConfig.siteUrl,
  };
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: questions.map(([question, answer]) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  };

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <section className="hero hero--home">
        <div className="hero-texture hero-texture--orange" aria-hidden="true" />
        <div className="hero-copy">
          <h1>Speciale bieren voor <em>speciale momenten.</em></h1>
          <p className="hero-subtitle">Met trots gebrouwen, met plezier gedronken. Ontdek de speciaalbieren van Brouwerij Ons Heise Trots.</p>
          <div className="hero-actions">
            <Link className="button button--orange" href="/bieren">Ontdek onze bieren <span>↘</span></Link>
            <Link className="button button--outline" href="/verkooppunten">Waar verkrijgbaar? <span>↗</span></Link>
          </div>
        </div>
        <div className="hero-products" aria-label="Onze bieren">
          <Link className="hero-product hero-product--blue" href="/bieren/eigenwheis" aria-label="Ontdek EigenwHEIs">
            <div className="hero-product__glow" />
            <Image src="/eigenwheis.png" alt="Fles EigenwHEIs speciaalbier van Ons Heise Trots, 6,2% alcohol" width={800} height={1200} priority sizes="(max-width: 760px) 42vw, 18vw" />
            <span className="hero-product__label">EigenwHEIs <small>6,2% vol.</small></span>
          </Link>
          <Link className="hero-product hero-product--orange" href="/bieren/hoefijzer-tripel" aria-label="Ontdek Hoefijzer Tripel">
            <div className="hero-product__glow" />
            <Image src="/hoefijzer-tripel.png" alt="Fles Hoefijzer Tripel van Ons Heise Trots, 8,3% alcohol" width={800} height={1200} sizes="(max-width: 760px) 42vw, 18vw" />
            <span className="hero-product__label">Hoefijzer Tripel <small>8,3% vol.</small></span>
          </Link>
        </div>
      </section>

      <section className="section section--story">
        <div className="section-heading">
          <p className="eyebrow eyebrow--orange">Een verhaal uit De Hei</p>
          <h2>Vriendschap werd een brouwerij.<br /><em>Trots werd Ons Heise Trots.</em></h2>
        </div>
        <div className="story-columns">
          <p>Ons Heise Trots begon als initiatief van zes enthousiaste mensen uit de carnavalsvereniging. Sinds 2019 bouwen we stap voor stap aan ons lokale biermerk.</p>
          <div>
            <p>De recepten ontwikkelen we volledig in eigen beheer. Het brouwen zelf gebeurt bij een externe brouwerij. Zo combineren we onze eigen ideeën met de kennis en faciliteiten om er bier van te maken.</p>
            <Link className="text-link" href="/over-ons">Lees ons verhaal <span>↗</span></Link>
          </div>
        </div>
      </section>

      <section className="section section--products">
        <div className="section-title-row">
          <div><p className="eyebrow eyebrow--orange">Gebrouwen met eigen karakter</p><h2>Onze bieren</h2></div>
          <Link className="text-link" href="/bieren">Bekijk alle bieren <span>↗</span></Link>
        </div>
        <div className="product-grid">
          {products.map((product) => <ProductCard key={product.slug} product={product} />)}
        </div>
      </section>

      <section className="section section--retail">
        <div className="section-heading">
          <p className="eyebrow eyebrow--orange">Lokaal te vinden</p>
          <h2>Proef Ons Heise Trots<br />in Deurne en omgeving.</h2>
          <p className="section-intro">Onze bieren zijn verkrijgbaar bij lokale winkels, sportkantines, horecazaken en andere verkooppunten.</p>
          <Link className="button button--outline" href="/verkooppunten">Bekijk alle verkooppunten <span>↗</span></Link>
        </div>
        <div className="retail-feature">
          <div className="contour contour--orange" aria-hidden="true" />
          <p className="retail-number">{salesPoints.length}</p>
          <p>lokale verkooppunten</p>
          <span>Deurne · Liessel · omgeving</span>
        </div>
      </section>

      <section className="section section--events">
        <div className="section-title-row">
          <div><p className="eyebrow eyebrow--orange">Samen proosten in de buurt</p><h2>Ontmoet ons op een evenement.</h2></div>
          <Link className="text-link" href="/evenementen">Evenementen bekijken <span>↗</span></Link>
        </div>
        <div className="event-grid">
          {upcomingEvents.map((event) => (
            <article className="event-card" key={event.name}>
              <span className="event-symbol" aria-hidden="true">✦</span>
              <p className="eyebrow eyebrow--muted">{event.place}</p>
              <h3>{event.name}</h3>
              <p>{event.note}</p>
            </article>
          ))}
        </div>
        <p className="small-note">Data en aanwezigheid kunnen wijzigen. Volg onze socials voor de actuele agenda.</p>
      </section>

      <section className="instagram-band">
        <div className="contour contour--orange" aria-hidden="true" />
        <div>
          <p className="eyebrow">Volg Ons Heise Trots</p>
          <h2>Een kijkje in<br />ons bierverhaal.</h2>
        </div>
        <p>Nieuwe bieren, lokale evenementen en momenten uit De Hei delen we op Instagram en Facebook.</p>
        <a className="button button--light" href={siteConfig.instagram} target="_blank" rel="noreferrer">Volg ons op Instagram <span>↗</span></a>
      </section>

      <section className="contact-cta">
        <p className="eyebrow eyebrow--orange">Een vraag over bier of bestellen?</p>
        <h2>Neem contact op.<br /><em>We helpen je graag.</em></h2>
        <Link className="button button--orange" href="/contact">Contact & bestellen <span>↗</span></Link>
      </section>
    </main>
  );
}
