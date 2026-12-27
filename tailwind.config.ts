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
        // Brand palette: Deep Twilight #03045E, Bright Teal Blue #0077B6,
        // Turquoise Surf #00B4D8, Frosted Blue #90E0EF, Light Cyan #CAF0F8.
        // Every other value here is a lighter or in-between shade of those five.
        canvas: {
          DEFAULT: '#F4FBFE',
          50: '#FFFFFF',
          100: '#F4FBFE',
          200: '#E6F7FB',
        },
        surface: {
          DEFAULT: '#CAF0F8',
          hover: '#ADE7F3',
          border: '#C9E8F2',
          muted: '#E0F5FA',
        },
        // Turquoise Surf, for large fields and shapes. Too light for small text.
        surf: '#00B4D8',
        accent: {
          soft: '#90E0EF',
          softLight: '#CAF0F8',
          primary: '#0077B6',
          primaryDark: '#03045E',
        },
        deep: {
          DEFAULT: '#03045E',
          raised: '#12177A',
          line: '#2A3392',
          text: '#CAF0F8',
        },
        ink: {
          primary: '#03045E',
          secondary: '#1E2669',
          muted: '#3F4A7D',
          subtle: '#525E8C',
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
        card: '0 1px 2px rgba(3, 4, 94, 0.05), 0 20px 44px -28px rgba(3, 4, 94, 0.28)',
        'card-hover': '0 2px 4px rgba(3, 4, 94, 0.05), 0 28px 56px -26px rgba(3, 4, 94, 0.38)',
        bar: '0 1px 2px rgba(3, 4, 94, 0.06), 0 12px 32px -14px rgba(3, 4, 94, 0.28)',
        'soft-sm': '0 1px 2px rgba(3, 4, 94, 0.05)',
        'soft-md': '0 6px 20px -6px rgba(3, 4, 94, 0.16)',
        'soft-lg': '0 16px 40px -12px rgba(3, 4, 94, 0.22)',
      },
    },
  },
  plugins: [],
};

export default config;
