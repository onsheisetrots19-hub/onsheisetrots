import Link from "next/link";
import { siteConfig } from "../lib/site-config";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <Link href="/" className="footer-wordmark">ONS HEISE TROTS<span>DE HEI · DEURNE</span></Link>
        <p>Speciale bieren voor speciale momenten.</p>
        <div className="footer-socials">
          <a href={siteConfig.instagram} target="_blank" rel="noreferrer">Instagram ↗</a>
          <a href={siteConfig.facebook} target="_blank" rel="noreferrer">Facebook ↗</a>
          <a href={siteConfig.untappd} target="_blank" rel="noreferrer">Untappd ↗</a>
          <a href={"mailto:" + siteConfig.email}>E-mail ↗</a>
        </div>
      </div>
      <div className="footer-bottom">
        <span>Met trots gebrouwen voor mooie momenten in De Hei en Deurne.</span>
        <span>Alcohol is geen product voor minderjarigen. Geniet bewust.</span>
      </div>
    </footer>
  );
}
