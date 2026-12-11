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
    style: "Tarwebier",
    alcohol: "6,2% vol.",
    year: "Geïntroduceerd in 2025",
    image: "/eigenwheis.png",
    alt: "Fles EigenwHEIs speciaalbier van Brouwerij Ons Heise Trots",
    accent: "blue",
    description:
      "EigenwHEIs is een zacht en soepel tarwebier van 6,2%, gemaakt met gerst, tarwe en hop. Verkrijgbaar per fles, in een Ons Heise Trots-sixpack of in een doos van 24.",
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
      "Hoefijzer Tripel is een soepele Belgische tripel van 8,3%, met zoete tonen van zoethoutwortel en een subtiele hoptoets. Verkrijgbaar per fles, in een Ons Heise Trots-sixpack of in een doos van 24.",
  },
];

export const salesPoints = [
  { name: "PLUS Bouwmans", category: "Winkels", place: "Sint Jozef, Deurne", takeHome: true },
  { name: "Tennisclub Op Dreef", category: "Sportkantines", place: "Deurne", takeHome: false },
  { name: "SJVV", category: "Sportkantines", place: "Deurne", takeHome: false },
  { name: "SV Deurne Walsberg", category: "Sportkantines", place: "Walsberg, Deurne", takeHome: false },
  { name: "De Snackbar", category: "Horeca", place: "Deurne", takeHome: false },
  { name: "Walhalla", category: "Horeca", place: "Deurne", takeHome: false },
  { name: "Hofke van Marijke", category: "Horeca", place: "Deurne", takeHome: false },
  { name: "Perron Deurne", category: "Horeca", place: "Deurne", takeHome: false },
  { name: "Toeristisch Deurne", category: "Overige verkooppunten", place: "Deurne", takeHome: true },
  { name: "BOP Liessel", category: "Overige verkooppunten", place: "Liessel", takeHome: true },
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
