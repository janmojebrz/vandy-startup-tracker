import type { Startup, StartupCategory } from "@/data/startups";

/**
 * Canonical ordered list of Vanderbilt startup sectors tracked on the dashboard.
 */
export const STARTUP_CATEGORIES: StartupCategory[] = [
  "AI",
  "MedTech",
  "Biotech",
  "Engineering",
];

/**
 * Result describing the sector with the highest aggregate Capital Return Ratio.
 */
export interface HighestROICategoryResult {
  category: StartupCategory;
  ratio: number;
  totalOutsideFunding: number;
  totalGrantFunding: number;
}

/**
 * Result describing the sector with the shortest average time from patent filing to launch.
 */
export interface FastestSectorResult {
  category: StartupCategory;
  avgMonths: number;
}

/**
 * Aggregated metrics for a single startup category.
 */
export interface CategoryBreakdownItem {
  category: StartupCategory;
  count: number;
  percentage: number;
  totalOutsideFunding: number;
  totalGrantFunding: number;
  roiRatio: number;
  avgMonthsToLaunch: number;
}

/**
 * Complete portfolio metrics payload consumed by the dashboard summary and charts.
 */
export interface DashboardSummary {
  totalStartups: number;
  totalOutsideFunding: number;
  totalGrantFunding: number;
  portfolioROI: number;
  highestROICategory: HighestROICategoryResult;
  fastestSectorToLaunch: FastestSectorResult;
  categoryBreakdown: CategoryBreakdownItem[];
}

const YEAR_MONTH_PATTERN = /^(\d{4})-(\d{2})$/;

function safeNonNegative(value: number): number {
  return Number.isFinite(value) && value > 0 ? value : 0;
}

function roundToOneDecimal(value: number): number {
  return Math.round(value * 10) / 10;
}

function parseYearMonth(value: string): { year: number; month: number } | null {
  const match = YEAR_MONTH_PATTERN.exec(value.trim());
  if (!match) {
    return null;
  }
  const year = Number(match[1]);
  const month = Number(match[2]);
  if (!Number.isInteger(year) || !Number.isInteger(month) || month < 1 || month > 12) {
    return null;
  }
  return { year, month };
}

function sumFundingTotals(startups: Startup[]): {
  totalOutsideFunding: number;
  totalGrantFunding: number;
} {
  let totalOutsideFunding = 0;
  let totalGrantFunding = 0;

  for (const startup of startups) {
    totalOutsideFunding += safeNonNegative(startup.outsideFundingRaised);
    totalGrantFunding += safeNonNegative(startup.estimatedGrantFunding);
  }

  return { totalOutsideFunding, totalGrantFunding };
}

/**
 * Calculates the Capital Return Ratio (`outsideFundingRaised / estimatedGrantFunding`)
 * for a single startup. Returns `0` when grant funding is zero, negative, or non-finite.
 */
export function calculateCapitalReturnRatio(startup: Startup): number {
  const grantFunding = startup.estimatedGrantFunding;
  if (!Number.isFinite(grantFunding) || grantFunding <= 0) {
    return 0;
  }
  const outsideFunding = safeNonNegative(startup.outsideFundingRaised);
  return outsideFunding / grantFunding;
}

/**
 * Calculates the aggregate Capital Return Ratio across a portfolio of startups
 * (`total outside funding / total grant funding`). Returns `0` when total grant funding is `0`.
 */
export function calculatePortfolioCapitalReturnRatio(startups: Startup[]): number {
  const { totalOutsideFunding, totalGrantFunding } = sumFundingTotals(startups);
  if (totalGrantFunding <= 0) {
    return 0;
  }
  return totalOutsideFunding / totalGrantFunding;
}

/**
 * Identifies the category with the highest aggregate Capital Return Ratio
 * (`total outside funding / total grant funding` within each category).
 */
export function getHighestROICategory(startups: Startup[]): HighestROICategoryResult {
  const breakdown = calculateCategoryBreakdown(startups);

  let best: CategoryBreakdownItem = breakdown[0];
  for (const item of breakdown) {
    if (item.roiRatio > best.roiRatio) {
      best = item;
    }
  }

  return {
    category: best.category,
    ratio: best.roiRatio,
    totalOutsideFunding: best.totalOutsideFunding,
    totalGrantFunding: best.totalGrantFunding,
  };
}

/**
 * Calculates the elapsed months between two `YYYY-MM` date strings (`launchDate - patentFilingDate`).
 * Returns `0` for malformed dates or if `launchDate` precedes `patentFilingDate`.
 */
export function calculateMonthsToLaunch(
  patentFilingDate: string,
  launchDate: string
): number {
  const filing = parseYearMonth(patentFilingDate);
  const launch = parseYearMonth(launchDate);
  if (!filing || !launch) {
    return 0;
  }

  const diffMonths = (launch.year - filing.year) * 12 + (launch.month - filing.month);
  return diffMonths > 0 ? diffMonths : 0;
}

/**
 * Computes the average months from patent filing to startup launch for each
 * tracked category (`AI`, `MedTech`, `Biotech`, `Engineering`), rounded to 1 decimal place.
 */
