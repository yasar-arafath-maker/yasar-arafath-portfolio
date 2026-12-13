import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        canvas: {
          DEFAULT: '#0a0a0f',
          elevated: '#0f0f17',
        },
        surface: {
          DEFAULT: '#14141f',
          hover: '#1a1a28',
        },
        ink: {
          primary: '#f4f4f8',
          secondary: '#b8b8cc',
          muted: '#8b8ba3',
        },
        accent: {
          violet: '#8b5cf6',
          purple: '#a855f7',
          pink: '#ec4899',
        },
        line: {
          DEFAULT: 'rgba(255, 255, 255, 0.08)',
          strong: 'rgba(255, 255, 255, 0.16)',
          accent: 'rgba(139, 92, 246, 0.42)',
        },
        status: {
          success: '#34d399',
          warning: '#fbbf24',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', '-apple-system', 'sans-serif'],
        sans: ['"Inter"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'Monaco', 'Consolas', 'monospace'],
      },
      maxWidth: {
        container: '78rem',
      },
      borderRadius: {
        card: '1rem',
      },
      boxShadow: {
        card: '0 1px 0 0 rgba(255, 255, 255, 0.04) inset',
        glow: '0 0 32px -12px rgba(168, 85, 247, 0.35)',
      },
    },
  },
  plugins: [],
};

export default config;
