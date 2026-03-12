import { CalculationResult, PricingInput } from "../types";

export function calculateCitoCapVO(input: PricingInput): CalculationResult {
  const aantalLeerlingen = input.aantalLeerlingenOnderbouw ?? input.aantalLeerlingen;

  // Fictieve prijs gebaseerd op PO-referentie (€19,90) — VO-prijs nog niet publiek
  const perLeerling = 19.9;
  const totaal = aantalLeerlingen * perLeerling;

  return {
    productId: "cito-cap-vo",
    jaarlijksKosten: totaal,
    eenmaligeKosten: 0,
    kostenPerLeerling: perLeerling,
    berekening: [
      `⚠️ Fictieve prijs — gebaseerd op PO-tarief, VO-prijs via bestelformulier`,
      `${aantalLeerlingen} leerlingen × €${perLeerling.toFixed(2)} = €${totaal.toFixed(2)}`,
      `Digitale afname, geen materiaalkosten`,
    ],
    prijsPubliek: false,
    bronVermelding: "Fictieve prijs (PO-referentie) — neem contact op: klantenservice@cito.nl",
  };
}

export function calculateNIO(input: PricingInput): CalculationResult {
  const aantalLeerlingen = input.aantalLeerlingenOnderbouw ?? input.aantalLeerlingen;
  const isEersteJaar = input.isEersteJaar ?? true;

  // Eenmalige materiaalkosten
  const basisset = 975.0;
  const instructieboekje = 30.25;
  const testboekjes = 115.0;
  const scoremal = 48.5;
  const subtotaalEenmalig = basisset + instructieboekje + testboekjes + scoremal;

  // Doorlopende kosten per afname
  const antwoordbladen = 125.95;
  const setsNodig = Math.ceil(aantalLeerlingen / 25);
  const kostenAntwoordbladen = setsNodig * antwoordbladen;

  const scoreserviceVast = 47.95;
  const scoreservicePerLeerling = 5.75;
  const kostenScoring =
    scoreserviceVast + aantalLeerlingen * scoreservicePerLeerling;

  const jaarlijks = kostenAntwoordbladen + kostenScoring;
  const eenmalig = isEersteJaar ? subtotaalEenmalig : 0;

  const berekening: string[] = [];

  if (isEersteJaar) {
    berekening.push(`Basisset (50 afnames): €${basisset.toFixed(2)}`);
    berekening.push(`Instructieboekje: €${instructieboekje.toFixed(2)}`);
    berekening.push(`5 testboekjes (herbruikbaar): €${testboekjes.toFixed(2)}`);
    berekening.push(`Scoremal: €${scoremal.toFixed(2)}`);
    berekening.push(
      `Subtotaal eenmalig: €${subtotaalEenmalig.toFixed(2)}`
    );
    berekening.push("---");
  } else {
    berekening.push("Basisset: reeds aangeschaft (geen eenmalige kosten)");
  }

  berekening.push(
    `${setsNodig} set(s) antwoordbladen (à 25 stuks): ${setsNodig} × €${antwoordbladen.toFixed(2)} = €${kostenAntwoordbladen.toFixed(2)}`
  );
  berekening.push(
    `Scoreservice vast: €${scoreserviceVast.toFixed(2)}`
  );
  berekening.push(
    `Scoreservice variabel: ${aantalLeerlingen} × €${scoreservicePerLeerling.toFixed(2)} = €${(aantalLeerlingen * scoreservicePerLeerling).toFixed(2)}`
  );
  berekening.push(
    `Doorlopende kosten: €${jaarlijks.toFixed(2)}`
  );
  berekening.push(
    `Totaal ${isEersteJaar ? "jaar 1" : "vervolgjaar"}: €${(jaarlijks + eenmalig).toFixed(2)}`
  );

  return {
    productId: "boom-nio",
    jaarlijksKosten: jaarlijks,
    eenmaligeKosten: eenmalig,
    kostenPerLeerling: (jaarlijks + eenmalig) / aantalLeerlingen,
    berekening,
    prijsPubliek: true,
    bronVermelding: "Boom Test Onderwijs catalogus 2025-2026",
  };
}
