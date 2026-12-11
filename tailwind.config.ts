import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  darkMode: ['class', '[data-theme="dark"]'],
  theme: {
    extend: {
      fontFamily: {
        display: ['var(--font-jakarta)', 'sans-serif'],
        sans: ['var(--font-be-vn)', 'sans-serif'],
        serif: ['var(--font-playfair)', 'serif'],
        mono: ['var(--font-jbmono)', 'monospace'],
      },
      colors: {
        // Nền sáng: icy-blue
        // Nền tối: navy
        ink: {
          DEFAULT: '#0a1628',
          soft: '#1c2f47',
          muted: '#5b6b80',
        },
        paper: {
          DEFAULT: '#ffffff',
          icy: '#eaf6ff',
          soft: '#f4faff',
        },
        brand: {
          DEFAULT: '#0e2238',
          deep: '#0a1628',
          light: '#eaf6ff',
        },
        accent: {
          DEFAULT: '#2563eb',
          soft: '#60a5fa',
          icy: '#7dd3fc',
        },
        navy: {
          DEFAULT: '#0a1628',
          light: '#0e2238',
          lighter: '#16324f',
        },
      },
    },
  },
  plugins: [],
};

export default config;
