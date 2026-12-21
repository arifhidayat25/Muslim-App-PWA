import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        // NurSalam Refined Emerald & Gold Design System
        'primary': '#0F8A54',
        'primary-bright': '#16A865',
        'primary-soft': '#EAF6F0',
        'primary-tint': '#D4EDE0',
        'emerald-deep': '#05261E',
        'emerald-dark': '#093B2E',
        'emerald-mid': '#0E5240',
        'gold': '#F6C424',
        'gold-bright': '#FFD54F',
        'gold-warm': '#D9A41E',
        'gold-soft': '#FFF7DF',
        'gold-deep': '#7A5400',
        'amber-streak': '#D97719',
        'amber-soft': '#FFF0DC',
        'background-light': '#F5F7F5',
        'background-dark': '#061D17',
        'card-dark': '#0C2A22',
        'surface-subtle': '#F8FAF9',
        'border-light': '#E2E8E4',
        'border-soft': '#EBF0EC',

        // Legacy colors (kept for compatibility during migration)
        'sand-50': '#fefdfb',
        'sand-100': '#f5f1ed',
        'sand-300': '#c9b8a0',
        'sand-400': '#d4b896',
        'olive-400': '#8fa67a',
        'olive-600': '#556b4a',
        'dark-bg': '#1a1a18',
        'dark-secondary': '#2a2a28',
      },
      fontFamily: {
        'display': ['Poppins', 'Inter', 'sans-serif'],
        'sans': ['Inter', 'system-ui', 'sans-serif'],
        'arabic': ['Noto Sans Arabic', 'serif'],
      },
      boxShadow: {
        'ns-card': '0 4px 16px rgba(6, 43, 34, 0.04)',
        'ns-soft': '0 2px 8px rgba(6, 43, 34, 0.03)',
        'ns-float': '0 8px 22px -2px rgba(6, 43, 34, 0.12)',
      },
      spacing: {
        'gap-4': '1rem',
        'gap-6': '1.5rem',
        'gap-8': '2rem',
        'gap-12': '3rem',
      },
      borderRadius: {
        'DEFAULT': '0.25rem',
        'lg': '0.5rem',
        'xl': '0.75rem',
        'full': '9999px',
        'semantic-sm': '12px',
        'semantic-md': '16px',
        'semantic-lg': '20px',
        'semantic-xl': '24px',
      },
      animation: {
        slideUp: 'slideUp 300ms ease-out',
        pulse: 'pulse 2s infinite',
      },
      keyframes: {
        slideUp: {
          '0%': {
            opacity: '0',
            transform: 'translateY(10px)',
          },
          '100%': {
            opacity: '1',
            transform: 'translateY(0)',
          },
        },
        pulse: {
          '0%, 100%': {
            opacity: '1',
          },
          '50%': {
            opacity: '0.5',
          },
        },
      },
      transitionDuration: {
        '250': '250ms',
      },
    },
  },
  darkMode: 'class',
  plugins: [],
};

export default config;
