"use client";

import { useMemo, useState } from "react";
import type { Startup } from "@/data/startups";
import { PipelineFlowDiagram } from "./PipelineFlowDiagram";
import { StartupDetailModal } from "./StartupDetailModal";
import { StartupTable } from "./StartupTable";
import { SummaryCards } from "./SummaryCards";

interface DashboardClientProps {
  startups: Startup[];
}

export function DashboardClient({ startups }: DashboardClientProps) {
  const [selectedStartupId, setSelectedStartupId] = useState<string>(
    startups[0]?.id ?? ""
  );
  const [modalStartupId, setModalStartupId] = useState<string | null>(null);

  const selectedStartup = useMemo(
    () =>
      startups.find((s) => s.id === selectedStartupId) ??
      startups[0] ??
      null,
    [startups, selectedStartupId]
  );

  const modalStartup = useMemo(
    () =>
      modalStartupId
        ? startups.find((s) => s.id === modalStartupId) ?? null
        : null,
    [startups, modalStartupId]
  );

  return (
    <div className="space-y-6">
      <SummaryCards startups={startups} />

      {selectedStartup && (
        <PipelineFlowDiagram
          startups={startups}
          selectedStartup={selectedStartup}
          onSelectStartup={setSelectedStartupId}
          onOpenDetails={setModalStartupId}
        />
      )}

      <StartupTable
        startups={startups}
        selectedStartupId={selectedStartup?.id ?? ""}
        onSelectStartup={setSelectedStartupId}
        onOpenDetails={setModalStartupId}
      />

      <StartupDetailModal
        startup={modalStartup}
        onClose={() => setModalStartupId(null)}
      />
    </div>
  );
}
