"use client";

import { useState } from "react";
import {
  ConfiguratorState,
  Category,
  ProductKeuze,
  categories,
} from "@/lib/types";
import { getCitoProductForCategory } from "@/lib/products";
import { useBerekeningen } from "@/lib/useBerekeningen";
import SchoolGegevensCompact from "./SchoolGegevensCompact";
import VergelijkingsKaart from "./VergelijkingsKaart";
import TotaalOverzicht from "./TotaalOverzicht";
import DisclaimerFooter from "../ui/DisclaimerFooter";

/** Default toetsmomenten: klas 1 = 2, rest = 1 */
function defaultToetsen(klas: number) { return klas === 1 ? 2 : 1; }
const leerjaarDefault = (klas: number) => ({ actief: false, aantalLeerlingen: null, aantalToetsen: defaultToetsen(klas) });

const emptyKeuze: ProductKeuze = {
  productId: null,
  schoollicentie: null,
  prijsPerLeerling: null,
};

/** Default de "nieuwe situatie" naar Cito-producten */
function getDefaultNieuweProducten(): Record<Category, ProductKeuze> {
  const result = {} as Record<Category, ProductKeuze>;
  for (const cat of categories) {
    const citoProduct = getCitoProductForCategory(cat);
    result[cat] = {
      productId: citoProduct?.id ?? null,
      schoollicentie: null,
      prijsPerLeerling: null,
    };
  }
  return result;
}

const initialState: ConfiguratorState = {
  leerjaren: {
    1: leerjaarDefault(1),
    2: leerjaarDefault(2),
    3: leerjaarDefault(3),
    4: leerjaarDefault(4),
    5: leerjaarDefault(5),
    6: leerjaarDefault(6),
  },
  aantalToetsen: 3,
  periode: 1,
  huidigeProducten: {
    LVS: { ...emptyKeuze },
    SE: { ...emptyKeuze },
    CAP: { ...emptyKeuze },
  },
  nieuweProducten: getDefaultNieuweProducten(),
};

export default function Configurator() {
  const [state, setState] = useState<ConfiguratorState>(initialState);
  const berekeningen = useBerekeningen(state);

  const updateState = (updates: Partial<ConfiguratorState>) => {
    setState((prev) => ({ ...prev, ...updates }));
  };

  const updateHuidigProduct = (category: Category, keuze: ProductKeuze) => {
    setState((prev) => ({
      ...prev,
      huidigeProducten: {
        ...prev.huidigeProducten,
        [category]: keuze,
      },
    }));
  };

  const updateNieuwProduct = (category: Category, keuze: ProductKeuze) => {
    setState((prev) => ({
      ...prev,
      nieuweProducten: {
        ...prev.nieuweProducten,
        [category]: keuze,
      },
    }));
  };

  return (
    <div className="space-y-6">
      {/* Stap 1: Basisgegevens */}
      <SchoolGegevensCompact state={state} onChange={updateState} />

      {/* Stap 2: Per categorie — huidige vs nieuwe situatie */}
      {berekeningen.isValid && (
        <div className="space-y-4">
          <div>
            <h2 className="text-lg font-semibold text-cito-text">
              Prijsvergelijking
            </h2>
            <p className="mt-0.5 text-sm text-cito-text-muted">
              Selecteer per categorie wat de school nu gebruikt en waar ze naartoe willen.
            </p>
          </div>
          {berekeningen.perCategorie.map((ber) => (
            <VergelijkingsKaart
              key={ber.category}
              category={ber.category}
              berekening={ber}
              aantalLeerlingen={berekeningen.aantalLeerlingen}
              huidig={state.huidigeProducten[ber.category]}
              nieuw={state.nieuweProducten[ber.category]}
              onChangeHuidig={(keuze) =>
                updateHuidigProduct(ber.category, keuze)
              }
              onChangeNieuw={(keuze) =>
                updateNieuwProduct(ber.category, keuze)
              }
            />
          ))}
        </div>
      )}

      {/* Stap 3: Totaaloverzicht */}
      <TotaalOverzicht state={state} berekeningen={berekeningen} />

      <DisclaimerFooter />
    </div>
  );
}
