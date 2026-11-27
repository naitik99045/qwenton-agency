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
        // Paper + Cobalt Design System (qwenton-ui Theme B + unslop tokens)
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
        cobalt: {
          DEFAULT: '#2B59FF',
          deep: '#1E44D6',
          light: '#EEF2FF',
          border: 'rgba(43, 89, 255, 0.24)',
        },
        paper: {
          DEFAULT: '#F7F8FC',
          card: '#FFFFFF',
          panel: '#F2F4FA',
          well: '#EEF1F7',
        },
        // Semantic Verified / Positive Ramp (Muted Forest Sage)
        sage: {
          DEFAULT: '#3D8B68',
          deep: '#24684B',
          dark: '#1B523A',
          light: '#EAF4EF',
          border: 'rgba(36, 104, 75, 0.22)',
          hover: '#2E7858',
          active: '#24684B',
        },
        // Backward-compatible semantic aliases mapped cleanly onto Paper + Cobalt
        ivory: {
          DEFAULT: '#F7F8FC',
          canvas: '#F7F8FC',
          card: '#FFFFFF',
          panel: '#F2F4FA',
          well: '#EEF1F7',
          border: 'rgba(34, 40, 58, 0.09)',
        },
        plum: {
          DEFAULT: '#2B59FF',
          deep: '#1E44D6',
          dark: '#22283A',
          light: '#EEF2FF',
          border: 'rgba(43, 89, 255, 0.24)',
          hover: '#1E44D6',
          active: '#1838B5',
        },
        linen: {
          DEFAULT: '#F7F8FC',
          light: '#F2F4FA',
          dark: '#EEF1F7',
          border: 'rgba(34, 40, 58, 0.09)',
        },
        moss: {
          DEFAULT: '#24684B',
          deep: '#1B523A',
          surface: '#EAF4EF',
          muted: '#3D8B68',
          light: '#3D8B68',
          border: 'rgba(36, 104, 75, 0.22)',
        },
        ochre: {
          DEFAULT: '#2B59FF',
          hover: '#1E44D6',
          deep: '#1838B5',
          light: '#EEF2FF',
          border: 'rgba(43, 89, 255, 0.24)',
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
