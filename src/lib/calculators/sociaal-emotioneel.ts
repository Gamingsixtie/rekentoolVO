import { CalculationResult, PricingInput } from "../types";

export function calculateBreedLeerlingbeeld(): CalculationResult {
  return {
    productId: "cito-breed-leerlingbeeld",
    jaarlijksKosten: 0,
    eenmaligeKosten: 0,
    kostenPerLeerling: 0,
    berekening: [
      "Inbegrepen bij Leerling in beeld VO-licentie",
      "Vragenlijst SE-functioneren: 2x per licentie",
      "Vragenlijst Leer-werkhouding: 2x per licentie",
      "Geen extra kosten",
    ],
    prijsPubliek: true,
    bronVermelding: "Cito prijslijst VO 2025-2026",
  };
}

export function calculateSVL(input: PricingInput): CalculationResult {
  const { aantalLeerlingen } = input;
  const perLeerling = 3.5;
  const totaal = aantalLeerlingen * perLeerling;

  return {
    productId: "psi-svl",
    jaarlijksKosten: totaal,
    eenmaligeKosten: 0,
    kostenPerLeerling: perLeerling,
    berekening: [
      `${aantalLeerlingen} leerlingen × €${perLeerling.toFixed(2)} = €${totaal.toFixed(2)}`,
      "Geen licentie, geen abonnement, geen overige kosten",
    ],
    prijsPubliek: true,
    bronVermelding: "Psi Testuitgevers / svldigitaal.nl",
  };
}

export function calculateSAQI(input: PricingInput): CalculationResult {
  const { aantalLeerlingen } = input;

  // Fictieve prijs — vergelijkbaar met SVL maar iets hoger (adaptief)
  const perLeerling = 4.25;
  const totaal = aantalLeerlingen * perLeerling;

  return {
    productId: "psi-saqi",
    jaarlijksKosten: totaal,
    eenmaligeKosten: 0,
    kostenPerLeerling: perLeerling,
    berekening: [
      `⚠️ Fictieve prijs — werkelijke prijs op aanvraag`,
      `${aantalLeerlingen} leerlingen × €${perLeerling.toFixed(2)} = €${totaal.toFixed(2)}`,
      "Adaptieve versie van SVL",
    ],
    prijsPubliek: false,
    bronVermelding: "Fictieve prijs — neem contact op via saqi.nl",
  };
}

export function calculateVensters(input: PricingInput): CalculationResult {
  const { aantalLeerlingen } = input;

  // Fictieve prijs — platformlicentie
  const vastBedrag = 1500;
  const perLeerling = 1.5;
  const totaal = vastBedrag + aantalLeerlingen * perLeerling;

  return {
    productId: "vensters-vo",
    jaarlijksKosten: totaal,
    eenmaligeKosten: 0,
    kostenPerLeerling: totaal / aantalLeerlingen,
    berekening: [
      `⚠️ Fictieve prijs — werkelijke prijs op aanvraag`,
      `Platformlicentie: €${vastBedrag.toFixed(2)}`,
      `${aantalLeerlingen} leerlingen × €${perLeerling.toFixed(2)} = €${(aantalLeerlingen * perLeerling).toFixed(2)}`,
      `Totaal: €${totaal.toFixed(2)}`,
    ],
    prijsPubliek: false,
    bronVermelding: "Fictieve prijs — neem contact op via vensters.nl",
  };
}
