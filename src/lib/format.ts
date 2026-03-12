export function formatEuro(bedrag: number | null): string {
  if (bedrag === null) return "Op aanvraag";
  return `€${Math.round(bedrag).toLocaleString("nl-NL")}`;
}
