import { CalculationResult, PricingInput } from "../types";

/** LiB VO Basis: €10,50 per leerling per toets (alleen kerntoetsen) */
export function calculateCitoLiBVOBasis(input: PricingInput): CalculationResult {
  const { aantalLeerlingen } = input;
  const prijsPerToets = 10.5;

  const berekening: string[] = [];
  let totaal = 0;

  if (input.leerjaarDetails && input.leerjaarDetails.length > 0) {
    berekening.push("Per leerjaar:");
    for (const lj of input.leerjaarDetails) {
      const kosten = lj.aantalLeerlingen * prijsPerToets * lj.toetsmomenten;
      totaal += kosten;
      berekening.push(
        `  Klas ${lj.leerjaar}: ${lj.aantalLeerlingen} ll × €${prijsPerToets.toFixed(2)} × ${lj.toetsmomenten} afname${lj.toetsmomenten > 1 ? "s" : ""} = €${kosten.toFixed(2)}`
      );
    }
  } else {
    const aantalToetsen = input.aantalToetsen ?? 3;
    totaal = aantalLeerlingen * prijsPerToets * aantalToetsen;
    berekening.push(
      `${aantalLeerlingen} ll × €${prijsPerToets.toFixed(2)} × ${aantalToetsen} afnames = €${totaal.toFixed(2)}`
    );
  }

  berekening.push(`Totaal per jaar: €${totaal.toFixed(2)}`);

  return {
    productId: "cito-lib-vo-basis",
    jaarlijksKosten: totaal,
    eenmaligeKosten: 0,
    kostenPerLeerling: aantalLeerlingen > 0 ? totaal / aantalLeerlingen : 0,
    berekening,
    prijsPubliek: true,
    bronVermelding: "Cito prijslijst VO 2025-2026",
  };
}

/** LiB VO Plus: €12,60 per leerling per toets (incl. SE+LWH) */
export function calculateCitoLiBVOPlus(input: PricingInput): CalculationResult {
  const { aantalLeerlingen } = input;
  const prijsPerToets = 12.6;

  const berekening: string[] = [];
  let totaal = 0;

  if (input.leerjaarDetails && input.leerjaarDetails.length > 0) {
    berekening.push("Per leerjaar:");
    for (const lj of input.leerjaarDetails) {
      const kosten = lj.aantalLeerlingen * prijsPerToets * lj.toetsmomenten;
      totaal += kosten;
      berekening.push(
        `  Klas ${lj.leerjaar}: ${lj.aantalLeerlingen} ll × €${prijsPerToets.toFixed(2)} × ${lj.toetsmomenten} afname${lj.toetsmomenten > 1 ? "s" : ""} = €${kosten.toFixed(2)}`
      );
    }
  } else {
    const aantalToetsen = input.aantalToetsen ?? 3;
    totaal = aantalLeerlingen * prijsPerToets * aantalToetsen;
    berekening.push(
      `${aantalLeerlingen} ll × €${prijsPerToets.toFixed(2)} × ${aantalToetsen} afnames = €${totaal.toFixed(2)}`
    );
  }

  berekening.push(`Totaal per jaar: €${totaal.toFixed(2)}`);
  berekening.push(`Inclusief: Breed leerlingbeeld (SE + LWH)`);

  return {
    productId: "cito-lib-vo-plus",
    jaarlijksKosten: totaal,
    eenmaligeKosten: 0,
    kostenPerLeerling: aantalLeerlingen > 0 ? totaal / aantalLeerlingen : 0,
    berekening,
    prijsPubliek: true,
    bronVermelding: "Cito prijslijst VO 2025-2026",
  };
}

/** JIJ! Standaard: vast €2.000 + €3,50 per toetsafname (fictief) */
export function calculateJijStandaard(input: PricingInput): CalculationResult {
  const { aantalLeerlingen, aantalToetsen = 3 } = input;

  const vastLicentiebedrag = 2000;
  const perToetsafname = 3.5;
  const toetsKosten = aantalLeerlingen * perToetsafname * aantalToetsen;
  const totaal = vastLicentiebedrag + toetsKosten;

  return {
    productId: "bureau-ice-jij-standaard",
    jaarlijksKosten: totaal,
    eenmaligeKosten: 0,
    kostenPerLeerling: aantalLeerlingen > 0 ? totaal / aantalLeerlingen : 0,
    berekening: [
      `⚠️ Fictieve prijzen — werkelijke prijs op aanvraag`,
      `Schoollicentie: €${vastLicentiebedrag.toFixed(2)}`,
      `${aantalLeerlingen} ll × €${perToetsafname.toFixed(2)} × ${aantalToetsen} afnames = €${toetsKosten.toFixed(2)}`,
      `Totaal per jaar: €${totaal.toFixed(2)}`,
    ],
    prijsPubliek: false,
    bronVermelding: "Fictieve prijs — neem contact op: jij@bureau-ice.nl",
  };
}

/** JIJ! Plus: vast €3.500 + €5,50 per toetsafname (fictief) */
export function calculateJijPlus(input: PricingInput): CalculationResult {
  const { aantalLeerlingen, aantalToetsen = 3 } = input;

  const vastLicentiebedrag = 3500;
  const perToetsafname = 5.5;
  const toetsKosten = aantalLeerlingen * perToetsafname * aantalToetsen;
  const totaal = vastLicentiebedrag + toetsKosten;

  return {
    productId: "bureau-ice-jij-plus",
    jaarlijksKosten: totaal,
    eenmaligeKosten: 0,
    kostenPerLeerling: aantalLeerlingen > 0 ? totaal / aantalLeerlingen : 0,
    berekening: [
      `⚠️ Fictieve prijzen — werkelijke prijs op aanvraag`,
      `Schoollicentie: €${vastLicentiebedrag.toFixed(2)}`,
      `${aantalLeerlingen} ll × €${perToetsafname.toFixed(2)} × ${aantalToetsen} afnames = €${toetsKosten.toFixed(2)}`,
      `Totaal per jaar: €${totaal.toFixed(2)}`,
      `Inclusief: alle aanvullende modules`,
    ],
    prijsPubliek: false,
    bronVermelding: "Fictieve prijs — neem contact op: jij@bureau-ice.nl",
  };
}

export function calculateDia(input: PricingInput): CalculationResult {
  const { aantalLeerlingen } = input;

  const perLeerling = 9.0;
  const totaal = aantalLeerlingen * perLeerling;

  return {
    productId: "dia-lvs",
    jaarlijksKosten: totaal,
    eenmaligeKosten: 0,
    kostenPerLeerling: perLeerling,
    berekening: [
      `⚠️ Fictieve prijs — werkelijke prijs op aanvraag`,
      `${aantalLeerlingen} ll × €${perLeerling.toFixed(2)} = €${totaal.toFixed(2)}`,
    ],
    prijsPubliek: false,
    bronVermelding: "Fictieve prijs — neem contact op via dia.nl",
  };
}
