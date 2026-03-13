"use client";

import { useState } from "react";
import {
  Category,
  ProductKeuze,
  categoryLabels,
} from "@/lib/types";
import { getAllProductsForCategory, getProductById } from "@/lib/products";
import { CategoryBerekening } from "@/lib/useBerekeningen";
import { formatEuro } from "@/lib/format";
import ProductWaarde from "./ProductWaarde";
import FeatureMatrix from "./FeatureMatrix";

interface VergelijkingsKaartProps {
  category: Category;
  berekening: CategoryBerekening;
  aantalLeerlingen: number;
  huidig: ProductKeuze;
  nieuw: ProductKeuze;
  onChangeHuidig: (keuze: ProductKeuze) => void;
  onChangeNieuw: (keuze: ProductKeuze) => void;
}

/** Eén zijde van de vergelijking (huidig of nieuw) */
function ProductKolom({
  keuze,
  productInfo,
  result,
  effectieveKosten,
  isOverschreven,
  isBundel,
  aantalLeerlingen,
  category,
  onChange,
  toonWaarde,
}: {
  keuze: ProductKeuze;
  productInfo: CategoryBerekening["huidigProduct"];
  result: CategoryBerekening["huidigResult"];
  effectieveKosten: number | null;
  isOverschreven: boolean;
  isBundel?: boolean;
  aantalLeerlingen: number;
  category: Category;
  onChange: (keuze: ProductKeuze) => void;
  toonWaarde?: boolean;
}) {
  const [toonOverride, setToonOverride] = useState(isOverschreven);
  const alleProducten = getAllProductsForCategory(category);
  const volledigProduct = keuze.productId ? getProductById(keuze.productId) ?? null : null;

  const handmatigTotaal =
    keuze.schoollicentie !== null || keuze.prijsPerLeerling !== null
      ? (keuze.schoollicentie ?? 0) +
        aantalLeerlingen * (keuze.prijsPerLeerling ?? 0)
      : null;

  return (
    <div className="flex flex-col gap-3 p-4 sm:p-5">
      {/* Product dropdown */}
      <select
        value={keuze.productId ?? ""}
        onChange={(e) => {
          onChange({
            productId: e.target.value || null,
            schoollicentie: null,
            prijsPerLeerling: null,
          });
          setToonOverride(false);
        }}
        className="w-full rounded-lg border border-cito-border bg-white px-3 py-2.5 text-sm font-medium
          focus:border-cito-primary focus:outline-none focus:ring-2 focus:ring-cito-primary/20"
      >
        <option value="">Geen / niet van toepassing</option>
        {alleProducten.map((p) => (
          <option key={p.id} value={p.id}>
            {p.name} — {p.provider}
          </option>
        ))}
      </select>

      {keuze.productId && productInfo && (
        <>
          {/* Bundel badge */}
          {isBundel && productInfo.bundelInfo && (
            <div className="rounded-lg border border-cito-success/30 bg-cito-success/5 px-3 py-2">
              <p className="text-xs font-semibold text-cito-success">
                {productInfo.bundelInfo}
              </p>
            </div>
          )}

          {/* Prijs prominent */}
          <div className="rounded-lg bg-cito-bg px-4 py-3">
            {effectieveKosten !== null ? (
              <div>
                <p className="text-2xl font-bold text-cito-text">
                  {isOverschreven ? "" : "~"}
                  {formatEuro(effectieveKosten)}
                  <span className="ml-1 text-sm font-normal text-cito-text-muted">
                    per jaar
                  </span>
                </p>
                {isOverschreven && (
                  <p className="mt-0.5 text-[10px] font-medium uppercase tracking-wider text-cito-accent">
                    Handmatig ingevuld
                  </p>
                )}
              </div>
            ) : (
              <p className="text-lg font-medium text-cito-op-aanvraag">
                Prijs op aanvraag
              </p>
            )}
          </div>

          {/* Berekeningsstappen (auto-berekend) */}
          {result?.berekening && !isOverschreven && (
            <div className="space-y-1 border-l-2 border-cito-primary/20 pl-3">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-cito-text-muted">
                Berekening
              </p>
              {result.berekening
                .filter((s) => s !== "---")
                .map((stap, i) => (
                  <p key={i} className="text-xs text-cito-text-muted">
                    {stap}
                  </p>
                ))}
            </div>
          )}

          {/* Handmatige berekening weergave */}
          {isOverschreven && handmatigTotaal !== null && (
            <div className="space-y-1 border-l-2 border-cito-accent/40 pl-3">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-cito-text-muted">
                Handmatige berekening
              </p>
              {keuze.schoollicentie !== null && keuze.schoollicentie > 0 && (
                <p className="text-xs text-cito-text-muted">
                  Schoollicentie: {formatEuro(keuze.schoollicentie)}
                </p>
              )}
              {keuze.prijsPerLeerling !== null &&
                keuze.prijsPerLeerling > 0 && (
                  <p className="text-xs text-cito-text-muted">
                    {aantalLeerlingen} leerlingen x €
                    {keuze.prijsPerLeerling.toFixed(2)} ={" "}
                    {formatEuro(aantalLeerlingen * keuze.prijsPerLeerling)}
                  </p>
                )}
              <p className="text-xs font-semibold text-cito-text">
                Totaal: {formatEuro(handmatigTotaal)}/jaar
              </p>
            </div>
          )}

          {/* Override toggle */}
          {!toonOverride ? (
            <button
              onClick={() => setToonOverride(true)}
              className="self-start text-xs font-medium text-cito-primary hover:underline"
            >
              Pas berekening aan
            </button>
          ) : (
            <div className="rounded-lg border border-cito-border bg-white p-3 shadow-sm">
              <p className="mb-2 text-[10px] font-semibold uppercase tracking-wider text-cito-text-muted">
                Handmatige invoer
              </p>
              <div className="space-y-3">
                <div>
                  <label className="mb-1 block text-xs text-cito-text-muted">
                    Schoollicentie (vast per jaar)
                  </label>
                  <div className="flex items-center gap-1.5">
                    <span className="text-sm text-cito-text-muted">€</span>
                    <input
                      type="number"
                      value={keuze.schoollicentie ?? ""}
                      onChange={(e) =>
                        onChange({
                          ...keuze,
                          schoollicentie:
                            e.target.value === ""
                              ? null
                              : parseFloat(e.target.value),
                        })
                      }
                      placeholder="0"
                      className="w-full rounded-md border border-cito-border px-2.5 py-1.5 text-sm
                        focus:border-cito-primary focus:outline-none focus:ring-1 focus:ring-cito-primary/20"
                    />
                  </div>
                </div>
                <div>
                  <label className="mb-1 block text-xs text-cito-text-muted">
                    Prijs per leerling (x {aantalLeerlingen} leerlingen)
                  </label>
                  <div className="flex items-center gap-1.5">
                    <span className="text-sm text-cito-text-muted">€</span>
                    <input
                      type="number"
                      step="0.01"
                      value={keuze.prijsPerLeerling ?? ""}
                      onChange={(e) =>
                        onChange({
                          ...keuze,
                          prijsPerLeerling:
                            e.target.value === ""
                              ? null
                              : parseFloat(e.target.value),
                        })
                      }
                      placeholder="0,00"
                      className="w-full rounded-md border border-cito-border px-2.5 py-1.5 text-sm
                        focus:border-cito-primary focus:outline-none focus:ring-1 focus:ring-cito-primary/20"
                    />
                  </div>
                </div>
                {handmatigTotaal !== null && (
                  <p className="rounded-md bg-cito-bg px-3 py-2 text-sm font-semibold text-cito-text">
                    = {formatEuro(handmatigTotaal)}/jaar
                  </p>
                )}
                <button
                  onClick={() => {
                    onChange({
                      ...keuze,
                      schoollicentie: null,
                      prijsPerLeerling: null,
                    });
                    setToonOverride(false);
                  }}
                  className="text-xs text-cito-text-muted hover:text-cito-error"
                >
                  Reset naar berekende prijs
                </button>
              </div>
            </div>
          )}
          {/* Wat zit erin? */}
          {toonWaarde && volledigProduct && (
            <ProductWaarde product={volledigProduct} />
          )}
        </>
      )}

      {!keuze.productId && (
        <p className="py-2 text-center text-sm text-cito-text-muted italic">
          Selecteer een product
        </p>
      )}
    </div>
  );
}

