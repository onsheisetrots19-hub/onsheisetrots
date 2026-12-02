import type { Metadata } from "next";
import Image from "next/image";
import { siteConfig } from "../../lib/site-config";

export const metadata: Metadata = {
  title: "Over Ons Heise Trots",
  description:
    "Lees het verhaal van Brouwerij Ons Heise Trots: zes enthousiaste mensen uit De Hei in Deurne die hun eigen speciaalbier ontwikkelen.",
};

export default function AboutPage() {
  return (
    <main className="page-main">
      <section className="page-hero page-hero--texture">
        <div className="hero-texture hero-texture--orange" aria-hidden="true" />
        <p className="eyebrow eyebrow--orange">Een initiatief uit De Hei</p>
        <h1>Vrienden met een idee.<br /><em>Een brouwerij met trots.</em></h1>
        <p>Ons Heise Trots is een lokale speciaalbierbrouwerij uit Deurne, Noord-Brabant. Wat begon bij een groep vrienden uit de carnavalsvereniging, groeide uit tot een eigen biermerk.</p>
      </section>
      <section className="section about-story">
        <div><p className="eyebrow eyebrow--orange">Zes enthousiaste mensen</p><h2>Samen bedacht.<br />Met zorg ontwikkeld.</h2></div>
        <div>
          <p>Ons Heise Trots is een initiatief van zes enthousiaste mensen. We delen de liefde voor gezelligheid, onze omgeving en speciaalbier. Sinds 2019 bouwen we stap voor stap aan ons lokale biermerk.</p>
          <p>De recepten ontwikkelen we volledig in eigen beheer. Het brouwen gebeurt bij een externe brouwerij. Zo kunnen we ons richten op de ideeën en bieren die we zelf willen maken, en op de momenten waarop mensen samen van ons bier genieten.</p>
          <p>We willen Ons Heise Trots verder laten groeien als lokaal biermerk, meer mensen kennis laten maken met onze bieren en op passende momenten aanwezig zijn bij lokale evenementen.</p>
          <p>Ons motto vat het mooi samen: <strong>{siteConfig.motto}</strong></p>
        </div>
      </section>
      <section className="section about-team" aria-labelledby="team-title">
        <div className="section-title-row">
          <div>
            <p className="eyebrow eyebrow--orange">De gezichten achter het bier</p>
            <h2 id="team-title">Samen zijn we de brouwers.</h2>
          </div>
          <p className="section-intro">Van de eerste brouwdag tot de bieren van nu: Ons Heise Trots maken we samen.</p>
        </div>
        <div className="team-slider" tabIndex={0} aria-label="Foto's van de brouwers van Ons Heise Trots">
          <figure className="team-card team-card--process">
            <Image src="/brouwproces-2019-1.jpg" alt="Een van de brouwers aan het werk tijdens het eerste brouwproces" fill sizes="(max-width: 620px) 82vw, 28vw" />
            <figcaption><span>Eerste brouwproces</span><strong>Van idee naar brouwketel</strong></figcaption>
          </figure>
          <figure className="team-card team-card--process">
            <Image src="/brouwproces-2019-2.jpg" alt="De groep vrienden tijdens een vroeg brouwproces" fill sizes="(max-width: 620px) 82vw, 28vw" />
            <figcaption><span>Eerste brouwproces</span><strong>Samen aan de slag</strong></figcaption>
          </figure>
          <figure className="team-card team-card--group">
            <Image src="/team-zonder-arno.png" alt="Een groepsfoto van Ons Heise Trots, zonder Arno" fill sizes="(max-width: 620px) 82vw, 28vw" />
            <figcaption><span>Ons Heise Trots</span><strong>De groep, zonder Arno</strong></figcaption>
          </figure>
          <figure className="team-card"><Image src="/quinten-aarts.png" alt="Quinten Aarts, brouwer bij Ons Heise Trots" fill sizes="(max-width: 620px) 82vw, 28vw" /><figcaption><span>De brouwers</span><strong>Quinten Aarts</strong></figcaption></figure>
          <figure className="team-card"><Image src="/patrick-smets.png" alt="Patrick Smets, brouwer bij Ons Heise Trots" fill sizes="(max-width: 620px) 82vw, 28vw" /><figcaption><span>De brouwers</span><strong>Patrick Smets</strong></figcaption></figure>
          <figure className="team-card"><Image src="/arno-keunen.png" alt="Arno Keunen, brouwer bij Ons Heise Trots" fill sizes="(max-width: 620px) 82vw, 28vw" /><figcaption><span>De brouwers</span><strong>Arno Keunen</strong></figcaption></figure>
          <figure className="team-card"><Image src="/frank-van-rooij.png" alt="Frank van Rooij, brouwer bij Ons Heise Trots" fill sizes="(max-width: 620px) 82vw, 28vw" /><figcaption><span>De brouwers</span><strong>Frank van Rooij</strong></figcaption></figure>
          <figure className="team-card"><Image src="/mark-aarts.png" alt="Mark Aarts, brouwer bij Ons Heise Trots" fill sizes="(max-width: 620px) 82vw, 28vw" /><figcaption><span>De brouwers</span><strong>Mark Aarts</strong></figcaption></figure>
          <figure className="team-card"><Image src="/dirk-keunen.png" alt="Dirk Keunen, brouwer bij Ons Heise Trots" fill sizes="(max-width: 620px) 82vw, 28vw" /><figcaption><span>De brouwers</span><strong>Dirk Keunen</strong></figcaption></figure>
        </div>
        <p className="team-hint">Veeg of scroll om de foto’s te bekijken <span aria-hidden="true">→</span></p>
      </section>
      <section className="about-values">
        <div><span>01</span><h3>Lokaal geworteld</h3><p>Met trots uit De Hei, Deurne.</p></div>
        <div><span>02</span><h3>Eigen recepten</h3><p>Van idee tot recept in eigen beheer.</p></div>
        <div><span>03</span><h3>Samen genieten</h3><p>Bier voor momenten die je deelt.</p></div>
      </section>
    </main>
  );
}
