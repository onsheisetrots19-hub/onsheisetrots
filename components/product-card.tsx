import Image from "next/image";
import Link from "next/link";

type Props = {
  name: string;
  style: string;
  alcohol: string;
  year: string;
  image: string;
  alt: string;
  accent: string;
  slug: string;
  description: string;
};

export function ProductCard({ product }: { product: Props }) {
  return (
    <article className={"product-card product-card--" + product.accent}>
      <Link className="product-card__image" href={"/bieren/" + product.slug} aria-label={"Meer over " + product.name}>
        <span className="product-glow" aria-hidden="true" />
        <Image src={product.image} alt={product.alt} width={760} height={1140} sizes="(max-width: 760px) 90vw, 42vw" />
      </Link>
      <div className="product-card__copy">
        <p className="eyebrow">{product.style} <span>·</span> {product.alcohol}</p>
        <h3><Link href={"/bieren/" + product.slug}>{product.name}</Link></h3>
        <p>{product.description}</p>
        <Link className="text-link" href={"/bieren/" + product.slug}>Ontdek dit bier <span>↗</span></Link>
      </div>
    </article>
  );
}
