'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { Play, Menu, X, ArrowRight, Search } from 'lucide-react';

interface LandingNavProps {
  onOpenCommandPalette?: () => void;
}

export function LandingNav({ onOpenCommandPalette }: LandingNavProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const toggleBtnRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const firstDrawerLinkRef = useRef<HTMLAnchorElement>(null);
  const prevOpenRef = useRef(false);

  useEffect(() => {
    if (mobileOpen && !prevOpenRef.current) {
      firstDrawerLinkRef.current?.focus();
    } else if (!mobileOpen && prevOpenRef.current) {
      toggleBtnRef.current?.focus();
    }
    prevOpenRef.current = mobileOpen;
  }, [mobileOpen]);

  useEffect(() => {
    if (!mobileOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setMobileOpen(false);
        return;
      }

      if (e.key === 'Tab' && drawerRef.current) {
        const focusable = drawerRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const navLinks = [
    { label: 'Platform', href: '#platform' },
    { label: 'Product Studio', href: '#studio' },
    { label: 'Workflows', href: '#workflows' },
    { label: 'Governance', href: '#governance' },
    { label: 'Integrations', href: '#integrations' },
    { label: 'Pricing', href: '#pricing' },
  ];

  return (
    <>
      <header className="sticky top-0 z-40 w-full h-16 bg-[#FCFDFA]/95 backdrop-blur-md border-b border-border transition-colors">
        <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          {/* Left: Brand Logo + Governed AI Pill */}
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="flex items-center gap-2.5 min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6A4C75]/45 rounded-[8px]"
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
                className="shrink-0"
              >
                <rect x="2" y="2" width="20" height="20" rx="5" fill="#1A4738" />
                <rect x="7" y="7" width="6" height="6" rx="1.5" fill="#FCFDFA" />
                <rect x="13" y="13" width="4" height="4" rx="1" fill="#6A4C75" />
              </svg>
              <span className="font-display font-medium text-base tracking-tight text-ink">
                Qwenton
              </span>
            </Link>
            <span className="hidden sm:inline-flex items-center px-2 py-0.5 rounded-[5px] bg-surface-inset border border-border text-[11px] font-mono text-ink-muted">
              Governed AI
            </span>
          </div>

          {/* Center: Desktop Navigation Links */}
          <nav
            aria-label="Main navigation"
            className="hidden lg:flex items-center gap-6"
          >
            {navLinks.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-sm font-normal text-ink-muted hover:text-ink transition-colors py-2 min-h-[44px] inline-flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6A4C75]/45 rounded-[6px]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Right: Desktop Action Cluster */}
          <div className="hidden md:flex items-center gap-2.5">
            {onOpenCommandPalette && (
              <button
                type="button"
                onClick={onOpenCommandPalette}
                aria-label="Open scenario command bar"
                className="hidden xl:inline-flex items-center gap-2 px-2.5 py-2 rounded-[8px] border border-border bg-surface-inset text-xs text-ink-muted hover:text-ink hover:border-border-strong transition-colors min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6A4C75]/45"
              >
                <Search className="w-3.5 h-3.5 text-ink-muted" strokeWidth={1.5} />
                <span className="keycap">Ctrl K</span>
              </button>
            )}
            <Link
              href="/login"
              className="text-sm font-normal text-ink-muted hover:text-ink px-2.5 py-2 transition-colors min-h-[44px] inline-flex items-center rounded-[8px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6A4C75]/45"
            >
              Sign in
            </Link>
            <a
              href="#walkthrough"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[8px] border border-border-strong bg-surface-white hover:bg-surface-panel text-sm font-medium text-ink transition-colors min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6A4C75]/45"
            >
              <Play className="w-3.5 h-3.5 text-ink-muted" strokeWidth={1.5} />
              <span>Watch demo</span>
            </a>
            <Link
              href="/signup"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-[8px] bg-[#16382C] hover:bg-[#2A7258] text-[#FCFDFA] text-sm font-medium transition-colors shadow-clay-button min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6A4C75]/45"
            >
              <span>Start building free</span>
            </Link>
          </div>

          {/* Mobile Hamburger Button */}
          <button
            ref={toggleBtnRef}
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden p-2 rounded-[8px] border border-border-strong bg-surface-white text-ink hover:bg-surface-panel min-h-[44px] min-w-[44px] flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6A4C75]/45"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" strokeWidth={1.5} />
            ) : (
              <Menu className="w-5 h-5" strokeWidth={1.5} />
            )}
          </button>
        </div>
      </header>

      {/* Accessible Mobile Nav Drawer rendered as sibling outside backdrop-filter header */}
      {mobileOpen && (
        <div
          ref={drawerRef}
          id="mobile-nav-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="lg:hidden fixed inset-x-0 top-16 bottom-0 z-50 bg-[#FCFDFA] border-t border-border p-6 flex flex-col justify-between overflow-y-auto"
        >
          <div className="space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-border">
              <span className="text-xs font-mono text-ink-muted">Navigation</span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation drawer"
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-[8px] border border-border-strong bg-surface-white text-xs font-medium text-ink hover:bg-surface-panel min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6A4C75]/45"
              >
                <X className="w-4 h-4" strokeWidth={1.5} />
                <span>Close</span>
              </button>
            </div>

            <nav aria-label="Mobile sections" className="flex flex-col space-y-1">
              {navLinks.map((item, idx) => (
                <a
                  key={item.label}
                  ref={idx === 0 ? firstDrawerLinkRef : undefined}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="px-3 py-3 rounded-[8px] text-base font-normal text-ink hover:bg-surface-panel min-h-[44px] flex items-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6A4C75]/45"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>

          <div className="pt-6 border-t border-border space-y-3">
            <a
              href="#walkthrough"
              onClick={() => setMobileOpen(false)}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-[8px] border border-border-strong bg-surface-white text-ink hover:bg-surface-panel text-sm font-medium min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6A4C75]/45"
            >
              <Play className="w-4 h-4 text-ink-muted" strokeWidth={1.5} />
              <span>Watch demo</span>
            </a>
            <Link
              href="/login"
              onClick={() => setMobileOpen(false)}
              className="w-full inline-flex items-center justify-center px-4 py-2.5 rounded-[8px] border border-border-strong bg-surface-white text-ink hover:bg-surface-panel text-sm font-medium min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6A4C75]/45"
            >
              Sign in
            </Link>
            <Link
              href="/signup"
              onClick={() => setMobileOpen(false)}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-[8px] bg-[#16382C] hover:bg-[#2A7258] text-[#FCFDFA] text-sm font-medium min-h-[44px] shadow-clay-button focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6A4C75]/45"
            >
              <span>Start building free</span>
              <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
