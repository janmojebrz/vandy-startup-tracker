"use client";

import { useMemo, useState } from "react";
import {
  ArrowDown,
  ArrowUp,
  ArrowUpDown,
  Eye,
  Search,
  X,
} from "lucide-react";
import type { Startup, StartupCategory } from "@/data/startups";
import {
  STARTUP_CATEGORIES,
  calculateCapitalReturnRatio,
  calculateCategoryBreakdown,
  calculateMonthsToLaunch,
  formatCurrencyCompact,
  formatRatio,
} from "@/lib/metrics";
import { CATEGORY_THEMES, formatYearMonth } from "./categoryTheme";

export type CategoryFilter = "All" | StartupCategory;

export type SortKey =
  | "name"
  | "category"
  | "department"
  | "estimatedGrantFunding"
  | "outsideFundingRaised"
  | "roi"
  | "monthsToLaunch"
  | "launchDate";

export type SortDirection = "asc" | "desc";

interface StartupTableProps {
  startups: Startup[];
  selectedStartupId: string;
  onSelectStartup: (startupId: string) => void;
  onOpenDetails: (startupId: string) => void;
}

function SortIcon({
  column,
  activeKey,
  direction,
}: {
  column: SortKey;
  activeKey: SortKey;
  direction: SortDirection;
}) {
  if (column !== activeKey) {
    return <ArrowUpDown className="h-3.5 w-3.5 text-[#94A3B8]/60" />;
  }
  return direction === "asc" ? (
    <ArrowUp className="h-3.5 w-3.5 text-[#E6C98F]" />
  ) : (
    <ArrowDown className="h-3.5 w-3.5 text-[#E6C98F]" />
  );
}

