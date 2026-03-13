"use client";

import { useState } from "react";
import { Category, Product } from "@/lib/types";
import { featureRegistry, groepLabels, getProductFeatures, getFeatureDifferences } from "@/lib/features";
import FeatureIcon from "@/components/ui/FeatureIcon";

interface FeatureMatrixProps {
  category: Category;
  productA: Product | null;
  productB: Product | null;
}

export default function FeatureMatrix({ category, productA, productB }: FeatureMatrixProps) {
  const [toonAlles, setToonAlles] = useState(false);

  if (!productA || !productB) return null;

  const registry = featureRegistry[category];
  const differences = getFeatureDifferences(productA, productB, category);
  const featuresA = getProductFeatures(productA, category);
  const featuresB = getProductFeatures(productB, category);

  // Groepeer features
  const groepen = [...new Set(registry.map((f) => f.groep))];

  // Filter: toon alleen rijen met verschil, tenzij "toon alles"
  const visibleKeys = toonAlles
    ? registry.map((f) => f.key)
    : differences;

  if (visibleKeys.length === 0) {
    return (
      <div className="mt-3 rounded-lg border border-cito-border bg-cito-bg p-3 text-center text-xs text-cito-text-muted">
        Geen functionele verschillen tussen deze producten
      </div>
    );
  }

  return (
    <div className="mt-4">
      <div className="mb-2 flex items-center justify-between">
        <h4 className="text-xs font-semibold uppercase tracking-wide text-cito-text-muted">
          Feature-vergelijking
        </h4>
        <button
          onClick={() => setToonAlles(!toonAlles)}
          className="text-[10px] font-medium text-cito-primary hover:underline"
        >
          {toonAlles ? "Toon alleen verschillen" : `Toon alle functies (${registry.length})`}
        </button>
      </div>

      <div className="overflow-x-auto rounded-lg border border-cito-border">
        <table className="w-full text-xs">
          {/* Header */}
          <thead>
            <tr className="bg-cito-bg">
              <th className="px-3 py-2 text-left font-medium text-cito-text-muted">Functie</th>
              <th className="w-24 px-3 py-2 text-center font-medium text-cito-text">
                <span className="block max-w-[90px] truncate" title={productA.name}>
                  {productA.provider}
                </span>
              </th>
              <th className="w-24 px-3 py-2 text-center font-medium text-cito-text">
                <span className="block max-w-[90px] truncate" title={productB.name}>
                  {productB.provider}
                </span>
              </th>
            </tr>
          </thead>
          <tbody>
            {groepen.map((groep) => {
              const groepFeatures = registry.filter(
                (f) => f.groep === groep && visibleKeys.includes(f.key)
              );
              if (groepFeatures.length === 0) return null;

              return [
                // Groep header
                <tr key={`groep-${groep}`} className="bg-cito-primary/5">
                  <td colSpan={3} className="px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-cito-primary">
                    {groepLabels[groep]}
                  </td>
                </tr>,
                // Feature rijen
                ...groepFeatures.map((spec) => {
                  const fA = featuresA.find((f) => f.key === spec.key)!;
                  const fB = featuresB.find((f) => f.key === spec.key)!;
                  const isDiff = differences.includes(spec.key);

                  return (
                    <tr
                      key={spec.key}
                      className={isDiff ? "bg-yellow-50" : "bg-white"}
                    >
                      <td className="border-t border-cito-border/50 px-3 py-1.5 text-cito-text">
                        {spec.label}
                      </td>
                      <td className="border-t border-cito-border/50 px-3 py-1.5 text-center">
                        <div className="flex justify-center">
                          <FeatureIcon status={fA.status} detail={fA.detail} />
                        </div>
                      </td>
                      <td className="border-t border-cito-border/50 px-3 py-1.5 text-center">
                        <div className="flex justify-center">
                          <FeatureIcon status={fB.status} detail={fB.detail} />
                        </div>
                      </td>
                    </tr>
                  );
                }),
              ];
            })}
          </tbody>
        </table>
      </div>

      {!toonAlles && differences.length < registry.length && (
        <p className="mt-1 text-[10px] text-cito-text-muted">
          {differences.length} van {registry.length} functies verschillen
        </p>
      )}
    </div>
  );
}
