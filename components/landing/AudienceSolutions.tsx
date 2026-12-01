'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, Store, Briefcase, Building2, Code2 } from 'lucide-react';

export function AudienceSolutions() {
  const audiences = [
    {
      title: 'Small businesses',
      summary: 'Automate support triage and sales follow-up without dedicated software engineers.',
      description:
        'Deploy pre-configured workflow templates in minutes. Safe policy defaults ensure no external emails, posts, or billing actions leave your workspace without human sign-off.',
      icon: Store,
      badge: 'Zero code required',
      ctaText: 'Start with small business plan',
    },
    {
      title: 'Agencies and consultancies',
      summary: 'Deliver custom AI agents for clients with strict account boundaries.',
      description:
        'Operate separate workflows and Knowledge Hub documents cleanly with isolated user credentials, predictable agent tier limits, and transparent run history.',
      icon: Briefcase,
      badge: 'Isolated workspaces',
      ctaText: 'Explore agency workflows',
    },
    {
      title: 'Growing companies',
      summary: 'Coordinate cross-department swarms with centralized approval governance.',
      description:
        'Connect sales follow-up, customer care triage, and financial review across parallel specialist agents while routing approvals to Web, Slack, or Telegram.',
      icon: Building2,
      badge: 'Cross-functional swarms',
      ctaText: 'Explore team coordination',
    },
    {
      title: 'Developers and engineers',
      summary: 'Connect custom REST APIs, webhooks, BYOK models, and MCP tool endpoints.',
      description:
        'Bring your own OpenAI, Anthropic, Gemini, or Groq API keys, configure custom BaseURL providers, and inspect every tool call and RunEvent payload.',
      icon: Code2,
      badge: 'Extensible architecture',
      ctaText: 'Inspect developer platform',
    },
  ];

  return (
    <section id="solutions" className="w-full py-16 sm:py-24 bg-surface-white border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-[6px] bg-surface-inset border border-border text-xs font-mono text-ink-muted">
            <span className="w-2 h-2 rounded-full bg-[#6A4C75]" aria-hidden="true" />
            <span>Audience solutions</span>
          </div>
          <h2 className="font-display font-medium text-2xl sm:text-3xl lg:text-4xl text-ink tracking-tight">
            Tailored governance for every stage of growth
          </h2>
          <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
            Whether launching your first inbox-gated agent or scaling multi-agent operations, Qwenton keeps humans in control.
          </p>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {audiences.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="p-6 sm:p-7 rounded-[16px] bg-surface-white border border-border hover:border-border-strong shadow-clay-button-subtle transition-colors space-y-5 flex flex-col justify-between min-w-0"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-[5px] bg-[#F2EDF5] border border-[#DFD4E3] text-[#53395C] font-medium">
                      {item.badge}
                    </span>
                    <div className="p-2 rounded-[8px] bg-surface-inset text-[#6A4C75]">
                      <Icon className="w-4 h-4" strokeWidth={1.5} />
                    </div>
                  </div>
                  <h3 className="font-display font-medium text-xl text-ink">
                    {item.title}
                  </h3>
                  <p className="text-xs font-medium text-[#53395C]">
                    {item.summary}
                  </p>
                  <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-border">
                  <Link
                    href="/signup"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#53395C] hover:text-ink transition-colors min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6A4C75]/45 rounded-[6px] px-1"
                  >
                    <span>{item.ctaText}</span>
                    <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
