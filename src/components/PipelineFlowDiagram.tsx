"use client";

import {
  ArrowRight,
  ArrowUpRight,
  ChevronRight,
  FileText,
  FlaskConical,
  Landmark,
  Rocket,
  Sparkles,
} from "lucide-react";
import type { Startup } from "@/data/startups";
import {
  calculateCapitalReturnRatio,
  calculateMonthsToLaunch,
  formatCurrencyCompact,
  formatRatio,
} from "@/lib/metrics";
import { CATEGORY_THEMES, formatYearMonth } from "./categoryTheme";

interface PipelineFlowDiagramProps {
  startups: Startup[];
  selectedStartup: Startup;
  onSelectStartup: (startupId: string) => void;
  onOpenDetails: (startupId: string) => void;
}

function StageConnector({ label }: { label?: string }) {
  return (
    <div
      className="flex items-center justify-center py-1 lg:py-0 lg:px-1"
      aria-hidden="true"
    >
      {/* Horizontal connector on desktop */}
      <div className="hidden lg:flex flex-col items-center gap-1">
        <div className="flex items-center">
          <div className="h-[2px] w-5 bg-gradient-to-r from-[#CFAE70]/40 to-[#CFAE70]" />
          <div className="flex h-6 w-6 items-center justify-center rounded-full border border-[#CFAE70]/60 bg-[#CFAE70]/15 text-[#E6C98F] shadow-[0_0_12px_rgba(207,174,112,0.35)] animate-gold-flow">
            <ChevronRight className="h-3.5 w-3.5" />
          </div>
          <div className="h-[2px] w-5 bg-gradient-to-r from-[#CFAE70] to-[#CFAE70]/40" />
        </div>
        {label ? (
          <span className="font-mono text-[10px] font-medium text-[#E6C98F] whitespace-nowrap">
            {label}
          </span>
        ) : null}
      </div>

      {/* Vertical connector on mobile/tablet */}
      <div className="flex lg:hidden items-center gap-2">
        <div className="h-5 w-[2px] bg-gradient-to-b from-[#CFAE70]/40 via-[#CFAE70] to-[#CFAE70]/40" />
        {label ? (
          <span className="rounded-full border border-[#CFAE70]/40 bg-[#CFAE70]/10 px-2 py-0.5 font-mono text-[10px] text-[#E6C98F]">
            {label}
          </span>
        ) : null}
      </div>
    </div>
  );
}

