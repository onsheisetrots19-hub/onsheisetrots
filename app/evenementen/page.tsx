import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { pastEvents, upcomingEvents, siteConfig } from "../../lib/site-config";

export const metadata: Metadata = {
  title: "Evenementen en bierfestivals in Deurne en Lierop",
  description:
    "Bekijk foto's van Ons Heise Trots bij Eurosjopper 2026 in Lierop en ontdek lokale bierfestivals en evenementen in Deurne en omgeving.",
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
        <details className="event-gallery-disclosure eurosjopper-retrospective">
          <summary>
            <div>
              <p className="eyebrow eyebrow--orange">Festivalfoto’s · Lierop, Noord-Brabant</p>
              <h3>Eurosjopper 2026</h3>
            </div>
            <span className="event-gallery-prompt">Bekijk de foto’s</span>
          </summary>
          <div className="event-gallery-content">
            <p className="event-gallery-intro">Tijdens Eurosjopper 2026 schonk Ons Heise Trots speciaalbier per glas aan festivalbezoekers. Deze foto’s laten de bar, het team en de sfeer op het festivalterrein in Lierop zien.</p>
            <div className="memory-gallery eurosjopper-gallery" aria-label="Foto’s van Ons Heise Trots bij Eurosjopper 2026 in Lierop">
              <figure>
                <Image src="/eurosjopper-2026-speciaalbier-inschenken.jpeg" alt="Speciaalbier wordt ingeschonken aan de bar tijdens Eurosjopper 2026 in Lierop" width={1200} height={1600} sizes="(max-width: 620px) 90vw, 360px" />
                <figcaption>Speciaalbier inschenken aan de festivalbar</figcaption>
              </figure>
              <figure>
                <Image src="/eurosjopper-2026-team-achter-de-bar.jpeg" alt="Team achter de bar tijdens Eurosjopper 2026, met shirts met de tekst Speciale biertjes voor speciale momenten" width={1200} height={1600} sizes="(max-width: 620px) 90vw, 360px" />
                <figcaption>Het team achter de bar in Ons Heise Trots-shirts</figcaption>
              </figure>
              <figure>
                <Image src="/eurosjopper-2026-festivalbar-lierop.jpeg" alt="Festivalbezoekers bij de buitenbar tijdens Eurosjopper 2026 in Lierop" width={1200} height={1600} sizes="(max-width: 620px) 90vw, 360px" />
                <figcaption>Bezoekers aan de bar op het festivalterrein</figcaption>
              </figure>
              <figure>
                <Image src="/eurosjopper-2026-drukte-bij-de-bar.jpeg" alt="Bezoekers verzamelen zich bij de bar tijdens Eurosjopper 2026 in Lierop" width={1200} height={1600} sizes="(max-width: 620px) 90vw, 360px" />
                <figcaption>De drukte en festivalsfeer bij de bar</figcaption>
              </figure>
            </div>
          </div>
        </details>
        <details className="event-gallery-disclosure eigenwheis-retrospective">
          <summary>
            <div>
              <p className="eyebrow eyebrow--blue">Bierpresentatie · Deurne · 7 november 2025</p>
              <h3>De onthulling van EigenwHEIs</h3>
            </div>
            <span className="event-gallery-prompt">Bekijk de foto’s</span>
          </summary>
          <div className="event-gallery-content">
            <p className="event-gallery-intro">Drie monniken onthulden EigenwHEIs bij TPC Op Dreef in Deurne. Met Heise Tickets proefden bezoekers eerst Hoefijzer Tripel, daarna EigenwHEIs en vervolgens een bier naar keuze.</p>
            <div className="memory-gallery eigenwheis-gallery" aria-label="Foto’s van de onthulling van EigenwHEIs bij TPC Op Dreef in Deurne">
              <figure>
                <Image src="/eigenwheis-onthulling-monniken.jpg" alt="De drie monniken tijdens de onthulling van EigenwHEIs in Deurne" width={1600} height={1067} sizes="(max-width: 620px) 90vw, 360px" />
                <figcaption>Het mysterieuze onthullingsmoment</figcaption>
              </figure>
              <figure>
                <Image src="/eigenwheis-presentatie-proeverij.jpg" alt="Bezoekers proeven speciaalbier tijdens de presentatieavond van EigenwHEIs" width={1600} height={1024} sizes="(max-width: 620px) 90vw, 360px" />
                <figcaption>Samen proeven bij TPC Op Dreef</figcaption>
              </figure>
              <figure>
                <Image src="/eigenwheis-presentatie-flessen.jpg" alt="Flessen EigenwHEIs klaar voor de presentatieavond in Deurne" width={1600} height={1067} sizes="(max-width: 620px) 90vw, 360px" />
                <figcaption>EigenwHEIs klaar om ontdekt te worden</figcaption>
              </figure>
            </div>
          </div>
        </details>
        <p className="small-note">Lees meer over <Link className="text-link" href="/bieren/eigenwheis">EigenwHEIs op de bierpagina <span>↗</span></Link>.</p>
      </section>
    </main>
  );
}

