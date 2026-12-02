import type { Metadata } from "next";
import Link from "next/link";
import { ProductCard } from "../../components/product-card";
import { products } from "../../lib/site-config";

export const metadata: Metadata = {
  title: "Onze bieren",
  description:
    "Ontdek de twee eigen speciaalbieren van Brouwerij Ons Heise Trots uit Deurne: Hoefijzer Tripel en EigenwHEIs.",
};

export default function BeersPage() {
  return (
    <main className="page-main">
      <section className="page-hero">
        <p className="eyebrow eyebrow--orange">Gebrouwen in De Hei</p>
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
    </main>
  );
}
