'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Search, ArrowRight, ShieldCheck, Layers, Terminal, X } from 'lucide-react';
import type { CockpitScenarioId } from './cockpit-data';

interface CommandItem {
  id: string;
  group: string;
  label: string;
  hint: string;
  action: () => void;
  icon: typeof Terminal;
}

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onSelectScenario: (id: CockpitScenarioId) => void;
}

export function CommandPalette({ open, onClose, onSelectScenario }: CommandPaletteProps) {
  const router = useRouter();
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const dialogRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const prevActiveElementRef = useRef<HTMLElement | null>(null);

  const items: CommandItem[] = [
    {
      id: 'scenario-proposal',
      group: 'Interactive 3D scenarios',
      label: 'Test $24k enterprise SOW approval gate',
      hint: 'Hero 3D stage',
      icon: ShieldCheck,
      action: () => {
        onSelectScenario('proposal');
        window.scrollTo({ top: 0, behavior: 'smooth' });
        onClose();
      },
    },
    {
      id: 'scenario-refund',
      group: 'Interactive 3D scenarios',
      label: 'Test $49 refund firewall gate',
      hint: 'Hero 3D stage',
      icon: ShieldCheck,
      action: () => {
        onSelectScenario('refund');
        window.scrollTo({ top: 0, behavior: 'smooth' });
        onClose();
      },
    },
    {
      id: 'scenario-migration',
      group: 'Interactive 3D scenarios',
      label: 'Test SQL migration barrier',
      hint: 'Hero 3D stage',
      icon: Terminal,
      action: () => {
        onSelectScenario('migration');
        window.scrollTo({ top: 0, behavior: 'smooth' });
        onClose();
      },
    },
    {
      id: 'nav-studio',
      group: 'Sections',
      label: 'Open interactive agent studio sandbox',
      hint: '#studio',
      icon: Layers,
      action: () => {
        document.getElementById('studio')?.scrollIntoView({ behavior: 'smooth' });
        onClose();
      },
    },
    {
      id: 'nav-workflows',
      group: 'Sections',
      label: 'Inspect department workflows',
      hint: '#workflows',
      icon: Layers,
      action: () => {
        document.getElementById('workflows')?.scrollIntoView({ behavior: 'smooth' });
        onClose();
      },
    },
    {
      id: 'nav-integrations',
      group: 'Sections',
      label: 'Browse connected tools and capability matrix',
      hint: '#integrations',
      icon: Layers,
      action: () => {
        document.getElementById('integrations')?.scrollIntoView({ behavior: 'smooth' });
        onClose();
      },
    },
    {
      id: 'nav-pricing',
      group: 'Sections',
      label: 'View workspace plans and limits',
      hint: '#pricing',
      icon: Layers,
      action: () => {
        document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' });
        onClose();
      },
    },
    {
      id: 'go-workspace',
      group: 'Workspace',
      label: 'Open Qwenton dashboard',
      hint: '/dashboard',
      icon: ArrowRight,
      action: () => {
        router.push('/dashboard');
        onClose();
      },
    },
  ];

  const filtered = items.filter(
    (item) =>
      item.label.toLowerCase().includes(query.toLowerCase()) ||
      item.group.toLowerCase().includes(query.toLowerCase())
  );

  useEffect(() => {
    setActiveIndex(0);
  }, [query, open]);

  useEffect(() => {
    if (open) {
      prevActiveElementRef.current = document.activeElement as HTMLElement | null;
      requestAnimationFrame(() => {
        inputRef.current?.focus();
      });
    } else if (prevActiveElementRef.current) {
      prevActiveElementRef.current.focus();
      prevActiveElementRef.current = null;
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'Tab' && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
          'input, button:not([disabled]), [tabindex]:not([tabindex="-1"])'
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
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((prev) => (filtered.length > 0 ? (prev + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((prev) =>
          filtered.length > 0 ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === 'Enter' && filtered[activeIndex]) {
        e.preventDefault();
        filtered[activeIndex].action();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, filtered, activeIndex, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[90] bg-[#16382C]/35 backdrop-blur-sm flex items-start justify-center pt-20 px-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Quick command bar"
    >
      <div
        ref={dialogRef}
        className="w-full max-w-lg rounded-[16px] bg-surface-white border border-border-strong shadow-clay-card-hover overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 py-3 border-b border-border">
          <Search className="w-4 h-4 text-ink-muted shrink-0" strokeWidth={1.5} />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to workflow scenario or section"
            aria-label="Search workflow scenarios or sections"
            className="w-full bg-transparent text-base sm:text-sm text-ink placeholder:text-ink-muted focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-[6px] text-ink-muted hover:text-ink hover:bg-surface-panel min-h-[44px] min-w-[44px] flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6A4C75]/45"
            aria-label="Close command bar"
          >
            <X className="w-4 h-4" strokeWidth={1.5} />
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto p-2 space-y-1">
          {filtered.length === 0 ? (
            <div className="py-8 text-center text-xs text-ink-muted">
              No matching command
            </div>
          ) : (
            filtered.map((item, idx) => {
              const Icon = item.icon;
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={item.action}
                  className={`w-full px-3 py-2.5 rounded-[10px] flex items-center justify-between gap-3 text-left transition-colors min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6A4C75]/45 ${
                    isSelected ? 'bg-surface-panel text-ink' : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <Icon
                      className={`w-4 h-4 shrink-0 ${isSelected ? 'text-[#6A4C75]' : 'text-ink-muted'}`}
                      strokeWidth={1.5}
                    />
                    <span className="text-xs sm:text-sm font-medium truncate">{item.label}</span>
                  </div>
                  <span className="text-[11px] font-mono text-ink-muted shrink-0">
                    {item.hint}
                  </span>
                </button>
              );
            })
          )}
        </div>

        <div className="px-4 py-2.5 border-t border-border bg-surface-panel flex items-center justify-between text-[11px] font-mono text-ink-muted">
          <span>Use arrow keys to select, Enter to run</span>
          <span className="keycap">Esc</span>
        </div>
      </div>
    </div>
  );
}
