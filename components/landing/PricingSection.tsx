'use client';

import React from 'react';
import Link from 'next/link';
import { Check, ArrowRight } from 'lucide-react';

export function PricingSection() {
  const tiers = [
    {
      name: 'Normal (Free)',
      price: '₹0',
      period: 'free forever',
      summary: 'Explore Agent Studio and test governed workflows with zero credit card.',
      runs: '50 runs / month',
      agents: '2 active agents',
      storage: '25 MB Knowledge Hub storage',
      telegram: '1 Telegram coworker bot',
      overage: 'Execution pauses safely when quota is reached; zero surprise charges',
      modelCosts: 'Shared Groq and Gemini endpoints included (BYOK optional)',
      ssoVpc: 'Email and Google Sign-In included',
      supportLevel: 'Community and docs support',
      features: [
        '2 AI agents for sandboxed workflows',
        'Human Approval Firewall inbox',
        '1 connected Telegram bot for alerts',
        'Safe web research and Knowledge Hub',
      ],
      ctaText: 'Start building free',
      ctaHref: '/signup',
      ctaVariant: 'outline' as const,
      highlight: false,
    },
    {
      name: 'Lite Coworker',
      price: '₹99',
      period: 'per month',
      summary: 'For solo operators scaling routine support and research automation.',
      runs: '300 runs / month',
      agents: '4 active agents',
      storage: '100 MB Knowledge Hub storage',
      telegram: '1 Telegram coworker bot',
      overage: 'Safe quota halt with 1-click plan upgrade in Billing',
      modelCosts: 'Priority LLM streaming included or connect BYOK keys',
      ssoVpc: 'Email and Google Sign-In included',
      supportLevel: 'Standard email support',
      features: [
        '4 active AI agents',
        'Priority LLM streaming responses',
        '100 MB indexed Knowledge Hub',
        'Gmail, Slack, and Notion connectors',
      ],
      ctaText: 'Choose Lite plan',
      ctaHref: '/pricing',
      ctaVariant: 'outline' as const,
      highlight: false,
    },
    {
      name: 'Pro Coworker',
      price: '₹299',
      period: 'per month',
      summary: 'For growing teams running scheduled routines and firewall approvals.',
      runs: '1,000 runs / month',
      agents: '9 active agents',
      storage: '500 MB Knowledge Hub storage',
      telegram: '3 Telegram coworker bots',
      overage: 'Safe quota halt or instant upgrade to Ultra Business',
      modelCosts: 'Priority model routing plus zero-markup BYOK support',
      ssoVpc: 'Email and Google Sign-In included',
      supportLevel: 'Priority support and audit export',
      features: [
        '9 active AI agents',
        'Automated scheduled cron routines',
        '500 MB document extraction',
        'Priority audit logging and trace export',
      ],
      ctaText: 'Choose Pro plan',
      ctaHref: '/pricing',
      ctaVariant: 'primary' as const,
      highlight: true,
      badge: 'Most popular',
    },
    {
      name: 'Ultra Business',
      price: '₹599',
      period: 'per month',
      summary: 'Maximum agent capacity, custom model BaseURLs, and enterprise scoping.',
      runs: '5,000 runs / month',
      agents: '15 active agents',
      storage: '2 GB Knowledge Hub storage',
      telegram: '5 Telegram coworker bots',
      overage: 'Custom quota expansion available via enterprise sales',
      modelCosts: 'Custom BaseURL and BYOK API keys with zero platform markup',
      ssoVpc: 'Dedicated VPC and custom SSO scoped via enterprise sales',
      supportLevel: 'Dedicated priority queue and onboarding',
      features: [
        '15 dedicated AI agents',
        'Custom BaseURL and BYOK model override',
        'Multi-channel Slack and Telegram gates',
        '2 GB Knowledge Hub storage',
      ],
      ctaText: 'Talk to enterprise sales',
      ctaHref: '/pricing?plan=ultra',
      ctaVariant: 'outline' as const,
      highlight: false,
    },
  ];

  return (
    <section id="pricing" className="w-full py-16 sm:py-24 bg-surface-white border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-[6px] bg-surface-inset border border-border text-xs font-mono text-ink-muted">
            <span className="w-2 h-2 rounded-full bg-[#6A4C75]" aria-hidden="true" />
            <span>Transparent pricing</span>
          </div>
          <h2 className="font-display font-medium text-2xl sm:text-3xl lg:text-4xl text-ink tracking-tight">
            Predictable pricing for governed AI operations
          </h2>
          <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
            Aligned directly with runtime agent entitlements: Normal (2), Lite (4), Pro (9), and Ultra (15). Monthly billing with zero surprise overage fees; annual enterprise invoicing is available on request.
          </p>
        </div>

        {/* 4 Tier Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {tiers.map((tier) => (
            <div
              key={tier.name}
              className={`p-6 rounded-[16px] border flex flex-col justify-between transition-colors min-w-0 ${
                tier.highlight
                  ? 'bg-surface-white border-[#6A4C75] shadow-clay-card'
                  : 'bg-surface-white border-border hover:border-border-strong shadow-clay-button-subtle'
              }`}
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display font-medium text-lg text-ink">
                    {tier.name}
                  </h3>
                  {tier.badge && (
                    <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-[#6A4C75] text-[#FCFDFA] font-medium shrink-0">
                      {tier.badge}
                    </span>
                  )}
                </div>

                <div>
                  <div className="flex items-baseline gap-1.5">
                    <span className="font-display font-medium text-3xl sm:text-4xl text-ink tracking-tight tabular-nums">
                      {tier.price}
                    </span>
                    <span className="text-xs font-mono text-ink-muted">
                      / {tier.period}
                    </span>
                  </div>
                  <p className="text-xs text-ink-muted mt-2 leading-relaxed">
                    {tier.summary}
                  </p>
                </div>

                {/* Hard Runtime Quotas */}
                <div className="pt-3 border-t border-border space-y-1.5 text-xs font-mono tabular-nums">
                  <div className="text-ink font-medium">{tier.agents}</div>
                  <div className="text-ink-muted">{tier.runs}</div>
                  <div className="text-ink-muted">{tier.storage}</div>
                  <div className="text-ink-muted">{tier.telegram}</div>
                </div>

                {/* Governance & Billing Clarity */}
                <div className="pt-3 border-t border-border space-y-1.5 text-[11px] text-ink-muted leading-relaxed">
                  <div>
                    <span className="font-medium text-ink">Model costs: </span>
                    {tier.modelCosts}
                  </div>
                  <div>
                    <span className="font-medium text-ink">Access and VPC: </span>
                    {tier.ssoVpc}
                  </div>
                  <div>
                    <span className="font-medium text-ink">Support: </span>
                    {tier.supportLevel}
                  </div>
                </div>

                {/* Feature Bullet Points */}
                <div className="pt-3 border-t border-border space-y-2">
                  <span className="text-[11px] font-mono text-ink-muted block">
                    Included capabilities
                  </span>
                  <ul className="space-y-2 text-xs text-ink-muted">
                    {tier.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2">
                        <Check
                          className="w-3.5 h-3.5 text-[#2A7258] shrink-0 mt-0.5"
                          strokeWidth={2}
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Bottom CTA */}
              <div className="pt-6 border-t border-border mt-6 space-y-2.5">
                <Link
                  href={tier.ctaHref}
                  className={`w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-[8px] text-xs sm:text-sm font-medium transition-colors min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6A4C75]/45 ${
                    tier.ctaVariant === 'primary'
                      ? 'bg-[#16382C] text-[#FCFDFA] hover:bg-[#2A7258] shadow-clay-button'
                      : 'border border-border-strong bg-surface-white text-ink hover:bg-surface-panel'
                  }`}
                >
                  <span>{tier.ctaText}</span>
                  <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                </Link>
                <span className="text-[11px] font-mono text-ink-muted block text-center leading-snug">
                  {tier.overage}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 text-center">
          <Link
            href="/pricing"
            className="inline-flex items-center gap-1.5 text-xs font-mono text-[#53395C] hover:text-ink transition-colors min-h-[44px] px-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6A4C75]/45 rounded-[6px]"
          >
            <span>Compare full plan specifications on the pricing page</span>
            <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
          </Link>
        </div>
      </div>
    </section>
  );
}
