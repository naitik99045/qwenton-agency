'use client';

import React from 'react';
import { Bot, GitFork, Users, ShieldCheck } from 'lucide-react';
import { AllRounderStudioShowcase } from './AllRounderStudioShowcase';

export function PlatformPrimitives() {
  const primitives = [
    {
      index: '01',
      title: 'Agent Studio',
      summary: 'Natural-language configuration with typed guardrails',
      description:
        'Describe an operational workflow in plain English. Qwenton compiles an inspectable specification defining triggers, permitted tools, knowledge boundaries, and mandatory approval thresholds before any run happens.',
      icon: Bot,
      rule: 'policy.requireApprovalWhen(action.type === "EXTERNAL_SEND")',
    },
    {
      index: '02',
      title: 'Visual Workflow Canvas',
      summary: 'Deterministic orchestration with schema validation',
      description:
        'Connect webhook listeners, LLM reasoning nodes, TypeScript or Python transforms, database queries, and firewall gates on a visual graph that validates payload schemas at each step.',
      icon: GitFork,
      rule: 'node("enrich_lead").pipe(schema.contact).to("approval_firewall")',
    },
    {
      index: '03',
      title: 'Workforce Swarms',
      summary: 'Coordinated parallel specialists with cycle caps',
      description:
        'Assign a coordinator agent to break complex research or triage tasks across specialized worker agents in parallel, sharing structured intermediate context with strict execution limits.',
      icon: Users,
      rule: 'swarm.limits({ maxSteps: 10, maxCycles: 3, concurrency: 3 })',
    },
    {
      index: '04',
      title: 'Approval Firewall',
      summary: 'Server-enforced sign-off before external mutations',
      description:
        'Sensitive operations never trust LLM prompts alone. The server intercepts outbound emails, CRM writes, refunds, and database alterations, surfacing an immutable payload digest for human approval.',
      icon: ShieldCheck,
      rule: 'checkpoint("#TX-89211").verifyDigest("sha256:7f83b165")',
    },
  ];

  return (
    <section id="platform" className="w-full py-16 sm:py-24 bg-surface-white border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-[6px] bg-surface-inset border border-border text-xs font-mono text-ink-muted">
            <span className="w-2 h-2 rounded-full bg-[#6A4C75]" aria-hidden="true" />
            <span>Platform architecture</span>
          </div>
          <h2 className="font-display font-medium text-2xl sm:text-3xl lg:text-4xl text-ink tracking-tight">
            Four building blocks for autonomous enterprise operations
          </h2>
          <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
            A cohesive foundation connecting agent design, visual pipeline execution, multi-agent coordination, and authoritative security boundaries.
          </p>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          {primitives.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.index}
                className="p-6 sm:p-7 rounded-[16px] bg-surface-white border border-border hover:border-border-strong shadow-clay-button-subtle transition-colors space-y-4 flex flex-col justify-between min-w-0"
              >
                <div className="space-y-3 min-w-0">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono text-[#53395C] font-medium">
                      Primitive {item.index}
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

                <div className="pt-3 border-t border-border min-w-0">
                  <code className="text-[11px] font-mono text-ink-muted bg-surface-inset px-2.5 py-1.5 rounded-[6px] block truncate">
                    {item.rule}
                  </code>
                </div>
              </div>
            );
          })}
        </div>

        {/* Studio Sandbox Live Demo Container */}
        <div id="studio" className="pt-10 border-t border-border space-y-6">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-mono text-[#53395C] font-medium">
              Interactive studio sandbox
            </span>
            <h3 className="font-display font-medium text-xl sm:text-2xl text-ink">
              Test the four platform pillars live in the browser
            </h3>
            <p className="text-xs sm:text-sm text-ink-muted">
              Explore the prompt compiler, visual workflow canvas, swarm coordinator, and approval firewall without creating an account.
            </p>
          </div>

          <AllRounderStudioShowcase />
        </div>
      </div>
    </section>
  );
}
