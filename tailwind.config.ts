import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        // New design system colors
        'primary': '#00bdd6',
        'background-light': '#f5f8f8',
        'background-dark': '#0f2123',

        // Legacy colors (kept for compatibility)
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
        'display': ['Manrope', 'sans-serif'],
        'sans': ['Manrope', 'sans-serif'],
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
