import React from 'react';
import { cn } from '@/lib/utils';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'danger' | 'amber' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', isLoading, children, disabled, ...props }, ref) => {
    const baseStyles =
      'inline-flex items-center justify-center font-medium transition-[background-color,border-color,color,transform] duration-150 disabled:opacity-50 disabled:pointer-events-none active:scale-[0.98] select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40';

    const sizeStyles = {
      sm: 'text-xs px-3 py-2 rounded-control gap-1.5 min-h-[36px]',
      md: 'text-sm px-4 py-2 rounded-control gap-2 min-h-[40px]',
      lg: 'text-sm px-5 py-2.5 rounded-control gap-2 min-h-[44px]',
    };

    // Paper + Cobalt restrained button chrome (no weight 800, no colored shadow glows)
    const variantStyles = {
      primary:
        'bg-ink text-surface-white hover:bg-primary active:bg-primary-deep shadow-clay-button',
      secondary:
        'bg-surface-white text-ink hover:bg-surface-inset border border-border-strong shadow-clay-button-subtle',
      outline:
        'bg-transparent text-ink border border-border-strong hover:bg-surface-panel',
      danger:
        'bg-danger text-white hover:opacity-90 border border-danger/30',
      amber:
        'bg-sage-deep text-white hover:bg-sage-dark border border-sage-deep/30',
      ghost:
        'bg-transparent text-ink-muted hover:text-ink hover:bg-surface-inset',
    };

    return (
      <button
        ref={ref}
        disabled={disabled || isLoading}
        className={cn(baseStyles, sizeStyles[size], variantStyles[variant], className)}
        {...props}
      >
        {isLoading ? (
          <span className="inline-block w-3.5 h-3.5 border-2 border-current border-t-transparent rounded-full animate-spin mr-1.5" />
        ) : null}
        {children}
      </button>
    );
  }
);

Button.displayName = 'Button';
