import { CalculationResult, PricingInput } from "../types";
import { calculateCitoLiBVOBasis, calculateCitoLiBVOPlus, calculateJijStandaard, calculateJijPlus, calculateDia } from "./lvs";
import { calculateCitoCapVO, calculateNIO } from "./capaciteit";
import {
  calculateBreedLeerlingbeeld,
  calculateSVL,
  calculateSAQI,
  calculateVensters,
} from "./sociaal-emotioneel";

type CalculatorFn = (input: PricingInput) => CalculationResult;

const calculators: Record<string, CalculatorFn> = {
  "cito-lib-vo-basis": calculateCitoLiBVOBasis,
  "cito-lib-vo-plus": calculateCitoLiBVOPlus,
  "bureau-ice-jij-standaard": calculateJijStandaard,
  "bureau-ice-jij-plus": calculateJijPlus,
  "dia-lvs": calculateDia,
  "cito-cap-vo": calculateCitoCapVO,
  "boom-nio": calculateNIO,
  "cito-breed-leerlingbeeld": () => calculateBreedLeerlingbeeld(),
  "psi-svl": calculateSVL,
  "psi-saqi": calculateSAQI,
  "vensters-vo": calculateVensters,
};

export function calculateProduct(
  productId: string,
  input: PricingInput
): CalculationResult | null {
  const calculator = calculators[productId];
  if (!calculator) return null;
  return calculator(input);
}

export function calculateAllProducts(
  productIds: string[],
  input: PricingInput
): CalculationResult[] {
  return productIds
    .map((id) => calculateProduct(id, input))
    .filter((r): r is CalculationResult => r !== null);
}
