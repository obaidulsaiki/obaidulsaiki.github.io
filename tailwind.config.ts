import type { Config } from 'tailwindcss';

const config: Config = {
  // The site has one light theme. 'class' keeps stray `dark:` variants from
  // switching on by themselves for visitors whose system is in dark mode.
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
        // Every other value here is a lighter or in-between shade of those five.
        canvas: {
          DEFAULT: '#FFFBF4',
          50: '#FFFFFF',
          100: '#FFFBF4',
          200: '#FEF6E6',
        },
        surface: {
          DEFAULT: '#FDF0D5',
          hover: '#F8E3BB',
          border: '#EFE0C2',
          muted: '#FEF5E4',
        },
        // Steel Blue, for large fields and shapes. Too light for small text.
        surf: '#669BBC',
        accent: {
          soft: '#B5CEDD',
          softLight: '#FDF0D5',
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
          primary: '#003049',
          secondary: '#1C4560',
          muted: '#3E5A6C',
          subtle: '#4F6676',
        },
      },
      fontFamily: {
        sans: ['var(--font-body)', 'system-ui', 'sans-serif'],
        display: ['var(--font-display)', 'var(--font-body)', 'system-ui', 'sans-serif'],
        pixel: ['var(--font-pixel)', 'ui-monospace', 'monospace'],
        bangla: ['var(--font-bangla)', 'sans-serif'],
        mono: ['ui-monospace', 'SFMono-Regular', 'Consolas', 'monospace'],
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
