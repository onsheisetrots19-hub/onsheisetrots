import type { Metadata } from "next";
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
      <section className="about-values">
        <div><span>01</span><h3>Lokaal geworteld</h3><p>Met trots uit De Hei, Deurne.</p></div>
        <div><span>02</span><h3>Eigen recepten</h3><p>Van idee tot recept in eigen beheer.</p></div>
        <div><span>03</span><h3>Samen genieten</h3><p>Bier voor momenten die je deelt.</p></div>
      </section>
    </main>
  );
}
