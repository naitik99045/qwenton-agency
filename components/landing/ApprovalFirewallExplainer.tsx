'use client';

import React from 'react';
import {
  ShieldCheck,
  Lock,
  Clock,
  CheckCircle2,
  ShieldAlert,
  ArrowRightCircle,
  GitCommit,
  FileText,
  Send,
  Database,
  CreditCard,
  RefreshCw,
} from 'lucide-react';

export function ApprovalFirewallExplainer() {
  const threeSteps = [
    {
      num: '01',
      title: 'Agent prepares the action',
      desc: 'Evaluates context, queries approved knowledge stores, and constructs the proposed tool payload.',
      icon: FileText,
    },
    {
      num: '02',
      title: 'Qwenton intercepts at the server boundary',
      desc: 'Protected operations halt at the runtime gateway before reaching external email, API, or database endpoints.',
      icon: Lock,
    },
    {
      num: '03',
      title: 'An authorized human approves, edits, or rejects',
      desc: 'The staged payload and digest remain paused until an authorized reviewer signs off or cancels.',
      icon: ShieldCheck,
    },
  ];

  const examples = [
    {
      operation: 'Customer email',
      system: 'Gmail API',
      status: 'Review required',
      statusType: 'review',
      icon: Send,
      reason: 'Outbound customer emails hold at the server firewall until approved',
      digest: 'sha256:7f83b165',
    },
    {
      operation: 'CRM record update',
      system: 'Notion / REST webhook',
      status: 'Automated',
      statusType: 'automated',
      icon: RefreshCw,
      reason: 'Read lookups and internal draft records execute within scoped policy rules',
      digest: 'sha256:3a19e402',
    },
    {
      operation: 'Refund or payment',
      system: 'Billing webhook',
      status: 'Approved',
      statusType: 'approved',
      icon: CreditCard,
      reason: 'Staged $49.00 refund credit authorized by support manager in inbox',
      digest: 'sha256:4c12a890',
    },
    {
      operation: 'Database mutation',
      system: 'MCP database tool',
      status: 'Blocked',
      statusType: 'blocked',
      icon: Database,
      reason: 'Destructive schema mutation rejected by operator and blocked from execution',
      digest: 'sha256:9e04d712',
    },
    {
      operation: 'External API request',
      system: 'Slack / Telegram dispatch',
      status: 'Executed',
      statusType: 'executed',
      icon: ArrowRightCircle,
      reason: 'Human-signed notification payload dispatched and logged to audit trail',
      digest: 'sha256:b201f844',
    },
  ];

  const renderStatusBadge = (type: string) => {
    switch (type) {
      case 'automated':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[6px] text-xs font-mono bg-[#16382C] text-[#D4E2DC] border border-[#2E5D4C]">
            <GitCommit className="w-3.5 h-3.5 text-[#D4E2DC]" strokeWidth={1.5} />
            <span>Automated</span>
          </span>
        );
      case 'review':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[6px] text-xs font-mono bg-[#6A4C75] text-[#FCFDFA] border border-[#DFD4E3]/60 font-medium">
            <Clock className="w-3.5 h-3.5 text-[#FCFDFA]" strokeWidth={1.5} />
            <span>Review required</span>
          </span>
        );
      case 'blocked':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[6px] text-xs font-mono bg-[#53395C] text-[#FCFDFA] border border-[#DFD4E3]/50 font-medium">
            <ShieldAlert className="w-3.5 h-3.5 text-[#FCFDFA]" strokeWidth={1.5} />
            <span>Blocked</span>
          </span>
        );
      case 'approved':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[6px] text-xs font-mono bg-[#2A7258] text-[#FCFDFA] border border-[#597B6E] font-medium">
            <CheckCircle2 className="w-3.5 h-3.5 text-[#FCFDFA]" strokeWidth={2} />
            <span>Approved</span>
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[6px] text-xs font-mono bg-[#E6F1EC] text-[#1A4738] border border-[#2A7258] font-medium">
            <ArrowRightCircle className="w-3.5 h-3.5 text-[#1A4738]" strokeWidth={1.5} />
            <span>Executed</span>
          </span>
        );
    }
  };

  return (
    <section id="firewall" className="w-full py-16 sm:py-24 bg-[#16382C] text-[#FCFDFA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-[6px] bg-[#1D4536] border border-[#2E5D4C] text-xs font-mono text-[#D4E2DC]">
            <span className="w-2 h-2 rounded-full bg-[#9D7AA8]" aria-hidden="true" />
            <span>Server-side governance</span>
          </div>
          <h2 className="font-display font-medium text-2xl sm:text-3xl lg:text-4xl text-[#FCFDFA] tracking-tight">
            Autonomy without uncontrolled side effects
          </h2>
          <p className="text-sm sm:text-base text-[#D4E2DC] leading-relaxed">
            The Approval Firewall is an authoritative boundary in the server runtime that intercepts sensitive operations until an authorized human approves or rejects them.
          </p>
        </div>

        {/* 3 Architecture Steps */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-14">
          {threeSteps.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.num}
                className="p-6 rounded-[12px] bg-[#1D4536] border border-[#2E5D4C] space-y-3 flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-[#E6DCEF] font-medium">
                      Step {step.num}
                    </span>
                    <Icon className="w-4 h-4 text-[#D4E2DC]" strokeWidth={1.5} />
                  </div>
                  <h3 className="font-display font-medium text-lg text-[#FCFDFA]">
                    {step.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#D4E2DC] leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* 5 Mutation Examples Table */}
        <div className="rounded-[16px] bg-[#1D4536] border border-[#2E5D4C] overflow-hidden shadow-clay-card">
          <div className="px-5 py-4 border-b border-[#2E5D4C] flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-mono text-[#D4E2DC]">
              Server-enforced mutation policies across common operations
            </span>
            <span className="text-[11px] font-mono px-2.5 py-0.5 rounded bg-[#16382C] border border-[#2E5D4C] text-[#E6DCEF]">
              5 distinct firewall states
            </span>
          </div>

          <div className="divide-y divide-[#2E5D4C]">
            {examples.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.operation}
                  className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-[#16382C]/60 transition-colors"
                >
                  <div className="flex items-start sm:items-center gap-3.5 min-w-0">
                    <div className="p-2 rounded-[8px] bg-[#16382C] border border-[#2E5D4C] text-[#E6F1EC] shrink-0">
                      <Icon className="w-4 h-4" strokeWidth={1.5} />
                    </div>
                    <div className="space-y-0.5 min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-sm font-medium text-[#FCFDFA]">
                          {item.operation}
                        </span>
                        <span className="text-xs font-mono text-[#B9CFC5]">
                          via {item.system}
                        </span>
                      </div>
                      <p className="text-xs text-[#D4E2DC] leading-relaxed">
                        {item.reason}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0">
                    <span className="text-[11px] font-mono text-[#B9CFC5]">
                      {item.digest}
                    </span>
                    {renderStatusBadge(item.statusType)}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
