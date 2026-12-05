"use client";

import { useEffect } from "react";
import {
  ArrowRight,
  ExternalLink,
  FileText,
  FlaskConical,
  Landmark,
  TrendingUp,
  X,
} from "lucide-react";
import type { Startup } from "@/data/startups";
import {
  calculateCapitalReturnRatio,
  calculateMonthsToLaunch,
  formatCurrencyCompact,
  formatRatio,
} from "@/lib/metrics";
import { CATEGORY_THEMES, formatYearMonth } from "./categoryTheme";

interface StartupDetailModalProps {
  startup: Startup | null;
  onClose: () => void;
}

export function StartupDetailModal({
  startup,
  onClose,
}: StartupDetailModalProps) {
  useEffect(() => {
    if (!startup) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [startup, onClose]);

  if (!startup) return null;

  const theme = CATEGORY_THEMES[startup.category];
  const roi = calculateCapitalReturnRatio(startup);
  const monthsToLaunch = calculateMonthsToLaunch(
    startup.patentFilingDate,
    startup.launchDate
  );

  // Proportional bar calculation for Grant vs Outside Funding
  const totalCombined =
    startup.estimatedGrantFunding + startup.outsideFundingRaised;
  const grantWidthPct =
    totalCombined > 0
      ? Math.max(6, (startup.estimatedGrantFunding / totalCombined) * 100)
      : 50;
  const outsideWidthPct = 100 - grantWidthPct;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="startup-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#232B3E] bg-[#111622] p-6 shadow-[0_24px_80px_rgba(0,0,0,0.75)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header */}
        <div className="flex items-start justify-between gap-4 border-b border-[#232B3E] pb-4">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${theme.badgeClass}`}
              >
                {startup.category}
              </span>
              <span className="rounded-full border border-[#232B3E] bg-[#151B28] px-2.5 py-0.5 font-mono text-xs text-[#94A3B8]">
                {startup.fundingStage}
              </span>
              <span className="rounded-full border border-[#CFAE70]/40 bg-[#CFAE70]/10 px-2.5 py-0.5 font-mono text-xs font-semibold text-[#E6C98F]">
                Launched {formatYearMonth(startup.launchDate)}
              </span>
            </div>
            <h2
              id="startup-modal-title"
              className="mt-2.5 text-2xl font-semibold tracking-tight text-[#F5F7FA]"
            >
              {startup.name}
            </h2>
            <p className="mt-0.5 text-xs text-[#94A3B8]">
              {startup.department} • {startup.labName}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close startup details"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#232B3E] bg-[#151B28] text-[#94A3B8] transition-colors hover:border-[#CFAE70]/50 hover:text-[#F5F7FA] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Summary & Highlights */}
        <div className="mt-5 space-y-4">
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#94A3B8]">
              Venture Overview
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-[#F5F7FA]/90">
              {startup.summary}
            </p>
          </div>

          {startup.highlights.length > 0 && (
            <div className="rounded-xl border border-[#232B3E] bg-[#151B28]/70 p-4">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#CFAE70]">
                Key Milestones &amp; Commercialization Highlights
              </h3>
              <ul className="mt-2.5 space-y-1.5">
                {startup.highlights.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2 text-sm text-[#F5F7FA]/90"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#CFAE70]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Research Origin & Patent Info Grid */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-[#232B3E] bg-[#151B28] p-4">
              <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#CFAE70]">
                <Landmark className="h-3.5 w-3.5" />
                <span>Grant &amp; Faculty Origin</span>
              </div>
              <dl className="mt-3 space-y-2 text-xs">
                <div>
                  <dt className="text-[#94A3B8]">Grant Source</dt>
                  <dd className="mt-0.5 font-medium text-[#F5F7FA]">
                    {startup.grantSource}
                  </dd>
                </div>
                <div>
                  <dt className="text-[#94A3B8]">Founding Professor / PI</dt>
                  <dd className="mt-0.5 font-medium text-[#F5F7FA]">
                    {startup.foundingProfessor}
                  </dd>
                </div>
                <div>
                  <dt className="text-[#94A3B8]">Vanderbilt Lab</dt>
                  <dd className="mt-0.5 text-[#F5F7FA]/90">
                    {startup.labName}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="rounded-xl border border-[#232B3E] bg-[#151B28] p-4">
              <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#CFAE70]">
                <FileText className="h-3.5 w-3.5" />
                <span>Patent &amp; Timeline</span>
              </div>
              <dl className="mt-3 space-y-2 text-xs">
                <div>
                  <dt className="text-[#94A3B8]">Patent Title</dt>
                  <dd className="mt-0.5 font-medium leading-snug text-[#F5F7FA]">
                    {startup.patentTitle}
                  </dd>
                </div>
                <div>
                  <dt className="text-[#94A3B8]">Patent Number</dt>
                  <dd className="mt-0.5 font-mono text-[#E6C98F]">
                    {startup.patentNumber}
                  </dd>
                </div>
                <div className="pt-1">
                  <div className="flex items-center justify-between rounded-lg border border-[#232B3E] bg-[#0B0E14] px-2.5 py-2">
                    <span className="font-mono text-[11px] text-[#94A3B8]">
                      {formatYearMonth(startup.patentFilingDate)}
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-[#CFAE70]">
                      <ArrowRight className="h-3 w-3" />
                      {monthsToLaunch} mo
                      <ArrowRight className="h-3 w-3" />
                    </span>
                    <span className="font-mono text-[11px] text-[#F5F7FA]">
                      {formatYearMonth(startup.launchDate)}
                    </span>
                  </div>
                </div>
              </dl>
            </div>
          </div>

          {/* ROI Breakdown Card */}
          <div className="rounded-xl border border-[#CFAE70]/40 bg-[#CFAE70]/[0.06] p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#E6C98F]">
                <TrendingUp className="h-3.5 w-3.5" />
                <span>Capital Return Ratio Breakdown</span>
              </div>
              <span className="font-mono text-xl font-semibold text-[#E6C98F]">
                {formatRatio(roi)}
              </span>
            </div>

            <div className="mt-3 grid grid-cols-2 gap-3 text-xs">
              <div className="rounded-lg border border-[#232B3E] bg-[#0B0E14]/80 p-3">
                <div className="flex items-center gap-1.5 text-[#94A3B8]">
                  <FlaskConical className="h-3.5 w-3.5" />
                  <span>Est. Grant Funding</span>
                </div>
                <div className="mt-1 font-mono text-base font-semibold text-[#F5F7FA]">
                  {formatCurrencyCompact(startup.estimatedGrantFunding)}
                </div>
              </div>
              <div className="rounded-lg border border-[#CFAE70]/35 bg-[#0B0E14]/80 p-3">
                <div className="text-[#94A3B8]">Outside Capital Raised</div>
                <div className="mt-1 font-mono text-base font-semibold text-[#E6C98F]">
                  {formatCurrencyCompact(startup.outsideFundingRaised)}
                </div>
              </div>
            </div>

            <div className="mt-3">
              <div className="flex h-2.5 w-full overflow-hidden rounded-full bg-[#0B0E14]">
                <div
                  style={{ width: `${grantWidthPct}%` }}
                  className="bg-[#64748B]"
                  title={`Estimated Grant: ${formatCurrencyCompact(startup.estimatedGrantFunding)}`}
                />
                <div
                  style={{ width: `${outsideWidthPct}%` }}
                  className="bg-[#CFAE70]"
                  title={`Outside Funding: ${formatCurrencyCompact(startup.outsideFundingRaised)}`}
                />
              </div>
              <div className="mt-1.5 flex items-center justify-between text-[11px] text-[#94A3B8]">
                <span>Grant Input</span>
                <span>Outside Venture / Commercial Capital</span>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-6 flex items-center justify-between border-t border-[#232B3E] pt-4">
          {startup.website ? (
            <a
              href={startup.website}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#CFAE70] hover:text-[#E6C98F]"
            >
              <span>Visit Startup Website</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          ) : (
            <span className="text-xs text-[#94A3B8]">
              Vanderbilt Center for Technology Transfer &amp; Commercialization
            </span>
          )}
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-[#232B3E] bg-[#151B28] px-4 py-1.5 text-xs font-medium text-[#F5F7FA] transition-colors hover:border-[#CFAE70]/50 hover:text-[#E6C98F] cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
