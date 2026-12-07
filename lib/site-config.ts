export const siteConfig = {
  name: "Brouwerij Ons Heise Trots",
  email: "onsheisetrots19@gmail.com",
  instagram: "https://www.instagram.com/onsheisetrots/",
  facebook: "https://www.facebook.com/profile.php?id=100086629066981",
  untappd: "https://untappd.com/OnsHeiseTrots",
  location: "De Hei, Deurne, Noord-Brabant",
  siteUrl:
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? "https://" + process.env.VERCEL_PROJECT_PRODUCTION_URL
      : "https://onsheisetrots.vercel.app"),
  motto: "Speciale bieren voor speciale momenten.",
};

export const products = [
  {
    slug: "eigenwheis",
    name: "EigenwHEIs",
    style: "Speciaalbier",
    alcohol: "6,2% vol.",
    year: "Geïntroduceerd in 2025",
    image: "/eigenwheis.png",
    alt: "Fles EigenwHEIs speciaalbier van Brouwerij Ons Heise Trots",
    accent: "blue",
    description:
      "EigenwHEIs is een soepel tarwebier van 6,2%, ontwikkeld door vrienden uit De Hei in Deurne. Met gerst, tarwe en hop is dit toegankelijke speciaalbier gemaakt om samen van te genieten. Vraag ons naar de actuele beschikbaarheid.",
  },
  {
    slug: "hoefijzer-tripel",
    name: "Hoefijzer Tripel",
    style: "Tripel",
    alcohol: "8,3% vol.",
    year: "Sinds 2022",
    image: "/hoefijzer-tripel.png",
    alt: "Fles Hoefijzer Tripel van Brouwerij Ons Heise Trots",
    accent: "orange",
    description:
      "Hoefijzer Tripel is een Belgische tripel van 8,3% met een subtiele hoptoets en een vleugje zoethoutwortel. Dit speciaalbier van Ons Heise Trots uit Deurne maakt sinds 2022 deel uit van ons assortiment.",
  },
];

export const salesPoints = [
  { name: "PLUS Bouwmans", category: "Winkels", place: "Deurne" },
  { name: "Tennisclub Op Dreef", category: "Sportkantines", place: "Deurne" },
  { name: "SJVV", category: "Sportkantines", place: "Deurne" },
  { name: "SV Deurne Walsberg", category: "Sportkantines", place: "Walsberg, Deurne" },
  { name: "De Snackbar", category: "Horeca", place: "Deurne" },
  { name: "Walhalla", category: "Horeca", place: "Deurne" },
  { name: "Hofke van Marijke", category: "Horeca", place: "Deurne" },
  { name: "Perron Deurne", category: "Horeca", place: "Deurne" },
  { name: "Toeristisch Deurne", category: "Overige verkooppunten", place: "Deurne" },
  { name: "BOP Liessel", category: "Overige verkooppunten", place: "Liessel" },
];

export const upcomingEvents = [
  { name: "Eurosjopper", place: "Lierop", note: "Op de planning voor 2027." },
  { name: "Princenbier", place: "De regio", note: "Op de planning voor 2027." },
  { name: "Kerstmarkt in De Hei", place: "De Hei, Deurne", note: "Op de planning voor 2027." },
];

export const pastEvents = [
  { name: "Onthulling van EigenwHEIs", place: "TPC Op Dreef, Deurne · 7 november 2025", note: "Drie monniken onthulden het tweede bier van Ons Heise Trots tijdens een feestelijke proeverij." },
  { name: "Eurosjopper 2026", place: "Lierop, Noord-Brabant", note: "Ons Heise Trots schonk speciaalbier per glas aan festivalbezoekers." },
  { name: "Kerstmarkt in De Hei", place: "De Hei, Deurne", note: "Een lokaal evenement waar bier, sixpacks en merchandise samenkomen." },
];
