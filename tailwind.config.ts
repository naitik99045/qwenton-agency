import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-sans)', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
        display: ['var(--font-display)', 'var(--font-sans)', 'sans-serif'],
        mono: ['var(--font-mono)', 'ui-monospace', 'monospace'],
      },
      colors: {
        // Alabaster Vellum + Deep Botanical Pine + Muted Mulberry Plum Design System
        canvas: 'var(--canvas-cream)',
        surface: {
          DEFAULT: 'var(--surface-white)',
          white: 'var(--surface-white)',
          pure: 'var(--surface-pure)',
          inset: 'var(--surface-inset)',
          panel: 'var(--surface-panel)',
          dark: 'var(--surface-dark)',
        },
        ink: {
          DEFAULT: 'var(--ink)',
          muted: 'var(--ink-muted)',
          light: 'var(--ink-light)',
        },
        primary: {
          DEFAULT: 'var(--brand-primary)',
          deep: 'var(--brand-primary-deep)',
          light: 'var(--brand-primary-light)',
        },
        paper: {
          DEFAULT: '#F4F6F4',
          card: '#FCFDFA',
          panel: '#E9EEEB',
          well: '#E9EEEB',
        },
        // Semantic Verified / Positive Ramp (Jade Pine)
        sage: {
          DEFAULT: '#2A7258',
          deep: '#1A4738',
          dark: '#1A4738',
          light: '#E6F1EC',
          border: 'rgba(42, 114, 88, 0.24)',
          hover: '#235F4A',
          active: '#1A4738',
        },
        // Backward-compatible semantic aliases mapped cleanly onto 3-color palette
        ivory: {
          DEFAULT: '#F4F6F4',
          canvas: '#F4F6F4',
          card: '#FCFDFA',
          panel: '#E9EEEB',
          well: '#E9EEEB',
          border: 'rgba(26, 71, 56, 0.12)',
        },
        plum: {
          DEFAULT: '#6A4C75',
          deep: '#53395C',
          dark: '#1A4738',
          light: '#F2EDF5',
          border: 'rgba(106, 76, 117, 0.25)',
          hover: '#53395C',
          active: '#3E2945',
        },
        linen: {
          DEFAULT: '#F4F6F4',
          light: '#E9EEEB',
          dark: '#E9EEEB',
          border: 'rgba(26, 71, 56, 0.12)',
        },
        moss: {
          DEFAULT: '#2A7258',
          deep: '#1A4738',
          surface: '#E6F1EC',
          muted: '#3E6356',
          light: '#597B6E',
          border: 'rgba(42, 114, 88, 0.24)',
        },
        ochre: {
          DEFAULT: '#6A4C75',
          hover: '#53395C',
          deep: '#3E2945',
          light: '#F2EDF5',
          border: 'rgba(106, 76, 117, 0.25)',
        },
        coral: {
          DEFAULT: 'var(--coral-approval)',
          hover: 'var(--coral-approval-hover)',
          light: 'var(--coral-approval-bg)',
        },
        success: {
          DEFAULT: 'var(--success)',
          light: 'var(--success-bg)',
        },
        amber: {
          approval: 'var(--approval-amber)',
          light: 'var(--approval-amber-bg)',
        },
        danger: {
          DEFAULT: 'var(--danger)',
          light: 'var(--danger-bg)',
        },
        border: {
          DEFAULT: 'var(--border-subtle)',
          strong: 'var(--border-strong)',
          subtle: 'var(--border-subtle)',
        },
      },
      borderRadius: {
        control: '8px',
        panel: '12px',
        card: '14px',
        'card-lg': '16px',
        modal: '18px',
        hero: '20px',
      },
      boxShadow: {
        'clay-card': 'var(--shadow-clay-card)',
        'clay-card-hover': 'var(--shadow-clay-card-hover)',
        'clay-button': 'var(--shadow-clay-button)',
        'clay-button-subtle': 'var(--shadow-clay-button-subtle)',
        'clay-inset': 'var(--shadow-clay-inset)',
      },
      transitionDuration: {
        clay: '150ms',
      },
    },
  },
  plugins: [],
};

export default config;
