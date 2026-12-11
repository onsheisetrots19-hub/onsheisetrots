import type { Metadata } from "next";
import Link from "next/link";
import { salesPoints } from "../../lib/site-config";

export const metadata: Metadata = {
  title: "Verkooppunten in Deurne en omgeving",
  description:
    "Bekijk waar de speciaalbieren van Ons Heise Trots verkrijgbaar zijn in Deurne, Walsberg en Liessel. Vraag bij de locatie naar de actuele voorraad.",
};

const categories = ["Winkels", "Sportkantines", "Horeca", "Overige verkooppunten"];

export default function SalesPointsPage() {
  return (
    <main className="page-main">
      <section className="page-hero">
        <p className="eyebrow eyebrow--orange">Lokaal verkrijgbaar</p>
        <h1>Waar vind je<br /><em>Ons Heise Trots?</em></h1>
        <p>Onze bieren zijn te vinden bij lokale winkels, sportkantines, horecazaken en andere verkooppunten in Deurne en omgeving.</p>
      </section>
      <section className="section sales-list">
        {categories.map((category) => {
          const points = salesPoints.filter((point) => point.category === category);
          if (!points.length) return null;
          return (
            <div className="sales-category" key={category}>
              <h2>{category}</h2>
              <div className="sales-grid">
                {points.map((point) => (
                  <article className="sales-card" key={point.name}>
                    <span className="sales-pin">✦</span>
                    <h3>{point.name}</h3>
                    <p>{point.place}</p>
                    {point.takeHome && <p className="sales-card__availability">Flesjes en verpakkingen voor thuis</p>}
                  </article>
                ))}
              </div>
            </div>
          );
        })}
        <p className="small-note">De voorraad verschilt per locatie. Neem vooraf contact op met het verkooppunt of vraag het ons via e-mail of social media.</p>
        <Link className="button button--orange" href="/contact">Vraag waar jouw bier verkrijgbaar is <span>↗</span></Link>
      </section>
    </main>
  );
}

