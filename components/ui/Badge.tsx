import React from 'react';
import { cn } from '@/lib/utils';

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'success' | 'amber' | 'danger' | 'info' | 'outline';
}

export function Badge({ className, variant = 'default', children, ...props }: BadgeProps) {
  const variantStyles = {
    default: 'bg-primary-light text-primary-deep border-cobalt-border',
    success: 'bg-sage-light text-sage-dark border-sage-border',
    amber: 'bg-[#FAF3E6] text-[#8E5B12] border-[#8E5B12]/20',
    danger: 'bg-[#FDF2F2] text-[#9B2C2C] border-[#9B2C2C]/20',
    info: 'bg-surface-panel text-ink-muted border-border',
    outline: 'bg-surface-white text-ink border-border-strong',
  };

  return (
    <div
      className={cn(
        'inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-[6px] text-xs font-mono font-medium border select-none tabular-nums',
        variantStyles[variant],
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
