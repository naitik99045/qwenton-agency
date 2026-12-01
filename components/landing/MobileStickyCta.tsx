'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export function MobileStickyCta() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 480);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!visible) return null;

  return (
    <div
      role="region"
      aria-label="Quick registration bar"
      className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-[#FCFDFA]/95 backdrop-blur-md border-t border-border px-4 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] flex items-center justify-between gap-3 shadow-clay-card"
    >
      <div className="flex items-center gap-2 min-w-0">
        <span className="text-xs font-medium text-ink truncate">Qwenton</span>
        <span className="text-[11px] font-mono px-1.5 py-0.5 rounded bg-surface-inset border border-border text-ink-muted shrink-0">
          Governed AI
        </span>
      </div>
      <Link
        href="/signup"
        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-[8px] bg-[#16382C] text-[#FCFDFA] hover:bg-[#2A7258] text-xs font-medium min-h-[44px] shrink-0 shadow-clay-button transition-colors"
      >
        <span>Start building free</span>
        <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
      </Link>
    </div>
  );
}
