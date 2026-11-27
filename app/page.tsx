'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  Bot,
  GitFork,
  Users,
  ShieldCheck,
  ArrowRight,
  Play,
  Check,
  ChevronDown,
  ChevronUp,
  Menu,
  X,
  Lock,
  Server,
  Search,
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { BootPreloader3D } from '@/components/landing/BootPreloader3D';
import { RevealSection } from '@/components/landing/RevealSection';
import { CommandPalette } from '@/components/landing/CommandPalette';
import {
  HeroProductCockpit3D,
  COCKPIT_SCENARIOS,
  type CockpitScenarioId,
} from '@/components/landing/HeroProductCockpit3D';
import { AllRounderStudioShowcase } from '@/components/landing/AllRounderStudioShowcase';
import { ScrollProgressBar } from '@/components/landing/ScrollProgressBar';

const ROTATING_VERBS = ['qualify leads', 'triage support', 'sync pipelines', 'govern every action'];
const HERO_WORDS = ['Build', 'AI', 'agents', 'your', 'operations', 'team', 'actually', 'controls'];

export default function LandingPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [bootFinished, setBootFinished] = useState(false);
  const [verbIndex, setVerbIndex] = useState(0);
  const [activeScenario, setActiveScenario] = useState<CockpitScenarioId>('proposal');
  const [commandOpen, setCommandOpen] = useState(false);

  // Rotate hero capability verb cleanly every 2.8s
  useEffect(() => {
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const timer = setInterval(() => {
      setVerbIndex((prev) => (prev + 1) % ROTATING_VERBS.length);
    }, 2800);
    return () => clearInterval(timer);
  }, []);

  // Global Cmd+K / Ctrl+K shortcut for interactive Command Palette
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Composition A: Interactive Platform Architecture Switcher
  const [activePillarIdx, setActivePillarIdx] = useState<number>(0);

  // Composition B: Department Workflows Runner
  const [activeWorkflowTab, setActiveWorkflowTab] = useState<'sales' | 'support' | 'research' | 'pipeline'>('sales');
  const [isSimulatingWorkflow, setIsSimulatingWorkflow] = useState<boolean>(false);
  const [simulationStep, setSimulationStep] = useState<number>(0);
  const [simulationApproved, setSimulationApproved] = useState<boolean>(false);

  // Pricing Billing Cycle
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annual'>('annual');

  // FAQ Accordion State
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const pillars = [
    {
      index: '01',
      title: 'Agent studio',
      summary: 'Natural-language configuration with typed guardrails',
      icon: Bot,
      description:
        'Describe an operational workflow in plain English. Qwenton compiles an inspectable specification defining triggers, permitted tools, knowledge boundaries, and mandatory approval thresholds before any run happens.',
      highlights: [
        'Guided prompt-to-agent compiler with assumption verification',
        'Action-level permissions for Read, Draft, Write, Send, and Delete',
        'Sandboxed test runner with latency breakdown and trace logs',
      ],
      sampleRule: 'policy.requireApprovalWhen(action.type === "EXTERNAL_SEND" || action.amount > 20)',
    },
    {
      index: '02',
      title: 'Workflow graph',
      summary: 'Deterministic orchestration with schema validation',
      icon: GitFork,
      description:
        'Connect webhook listeners, LLM classification nodes, TypeScript or Python transforms, database reads, and firewall gates on a composable graph with typed ports that catch schema mismatches early.',
      highlights: [
        '15 node types including Webhooks, Code, SQL, and MCP connectors',
        'Idempotency keys prevent duplicate executions on webhook retries',
        'Automatic branch routing on confidence thresholds and fallbacks',
      ],
      sampleRule: 'node("enrich_lead").output.pipe(schema.zodCRMContact).to("approval_firewall")',
    },
    {
      index: '03',
      title: 'Workforce swarms',
      summary: 'Coordinated parallel specialists with loop caps',
      icon: Users,
      description:
        'Assign a coordinator agent to break multi-step research or reporting tasks across specialized worker agents in parallel, sharing structured intermediate context with strict loop termination limits.',
      highlights: [
        'Hierarchical coordinator-to-specialist task delegation',
        'Shared workspace context buffer with source citations',
        'Per-swarm token budgets and automatic cycle detection',
      ],
      sampleRule: 'swarm.limits({ maxCycles: 3, budgetUsd: 0.50, concurrency: 3 })',
    },
    {
      index: '04',
      title: 'Approval firewall',
      summary: 'Server-enforced sign-off before external mutations',
      icon: ShieldCheck,
      description:
        'Sensitive mutations never trust prompt instructions alone. The server intercepts outbound emails, CRM writes, refunds, and database alterations, surfacing an immutable payload digest for human approval.',
      highlights: [
        'Authoritative server checkpoint immediately before API dispatch',
        'Cryptographic SHA-256 payload digest and inline edit support',
        '1-click review via dashboard, Slack interactive cards, or email',
      ],
      sampleRule: 'checkpoint("#TX-89211").verifyDigest("sha256:7f83b165").awaitSigner("approver")',
    },
  ];

  const handleRunDepartmentSimulation = () => {
    if (isSimulatingWorkflow) return;
    setIsSimulatingWorkflow(true);
    setSimulationStep(1);
    setSimulationApproved(false);

    setTimeout(() => setSimulationStep(2), 550);
    setTimeout(() => setSimulationStep(3), 1100);
    setTimeout(() => {
      setSimulationStep(4);
      setIsSimulatingWorkflow(false);
    }, 1650);
  };

  const handleApproveGatedAction = () => {
    setSimulationApproved(true);
    setSimulationStep(5);
  };

  const departmentWorkflows = {
    sales: {
      name: 'Sales and lead conversion',
      trigger: 'Inbound Typeform webhook',
      avgDuration: '1.8s',
      tokenCost: '$0.014',
      safetyGate: '1 approval required',
      steps: [
        {
          num: 1,
          role: 'Enrichment agent',
          action: 'Retrieves company profile, employee headcount, and revenue band.',
          status: 'Automated',
        },
        {
          num: 2,
          role: 'CRM sync node',
          action: 'Creates account record with qualified score 88/100.',
          status: 'Automated',
        },
        {
          num: 3,
          role: 'Proposal drafter',
          action: 'Prepares tailored outreach draft referencing account context.',
          status: 'Automated',
        },
        {
          num: 4,
          role: 'Approval firewall',
          action: 'Pauses outbound email dispatch until sales lead approves payload.',
          status: 'Gated',
          isGate: true,
        },
        {
          num: 5,
          role: 'External dispatch',
          action: 'Sends via SendGrid upon sign-off and schedules CRM follow-up.',
          status: 'On approval',
        },
      ],
    },
    support: {
      name: 'Customer support triage',
      trigger: 'Zendesk ticket #8921',
      avgDuration: '2.2s',
      tokenCost: '$0.019',
      safetyGate: 'Financial gate',
      steps: [
        {
          num: 1,
          role: 'Classification agent',
          action: 'Identifies billing discrepancy and assigns P1 priority.',
          status: 'Automated',
        },
        {
          num: 2,
          role: 'Knowledge search',
          action: 'Retrieves Refund Policy Section 4.2 with 96% similarity match.',
          status: 'Automated',
        },
        {
          num: 3,
          role: 'Resolution drafter',
          action: 'Stages response quoting transaction reference and credit memo.',
          status: 'Automated',
        },
        {
          num: 4,
          role: 'Approval firewall',
          action: 'Holds $49.00 refund credit for manager sign-off.',
          status: 'Gated',
          isGate: true,
        },
        {
          num: 5,
          role: 'Ticket resolution',
          action: 'Applies Stripe credit memo and posts verified reply.',
          status: 'On approval',
        },
      ],
    },
    research: {
      name: 'Competitive research swarm',
      trigger: 'Weekly schedule',
      avgDuration: '4.6s',
      tokenCost: '$0.028',
      safetyGate: 'Cycle monitor',
      steps: [
        {
          num: 1,
          role: 'Coordinator',
          action: 'Splits brief into changelog tracking, pricing diff, and reviews.',
          status: 'Automated',
        },
        {
          num: 2,
          role: 'Parallel workers',
          action: 'Three specialist agents gather primary public updates simultaneously.',
          status: 'Automated',
        },
        {
          num: 3,
          role: 'Synthesizer',
          action: 'Consolidates 14 source citations into a concise executive memo.',
          status: 'Automated',
        },
        {
          num: 4,
          role: 'Approval firewall',
          action: 'Stages executive memo before team Slack channel distribution.',
          status: 'Gated',
          isGate: true,
        },
        {
          num: 5,
          role: 'Knowledge archive',
          action: 'Publishes verified brief to workspace knowledge store.',
          status: 'On approval',
        },
      ],
    },
    pipeline: {
      name: 'Data pipeline sync',
      trigger: 'PostgreSQL / Stripe CDC',
      avgDuration: '0.9s',
      tokenCost: '$0.008',
      safetyGate: 'Idempotency guard',
      steps: [
        {
          num: 1,
          role: 'Schema check',
          action: 'Validates incoming payload against Zod contract and rejects nulls.',
          status: 'Automated',
        },
        {
          num: 2,
          role: 'Code transform',
          action: 'Normalizes currency precision and ISO timestamps in TypeScript.',
          status: 'Automated',
        },
        {
          num: 3,
          role: 'Warehouse write',
          action: 'Prepares batched transaction upsert for analytics warehouse.',
          status: 'Automated',
        },
        {
          num: 4,
          role: 'Approval firewall',
          action: 'Holds high-volume batch or schema mutation for DBA sign-off.',
          status: 'Gated',
          isGate: true,
        },
        {
          num: 5,
          role: 'Commit confirmed',
          action: 'Commits batch with checksum verification and audit record.',
          status: 'On approval',
        },
      ],
    },
  };

  const currentWorkflow = departmentWorkflows[activeWorkflowTab];
  const activePillar = pillars[activePillarIdx] || pillars[0];

  const faqs = [
    {
      q: 'How does the Human Approval Firewall stop unwanted external actions?',
      a: 'Sensitive integrations—sending customer emails, mutating CRM records, issuing Stripe refunds, or running SQL writes—are intercepted at the server boundary before execution. The payload stays staged with an immutable digest preview until an authorized team member approves or requests a revision.',
    },
    {
      q: 'Do teams need engineering resources to set up agents?',
      a: 'No. Operations leads can define workflows in plain English through Agent Studio, inspect the generated triggers and tool boundaries, and test runs inside a safe sandbox. Engineering teams can still drop into TypeScript nodes, REST webhooks, and MCP tools when custom logic is needed.',
    },
    {
      q: 'Does Qwenton handle phone calls or voice telephony CRM?',
      a: 'No. Qwenton focuses strictly on digital operations across email, CRM systems, helpdesks, databases, webhooks, and workspace documentation. Telephony queues and voice dialers are intentionally excluded.',
    },
    {
      q: 'Which language models can be used inside workflows?',
      a: 'Workflows are model-agnostic and support Anthropic Claude, OpenAI, Google Gemini, or private endpoints. Different nodes in the same graph can use different models depending on latency and accuracy requirements.',
    },
    {
      q: 'How is workspace and credential data isolated?',
      a: 'Tenant isolation is enforced at the database and server policy layers. API credentials stay encrypted in server-only vaults and are never exposed to client browsers or agent prompts.',
    },
  ];

  return (
    <div className="min-h-screen bg-canvas text-ink flex flex-col font-sans selection:bg-primary-light selection:text-primary-deep">
      <BootPreloader3D onComplete={() => setBootFinished(true)} />
      <CommandPalette
        open={commandOpen}
        onClose={() => setCommandOpen(false)}
        onSelectScenario={setActiveScenario}
      />
      <ScrollProgressBar />

      {/* -------------------------------------------------------------------------
          1. QUIET ARCHITECTURAL NAVIGATION
          ------------------------------------------------------------------------- */}
      <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md border-b border-border">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-2.5 select-none min-h-[44px]">
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
              className="shrink-0"
            >
              <rect x="2" y="2" width="20" height="20" rx="5" fill="#22283A" />
              <rect x="7" y="7" width="6" height="6" rx="1.5" fill="#F7F8FC" />
              <rect x="13" y="13" width="4" height="4" rx="1" fill="#2B59FF" />
            </svg>
            <span className="font-display font-semibold text-base tracking-tight text-ink">
              Qwenton
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-7 text-sm text-ink-muted">
            <a href="#platform" className="hover:text-ink transition-colors py-2">
              Platform
            </a>
            <a href="#studio-demo" className="hover:text-ink transition-colors py-2">
              Product studio
            </a>
            <a href="#workflows" className="hover:text-ink transition-colors py-2">
              Workflows
            </a>
            <a href="#governance" className="hover:text-ink transition-colors py-2">
              Governance
            </a>
            <a href="#pricing" className="hover:text-ink transition-colors py-2">
              Pricing
            </a>
          </nav>

          <div className="hidden sm:flex items-center gap-3">
            <button
              type="button"
              onClick={() => setCommandOpen(true)}
              className="hidden lg:inline-flex items-center gap-2 px-3 py-1.5 rounded-control bg-surface-panel border border-border text-xs text-ink-muted hover:text-ink hover:border-border-strong transition-colors min-h-[38px]"
              aria-label="Open command bar"
            >
              <Search className="w-3.5 h-3.5 text-ink-light" strokeWidth={1.5} />
              <span>Scenarios</span>
              <span className="keycap">⌘K</span>
            </button>
            <Link
              href="/login"
              className="text-sm font-medium text-ink-muted hover:text-ink transition-colors py-2 px-2"
            >
              Sign in
            </Link>
            <Link href="/dashboard">
              <Button size="md" className="min-h-[40px] text-white">
                Open workspace
              </Button>
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-control text-ink-muted hover:text-ink hover:bg-surface-panel min-h-[44px] min-w-[44px] flex items-center justify-center border border-border"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" strokeWidth={1.5} /> : <Menu className="w-5 h-5" strokeWidth={1.5} />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden px-4 py-4 bg-surface-white border-b border-border flex flex-col gap-1">
            {[
              { href: '#platform', label: 'Platform' },
              { href: '#studio-demo', label: 'Product studio' },
              { href: '#workflows', label: 'Workflows' },
              { href: '#governance', label: 'Governance' },
              { href: '#pricing', label: 'Pricing' },
              { href: '#faq', label: 'FAQ' },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2.5 rounded-control text-sm font-medium text-ink hover:bg-surface-panel min-h-[44px] flex items-center"
              >
                {item.label}
              </a>
            ))}
            <div className="pt-3 mt-2 border-t border-border flex flex-col gap-2">
              <Link
                href="/login"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full text-center py-2.5 rounded-control text-sm font-medium text-ink border border-border min-h-[44px] flex items-center justify-center"
              >
                Sign in
              </Link>
              <Link href="/dashboard" onClick={() => setMobileMenuOpen(false)}>
                <Button size="lg" className="w-full min-h-[44px]">
                  Open workspace
                </Button>
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* -------------------------------------------------------------------------
          2. ASYMMETRIC 5/7 HERO + 3D ISOMETRIC PRODUCT COCKPIT
          ------------------------------------------------------------------------- */}
      <section className="relative pt-10 pb-14 sm:pt-16 sm:pb-20 border-b border-border">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left 5 Columns: Crisp Editorial Positioning + Live Scenario Switcher */}
            <div className="lg:col-span-5 space-y-5 text-left">
              <h1
                className="font-display font-medium text-ink tracking-[-0.03em] leading-[1.06] text-balance"
                style={{ fontSize: 'var(--text-display)' }}
              >
                {HERO_WORDS.map((word, idx) => (
                  <span key={`${word}-${idx}`} className="mr-[0.24em] inline-block overflow-hidden align-bottom pb-[0.06em]">
                    <span
                      className={bootFinished ? 'animate-word-rise' : 'inline-block'}
                      style={{
                        animationDelay: `${idx * 38}ms`,
                      }}
                    >
                      {word}
                    </span>
                  </span>
                ))}
              </h1>

              {/* Dynamic Rotating Capability Line */}
              <div className="text-base sm:text-lg font-medium text-ink">
                <span>Built to help teams </span>
                <span
                  key={verbIndex}
                  className="text-primary font-medium animate-verb-in"
                >
                  {ROTATING_VERBS[verbIndex]}
                </span>
              </div>

              <p className="animate-enter-3 text-sm sm:text-base text-ink-muted leading-[1.6] max-w-[34rem] text-pretty">
                Design multi-agent workflows in plain language, connect business tools, and halt sensitive emails or database mutations behind a server-enforced Approval Firewall.
              </p>

              <div className="animate-enter-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
                <Link href="/dashboard" className="sm:w-auto">
                  <Button size="lg" className="w-full sm:w-auto min-h-[46px] px-6 text-white">
                    <span>Start building free</span>
                    <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
                  </Button>
                </Link>
                <a href="#studio-demo" className="sm:w-auto">
                  <Button variant="secondary" size="lg" className="w-full sm:w-auto min-h-[46px] px-5">
                    Inspect workflow studio
                  </Button>
                </a>
              </div>

              {/* Interactive Live Scenario Switcher directly wired to 3D Hero Stage */}
              <div className="animate-enter-4 pt-3 border-t border-border space-y-2">
                <span className="text-xs font-mono text-ink-muted block">
                  Test a live guardrail on the 3D stage
                </span>
                <div className="flex flex-wrap gap-2">
                  {(Object.keys(COCKPIT_SCENARIOS) as CockpitScenarioId[]).map((id) => {
                    const active = activeScenario === id;
                    return (
                      <button
                        key={id}
                        type="button"
                        onClick={() => setActiveScenario(id)}
                        className={`px-3 py-1.5 rounded-[7px] text-xs font-medium border transition-colors min-h-[38px] ${
                          active
                            ? 'bg-primary-light border-primary text-primary-deep'
                            : 'bg-surface-white border-border text-ink-muted hover:text-ink hover:border-border-strong'
                        }`}
                      >
                        {COCKPIT_SCENARIOS[id].label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right 7 Columns: Interactive Slate Studio 3D Cockpit */}
            <div className="lg:col-span-7 animate-enter-3">
              <HeroProductCockpit3D
                scenarioId={activeScenario}
                onScenarioChange={setActiveScenario}
              />
            </div>
          </div>

          {/* Architectural Scroll Cue Indicator */}
          <div className="hidden lg:flex items-center justify-between pt-8 mt-6 border-t border-border/60 text-xs text-ink-light">
            <span>Server-enforced Approval Firewall active across every connector</span>
            <div className="flex items-center gap-2.5 font-mono text-[11px]" aria-hidden="true">
              <span>Scroll</span>
              <span className="relative block w-px h-6 overflow-hidden bg-border-strong">
                <span className="animate-cue-line block w-full h-full bg-primary" />
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* -------------------------------------------------------------------------
          3. QUIET METRICS PROOF STRIP
          ------------------------------------------------------------------------- */}
      <section className="py-10 bg-surface-white border-b border-border">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-border">
            <div className="pb-6 md:pb-0 md:pr-8">
              <div className="text-3xl font-display font-medium text-ink tabular-nums">99.8%</div>
              <div className="text-sm font-medium text-ink mt-1">Action accuracy</div>
              <p className="text-xs text-ink-muted mt-0.5">
                Every external mutation verified prior to API execution
              </p>
            </div>

            <div className="py-6 md:py-0 md:px-8">
              <div className="text-3xl font-display font-medium text-ink tabular-nums">&lt; 1.8s</div>
              <div className="text-sm font-medium text-ink mt-1">Swarm coordination latency</div>
              <p className="text-xs text-ink-muted mt-0.5">
                Parallel coordinator-specialist handoffs across departments
              </p>
            </div>

            <div className="pt-6 md:pt-0 md:pl-8">
              <div className="text-3xl font-display font-medium text-primary-deep tabular-nums">0</div>
              <div className="text-sm font-medium text-ink mt-1">Unsupervised external mutations</div>
              <p className="text-xs text-ink-muted mt-0.5">
                Enforced at the server checkpoint across production workspaces
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* -------------------------------------------------------------------------
          4. INTERACTIVE PRODUCT STUDIO SHOWCASE
          ------------------------------------------------------------------------- */}
      <section className="py-16 sm:py-24">
        <RevealSection className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="max-w-2xl">
            <h2
              className="font-display font-medium text-ink tracking-[-0.025em] leading-[1.12] text-balance"
              style={{ fontSize: 'var(--text-xl)' }}
            >
              Inspect how agents compile, execute, and wait for approval
            </h2>
            <p className="mt-3 text-sm sm:text-base text-ink-muted leading-relaxed text-pretty">
              Test every pillar directly in the browser without creating an account.
            </p>
          </div>

          <AllRounderStudioShowcase />
        </RevealSection>
      </section>

      {/* -------------------------------------------------------------------------
          5. NARRATIVE COMPOSITION A — ARCHITECTURAL INDEX + STICKY DETAIL PANEL
          ------------------------------------------------------------------------- */}
      <section id="platform" className="py-16 sm:py-24 bg-surface-white border-y border-border">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left 5 Columns: Platform Selector Index */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <h2
                  className="font-display font-medium text-ink tracking-[-0.025em] leading-[1.12] text-balance"
                  style={{ fontSize: 'var(--text-xl)' }}
                >
                  Four composable primitives in one isolated workspace
                </h2>
              </div>

              <div className="border-t border-border divide-y divide-border">
                {pillars.map((pillar, idx) => {
                  const isActive = idx === activePillarIdx;
                  const PillarIcon = pillar.icon;
                  return (
                    <button
                      key={pillar.index}
                      type="button"
                      onClick={() => setActivePillarIdx(idx)}
                      className={`w-full py-4 px-3 text-left flex items-start justify-between gap-4 transition-colors min-h-[64px] ${
                        isActive ? 'bg-surface-panel' : 'hover:bg-surface-panel/50'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <PillarIcon
                          className={`w-4 h-4 shrink-0 mt-1 ${isActive ? 'text-primary' : 'text-ink-light'}`}
                          strokeWidth={1.5}
                        />
                        <div>
                          <div className={`text-sm sm:text-base font-medium ${isActive ? 'text-primary-deep' : 'text-ink'}`}>
                            {pillar.title}
                          </div>
                          <div className="text-xs text-ink-muted mt-0.5 text-pretty">{pillar.summary}</div>
                        </div>
                      </div>
                      <ArrowRight
                        className={`w-4 h-4 shrink-0 mt-1 transition-colors ${
                          isActive ? 'text-primary' : 'text-ink-light'
                        }`}
                        strokeWidth={1.5}
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right 7 Columns: Inspectable Detail Panel */}
            <div className="lg:col-span-7 lg:sticky lg:top-24">
              <div className="paper-surface p-6 sm:p-8 bg-canvas space-y-6">
                <div className="flex items-center justify-between border-b border-border pb-4">
                  <div className="flex items-center gap-3">
                    {React.createElement(activePillar.icon, {
                      className: 'w-4 h-4 text-primary',
                      strokeWidth: 1.5,
                    })}
                    <h3 className="text-lg font-medium text-ink">{activePillar.title}</h3>
                  </div>
                  <span className="text-xs font-mono text-ink-muted">
                    Core primitive
                  </span>
                </div>

                <p className="text-sm sm:text-base text-ink-muted leading-relaxed text-pretty">
                  {activePillar.description}
                </p>

                <ul className="space-y-3">
                  {activePillar.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-ink">
                      <Check className="w-4 h-4 text-sage-dark shrink-0 mt-0.5" strokeWidth={1.5} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="p-4 rounded-control bg-surface-white border border-border">
                  <div className="text-[11px] font-mono text-ink-light mb-1.5">
                    Runtime contract example
                  </div>
                  <pre className="font-mono text-xs text-primary-deep overflow-x-auto no-scrollbar">
                    {activePillar.sampleRule}
                  </pre>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* -------------------------------------------------------------------------
          6. NARRATIVE COMPOSITION B — FULL-WIDTH DEPARTMENT EXECUTION SIMULATOR
          ------------------------------------------------------------------------- */}
      <section id="workflows" className="py-16 sm:py-24">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <h2
                className="font-display font-medium text-ink tracking-[-0.025em] leading-[1.12] text-balance"
                style={{ fontSize: 'var(--text-xl)' }}
              >
                Pre-configured agent teams ready to trace
              </h2>
              <p className="mt-2.5 text-sm sm:text-base text-ink-muted text-pretty">
                Choose a department workflow to step through automated execution and firewall sign-off.
              </p>
            </div>

            <div className="flex items-center gap-1.5 p-1 rounded-[10px] bg-surface-inset border border-border overflow-x-auto no-scrollbar">
              {(
                [
                  { key: 'sales', label: 'Sales conversion' },
                  { key: 'support', label: 'Support triage' },
                  { key: 'research', label: 'Research swarm' },
                  { key: 'pipeline', label: 'Data sync' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => {
                    setActiveWorkflowTab(tab.key);
                    setSimulationStep(0);
                    setSimulationApproved(false);
                  }}
                  className={`px-3.5 py-2 rounded-control text-xs sm:text-sm font-medium transition-colors min-h-[40px] whitespace-nowrap select-none ${
                    activeWorkflowTab === tab.key
                      ? 'bg-surface-white text-ink shadow-clay-button-subtle border border-border-strong'
                      : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="paper-surface p-5 sm:p-8 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-border">
              <div>
                <div className="text-xs font-mono text-ink-muted mb-1">
                  Trigger: {currentWorkflow.trigger}
                </div>
                <h3 className="text-lg font-medium text-ink">{currentWorkflow.name}</h3>
              </div>

              <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-ink-muted tabular-nums">
                <span>Duration: {currentWorkflow.avgDuration}</span>
                <span>Est. cost: {currentWorkflow.tokenCost}</span>
                <span className="text-primary-deep font-medium">{currentWorkflow.safetyGate}</span>
              </div>
            </div>

            <div className="divide-y divide-border border-y border-border">
              {currentWorkflow.steps.map((step) => {
                const isStepActive = simulationStep >= step.num;
                const isGateWaiting = step.isGate && simulationStep === 4 && !simulationApproved;

                return (
                  <div
                    key={step.num}
                    className={`py-4 px-3 sm:px-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 transition-colors ${
                      isGateWaiting
                        ? 'bg-primary-light'
                        : isStepActive
                        ? 'bg-surface-panel/60'
                        : 'bg-surface-white'
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      <span
                        className={`w-6 h-6 rounded-[6px] border flex items-center justify-center text-xs font-mono tabular-nums shrink-0 mt-0.5 ${
                          isStepActive
                            ? 'bg-ink text-white border-ink'
                            : 'bg-surface-panel text-ink-muted border-border'
                        }`}
                      >
                        {step.num}
                      </span>
                      <div>
                        <div className="flex items-center gap-2.5">
                          <span className="text-sm font-medium text-ink">{step.role}</span>
                          {step.isGate && (
                            <span className="text-[11px] font-mono px-2 py-0.5 rounded-[5px] bg-surface-white border border-cobalt-border text-primary-deep">
                              Firewall checkpoint
                            </span>
                          )}
                        </div>
                        <p className="text-xs sm:text-sm text-ink-muted mt-0.5">{step.action}</p>
                      </div>
                    </div>

                    <div className="shrink-0 self-end sm:self-center">
                      {isGateWaiting ? (
                        <Button onClick={handleApproveGatedAction} size="sm" className="min-h-[40px]">
                          <Check className="w-4 h-4" strokeWidth={1.5} />
                          <span>Approve action</span>
                        </Button>
                      ) : (
                        <span
                          className={`text-xs font-mono ${
                            isStepActive ? 'text-sage-dark font-medium' : 'text-ink-light'
                          }`}
                        >
                          {isStepActive ? 'Completed' : step.status}
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-1">
              <span className="text-xs text-ink-muted">
                Step through execution and pause at the human sign-off checkpoint
              </span>
              <Button
                onClick={handleRunDepartmentSimulation}
                isLoading={isSimulatingWorkflow}
                variant="secondary"
                size="md"
                className="w-full sm:w-auto min-h-[44px]"
              >
                <Play className="w-4 h-4 text-ink-muted" strokeWidth={1.5} />
                <span>{isSimulatingWorkflow ? 'Running workflow...' : 'Run workflow trace'}</span>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* -------------------------------------------------------------------------
          7. NARRATIVE COMPOSITION C — GOVERNANCE SPLIT & AUDIENCE TABLE
          ------------------------------------------------------------------------- */}
      <section id="governance" className="py-16 sm:py-24 bg-surface-white border-y border-border">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {/* Asymmetric 5/7 Governance Architecture Split */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-5 space-y-4">
              <h2
                className="font-display font-medium text-ink tracking-[-0.025em] leading-[1.12] text-balance"
                style={{ fontSize: 'var(--text-xl)' }}
              >
                Deterministic governance at the infrastructure layer
              </h2>
              <p className="text-sm sm:text-base text-ink-muted leading-relaxed text-pretty">
                Autonomous agents execute tools quickly, so guardrails must live in the server runtime rather than relying solely on system prompts.
              </p>
            </div>

            <div className="lg:col-span-7 divide-y divide-border border-y border-border">
              <div className="py-5 flex items-start gap-4">
                <ShieldCheck className="w-4 h-4 text-primary shrink-0 mt-1" strokeWidth={1.5} />
                <div>
                  <h3 className="text-base font-medium text-ink">Human Approval Firewall</h3>
                  <p className="text-sm text-ink-muted mt-1 leading-relaxed">
                    External emails, CRM writes, payment actions, and row updates pause automatically at the server boundary with a verifiable SHA-256 payload digest.
                  </p>
                </div>
              </div>

              <div className="py-5 flex items-start gap-4">
                <Lock className="w-4 h-4 text-primary shrink-0 mt-1" strokeWidth={1.5} />
                <div>
                  <h3 className="text-base font-medium text-ink">Multi-tenant isolation and RBAC</h3>
                  <p className="text-sm text-ink-muted mt-1 leading-relaxed">
                    Strict workspace isolation at database and authorization layers with six granular roles (Owner, Admin, Builder, Operator, Approver, Viewer).
                  </p>
                </div>
              </div>

              <div className="py-5 flex items-start gap-4">
                <Server className="w-4 h-4 text-primary shrink-0 mt-1" strokeWidth={1.5} />
                <div>
                  <h3 className="text-base font-medium text-ink">Explainable traces and execution replay</h3>
                  <p className="text-sm text-ink-muted mt-1 leading-relaxed">
                    Every prompt, knowledge retrieval match, tool parameter, and approval signature is preserved for instant audit inspection or replay.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Varied Segment List Table */}
          <div id="solutions" className="pt-8 border-t border-border">
            <div className="mb-6">
              <span className="text-xs font-mono text-ink-muted block mb-1">Who builds with Qwenton</span>
              <h3 className="text-lg font-medium text-ink">Structured for teams at every stage</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border border-border rounded-panel overflow-hidden divide-y md:divide-y-0 md:divide-x divide-border bg-canvas">
              {[
                {
                  team: 'Small teams',
                  focus: 'No-code agent setup',
                  detail: 'Pre-built templates for invoice checks, inbound triage, and safe sandbox caps.',
                },
                {
                  team: 'Agencies',
                  focus: 'Isolated client workspaces',
                  detail: 'Exportable client workflows with separate tenant keys and per-client cost tracking.',
                },
                {
                  team: 'Operations',
                  focus: 'Cross-department swarms',
                  detail: 'Coordinated agents bridging Sales, Support, and Finance under RBAC.',
                },
                {
                  team: 'Engineering',
                  focus: 'Code and MCP extensibility',
                  detail: 'TypeScript or Python transforms, webhook listeners, and OpenTelemetry export.',
                },
              ].map((row) => (
                <div key={row.team} className="p-5 flex flex-col justify-between bg-surface-white">
                  <div>
                    <div className="text-sm font-medium text-ink">{row.team}</div>
                    <div className="text-xs font-mono text-primary-deep mt-1">{row.focus}</div>
                    <p className="text-xs text-ink-muted mt-3 leading-relaxed">{row.detail}</p>
                  </div>
                  <Link
                    href="/dashboard"
                    className="mt-4 text-xs font-medium text-ink hover:text-primary inline-flex items-center gap-1 py-1"
                  >
                    <span>Explore setup</span>
                    <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* -------------------------------------------------------------------------
          8. TRANSPARENT PRICING
          ------------------------------------------------------------------------- */}
      <section id="pricing" className="py-16 sm:py-24">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h2
                className="font-display font-medium text-ink tracking-[-0.025em] text-balance"
                style={{ fontSize: 'var(--text-xl)' }}
              >
                Predictable pricing as workflows scale
              </h2>
            </div>

            <div className="inline-flex items-center p-1 rounded-control bg-surface-inset border border-border self-start">
              <button
                type="button"
                onClick={() => setBillingCycle('monthly')}
                className={`px-3.5 py-2 rounded-[6px] text-xs font-medium transition-colors min-h-[38px] ${
                  billingCycle === 'monthly'
                    ? 'bg-surface-white text-ink shadow-clay-button-subtle'
                    : 'text-ink-muted hover:text-ink'
                }`}
              >
                Monthly
              </button>
              <button
                type="button"
                onClick={() => setBillingCycle('annual')}
                className={`px-3.5 py-2 rounded-[6px] text-xs font-medium transition-colors min-h-[38px] flex items-center gap-1.5 ${
                  billingCycle === 'annual'
                    ? 'bg-surface-white text-ink shadow-clay-button-subtle'
                    : 'text-ink-muted hover:text-ink'
                }`}
              >
                <span>Annual</span>
                <span className="text-[11px] font-mono text-sage-dark">-20%</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                name: 'Starter',
                price: '$0',
                period: 'Forever free',
                desc: 'Explore Agent Studio and test workflows in sandbox mode.',
                features: ['2 active agents', '100 runs per month', 'Natural-language builder', 'Community support'],
                cta: 'Start free',
                href: '/dashboard',
                featured: false,
              },
              {
                name: 'Pro team',
                price: billingCycle === 'annual' ? '$39' : '$49',
                period: 'per month',
                desc: 'For teams deploying visual workflows and Approval Firewalls.',
                features: [
                  '10 active agents',
                  '5,000 runs per month',
                  'Visual Workflow Graph',
                  'Approval Firewall gates',
                  '1 GB Knowledge Hub',
                ],
                cta: 'Start 14-day trial',
                href: '/dashboard',
                featured: true,
              },
              {
                name: 'Business',
                price: billingCycle === 'annual' ? '$119' : '$149',
                period: 'per month',
                desc: 'Coordinate multi-department swarms and client workspaces.',
                features: [
                  'Unlimited agents',
                  '25,000 runs per month',
                  'Multi-agent swarms',
                  '5 isolated client spaces',
                  'Role-based access control',
                ],
                cta: 'Upgrade to Business',
                href: '/dashboard',
                featured: false,
              },
              {
                name: 'Enterprise',
                price: 'Custom',
                period: 'Annual contract',
                desc: 'Dedicated VPC deployment, custom quotas, and SAML SSO.',
                features: [
                  'Custom run and token caps',
                  'Dedicated VPC or on-prem',
                  'SAML SSO and SCIM',
                  '99.9% uptime SLA',
                ],
                cta: 'Contact sales',
                href: '/login',
                featured: false,
              },
            ].map((tier) => (
              <div
                key={tier.name}
                className={`p-6 rounded-panel bg-surface-white flex flex-col justify-between border ${
                  tier.featured ? 'border-primary' : 'border-border'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-ink">{tier.name}</span>
                    {tier.featured && (
                      <span className="text-[11px] font-mono text-primary-deep">Recommended</span>
                    )}
                  </div>

                  <div className="mt-4 flex items-baseline gap-1.5">
                    <span className="text-3xl font-display font-medium text-ink tabular-nums">
                      {tier.price}
                    </span>
                    <span className="text-xs text-ink-muted">{tier.period}</span>
                  </div>

                  <p className="text-xs text-ink-muted mt-2 mb-5 leading-relaxed">{tier.desc}</p>

                  <ul className="space-y-2.5 text-xs text-ink mb-6">
                    {tier.features.map((feat) => (
                      <li key={feat} className="flex items-center gap-2">
                        <Check className="w-4 h-4 text-sage-dark shrink-0" strokeWidth={1.5} />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link href={tier.href}>
                  <Button
                    variant={tier.featured ? 'primary' : 'outline'}
                    size="md"
                    className="w-full min-h-[44px]"
                  >
                    {tier.cta}
                  </Button>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* -------------------------------------------------------------------------
          9. FREQUENTLY ASKED QUESTIONS
          ------------------------------------------------------------------------- */}
      <section id="faq" className="py-16 sm:py-24 bg-surface-white border-y border-border">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div>
            <h2
              className="font-display font-medium text-ink tracking-[-0.025em] text-balance"
              style={{ fontSize: 'var(--text-xl)' }}
            >
              Architecture and governance details
            </h2>
          </div>

          <div className="divide-y divide-border border-y border-border">
            {faqs.map((faq, index) => {
              const isOpen = openFaq === index;
              return (
                <div key={faq.q}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : index)}
                    className="w-full py-4 text-left flex items-center justify-between gap-4 font-medium text-sm sm:text-base text-ink hover:text-primary transition-colors min-h-[52px]"
                    aria-expanded={isOpen}
                  >
                    <span>{faq.q}</span>
                    {isOpen ? (
                      <ChevronUp className="w-4 h-4 text-ink-muted shrink-0" strokeWidth={1.5} />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-ink-muted shrink-0" strokeWidth={1.5} />
                    )}
                  </button>
                  {isOpen && (
                    <div className="pb-5 text-sm text-ink-muted leading-relaxed">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* -------------------------------------------------------------------------
          10. CLOSING CTA & FOOTER
          ------------------------------------------------------------------------- */}
      <section className="py-16 sm:py-20">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="paper-surface p-8 sm:p-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="max-w-xl">
              <h2
                className="font-display font-medium text-ink tracking-[-0.025em] text-balance"
                style={{ fontSize: 'var(--text-xl)' }}
              >
                Start building governed agent workflows
              </h2>
              <p className="mt-2 text-sm sm:text-base text-ink-muted text-pretty">
                Test agents in sandbox mode with zero credit card required.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full lg:w-auto">
              <Link href="/dashboard">
                <Button size="lg" className="w-full sm:w-auto min-h-[46px] px-6 text-white">
                  Open workspace
                </Button>
              </Link>
              <Link href="/login">
                <Button variant="outline" size="lg" className="w-full sm:w-auto min-h-[46px] px-6">
                  Sign in
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <footer className="mt-auto bg-surface-white border-t border-border py-12">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8 pb-10 border-b border-border">
            <div className="col-span-2 space-y-3">
              <div className="flex items-center gap-2">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                >
                  <rect x="2" y="2" width="20" height="20" rx="5" fill="#22283A" />
                  <rect x="7" y="7" width="6" height="6" rx="1.5" fill="#F7F8FC" />
                  <rect x="13" y="13" width="4" height="4" rx="1" fill="#2B59FF" />
                </svg>
                <span className="font-display font-semibold text-base text-ink">Qwenton</span>
              </div>
              <p className="text-xs text-ink-muted leading-relaxed max-w-xs">
                Workspace to build AI agents, automate business workflows, and enforce human approvals on sensitive mutations.
              </p>
              <div className="flex items-center gap-2 text-xs font-mono text-sage-dark tabular-nums">
                <span className="w-2 h-2 rounded-full bg-sage" />
                <span>All systems operational (99.98% uptime)</span>
              </div>
            </div>

            <div>
              <div className="text-xs font-medium text-ink mb-3">Platform</div>
              <ul className="space-y-2 text-xs text-ink-muted">
                <li><a href="#platform" className="hover:text-ink">Agent studio</a></li>
                <li><a href="#platform" className="hover:text-ink">Workflow graph</a></li>
                <li><a href="#platform" className="hover:text-ink">Workforce swarms</a></li>
                <li><a href="#platform" className="hover:text-ink">Approval firewall</a></li>
              </ul>
            </div>

            <div>
              <div className="text-xs font-medium text-ink mb-3">Product</div>
              <ul className="space-y-2 text-xs text-ink-muted">
                <li><a href="#studio-demo" className="hover:text-ink">Live sandbox</a></li>
                <li><a href="#workflows" className="hover:text-ink">Templates</a></li>
                <li><a href="#pricing" className="hover:text-ink">Pricing</a></li>
                <li><a href="#faq" className="hover:text-ink">FAQ</a></li>
              </ul>
            </div>

            <div>
              <div className="text-xs font-medium text-ink mb-3">Legal</div>
              <ul className="space-y-2 text-xs text-ink-muted">
                <li><Link href="/privacy" className="hover:text-ink">Privacy Policy</Link></li>
                <li><Link href="/terms" className="hover:text-ink">Terms of Service</Link></li>
                <li><a href="#governance" className="hover:text-ink">Security</a></li>
              </ul>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-ink-light">
            <span>&copy; 2026 Qwenton Inc. All rights reserved.</span>
            <span className="font-mono">Server-governed AI workflows</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
