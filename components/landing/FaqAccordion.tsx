'use client';

import React, { useState, useRef } from 'react';

export function FaqAccordion() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  const buttonRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const faqs = [
    {
      q: 'How does the Approval Firewall work?',
      a: 'Sensitive tool actions flagged with requiresApproval are intercepted on the server in the agent runtime loop before external execution. A pending approval record and payload preview are created so an authorized human can approve or reject the action in the Web Inbox, Slack, or Telegram.',
    },
    {
      q: 'Can agents send emails without approval?',
      a: 'No by default. Tools like Gmail dispatch, Slack channel posts, Telegram sends, Calendar invites, and Meta publishing are marked with requiresApproval in the tool catalog so they pause at the server boundary until signed off.',
    },
    {
      q: 'Can I use Qwenton without engineering support?',
      a: 'Yes. Operators can configure agents in plain language, upload policy documents to the Knowledge Hub, connect OAuth tools in the Integrations Vault, and review pending actions in one-click approval cards without writing code.',
    },
    {
      q: 'Which models and providers are supported?',
      a: 'Qwenton supports OpenAI, Anthropic Claude, Google Gemini, Groq, and Hugging Face, plus custom BaseURL overrides so teams can connect open-weight or self-hosted endpoints via BYOK.',
    },
    {
      q: 'How is private company data isolated?',
      a: 'Database queries partition agents, conversations, uploaded files, document chunks, memories, and approvals by authenticated ownerUid. Credentials are encrypted with AES-256 on the server and never sent to client browsers.',
    },
    {
      q: 'How do connectors and credentials work?',
      a: 'API keys, OAuth credentials, and bot tokens are saved through the server-only Integrations API and masked in responses. Custom external CRMs, billing webhooks, and internal databases connect via customer-configured REST APIs, webhooks, or MCP endpoints.',
    },
    {
      q: 'Can Qwenton handle phone or voice workflows?',
      a: 'Qwenton focuses on digital operational workflows such as email, Slack, Telegram, documents, calendars, web research, webhooks, and API actions. Live telephony, PBX phone trees, and call-center voice routing are not supported.',
    },
    {
      q: 'What happens when an agent fails?',
      a: 'Runtime failures return structured errors from Qwenton error taxonomy (such as TransientError, IntegrationError, or QuotaLimitError) with explicit recovery actions. Run execution halts cleanly without performing unapproved external writes.',
    },
    {
      q: 'Can executions be replayed or rolled back?',
      a: 'Every run logs sequential RunEvent entries (thoughts, tool calls, tool results, and approval triggers) alongside audit events so operators can inspect exact inputs, cancel active runs, and verify outcomes before repeating in sandbox mode.',
    },
    {
      q: 'How are run costs calculated?',
      a: 'Plans include monthly run quotas (50 on Normal, 300 on Lite, 1,000 on Pro, and 5,000 on Ultra) and bounded per-run step limits (max 10 steps). You can also supply your own provider API keys in Settings or the Integrations Vault with zero platform markup.',
    },
    {
      q: 'What is included in each pricing plan?',
      a: 'Normal (Free) includes 2 active agents and 50 monthly runs. Lite Coworker provides 4 agents and 300 runs. Pro Coworker unlocks 9 agents, 1,000 runs, and scheduled routines. Ultra Business scales to 15 agents, 5,000 runs, 2 GB storage, and custom BaseURL BYOK.',
    },
    {
      q: 'Is there a public API or MCP support?',
      a: 'Yes. Qwenton exposes authenticated REST routes for agents, runs, approvals, webhooks, and embeddable widgets, and supports connecting external Model Context Protocol (MCP) tools and custom REST endpoints.',
    },
  ];

  const handleToggle = (idx: number) => {
    setOpenIdx(openIdx === idx ? null : idx);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, idx: number) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      const next = (idx + 1) % faqs.length;
      buttonRefs.current[next]?.focus();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      const prev = (idx - 1 + faqs.length) % faqs.length;
      buttonRefs.current[prev]?.focus();
    } else if (e.key === 'Home') {
      e.preventDefault();
      buttonRefs.current[0]?.focus();
    } else if (e.key === 'End') {
      e.preventDefault();
      buttonRefs.current[faqs.length - 1]?.focus();
    }
  };

  return (
    <section id="faq" className="w-full py-16 sm:py-24 bg-canvas border-t border-border">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center mb-12 sm:mb-14 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-[6px] bg-surface-inset border border-border text-xs font-mono text-ink-muted">
            <span className="w-2 h-2 rounded-full bg-[#6A4C75]" aria-hidden="true" />
            <span>Frequently asked questions</span>
          </div>
          <h2 className="font-display font-medium text-2xl sm:text-3xl lg:text-4xl text-ink tracking-tight">
            Common questions about governed AI workflows
          </h2>
          <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
            Direct answers on the Approval Firewall, integrations, data isolation, and plan quotas.
          </p>
        </div>

        {/* 12 Accessible Accordion Items */}
        <div className="space-y-3">
          {faqs.map((faq, idx) => {
            const isOpen = openIdx === idx;
            const buttonId = `faq-btn-${idx}`;
            const regionId = `faq-region-${idx}`;
            return (
              <div
                key={faq.q}
                className="rounded-[12px] bg-surface-white border border-border transition-colors shadow-clay-button-subtle overflow-hidden"
              >
                <button
                  ref={(el) => {
                    buttonRefs.current[idx] = el;
                  }}
                  id={buttonId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={regionId}
                  onClick={() => handleToggle(idx)}
                  onKeyDown={(e) => handleKeyDown(e, idx)}
                  className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-4 text-sm sm:text-base font-medium text-ink hover:text-[#53395C] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6A4C75]/45 min-h-[48px]"
                >
                  <span>{faq.q}</span>
                  {/* Crisp +/- SVG Icon with smooth bar rotation */}
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="none"
                    aria-hidden="true"
                    className={`shrink-0 transition-transform duration-200 ${
                      isOpen ? 'text-[#6A4C75]' : 'text-ink-muted'
                    }`}
                  >
                    <line
                      x1="3"
                      y1="8"
                      x2="13"
                      y2="8"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                    <line
                      x1="8"
                      y1="3"
                      x2="8"
                      y2="13"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      className={`origin-center transition-transform duration-200 ${
                        isOpen ? 'rotate-90 scale-y-0 opacity-0' : 'rotate-0 scale-y-100 opacity-100'
                      }`}
                    />
                  </svg>
                </button>

                {isOpen && (
                  <div
                    id={regionId}
                    role="region"
                    aria-labelledby={buttonId}
                    className="px-4 pb-4 sm:px-5 sm:pb-5 pt-0 text-xs sm:text-sm text-ink-muted leading-relaxed border-t border-border mt-1"
                  >
                    <p className="pt-3">{faq.a}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
