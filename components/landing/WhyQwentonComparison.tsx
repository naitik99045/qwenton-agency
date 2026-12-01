'use client';

import React from 'react';
import { ShieldCheck } from 'lucide-react';

export function WhyQwentonComparison() {
  const comparisonRows = [
    {
      criterion: 'Workflow design',
      traditional: 'Rigid if/then rule trees and manual handoffs with high maintenance overhead',
      genericAi: 'Freeform text prompts with unpredictable tool calls',
      qwenton: 'Natural-language agent building + visual node orchestration',
    },
    {
      criterion: 'Handling ambiguity',
      traditional: 'Brittle; fails whenever document or request formats vary',
      genericAi: 'Flexible reasoning, but prone to unintended side effects',
      qwenton: 'LLM reasoning constrained by typed schemas and bounded step limits',
    },
    {
      criterion: 'Permissions model',
      traditional: 'Broad service API keys with unrestricted write access',
      genericAi: 'Unclear action boundaries across external tools',
      qwenton: 'Action-level capabilities (Read, Draft, Write, Send, Delete)',
    },
    {
      criterion: 'Safety in testing',
      traditional: 'Requires separate mock servers or manual spreadsheet checks',
      genericAi: 'Executes directly against live external APIs by default',
      qwenton: 'Isolated dry-run sandbox before live production runs',
    },
    {
      criterion: 'Sensitive mutations',
      traditional: 'Often execute automatically without contextual verification',
      genericAi: 'Risk of unreviewed emails, payments, or database changes',
      qwenton: 'Server-enforced Approval Firewall pauses sensitive mutations',
    },
    {
      criterion: 'Traceability and audit',
      traditional: 'Fragmented server logs with minimal step context',
      genericAi: 'Opaque chat histories that are hard to audit',
      qwenton: 'Inspectable RunEvent traces and audit logs for every step',
    },
    {
      criterion: 'Human control',
      traditional: 'Manual recovery after an error has already propagated',
      genericAi: 'Minimal oversight once autonomous runs begin',
      qwenton: 'One-click approve or reject via Web Inbox, Slack, or Telegram',
    },
  ];

  return (
    <section className="w-full py-16 sm:py-24 bg-surface-white border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-[6px] bg-surface-inset border border-border text-xs font-mono text-ink-muted">
            <span className="w-2 h-2 rounded-full bg-[#6A4C75]" aria-hidden="true" />
            <span>Architectural comparison</span>
          </div>
          <h2 className="font-display font-medium text-2xl sm:text-3xl lg:text-4xl text-ink tracking-tight">
            Why teams choose governed automation
          </h2>
          <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
            Comparing manual operations and rigid scripts, uncontrolled AI agents, and Qwenton governed workflows.
          </p>
        </div>

        {/* 3-Column Comparison Table Container */}
        <div className="rounded-[16px] bg-surface-white border border-border shadow-clay-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-border bg-surface-inset">
                  <th scope="col" className="p-4 sm:p-5 font-mono font-medium text-ink-muted w-1/4">
                    Operational criteria
                  </th>
                  <th scope="col" className="p-4 sm:p-5 font-medium text-ink-muted w-1/4">
                    Manual operations &amp; rigid rules
                  </th>
                  <th scope="col" className="p-4 sm:p-5 font-medium text-ink-muted w-1/4">
                    Uncontrolled AI agents
                  </th>
                  <th
                    scope="col"
                    className="p-4 sm:p-5 font-medium text-[#53395C] bg-[#F2EDF5] w-1/4 border-l border-[#DFD4E3]"
                  >
                    <div className="flex items-center gap-1.5">
                      <ShieldCheck className="w-4 h-4 text-[#6A4C75] shrink-0" strokeWidth={1.5} />
                      <span>Qwenton Governed Agents</span>
                    </div>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {comparisonRows.map((row) => (
                  <tr key={row.criterion} className="hover:bg-[#E9EEEB]/50 transition-colors">
                    <td className="p-4 sm:p-5 font-medium text-ink align-top">
                      {row.criterion}
                    </td>
                    <td className="p-4 sm:p-5 text-ink-muted leading-relaxed align-top">
                      {row.traditional}
                    </td>
                    <td className="p-4 sm:p-5 text-ink-muted leading-relaxed align-top">
                      {row.genericAi}
                    </td>
                    <td className="p-4 sm:p-5 text-ink font-medium leading-relaxed align-top bg-[#F2EDF5]/45 border-l border-[#DFD4E3]">
                      {row.qwenton}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
