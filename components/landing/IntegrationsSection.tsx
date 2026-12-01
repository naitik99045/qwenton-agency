'use client';

import React, { useRef, useState } from 'react';
import Link from 'next/link';
import {
  Check,
  Minus,
  ShieldCheck,
  Lock,
  MessageSquare,
  FolderOpen,
  Sparkles,
  Cpu,
  ArrowRight,
} from 'lucide-react';

interface IntegrationCapabilityTool {
  name: string;
  category: string;
  auth: string;
  capabilities: {
    read: boolean;
    draft: boolean;
    write: boolean;
    send: boolean;
    delete: boolean;
    requireApproval: boolean;
  };
}

type IntegrationDeptKey = 'messaging' | 'productivity' | 'research' | 'models';
const DEPT_KEYS: IntegrationDeptKey[] = ['messaging', 'productivity', 'research', 'models'];

export function IntegrationsSection() {
  const [activeDepartment, setActiveDepartment] = useState<IntegrationDeptKey>('messaging');
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const departments: Record<
    IntegrationDeptKey,
    {
      label: string;
      icon: typeof MessageSquare;
      tools: IntegrationCapabilityTool[];
    }
  > = {
    messaging: {
      label: 'Communication & Messaging',
      icon: MessageSquare,
      tools: [
        {
          name: 'Gmail & Business Email',
          category: 'Outbound & replies',
          auth: 'OAuth 2.0 / App Password',
          capabilities: {
            read: true,
            draft: true,
            write: false,
            send: true,
            delete: false,
            requireApproval: true,
          },
        },
        {
          name: 'Slack Workspace',
          category: 'Team channels & alerts',
          auth: 'OAuth 2.0 / Bot Token',
          capabilities: {
            read: true,
            draft: true,
            write: true,
            send: true,
            delete: false,
            requireApproval: true,
          },
        },
        {
          name: 'Telegram Coworker Bot',
          category: 'Messaging & approval alerts',
          auth: 'BotFather HTTP Token',
          capabilities: {
            read: true,
            draft: true,
            write: false,
            send: true,
            delete: false,
            requireApproval: true,
          },
        },
      ],
    },
    productivity: {
      label: 'Productivity & Cloud',
      icon: FolderOpen,
      tools: [
        {
          name: 'Notion Workspace',
          category: 'Docs & task databases',
          auth: 'Internal Integration Secret',
          capabilities: {
            read: true,
            draft: true,
            write: true,
            send: false,
            delete: false,
            requireApproval: false,
          },
        },
        {
          name: 'Google Drive & Sheets',
          category: 'Files & spreadsheets',
          auth: 'OAuth 2.0 / API Key',
          capabilities: {
            read: true,
            draft: true,
            write: false,
            send: false,
            delete: false,
            requireApproval: true,
          },
        },
        {
          name: 'Google Calendar',
          category: 'Scheduling & invites',
          auth: 'OAuth 2.0 / API Key',
          capabilities: {
            read: true,
            draft: true,
            write: true,
            send: true,
            delete: false,
            requireApproval: true,
          },
        },
        {
          name: 'Vercel',
          category: 'Preview & deployments',
          auth: 'Personal Access Token',
          capabilities: {
            read: true,
            draft: false,
            write: true,
            send: false,
            delete: false,
            requireApproval: true,
          },
        },
      ],
    },
    research: {
      label: 'Research, SEO & Social',
      icon: Sparkles,
      tools: [
        {
          name: 'Perplexity AI (Sonar)',
          category: 'Cited web research',
          auth: 'API Key Vault',
          capabilities: {
            read: true,
            draft: true,
            write: false,
            send: false,
            delete: false,
            requireApproval: false,
          },
        },
        {
          name: 'Similarweb & Ahrefs',
          category: 'Traffic & SEO audits',
          auth: 'REST API Keys',
          capabilities: {
            read: true,
            draft: false,
            write: false,
            send: false,
            delete: false,
            requireApproval: false,
          },
        },
        {
          name: 'Meta Ads & Instagram',
          category: 'Campaigns & social publishing',
          auth: 'Meta OAuth / Graph Token',
          capabilities: {
            read: true,
            draft: true,
            write: true,
            send: true,
            delete: false,
            requireApproval: true,
          },
        },
        {
          name: 'Canva & Figma',
          category: 'Creative briefs & tokens',
          auth: 'Developer API Keys',
          capabilities: {
            read: true,
            draft: true,
            write: false,
            send: false,
            delete: false,
            requireApproval: false,
          },
        },
      ],
    },
    models: {
      label: 'AI Models & Custom Extensions',
      icon: Cpu,
      tools: [
        {
          name: 'OpenAI, Anthropic & Gemini',
          category: 'Frontier reasoning (BYOK)',
          auth: 'Encrypted Server Key Vault',
          capabilities: {
            read: true,
            draft: true,
            write: false,
            send: false,
            delete: false,
            requireApproval: false,
          },
        },
        {
          name: 'Groq & Hugging Face',
          category: 'Fast & open-weight inference',
          auth: 'Encrypted Server Key Vault',
          capabilities: {
            read: true,
            draft: true,
            write: false,
            send: false,
            delete: false,
            requireApproval: false,
          },
        },
        {
          name: 'Custom REST, Webhooks & MCP',
          category: 'CRM, billing & SQL endpoints',
          auth: 'Custom Headers / HMAC / SSE',
          capabilities: {
            read: true,
            draft: true,
            write: true,
            send: true,
            delete: true,
            requireApproval: true,
          },
        },
      ],
    },
  };

  const handleTabKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, idx: number) => {
    let nextIdx: number | null = null;
    if (e.key === 'ArrowRight') nextIdx = (idx + 1) % DEPT_KEYS.length;
    else if (e.key === 'ArrowLeft')
      nextIdx = (idx - 1 + DEPT_KEYS.length) % DEPT_KEYS.length;
    else if (e.key === 'Home') nextIdx = 0;
    else if (e.key === 'End') nextIdx = DEPT_KEYS.length - 1;

    if (nextIdx !== null) {
      e.preventDefault();
      setActiveDepartment(DEPT_KEYS[nextIdx]);
      tabRefs.current[nextIdx]?.focus();
    }
  };

  const current = departments[activeDepartment];

  const capabilityList: Array<{
    key: keyof IntegrationCapabilityTool['capabilities'];
    label: string;
    isGate?: boolean;
  }> = [
    { key: 'read', label: 'Read' },
    { key: 'draft', label: 'Draft' },
    { key: 'write', label: 'Write' },
    { key: 'send', label: 'Send' },
    { key: 'delete', label: 'Delete' },
    { key: 'requireApproval', label: 'Require approval', isGate: true },
  ];

  return (
    <section id="integrations" className="w-full py-16 sm:py-20 bg-canvas border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-[6px] bg-surface-inset border border-border text-xs font-mono text-ink-muted">
            <span className="w-2 h-2 rounded-full bg-[#6A4C75]" aria-hidden="true" />
            <span>Integrations vault</span>
          </div>
          <h2 className="font-display font-medium text-2xl sm:text-3xl lg:text-4xl text-ink tracking-tight">
            Connect the tools your team already uses
          </h2>
          <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
            Built directly on the connectors in the Qwenton Integrations Vault, plus custom REST, webhook, and MCP endpoints for internal business systems.
          </p>
        </div>

        {/* Category Tabs */}
        <div
          role="tablist"
          aria-label="Integration categories"
          className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-8"
        >
          {DEPT_KEYS.map((key, idx) => {
            const dept = departments[key];
            const Icon = dept.icon;
            const isSelected = activeDepartment === key;
            return (
              <button
                key={key}
                ref={(el) => {
                  tabRefs.current[idx] = el;
                }}
                id={`integrations-tab-${key}`}
                type="button"
                role="tab"
                tabIndex={isSelected ? 0 : -1}
                aria-selected={isSelected}
                aria-controls={`integrations-panel-${key}`}
                onClick={() => setActiveDepartment(key)}
                onKeyDown={(e) => handleTabKeyDown(e, idx)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-[8px] text-xs sm:text-sm font-medium transition-colors min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6A4C75]/45 ${
                  isSelected
                    ? 'bg-[#6A4C75] text-[#FCFDFA] shadow-clay-button'
                    : 'bg-surface-white text-ink border border-border-strong hover:bg-surface-panel'
                }`}
              >
                <Icon
                  className={`w-4 h-4 ${isSelected ? 'text-[#FCFDFA]' : 'text-ink-muted'}`}
                  strokeWidth={1.5}
                />
                <span>{dept.label}</span>
              </button>
            );
          })}
        </div>

        {/* Tool Capability Matrix Grid */}
        <div
          id={`integrations-panel-${activeDepartment}`}
          role="tabpanel"
          aria-labelledby={`integrations-tab-${activeDepartment}`}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8"
        >
          {current.tools.map((tool) => (
            <div
              key={tool.name}
              className="p-5 rounded-[12px] bg-surface-white border border-border shadow-clay-button-subtle space-y-4 flex flex-col justify-between min-w-0"
            >
              <div className="space-y-1.5 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-display font-medium text-base text-ink">
                    {tool.name}
                  </h3>
                  <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-surface-inset text-ink-muted shrink-0">
                    {tool.category}
                  </span>
                </div>
                <div className="text-xs font-mono text-ink-muted">
                  Auth: {tool.auth}
                </div>
              </div>

              {/* Capability Matrix */}
              <div className="space-y-2 pt-3 border-t border-border">
                <span className="text-[11px] font-mono text-ink-muted block">
                  Capability matrix
                </span>
                <div className="grid grid-cols-2 gap-1.5 text-xs font-mono">
                  {capabilityList.map((cap) => {
                    const enabled = tool.capabilities[cap.key];
                    if (cap.isGate) {
                      return (
                        <span
                          key={cap.key}
                          className={`inline-flex items-center gap-1.5 px-2 py-1 rounded-[5px] text-[11px] border ${
                            enabled
                              ? 'bg-[#F2EDF5] border-[#DFD4E3] text-[#53395C] font-medium'
                              : 'bg-surface-white border-border text-ink-muted'
                          }`}
                        >
                          <ShieldCheck
                            className={`w-3.5 h-3.5 shrink-0 ${
                              enabled ? 'text-[#6A4C75]' : 'text-ink-muted'
                            }`}
                            strokeWidth={1.5}
                          />
                          <span className="truncate">
                            {cap.label}
                            {!enabled ? ' (off)' : ''}
                          </span>
                        </span>
                      );
                    }
                    return (
                      <span
                        key={cap.key}
                        className={`inline-flex items-center gap-1.5 px-2 py-1 rounded-[5px] text-[11px] border ${
                          enabled
                            ? 'bg-surface-inset border-border text-ink'
                            : 'bg-surface-white border-border text-ink-muted line-through'
                        }`}
                      >
                        {enabled ? (
                          <Check className="w-3.5 h-3.5 text-[#2A7258] shrink-0" strokeWidth={2} />
                        ) : (
                          <Minus className="w-3.5 h-3.5 text-ink-muted shrink-0" strokeWidth={1.5} />
                        )}
                        <span>{cap.label}</span>
                      </span>
                    );
                  })}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Factual Vault & Custom REST / Webhook / MCP Transparency Note */}
        <div className="p-5 rounded-[12px] bg-surface-white border border-border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-ink-muted leading-relaxed">
          <div className="flex items-start gap-3.5">
            <Lock className="w-4 h-4 text-[#6A4C75] shrink-0 mt-0.5" strokeWidth={1.5} />
            <div>
              <span className="font-mono font-medium text-ink block mb-0.5">
                Server-only credential vault and custom REST, Webhook, and MCP tools
              </span>
              <p>
                Native connectors match the live Qwenton Integrations Vault, encrypted with AES-256 on the server and never exposed to client browsers. External CRMs, ticketing queues, billing gateways, and databases connect cleanly via customer-configured REST APIs, webhooks, or Model Context Protocol (MCP) tools under the same Approval Firewall rules.
              </p>
            </div>
          </div>
          <Link
            href="/integrations"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-[8px] border border-border-strong bg-surface-white hover:bg-surface-panel text-ink font-medium whitespace-nowrap min-h-[44px] shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6A4C75]/45"
          >
            <span>Explore Integrations Vault</span>
            <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
          </Link>
        </div>
      </div>
    </section>
  );
}
