"use client";

import { useMemo } from "react";
import {
  ConfiguratorState,
  Category,
  categories,
  CalculationResult,
  LeerjaarDetail,
  getTotaalLeerlingen,
  getOnderbouwLeerlingen,
  alleLeerjaren,
} from "./types";
import { getProductById } from "./products";
import { calculateProduct } from "./calculators";

export interface CategoryBerekening {
  category: Category;
  huidigProduct: {
    id: string;
    name: string;
    provider: string;
    bundelInfo?: string;
  } | null;
  huidigResult: CalculationResult | null;
  huidigEffectieveKosten: number | null;
  isHuidigOverschreven: boolean;
  nieuwProduct: {
    id: string;
    name: string;
    provider: string;
    bundelInfo?: string;
  } | null;
  nieuwResult: CalculationResult | null;
  nieuwKosten: number | null;
  isNieuwOverschreven: boolean;
  isBundel: boolean;
}

export interface BerekeningenResult {
  perCategorie: CategoryBerekening[];
  huidigTotaal: number;
  nieuwTotaal: number;
  verschil: number;
  bundelBesparing: number;
  isValid: boolean;
  heeftHuidigeKosten: boolean;
  aantalLeerlingen: number;
  aantalOnderbouw: number;
}

export function useBerekeningen(
  state: ConfiguratorState
): BerekeningenResult {
  const aantalLeerlingen = getTotaalLeerlingen(state);
  const aantalOnderbouw = getOnderbouwLeerlingen(state);
  const isValid = aantalLeerlingen > 0;

  // Bouw leerjaarDetails vanuit per-leerjaar toetsmomenten
  const leerjaarDetails = useMemo<LeerjaarDetail[]>(() => {
    return alleLeerjaren
      .filter((lj) => state.leerjaren[lj].actief && (state.leerjaren[lj].aantalLeerlingen ?? 0) > 0)
      .map((lj) => ({
        leerjaar: lj,
        aantalLeerlingen: state.leerjaren[lj].aantalLeerlingen ?? 0,
        toetsmomenten: state.leerjaren[lj].aantalToetsen,
      }));
  }, [state.leerjaren]);

  const pricingInput = useMemo(
    () => ({
      aantalLeerlingen,
      aantalLeerlingenOnderbouw:
        aantalOnderbouw > 0 ? aantalOnderbouw : undefined,
      aantalToetsen: state.aantalToetsen,
      periode: state.periode,
      isEersteJaar: true,
      leerjaarDetails,
    }),
    [aantalLeerlingen, aantalOnderbouw, state.aantalToetsen, state.periode, leerjaarDetails]
  );

  const perCategorie = useMemo<CategoryBerekening[]>(() => {
    return categories.map((cat) => {
      const huidig = state.huidigeProducten[cat];
      const nieuw = state.nieuweProducten[cat];

      const huidigProductData = huidig.productId
        ? getProductById(huidig.productId)
        : null;
      const nieuwProductData = nieuw.productId
        ? getProductById(nieuw.productId)
        : null;

      const huidigResult =
        huidig.productId && isValid
          ? calculateProduct(huidig.productId, pricingInput)
          : null;

      const nieuwResult =
        nieuw.productId && isValid
          ? calculateProduct(nieuw.productId, pricingInput)
          : null;

      // Handmatige override: schoollicentie + (leerlingen × prijs per leerling)
      const huidigHeeftOverride =
        huidig.schoollicentie !== null || huidig.prijsPerLeerling !== null;
      const huidigOverrideKosten = huidigHeeftOverride
        ? (huidig.schoollicentie ?? 0) +
          aantalLeerlingen * (huidig.prijsPerLeerling ?? 0)
        : null;

      const huidigEffectieveKosten =
        huidigOverrideKosten ?? huidigResult?.jaarlijksKosten ?? null;

      const nieuwHeeftOverride =
        nieuw.schoollicentie !== null || nieuw.prijsPerLeerling !== null;
      const nieuwOverrideKosten = nieuwHeeftOverride
        ? (nieuw.schoollicentie ?? 0) +
          aantalLeerlingen * (nieuw.prijsPerLeerling ?? 0)
        : null;

      const nieuwKosten =
        nieuwOverrideKosten ?? nieuwResult?.jaarlijksKosten ?? null;

      const toProductInfo = (p: NonNullable<typeof huidigProductData>) => ({
        id: p.id,
        name: p.name,
        provider: p.provider,
        bundelInfo: p.bundelInfo,
      });

      return {
        category: cat,
        huidigProduct: huidigProductData
          ? toProductInfo(huidigProductData)
          : null,
        huidigResult,
        huidigEffectieveKosten,
        isHuidigOverschreven: huidigHeeftOverride,
        nieuwProduct: nieuwProductData
          ? toProductInfo(nieuwProductData)
          : null,
        nieuwResult,
        nieuwKosten,
        isNieuwOverschreven: nieuwHeeftOverride,
        isBundel: nieuwProductData?.bundelInfo !== undefined,
      };
    });
  }, [
    state.huidigeProducten,
    state.nieuweProducten,
    isValid,
    pricingInput,
  ]);

  const huidigTotaal = perCategorie.reduce(
    (sum, c) => sum + (c.huidigEffectieveKosten ?? 0),
    0
  );
  const nieuwTotaal = perCategorie.reduce(
    (sum, c) => sum + (c.nieuwKosten ?? 0),
    0
  );
  const verschil = nieuwTotaal - huidigTotaal;
  const heeftHuidigeKosten = perCategorie.some(
    (c) => c.huidigEffectieveKosten !== null
  );
  const bundelBesparing = perCategorie
    .filter(
      (c) =>
        c.isBundel &&
        c.huidigEffectieveKosten !== null &&
        c.huidigEffectieveKosten > 0
    )
    .reduce((sum, c) => sum + (c.huidigEffectieveKosten ?? 0), 0);

  return {
    perCategorie,
    huidigTotaal,
    nieuwTotaal,
    verschil,
    bundelBesparing,
    isValid,
    heeftHuidigeKosten,
    aantalLeerlingen,
    aantalOnderbouw,
  };
}
