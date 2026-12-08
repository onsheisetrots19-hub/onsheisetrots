import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { HomepageMotion } from "../components/homepage-motion";
import { ProductCard } from "../components/product-card";
import { products, salesPoints, siteConfig, upcomingEvents } from "../lib/site-config";

export const metadata: Metadata = {
  title: { absolute: "Speciaalbier uit Deurne | Brouwerij Ons Heise Trots" },
  description:
    "Ontdek de toegankelijke speciaalbieren van Ons Heise Trots uit De Hei in Deurne: EigenwHEIs en Hoefijzer Tripel. Bekijk verkooppunten en bestel rechtstreeks.",
};

const questions = [
  ["Waar komt Brouwerij Ons Heise Trots vandaan?", "Ons Heise Trots is een kleinschalig biermerk uit De Hei in Deurne, Noord-Brabant. Zes vrienden begonnen in 2019 samen aan dit bieravontuur."],
  ["Welke speciaalbieren heeft Ons Heise Trots?", "Ons assortiment bestaat uit EigenwHEIs, een soepel tarwebier van 6,2%, en Hoefijzer Tripel, een subtiel hoppige Belgische tripel van 8,3%."],
  ["Waar kan ik Ons Heise Trots kopen?", "Je vindt onze bieren bij verkooppunten in Deurne, Liessel en omgeving. Bekijk de verkooppuntenpagina voor het overzicht en neem contact op als je wilt weten waar een bier op voorraad is."],
  ["Kan ik Ons Heise Trots rechtstreeks bestellen?", "Ja, stuur ons een bericht via het contactformulier, e-mail of onze socials. We vertellen je graag welke bieren beschikbaar zijn en hoe je ze kunt bestellen."],
  ["Is Ons Heise Trots beschikbaar voor winkels en horeca?", "We komen graag in contact met winkels, cafés, restaurants en andere verkooppunten die onze speciaalbieren willen aanbieden. Neem contact op via e-mail, social media of spreek ons aan op een evenement."],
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
    <HomepageMotion>
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <section className="hero hero--home">
        <div className="hero-texture hero-texture--orange" aria-hidden="true" />
        <div className="hero-copy">
          <h1>Speciale bieren voor <em>speciale momenten.</em></h1>
          <p className="hero-subtitle">Ons Heise Trots is een speciaalbiermerk uit De Hei in Deurne. We ontwikkelen onze recepten zelf en laten onze bieren brouwen bij een externe brouwerij. Onze bieren zijn er voor nieuwsgierige proevers én liefhebbers die graag iets nieuws ontdekken.</p>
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
        <div className="section-heading" data-reveal="left">
          <p className="eyebrow eyebrow--orange">Een verhaal uit De Hei</p>
          <h2>Vriendschap werd een brouwerij.<br /><em>Trots werd Ons Heise Trots.</em></h2>
        </div>
        <div className="story-columns" data-reveal>
          <p>Ons Heise Trots begon in 2019 met zes vrienden uit de carnavalsvereniging in De Hei. Wat startte als een gezamenlijk idee groeide uit tot een kleinschalig biermerk uit Deurne, met speciaalbier voor bijzondere momenten én voor een gewone gezellige avond.</p>
          <div>
            <p>We ontwikkelen onze recepten zelf en laten onze bieren brouwen bij een externe brouwerij. Zo maken we speciaalbier met een eigen karakter, geworteld in De Hei. We houden van goed bier dat uitnodigt om te proeven: kleinschalig, lokaal en toegankelijk.</p>
            <Link className="text-link" href="/over-ons">Lees ons verhaal <span>↗</span></Link>
          </div>
        </div>
      </section>

      <section className="section section--products">
        <div className="section-title-row" data-reveal="left">
          <div><p className="eyebrow eyebrow--orange">Kleinschalig speciaalbier uit Deurne</p><h2>Maak kennis met onze bieren</h2></div>
          <Link className="text-link" href="/bieren">Bekijk alle bieren <span>↗</span></Link>
        </div>
        <div className="product-grid" data-reveal>
          {products.map((product) => <ProductCard key={product.slug} product={product} />)}
        </div>
      </section>

      <section className="section section--retail">
        <div className="section-heading" data-reveal="left">
          <p className="eyebrow eyebrow--orange">Lokaal te vinden</p>
          <h2>Proef Ons Heise Trots<br />in Deurne en omgeving.</h2>
          <p className="section-intro">Proef Ons Heise Trots bij winkels, sportkantines en horecazaken in Deurne, Liessel en omliggende plaatsen. Woon je ergens anders in Nederland of wil je weten welk verkooppunt het bier op voorraad heeft? Neem gerust contact met ons op.</p>
          <Link className="button button--outline" href="/verkooppunten">Bekijk alle verkooppunten <span>↗</span></Link>
        </div>
        <div className="retail-feature" data-reveal>
          <div className="contour contour--orange" aria-hidden="true" />
          <p className="retail-number">{salesPoints.length}</p>
          <p>verkooppunten in de regio</p>
          <span>Deurne · Liessel · omgeving</span>
        </div>
      </section>

      <section className="section section--events">
        <div className="section-title-row" data-reveal="left">
          <div><p className="eyebrow eyebrow--orange">Samen proosten in de buurt</p><h2>Ontmoet Ons Heise Trots op een evenement.</h2></div>
          <Link className="text-link" href="/evenementen">Evenementen bekijken <span>↗</span></Link>
        </div>
        <div className="event-grid" data-reveal>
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

      <section className="instagram-band" data-reveal>
        <div className="contour contour--orange" aria-hidden="true" />
        <div>
          <p className="eyebrow">Volg Ons Heise Trots</p>
          <h2>Een kijkje in<br />ons bierverhaal.</h2>
        </div>
        <p>Volg Ons Heise Trots voor nieuws over EigenwHEIs en Hoefijzer Tripel, lokale evenementen en momenten uit De Hei in Deurne. Je kunt ons daar ook een bericht sturen over bestellen of samenwerken.</p>
        <a className="button button--light" href={siteConfig.instagram} target="_blank" rel="noreferrer">Volg ons op Instagram <span>↗</span></a>
      </section>

      <section className="section section--faq" aria-labelledby="faq-title">
        <div className="section-heading" data-reveal="left">
          <p className="eyebrow eyebrow--orange">Veelgestelde vragen</p>
          <h2 id="faq-title">Over Ons Heise Trots en onze bieren</h2>
        </div>
        <div className="faq-list" data-reveal>
          {questions.map(([question, answer]) => (
            <details className="faq-item" key={question}>
              <summary>{question}<span aria-hidden="true">+</span></summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="contact-cta" data-reveal>
        <p className="eyebrow eyebrow--orange">Bier bestellen of verkooppunt worden?</p>
        <h2>Proef Ons Heise Trots.<br /><em>Of schenk het bij jou.</em></h2>
        <Link className="button button--orange" href="/contact">Bestellen of samenwerken <span>↗</span></Link>
      </section>
    </main>
    </HomepageMotion>
  );
}
