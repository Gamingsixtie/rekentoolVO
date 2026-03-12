import { Product, Category } from "./types";

export const products: Product[] = [
  // === LVS ===
  {
    id: "cito-lib-vo-plus",
    name: "Leerling in beeld VO — Plus",
    provider: "Cito",
    category: "LVS",
    isCitoProduct: true,
    pricePublic: true,
    contactUrl: "https://www.cito.nl/contact",
    contactEmail: "klantenservice@cito.nl",
    schoolYear: "2025-2026",
    pricingModelLabel: "per leerling per toets",
    bundelInfo: "Inclusief Breed leerlingbeeld (SE + LWH) — geen extra kosten",
    includedFeatures: [
      "Nederlands leesvaardigheid + woordenschat",
      "Engels leesvaardigheid + woordenschat",
      "Rekenen-wiskunde",
      "Cito Portal + beheermodule + rapportage",
      "Gepersonaliseerde antwoordbladen",
      "Dyslexie-geschikt",
      "Breed leerlingbeeld (SE + LWH) inbegrepen",
    ],
    notes: [
      "€12,60 per leerling per toets",
      "Inclusief Breed leerlingbeeld (SE + LWH)",
      "Vanaf 2026-2027 verhuist naar platform Woots",
    ],
  },
  {
    id: "cito-lib-vo-basis",
    name: "Leerling in beeld VO — Basis",
    provider: "Cito",
    category: "LVS",
    isCitoProduct: true,
    pricePublic: true,
    contactUrl: "https://www.cito.nl/contact",
    contactEmail: "klantenservice@cito.nl",
    schoolYear: "2025-2026",
    pricingModelLabel: "per leerling per toets",
    includedFeatures: [
      "Nederlands leesvaardigheid + woordenschat",
      "Engels leesvaardigheid + woordenschat",
      "Rekenen-wiskunde",
      "Cito Portal + beheermodule + rapportage",
      "Gepersonaliseerde antwoordbladen",
      "Dyslexie-geschikt",
    ],
    notes: [
      "€10,50 per leerling per toets",
      "Alleen kerntoetsen (taal + rekenen)",
      "Breed leerlingbeeld NIET inbegrepen",
    ],
  },
  {
    id: "bureau-ice-jij-standaard",
    name: "JIJ! LVS — Standaard",
    provider: "Bureau ICE",
    category: "LVS",
    isCitoProduct: false,
    pricePublic: false,
    contactUrl: "https://www.bureau-ice.nl/voortgezet-onderwijs/jij-leerlingvolgsysteem",
    contactEmail: "jij@bureau-ice.nl",
    schoolYear: "2025-2026",
    pricingModelLabel: "vast + per toets",
    includedFeatures: [
      "Volgtoetsen taal en rekenen",
      "Rapportages op referentieniveaus",
      "Adaptieve toetsroutes",
    ],
    notes: [
      "⚠️ Fictieve prijzen",
      "Pay-per-use: betaal alleen voor afgenomen toetsen",
    ],
  },
  {
    id: "bureau-ice-jij-plus",
    name: "JIJ! LVS — Plus",
    provider: "Bureau ICE",
    category: "LVS",
    isCitoProduct: false,
    pricePublic: false,
    contactUrl: "https://www.bureau-ice.nl/voortgezet-onderwijs/jij-leerlingvolgsysteem",
    contactEmail: "jij@bureau-ice.nl",
    schoolYear: "2025-2026",
    pricingModelLabel: "vast + per toets",
    includedFeatures: [
      "Volgtoetsen taal en rekenen",
      "Zelfevaluaties (Leeraanpak, Creatief vermogen, Sociale context)",
      "SE kijk- en luistervaardigheid",
      "NT2-leerlingen aanbod",
      "JIJ! Plus Toetscreatie",
      "Adaptieve toetsroutes",
      "Rapportages op referentieniveaus",
    ],
    notes: [
      "⚠️ Fictieve prijzen",
      "Inclusief alle aanvullende modules",
      "Gratis demo-account (3 weken) beschikbaar",
    ],
  },
  {
    id: "dia-lvs",
    name: "Dia LVS",
    provider: "Dia",
    category: "LVS",
    isCitoProduct: false,
    pricePublic: false,
    contactUrl: "https://www.dia.nl",
    schoolYear: "2025-2026",
    pricingModelLabel: "op aanvraag",
    includedFeatures: [
      "Adaptieve en formatieve volgtoetsen (taal + rekenen)",
      "Dia Groeiwijzer rapportage",
      "Geijkt aan landelijke referentieniveaus",
      "Doorlopende leerlijn PO → VO",
    ],
    notes: [
      "Voorheen Diataal, nu rebranded naar Dia",
      "Methode-onafhankelijk",
    ],
  },

  // === CAPACITEITENTEST ===
  {
    id: "cito-cap-vo",
    name: "Cognitieve capaciteitentest VO",
    provider: "Cito",
    category: "CAP",
    isCitoProduct: true,
    pricePublic: false,
    contactUrl: "https://www.cito.nl/contact",
    contactEmail: "klantenservice@cito.nl",
    schoolYear: "2025-2026",
    pricingModelLabel: "per leerling per afname",
    includedFeatures: [
      "Digitale capaciteitentest",
      "Rapportage per leerling",
      "Via Leerling in beeld platform",
    ],
    notes: [
      "Prijs via bestelformulier op Cito-website",
      "Digitale afname, geen materiaalkosten",
    ],
  },
  {
    id: "boom-nio",
    name: "NIO",
    provider: "Boom Test Onderwijs",
    category: "CAP",
    isCitoProduct: false,
    pricePublic: true,
    contactUrl: "https://www.boom.nl",
    schoolYear: "2025-2026",
    pricingModelLabel: "eenmalig + per afname",
    includedFeatures: [
      "Intelligentietest",
      "Scoringsservice",
      "Rapportage per leerling",
      "COTAN-goedgekeurd",
    ],
    notes: [
      "Papieren test (2 uur afnameduur)",
      "Eerste jaar: basisset + materialen (eenmalig)",
      "Vervolgjaren: alleen antwoordbladen + scoring",
    ],
  },

  // === SOCIAAL-EMOTIONEEL / LWH ===
  {
    id: "cito-breed-leerlingbeeld",
    name: "Breed leerlingbeeld (SE + LWH)",
    provider: "Cito",
    category: "SE",
    isCitoProduct: true,
    pricePublic: true,
    contactUrl: "https://www.cito.nl/contact",
    schoolYear: "2025-2026",
    pricingModelLabel: "inbegrepen bij LiB VO",
    bundelInfo: "Inbegrepen bij Leerling in beeld VO Plus — geen extra kosten",
    includedFeatures: [
      "Vragenlijst Sociaal-emotioneel functioneren (2x per licentie)",
      "Vragenlijst Leer-werkhouding (2x per licentie)",
    ],
    notes: [
      "Inbegrepen bij Leerling in beeld VO-licentie",
      "Geen extra kosten",
    ],
  },
  {
    id: "psi-svl",
    name: "SVL (SchoolVragenLijst)",
    provider: "Psi Testuitgevers",
    category: "SE",
    isCitoProduct: false,
    pricePublic: true,
    contactUrl: "https://www.svldigitaal.nl",
    schoolYear: "2025-2026",
    pricingModelLabel: "€3,50 per leerling",
    includedFeatures: [
      "Welbevinden (Plezier op School, Sociaal Aanvaard, Relatie Leerkrachten)",
      "Motivatie (Leertaakgerichtheid, Concentratie, Huiswerkattitude)",
      "Zelfvertrouwen (Uitdrukkingsvaardigheid, Proefwerken, Sociale Vaardigheid)",
    ],
    notes: [
      "COTAN-goedgekeurd",
      "Aanbevolen door Onderwijsinspectie",
      "80 stellingen, 30-50 minuten afnameduur",
      "Meest gebruikte SE-test in NL onderwijs (sinds 1982)",
    ],
  },
  {
    id: "psi-saqi",
    name: "SAQI",
    provider: "Psi Testuitgevers",
    category: "SE",
    isCitoProduct: false,
    pricePublic: false,
    contactUrl: "https://www.saqi.nl",
    schoolYear: "2025-2026",
    pricingModelLabel: "op aanvraag",
    includedFeatures: [
      "Alles van SVL maar adaptief",
      "SchoolVeiligheid-vragenlijst",
      "Extra schalen voor pestgedrag en schoolklimaat",
    ],
    notes: [
      "Adaptieve versie van SVL",
      "COTAN-goedgekeurd",
    ],
  },
  {
    id: "vensters-vo",
    name: "Vensters (Onderzoek-module)",
    provider: "VO-raad / Kennisnet",
    category: "SE",
    isCitoProduct: false,
    pricePublic: false,
    contactUrl: "https://www.vensters.nl",
    schoolYear: "2025-2026",
    pricingModelLabel: "platformlicentie",
    includedFeatures: [
      "Leerlingtevredenheidsonderzoek",
      "Oudertevredenheidsonderzoek",
      "Scholen op de kaart",
    ],
    notes: [
      "Geen directe concurrent van SVL/SAQI als SE-meetinstrument",
      "Breder platform voor schoolverantwoording en kwaliteitszorg",
    ],
  },
];

export function getCitoProductForCategory(category: Category): Product | undefined {
  return products.find((p) => p.category === category && p.isCitoProduct);
}

export function getNonCitoProducts(category: Category): Product[] {
  return products
    .filter((p) => p.category === category && !p.isCitoProduct)
    .sort((a, b) => a.name.localeCompare(b.name));
}

export function getAllProductsForCategory(category: Category): Product[] {
  return products
    .filter((p) => p.category === category)
    .sort((a, b) => a.provider.localeCompare(b.provider));
}

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}
