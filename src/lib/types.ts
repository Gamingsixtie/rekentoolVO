export type Category = "LVS" | "CAP" | "SE";

// ── Feature-vergelijking types ──

export type FeatureKey =
  // LVS
  | "toets-nl-lezen" | "toets-nl-woordenschat"
  | "toets-en-lezen" | "toets-en-woordenschat"
  | "toets-rekenen" | "toets-adaptief" | "toets-formatief"
  | "se-inbegrepen" | "lwh-inbegrepen" | "zelfevaluaties"
  | "nt2-aanbod" | "toetscreatie" | "doorlopende-leerlijn"
  | "oefenmateriaal" | "rapportage-referentieniveaus"
  | "rapportage-portal" | "rapportage-groeiwijzer"
  | "afname-digitaal" | "afname-papier" | "afname-dyslexie"
  | "gepersonaliseerde-antwoorden"
  // CAP
  | "cap-digitaal" | "cap-papier" | "cap-cotan"
  | "cap-rapportage" | "cap-scoreservice"
  // SE
  | "se-welbevinden" | "se-motivatie" | "se-zelfvertrouwen"
  | "se-schoolveiligheid" | "se-pestgedrag" | "se-adaptief"
  | "se-inspectie" | "se-tevredenheid"
  // Integraties
  | "integratie-somtoday" | "integratie-magister"
  | "integratie-numo" | "integratie-entree";

export type FeatureStatus = "included" | "optional" | "not-available" | "via-bundel";

export interface ProductFeature {
  key: FeatureKey;
  status: FeatureStatus;
  detail?: string;
}

export type PrijsModelType =
  | "per-leerling-per-toets" | "per-leerling-per-jaar"
  | "vast-plus-per-toets" | "eenmalig-plus-doorlopend"
  | "platformlicentie" | "op-aanvraag" | "inbegrepen";

export type AfnameType = "digitaal" | "papier" | "beide";

export interface Product {
  id: string;
  name: string;
  provider: string;
  category: Category;
  isCitoProduct: boolean;
  pricePublic: boolean;
  contactUrl?: string;
  contactEmail?: string;
  schoolYear: string;
  notes: string[];
  includedFeatures: string[];
  pricingModelLabel: string;
  bundelInfo?: string;
  // Concurrentietool velden
  features: ProductFeature[];
  prijsModel: PrijsModelType;
  afnameType: AfnameType;
  doelgroep: string;
  kernpunten: string[];
  integraties: string[];
  fictievePrijs: boolean;
  cotanGoedgekeurd?: boolean;
  vergelijkingsNota?: string;
}

export interface FeatureSpec {
  key: FeatureKey;
  label: string;
  groep: "kernfunctie" | "rapportage" | "afname" | "integratie" | "extra";
}

export interface LeerjaarDetail {
  leerjaar: Leerjaar;
  aantalLeerlingen: number;
  toetsmomenten: number;
}

export interface PricingInput {
  aantalLeerlingen: number;
  aantalLeerlingenOnderbouw?: number;
  aantalToetsen?: number;
  periode: 1 | 3;
  isEersteJaar?: boolean;
  /** Per leerjaar detail voor gedetailleerde berekening */
  leerjaarDetails?: LeerjaarDetail[];
}

export interface CalculationResult {
  productId: string;
  jaarlijksKosten: number | null;
  eenmaligeKosten: number;
  kostenPerLeerling: number | null;
  berekening: string[];
  prijsPubliek: boolean;
  bronVermelding: string;
}

export interface ProductKeuze {
  productId: string | null;
  /** Handmatige override: schoollicentie (vast bedrag per jaar) */
  schoollicentie: number | null;
  /** Handmatige override: prijs per leerling */
  prijsPerLeerling: number | null;
}

export type Leerjaar = 1 | 2 | 3 | 4 | 5 | 6;

export interface LeerjaarData {
  actief: boolean;
  aantalLeerlingen: number | null;
  aantalToetsen: number;
}

export const alleLeerjaren: Leerjaar[] = [1, 2, 3, 4, 5, 6];

export interface ConfiguratorState {
  leerjaren: Record<Leerjaar, LeerjaarData>;
  aantalToetsen: number;
  periode: 1 | 3;
  huidigeProducten: Record<Category, ProductKeuze>;
  nieuweProducten: Record<Category, ProductKeuze>;
}

/** Bereken totaal leerlingen over alle actieve leerjaren */
export function getTotaalLeerlingen(state: ConfiguratorState): number {
  return alleLeerjaren.reduce(
    (sum, lj) =>
      state.leerjaren[lj].actief
        ? sum + (state.leerjaren[lj].aantalLeerlingen ?? 0)
        : sum,
    0
  );
}

/** Bereken onderbouw leerlingen (klas 1-3) */
export function getOnderbouwLeerlingen(state: ConfiguratorState): number {
  return ([1, 2, 3] as Leerjaar[]).reduce(
    (sum, lj) =>
      state.leerjaren[lj].actief
        ? sum + (state.leerjaren[lj].aantalLeerlingen ?? 0)
        : sum,
    0
  );
}

export const categoryLabels: Record<Category, string> = {
  LVS: "Leerlingvolgsysteem (LVS)",
  CAP: "Capaciteitentest",
  SE: "Sociaal-emotioneel / LWH",
};

export const categories: Category[] = ["LVS", "CAP", "SE"];
