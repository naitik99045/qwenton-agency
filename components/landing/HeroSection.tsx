'use client';

import React from 'react';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import { ArrowRight, Check } from 'lucide-react';
import { type CockpitScenarioId } from './cockpit-data';
import { HeroStageStaticFallback } from './HeroStageStaticFallback';

const HeroProductCockpit3D = dynamic(
  () => import('./HeroProductCockpit3D').then((m) => m.HeroProductCockpit3D),
  {
    ssr: false,
    loading: () => <HeroStageStaticFallback />,
  }
);

interface HeroSectionProps {
  scenarioId?: CockpitScenarioId;
  onScenarioChange?: (id: CockpitScenarioId) => void;
}

export function HeroSection({
  scenarioId = 'proposal',
  onScenarioChange,
}: HeroSectionProps) {
  return (
    <section className="relative w-full pt-10 pb-16 sm:pt-14 sm:pb-20 bg-canvas">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left 5 Columns: Asymmetric Editorial Copy & CTAs */}
          <div className="lg:col-span-5 flex flex-col gap-5 min-w-0">
            {/* Eyebrow */}
            <div className="inline-flex items-center gap-2 self-start px-3 py-1 rounded-[6px] bg-surface-inset border border-border text-xs font-mono text-ink-muted">
              <span className="w-2 h-2 rounded-full bg-[#6A4C75]" aria-hidden="true" />
              <span>Governed autonomous workflows</span>
            </div>

            {/* Headline H1 (Paints immediately at T=0) */}
            <h1
              className="font-display font-medium tracking-[-0.025em] text-ink text-balance leading-[1.06]"
              style={{ fontSize: 'clamp(2.25rem, 1.85rem + 1.6vw, 3.25rem)' }}
            >
              Let AI run the work. Keep control of every sensitive action.
            </h1>

            {/* Supporting Copy */}
            <p className="text-base sm:text-lg text-ink-muted leading-relaxed max-w-xl">
              Build agents and multi-step workflows in plain language. Qwenton runs them in a sandbox, shows every decision, and pauses emails, payments, CRM writes, and database changes for human approval.
            </p>

            {/* Primary & Secondary Action Pair */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href="/signup"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-[8px] bg-[#16382C] text-[#FCFDFA] hover:bg-[#2A7258] text-sm font-medium transition-colors shadow-clay-button min-h-[48px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6A4C75]/45"
              >
                <span>Start building free</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
              </Link>
              <a
                href="#firewall"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-[8px] border border-border-strong bg-surface-white text-ink hover:bg-surface-panel text-sm font-medium transition-colors min-h-[48px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6A4C75]/45"
              >
                <span>Watch how the Approval Firewall works</span>
              </a>
            </div>

            {/* Reassurance Row (vertical hairline dividers, zero middle dots) */}
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs font-mono text-ink-muted pt-1">
              <span>No credit card required</span>
              <span className="w-px h-3 bg-border-strong" aria-hidden="true" />
              <span>Sandbox-first</span>
              <span className="w-px h-3 bg-border-strong" aria-hidden="true" />
              <span>Human approval before external mutations</span>
            </div>

            {/* Quiet 3-Point Proof Row */}
            <div className="pt-4 border-t border-border grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="flex items-center gap-2 text-xs font-medium text-ink">
                <Check className="w-4 h-4 text-[#2A7258] shrink-0" strokeWidth={2} />
                <span>Action-level permissions</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-medium text-ink">
                <Check className="w-4 h-4 text-[#2A7258] shrink-0" strokeWidth={2} />
                <span>Inspectable execution traces</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-medium text-ink">
                <Check className="w-4 h-4 text-[#2A7258] shrink-0" strokeWidth={2} />
                <span>Server-enforced approval gates</span>
              </div>
            </div>
          </div>

          {/* Right 7 Columns: 6-Stage 3D Workflow Cockpit */}
          <div className="lg:col-span-7 w-full min-w-0 min-h-[540px]">
            <HeroProductCockpit3D
              scenarioId={scenarioId}
              onScenarioChange={onScenarioChange}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
