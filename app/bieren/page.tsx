import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ProductCard } from "../../components/product-card";
import { UntappdCheckins } from "../../components/untappd-checkins";
import { products } from "../../lib/site-config";

export const metadata: Metadata = {
  title: "Onze bieren",
  description:
    "Ontdek de twee eigen speciaalbieren van Brouwerij Ons Heise Trots uit Deurne: Hoefijzer Tripel en EigenwHEIs.",
};

export default function BeersPage() {
  return (
    <main className="page-main beers-page">
      <section className="page-hero">
        <p className="eyebrow eyebrow--orange">Eigen recepten uit De Hei</p>
        <h1>Twee bieren.<br /><em>Eigen karakter.</em></h1>
        <p>Ontdek Hoefijzer Tripel en EigenwHEIs, de speciaalbieren van Brouwerij Ons Heise Trots.</p>
      </section>
      <section className="section section--products">
        <div className="product-grid">
          {products.map((product) => <ProductCard key={product.slug} product={product} />)}
        </div>
        <p className="small-note">Vraag ons naar de actuele beschikbaarheid en de verkooppunten bij jou in de buurt.</p>
        <Link className="text-link" href="/verkooppunten">Bekijk verkooppunten <span>↗</span></Link>
      </section>
      <section className="section beer-photo-section" aria-labelledby="beer-photos-title">
        <div className="section-heading">
          <p className="eyebrow eyebrow--orange">Van fles tot glas</p>
          <h2 id="beer-photos-title">Ons bier voor thuis en aan tafel.</h2>
        </div>
        <div className="beer-photo-gallery">
          <figure className="beer-photo-card beer-photo-card--pack">
            <Image src="/eigenwheis-sixpack-lokaal.jpg" alt="EigenwHEIs in de Ons Heise Trots sixpackverpakking" width={1600} height={1067} sizes="(max-width: 620px) 90vw, (max-width: 1000px) 45vw, 30vw" />
            <figcaption>EigenwHEIs in onze sixpackverpakking</figcaption>
          </figure>
          <figure className="beer-photo-card beer-photo-card--bottles">
            <Image src="/ons-heise-trots-bieren.jpg" alt="Een fles Hoefijzer Tripel en een fles EigenwHEIs naast elkaar" width={1600} height={1067} sizes="(max-width: 620px) 90vw, (max-width: 1000px) 45vw, 30vw" />
            <figcaption>EigenwHEIs en Hoefijzer Tripel</figcaption>
          </figure>
          <figure className="beer-photo-card beer-photo-card--glass">
            <Image src="/ons-heise-trots-tulpglas.jpg" alt="Tulpglas met het logo van Ons Heise Trots" width={1600} height={1067} sizes="(max-width: 620px) 90vw, (max-width: 1000px) 45vw, 30vw" />
            <figcaption>Het lekkerst geschonken in ons eigen tulpglas</figcaption>
          </figure>
        </div>
      </section>
      <UntappdCheckins />
    </main>
  );
}
