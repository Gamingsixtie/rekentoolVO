import { FeatureStatus } from "@/lib/types";

interface FeatureIconProps {
  status: FeatureStatus;
  detail?: string;
}

export default function FeatureIcon({ status, detail }: FeatureIconProps) {
  switch (status) {
    case "included":
      return (
        <span className="inline-flex items-center gap-1 text-cito-success" title={detail}>
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </span>
      );
    case "via-bundel":
      return (
        <span className="inline-flex items-center gap-1" title={detail}>
          <svg className="h-4 w-4 text-cito-success" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
          <span className="rounded bg-cito-accent/15 px-1 py-0.5 text-[9px] font-semibold uppercase text-cito-accent">
            bundel
          </span>
        </span>
      );
    case "optional":
      return (
        <span className="inline-flex items-center gap-1 text-cito-warning" title={detail}>
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <circle cx="12" cy="12" r="9" />
          </svg>
          <span className="text-[10px]">optie</span>
        </span>
      );
    case "not-available":
    default:
      return (
        <span className="text-cito-text-muted">
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" d="M5 12h14" />
          </svg>
        </span>
      );
  }
}