export function calculateAvgMonthsToLaunchByCategory(
  startups: Startup[]
): Record<StartupCategory, number> {
  const totals: Record<StartupCategory, { months: number; count: number }> = {
    AI: { months: 0, count: 0 },
    MedTech: { months: 0, count: 0 },
    Biotech: { months: 0, count: 0 },
    Engineering: { months: 0, count: 0 },
  };

  for (const startup of startups) {
    const bucket = totals[startup.category];
    if (!bucket) {
      continue;
    }
    bucket.months += calculateMonthsToLaunch(
      startup.patentFilingDate,
      startup.launchDate
    );
    bucket.count += 1;
  }

  return {
    AI: totals.AI.count > 0 ? roundToOneDecimal(totals.AI.months / totals.AI.count) : 0,
    MedTech:
      totals.MedTech.count > 0
        ? roundToOneDecimal(totals.MedTech.months / totals.MedTech.count)
        : 0,
    Biotech:
      totals.Biotech.count > 0
        ? roundToOneDecimal(totals.Biotech.months / totals.Biotech.count)
        : 0,
    Engineering:
      totals.Engineering.count > 0
        ? roundToOneDecimal(totals.Engineering.months / totals.Engineering.count)
        : 0,
  };
}

/**
 * Returns the category with the lowest average months from patent filing to launch
 * among categories with at least one startup. Falls back to `{ category: "AI", avgMonths: 0 }`
 * when `startups` is empty.
 */
export function getFastestSectorToLaunch(startups: Startup[]): FastestSectorResult {
  const breakdown = calculateCategoryBreakdown(startups).filter((item) => item.count > 0);
  if (breakdown.length === 0) {
    return { category: "AI", avgMonths: 0 };
  }

  let fastest = breakdown[0];
  for (const item of breakdown) {
    if (item.avgMonthsToLaunch < fastest.avgMonthsToLaunch) {
      fastest = item;
    }
  }

  return {
    category: fastest.category,
    avgMonths: fastest.avgMonthsToLaunch,
  };
}

/**
 * Computes per-category count, portfolio share percentage, funding totals,
 * aggregate ROI ratio, and average months to launch across all 4 startup categories.
 */
export function calculateCategoryBreakdown(
  startups: Startup[]
): CategoryBreakdownItem[] {
  const grouped: Record<StartupCategory, Startup[]> = {
    AI: [],
    MedTech: [],
    Biotech: [],
    Engineering: [],
  };

  for (const startup of startups) {
    if (grouped[startup.category]) {
      grouped[startup.category].push(startup);
    }
  }

  const totalCount = startups.length;
  const avgMonthsByCategory = calculateAvgMonthsToLaunchByCategory(startups);

  return STARTUP_CATEGORIES.map((category) => {
    const items = grouped[category];
    const count = items.length;
    const percentage =
      totalCount > 0 ? roundToOneDecimal((count / totalCount) * 100) : 0;
    const { totalOutsideFunding, totalGrantFunding } = sumFundingTotals(items);
    const roiRatio =
      totalGrantFunding > 0 ? totalOutsideFunding / totalGrantFunding : 0;

    return {
      category,
      count,
      percentage,
      totalOutsideFunding,
      totalGrantFunding,
      roiRatio,
      avgMonthsToLaunch: avgMonthsByCategory[category],
    };
  });
}

/**
 * Formats a USD dollar figure into a compact human-readable string
 * (e.g., `$12.4M`, `$850K`, `$1.2B`).
 */
export function formatCurrencyCompact(amount: number): string {
  if (!Number.isFinite(amount)) {
    return "$0";
  }

  const sign = amount < 0 ? "-" : "";
  const abs = Math.abs(amount);

  if (abs >= 999_950_000) {
    const billions = (abs / 1_000_000_000).toFixed(1).replace(/\.0$/, "");
    return `${sign}$${billions}B`;
  }

  if (abs >= 999_500) {
    const millions = (abs / 1_000_000).toFixed(1).replace(/\.0$/, "");
    return `${sign}$${millions}M`;
  }

  if (abs >= 1_000) {
    const thousands = Math.round(abs / 1_000);
    return `${sign}$${thousands}K`;
  }

  return `${sign}$${Math.round(abs)}`;
}

/**
 * Formats a Capital Return Ratio as a multiplier string with one decimal place (e.g., `3.4x`).
 */
export function formatRatio(ratio: number): string {
  if (!Number.isFinite(ratio)) {
    return "0.0x";
  }
  return `${ratio.toFixed(1)}x`;
}

/**
 * Computes the full summary metrics object required by the Vanderbilt Startup
 * & Innovation Tracker dashboard.
 */
export function getDashboardSummary(startups: Startup[]): DashboardSummary {
  const { totalOutsideFunding, totalGrantFunding } = sumFundingTotals(startups);
  const portfolioROI =
    totalGrantFunding > 0 ? totalOutsideFunding / totalGrantFunding : 0;
  const categoryBreakdown = calculateCategoryBreakdown(startups);
  const highestROICategory = getHighestROICategory(startups);
  const fastestSectorToLaunch = getFastestSectorToLaunch(startups);

  return {
    totalStartups: startups.length,
    totalOutsideFunding,
    totalGrantFunding,
    portfolioROI,
    highestROICategory,
    fastestSectorToLaunch,
    categoryBreakdown,
  };
}
