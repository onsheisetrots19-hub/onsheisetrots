import { siteConfig } from "@/lib/site-config";

const beers = [
  {
    style: "Tripel",
    name: "Hoefijzer Tripel",
    text: "Een karaktervol speciaalbier voor momenten die om iets bijzonders vragen.",
  },
  {
    style: "Speciaalbier",
    name: "EigenwHEIs",
    text: "Een eigenzinnig bier met een naam die onmiskenbaar uit De Hei komt.",
  },
];

const questions = [
  {
    question: "Waar komt Ons Heise Trots vandaan?",
    answer:
      "Ons Heise Trots komt uit De Hei in Deurne. Wat begon bij een groep vrienden van de carnavalsvereniging, groeide uit tot een kleine speciaalbierbrouwerij.",
  },
  {
    question: "Welke bieren brouwen jullie?",
    answer:
      "Ons assortiment bevat onder andere de Hoefijzer Tripel en EigenwHEIs. Volg onze socials voor actuele informatie.",
  },
  {
    question: "Hoe kan ik bestellen?",
    answer:
      "Bestellen gaat rechtstreeks via e-mail of social media. Neem contact met ons op voor de actuele beschikbaarheid en mogelijkheden.",
  },
];

export default function Home() {
  return (
    <main>
      <header className="header">
        <a className="brand" href="#home" aria-label="Ons Heise Trots, home">
          <span className="brand-mark">OHT</span>
          <span>Ons Heise Trots<small>Speciaalbier uit De Hei</small></span>
        </a>
        <nav aria-label="Hoofdnavigatie">
          <a href="#bieren">Onze bieren</a>
          <a href="#verhaal">Ons verhaal</a>
          <a href="#vragen">Veelgestelde vragen</a>
          <a className="nav-cta" href="#contact">Contact & bestellen</a>
        </nav>
      </header>

      <section className="hero" id="home">
        <div className="hero-copy">
          <p className="eyebrow"><i /> Gebrouwen met trots in De Hei</p>
          <h1>Speciale bieren voor <em>speciale momenten.</em></h1>
          <p className="lead">
            Wij zijn Ons Heise Trots: een kleine speciaalbierbrouwerij uit De Hei
            in Deurne. Ontstaan uit vriendschap, carnaval en de zin om samen iets
            moois te brouwen.
          </p>
          <div className="actions">
            <a className="button" href="#bieren">Ontdek onze bieren <b>↘</b></a>
            <a className="line-link" href="#contact">Stel ons een vraag <b>→</b></a>
          </div>
        </div>
        <div className="hero-art" aria-label="Gestileerde illustratie van een bierglas">
          <div className="sun" />
          <div className="stamp">DE HEI<br /><span>✳</span><br />DEURNE</div>
          <div className="glass"><div className="foam" /><div className="pour"><span>OHT</span></div></div>
          <p>Met aandacht gebrouwen.<br />Samen het lekkerst.</p>
        </div>
        <div className="hero-foot"><span>01 / 04</span><span>Van De Hei, voor iedereen die graag samen proost</span><span>↓</span></div>
      </section>

      <section className="story section" id="verhaal">
        <p className="kicker">Een verhaal uit De Hei <b>✳</b></p>
        <div className="story-grid">
          <h2>Begonnen met een groep vrienden. Gebrouwen voor mooie momenten.</h2>
          <div>
            <p>
              Ons Heise Trots begon bij een groep vrienden van de carnavalsvereniging.
              Een gedeelde liefde voor gezelligheid en speciaalbier bracht ons op het
              idee om zelf te gaan brouwen. Sinds 2019 maken we bieren waar we met
              plezier onze naam op zetten.
            </p>
            <p>
              We zijn trots op onze plek, op de mensen om ons heen en op elk bier
              dat we met anderen kunnen delen. Geen ingewikkeld verhaal: gewoon
              goed bier en samen genieten.
            </p>
            <a className="under-link" href="#contact">Leer ons kennen <span>↗</span></a>
          </div>
        </div>
      </section>

      <section className="beers section" id="bieren">
        <div className="beer-heading">
          <div><p className="kicker">Met trots uit onze ketel</p><h2>Maak kennis met<br /><em>onze bieren.</em></h2></div>
          <p>Elk bier heeft een eigen karakter. Samen hebben ze één ding gemeen: ze zijn gemaakt om van te genieten.</p>
        </div>
        <div className="beer-grid">
          {beers.map((beer, index) => (
            <article className={index ? "beer-card card-green" : "beer-card"} key={beer.name}>
              <div className="card-top"><span>0{index + 1} / OHT</span><span>Gebrouwen in De Hei</span></div>
              <div className="bottle" aria-hidden="true"><div className="cap" /><div className="neck" /><div className="body"><span>ONS<br />HEISE<br /><b>TROTS</b></span></div></div>
              <div className="beer-info"><div><p>{beer.style}</p><h3>{beer.name}</h3></div><span className="arrow">↗</span></div>
              <p className="beer-text">{beer.text}</p>
            </article>
          ))}
        </div>
        <p className="availability">Vraag ons naar de actuele beschikbaarheid en bestelopties.</p>
      </section>

      <section className="quote"><span>✳</span><blockquote>“Een goed bier maakt een mooi moment nóg mooier.”</blockquote><small>— Ons Heise Trots</small></section>

      <section className="faq section" id="vragen">
        <div>
          <p className="kicker">Goed om te weten</p>
          <h2>Veelgestelde<br /><em>vragen.</em></h2>
          <p className="faq-intro">Staat je vraag er niet tussen? Stuur ons gerust een bericht.</p>
          <a className="under-link" href="#contact">Neem contact op <span>↗</span></a>
        </div>
        <div className="faq-list">
          {questions.map(({ question, answer }, index) => (
            <details key={question}>
              <summary><span>0{index + 1}</span>{question}<b>+</b></summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="contact" id="contact">
        <div className="contact-inner">
          <p className="eyebrow"><i /> Zin in een goed gesprek?</p>
          <h2>Proost je met<br /><em>ons mee?</em></h2>
          <p className="lead">Wil je iets weten over onze bieren, bestellen of samenwerken? Stuur ons een bericht. We helpen je graag verder.</p>
          <div className="contact-actions">
            {siteConfig.email ? (
              <a className="button" href={"mailto:" + siteConfig.email}>Mail Ons Heise Trots <b>↗</b></a>
            ) : (
              <span className="contact-placeholder">Vul het e-mailadres in in lib/site-config.ts</span>
            )}
            {siteConfig.instagram ? <a className="social-link" href={siteConfig.instagram}>Instagram ↗</a> : null}
            {siteConfig.facebook ? <a className="social-link" href={siteConfig.facebook}>Facebook ↗</a> : null}
          </div>
          <div className="contact-seal">SPECIALE<br />BIEREN<br /><span>✳</span><br />SPECIALE<br />MOMENTEN</div>
        </div>
      </section>

      <footer className="footer">
        <a className="brand footer-brand" href="#home"><span className="brand-mark">OHT</span><span>Ons Heise Trots<small>Speciaalbier uit De Hei</small></span></a>
        <p>Met trots gebrouwen in De Hei, Deurne.</p>
        <div><a href="#bieren">Onze bieren</a><a href="#verhaal">Ons verhaal</a><a href="#contact">Contact</a></div>
        <small>Alcohol is geen product voor minderjarigen. Geniet bewust.</small>
      </footer>
    </main>
  );
}
