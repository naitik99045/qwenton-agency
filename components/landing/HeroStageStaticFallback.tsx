'use client';

import React from 'react';
import { ShieldAlert } from 'lucide-react';
import { COCKPIT_SCENARIOS, type CockpitScenarioId } from './cockpit-data';

export function HeroStageStaticFallback({
  scenarioId = 'proposal',
}: {
  scenarioId?: CockpitScenarioId;
}) {
  const scenario = COCKPIT_SCENARIOS[scenarioId] || COCKPIT_SCENARIOS.proposal;
  return (
    <div className="w-full min-w-0 rounded-[16px] bg-surface-white border border-border-strong shadow-clay-card overflow-hidden flex flex-col">
      <div className="px-4 py-3 bg-surface-white border-b border-border flex items-center justify-between gap-2">
        <span className="text-xs font-mono font-medium text-ink-muted truncate">
          {scenario.breadcrumb}
        </span>
        <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-surface-inset text-ink-muted shrink-0">
          Workflow preview
        </span>
      </div>

      <div className="p-4 sm:p-6 bg-[#16382C] text-[#FCFDFA] flex flex-col justify-between min-h-[360px] sm:min-h-[400px]">
        <div className="p-4 rounded-[12px] bg-[#1D4536] border border-[#6A4C75] space-y-3 min-w-0">
          <div className="flex items-center gap-2 text-[#F2EDF5] text-xs font-mono font-medium">
            <ShieldAlert className="w-4 h-4 shrink-0 text-[#DFD4E3]" strokeWidth={1.5} />
            <span>{scenario.interceptLabel}</span>
          </div>
          <pre className="p-3 rounded-[8px] bg-[#16382C] border border-[#2E5D4C] text-xs font-mono text-[#E9EEEB] overflow-x-auto leading-relaxed">
{JSON.stringify(scenario.interceptPayload, null, 2)}
          </pre>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 text-xs font-mono mt-4">
          {scenario.stages.map((stage) => (
            <div
              key={stage.id}
              className={`p-3 rounded-[8px] border min-w-0 ${
                stage.isGate
                  ? 'bg-[#53395C]/45 border-[#9D7AA8]/50'
                  : 'bg-[#1D4536] border-[#2E5D4C]'
              }`}
            >
              <div className="flex items-center justify-between text-[#D4E2DC] mb-1">
                <span>{stage.code}</span>
                <span>{stage.latency}</span>
              </div>
              <div className="text-[#FCFDFA] font-medium truncate">{stage.name}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="p-4 bg-surface-inset border-t border-border flex items-center justify-between text-xs font-mono text-ink-muted">
        <span>Stage 04: Approval Firewall interception</span>
        <span>Awaiting human decision</span>
      </div>
    </div>
  );
}
