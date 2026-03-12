"use client";

import {
  ConfiguratorState,
  Leerjaar,
  LeerjaarData,
  alleLeerjaren,
  getTotaalLeerlingen,
  getOnderbouwLeerlingen,
} from "@/lib/types";

interface SchoolGegevensCompactProps {
  state: ConfiguratorState;
  onChange: (updates: Partial<ConfiguratorState>) => void;
}

export default function SchoolGegevensCompact({
  state,
  onChange,
}: SchoolGegevensCompactProps) {
  const totaalLeerlingen = getTotaalLeerlingen(state);
  const onderbouwLeerlingen = getOnderbouwLeerlingen(state);
  const heeftActieveLeerjaren = alleLeerjaren.some(
    (lj) => state.leerjaren[lj].actief
  );

  const updateLeerjaar = (lj: Leerjaar, updates: Partial<LeerjaarData>) => {
    onChange({
      leerjaren: {
        ...state.leerjaren,
        [lj]: { ...state.leerjaren[lj], ...updates },
      },
    });
  };

  return (
    <div className="rounded-xl border border-cito-border bg-cito-surface p-4 shadow-sm sm:p-6">
      <h2 className="mb-4 text-lg font-semibold text-cito-text">
        Schoolgegevens
      </h2>

      {/* Leerjaren selectie */}
      <div className="mb-4">
        <p className="mb-2 text-xs font-medium text-cito-text-muted">
          Selecteer leerjaren, vul leerlingen in en stel afnamemomenten per jaar in
        </p>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-6">
          {alleLeerjaren.map((lj) => (
            <div
              key={lj}
              className={`rounded-lg border p-3 transition-colors ${
                state.leerjaren[lj].actief
                  ? "border-cito-primary bg-cito-primary/5"
                  : "border-cito-border bg-white"
              }`}
            >
              <label className="flex cursor-pointer items-center gap-2">
                <input
                  type="checkbox"
                  checked={state.leerjaren[lj].actief}
                  onChange={(e) =>
                    updateLeerjaar(lj, {
                      actief: e.target.checked,
                      aantalLeerlingen: e.target.checked
                        ? state.leerjaren[lj].aantalLeerlingen
                        : null,
                    })
                  }
                  className="h-4 w-4 rounded border-cito-border text-cito-primary
                    focus:ring-2 focus:ring-cito-primary/30"
                />
                <span className="text-sm font-medium text-cito-text">
                  Klas {lj}
                </span>
              </label>
              {state.leerjaren[lj].actief && (
                <div className="mt-2 space-y-1.5">
                  <input
                    type="number"
                    value={state.leerjaren[lj].aantalLeerlingen ?? ""}
                    onChange={(e) =>
                      updateLeerjaar(lj, {
                        aantalLeerlingen:
                          e.target.value === ""
                            ? null
                            : parseInt(e.target.value, 10),
                      })
                    }
                    min={1}
                    max={2000}
                    placeholder="leerlingen"
                    className="w-full rounded-md border border-cito-border px-2 py-1.5 text-sm
                      focus:border-cito-primary focus:outline-none focus:ring-2 focus:ring-cito-primary/30"
                  />
                  <div className="flex items-center gap-1">
                    <input
                      type="number"
                      value={state.leerjaren[lj].aantalToetsen}
                      onChange={(e) =>
                        updateLeerjaar(lj, {
                          aantalToetsen: parseInt(e.target.value, 10) || 1,
                        })
                      }
                      min={1}
                      max={10}
                      className="w-14 rounded-md border border-cito-border px-1.5 py-1 text-center text-xs
                        focus:border-cito-primary focus:outline-none focus:ring-1 focus:ring-cito-primary/30"
                    />
                    <span className="text-[10px] text-cito-text-muted">
                      afnames/jr
                    </span>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
        {!heeftActieveLeerjaren && (
          <p className="mt-2 text-xs text-cito-error">
            Selecteer minimaal een leerjaar
          </p>
        )}
        {totaalLeerlingen > 0 && (
          <p className="mt-2 text-sm text-cito-text-muted">
            Totaal:{" "}
            <strong className="text-cito-text">{totaalLeerlingen}</strong>{" "}
            leerlingen
            {" · "}
            Onderbouw (1-3):{" "}
            <strong className="text-cito-text">{onderbouwLeerlingen}</strong>
          </p>
        )}
      </div>

      {/* Periode */}
      <div className="max-w-xs">
        <label className="mb-1 block text-xs font-medium text-cito-text-muted">
          Periode
        </label>
        <div className="flex gap-0.5 rounded-lg border border-cito-border p-0.5">
          {([1, 3] as const).map((jaar) => (
            <button
              key={jaar}
              onClick={() => onChange({ periode: jaar })}
              className={`flex-1 rounded-md px-2 py-1.5 text-sm font-medium transition-colors
                ${
                  state.periode === jaar
                    ? "bg-cito-primary text-white"
                    : "text-cito-text hover:bg-cito-bg"
                }`}
            >
              {jaar} jaar
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
