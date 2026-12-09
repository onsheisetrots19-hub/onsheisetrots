import Image from "next/image";
import Link from "next/link";
import { MobileMenu } from "./mobile-menu";
import { siteConfig } from "../lib/site-config";

const links = [
  { href: "/bieren", label: "Onze bieren" },
  { href: "/over-ons", label: "Over ons" },
  { href: "/verkooppunten", label: "Verkooppunten" },
  { href: "/evenementen", label: "Evenementen" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader() {
  return (
    <header className="site-header">
      <Link className="brand" href="/" aria-label="Brouwerij Ons Heise Trots, home">
        <Image src="/logo-ons-heise-trots.png" alt="Ons Heise Trots" width={602} height={158} priority />
      </Link>
      <nav aria-label="Hoofdnavigatie">
        {links.map((link) => <Link href={link.href} key={link.href}>{link.label}</Link>)}
        <a href={siteConfig.untappd} target="_blank" rel="noreferrer">Untappd ↗</a>
        <Link className="nav-cta" href="/contact">Bestellen <span>↗</span></Link>
      </nav>
      <MobileMenu links={links} untappd={siteConfig.untappd} />
    </header>
  );
}