export function StartupTable({
  startups,
  selectedStartupId,
  onSelectStartup,
  onOpenDetails,
}: StartupTableProps) {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortKey, setSortKey] = useState<SortKey>("outsideFundingRaised");
  const [sortDirection, setSortDirection] = useState<SortDirection>("desc");

  const breakdown = useMemo(
    () => calculateCategoryBreakdown(startups),
    [startups]
  );

  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortDirection((prev) => (prev === "asc" ? "desc" : "asc"));
    } else {
      setSortKey(key);
      // Default numeric metrics to descending, text fields to ascending
      const defaultDesc =
        key === "estimatedGrantFunding" ||
        key === "outsideFundingRaised" ||
        key === "roi" ||
        key === "launchDate";
      setSortDirection(defaultDesc ? "desc" : "asc");
    }
  };

  const filteredAndSorted = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();

    const filtered = startups.filter((startup) => {
      if (activeCategory !== "All" && startup.category !== activeCategory) {
        return false;
      }
      if (!normalizedQuery) return true;
      return (
        startup.name.toLowerCase().includes(normalizedQuery) ||
        startup.department.toLowerCase().includes(normalizedQuery) ||
        startup.foundingProfessor.toLowerCase().includes(normalizedQuery) ||
        startup.labName.toLowerCase().includes(normalizedQuery) ||
        startup.grantSource.toLowerCase().includes(normalizedQuery) ||
        startup.patentNumber.toLowerCase().includes(normalizedQuery)
      );
    });

    const sorted = [...filtered].sort((a, b) => {
      let comparison = 0;
      switch (sortKey) {
        case "name":
          comparison = a.name.localeCompare(b.name);
          break;
        case "category":
          comparison = a.category.localeCompare(b.category);
          break;
        case "department":
          comparison = a.department.localeCompare(b.department);
          break;
        case "estimatedGrantFunding":
          comparison = a.estimatedGrantFunding - b.estimatedGrantFunding;
          break;
        case "outsideFundingRaised":
          comparison = a.outsideFundingRaised - b.outsideFundingRaised;
          break;
        case "roi":
          comparison =
            calculateCapitalReturnRatio(a) - calculateCapitalReturnRatio(b);
          break;
        case "monthsToLaunch":
          comparison =
            calculateMonthsToLaunch(a.patentFilingDate, a.launchDate) -
            calculateMonthsToLaunch(b.patentFilingDate, b.launchDate);
          break;
        case "launchDate":
          comparison = a.launchDate.localeCompare(b.launchDate);
          break;
      }
      return sortDirection === "asc" ? comparison : -comparison;
    });

    return sorted;
  }, [startups, activeCategory, searchQuery, sortKey, sortDirection]);

  const handleRowClick = (startupId: string) => {
    onSelectStartup(startupId);
    onOpenDetails(startupId);
  };

  const columns: Array<{
    key: SortKey;
    label: string;
    align?: "left" | "right";
  }> = [
    { key: "name", label: "Startup" },
    { key: "category", label: "Category" },
    { key: "department", label: "Department / PI" },
    { key: "estimatedGrantFunding", label: "Grant Funding", align: "right" },
    { key: "outsideFundingRaised", label: "Outside Funding", align: "right" },
    { key: "roi", label: "Capital Return Ratio", align: "right" },
    { key: "monthsToLaunch", label: "Months to Launch", align: "right" },
    { key: "launchDate", label: "Launch Year", align: "right" },
  ];

  return (
    <section
      aria-label="Vanderbilt spinouts directory"
      className="rounded-xl border border-[#232B3E] bg-[#111622] p-5 sm:p-6"
    >
      {/* Controls Bar: Title, Category Filters, Search */}
      <div className="flex flex-col gap-4 border-b border-[#232B3E] pb-5">
        <div className="flex flex-col justify-between gap-3 lg:flex-row lg:items-center">
          <div>
            <h2 className="text-base font-semibold tracking-tight text-[#F5F7FA]">
              Spinout Portfolio Directory
            </h2>
            <p className="mt-0.5 text-xs text-[#94A3B8]">
              Click any column header to sort, or select a row to sync the
              pipeline diagram and open the startup dossier.
            </p>
          </div>

          {/* Search Input */}
          <div className="relative w-full lg:w-72">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#94A3B8]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search startup, PI, lab, patent..."
              aria-label="Search startups"
              className="w-full rounded-lg border border-[#232B3E] bg-[#0B0E14] py-2 pl-9 pr-8 text-xs text-[#F5F7FA] placeholder:text-[#94A3B8]/70 focus:border-[#CFAE70] focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#94A3B8] hover:text-[#F5F7FA] cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Category Filter Buttons */}
        <div
          className="flex flex-wrap items-center gap-2"
          role="group"
          aria-label="Filter startups by category"
        >
          <button
            type="button"
            onClick={() => setActiveCategory("All")}
            className={`inline-flex items-center gap-2 rounded-lg px-3 py-1.5 text-xs font-medium transition-all cursor-pointer ${
              activeCategory === "All"
                ? "border border-[#CFAE70] bg-[#CFAE70]/15 text-[#E6C98F]"
                : "border border-[#232B3E] bg-[#151B28] text-[#94A3B8] hover:border-[#CFAE70]/45 hover:text-[#F5F7FA]"
            }`}
          >
            <span>All Sectors</span>
            <span className="rounded bg-[#0B0E14]/80 px-1.5 py-0.5 font-mono text-[11px] text-[#F5F7FA]">
              {startups.length} • 100%
            </span>
          </button>

          {STARTUP_CATEGORIES.map((category) => {
            const stats = breakdown.find((b) => b.category === category);
            const count = stats?.count ?? 0;
            const pct = stats ? Math.round(stats.percentage) : 0;
            const isActive = activeCategory === category;
            const theme = CATEGORY_THEMES[category];

            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`inline-flex items-center gap-2 rounded-lg px-3 py-1.5 text-xs font-medium transition-all cursor-pointer ${
                  isActive
                    ? "border border-[#CFAE70] bg-[#CFAE70]/15 text-[#E6C98F]"
                    : "border border-[#232B3E] bg-[#151B28] text-[#94A3B8] hover:border-[#CFAE70]/45 hover:text-[#F5F7FA]"
                }`}
              >
                <span className={`h-2 w-2 rounded-full ${theme.dotClass}`} />
                <span>{category}</span>
                <span className="rounded bg-[#0B0E14]/80 px-1.5 py-0.5 font-mono text-[11px] text-[#F5F7FA]">
                  {count} • {pct}%
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Responsive Table */}
      <div className="mt-4 overflow-x-auto">
        <table className="w-full min-w-[920px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-[#232B3E] text-[11px] font-semibold uppercase tracking-wider text-[#94A3B8]">
              {columns.map((col) => {
                const isSorted = sortKey === col.key;
                return (
                  <th
                    key={col.key}
                    scope="col"
                    className={`py-3 px-3 select-none ${
                      col.align === "right" ? "text-right" : "text-left"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => handleSort(col.key)}
                      className={`inline-flex items-center gap-1.5 transition-colors hover:text-[#E6C98F] cursor-pointer ${
                        isSorted ? "text-[#E6C98F]" : "text-[#94A3B8]"
                      } ${col.align === "right" ? "flex-row-reverse" : ""}`}
                    >
                      <span>{col.label}</span>
                      <SortIcon
                        column={col.key}
                        activeKey={sortKey}
                        direction={sortDirection}
                      />
                    </button>
                  </th>
                );
              })}
              <th scope="col" className="py-3 pl-3 pr-2 text-right">
                <span className="sr-only">Actions</span>
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-[#232B3E]/70">
            {filteredAndSorted.length === 0 ? (
              <tr>
                <td colSpan={9} className="py-10 text-center">
                  <p className="text-sm text-[#94A3B8]">
                    No startups match your current filter or search query.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveCategory("All");
                      setSearchQuery("");
                    }}
                    className="mt-3 rounded-lg border border-[#CFAE70]/50 bg-[#CFAE70]/10 px-3 py-1.5 text-xs font-medium text-[#E6C98F] hover:bg-[#CFAE70]/20 cursor-pointer"
                  >
                    Reset filters
                  </button>
                </td>
              </tr>
            ) : (
              filteredAndSorted.map((startup) => {
                const isSelected = startup.id === selectedStartupId;
                const theme = CATEGORY_THEMES[startup.category];
                const roi = calculateCapitalReturnRatio(startup);
                const monthsToLaunch = calculateMonthsToLaunch(
                  startup.patentFilingDate,
                  startup.launchDate
                );

                return (
                  <tr
                    key={startup.id}
                    onClick={() => handleRowClick(startup.id)}
                    className={`group cursor-pointer transition-colors ${
                      isSelected
                        ? "bg-[#CFAE70]/[0.09] hover:bg-[#CFAE70]/[0.13]"
                        : "hover:bg-[#151B28]"
                    }`}
                  >
                    {/* Startup */}
                    <td className="py-3.5 px-3">
                      <div className="flex items-center gap-2.5">
                        <span
                          className={`h-6 w-1 rounded-full transition-colors ${
                            isSelected
                              ? "bg-[#CFAE70]"
                              : "bg-transparent group-hover:bg-[#CFAE70]/40"
                          }`}
                        />
                        <div>
                          <div className="font-semibold text-[#F5F7FA] group-hover:text-[#E6C98F] transition-colors">
                            {startup.name}
                          </div>
                          <div className="text-[11px] text-[#94A3B8]">
                            {startup.fundingStage}
                          </div>
                        </div>
                      </div>
                    </td>

                    {/* Category */}
                    <td className="py-3.5 px-3">
                      <span
                        className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${theme.badgeClass}`}
                      >
                        {startup.category}
                      </span>
                    </td>

                    {/* Department / PI */}
                    <td className="py-3.5 px-3">
                      <div className="max-w-[230px] truncate text-xs font-medium text-[#F5F7FA]">
                        {startup.foundingProfessor}
                      </div>
                      <div className="max-w-[230px] truncate text-[11px] text-[#94A3B8]">
                        {startup.department}
                      </div>
                    </td>

                    {/* Grant Funding */}
                    <td className="py-3.5 px-3 text-right font-mono text-xs text-[#94A3B8]">
                      {formatCurrencyCompact(startup.estimatedGrantFunding)}
                    </td>

                    {/* Outside Funding */}
                    <td className="py-3.5 px-3 text-right font-mono text-xs font-semibold text-[#F5F7FA]">
                      {formatCurrencyCompact(startup.outsideFundingRaised)}
                    </td>

                    {/* Capital Return Ratio */}
                    <td className="py-3.5 px-3 text-right">
                      <span className="inline-flex items-center rounded-md border border-[#CFAE70]/35 bg-[#CFAE70]/10 px-2 py-0.5 font-mono text-xs font-semibold text-[#E6C98F]">
                        {formatRatio(roi)}
                      </span>
                    </td>

                    {/* Months to Launch */}
                    <td className="py-3.5 px-3 text-right font-mono text-xs text-[#F5F7FA]">
                      {monthsToLaunch} mo
                    </td>

                    {/* Launch Year */}
                    <td className="py-3.5 px-3 text-right">
                      <span className="font-mono text-xs text-[#F5F7FA]">
                        {startup.launchYear}
                      </span>
                      <div className="font-mono text-[10px] text-[#94A3B8]">
                        {formatYearMonth(startup.launchDate)}
                      </div>
                    </td>

                    {/* Details Action */}
                    <td className="py-3.5 pl-3 pr-2 text-right">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onSelectStartup(startup.id);
                          onOpenDetails(startup.id);
                        }}
                        className="inline-flex items-center gap-1 rounded-lg border border-[#232B3E] bg-[#151B28] px-2.5 py-1.5 text-xs font-medium text-[#F5F7FA] transition-colors hover:border-[#CFAE70] hover:bg-[#CFAE70]/15 hover:text-[#E6C98F] cursor-pointer"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        <span>Details</span>
                      </button>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
