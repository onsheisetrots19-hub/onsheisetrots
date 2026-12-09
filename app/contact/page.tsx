import type { Metadata } from "next";
import { ContactForm } from "../../components/contact-form";
import { siteConfig } from "../../lib/site-config";

export const metadata: Metadata = {
  title: "Contact en bestellen",
  description:
    "Neem contact op met Ons Heise Trots uit Deurne. Stel een vraag of bestel speciaalbier via e-mail of stuur ons een DM op Instagram.",
};

export default function ContactPage() {
  return (
    <main className="page-main">
      <section className="page-hero">
        <p className="eyebrow eyebrow--orange">We horen graag van je</p>
        <h1>Contact &<br /><em>bestellen.</em></h1>
        <p>Een vraag over onze bieren of wil je bestellen? Kies zelf of je ons mailt of een DM stuurt via Instagram.</p>
      </section>
      <section className="section contact-page">
        <div className="contact-details">
          <h2>Bestel via jouw favoriete kanaal.</h2>
          <p>We ontvangen bestellingen en vragen graag via e-mail of Instagram-DM. Via Instagram opent ons profiel; tik daar op ‘Bericht’ om ons te bereiken.</p>
          <div className="contact-channel-actions">
            <a className="button button--orange" href={"mailto:" + siteConfig.email + "?subject=Bestelling%20Ons%20Heise%20Trots"}>Bestel via e-mail <span>↗</span></a>
            <a className="button button--outline" href={siteConfig.instagram} target="_blank" rel="noreferrer">Stuur ons een DM <span>↗</span></a>
          </div>
          <a href={siteConfig.facebook} target="_blank" rel="noreferrer">Facebook <span>↗</span></a>
        </div>
        <div>
          <h2>Liever eerst een bericht opstellen?</h2>
          <ContactForm email={siteConfig.email} />
        </div>
      </section>
    </main>
  );
}

