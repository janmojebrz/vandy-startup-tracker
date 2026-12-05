import type { StartupCategory } from "@/data/startups";

export interface CategoryVisualConfig {
  label: string;
  badgeClass: string;
  barClass: string;
  dotClass: string;
  glowClass: string;
  accentHex: string;
}

export const CATEGORY_THEMES: Record<StartupCategory, CategoryVisualConfig> = {
  AI: {
    label: "AI",
    badgeClass:
      "bg-sky-500/10 text-sky-300 border border-sky-400/25",
    barClass: "bg-sky-400",
    dotClass: "bg-sky-400",
    glowClass: "shadow-[0_0_12px_rgba(56,189,248,0.25)]",
    accentHex: "#38BDF8",
  },
  MedTech: {
    label: "MedTech",
    badgeClass:
      "bg-[#CFAE70]/15 text-[#E6C98F] border border-[#CFAE70]/35",
    barClass: "bg-[#CFAE70]",
    dotClass: "bg-[#CFAE70]",
    glowClass: "shadow-[0_0_12px_rgba(207,174,112,0.3)]",
    accentHex: "#CFAE70",
  },
  Biotech: {
    label: "Biotech",
    badgeClass:
      "bg-emerald-500/10 text-emerald-300 border border-emerald-400/25",
    barClass: "bg-emerald-400",
    dotClass: "bg-emerald-400",
    glowClass: "shadow-[0_0_12px_rgba(52,211,153,0.25)]",
    accentHex: "#34D399",
  },
  Engineering: {
    label: "Engineering",
    badgeClass:
      "bg-violet-500/10 text-violet-300 border border-violet-400/25",
    barClass: "bg-violet-400",
    dotClass: "bg-violet-400",
    glowClass: "shadow-[0_0_12px_rgba(167,139,250,0.25)]",
    accentHex: "#A78BFA",
  },
};

const MONTH_ABBR = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
] as const;

/**
 * Formats a "YYYY-MM" string cleanly (e.g. "2025-04" -> "Apr 2025")
 * without timezone drift.
 */
export function formatYearMonth(ym: string): string {
  const parts = ym.split("-");
  if (parts.length !== 2) return ym;
  const year = Number(parts[0]);
  const monthIdx = Number(parts[1]) - 1;
  if (!Number.isFinite(year) || monthIdx < 0 || monthIdx > 11) {
    return ym;
  }
  return `${MONTH_ABBR[monthIdx]} ${year}`;
}
