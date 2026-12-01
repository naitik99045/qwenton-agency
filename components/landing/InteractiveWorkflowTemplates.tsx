'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Play,
  Check,
  ShieldCheck,
  XCircle,
  RotateCcw,
  Terminal,
} from 'lucide-react';

type TemplateCategory = 'All' | 'Sales' | 'Support' | 'Finance' | 'Data';

interface WorkflowStepSpec {
  code: string;
  name: string;
  connector: string;
  detail: string;
  isGate?: boolean;
}

interface WorkflowTemplateSpec {
  id: string;
  categoryKey: Exclude<TemplateCategory, 'All'>;
  category: string;
  title: string;
  summary: string;
  trigger: string;
  steps: WorkflowStepSpec[];
  samplePayload: Record<string, unknown>;
}

export function InteractiveWorkflowTemplates() {
  const [selectedCategory, setSelectedCategory] = useState<TemplateCategory>('All');
  const [activeTemplateId, setActiveTemplateId] = useState<string>('lead-enrichment');
  const [selectedStepIdx, setSelectedStepIdx] = useState<number>(3);
  const [simulating, setSimulating] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [gateDecision, setGateDecision] = useState<'pending' | 'approved' | 'rejected'>('pending');

  const simTimersRef = useRef<number[]>([]);

  const clearSimTimers = () => {
    simTimersRef.current.forEach((id) => window.clearTimeout(id));
    simTimersRef.current = [];
  };

  useEffect(() => {
    return () => clearSimTimers();
  }, []);

  const templates: WorkflowTemplateSpec[] = [
    {
      id: 'lead-enrichment',
      categoryKey: 'Sales',
      category: 'Sales operations',
      title: 'Inbound Lead Qualification & CRM Sync',
      summary:
        'Captures inbound form webhooks, runs Perplexity research and Notion context lookup, drafts an enterprise proposal, and pauses before Gmail or CRM dispatch.',
      trigger: 'Webhook: Inbound lead submission',
      steps: [
        {
          code: '01',
          name: 'Trigger receipt',
          connector: 'Inbound REST webhook',
          detail: 'Inbound payload validated against Zod lead schema',
        },
        {
          code: '02',
          name: 'Research enrichment',
          connector: 'Perplexity Sonar + Notion',
          detail: 'Firmographics evaluated: ARR $18M, 45 seats',
        },
        {
          code: '03',
          name: 'Proposal synthesis',
          connector: 'Google Drive + Gmail draft',
          detail: 'Staged enterprise SOW contract ($24,000/yr)',
        },
        {
          code: '04',
          name: 'Firewall gate',
          connector: 'Server Approval Firewall',
          detail: 'Action SEND_PROPOSAL held for sales lead sign-off',
          isGate: true,
        },
        {
          code: '05',
          name: 'External commit',
          connector: 'Gmail + CRM REST webhook',
          detail: 'Proposal sent and opportunity record synchronized',
        },
      ],
      samplePayload: {
        source: 'webhook_enterprise_lead',
        contact: 's.chen@acme.com',
        dealSize: '$24,000/yr',
        approvalPolicy: 'REQUIRE_ON_EXTERNAL_SEND',
      },
    },
    {
      id: 'support-triage',
      categoryKey: 'Support',
      category: 'Customer support',
      title: 'Support Triage & Refund Verification',
      summary:
        'Ingests support tickets via webhook, retrieves approved policy rules from Knowledge Hub, drafts Gmail replies, and holds customer refund requests.',
      trigger: 'Webhook: New support ticket',
      steps: [
        {
          code: '01',
          name: 'Ticket ingress',
          connector: 'Support webhook',
          detail: 'Order #ORD-4492 billing discrepancy ticket received',
        },
        {
          code: '02',
          name: 'Knowledge search',
          connector: 'Knowledge Hub search',
          detail: 'Matched Section 4.2 Refund Eligibility policy (96%)',
        },
        {
          code: '03',
          name: 'Draft credit memo',
          connector: 'Billing REST + Gmail draft',
          detail: 'Staged $49.00 credit memo and customer response',
        },
        {
          code: '04',
          name: 'Firewall gate',
          connector: 'Server Approval Firewall',
          detail: 'Refund over $20 threshold held for support manager',
          isGate: true,
        },
        {
          code: '05',
          name: 'External commit',
          connector: 'Billing webhook + Gmail',
          detail: 'Credit memo issued and customer reply dispatched',
        },
      ],
      samplePayload: {
        ticketId: '8921',
        customer: 'alex@northstar.io',
        requestedRefund: '$49.00',
        approvalPolicy: 'REQUIRE_REFUND_OVER_20',
      },
    },
    {
      id: 'invoice-audit',
      categoryKey: 'Finance',
      category: 'Finance operations',
      title: 'Accounts Payable Invoice Audit',
      summary:
        'Extracts line items from uploaded PDF invoices, cross-checks Google Sheets purchase orders, flags budget variances, and pauses payout webhooks.',
      trigger: 'File upload: Invoice PDF',
      steps: [
        {
          code: '01',
          name: 'Document extraction',
          connector: 'Files & Knowledge Hub',
          detail: 'Vendor invoice #INV-204 parsed into structured JSON',
        },
        {
          code: '02',
          name: 'Ledger matching',
          connector: 'Google Drive & Sheets',
          detail: 'Line items compared against approved PO #4912',
        },
        {
          code: '03',
          name: 'Variance check',
          connector: 'Calculator tool',
          detail: 'Discrepancy detected: $420.00 over baseline budget',
        },
        {
          code: '04',
          name: 'Firewall gate',
          connector: 'Server Approval Firewall',
          detail: 'Payment batch paused for finance lead sign-off',
          isGate: true,
        },
        {
          code: '05',
          name: 'External commit',
          connector: 'Payout webhook + Slack',
          detail: 'Approved invoice batch released and logged in Slack',
        },
      ],
      samplePayload: {
        invoiceNumber: 'INV-204',
        vendor: 'CloudNet Inc',
        amountDue: '$8,420.00',
        approvalPolicy: 'REQUIRE_ON_VARIANCE_DETECTED',
      },
    },
    {
      id: 'data-sync',
      categoryKey: 'Data',
      category: 'Data operations',
      title: 'Database Transformation & Sync Pipeline',
      summary:
        'Receives change events via webhook, validates payload schemas, prepares SQL or MCP mutations, and requires DBA review before execution.',
      trigger: 'Event: Change data webhook',
      steps: [
        {
          code: '01',
          name: 'Change capture',
          connector: 'Inbound CDC webhook',
          detail: '1,420 billing records received from replica stream',
        },
        {
          code: '02',
          name: 'Schema validation',
          connector: 'Typed Zod validator',
          detail: 'Currency standardized to USD; zero null keys detected',
        },
        {
          code: '03',
          name: 'Mutation staging',
          connector: 'MCP database tool',
          detail: 'Partition table alter statement generated in dry run',
        },
        {
          code: '04',
          name: 'Firewall gate',
          connector: 'Server Approval Firewall',
          detail: 'Destructive DDL mutation paused for lead DBA review',
          isGate: true,
        },
        {
          code: '05',
          name: 'External commit',
          connector: 'MCP / REST endpoint',
          detail: 'Warehouse schema updated with SHA-256 checksum',
        },
      ],
      samplePayload: {
        sourceTable: 'customer_billing',
        event: 'BATCH_SCHEMA_MIGRATION',
        rowCount: 1420,
        approvalPolicy: 'REQUIRE_ON_DDL_MUTATION',
      },
    },
  ];

  const categories: TemplateCategory[] = ['All', 'Sales', 'Support', 'Finance', 'Data'];
  const visibleTemplates =
    selectedCategory === 'All'
      ? templates
      : templates.filter((t) => t.categoryKey === selectedCategory);

  const current =
    templates.find((t) => t.id === activeTemplateId) || visibleTemplates[0] || templates[0];
  const inspectedStep = current.steps[selectedStepIdx] || current.steps[3];

  const handleCategoryChange = (cat: TemplateCategory) => {
    clearSimTimers();
    setSimulating(false);
    setSelectedCategory(cat);
    const nextList =
      cat === 'All' ? templates : templates.filter((t) => t.categoryKey === cat);
    if (nextList.length > 0 && !nextList.some((t) => t.id === activeTemplateId)) {
      setActiveTemplateId(nextList[0].id);
      setCurrentStep(0);
      setGateDecision('pending');
      setSelectedStepIdx(3);
    }
  };

  const handleSelectTemplate = (id: string) => {
    clearSimTimers();
    setSimulating(false);
    setActiveTemplateId(id);
    setCurrentStep(0);
    setGateDecision('pending');
    setSelectedStepIdx(3);
  };

  const handleRunSimulation = () => {
    if (simulating) return;
    clearSimTimers();
    setSimulating(true);
    setCurrentStep(1);
    setSelectedStepIdx(0);
    setGateDecision('pending');

    simTimersRef.current.push(
      window.setTimeout(() => {
        setCurrentStep(2);
        setSelectedStepIdx(1);
      }, 400),
      window.setTimeout(() => {
        setCurrentStep(3);
        setSelectedStepIdx(2);
      }, 800),
      window.setTimeout(() => {
        setCurrentStep(4);
        setSelectedStepIdx(3);
        setSimulating(false);
      }, 1200)
    );
  };

  const handleApproveGate = () => {
    clearSimTimers();
    setSimulating(false);
    setGateDecision('approved');
    setCurrentStep(5);
    setSelectedStepIdx(4);
  };

  const handleRejectGate = () => {
    clearSimTimers();
    setSimulating(false);
    setGateDecision('rejected');
    setCurrentStep(4);
    setSelectedStepIdx(3);
  };

  const handleReset = () => {
    clearSimTimers();
    setSimulating(false);
    setCurrentStep(0);
    setGateDecision('pending');
    setSelectedStepIdx(3);
  };

  return (
    <section id="workflows" className="w-full py-16 sm:py-24 bg-canvas border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-[6px] bg-surface-inset border border-border text-xs font-mono text-ink-muted">
            <span className="w-2 h-2 rounded-full bg-[#6A4C75]" aria-hidden="true" />
            <span>Workflow blueprints</span>
          </div>
          <h2 className="font-display font-medium text-2xl sm:text-3xl lg:text-4xl text-ink tracking-tight">
            Pre-built workflow blueprints ready for immediate deployment
          </h2>
          <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
            Filter operational templates by department, inspect each pipeline step, and test Approval Firewall interception live.
          </p>
        </div>

        {/* Filterable Category Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-6">
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => handleCategoryChange(cat)}
                className={`px-3.5 py-2 rounded-[8px] text-xs font-medium transition-colors min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6A4C75]/45 ${
                  active
                    ? 'bg-[#6A4C75] text-[#FCFDFA] shadow-clay-button'
                    : 'bg-surface-white border border-border-strong text-ink hover:bg-surface-panel'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Filtered Template Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-8">
          {visibleTemplates.map((tpl) => {
            const isSelected = current.id === tpl.id;
            return (
              <button
                key={tpl.id}
                type="button"
                onClick={() => handleSelectTemplate(tpl.id)}
                className={`p-4 rounded-[12px] text-left border transition-colors min-h-[76px] min-w-0 flex flex-col justify-between focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6A4C75]/45 ${
                  isSelected
                    ? 'bg-[#F2EDF5] border-[#6A4C75] shadow-clay-button-subtle'
                    : 'bg-surface-white border-border hover:border-border-strong'
                }`}
              >
                <span
                  className={`text-[11px] font-mono ${
                    isSelected ? 'text-[#53395C] font-medium' : 'text-ink-muted'
                  }`}
                >
                  {tpl.category}
                </span>
                <span className="text-xs sm:text-sm font-medium text-ink mt-1 leading-snug">
                  {tpl.title}
                </span>
              </button>
            );
          })}
        </div>

        {/* Interactive Playable Blueprint Runner */}
        <div className="p-6 sm:p-8 rounded-[16px] bg-surface-white border border-border shadow-clay-card grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Template Summary + Payload Inspector */}
          <div className="lg:col-span-5 space-y-5 min-w-0">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-mono text-[#53395C] font-medium">
                  {current.category}
                </span>
                <span className="text-[11px] font-mono text-ink-muted">
                  Trigger: {current.trigger}
                </span>
              </div>
              <h3 className="font-display font-medium text-xl text-ink">
                {current.title}
              </h3>
              <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
                {current.summary}
              </p>
            </div>

            <div className="p-4 rounded-[10px] bg-surface-inset border border-border space-y-2 min-w-0">
              <span className="text-[11px] font-mono text-ink-muted block">
                Staged blueprint payload
              </span>
              <pre className="text-xs font-mono text-ink overflow-x-auto leading-relaxed">
{JSON.stringify(current.samplePayload, null, 2)}
              </pre>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={handleRunSimulation}
                disabled={simulating}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-[8px] bg-[#16382C] text-[#FCFDFA] hover:bg-[#2A7258] text-xs sm:text-sm font-medium transition-colors shadow-clay-button min-h-[44px] disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6A4C75]/45"
              >
                <Play className="w-4 h-4" strokeWidth={1.5} />
                <span>{simulating ? 'Simulating run...' : 'Run sample trace'}</span>
              </button>
              <Link
                href="/signup"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-[8px] border border-border-strong bg-surface-white hover:bg-surface-panel text-xs sm:text-sm font-medium text-ink transition-colors min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6A4C75]/45"
              >
                <span>Deploy blueprint</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
              </Link>
            </div>
          </div>

          {/* Right Column: 5 Pipeline Steps + Step Inspector */}
          <div className="lg:col-span-7 space-y-4 min-w-0">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-border text-xs font-mono text-ink-muted">
              <span>Pipeline execution steps (click any step to inspect)</span>
              <span>
                {currentStep === 0
                  ? 'Ready to test'
                  : gateDecision === 'rejected'
                  ? 'Rejected at firewall'
                  : currentStep === 4 && gateDecision === 'pending'
                  ? 'Paused at firewall checkpoint'
                  : currentStep === 5
                  ? 'Completed after sign-off'
                  : 'Running'}
              </span>
            </div>

            <div className="space-y-2.5">
              {current.steps.map((st, idx) => {
                const stepNum = idx + 1;
                const isReached = currentStep >= stepNum;
                const isInspected = selectedStepIdx === idx;
                const showDecisionButtons =
                  st.isGate && currentStep === 4 && gateDecision === 'pending';

                return (
                  <div
                    key={st.code}
                    className={`p-3.5 rounded-[10px] border flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-colors ${
                      st.isGate && isReached && gateDecision === 'pending'
                        ? 'bg-[#F2EDF5] border-[#6A4C75]'
                        : isInspected
                        ? 'bg-surface-panel border-border-strong'
                        : isReached
                        ? 'bg-surface-white border-border-strong'
                        : 'bg-surface-inset border-border'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setSelectedStepIdx(idx)}
                      className="text-left space-y-0.5 min-w-0 flex-1 min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6A4C75]/45 rounded-[6px]"
                    >
                      <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
                        <span className={isReached ? 'text-[#53395C] font-medium' : 'text-ink-muted'}>
                          Step {st.code}
                        </span>
                        <span className="font-medium text-ink">{st.name}</span>
                        <span className="text-[11px] px-1.5 py-0.5 rounded bg-surface-white border border-border text-ink-muted">
                          {st.connector}
                        </span>
                      </div>
                      <p className="text-xs text-ink-muted">
                        {st.detail}
                      </p>
                    </button>

                    <div className="shrink-0 flex flex-wrap items-center gap-2">
                      {showDecisionButtons ? (
                        <>
                          <button
                            type="button"
                            onClick={handleRejectGate}
                            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-[6px] border border-border-strong bg-surface-white text-ink hover:bg-surface-panel text-xs font-medium transition-colors min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6A4C75]/45"
                          >
                            <XCircle className="w-3.5 h-3.5 text-[#6A4C75]" strokeWidth={1.5} />
                            <span>Reject</span>
                          </button>
                          <button
                            type="button"
                            onClick={handleApproveGate}
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[6px] bg-[#6A4C75] text-[#FCFDFA] hover:bg-[#53395C] text-xs font-medium transition-colors shadow-clay-button-subtle min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6A4C75]/45"
                          >
                            <ShieldCheck className="w-3.5 h-3.5" strokeWidth={1.5} />
                            <span>Approve mutation</span>
                          </button>
                        </>
                      ) : st.isGate && gateDecision === 'rejected' ? (
                        <button
                          type="button"
                          onClick={handleReset}
                          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-[6px] border border-border-strong bg-surface-white text-ink hover:bg-surface-panel text-xs font-mono min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6A4C75]/45"
                        >
                          <RotateCcw className="w-3.5 h-3.5" strokeWidth={1.5} />
                          <span>Blocked / Reset</span>
                        </button>
                      ) : isReached ? (
                        <span className="inline-flex items-center gap-1 text-[11px] font-mono text-[#1A4738]">
                          <Check className="w-3.5 h-3.5 text-[#2A7258]" strokeWidth={2} />
                          <span>Complete</span>
                        </span>
                      ) : (
                        <span className="text-[11px] font-mono text-ink-muted">
                          Pending
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Step Inspector Panel */}
            <div className="p-4 rounded-[10px] bg-surface-inset border border-border space-y-1.5 text-xs font-mono min-w-0">
              <div className="flex flex-wrap items-center justify-between gap-2 text-ink-muted">
                <span className="flex items-center gap-1.5 text-ink font-medium">
                  <Terminal className="w-3.5 h-3.5 text-[#6A4C75] shrink-0" strokeWidth={1.5} />
                  <span>
                    Step {inspectedStep.code} inspector: {inspectedStep.name}
                  </span>
                </span>
                <span>{inspectedStep.connector}</span>
              </div>
              <p className="text-ink-muted leading-relaxed">{inspectedStep.detail}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
