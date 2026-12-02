# Brouwerij Ons Heise Trots

Een Nederlandstalige informatie- en merkwebsite voor Ons Heise Trots, gebouwd met Next.js en bedoeld voor Vercel.

## Starten

Vereist Node.js 20.9 of nieuwer.

1. Voer npm install uit.
2. Voer npm run dev uit.
3. Open http://localhost:3000.

## Beeldbestanden

- public/logo-ons-heise-trots.png: aangeleverd logo (ongewijzigd).
- public/eigenwheis.png: aangeleverde productfoto van EigenwHEIs.
- public/hoefijzer-tripel.png: aangeleverde productfoto van Hoefijzer Tripel.
- De kleurpaletten zijn als decoratieve contourtextuur gecropt met CSS; de bronbestanden blijven ongewijzigd.

## Contactgegevens

E-mail en sociallinks staan in lib/site-config.ts. Het contactformulier opent een e-mailbericht in het e-mailprogramma van de bezoeker; de site slaat geen formuliergegevens op.

## SEO/GEO en publicatie

De site bevat afzonderlijke pagina's voor de bieren, over ons, verkooppunten, evenementen en contact, plus metadata, structured data, sitemap en robots-bestand.

Zodra Vercel het projectdomein heeft toegewezen, stel NEXT_PUBLIC_SITE_URL in op dat volledige domein (inclusief https://). Zo verwijzen metadata en sitemap naar het juiste domein.

Verkooppunten en geplande evenementen zijn ingevoerd op basis van eerder gedeelde projectinformatie. Controleer of ze nog actueel zijn voor publicatie. Er zijn nog geen sfeerfoto's van evenementen aangeleverd; de evenementensecties gebruiken daarom alleen de eigen huisstijlelementen.
