import type { Metadata } from "next";
import Link from "next/link";
import { pastEvents, upcomingEvents, siteConfig } from "../../lib/site-config";

export const metadata: Metadata = {
  title: "Evenementen en bierfestivals",
  description:
    "Ontmoet Brouwerij Ons Heise Trots op lokale evenementen in Deurne en omgeving, waaronder Eurosjopper, Princenbier en de Kerstmarkt in De Hei.",
};

export default function EventsPage() {
  return (
    <main className="page-main">
      <section className="page-hero page-hero--texture">
        <div className="hero-texture hero-texture--orange" aria-hidden="true" />
        <p className="eyebrow eyebrow--orange">Samen proosten in de buurt</p>
        <h1>Van De Hei naar<br /><em>het evenement.</em></h1>
        <p>We ontmoeten graag bierliefhebbers bij lokale markten, festivals en eigen bierpresentaties. De precieze data delen we zodra ze bekend zijn.</p>
      </section>
      <section className="section">
        <p className="eyebrow eyebrow--orange">Op de planning voor 2027</p>
        <div className="event-grid event-grid--page">
          {upcomingEvents.map((event, index) => (
            <article className="event-card" key={event.name}>
              <span className="event-symbol" aria-hidden="true">✦</span>
              <p className="eyebrow eyebrow--muted">{event.place}</p>
              <h2>{event.name}</h2>
              <p>{event.note}</p>
            </article>
          ))}
        </div>
        <p className="small-note">De agenda kan veranderen. Volg ons op <a href={siteConfig.instagram}>Instagram</a> of <a href={siteConfig.facebook}>Facebook</a> voor actuele data en informatie.</p>
      </section>
      <section className="section section--past-events">
        <p className="eyebrow eyebrow--orange">Momenten die we samen beleefden</p>
        <h2>Terugblik</h2>
        <div className="event-grid event-grid--page">
          {pastEvents.map((event) => (
            <article className="event-card event-card--past" key={event.name}>
              <div className="event-pattern" aria-hidden="true" />
              <p className="eyebrow eyebrow--muted">{event.place}</p>
              <h3>{event.name}</h3>
              <p>{event.note}</p>
            </article>
          ))}
        </div>
        <p className="small-note">Bekijk <Link className="text-link" href="/bieren/eigenwheis">de terugblik op de onthulling van EigenwHEIs <span>↗</span></Link>.</p>
      </section>
    </main>
  );
}

