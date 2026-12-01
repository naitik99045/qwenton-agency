'use client';

import React from 'react';
import Link from 'next/link';

export function LandingFooter() {
  return (
    <footer className="w-full bg-surface-white border-t border-border py-14 sm:py-16 pb-24 md:pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="sr-only">Footer navigation</h2>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 lg:gap-12 mb-12">
          {/* Column 1: Brand & Health Status */}
          <div className="col-span-2 md:col-span-1 space-y-4">
            <Link href="/" className="flex items-center gap-2.5">
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
                className="shrink-0"
              >
                <rect x="2" y="2" width="20" height="20" rx="5" fill="#1A4738" />
                <rect x="7" y="7" width="6" height="6" rx="1.5" fill="#FCFDFA" />
                <rect x="13" y="13" width="4" height="4" rx="1" fill="#6A4C75" />
              </svg>
              <span className="font-display font-medium text-base text-ink">
                Qwenton
              </span>
            </Link>
            <p className="text-xs text-ink-muted leading-relaxed">
              AI workforce platform with server-enforced human approval gates on sensitive business mutations.
            </p>
            <div className="flex items-center gap-2 text-xs font-mono text-[#1A4738] pt-1">
              <span className="w-2 h-2 rounded-full bg-[#2A7258]" aria-hidden="true" />
              <span>Runtime approval boundary active</span>
            </div>
          </div>

          {/* Column 2: Platform */}
          <div className="space-y-3">
            <h3 className="text-xs font-mono font-medium text-ink">
              Platform
            </h3>
            <ul className="space-y-2 text-xs text-ink-muted">
              <li>
                <a href="#platform" className="hover:text-ink transition-colors">
                  Agent Studio
                </a>
              </li>
              <li>
                <a href="#studio" className="hover:text-ink transition-colors">
                  Product Studio
                </a>
              </li>
              <li>
                <a href="#workflows" className="hover:text-ink transition-colors">
                  Workflow Graph
                </a>
              </li>
              <li>
                <a href="#walkthrough" className="hover:text-ink transition-colors">
                  Product Walkthrough
                </a>
              </li>
              <li>
                <a href="#firewall" className="hover:text-ink transition-colors">
                  Approval Firewall
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Solutions */}
          <div className="space-y-3">
            <h3 className="text-xs font-mono font-medium text-ink">
              Solutions
            </h3>
            <ul className="space-y-2 text-xs text-ink-muted">
              <li>
                <a href="#solutions" className="hover:text-ink transition-colors">
                  Small Businesses
                </a>
              </li>
              <li>
                <a href="#solutions" className="hover:text-ink transition-colors">
                  Agencies
                </a>
              </li>
              <li>
                <a href="#solutions" className="hover:text-ink transition-colors">
                  Growing Teams
                </a>
              </li>
              <li>
                <a href="#solutions" className="hover:text-ink transition-colors">
                  Developers
                </a>
              </li>
              <li>
                <Link href="/integrations" className="hover:text-ink transition-colors">
                  Integrations Vault
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Governance */}
          <div className="space-y-3">
            <h3 className="text-xs font-mono font-medium text-ink">
              Trust &amp; Governance
            </h3>
            <ul className="space-y-2 text-xs text-ink-muted">
              <li>
                <a href="#governance" className="hover:text-ink transition-colors">
                  Trust Center
                </a>
              </li>
              <li>
                <a href="#governance" className="hover:text-ink transition-colors">
                  Data Retention Policy
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-ink transition-colors">
                  FAQ
                </a>
              </li>
              <li>
                <Link href="/pricing" className="hover:text-ink transition-colors">
                  Pricing Plans
                </Link>
              </li>
              <li>
                <Link href="/dashboard" className="hover:text-ink transition-colors">
                  Workspace Console
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 5: Account & Legal */}
          <div className="space-y-3">
            <h3 className="text-xs font-mono font-medium text-ink">
              Account &amp; Legal
            </h3>
            <ul className="space-y-2 text-xs text-ink-muted">
              <li>
                <Link href="/login" className="hover:text-ink transition-colors">
                  Sign in
                </Link>
              </li>
              <li>
                <Link href="/signup" className="hover:text-ink transition-colors">
                  Start building free
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-ink transition-colors">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-ink transition-colors">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Strip */}
        <div className="pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-mono text-ink-muted">
          <span>&copy; 2026 Qwenton AI, Inc. All rights reserved.</span>
          <span>Alabaster Vellum / Deep Botanical Pine / Muted Mulberry Plum</span>
        </div>
      </div>
    </footer>
  );
}