export function PipelineFlowDiagram({
  startups,
  selectedStartup,
  onSelectStartup,
  onOpenDetails,
}: PipelineFlowDiagramProps) {
  const categoryTheme = CATEGORY_THEMES[selectedStartup.category];
  const roi = calculateCapitalReturnRatio(selectedStartup);
  const monthsToLaunch = calculateMonthsToLaunch(
    selectedStartup.patentFilingDate,
    selectedStartup.launchDate
  );

  return (
    <section
      aria-label="Interactive research-to-startup pipeline"
      className="rounded-xl border border-[#232B3E] bg-[#111622] p-5 sm:p-6"
    >
      {/* Header & Interactive Startup Selector Pills */}
      <div className="flex flex-col gap-4 border-b border-[#232B3E] pb-5">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
          <div>
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-[#CFAE70]" />
              <h2 className="text-base font-semibold tracking-tight text-[#F5F7FA]">
                Commercialization Pipeline Trace
              </h2>
            </div>
            <p className="mt-0.5 text-xs text-[#94A3B8]">
              Click any spinout pill below or any table row to illuminate its
              end-to-end Vanderbilt grant-to-market pathway.
            </p>
          </div>
          <div className="flex items-center gap-2 self-start sm:self-auto">
            <span className="rounded-full border border-[#CFAE70]/35 bg-[#CFAE70]/10 px-2.5 py-1 font-mono text-[11px] font-medium text-[#E6C98F]">
              Active Path: {selectedStartup.name}
            </span>
          </div>
        </div>

        {/* Startup Selector Pills */}
        <div
          className="flex flex-wrap gap-1.5"
          role="tablist"
          aria-label="Select startup pipeline path"
        >
          {startups.map((startup) => {
            const isSelected = startup.id === selectedStartup.id;
            const theme = CATEGORY_THEMES[startup.category];
            return (
              <button
                key={startup.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => onSelectStartup(startup.id)}
                className={`group inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-all cursor-pointer ${
                  isSelected
                    ? "border border-[#CFAE70] bg-[#CFAE70]/15 text-[#F5F7FA] shadow-[0_0_16px_rgba(207,174,112,0.22)]"
                    : "border border-[#232B3E] bg-[#151B28] text-[#94A3B8] hover:border-[#CFAE70]/45 hover:text-[#F5F7FA]"
                }`}
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full ${theme.dotClass} ${
                    isSelected ? "scale-125" : "opacity-80 group-hover:opacity-100"
                  }`}
                />
                <span>{startup.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 4-Stage Pipeline Nodes */}
      <div className="mt-5 grid grid-cols-1 items-stretch gap-2 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)_auto_minmax(0,1fr)_auto_minmax(0,1fr)] lg:gap-0">
        {/* Stage 1: Research Grant */}
        <div className="flex flex-col justify-between rounded-xl border border-[#CFAE70]/55 bg-gradient-to-b from-[#151B28] to-[#111622] p-4 shadow-[0_0_24px_rgba(207,174,112,0.08)] transition-all">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#CFAE70]">
                <Landmark className="h-3.5 w-3.5" />
                Stage 01 • Research Grant
              </span>
            </div>
            <h3 className="mt-2.5 text-sm font-semibold leading-snug text-[#F5F7FA]">
              {selectedStartup.grantSource}
            </h3>
          </div>
          <div className="mt-4 pt-3 border-t border-[#232B3E]">
            <div className="text-[11px] text-[#94A3B8]">Est. Grant Backing</div>
            <div className="mt-0.5 font-mono text-lg font-semibold text-[#E6C98F]">
              {formatCurrencyCompact(selectedStartup.estimatedGrantFunding)}
            </div>
          </div>
        </div>

        <StageConnector />

        {/* Stage 2: Vanderbilt Lab / Professor */}
        <div className="flex flex-col justify-between rounded-xl border border-[#CFAE70]/55 bg-gradient-to-b from-[#151B28] to-[#111622] p-4 shadow-[0_0_24px_rgba(207,174,112,0.08)] transition-all">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#CFAE70]">
                <FlaskConical className="h-3.5 w-3.5" />
                Stage 02 • Vanderbilt Lab
              </span>
            </div>
            <h3 className="mt-2.5 text-sm font-semibold leading-snug text-[#F5F7FA]">
              {selectedStartup.labName}
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-[#94A3B8]">
              {selectedStartup.department}
            </p>
          </div>
          <div className="mt-4 pt-3 border-t border-[#232B3E]">
            <div className="text-[11px] text-[#94A3B8]">
              Founding Professor / PI
            </div>
            <div className="mt-0.5 text-sm font-medium text-[#F5F7FA]">
              {selectedStartup.foundingProfessor}
            </div>
          </div>
        </div>

        <StageConnector />

        {/* Stage 3: Patent */}
        <div className="flex flex-col justify-between rounded-xl border border-[#CFAE70]/55 bg-gradient-to-b from-[#151B28] to-[#111622] p-4 shadow-[0_0_24px_rgba(207,174,112,0.08)] transition-all">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#CFAE70]">
                <FileText className="h-3.5 w-3.5" />
                Stage 03 • Patent IP
              </span>
              <span className="rounded bg-[#0B0E14] px-1.5 py-0.5 font-mono text-[10px] text-[#94A3B8] border border-[#232B3E]">
                {formatYearMonth(selectedStartup.patentFilingDate)}
              </span>
            </div>
            <h3 className="mt-2.5 line-clamp-3 text-sm font-semibold leading-snug text-[#F5F7FA]">
              {selectedStartup.patentTitle}
            </h3>
          </div>
          <div className="mt-4 pt-3 border-t border-[#232B3E]">
            <div className="text-[11px] text-[#94A3B8]">Patent / Filing ID</div>
            <div className="mt-0.5 truncate font-mono text-xs font-medium text-[#E6C98F]">
              {selectedStartup.patentNumber}
            </div>
          </div>
        </div>

        <StageConnector label={`${monthsToLaunch} mo`} />

        {/* Stage 4: Startup */}
        <div className="flex flex-col justify-between rounded-xl border border-[#CFAE70] bg-gradient-to-b from-[#CFAE70]/12 via-[#151B28] to-[#111622] p-4 shadow-[0_0_28px_rgba(207,174,112,0.16)] transition-all">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#E6C98F]">
                <Rocket className="h-3.5 w-3.5" />
                Stage 04 • Startup
              </span>
              <span
                className={`inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-medium ${categoryTheme.badgeClass}`}
              >
                {selectedStartup.category}
              </span>
            </div>
            <div className="mt-2.5 flex items-baseline justify-between gap-2">
              <h3 className="text-base font-semibold text-[#F5F7FA]">
                {selectedStartup.name}
              </h3>
              <span className="font-mono text-xs text-[#94A3B8]">
                {formatYearMonth(selectedStartup.launchDate)}
              </span>
            </div>
            <div className="mt-2 flex items-center justify-between text-xs">
              <span className="text-[#94A3B8]">
                {selectedStartup.fundingStage}
              </span>
              <span className="font-mono font-semibold text-[#F5F7FA]">
                {formatCurrencyCompact(selectedStartup.outsideFundingRaised)}
              </span>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-[#CFAE70]/25 flex items-center justify-between gap-2">
            <div>
              <div className="text-[10px] uppercase tracking-wider text-[#94A3B8]">
                Capital ROI
              </div>
              <div className="font-mono text-sm font-semibold text-[#E6C98F]">
                {formatRatio(roi)}
              </div>
            </div>
            <button
              type="button"
              onClick={() => onOpenDetails(selectedStartup.id)}
              className="inline-flex items-center gap-1 rounded-lg border border-[#CFAE70]/60 bg-[#CFAE70]/15 px-3 py-1.5 text-xs font-medium text-[#E6C98F] transition-colors hover:bg-[#CFAE70] hover:text-[#0B0E14] cursor-pointer"
            >
              <span>Dossier</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Subtle footer indicator */}
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#94A3B8]">
        <div className="flex items-center gap-1.5">
          <ArrowRight className="h-3 w-3 text-[#CFAE70]" />
          <span>
            Patent-to-launch velocity:{" "}
            <strong className="font-mono text-[#F5F7FA]">
              {monthsToLaunch} months
            </strong>{" "}
            ({formatYearMonth(selectedStartup.patentFilingDate)} →{" "}
            {formatYearMonth(selectedStartup.launchDate)})
          </span>
        </div>
        <button
          type="button"
          onClick={() => onOpenDetails(selectedStartup.id)}
          className="text-xs font-medium text-[#CFAE70] hover:text-[#E6C98F] underline-offset-4 hover:underline cursor-pointer"
        >
          View full patent &amp; ROI breakdown →
        </button>
      </div>
    </section>
  );
}
