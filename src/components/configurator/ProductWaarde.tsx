"use client";

import { Product } from "@/lib/types";

interface ProductWaardeProps {
  product: Product;
}

const prijsModelLabels: Record<string, string> = {
  "per-leerling-per-toets": "Per leerling per toets",
  "per-leerling-per-jaar": "Per leerling per jaar",
  "vast-plus-per-toets": "Vast + per toets",
  "eenmalig-plus-doorlopend": "Eenmalig + doorlopend",
  "platformlicentie": "Platformlicentie",
  "op-aanvraag": "Op aanvraag",
  "inbegrepen": "Inbegrepen",
};

export default function ProductWaarde({ product }: ProductWaardeProps) {
  return (
    <div className="mt-3 rounded-lg border border-cito-border bg-white p-3">
      <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-cito-text-muted">
        Wat zit erin?
      </p>

      {/* Kernpunten */}
      <ul className="mb-2 space-y-1">
        {product.kernpunten.map((punt, i) => (
          <li key={i} className="flex items-start gap-1.5 text-xs text-cito-text">
            <span className="mt-0.5 text-cito-primary">•</span>
            <span>{punt}</span>
          </li>
        ))}
      </ul>

      {/* Badges */}
      <div className="flex flex-wrap gap-1.5">
        {/* Prijsmodel */}
        <span className="rounded-full bg-cito-primary/10 px-2 py-0.5 text-[10px] font-medium text-cito-primary">
          {prijsModelLabels[product.prijsModel] ?? product.prijsModel}
        </span>

        {/* Afname type */}
        <span className="rounded-full bg-cito-bg px-2 py-0.5 text-[10px] font-medium text-cito-text-muted">
          {product.afnameType === "beide" ? "Digitaal + Papier" : product.afnameType === "digitaal" ? "Digitaal" : "Papier"}
        </span>

        {/* Doelgroep */}
        <span className="rounded-full bg-cito-bg px-2 py-0.5 text-[10px] font-medium text-cito-text-muted">
          {product.doelgroep}
        </span>

        {/* COTAN */}
        {product.cotanGoedgekeurd && (
          <span className="rounded-full bg-cito-success/10 px-2 py-0.5 text-[10px] font-medium text-cito-success">
            COTAN
          </span>
        )}

        {/* Fictieve prijs */}
        {product.fictievePrijs && (
          <span className="rounded-full bg-cito-warning/15 px-2 py-0.5 text-[10px] font-medium text-cito-warning">
            Fictieve prijs
          </span>
        )}
      </div>

      {/* Integraties */}
      {product.integraties.length > 0 && (
        <div className="mt-2">
          <p className="mb-1 text-[10px] font-medium text-cito-text-muted">Integraties:</p>
          <div className="flex flex-wrap gap-1">
            {product.integraties.map((integratie) => (
              <span
                key={integratie}
                className="rounded border border-cito-border bg-cito-bg px-1.5 py-0.5 text-[10px] text-cito-text"
              >
                {integratie}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Bundel info */}
      {product.bundelInfo && (
        <div className="mt-2 rounded bg-cito-accent/10 px-2 py-1.5 text-[11px] font-medium text-cito-accent">
          {product.bundelInfo}
        </div>
      )}

      {/* Vergelijkingsnota */}
      {product.vergelijkingsNota && (
        <div className="mt-2 rounded bg-cito-warning/10 px-2 py-1.5 text-[11px] text-cito-warning">
          {product.vergelijkingsNota}
        </div>
      )}
    </div>
  );
}
