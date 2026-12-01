'use client';

import React, { useState, useEffect } from 'react';
import {
  Play,
  Pause,
  ChevronLeft,
  ChevronRight,
  Terminal,
  FileText,
} from 'lucide-react';

const STEP_DURATION_SECONDS = 15;

export function ProductWalkthrough() {
  const [activeStep, setActiveStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showTranscript, setShowTranscript] = useState(true);

  const steps = [
    {
      number: '01',
      title: 'Describe the business outcome',
      summary:
        'Enter plain-language instructions; Qwenton translates intent into tools and schema boundaries.',
      terminalTitle: 'prompt_compiler.ts',
      terminalSnippet: `> qwenton build "When an enterprise inquiry arrives, research account context via Perplexity, draft a proposal in Gmail, and pause before sending."
[compiler] Generated agent: "Enterprise Proposal Sentinel"
[compiler] Permissions declared: Knowledge:Read, Perplexity:Read, Gmail:Send(Gated)`,
      transcript:
        'The operator enters plain-English instructions into Agent Studio. Qwenton analyzes the goal, binds relevant tools and knowledge documents, and configures explicit action boundaries before anything executes.',
    },
    {
      number: '02',
      title: 'Review generated tools and permissions',
      summary:
        'Inspect granular action controls for Read, Draft, Write, Send, and Delete before activation.',
      terminalTitle: 'policy_manifest.json',
      terminalSnippet: `{
  "agent": "Enterprise Proposal Sentinel",
  "permissions": {
    "knowledgeHub": ["READ"],
    "notion": ["READ", "DRAFT"],
    "gmail": ["DRAFT", "REQUIRE_APPROVAL_ON_SEND"],
    "webhook": ["REQUIRE_APPROVAL_ON_WRITE"]
  },
  "gateThreshold": "EXTERNAL_MUTATION"
}`,
      transcript:
        'Before running against live accounts, the operator reviews the permission manifest. Read and draft actions are separated cleanly from sensitive external sends and state mutations.',
    },
    {
      number: '03',
      title: 'Run safely in the sandbox',
      summary:
        'Execute dry runs with simulated records before connecting production tools.',
      terminalTitle: 'sandbox_runner.log',
      terminalSnippet: `[sandbox] Sample input loaded: Inquiry "s.chen@acme.com" ($24,000 SOW)
[sandbox] Step 1: Knowledge Hub search -> pricing spec matched (42ms)
[sandbox] Step 2: Proposal draft -> SOW template populated (110ms)
[sandbox] Dry run complete. 0 external emails or writes dispatched.`,
      transcript:
        'The workflow executes inside a sandboxed run loop. Teams verify agent reasoning, payload formatting, and latency with zero risk of sending unverified customer communications.',
    },
    {
      number: '04',
      title: 'Inspect the execution trace',
      summary:
        'Audit model selection, tool calls, latency, and step-by-step logic in real time.',
      terminalTitle: 'telemetry_trace.txt',
      terminalSnippet: `Trace ID: run_90214_alpha
Duration: 812ms | Model: Claude 3.5 Sonnet | Max steps cap: 10
Step 1: tool_call search_knowledge (180ms) -> success
Step 2: tool_call generate_report (410ms) -> success
Step 3: approval_required send_gmail_message (Held at server gate)`,
      transcript:
        'Every run emits structured RunEvent records capturing thoughts, tool calls, tool results, and approval triggers so operators can verify exactly why each step occurred.',
    },
    {
      number: '05',
      title: 'Approve or reject sensitive actions',
      summary:
        'One-click authorization through the Web Approvals Inbox, Slack, or Telegram.',
      terminalTitle: 'firewall_approval.json',
      terminalSnippet: `{
  "approvalId": "apr_88201",
  "status": "APPROVED_BY_HUMAN",
  "approver": "sales-director@company.com",
  "actionType": "send_gmail_message",
  "digest": "sha256:7f83b165"
}`,
      transcript:
        'When the agent calls a gated tool, the server pauses execution and creates a pending approval record. An authorized person approves or rejects the exact staged payload in one click.',
    },
  ];

  // Stop playback cleanly outside state updater when reaching the final step
  useEffect(() => {
    if (isPlaying && activeStep >= steps.length - 1) {
      const endTimer = setTimeout(() => {
        setIsPlaying(false);
      }, 4500);
      return () => clearTimeout(endTimer);
    }
  }, [isPlaying, activeStep, steps.length]);

  useEffect(() => {
    if (!isPlaying) return;
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setIsPlaying(false);
      return;
    }
    if (activeStep >= steps.length - 1) return;

    const timer = setInterval(() => {
      setActiveStep((prev) => (prev < steps.length - 1 ? prev + 1 : prev));
    }, 4500);
    return () => clearInterval(timer);
  }, [isPlaying, activeStep, steps.length]);

  const handleTogglePlay = () => {
    if (isPlaying) {
      setIsPlaying(false);
      return;
    }
    if (activeStep >= steps.length - 1) {
      setActiveStep(0);
    }
    setIsPlaying(true);
  };

  const current = steps[activeStep];
  const totalSeconds = steps.length * STEP_DURATION_SECONDS;
  const elapsedSeconds = (activeStep + 1) * STEP_DURATION_SECONDS;
  const formatTime = (sec: number) => {
    const mins = Math.floor(sec / 60);
    const rem = sec % 60;
    return `${mins}:${String(rem).padStart(2, '0')}`;
  };

  return (
    <section id="walkthrough" className="w-full py-16 sm:py-20 bg-surface-white border-y border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-[6px] bg-surface-inset border border-border text-xs font-mono text-ink-muted">
            <span className="w-2 h-2 rounded-full bg-[#6A4C75]" aria-hidden="true" />
            <span>Guided walkthrough</span>
          </div>
          <h2 className="font-display font-medium text-2xl sm:text-3xl lg:text-4xl text-ink tracking-tight">
            From plain English to controlled execution
          </h2>
          <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
            Five sequential steps move natural-language instructions into sandboxed execution and human-approved actions.
          </p>
        </div>

        {/* 5 Step Selector Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 mb-8">
          {steps.map((st, idx) => {
            const isSelected = activeStep === idx;
            return (
              <button
                key={st.number}
                type="button"
                onClick={() => {
                  setActiveStep(idx);
                  setIsPlaying(false);
                }}
                className={`p-3.5 rounded-[10px] text-left border transition-colors min-h-[64px] min-w-0 flex flex-col justify-between focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6A4C75]/45 ${
                  isSelected
                    ? 'bg-[#F2EDF5] border-[#6A4C75] text-ink shadow-clay-button-subtle'
                    : 'bg-surface-white border-border hover:border-border-strong text-ink-muted'
                }`}
              >
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className={isSelected ? 'text-[#53395C] font-medium' : 'text-ink-muted'}>
                    Step {st.number}
                  </span>
                  {isSelected && <span className="w-2 h-2 rounded-full bg-[#6A4C75]" />}
                </div>
                <div className="text-xs font-medium text-ink mt-1.5 leading-snug">
                  {st.title}
                </div>
              </button>
            );
          })}
        </div>

        {/* Interactive 75-Second Step Player Container */}
        <div className="p-6 sm:p-8 rounded-[16px] bg-canvas border border-border shadow-clay-card grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Column: Step Description, Timeline Bar & Playback Controls */}
          <div className="lg:col-span-5 space-y-6 min-w-0">
            <div className="space-y-2">
              <span className="text-xs font-mono text-[#53395C] font-medium">
                Step {current.number} of 05
              </span>
              <h3 className="font-display font-medium text-xl sm:text-2xl text-ink">
                {current.title}
              </h3>
              <p className="text-sm text-ink-muted leading-relaxed">
                {current.summary}
              </p>
            </div>

            {/* Duration & Interactive Timeline Bar */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs font-mono text-ink-muted tabular-nums">
                <span>Interactive walkthrough timeline</span>
                <span>
                  {formatTime(elapsedSeconds)} / {formatTime(totalSeconds)}
                </span>
              </div>
              <div
                className="w-full h-2 rounded-full bg-surface-inset border border-border overflow-hidden"
                role="progressbar"
                aria-label="Walkthrough duration progress"
                aria-valuenow={elapsedSeconds}
                aria-valuemin={0}
                aria-valuemax={totalSeconds}
              >
                <div
                  className="h-full bg-[#6A4C75] transition-[width] duration-300 ease-out"
                  style={{ width: `${((activeStep + 1) / steps.length) * 100}%` }}
                />
              </div>
            </div>

            {/* Playback Controls */}
            <div className="flex items-center gap-2.5 pt-1">
              <button
                type="button"
                onClick={handleTogglePlay}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-[8px] bg-[#16382C] text-[#FCFDFA] hover:bg-[#2A7258] text-xs sm:text-sm font-medium transition-colors shadow-clay-button min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6A4C75]/45"
              >
                {isPlaying ? (
                  <>
                    <Pause className="w-4 h-4" strokeWidth={1.5} />
                    <span>Pause</span>
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4" strokeWidth={1.5} />
                    <span>Play walkthrough</span>
                  </>
                )}
              </button>
              <button
                type="button"
                disabled={activeStep === 0}
                onClick={() => {
                  setActiveStep((prev) => Math.max(0, prev - 1));
                  setIsPlaying(false);
                }}
                className="p-2.5 rounded-[8px] border border-border-strong bg-surface-white text-ink hover:bg-surface-panel disabled:opacity-40 min-h-[44px] min-w-[44px] flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6A4C75]/45"
                aria-label="Previous step"
              >
                <ChevronLeft className="w-4 h-4" strokeWidth={1.5} />
              </button>
              <button
                type="button"
                disabled={activeStep === steps.length - 1}
                onClick={() => {
                  setActiveStep((prev) => Math.min(steps.length - 1, prev + 1));
                  setIsPlaying(false);
                }}
                className="p-2.5 rounded-[8px] border border-border-strong bg-surface-white text-ink hover:bg-surface-panel disabled:opacity-40 min-h-[44px] min-w-[44px] flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6A4C75]/45"
                aria-label="Next step"
              >
                <ChevronRight className="w-4 h-4" strokeWidth={1.5} />
              </button>
            </div>
          </div>

          {/* Right Column: Simulated Terminal & Trace Output */}
          <div className="lg:col-span-7 min-w-0">
            <div className="rounded-[12px] bg-[#16382C] border border-[#224E3E] text-[#FCFDFA] overflow-hidden shadow-clay-card">
              <div className="px-4 py-2.5 bg-[#1D4536] border-b border-[#224E3E] flex items-center justify-between text-xs font-mono text-[#D4E2DC]">
                <div className="flex items-center gap-2 min-w-0">
                  <Terminal className="w-3.5 h-3.5 text-[#E6F1EC] shrink-0" strokeWidth={1.5} />
                  <span className="truncate">{current.terminalTitle}</span>
                </div>
                <span className="text-[11px] px-2 py-0.5 rounded bg-[#16382C] text-[#D4E2DC] shrink-0">
                  Trace sandbox
                </span>
              </div>
              <pre className="p-4 sm:p-5 text-xs font-mono text-[#E9EEEB] overflow-x-auto leading-relaxed whitespace-pre-wrap">
                {current.terminalSnippet}
              </pre>
            </div>
          </div>
        </div>

        {/* Visible Accessible Text Transcript */}
        <div className="mt-6 pt-5 border-t border-border">
          <div className="flex items-center justify-between gap-4">
            <button
              type="button"
              aria-expanded={showTranscript}
              aria-controls="walkthrough-transcript-panel"
              onClick={() => setShowTranscript(!showTranscript)}
              className="inline-flex items-center gap-2 text-xs font-mono text-ink-muted hover:text-ink transition-colors min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6A4C75]/45 rounded-[6px] px-2"
            >
              <FileText className="w-4 h-4 text-[#6A4C75]" strokeWidth={1.5} />
              <span>
                {showTranscript
                  ? 'Hide accessible walkthrough transcript'
                  : 'Show accessible walkthrough transcript'}
              </span>
            </button>
            <span className="text-[11px] font-mono text-ink-muted hidden sm:inline">
              Full 5-step narration for screen readers and quick review
            </span>
          </div>

          {showTranscript && (
            <div
              id="walkthrough-transcript-panel"
              className="mt-3 p-4 sm:p-5 rounded-[12px] bg-surface-inset border border-border space-y-3 text-xs leading-relaxed text-ink-muted"
            >
              <h4 className="font-mono font-medium text-ink">Walkthrough transcript</h4>
              <ol className="space-y-2">
                {steps.map((st, idx) => (
                  <li
                    key={st.number}
                    className={`p-2.5 rounded-[8px] border ${
                      idx === activeStep
                        ? 'bg-surface-white border-[#DFD4E3] text-ink'
                        : 'bg-transparent border-transparent'
                    }`}
                  >
                    <span className="font-mono font-medium text-[#53395C] mr-2">
                      {st.number}. {st.title}:
                    </span>
                    <span>{st.transcript}</span>
                  </li>
                ))}
              </ol>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
