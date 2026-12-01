'use client';

import React from 'react';
import Link from 'next/link';
import {
  ShieldCheck,
  Lock,
  Server,
  Key,
  Users,
  FileCode,
  Cpu,
  Shield,
  AlertTriangle,
  Activity,
  FileCheck,
} from 'lucide-react';

export function TrustCenterSection() {
  const trustModules = [
    {
      title: 'Data processing and retention',
      summary:
        'Zero model training on private workspace data or direct messages. You retain full ownership and can disconnect tools or delete workspace history anytime.',
      icon: Server,
    },
    {
      title: 'Encryption standards',
      summary:
        'HTTPS/TLS enforced in transit. Integration secrets and API credentials are encrypted using AES-256 at rest before storage.',
      icon: Lock,
    },
    {
      title: 'Tenant isolation',
      summary:
        'User-scoped database queries partition agents, knowledge files, runs, memories, and approvals by authenticated ownerUid with no cross-tenant sharing.',
      icon: ShieldCheck,
    },
    {
      title: 'Credential security',
      summary:
        'Server-only credential storage keeps Gmail, Slack, Telegram, Meta, and LLM API keys masked from client browsers at all times.',
      icon: Key,
    },
    {
      title: 'Authentication and SSO readiness',
      summary:
        'Email/password and Google Sign-In backed by Firebase session verification. Dedicated SSO/SCIM provisioning is scoped on Enterprise contracts.',
      icon: Users,
    },
    {
      title: 'Audit-log traceability',
      summary:
        'Server audit events record integration configurations, approval decisions, and execution traces with immutable RunEvent histories.',
      icon: FileCode,
    },
    {
      title: 'Model provider flexibility',
      summary:
        'Connect OpenAI, Anthropic Claude, Google Gemini, Groq, or custom BaseURL endpoints with zero training on your workspace data.',
      icon: Cpu,
    },
    {
      title: 'Infrastructure subprocessors',
      summary:
        'Core hosting relies on Firebase Authentication/Firestore/RTDB and your chosen model or integration APIs, documented clearly in workspace policies.',
      icon: Shield,
    },
    {
      title: 'Incident response and revocation',
      summary:
        'Immediate credential revocation via Integrations Vault deletion and instant run cancellation through the runtime control API.',
      icon: AlertTriangle,
    },
    {
      title: 'System health and reliability',
      summary:
        'Backed by a live health endpoint (/api/health), structured error taxonomy, and quota guards that pause safely rather than failing silently.',
      icon: Activity,
    },
    {
      title: 'Compliance and DPA posture',
      summary:
        'Public Privacy Policy and Terms of Service available below. Third-party SOC 2, ISO 27001, or HIPAA certifications are not claimed; DPA review is available on request.',
      icon: FileCheck,
    },
  ];

  return (
    <section id="governance" className="w-full py-16 sm:py-24 bg-canvas border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-[6px] bg-surface-inset border border-border text-xs font-mono text-ink-muted">
            <span className="w-2 h-2 rounded-full bg-[#6A4C75]" aria-hidden="true" />
            <span>Governance and trust center</span>
          </div>
          <h2 className="font-display font-medium text-2xl sm:text-3xl lg:text-4xl text-ink tracking-tight">
            Enterprise governance and data security architecture
          </h2>
          <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
            Factual controls implemented across the Qwenton authentication, vault, quota, and approval layers.
          </p>
        </div>

        {/* 11 Modules Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {trustModules.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="p-5 sm:p-6 rounded-[12px] bg-surface-white border border-border shadow-clay-button-subtle space-y-2.5 flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="font-display font-medium text-base text-ink">
                      {item.title}
                    </h3>
                    <div className="p-1.5 rounded-[6px] bg-surface-inset text-[#6A4C75] shrink-0">
                      <Icon className="w-4 h-4" strokeWidth={1.5} />
                    </div>
                  </div>
                  <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
                    {item.summary}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Factual Disclaimer Card with Direct Links to Real Legal Routes */}
        <div className="mt-8 p-5 rounded-[12px] bg-surface-white border border-border flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-ink-muted leading-relaxed">
          <div className="flex items-start gap-3">
            <ShieldCheck className="w-4 h-4 text-[#2A7258] shrink-0 mt-0.5" strokeWidth={1.5} />
            <span>
              Qwenton reports its implemented controls honestly. Formal third-party attestations such as SOC 2 Type II, ISO 27001, and HIPAA are not yet issued; all credential handling, encryption, and data deletion policies are governed under our published privacy and service terms.
            </span>
          </div>
          <div className="flex items-center gap-3 shrink-0 font-mono">
            <Link href="/privacy" className="text-[#53395C] hover:underline font-medium">
              Privacy Policy
            </Link>
            <span className="w-px h-3 bg-border-strong" aria-hidden="true" />
            <Link href="/terms" className="text-[#53395C] hover:underline font-medium">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
