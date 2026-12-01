'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export function FirstTenMinutesOnboarding() {
  const steps = [
    {
      number: '01',
      title: 'Choose a workflow template',
      detail:
        'Select from pre-built blueprints for support triage, sales lead enrichment, invoice audits, or data sync.',
    },
    {
      number: '02',
      title: 'Describe your desired outcome',
      detail:
        'Refine business rules and approval thresholds in plain English using the guided Agent Studio builder.',
    },
    {
      number: '03',
      title: 'Connect one tool in sandbox mode',
      detail:
        'Link Gmail, Slack, Notion, or a webhook endpoint safely in test mode with zero unintended mutations.',
    },
    {
      number: '04',
      title: 'Review permissions and assumptions',
      detail:
        'Inspect the generated capability manifest and verify exactly which actions require human approval.',
    },
    {
      number: '05',
      title: 'Run a sample input',
      detail:
        'Execute a test record through the pipeline and inspect the step-by-step trace in real time.',
    },
    {
      number: '06',
      title: 'Approve or reject the first gated action',
      detail:
        'Experience the Approval Firewall firsthand: review the staged payload and authorize or block it.',
    },
  ];

  return (
    <section className="w-full py-16 sm:py-24 bg-canvas border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-[6px] bg-surface-inset border border-border text-xs font-mono text-ink-muted">
            <span className="w-2 h-2 rounded-full bg-[#6A4C75]" aria-hidden="true" />
            <span>Fast time to value</span>
          </div>
          <h2 className="font-display font-medium text-2xl sm:text-3xl lg:text-4xl text-ink tracking-tight">
            Your first 10 minutes with Qwenton
          </h2>
          <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
            From zero to an active, sandboxed, and governed autonomous workflow in six straightforward steps.
          </p>
        </div>

        {/* 6 Steps Timeline Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-12">
          {steps.map((st) => (
            <div
              key={st.number}
              className="p-5 sm:p-6 rounded-[12px] bg-surface-white border border-border shadow-clay-button-subtle space-y-3 flex flex-col justify-between min-w-0"
            >
              <div className="space-y-2">
                <span className="font-mono text-xs text-[#53395C] font-medium">
                  Step {st.number}
                </span>
                <h3 className="font-display font-medium text-base text-ink">
                  {st.title}
                </h3>
                <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
                  {st.detail}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA Block */}
        <div className="flex flex-col items-center justify-center gap-4 text-center">
          <Link
            href="/signup"
            className="inline-flex items-center justify-center gap-2 px-7 py-3 rounded-[8px] bg-[#16382C] text-[#FCFDFA] hover:bg-[#2A7258] text-sm font-medium transition-colors shadow-clay-button min-h-[48px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6A4C75]/45"
          >
            <span>Build your first governed workflow</span>
            <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
          </Link>
          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 text-xs font-mono text-ink-muted">
            <span>Start free</span>
            <span className="w-px h-3 bg-border-strong" aria-hidden="true" />
            <span>No credit card required</span>
            <span className="w-px h-3 bg-border-strong" aria-hidden="true" />
            <span>Delete your workspace anytime</span>
          </div>
        </div>
      </div>
    </section>
  );
}
