export type Category = "LVS" | "CAP" | "SE";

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
