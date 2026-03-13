import { Category, FeatureSpec, FeatureKey, Product, FeatureStatus } from "./types";

/** Canonical feature registry per categorie */
export const featureRegistry: Record<Category, FeatureSpec[]> = {
  LVS: [
    // Kernfuncties
    { key: "toets-nl-lezen", label: "Nederlands leesvaardigheid", groep: "kernfunctie" },
    { key: "toets-nl-woordenschat", label: "Nederlands woordenschat", groep: "kernfunctie" },
    { key: "toets-en-lezen", label: "Engels leesvaardigheid", groep: "kernfunctie" },
    { key: "toets-en-woordenschat", label: "Engels woordenschat", groep: "kernfunctie" },
    { key: "toets-rekenen", label: "Rekenen-wiskunde", groep: "kernfunctie" },
    { key: "toets-adaptief", label: "Adaptieve toetsen", groep: "kernfunctie" },
    { key: "toets-formatief", label: "Formatieve toetsen", groep: "kernfunctie" },
    // Extra
    { key: "se-inbegrepen", label: "SE-functioneren inbegrepen", groep: "extra" },
    { key: "lwh-inbegrepen", label: "Leer-werkhouding inbegrepen", groep: "extra" },
    { key: "zelfevaluaties", label: "Zelfevaluaties", groep: "extra" },
    { key: "nt2-aanbod", label: "NT2-leerlingen aanbod", groep: "extra" },
    { key: "toetscreatie", label: "Eigen toetsen maken", groep: "extra" },
    { key: "doorlopende-leerlijn", label: "Doorlopende leerlijn PO→VO", groep: "extra" },
    { key: "oefenmateriaal", label: "Oefenmateriaal op maat", groep: "extra" },
    // Rapportage
    { key: "rapportage-referentieniveaus", label: "Rapportage op referentieniveaus", groep: "rapportage" },
    { key: "rapportage-portal", label: "Online portal + beheer", groep: "rapportage" },
    { key: "rapportage-groeiwijzer", label: "Groeiwijzer / groeirapportage", groep: "rapportage" },
    // Afname
    { key: "afname-digitaal", label: "Digitale afname", groep: "afname" },
    { key: "afname-papier", label: "Papieren afname", groep: "afname" },
    { key: "afname-dyslexie", label: "Dyslexie-geschikt", groep: "afname" },
    { key: "gepersonaliseerde-antwoorden", label: "Gepersonaliseerde antwoordbladen", groep: "afname" },
    // Integraties
    { key: "integratie-somtoday", label: "Koppeling Somtoday", groep: "integratie" },
    { key: "integratie-magister", label: "Koppeling Magister", groep: "integratie" },
    { key: "integratie-numo", label: "Koppeling Numo", groep: "integratie" },
    { key: "integratie-entree", label: "Koppeling Entree", groep: "integratie" },
  ],
  CAP: [
    { key: "cap-digitaal", label: "Digitale afname", groep: "afname" },
    { key: "cap-papier", label: "Papieren afname", groep: "afname" },
    { key: "cap-cotan", label: "COTAN-goedgekeurd", groep: "kernfunctie" },
    { key: "cap-rapportage", label: "Rapportage per leerling", groep: "rapportage" },
    { key: "cap-scoreservice", label: "Scoreservice (extern)", groep: "kernfunctie" },
  ],
  SE: [
    { key: "se-welbevinden", label: "Welbevinden meting", groep: "kernfunctie" },
    { key: "se-motivatie", label: "Motivatie meting", groep: "kernfunctie" },
    { key: "se-zelfvertrouwen", label: "Zelfvertrouwen meting", groep: "kernfunctie" },
    { key: "se-schoolveiligheid", label: "Schoolveiligheid", groep: "extra" },
    { key: "se-pestgedrag", label: "Pestgedrag monitoring", groep: "extra" },
    { key: "se-adaptief", label: "Adaptieve vragenlijst", groep: "extra" },
    { key: "se-inspectie", label: "Aanbevolen door Inspectie", groep: "kernfunctie" },
    { key: "se-tevredenheid", label: "Tevredenheidsonderzoek", groep: "extra" },
  ],
};

/** Groep labels voor UI */
export const groepLabels: Record<FeatureSpec["groep"], string> = {
  kernfunctie: "Kernfuncties",
  rapportage: "Rapportage",
  afname: "Afname & Toegankelijkheid",
  integratie: "Integraties",
  extra: "Extra functionaliteiten",
};

export interface ResolvedFeature extends FeatureSpec {
  status: FeatureStatus;
  detail?: string;
}

/** Geeft alle features voor een product met status */
export function getProductFeatures(product: Product, category: Category): ResolvedFeature[] {
  const registry = featureRegistry[category];
  return registry.map((spec) => {
    const match = product.features.find((f) => f.key === spec.key);
    return {
      ...spec,
      status: match?.status ?? "not-available",
      detail: match?.detail,
    };
  });
}

/** Geeft features waar twee producten VERSCHILLEN */
export function getFeatureDifferences(
  productA: Product,
  productB: Product,
  category: Category
): FeatureKey[] {
  const registry = featureRegistry[category];
  return registry
    .filter((spec) => {
      const statusA = productA.features.find((f) => f.key === spec.key)?.status ?? "not-available";
      const statusB = productB.features.find((f) => f.key === spec.key)?.status ?? "not-available";
      return statusA !== statusB;
    })
    .map((spec) => spec.key);
}

/** Geeft voordelen van productA boven productB */
export function getVoordelen(
  productA: Product,
  productB: Product,
  category: Category
): FeatureSpec[] {
  const registry = featureRegistry[category];
  return registry.filter((spec) => {
    const statusA = productA.features.find((f) => f.key === spec.key)?.status ?? "not-available";
    const statusB = productB.features.find((f) => f.key === spec.key)?.status ?? "not-available";
    const rankA = statusA === "included" || statusA === "via-bundel" ? 2 : statusA === "optional" ? 1 : 0;
    const rankB = statusB === "included" || statusB === "via-bundel" ? 2 : statusB === "optional" ? 1 : 0;
    return rankA > rankB;
  });
}
