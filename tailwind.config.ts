import type { Config } from 'tailwindcss';

const config: Config = {
  // Light is the default. ThemeToggle adds the class for visitors who choose dark.
  darkMode: 'class',
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Brand palette: Molten Lava #780000, Brick Red #C1121F, Papaya Whip #FDF0D5,
        // Deep Space Blue #003049, Steel Blue #669BBC.
        // Colours that change between light and dark are variables, set in globals.css.
        canvas: {
          DEFAULT: 'rgb(var(--canvas) / <alpha-value>)',
          50: 'rgb(var(--canvas-50) / <alpha-value>)',
          100: 'rgb(var(--canvas) / <alpha-value>)',
          200: 'rgb(var(--canvas-200) / <alpha-value>)',
        },
        surface: {
          DEFAULT: 'rgb(var(--surface) / <alpha-value>)',
          hover: 'rgb(var(--surface-hover) / <alpha-value>)',
          border: 'rgb(var(--surface-border) / <alpha-value>)',
          muted: 'rgb(var(--surface-muted) / <alpha-value>)',
        },
        // Steel Blue, for large fields and shapes. Too light for small text.
        surf: '#669BBC',
        accent: {
          soft: '#B5CEDD',
          softLight: 'rgb(var(--accent-wash) / <alpha-value>)',
          primary: '#C1121F',
          primaryDark: '#780000',
        },
        deep: {
          DEFAULT: '#003049',
          raised: '#0B4263',
          line: '#2B5B78',
          text: '#FDF0D5',
        },
        ink: {
          primary: 'rgb(var(--ink) / <alpha-value>)',
          secondary: 'rgb(var(--ink-secondary) / <alpha-value>)',
          muted: 'rgb(var(--ink-muted) / <alpha-value>)',
          subtle: 'rgb(var(--ink-subtle) / <alpha-value>)',
        },
      },
      // As backgrounds, these need other dark values than they do as text.
      backgroundColor: {
        white: 'rgb(var(--card) / <alpha-value>)',
        surf: 'rgb(var(--fill-surf) / <alpha-value>)',
        accent: { soft: 'rgb(var(--fill-soft) / <alpha-value>)' },
        ink: { primary: 'rgb(var(--fill-ink) / <alpha-value>)' },
      },
      textColor: {
        // Only used on dark buttons, in both themes.
        canvas: '#FFFBF4',
        accent: { primary: 'rgb(var(--accent-text) / <alpha-value>)', primaryDark: 'rgb(var(--accent-text-strong) / <alpha-value>)' },
      },
      fontFamily: {
        sans: ['var(--font-body)', 'system-ui', 'sans-serif'],
        display: ['var(--font-display)', 'var(--font-body)', 'system-ui', 'sans-serif'],
        pixel: ['var(--font-pixel)', 'ui-monospace', 'monospace'],
        bangla: ['var(--font-bangla)', 'sans-serif'],
        mono: ['ui-monospace', 'SFMono-Regular', 'Consolas', 'monospace'],
      },
      // Small text stops shrinking where it would get hard to read.
      fontSize: {
        xs: ['max(0.75rem, 12px)', { lineHeight: '1rem' }],
        sm: ['max(0.875rem, 12px)', { lineHeight: '1.25rem' }],
      },
      borderRadius: {
        xl: '0.875rem',
        '2xl': '1.5rem',
        '3xl': '2.25rem',
      },
      boxShadow: {
        card: '0 1px 2px rgba(0, 48, 73, 0.05), 0 20px 44px -28px rgba(0, 48, 73, 0.28)',
        'card-hover': '0 2px 4px rgba(0, 48, 73, 0.05), 0 28px 56px -26px rgba(0, 48, 73, 0.38)',
        bar: '0 1px 2px rgba(0, 48, 73, 0.06), 0 12px 32px -14px rgba(0, 48, 73, 0.28)',
        'soft-sm': '0 1px 2px rgba(0, 48, 73, 0.05)',
        'soft-md': '0 6px 20px -6px rgba(0, 48, 73, 0.16)',
        'soft-lg': '0 16px 40px -12px rgba(0, 48, 73, 0.22)',
      },
    },
  },
  plugins: [],
};

export default config;
