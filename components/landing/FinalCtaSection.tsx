'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export function FinalCtaSection() {
  return (
    <section className="w-full py-16 sm:py-24 bg-surface-white border-t border-border">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 sm:p-14 rounded-[20px] bg-canvas border border-border shadow-clay-card text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-[6px] bg-surface-white border border-border text-xs font-mono text-ink-muted mx-auto">
            <span className="w-2 h-2 rounded-full bg-[#6A4C75]" aria-hidden="true" />
            <span>Ready to automate</span>
          </div>

          <h2 className="font-display font-medium text-2xl sm:text-3xl lg:text-4xl text-ink tracking-tight text-balance">
            Start building governed AI workflows today.
          </h2>

          <p className="text-sm sm:text-base text-ink-muted leading-relaxed max-w-2xl mx-auto">
            Test your first workflow in sandbox mode. Inspect every decision and keep human approval in control of sensitive actions.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Link
              href="/signup"
              className="inline-flex items-center justify-center gap-2 px-8 py-3 rounded-[8px] bg-[#16382C] text-[#FCFDFA] hover:bg-[#2A7258] text-sm font-medium transition-colors shadow-clay-button min-h-[48px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6A4C75]/45"
            >
              <span>Start building free</span>
              <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
            </Link>
            <Link
              href="/pricing?plan=ultra"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-[8px] border border-border-strong bg-surface-white text-ink hover:bg-surface-panel text-sm font-medium transition-colors min-h-[48px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6A4C75]/45"
            >
              <span>Talk to enterprise sales</span>
            </Link>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 text-xs font-mono text-ink-muted pt-4 border-t border-border">
            <span>No credit card required</span>
            <span className="w-px h-3 bg-border-strong" aria-hidden="true" />
            <span>Sandbox-first</span>
            <span className="w-px h-3 bg-border-strong" aria-hidden="true" />
            <span>Human approval before external mutations</span>
          </div>
        </div>
      </div>
    </section>
  );
}
