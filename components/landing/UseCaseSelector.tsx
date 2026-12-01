'use client';

import React, { useRef, useState } from 'react';
import Link from 'next/link';
import {
  Check,
  ArrowRight,
  LifeBuoy,
  TrendingUp,
  CreditCard,
  Database,
  Clock,
} from 'lucide-react';

type UseCaseKey = 'support' | 'sales' | 'finance' | 'data';
const USE_CASE_KEYS: UseCaseKey[] = ['support', 'sales', 'finance', 'data'];

export function UseCaseSelector() {
  const [activeTab, setActiveTab] = useState<UseCaseKey>('support');
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const useCases = {
    support: {
      id: 'support',
      label: 'Support triage',
      domainHint: 'Customer Support',
      icon: LifeBuoy,
      copy: 'Triage support tickets, search approved knowledge, draft replies, and hold refunds for human approval.',
      ctaText: 'Try support workflow',
      trace: [
        {
          step: '01',
          title: 'Inbound ticket #8921',
          detail: 'Customer billing discrepancy received via webhook',
          status: 'Automated',
        },
        {
          step: '02',
          title: 'Knowledge search',
          detail: 'Refund policy section 4.2 retrieved from Knowledge Hub',
          status: 'Automated',
        },
        {
          step: '03',
          title: 'Draft reply and credit',
          detail: 'Staged $49.00 credit memo and Gmail customer draft',
          status: 'Automated',
        },
        {
          step: '04',
          title: 'Approval Firewall gate',
          detail: 'Refund credit and external email paused for manager sign-off',
          status: 'Review required',
          isGate: true,
        },
        {
          step: '05',
          title: 'Dispatched after sign-off',
          detail: 'Credit webhook executed and customer email sent via Gmail',
          status: 'Approved',
        },
      ],
      payload: { ticket: '8921', refundAmount: '$49.00', approvalRequired: true },
    },
    sales: {
      id: 'sales',
      label: 'Sales follow-up',
      domainHint: 'Sales Operations',
      icon: TrendingUp,
      copy: 'Enrich inbound leads, update CRM records, draft outreach, and pause external sends until approval.',
      ctaText: 'Inspect sales workflow',
      trace: [
        {
          step: '01',
          title: 'Inbound lead received',
          detail: 's.chen@acme.com captured from inbound form webhook',
          status: 'Automated',
        },
        {
          step: '02',
          title: 'Research and enrichment',
          detail: 'Perplexity web research and Notion account notes synthesized',
          status: 'Automated',
        },
        {
          step: '03',
          title: 'Draft SOW proposal',
          detail: 'Enterprise proposal ($24,000/yr) prepared from Drive template',
          status: 'Automated',
        },
        {
          step: '04',
          title: 'Approval Firewall gate',
          detail: 'Outbound email and CRM write paused for sales lead sign-off',
          status: 'Review required',
          isGate: true,
        },
        {
          step: '05',
          title: 'Dispatched after sign-off',
          detail: 'Proposal delivered via Gmail and synced to CRM webhook',
          status: 'Approved',
        },
      ],
      payload: { lead: 's.chen@acme.com', contractValue: '$24,000', approvalRequired: true },
    },
    finance: {
      id: 'finance',
      label: 'Finance approvals',
      domainHint: 'Internal Ops & Finance',
      icon: CreditCard,
      copy: 'Review invoices, detect exceptions, prepare payment actions, and require sign-off before money moves.',
      ctaText: 'Test finance approval',
      trace: [
        {
          step: '01',
          title: 'Invoice PDF uploaded',
          detail: 'Vendor invoice #INV-204 extracted in Knowledge Hub',
          status: 'Automated',
        },
        {
          step: '02',
          title: 'Line-item calculation',
          detail: 'Totals verified against Google Sheets purchase ledger',
          status: 'Automated',
        },
        {
          step: '03',
          title: 'Exception detected',
          detail: 'Amount exceeds approved budget line by $420.00',
          status: 'Automated',
        },
        {
          step: '04',
          title: 'Approval Firewall gate',
          detail: 'Payment API mutation held for finance lead authorization',
          status: 'Review required',
          isGate: true,
        },
        {
          step: '05',
          title: 'Dispatched after sign-off',
          detail: 'Approved payout posted and audit log signed in Slack',
          status: 'Approved',
        },
      ],
      payload: { invoice: 'INV-204', variance: '+$420.00', approvalRequired: true },
    },
    data: {
      id: 'data',
      label: 'Data operations',
      domainHint: 'Research & Reporting',
      icon: Database,
      copy: 'Run data workflows, validate transformations, and pause destructive database mutations before execution.',
      ctaText: 'Explore data workflow',
      trace: [
        {
          step: '01',
          title: 'Scheduled report trigger',
          detail: 'Routine pulls weekly analytics and competitor metrics',
          status: 'Automated',
        },
        {
          step: '02',
          title: 'Schema validation',
          detail: 'Payload validated against typed Zod data contract',
          status: 'Automated',
        },
        {
          step: '03',
          title: 'Mutation staged',
          detail: 'MCP / REST database update constructed with row summary',
          status: 'Automated',
        },
        {
          step: '04',
          title: 'Approval Firewall gate',
          detail: 'Schema or table mutation paused for engineering review',
          status: 'Review required',
          isGate: true,
        },
        {
          step: '05',
          title: 'Dispatched after sign-off',
          detail: 'Verified update committed and Notion brief archived',
          status: 'Approved',
        },
      ],
      payload: { table: 'customer_billing', mutationType: 'ALTER_TABLE', approvalRequired: true },
    },
  };

  const handleTabKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, idx: number) => {
    let nextIdx: number | null = null;
    if (e.key === 'ArrowRight') nextIdx = (idx + 1) % USE_CASE_KEYS.length;
    else if (e.key === 'ArrowLeft')
      nextIdx = (idx - 1 + USE_CASE_KEYS.length) % USE_CASE_KEYS.length;
    else if (e.key === 'Home') nextIdx = 0;
    else if (e.key === 'End') nextIdx = USE_CASE_KEYS.length - 1;

    if (nextIdx !== null) {
      e.preventDefault();
      setActiveTab(USE_CASE_KEYS[nextIdx]);
      tabRefs.current[nextIdx]?.focus();
    }
  };

  const current = useCases[activeTab];

  return (
    <section className="w-full py-16 sm:py-20 bg-canvas">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-[6px] bg-surface-inset border border-border text-xs font-mono text-ink-muted">
            <span className="w-2 h-2 rounded-full bg-[#6A4C75]" aria-hidden="true" />
            <span>Interactive use cases</span>
          </div>
          <h2 className="font-display font-medium text-2xl sm:text-3xl lg:text-4xl text-ink tracking-tight">
            What are you trying to automate?
          </h2>
          <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
            Select an operational workflow to inspect how Qwenton pairs autonomous execution with human sign-off.
          </p>
        </div>

        {/* 4 Tabs */}
        <div
          role="tablist"
          aria-label="Operational automation use cases"
          className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-8"
        >
          {USE_CASE_KEYS.map((key, idx) => {
            const item = useCases[key];
            const Icon = item.icon;
            const isSelected = activeTab === key;
            return (
              <button
                key={key}
                ref={(el) => {
                  tabRefs.current[idx] = el;
                }}
                id={`usecase-tab-${key}`}
                type="button"
                role="tab"
                tabIndex={isSelected ? 0 : -1}
                aria-selected={isSelected}
                aria-controls={`usecase-panel-${key}`}
                onClick={() => setActiveTab(key)}
                onKeyDown={(e) => handleTabKeyDown(e, idx)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-[8px] text-xs sm:text-sm font-medium transition-colors min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6A4C75]/45 ${
                  isSelected
                    ? 'bg-[#6A4C75] text-[#FCFDFA] shadow-clay-button'
                    : 'bg-surface-white text-ink border border-border-strong hover:bg-surface-panel'
                }`}
              >
                <Icon
                  className={`w-4 h-4 ${isSelected ? 'text-[#FCFDFA]' : 'text-ink-muted'}`}
                  strokeWidth={1.5}
                />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>

        {/* Dynamic Content Panel */}
        <div
          id={`usecase-panel-${current.id}`}
          role="tabpanel"
          aria-labelledby={`usecase-tab-${current.id}`}
          className="p-6 sm:p-8 rounded-[16px] bg-surface-white border border-border shadow-clay-card grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
        >
          {/* Left Column: Context Copy + CTA */}
          <div className="lg:col-span-5 space-y-5 min-w-0">
            <div className="space-y-2">
              <span className="text-xs font-mono text-[#53395C] font-medium">
                {current.domainHint}
              </span>
              <h3 className="font-display font-medium text-xl sm:text-2xl text-ink">
                {current.label}
              </h3>
              <p className="text-sm text-ink-muted leading-relaxed">
                {current.copy}
              </p>
            </div>

            <div className="p-4 rounded-[10px] bg-surface-inset border border-border space-y-2 text-xs font-mono min-w-0">
              <span className="text-ink-muted block">Intercepted payload preview</span>
              <pre className="text-ink font-mono text-xs overflow-x-auto leading-relaxed">
{JSON.stringify(current.payload, null, 2)}
              </pre>
            </div>

            <Link
              href="/signup"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-[8px] bg-[#16382C] text-[#FCFDFA] hover:bg-[#2A7258] text-xs sm:text-sm font-medium transition-colors shadow-clay-button min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6A4C75]/45"
            >
              <span>{current.ctaText}</span>
              <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
            </Link>
          </div>

          {/* Right Column: Execution Trace Timeline */}
          <div className="lg:col-span-7 space-y-2.5 min-w-0">
            <div className="flex items-center justify-between pb-2 border-b border-border text-xs font-mono text-ink-muted">
              <span>Step-by-step execution trace</span>
              <span>Approval checkpoint active</span>
            </div>

            <div className="space-y-2">
              {current.trace.map((step) => (
                <div
                  key={step.step}
                  className={`p-3.5 rounded-[10px] border flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                    step.isGate
                      ? 'bg-[#F2EDF5] border-[#DFD4E3]'
                      : 'bg-surface-white border-border'
                  }`}
                >
                  <div className="space-y-1 min-w-0">
                    <div className="flex items-center gap-2 text-xs font-mono">
                      <span className={step.isGate ? 'text-[#53395C] font-medium' : 'text-ink-muted'}>
                        {step.step}
                      </span>
                      <span className="font-medium text-ink truncate">{step.title}</span>
                    </div>
                    <p className="text-xs text-ink-muted">
                      {step.detail}
                    </p>
                  </div>
                  <span
                    className={`shrink-0 self-start sm:self-center inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[6px] text-[11px] font-mono font-medium border ${
                      step.isGate
                        ? 'bg-surface-white text-[#53395C] border-[#DFD4E3]'
                        : step.status === 'Approved'
                        ? 'bg-sage-light text-sage-dark border-sage-border'
                        : 'bg-surface-inset text-ink-muted border-border'
                    }`}
                  >
                    {step.isGate ? (
                      <Clock className="w-3.5 h-3.5 text-[#6A4C75]" strokeWidth={1.5} />
                    ) : (
                      <Check className="w-3.5 h-3.5 text-[#2A7258]" strokeWidth={2} />
                    )}
                    <span>{step.status}</span>
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
