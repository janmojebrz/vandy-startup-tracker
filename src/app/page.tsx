import { Sparkles } from "lucide-react";
import { DashboardClient } from "@/components/DashboardClient";
import { STARTUPS } from "@/data/startups";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#0B0E14] bg-obsidian-grid text-[#F5F7FA]">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-6 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
        {/* Institutional Header */}
        <header className="flex flex-col justify-between gap-4 border-b border-[#232B3E] pb-5 md:flex-row md:items-end">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#CFAE70]/35 bg-[#CFAE70]/10 px-3 py-1 text-[11px] font-medium uppercase tracking-wider text-[#E6C98F]">
              <Sparkles className="h-3 w-3" />
              <span>Vanderbilt University &amp; VUMC Commercialization</span>
            </div>
            <h1 className="mt-3 text-2xl font-semibold tracking-tight text-[#F5F7FA] sm:text-3xl">
              Vanderbilt Startup &amp; Innovation Tracker
            </h1>
            <p className="mt-1 max-w-2xl text-sm text-[#94A3B8]">
              End-to-end commercialization telemetry tracking 2025–2026 spinouts
              from federal and seed research grants through faculty labs and
              patents to venture-backed launches.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 text-xs text-[#94A3B8]">
            <span className="rounded-lg border border-[#232B3E] bg-[#111622] px-3 py-1.5 font-mono">
              Cohort: <strong className="text-[#F5F7FA]">2025–2026</strong>
            </span>
            <span className="rounded-lg border border-[#232B3E] bg-[#111622] px-3 py-1.5 font-mono">
              Spinouts: <strong className="text-[#CFAE70]">{STARTUPS.length}</strong>
            </span>
          </div>
        </header>

        {/* Main Analytical Dashboard */}
        <main>
          <DashboardClient startups={STARTUPS} />
        </main>
      </div>
    </div>
  );
}
