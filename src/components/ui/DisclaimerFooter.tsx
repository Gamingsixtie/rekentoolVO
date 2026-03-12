"use client";

import { useState, useEffect } from "react";

export default function DisclaimerFooter() {
  const [datum, setDatum] = useState<string>("");

  useEffect(() => {
    setDatum(
      new Date().toLocaleDateString("nl-NL", {
        day: "numeric",
        month: "long",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      })
    );
  }, []);

  return (
    <div className="mt-8 rounded-lg border border-cito-border bg-cito-bg p-4 text-sm text-cito-text-muted">
      <p className="mb-2 font-medium text-cito-text">Disclaimer</p>
      <ul className="list-inside list-disc space-y-1">
        <li>
          Prijzen zijn gebaseerd op publiek beschikbare informatie voor
          schooljaar 2025-2026.
        </li>
        <li>
          Producten gemarkeerd met &ldquo;Op aanvraag&rdquo; hebben geen publiek
          bekende prijs.
        </li>
        <li>
          Vraag altijd een actuele offerte aan bij de leverancier.
        </li>
        <li>Alle bedragen zijn exclusief BTW tenzij anders vermeld.</li>
      </ul>
      {datum && (
        <p className="mt-3 text-xs text-cito-text-muted">
          Berekening gemaakt op: {datum}
        </p>
      )}
    </div>
  );
}
