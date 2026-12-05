import { Building2, Clock, DollarSign, TrendingUp } from "lucide-react";
import type { Startup } from "@/data/startups";
import {
  formatCurrencyCompact,
  formatRatio,
  getDashboardSummary,
} from "@/lib/metrics";
import { CATEGORY_THEMES } from "./categoryTheme";

interface SummaryCardsProps {
  startups: Startup[];
}

export function SummaryCards({ startups }: SummaryCardsProps) {
  const summary = getDashboardSummary(startups);
  const count2025 = startups.filter((s) => s.launchYear === 2025).length;
  const count2026 = startups.filter((s) => s.launchYear === 2026).length;

  const highestRoiTheme = CATEGORY_THEMES[summary.highestROICategory.category];
  const fastestTheme = CATEGORY_THEMES[summary.fastestSectorToLaunch.category];

  return (
    <section
      aria-label="Portfolio key metrics"
      className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
    >
      {/* Card 1: Total Startups Tracked */}
      <article className="group relative flex flex-col justify-between rounded-xl border border-[#232B3E] bg-[#111622] p-5 transition-colors hover:border-[#CFAE70]/40">
        <div>
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-medium uppercase tracking-wider text-[#94A3B8]">
              Total Startups Tracked
            </span>
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#232B3E] bg-[#151B28] text-[#CFAE70]">
              <Building2 className="h-4 w-4" />
            </span>
          </div>

          <div className="mt-3 flex items-baseline gap-3">
            <span className="font-mono text-3xl font-semibold tracking-tight text-[#F5F7FA]">
              {summary.totalStartups}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#232B3E] bg-[#151B28] px-2.5 py-0.5 text-xs text-[#94A3B8]">
              <span className="font-mono text-[#F5F7FA]">{count2025}</span> in
              2025
              <span className="text-[#232B3E]">•</span>
              <span className="font-mono text-[#CFAE70]">{count2026}</span> in
              2026
            </span>
          </div>
        </div>

        {/* 4-Sector Percentage Breakdown Bar */}
        <div className="mt-4 pt-3 border-t border-[#232B3E]/80">
          <div
            className="flex h-2 w-full overflow-hidden rounded-full bg-[#0B0E14]"
            role="img"
            aria-label="Sector percentage breakdown"
          >
            {summary.categoryBreakdown.map((item) => {
              const theme = CATEGORY_THEMES[item.category];
              return (
                <div
                  key={item.category}
                  style={{ width: `${item.percentage}%` }}
                  className={`${theme.barClass} transition-all duration-500 first:rounded-l-full last:rounded-r-full`}
                  title={`${item.category}: ${item.count} (${item.percentage.toFixed(0)}%)`}
                />
              );
            })}
          </div>
          <div className="mt-2.5 grid grid-cols-2 gap-x-3 gap-y-1 text-[11px]">
            {summary.categoryBreakdown.map((item) => {
              const theme = CATEGORY_THEMES[item.category];
              return (
                <div
                  key={item.category}
                  className="flex items-center justify-between text-[#94A3B8]"
                >
                  <span className="flex items-center gap-1.5 truncate">
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${theme.dotClass}`}
                    />
                    <span>{item.category}</span>
                  </span>
                  <span className="font-mono text-[#F5F7FA]">
                    {Math.round(item.percentage)}%
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </article>

      {/* Card 2: Total Outside Funding */}
      <article className="group relative flex flex-col justify-between rounded-xl border border-[#232B3E] bg-[#111622] p-5 transition-colors hover:border-[#CFAE70]/40">
        <div>
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-medium uppercase tracking-wider text-[#94A3B8]">
              Total Outside Funding
            </span>
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#232B3E] bg-[#151B28] text-[#CFAE70]">
              <DollarSign className="h-4 w-4" />
            </span>
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-2.5">
            <span className="font-mono text-3xl font-semibold tracking-tight text-[#F5F7FA]">
              {formatCurrencyCompact(summary.totalOutsideFunding)}
            </span>
            <span className="inline-flex items-center rounded-full border border-[#CFAE70]/40 bg-[#CFAE70]/10 px-2.5 py-0.5 font-mono text-xs font-semibold text-[#E6C98F]">
              {formatRatio(summary.portfolioROI)} Portfolio ROI
            </span>
          </div>
        </div>

        <div className="mt-4 pt-3 border-t border-[#232B3E]/80 text-xs text-[#94A3B8]">
          <div className="flex items-center justify-between">
            <span>Federal &amp; Seed Grant Base</span>
            <span className="font-mono font-medium text-[#F5F7FA]">
              {formatCurrencyCompact(summary.totalGrantFunding)}
            </span>
          </div>
          <p className="mt-1 text-[11px] text-[#94A3B8]/80">
            Private venture &amp; non-dilutive follow-on capital leveraged from
            Vanderbilt research.
          </p>
        </div>
      </article>

      {/* Card 3: Highest ROI Category */}
      <article className="group relative flex flex-col justify-between rounded-xl border border-[#232B3E] bg-[#111622] p-5 transition-colors hover:border-[#CFAE70]/40">
        <div>
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-medium uppercase tracking-wider text-[#94A3B8]">
              Highest ROI Category
            </span>
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#232B3E] bg-[#151B28] text-[#CFAE70]">
              <TrendingUp className="h-4 w-4" />
            </span>
          </div>

          <div className="mt-3 flex items-center justify-between gap-3">
            <div className="flex items-baseline gap-2.5">
              <span className="font-mono text-3xl font-semibold tracking-tight text-[#E6C98F]">
                {formatRatio(summary.highestROICategory.ratio)}
              </span>
              <span className="text-xs text-[#94A3B8]">Capital Return</span>
            </div>
            <span
              className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${highestRoiTheme.badgeClass}`}
            >
              {summary.highestROICategory.category}
            </span>
          </div>
        </div>

        <div className="mt-4 pt-3 border-t border-[#232B3E]/80 text-xs">
          <div className="flex items-center justify-between text-[#94A3B8]">
            <span>Outside Raised</span>
            <span className="font-mono font-medium text-[#F5F7FA]">
              {formatCurrencyCompact(
                summary.highestROICategory.totalOutsideFunding
              )}
            </span>
          </div>
          <div className="mt-1 flex items-center justify-between text-[#94A3B8]">
            <span>Grant Input</span>
            <span className="font-mono text-[#94A3B8]">
              {formatCurrencyCompact(
                summary.highestROICategory.totalGrantFunding
              )}
            </span>
          </div>
        </div>
      </article>

      {/* Card 4: Fastest Sector to Launch */}
      <article className="group relative flex flex-col justify-between rounded-xl border border-[#232B3E] bg-[#111622] p-5 transition-colors hover:border-[#CFAE70]/40">
        <div>
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-medium uppercase tracking-wider text-[#94A3B8]">
              Fastest Sector to Launch
            </span>
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#232B3E] bg-[#151B28] text-[#CFAE70]">
              <Clock className="h-4 w-4" />
            </span>
          </div>

          <div className="mt-3 flex items-center justify-between gap-3">
            <div className="flex items-baseline gap-2">
              <span className="font-mono text-3xl font-semibold tracking-tight text-[#F5F7FA]">
                {summary.fastestSectorToLaunch.avgMonths.toFixed(1)}
              </span>
              <span className="text-sm font-medium text-[#94A3B8]">
                months avg
              </span>
            </div>
            <span
              className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${fastestTheme.badgeClass}`}
            >
              {summary.fastestSectorToLaunch.category}
            </span>
          </div>
        </div>

        <div className="mt-4 pt-3 border-t border-[#232B3E]/80 text-xs text-[#94A3B8]">
          <div className="flex items-center justify-between">
            <span>Patent Filing → Spinout Launch</span>
            <span className="font-mono text-[#CFAE70]">Fastest path</span>
          </div>
          <p className="mt-1 text-[11px] text-[#94A3B8]/80">
            Measured from initial IP filing date to formal commercial spinout.
          </p>
        </div>
      </article>
    </section>
  );
}
