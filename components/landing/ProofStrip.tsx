'use client';

import React from 'react';
import { ArrowRight, ShieldCheck, Zap, Lock } from 'lucide-react';

export function ProofStrip() {
  const metrics = [
    {
      value: '0',
      label: 'Unsupervised external mutations',
      sublabel:
        'Tools flagged with requiresApproval pause at the server runtime boundary until a human signs off',
      icon: Lock,
    },
    {
      value: '10 steps',
      label: 'Bounded runtime loop cap',
      sublabel:
        'Per-run execution steps and cycle monitors prevent runaway loops and unbounded API spend',
      icon: ShieldCheck,
    },
    {
      value: '25+',
      label: 'Vault-isolated tool connectors',
      sublabel:
        'Server-encrypted credentials across Gmail, Slack, Telegram, Notion, Google Drive, Perplexity, and major LLMs',
      icon: Zap,
    },
  ];

  return (
    <section className="w-full py-10 sm:py-12 border-y border-border bg-surface-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 items-start">
          {metrics.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.label} className="flex flex-col gap-1.5">
                <div className="flex items-center gap-2.5">
                  <span className="font-display font-medium text-3xl sm:text-4xl text-ink tracking-tight tabular-nums">
                    {item.value}
                  </span>
                  <Icon className="w-4 h-4 text-[#6A4C75] shrink-0" strokeWidth={1.5} />
                </div>
                <span className="text-sm font-medium text-ink">{item.label}</span>
                <p className="text-xs text-ink-muted leading-relaxed">
                  {item.sublabel}
                </p>
              </div>
            );
          })}
        </div>

        {/* Factual architecture methodology context */}
        <div className="mt-8 pt-6 border-t border-border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs font-mono text-ink-muted">
          <span>Architectural invariants enforced across the Qwenton server runtime and approval gateway</span>
          <a
            href="#governance"
            className="inline-flex items-center gap-1.5 text-[#53395C] hover:text-ink font-medium transition-colors min-h-[44px]"
          >
            <span>Inspect governance and safety methodology</span>
            <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
          </a>
        </div>
      </div>
    </section>
  );
}
