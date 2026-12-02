import type { Metadata } from "next";
import { ContactForm } from "../../components/contact-form";
import { siteConfig } from "../../lib/site-config";

export const metadata: Metadata = {
  title: "Contact en bestellen",
  description:
    "Neem contact op met Brouwerij Ons Heise Trots uit Deurne. Stel een vraag over speciaalbier, verkooppunten of samenwerken en bestel rechtstreeks via e-mail of socials.",
};

export default function ContactPage() {
  return (
    <main className="page-main">
      <section className="page-hero">
        <p className="eyebrow eyebrow--orange">We horen graag van je</p>
        <h1>Contact &<br /><em>bestellen.</em></h1>
        <p>Een vraag over onze bieren, een verkooppunt of een samenwerking? Stuur ons een bericht. Bestellen gaat rechtstreeks via e-mail of social media.</p>
      </section>
      <section className="section contact-page">
        <div className="contact-details">
          <h2>Neem contact op.</h2>
          <a href={"mailto:" + siteConfig.email}>{siteConfig.email} <span>↗</span></a>
          <a href={siteConfig.instagram} target="_blank" rel="noreferrer">Instagram <span>↗</span></a>
          <a href={siteConfig.facebook} target="_blank" rel="noreferrer">Facebook <span>↗</span></a>
          <p>Je kunt ons mailen of een bericht sturen via Instagram of Facebook. We beantwoorden vragen over bestellen, beschikbaarheid, verkooppunten en samenwerkingen.</p>
        </div>
        <div>
          <h2>Stuur een bericht</h2>
          <ContactForm email={siteConfig.email} />
        </div>
      </section>
    </main>
  );
}

