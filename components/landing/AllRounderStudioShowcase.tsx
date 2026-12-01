'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import {
  Bot,
  GitFork,
  Users,
  ShieldCheck,
  Zap,
  ArrowRight,
  Play,
  CheckCircle2,
  Check,
  X,
  RefreshCw,
  ShieldAlert,
  FileText,
  Lock,
  Terminal,
  Clock,
  Database,
  Search,
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';

export type ShowcasePillar =
  | 'agent-studio'
  | 'workflow-studio'
  | 'workforce-swarm'
  | 'approval-firewall';

const PILLAR_KEYS: ShowcasePillar[] = [
  'agent-studio',
  'workflow-studio',
  'workforce-swarm',
  'approval-firewall',
];

export function AllRounderStudioShowcase() {
  const [activePillar, setActivePillar] = useState<ShowcasePillar>('agent-studio');
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  // Timer refs for StrictMode-safe cleanup
  const compileTimersRef = useRef<number[]>([]);
  const ticketTimersRef = useRef<number[]>([]);
  const workflowTimersRef = useRef<number[]>([]);
  const swarmIntervalRef = useRef<number | null>(null);

  const clearCompileTimers = () => {
    compileTimersRef.current.forEach((id) => window.clearTimeout(id));
    compileTimersRef.current = [];
  };

  const clearTicketTimers = () => {
    ticketTimersRef.current.forEach((id) => window.clearTimeout(id));
    ticketTimersRef.current = [];
  };

  const clearWorkflowTimers = () => {
    workflowTimersRef.current.forEach((id) => window.clearTimeout(id));
    workflowTimersRef.current = [];
  };

  const clearSwarmInterval = () => {
    if (swarmIntervalRef.current !== null) {
      window.clearInterval(swarmIntervalRef.current);
      swarmIntervalRef.current = null;
    }
  };

  useEffect(() => {
    return () => {
      clearCompileTimers();
      clearTicketTimers();
      clearWorkflowTimers();
      clearSwarmInterval();
    };
  }, []);

  // ==========================================
  // TAB 1: AGENT STUDIO STATE
  // ==========================================
  const [promptInput, setPromptInput] = useState<string>(
    'Monitor inbound support webhooks, search Knowledge Hub and Notion for policy rules, draft Gmail replies, and pause refunds for approval.'
  );
  const [isGeneratingAgent, setIsGeneratingAgent] = useState<boolean>(false);
  const [compileLines, setCompileLines] = useState<string[]>([
    '0.08s  Parsed intent: Support triage + refund gate',
    '0.19s  Bound Knowledge Hub and Notion policy index (Refund v3.2)',
    '0.31s  Locked Approval Firewall on Gmail sends and mutations > $20',
  ]);
  const [permissions, setPermissions] = useState({
    readDocs: true,
    draftGmail: true,
    directSend: false,
    requireApprovalRefunds: true,
  });
  const [isSimulatingTicket, setIsSimulatingTicket] = useState<boolean>(false);
  const [ticketTraceStep, setTicketTraceStep] = useState<number>(4);

  const runCompileStream = (targetLabel: string) => {
    clearCompileTimers();
    setIsGeneratingAgent(true);
    setCompileLines([]);
    setTicketTraceStep(0);

    compileTimersRef.current.push(
      window.setTimeout(() => {
        setCompileLines([`0.08s  Parsed intent: ${targetLabel}`]);
      }, 120),
      window.setTimeout(() => {
        setCompileLines((prev) => [
          ...prev,
          '0.19s  Bound read-only Knowledge Hub and Notion retrieval',
        ]);
      }, 260),
      window.setTimeout(() => {
        setCompileLines((prev) => [
          ...prev,
          '0.32s  Locked Approval Firewall checkpoint on external mutations',
        ]);
        setIsGeneratingAgent(false);
      }, 420)
    );
  };

  const handleGenerateAgent = () => {
    if (isGeneratingAgent) return;
    const summary = promptInput.toLowerCase().includes('lead')
      ? 'Inbound lead enrichment + Gmail outreach gate'
      : 'Support triage + Gmail and refund firewall';
    runCompileStream(summary);
  };

  const handleSimulateTicket = () => {
    if (isSimulatingTicket) return;
    clearTicketTimers();
    setIsSimulatingTicket(true);
    setTicketTraceStep(1);

    ticketTimersRef.current.push(
      window.setTimeout(() => setTicketTraceStep(2), 450),
      window.setTimeout(() => setTicketTraceStep(3), 900),
      window.setTimeout(() => {
        setTicketTraceStep(4);
        setIsSimulatingTicket(false);
      }, 1350)
    );
  };

  // ==========================================
  // TAB 2: WORKFLOW STUDIO STATE
  // ==========================================
  const [selectedNodeId, setSelectedNodeId] = useState<string>('firewall');
  const [isWorkflowRunning, setIsWorkflowRunning] = useState<boolean>(false);
  const [workflowActiveStep, setWorkflowActiveStep] = useState<number>(3);

  const workflowNodes = [
    {
      id: 'trigger',
      title: 'Webhook trigger',
      subtitle: 'Inbound REST webhook',
      type: 'Event listener',
      icon: Zap,
      schema: '{ email: "sarah@acme.com", company: "Acme Corp", seats: 45 }',
      policy: 'Rate-limited to 1,000 events/min with idempotency deduplication',
      status: 'Active',
    },
    {
      id: 'enrich',
      title: 'Enrichment agent',
      subtitle: 'Perplexity + Notion lookup',
      type: 'Agent node',
      icon: Bot,
      schema: '{ enrichedRevenue: "$18M ARR", employeeCount: 140, workspace: "Notion + Drive" }',
      policy: 'Strict JSON schema verification with cached Knowledge Hub fallback.',
      status: 'Validated',
    },
    {
      id: 'firewall',
      title: 'Approval firewall',
      subtitle: 'Review outbound proposal',
      type: 'Policy gate',
      icon: ShieldCheck,
      schema: '{ action: "DISPATCH_PROPOSAL", contractValue: "$24,000/yr", hash: "sha256:7f83b165" }',
      policy: 'Halts execution until 1 authorized reviewer signs off on payload.',
      status: 'Gate enforced',
    },
    {
      id: 'action',
      title: 'External dispatch',
      subtitle: 'Send Gmail and notify Slack',
      type: 'External mutation',
      icon: CheckCircle2,
      schema: '{ gmailMessageId: "GM-90214", slackStatus: "QUEUED_PENDING_APPROVAL" }',
      policy: 'Server-authenticated REST dispatch with zero client token exposure.',
      status: 'Guaranteed delivery',
    },
  ];

  const handleRunWorkflow = () => {
    if (isWorkflowRunning) return;
    clearWorkflowTimers();
    setIsWorkflowRunning(true);
    setWorkflowActiveStep(1);
    setSelectedNodeId('trigger');

    workflowTimersRef.current.push(
      window.setTimeout(() => {
        setWorkflowActiveStep(2);
        setSelectedNodeId('enrich');
      }, 550),
      window.setTimeout(() => {
        setWorkflowActiveStep(3);
        setSelectedNodeId('firewall');
      }, 1150),
      window.setTimeout(() => {
        setWorkflowActiveStep(4);
        setSelectedNodeId('action');
        setIsWorkflowRunning(false);
      }, 1750)
    );
  };

  // ==========================================
  // TAB 3: WORKFORCE SWARMS STATE
  // ==========================================
  const [isSwarmRunning, setIsSwarmRunning] = useState<boolean>(false);
  const [swarmProgress, setSwarmProgress] = useState({
    researcher: 100,
    analyst: 100,
    drafter: 100,
  });
  const [swarmStage, setSwarmStage] = useState<'idle' | 'running' | 'completed'>('completed');

  const handleDispatchSwarm = () => {
    if (isSwarmRunning) return;
    clearSwarmInterval();
    setIsSwarmRunning(true);
    setSwarmStage('running');
    setSwarmProgress({ researcher: 0, analyst: 0, drafter: 0 });

    swarmIntervalRef.current = window.setInterval(() => {
      setSwarmProgress((prev) => {
        const nextResearcher = Math.min(100, prev.researcher + 25);
        const nextAnalyst = Math.min(100, prev.analyst + 18);
        const nextDrafter = Math.min(100, prev.drafter + 12);

        if (nextResearcher >= 100 && nextAnalyst >= 100 && nextDrafter >= 100) {
          clearSwarmInterval();
          setIsSwarmRunning(false);
          setSwarmStage('completed');
          return { researcher: 100, analyst: 100, drafter: 100 };
        }
        return {
          researcher: nextResearcher,
          analyst: nextAnalyst,
          drafter: nextDrafter,
        };
      });
    }, 100);
  };

  // ==========================================
  // TAB 4: HUMAN APPROVAL FIREWALL STATE
  // ==========================================
  const [approvalDecision, setApprovalDecision] = useState<'pending' | 'approved' | 'rejected'>(
    'pending'
  );
  const [rejectionReason, setRejectionReason] = useState<string>(
    'Revise contract terms to Net 15 before sending.'
  );
  const [isPromptingRejection, setIsPromptingRejection] = useState<boolean>(false);

  const handleTabSelect = (key: ShowcasePillar) => {
    setActivePillar(key);
  };

  const handleTabKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, idx: number) => {
    let nextIdx: number | null = null;
    if (e.key === 'ArrowRight') nextIdx = (idx + 1) % PILLAR_KEYS.length;
    else if (e.key === 'ArrowLeft')
      nextIdx = (idx - 1 + PILLAR_KEYS.length) % PILLAR_KEYS.length;
    else if (e.key === 'Home') nextIdx = 0;
    else if (e.key === 'End') nextIdx = PILLAR_KEYS.length - 1;

    if (nextIdx !== null) {
      e.preventDefault();
      setActivePillar(PILLAR_KEYS[nextIdx]);
      tabRefs.current[nextIdx]?.focus();
    }
  };

  const pillarTabs = [
    { key: 'agent-studio', label: 'Agent studio', icon: Bot },
    { key: 'workflow-studio', label: 'Workflow graph', icon: GitFork },
    { key: 'workforce-swarm', label: 'Workforce swarms', icon: Users },
    { key: 'approval-firewall', label: 'Approval firewall', icon: ShieldCheck },
  ] as const;

  return (
    <div id="studio-demo" className="paper-surface p-4 sm:p-6 min-w-0">
      {/* Top Bar: Quiet segmented navigation + single workspace status text */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-border">
        <div
          role="tablist"
          aria-label="Product studio modules"
          className="flex items-center gap-1.5 p-1 rounded-[10px] bg-surface-inset border border-border overflow-x-auto no-scrollbar"
        >
          {pillarTabs.map((tab, idx) => {
            const TabIcon = tab.icon;
            const active = activePillar === tab.key;
            return (
              <button
                key={tab.key}
                ref={(el) => {
                  tabRefs.current[idx] = el;
                }}
                id={`studio-tab-${tab.key}`}
                type="button"
                role="tab"
                tabIndex={active ? 0 : -1}
                aria-selected={active}
                aria-controls={`studio-panel-${tab.key}`}
                onClick={() => handleTabSelect(tab.key)}
                onKeyDown={(e) => handleTabKeyDown(e, idx)}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-control text-xs sm:text-sm font-medium transition-colors min-h-[44px] whitespace-nowrap select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6A4C75]/45 ${
                  active
                    ? 'bg-surface-white text-ink shadow-clay-button-subtle border border-border-strong'
                    : 'text-ink-muted hover:text-ink border border-transparent'
                }`}
              >
                <TabIcon className="w-4 h-4 shrink-0 text-ink-muted" strokeWidth={1.5} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2.5 text-xs font-mono text-ink-muted shrink-0">
          <span className="inline-block w-2 h-2 rounded-full bg-sage" />
          <span>Interactive product preview</span>
          <span className="text-border-strong">/</span>
          <span className="tabular-nums">4 modules</span>
        </div>
      </div>

      {/* ----------------------------------------------------
          TAB 1: NATURAL LANGUAGE AGENT STUDIO
          ---------------------------------------------------- */}
      {activePillar === 'agent-studio' && (
        <div
          id="studio-panel-agent-studio"
          role="tabpanel"
          aria-labelledby="studio-tab-agent-studio"
          className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
        >
          {/* Left Panel: Configuration & Prompt Builder */}
          <div className="lg:col-span-5 flex flex-col gap-4 min-w-0">
            <div className="p-4 sm:p-5 rounded-panel bg-surface-panel border border-border space-y-3 min-w-0">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-mono font-medium text-ink-muted">
                  Prompt-to-agent compiler
                </span>
                <Badge variant="success">Sandbox default</Badge>
              </div>

              <div>
                <label htmlFor="agent-goal" className="block text-xs font-medium text-ink mb-1.5">
                  Desired workflow outcome
                </label>
                <textarea
                  id="agent-goal"
                  rows={3}
                  value={promptInput}
                  onChange={(e) => setPromptInput(e.target.value)}
                  className="w-full p-3 rounded-control text-base sm:text-sm bg-surface-white border border-border text-ink focus:outline-none focus:border-primary font-sans resize-none"
                  placeholder="Describe what the agent should handle"
                />
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs text-ink-muted">Presets</span>
                <button
                  type="button"
                  disabled={isGeneratingAgent}
                  onClick={() => {
                    setPromptInput(
                      'Monitor inbound support webhooks, search Knowledge Hub and Notion for policy rules, draft Gmail replies, and pause refunds for approval.'
                    );
                    runCompileStream('Support triage + refund gate');
                  }}
                  className="text-xs font-medium px-3 py-2 rounded-[6px] bg-surface-white text-ink-muted hover:text-ink border border-border min-h-[44px] disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6A4C75]/45"
                >
                  Support triage
                </button>
                <button
                  type="button"
                  disabled={isGeneratingAgent}
                  onClick={() => {
                    setPromptInput(
                      'Enrich inbound webhook leads with Perplexity and Notion data, draft Gmail outreach, and hold proposals for human approval.'
                    );
                    runCompileStream('Sales qualifier + Gmail gate');
                  }}
                  className="text-xs font-medium px-3 py-2 rounded-[6px] bg-surface-white text-ink-muted hover:text-ink border border-border min-h-[44px] disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6A4C75]/45"
                >
                  Sales qualifier
                </button>
              </div>
            </div>

            <div className="p-4 sm:p-5 rounded-panel bg-surface-panel border border-border space-y-3 min-w-0">
              <span className="block text-xs font-mono font-medium text-ink-muted">
                Permission boundaries
              </span>

              <div className="space-y-3">
                <label className="flex items-start gap-2.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={permissions.readDocs}
                    onChange={(e) => setPermissions({ ...permissions, readDocs: e.target.checked })}
                    className="mt-0.5 rounded accent-primary"
                  />
                  <div>
                    <span className="text-xs font-medium text-ink block">
                      Read Notion pages and Knowledge Hub documents
                    </span>
                    <span className="text-xs text-ink-muted">
                      Semantic search across refund policies and FAQs
                    </span>
                  </div>
                </label>

                <label className="flex items-start gap-2.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={permissions.draftGmail}
                    onChange={(e) => setPermissions({ ...permissions, draftGmail: e.target.checked })}
                    className="mt-0.5 rounded accent-primary"
                  />
                  <div>
                    <span className="text-xs font-medium text-ink block">
                      Stage draft replies in Gmail and Slack
                    </span>
                    <span className="text-xs text-ink-muted">
                      Replies stay internal until reviewed
                    </span>
                  </div>
                </label>

                <div className="flex items-start gap-2.5">
                  <input
                    type="checkbox"
                    checked={permissions.directSend}
                    disabled
                    aria-label="Direct send without review (blocked by policy)"
                    className="mt-0.5 rounded"
                  />
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-medium text-ink-muted line-through">
                        Direct send without review
                      </span>
                      <span className="text-[11px] font-mono text-[#53395C] font-medium">
                        Blocked
                      </span>
                    </div>
                    <span className="text-xs text-ink-muted">
                      Server blocks unsupervised external sends
                    </span>
                  </div>
                </div>

                <label className="flex items-start gap-2.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={permissions.requireApprovalRefunds}
                    onChange={(e) =>
                      setPermissions({ ...permissions, requireApprovalRefunds: e.target.checked })
                    }
                    className="mt-0.5 rounded accent-primary"
                  />
                  <div>
                    <span className="text-xs font-medium text-ink block">
                      Require firewall approval on refunds
                    </span>
                    <span className="text-xs text-ink-muted">
                      Routes financial credits for 1-click sign-off
                    </span>
                  </div>
                </label>
              </div>

              <div className="pt-2">
                <Button
                  onClick={handleGenerateAgent}
                  isLoading={isGeneratingAgent}
                  size="md"
                  className="w-full min-h-[44px]"
                >
                  {isGeneratingAgent ? 'Compiling agent...' : 'Compile agent spec'}
                </Button>
              </div>
            </div>
          </div>

          {/* Right Panel: Generated Agent & Live Sandbox */}
          <div className="lg:col-span-7 flex flex-col gap-4 min-w-0">
            <div className="p-4 sm:p-5 rounded-panel bg-surface-white border border-border space-y-4 min-w-0">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-border">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-control bg-surface-panel border border-border flex items-center justify-center text-ink-muted shrink-0">
                    <Bot className="w-4 h-4" strokeWidth={1.5} />
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-ink">Customer care sentinel</h4>
                    <span className="text-xs text-ink-muted">Generated spec, Claude 3.5 Sonnet</span>
                  </div>
                </div>
                <Badge variant="success">Safeguarded</Badge>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                <div className="p-3 rounded-control bg-surface-panel border border-border min-w-0">
                  <span className="text-ink-muted block mb-0.5">Trigger event</span>
                  <span className="font-medium text-ink">Inbound webhook</span>
                </div>
                <div className="p-3 rounded-control bg-surface-panel border border-border min-w-0">
                  <span className="text-ink-muted block mb-0.5">Knowledge source</span>
                  <span className="font-medium text-ink">Notion + Files v3.2</span>
                </div>
                <div className="p-3 rounded-control bg-surface-panel border border-border min-w-0">
                  <span className="text-ink-muted block mb-0.5">Mutation policy</span>
                  <span className="font-medium text-primary-deep">Firewall gated</span>
                </div>
              </div>

              {/* Streaming Compiler Stream */}
              {compileLines.length > 0 && (
                <div className="p-3 rounded-[8px] bg-surface-inset border border-border font-mono text-[11px] text-ink-muted space-y-1 tabular-nums">
                  {compileLines.map((line) => (
                    <div key={line} className="flex items-center gap-2 text-ink">
                      <Check className="w-3.5 h-3.5 text-sage-dark shrink-0" strokeWidth={1.5} />
                      <span>{line}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="p-4 sm:p-5 rounded-panel bg-surface-white border border-border space-y-3 min-w-0">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs font-mono font-medium text-ink flex items-center gap-2">
                  <Terminal className="w-4 h-4 text-ink-muted" strokeWidth={1.5} />
                  <span>Execution trace sandbox</span>
                </span>
                <Button
                  onClick={handleSimulateTicket}
                  disabled={isSimulatingTicket}
                  size="sm"
                  variant="secondary"
                  className="min-h-[44px]"
                >
                  <Play className="w-4 h-4 text-ink-muted" strokeWidth={1.5} />
                  <span>{isSimulatingTicket ? 'Running trace...' : 'Run sample ticket #4492'}</span>
                </Button>
              </div>

              <div className="space-y-2 p-3.5 rounded-control bg-surface-inset border border-border font-mono text-xs tabular-nums">
                <div className={`flex items-center gap-2 ${ticketTraceStep >= 1 ? 'text-ink' : 'text-ink-muted'}`}>
                  {ticketTraceStep >= 1 ? (
                    <Check className="w-4 h-4 text-sage-dark shrink-0" strokeWidth={1.5} />
                  ) : (
                    <Clock className="w-4 h-4 shrink-0" strokeWidth={1.5} />
                  )}
                  <span>0.1s  Inbound webhook: Ticket #8921 (Order #4492, $49.00)</span>
                </div>

                <div className={`flex items-center gap-2 ${ticketTraceStep >= 2 ? 'text-ink' : 'text-ink-muted'}`}>
                  {ticketTraceStep >= 2 ? (
                    <Check className="w-4 h-4 text-sage-dark shrink-0" strokeWidth={1.5} />
                  ) : (
                    <Clock className="w-4 h-4 shrink-0" strokeWidth={1.5} />
                  )}
                  <span>0.4s  Knowledge match: Refund Policy Section 4.2 (96% score)</span>
                </div>

                <div className={`flex items-center gap-2 ${ticketTraceStep >= 3 ? 'text-ink' : 'text-ink-muted'}`}>
                  {ticketTraceStep >= 3 ? (
                    <Check className="w-4 h-4 text-sage-dark shrink-0" strokeWidth={1.5} />
                  ) : (
                    <Clock className="w-4 h-4 shrink-0" strokeWidth={1.5} />
                  )}
                  <span>0.9s  Response drafted: Staged $49.00 credit memo and Gmail reply</span>
                </div>

                <div
                  className={`flex items-center gap-2 ${
                    ticketTraceStep >= 4 ? 'text-primary-deep font-medium' : 'text-ink-muted'
                  }`}
                >
                  {ticketTraceStep >= 4 ? (
                    <ShieldAlert className="w-4 h-4 text-primary shrink-0" strokeWidth={1.5} />
                  ) : (
                    <Clock className="w-4 h-4 shrink-0" strokeWidth={1.5} />
                  )}
                  <span>1.4s  Policy gate: Refund &gt; $20 held at Approval Firewall</span>
                </div>
              </div>

              {ticketTraceStep >= 4 && (
                <div className="p-4 rounded-control bg-primary-light border border-[#6A4C75]/25 space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-medium text-primary-deep flex items-center gap-2">
                      <Lock className="w-4 h-4" strokeWidth={1.5} />
                      <span>Staged draft awaiting human sign-off</span>
                    </span>
                    <Badge variant="default">Pending approval</Badge>
                  </div>
                  <p className="text-xs text-ink leading-relaxed bg-surface-white p-3 rounded-control border border-border">
                    Hello Alex, in accordance with Section 4 of our policy, we have staged a $49.00 refund credit for order #4492. This request is awaiting manager authorization.
                  </p>
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-mono text-ink-muted">Target: Ticket #8921</span>
                    <button
                      type="button"
                      onClick={() => setActivePillar('approval-firewall')}
                      className="text-primary-deep font-medium hover:underline flex items-center gap-1 min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6A4C75]/45 rounded-[6px] px-2"
                    >
                      <span>Open in Approval firewall</span>
                      <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ----------------------------------------------------
          TAB 2: COMPOSABLE WORKFLOW STUDIO
          ---------------------------------------------------- */}
      {activePillar === 'workflow-studio' && (
        <div
          id="studio-panel-workflow-studio"
          role="tabpanel"
          aria-labelledby="studio-tab-workflow-studio"
          className="mt-6 flex flex-col gap-5"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-panel bg-surface-panel border border-border">
            <div>
              <span className="text-xs font-mono font-medium text-ink-muted block">
                Composable workflow graph
              </span>
              <p className="text-xs sm:text-sm text-ink mt-0.5">
                Select any step to inspect its validated schema and firewall rules
              </p>
            </div>
            <Button
              onClick={handleRunWorkflow}
              isLoading={isWorkflowRunning}
              size="md"
              className="min-h-[44px]"
            >
              <Play className="w-4 h-4" strokeWidth={1.5} />
              <span>{isWorkflowRunning ? 'Running pipeline...' : 'Run workflow simulation'}</span>
            </Button>
          </div>

          <div className="p-4 rounded-panel bg-surface-white border border-border space-y-2.5">
            <div className="flex items-center justify-between text-xs font-mono tabular-nums">
              <span className="text-ink">Webhook / Agent / Firewall / Dispatch</span>
              <span className="text-ink-muted">
                {isWorkflowRunning ? `Step ${workflowActiveStep} of 4` : 'Ready'}
              </span>
            </div>
            <div className="w-full h-1.5 rounded-full bg-surface-inset overflow-hidden">
              <div
                className="h-full bg-primary transition-[width] duration-300 ease-out"
                style={{
                  width: isWorkflowRunning
                    ? `${(workflowActiveStep / 4) * 100}%`
                    : selectedNodeId === 'trigger'
                    ? '25%'
                    : selectedNodeId === 'enrich'
                    ? '50%'
                    : selectedNodeId === 'firewall'
                    ? '75%'
                    : '100%',
                }}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
            {workflowNodes.map((node, index) => {
              const NodeIcon = node.icon;
              const isSelected = selectedNodeId === node.id;
              const isActiveInSimulation = workflowActiveStep === index + 1;

              return (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => setSelectedNodeId(node.id)}
                  className={`text-left p-4 rounded-panel transition-colors min-h-[128px] min-w-0 flex flex-col justify-between border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6A4C75]/45 ${
                    isSelected
                      ? 'bg-surface-white border-primary'
                      : isActiveInSimulation
                      ? 'bg-surface-panel border-border-strong'
                      : 'bg-surface-white border-border hover:border-border-strong'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-[11px] font-mono text-ink-muted tabular-nums">
                        0{index + 1}
                      </span>
                      <NodeIcon
                        className={`w-4 h-4 ${isSelected ? 'text-primary' : 'text-ink-muted'}`}
                        strokeWidth={1.5}
                      />
                    </div>
                    <div className="text-sm font-medium text-ink">{node.title}</div>
                    <div className="text-xs text-ink-muted mt-0.5">{node.subtitle}</div>
                  </div>

                  <div className="mt-3 pt-2.5 border-t border-border flex items-center justify-between text-[11px] font-mono">
                    <span className="text-sage-dark">{node.status}</span>
                    <span className="text-ink-muted">Inspect</span>
                  </div>
                </button>
              );
            })}
          </div>

          {(() => {
            const activeNode =
              workflowNodes.find((n) => n.id === selectedNodeId) || workflowNodes[0];
            return (
              <div className="p-4 sm:p-5 rounded-panel bg-surface-panel border border-border space-y-4 min-w-0">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="text-xs font-mono text-ink-muted">Inspector</span>
                    <span className="text-sm font-medium text-ink">{activeNode.title}</span>
                    <Badge variant="outline">{activeNode.type}</Badge>
                  </div>
                  <Badge variant="success">Type-safe schema</Badge>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                  <div className="min-w-0">
                    <span className="text-xs font-mono text-ink-muted block mb-1.5">
                      Validated payload schema
                    </span>
                    <pre className="p-3 rounded-control bg-surface-white border border-border font-mono text-xs text-ink overflow-x-auto">
                      {activeNode.schema}
                    </pre>
                  </div>
                  <div className="min-w-0">
                    <span className="text-xs font-mono text-ink-muted block mb-1.5">
                      Runtime governance policy
                    </span>
                    <div className="p-3 rounded-control bg-surface-white border border-border text-ink leading-relaxed">
                      <p className="text-xs text-ink">{activeNode.policy}</p>
                      <div className="mt-2 flex items-center gap-1.5 text-xs text-sage-dark font-mono">
                        <CheckCircle2 className="w-4 h-4 shrink-0" strokeWidth={1.5} />
                        <span>Idempotency key verified</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })()}
        </div>
      )}

      {/* ----------------------------------------------------
          TAB 3: MULTI-AGENT WORKFORCE SWARMS
          ---------------------------------------------------- */}
      {activePillar === 'workforce-swarm' && (
        <div
          id="studio-panel-workforce-swarm"
          role="tabpanel"
          aria-labelledby="studio-tab-workforce-swarm"
          className="mt-6 flex flex-col gap-5"
        >
          <div className="p-4 sm:p-5 rounded-panel bg-surface-panel border border-border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2.5 mb-1">
                <Badge variant="default">Coordinator</Badge>
                <span className="text-xs font-mono text-sage-dark tabular-nums">
                  Cycle monitor: 0 loops
                </span>
              </div>
              <h4 className="text-sm sm:text-base font-medium text-ink">
                Competitive research swarm
              </h4>
              <p className="text-xs text-ink-muted mt-0.5">
                Delegates parallel research across 3 specialist agents and consolidates verified citations.
              </p>
            </div>
            <Button
              onClick={handleDispatchSwarm}
              isLoading={isSwarmRunning}
              size="md"
              className="min-h-[44px] shrink-0"
            >
              <Users className="w-4 h-4" strokeWidth={1.5} />
              <span>{isSwarmRunning ? 'Running swarm...' : 'Dispatch swarm'}</span>
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              {
                name: 'Intelligence harvester',
                desc: 'Tracks competitor changelogs and public docs via Perplexity',
                progress: swarmProgress.researcher,
                icon: Search,
                barColor: 'bg-primary',
              },
              {
                name: 'Quantitative analyst',
                desc: 'Normalizes pricing tiers and contract limits in Drive sheets',
                progress: swarmProgress.analyst,
                icon: Database,
                barColor: 'bg-sage-deep',
              },
              {
                name: 'Executive drafter',
                desc: 'Compiles brief in Notion with verified source citations',
                progress: swarmProgress.drafter,
                icon: FileText,
                barColor: 'bg-ink',
              },
            ].map((worker) => {
              const WorkerIcon = worker.icon;
              return (
                <div
                  key={worker.name}
                  className="p-4 rounded-panel bg-surface-white border border-border space-y-3 min-w-0"
                >
                  <div className="flex items-center justify-between">
                    <WorkerIcon className="w-4 h-4 text-ink-muted" strokeWidth={1.5} />
                    <span className="text-xs font-mono font-medium text-ink tabular-nums">
                      {worker.progress}%
                    </span>
                  </div>
                  <div>
                    <h5 className="text-sm font-medium text-ink">{worker.name}</h5>
                    <p className="text-xs text-ink-muted mt-0.5">{worker.desc}</p>
                  </div>
                  <div className="w-full bg-surface-inset rounded-full h-1.5 overflow-hidden">
                    <div
                      className={`${worker.barColor} h-1.5 rounded-full transition-[width] duration-200`}
                      style={{ width: `${worker.progress}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          {swarmStage === 'completed' && (
            <div className="p-4 sm:p-5 rounded-panel bg-surface-white border border-border space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-border">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-sage-dark" strokeWidth={1.5} />
                  <span className="text-sm font-medium text-ink">
                    Executive brief synthesized across 3 workers
                  </span>
                </div>
                <span className="text-xs font-mono text-ink-muted tabular-nums">
                  14 citations verified
                </span>
              </div>
              <div className="p-3.5 rounded-control bg-surface-panel text-xs leading-relaxed space-y-1.5">
                <p className="font-mono font-medium text-ink">Summary: Market risk patterns</p>
                <p className="text-ink-muted">
                  Enterprise buyers delay rollout primarily due to unverified database writes and unsupervised external emails.
                </p>
                <p className="font-medium text-sage-dark">
                  Server-enforced approval gates remove unsupervised external mutations.
                </p>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ----------------------------------------------------
          TAB 4: HUMAN APPROVAL FIREWALL
          ---------------------------------------------------- */}
      {activePillar === 'approval-firewall' && (
        <div
          id="studio-panel-approval-firewall"
          role="tabpanel"
          aria-labelledby="studio-tab-approval-firewall"
          className="mt-6"
        >
          <div className="p-5 sm:p-6 rounded-panel bg-surface-panel border border-border-strong space-y-5 min-w-0">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-border">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-control bg-primary-light border border-[#6A4C75]/25 flex items-center justify-center text-primary shrink-0">
                  <ShieldCheck className="w-4 h-4" strokeWidth={1.5} />
                </div>
                <div>
                  <span className="text-xs font-mono font-medium text-primary-deep block">
                    Human approval firewall / Mutation intercepted
                  </span>
                  <span className="text-xs text-ink-muted">Server boundary policy active</span>
                </div>
              </div>
              <Badge variant="default">Awaiting sign-off</Badge>
            </div>

            <div className="space-y-2">
              <div className="text-xs font-mono text-ink-muted">Intended action</div>
              <h4 className="text-base sm:text-lg font-medium text-ink leading-snug">
                Send enterprise proposal and SOW to Acme Corp ($24,000/yr)
              </h4>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-mono text-ink-muted tabular-nums">
                <span>Record: OPP-90214</span>
                <span>Digest: sha256:7f83b165</span>
                <span className="text-primary-deep font-medium">High financial impact</span>
              </div>
            </div>

            <div className="p-4 rounded-control bg-surface-white border border-border space-y-2 text-xs font-mono">
              <div className="flex items-center justify-between py-1 border-b border-border gap-2">
                <span className="text-ink-muted">Recipient</span>
                <span className="text-ink font-medium truncate">sarah.chen@acmecorp.com</span>
              </div>
              <div className="flex items-center justify-between py-1 border-b border-border gap-2">
                <span className="text-ink-muted">Channel</span>
                <span className="text-ink font-medium truncate">Gmail + Slack notification</span>
              </div>
              <div className="flex items-center justify-between py-1 border-b border-border gap-2">
                <span className="text-ink-muted">Attachment</span>
                <span className="text-primary-deep font-medium truncate">
                  Google Drive: Acme_Corp_SOW.pdf (142 KB)
                </span>
              </div>
              <div className="flex items-center justify-between py-1 gap-2">
                <span className="text-ink-muted">Checkpoint ID</span>
                <span className="text-sage-dark font-medium">#TX-89211</span>
              </div>
            </div>

            {approvalDecision === 'pending' && (
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-end gap-3 pt-3 border-t border-border">
                <Button
                  type="button"
                  onClick={() => setIsPromptingRejection(true)}
                  variant="outline"
                  size="lg"
                  className="min-h-[44px]"
                >
                  Request revision
                </Button>
                <Button
                  onClick={() => setApprovalDecision('approved')}
                  size="lg"
                  className="min-h-[44px]"
                >
                  <Check className="w-4 h-4" strokeWidth={1.5} />
                  <span>Approve and dispatch</span>
                </Button>
              </div>
            )}

            {isPromptingRejection && approvalDecision === 'pending' && (
              <div className="p-4 rounded-control bg-surface-white border border-border space-y-3">
                <label
                  htmlFor="studio-revision-input"
                  className="block text-xs font-medium text-ink"
                >
                  Revision instruction for agent
                </label>
                <input
                  id="studio-revision-input"
                  type="text"
                  value={rejectionReason}
                  onChange={(e) => setRejectionReason(e.target.value)}
                  className="w-full p-2.5 rounded-control text-base sm:text-sm bg-surface-inset border border-border text-ink focus:outline-none focus:border-primary"
                />
                <div className="flex items-center justify-end gap-2">
                  <Button
                    type="button"
                    onClick={() => setIsPromptingRejection(false)}
                    variant="ghost"
                    size="sm"
                    className="min-h-[44px]"
                  >
                    Cancel
                  </Button>
                  <Button
                    onClick={() => {
                      setApprovalDecision('rejected');
                      setIsPromptingRejection(false);
                    }}
                    variant="danger"
                    size="sm"
                    className="min-h-[44px]"
                  >
                    Block action
                  </Button>
                </div>
              </div>
            )}

            {approvalDecision === 'approved' && (
              <div className="p-4 rounded-control bg-sage-light border border-sage-border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <Check className="w-4 h-4 text-sage-dark shrink-0" strokeWidth={1.5} />
                  <div>
                    <div className="text-sm font-medium text-sage-dark">
                      Action approved and dispatched
                    </div>
                    <div className="text-xs text-ink">
                      Committed via Gmail API under audit log #TX-89211
                    </div>
                  </div>
                </div>
                <Button
                  onClick={() => setApprovalDecision('pending')}
                  size="sm"
                  variant="outline"
                  className="min-h-[44px] shrink-0"
                >
                  <RefreshCw className="w-4 h-4" strokeWidth={1.5} />
                  <span>Reset</span>
                </Button>
              </div>
            )}

            {approvalDecision === 'rejected' && (
              <div className="p-4 rounded-control bg-primary-light border border-[#6A4C75]/25 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <X className="w-4 h-4 text-primary-deep shrink-0" strokeWidth={1.5} />
                  <div>
                    <div className="text-sm font-medium text-primary-deep">
                      Action blocked at firewall
                    </div>
                    <div className="text-xs text-ink">
                      Returned with note: &ldquo;{rejectionReason}&rdquo;
                    </div>
                  </div>
                </div>
                <Button
                  onClick={() => setApprovalDecision('pending')}
                  size="sm"
                  variant="outline"
                  className="min-h-[44px] shrink-0"
                >
                  <RefreshCw className="w-4 h-4" strokeWidth={1.5} />
                  <span>Reset</span>
                </Button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Bottom Studio Footer Line */}
      <div className="mt-6 pt-4 border-t border-border flex flex-wrap items-center justify-between gap-3 text-xs text-ink-muted">
        <span>Every external mutation passes through inspectable server boundaries</span>
        <Link
          href="/dashboard"
          className="text-primary-deep font-medium hover:underline flex items-center gap-1 min-h-[44px]"
        >
          <span>Open full workspace</span>
          <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
        </Link>
      </div>
    </div>
  );
}
