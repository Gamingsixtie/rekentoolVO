"use client";

import { useMemo } from "react";
import { ConfiguratorState, categoryLabels } from "@/lib/types";
import { BerekeningenResult } from "@/lib/useBerekeningen";
import { formatEuro } from "@/lib/format";
import { getProductById } from "@/lib/products";
import { getVoordelen } from "@/lib/features";
import CopyButton from "../export/CopyButton";
import PrintButton from "../export/PrintButton";

interface TotaalOverzichtProps {
  state: ConfiguratorState;
  berekeningen: BerekeningenResult;
}

export default function TotaalOverzicht({
  state,
  berekeningen,
}: TotaalOverzichtProps) {
  const {
    perCategorie,
    huidigTotaal,
    nieuwTotaal,
    verschil,
    bundelBesparing,
    isValid,
    heeftHuidigeKosten,
  } = berekeningen;

  const samenvattingTekst = useMemo(() => {
    const lines = [
      "Rekentool VO — Prijsvergelijking",
      `${berekeningen.aantalLeerlingen} leerlingen · ${berekeningen.aantalOnderbouw} onderbouw · ${state.aantalToetsen} afnamemomenten/jaar`,
      "",
    ];

    for (const c of perCategorie) {
      if (!c.huidigProduct && !c.nieuwProduct) continue;
      const catLabel = categoryLabels[c.category];
      lines.push(`--- ${catLabel} ---`);
      lines.push(
        `Huidig: ${c.huidigProduct?.name ?? "Geen"} (${c.huidigEffectieveKosten !== null ? formatEuro(c.huidigEffectieveKosten) : "onbekend"})` +
          ` → Nieuw: ${c.nieuwProduct?.name ?? "Geen"} (${c.nieuwKosten !== null ? formatEuro(c.nieuwKosten) : "op aanvraag"})`
      );
      if (c.huidigResult?.berekening?.length) {
        for (const stap of c.huidigResult.berekening) {
          if (stap !== "---") lines.push(`  Huidig: ${stap}`);
        }
      }
      if (c.nieuwResult?.berekening?.length) {
        for (const stap of c.nieuwResult.berekening) {
          if (stap !== "---") lines.push(`  Nieuw: ${stap}`);
        }
      }
      lines.push("");
    }

    if (heeftHuidigeKosten) {
      lines.push(`TOTAAL HUIDIG: ${formatEuro(huidigTotaal)}/jaar`);
      lines.push(`TOTAAL NIEUW:  ${formatEuro(nieuwTotaal)}/jaar`);
      lines.push(
        `VERSCHIL:      ${verschil <= 0 ? "" : "+"}${formatEuro(verschil)}/jaar`
      );
    }

    if (bundelBesparing > 0) {
      lines.push("");
      lines.push(
        `SE/LWH inbegrepen bij Leerling in beeld VO — besparing: ${formatEuro(bundelBesparing)}/jaar`
      );
    }

    lines.push(
      "",
      "Disclaimer: Vraag altijd een actuele offerte aan bij de leverancier."
    );
    return lines.join("\n");
  }, [
    perCategorie,
    huidigTotaal,
    nieuwTotaal,
    verschil,
    bundelBesparing,
    heeftHuidigeKosten,
    berekeningen.aantalLeerlingen,
    berekeningen.aantalOnderbouw,
    state.aantalToetsen,
  ]);

  if (!isValid) return null;

  const actieveCategorieen = perCategorie.filter(
    (c) => c.huidigProduct || c.nieuwProduct
  );
  if (actieveCategorieen.length === 0) return null;

  return (
    <div className="rounded-xl border-2 border-cito-primary bg-cito-surface shadow-lg">
      {/* Header */}
      <div className="border-b border-cito-primary/20 bg-cito-primary px-5 py-4 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold text-white">
              Totaaloverzicht
            </h2>
            <p className="mt-0.5 text-sm text-white/70">
              {berekeningen.aantalLeerlingen} leerlingen · {state.aantalToetsen} afnamemomenten/jaar
            </p>
          </div>
          <div className="no-print flex gap-2">
            <CopyButton tekst={samenvattingTekst} />
            <PrintButton />
          </div>
        </div>
      </div>

      {/* Vergelijkingstabel */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-cito-border bg-cito-bg">
              <th className="px-5 py-3 text-left text-xs font-bold uppercase tracking-wider text-cito-text-muted">
                Categorie
              </th>
              <th className="px-5 py-3 text-left text-xs font-bold uppercase tracking-wider text-cito-text-muted">
                Huidig
              </th>
              <th className="px-5 py-3 text-right text-xs font-bold uppercase tracking-wider text-cito-text-muted">
                Huidig bedrag
              </th>
              <th className="px-5 py-3 text-left text-xs font-bold uppercase tracking-wider text-cito-primary">
                Nieuw
              </th>
              <th className="px-5 py-3 text-right text-xs font-bold uppercase tracking-wider text-cito-primary">
                Nieuw bedrag
              </th>
              <th className="px-5 py-3 text-right text-xs font-bold uppercase tracking-wider text-cito-text-muted">
                Verschil
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-cito-border">
            {actieveCategorieen.map((c) => {
              const catVerschil =
                c.huidigEffectieveKosten !== null && c.nieuwKosten !== null
                  ? c.nieuwKosten - c.huidigEffectieveKosten
                  : null;

              return (
                <tr key={c.category} className="hover:bg-cito-bg/50">
                  <td className="px-5 py-3">
                    <p className="text-sm font-semibold text-cito-text">
                      {categoryLabels[c.category]}
                    </p>
                  </td>
                  <td className="px-5 py-3">
                    <p className="text-sm text-cito-text">
                      {c.huidigProduct?.name ?? "—"}
                    </p>
                    {c.huidigProduct && (
                      <p className="text-xs text-cito-text-muted">
                        {c.huidigProduct.provider}
                      </p>
                    )}
                  </td>
                  <td className="px-5 py-3 text-right">
                    <p className="text-sm font-semibold text-cito-text">
                      {c.huidigEffectieveKosten !== null
                        ? `${c.isHuidigOverschreven ? "" : "~"}${formatEuro(c.huidigEffectieveKosten)}`
                        : "—"}
                    </p>
                  </td>
                  <td className="px-5 py-3">
                    <p className="text-sm text-cito-text">
                      {c.nieuwProduct?.name ?? "—"}
                    </p>
                    {c.nieuwProduct && (
                      <p className="text-xs text-cito-text-muted">
                        {c.nieuwProduct.provider}
                        {c.isBundel && (
                          <span className="ml-1 rounded bg-cito-success/10 px-1 py-0.5 text-[10px] font-semibold text-cito-success">
                            Inbegrepen
                          </span>
                        )}
                      </p>
                    )}
                  </td>
                  <td className="px-5 py-3 text-right">
                    <p className="text-sm font-semibold text-cito-primary">
                      {c.nieuwKosten !== null
                        ? `${c.isNieuwOverschreven ? "" : "~"}${formatEuro(c.nieuwKosten)}`
                        : "—"}
                    </p>
                  </td>
                  <td className="px-5 py-3 text-right">
                    {catVerschil !== null ? (
                      <p
                        className={`text-sm font-bold ${
                          catVerschil <= 0
                            ? "text-cito-success"
                            : "text-cito-error"
                        }`}
                      >
                        {catVerschil <= 0 ? "" : "+"}
                        {formatEuro(catVerschil)}
                      </p>
                    ) : (
                      <p className="text-sm text-cito-text-muted">—</p>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>

          {/* Totaalrij */}
          {heeftHuidigeKosten && (
            <tfoot>
              <tr className="border-t-2 border-cito-primary/30 bg-cito-primary/5">
                <td className="px-5 py-4" colSpan={2}>
                  <p className="text-base font-bold text-cito-text">TOTAAL</p>
                </td>
                <td className="px-5 py-4 text-right">
                  <p className="text-lg font-bold text-cito-text">
                    {formatEuro(huidigTotaal)}
                    <span className="text-xs font-normal text-cito-text-muted">
                      /jaar
                    </span>
                  </p>
                </td>
                <td className="px-5 py-4" />
                <td className="px-5 py-4 text-right">
                  <p className="text-lg font-bold text-cito-primary">
                    {formatEuro(nieuwTotaal)}
                    <span className="text-xs font-normal text-cito-text-muted">
                      /jaar
                    </span>
                  </p>
                </td>
                <td className="px-5 py-4 text-right">
                  <p
                    className={`text-lg font-bold ${
                      verschil <= 0 ? "text-cito-success" : "text-cito-error"
                    }`}
                  >
                    {verschil <= 0 ? "" : "+"}
                    {formatEuro(verschil)}
                    <span className="text-xs font-normal text-cito-text-muted">
                      /jaar
                    </span>
                  </p>
                </td>
              </tr>
            </tfoot>
          )}
        </table>
      </div>

      {/* Conclusie */}
      {heeftHuidigeKosten && (
        <div className="border-t border-cito-border p-5 sm:p-6">
          <div
            className={`rounded-xl p-6 text-center ${
              verschil <= 0
                ? "bg-cito-success/10 border border-cito-success/30"
                : "bg-cito-error/10 border border-cito-error/30"
            }`}
          >
            <p className="text-sm font-semibold uppercase tracking-wider text-cito-text-muted">
              {verschil <= 0 ? "Besparing per jaar" : "Meerkosten per jaar"}
            </p>
            <p
              className={`mt-2 text-4xl font-black ${
                verschil <= 0 ? "text-cito-success" : "text-cito-error"
              }`}
            >
              {verschil <= 0 ? "" : "+"}
              {formatEuro(verschil)}
            </p>
            {verschil < 0 && (
              <p className="mt-2 text-sm font-medium text-cito-success">
                De school bespaart met de nieuwe situatie
              </p>
            )}
            {verschil > 0 && (
              <p className="mt-2 text-sm font-medium text-cito-error">
                De nieuwe situatie is duurder
              </p>
            )}

            {/* Meerjarenprojectie */}
            {state.periode > 1 && (
              <div className="mt-4 border-t border-cito-border/30 pt-3 text-sm text-cito-text-muted">
                Over {state.periode} jaar:{" "}
                <strong
                  className={
                    verschil * state.periode <= 0
                      ? "text-cito-success"
                      : "text-cito-error"
                  }
                >
                  {verschil * state.periode <= 0 ? "" : "+"}
                  {formatEuro(verschil * state.periode)}
                </strong>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Bundel-highlight */}
      {bundelBesparing > 0 && (
        <div className="border-t border-cito-border px-5 pb-5 sm:px-6 sm:pb-6">
          <div className="rounded-lg border border-cito-accent/30 bg-cito-accent/5 p-4">
            <p className="font-bold text-cito-accent">
              SE/LWH inbegrepen bij Leerling in beeld VO
            </p>
            <p className="mt-1 text-sm text-cito-text">
              Sociaal-emotioneel en leer-werkhouding zitten{" "}
              <strong>gratis</strong> bij het Cito-pakket. Extra besparing:{" "}
              <strong className="text-cito-success">
                {formatEuro(bundelBesparing)}/jaar
              </strong>
            </p>
          </div>
        </div>
      )}

      {/* Waardevergelijking: voordelen nieuw vs huidig */}
      <WaardeVergelijking berekeningen={berekeningen} />
    </div>
  );
}

/** Toont per categorie de functionele voordelen van nieuw boven huidig en vice versa */
function WaardeVergelijking({ berekeningen }: { berekeningen: BerekeningenResult }) {
  const items = berekeningen.perCategorie
    .filter((c) => c.huidigProduct && c.nieuwProduct)
    .map((c) => {
      const hProduct = getProductById(c.huidigProduct!.id);
      const nProduct = getProductById(c.nieuwProduct!.id);
      if (!hProduct || !nProduct || hProduct.id === nProduct.id) return null;

      const voordelenNieuw = getVoordelen(nProduct, hProduct, c.category);
      const voordelenHuidig = getVoordelen(hProduct, nProduct, c.category);

      if (voordelenNieuw.length === 0 && voordelenHuidig.length === 0) return null;

      return { category: c.category, hProduct, nProduct, voordelenNieuw, voordelenHuidig };
    })
    .filter(Boolean);

  if (items.length === 0) return null;

  return (
    <div className="border-t border-cito-border px-5 py-5 sm:px-6">
      <h3 className="mb-3 text-sm font-bold text-cito-text">
        Waardevergelijking: wat krijg je erbij?
      </h3>
      <div className="space-y-3">
        {items.map((item) => {
          if (!item) return null;
          return (
            <div key={item.category} className="rounded-lg border border-cito-border bg-cito-bg p-3">
              <p className="mb-2 text-xs font-bold text-cito-primary">
                {categoryLabels[item.category]}
              </p>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {item.voordelenNieuw.length > 0 && (
                  <div>
                    <p className="mb-1 text-[10px] font-semibold uppercase tracking-wider text-cito-success">
                      Voordelen {item.nProduct.provider} (nieuw)
                    </p>
                    <ul className="space-y-0.5">
                      {item.voordelenNieuw.map((v) => (
                        <li key={v.key} className="flex items-start gap-1 text-xs text-cito-text">
                          <span className="text-cito-success">+</span>
                          {v.label}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                {item.voordelenHuidig.length > 0 && (
                  <div>
                    <p className="mb-1 text-[10px] font-semibold uppercase tracking-wider text-cito-error">
                      Verliest u bij overstap
                    </p>
                    <ul className="space-y-0.5">
                      {item.voordelenHuidig.map((v) => (
                        <li key={v.key} className="flex items-start gap-1 text-xs text-cito-text">
                          <span className="text-cito-error">−</span>
                          {v.label}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