export default function VergelijkingsKaart({
  category,
  berekening,
  aantalLeerlingen,
  huidig,
  nieuw,
  onChangeHuidig,
  onChangeNieuw,
}: VergelijkingsKaartProps) {
  const [toonDetails, setToonDetails] = useState(false);

  const verschil =
    berekening.huidigEffectieveKosten !== null &&
    berekening.nieuwKosten !== null
      ? berekening.nieuwKosten - berekening.huidigEffectieveKosten
      : null;

  const huidigProduct = huidig.productId ? getProductById(huidig.productId) ?? null : null;
  const nieuwProduct = nieuw.productId ? getProductById(nieuw.productId) ?? null : null;

  return (
    <div className="overflow-hidden rounded-xl border border-cito-border bg-cito-surface shadow-sm">
      {/* Category header */}
      <div className="flex items-center justify-between border-b border-cito-border bg-cito-primary/5 px-5 py-3">
        <h3 className="text-base font-bold text-cito-primary">
          {categoryLabels[category]}
        </h3>
        {(huidig.productId || nieuw.productId) && (
          <button
            onClick={() => setToonDetails(!toonDetails)}
            className="rounded-md border border-cito-primary/20 bg-white px-2.5 py-1 text-[11px] font-medium text-cito-primary transition-colors hover:bg-cito-primary/5"
          >
            {toonDetails ? "Verberg details" : "Toon inhoud & verschil"}
          </button>
        )}
      </div>

      {/* Kolomkoppen */}
      <div className="grid grid-cols-1 sm:grid-cols-2">
        <div className="border-b border-cito-border bg-cito-bg px-5 py-2 sm:border-b-0 sm:border-r">
          <p className="text-[11px] font-bold uppercase tracking-wider text-cito-text-muted">
            Huidige situatie
          </p>
        </div>
        <div className="border-b border-cito-border bg-cito-bg px-5 py-2">
          <p className="text-[11px] font-bold uppercase tracking-wider text-cito-primary">
            Nieuwe situatie
          </p>
        </div>
      </div>

      {/* Twee kolommen met content */}
      <div className="relative grid grid-cols-1 sm:grid-cols-2">
        {/* Links: Huidige situatie */}
        <div className="border-b border-cito-border sm:border-b-0 sm:border-r">
          <ProductKolom
            keuze={huidig}
            productInfo={berekening.huidigProduct}
            result={berekening.huidigResult}
            effectieveKosten={berekening.huidigEffectieveKosten}
            isOverschreven={berekening.isHuidigOverschreven}
            aantalLeerlingen={aantalLeerlingen}
            category={category}
            onChange={onChangeHuidig}
            toonWaarde={toonDetails}
          />
        </div>

        {/* VS badge */}
        <div className="pointer-events-none absolute left-1/2 top-1/2 z-10 hidden -translate-x-1/2 -translate-y-1/2 sm:block">
          <div className="rounded-full border-2 border-cito-border bg-white px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-cito-text-muted shadow-sm">
            vs
          </div>
        </div>

        {/* Rechts: Nieuwe situatie */}
        <ProductKolom
          keuze={nieuw}
          productInfo={berekening.nieuwProduct}
          result={berekening.nieuwResult}
          effectieveKosten={berekening.nieuwKosten}
          isOverschreven={berekening.isNieuwOverschreven}
          isBundel={berekening.isBundel}
          aantalLeerlingen={aantalLeerlingen}
          category={category}
          onChange={onChangeNieuw}
          toonWaarde={toonDetails}
        />
      </div>

      {/* Feature vergelijking */}
      {toonDetails && huidigProduct && nieuwProduct && (
        <div className="border-t border-cito-border px-5 py-4">
          <FeatureMatrix
            category={category}
            productA={huidigProduct}
            productB={nieuwProduct}
          />
        </div>
      )}

      {/* Verschilbalk */}
      {verschil !== null && (
        <div
          className={`border-t px-5 py-2.5 text-right text-sm font-semibold ${
            verschil <= 0
              ? "border-cito-success/20 bg-cito-success/5 text-cito-success"
              : "border-cito-error/20 bg-cito-error/5 text-cito-error"
          }`}
        >
          {verschil <= 0 ? "Besparing" : "Meerkosten"}:{" "}
          {verschil <= 0 ? "" : "+"}
          {formatEuro(verschil)}/jaar
        </div>
      )}
    </div>
  );
}
