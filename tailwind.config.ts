import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          // Dec 2026 refresh: navy now resolves to the film's ink scale site-wide
          50: '#F3F2EE',
          100: '#E4E3DE',
          200: '#C9CDD1',
          300: '#9FB0BE',
          400: '#7F8E9B',
          500: '#5B6875',
          600: '#3A444F',
          700: '#242D37',
          800: '#1C232B',
          900: '#0E1216',
        },
        // Engineered Beta film palette (Dec 2026 refresh)
        ink: { DEFAULT: '#1C232B', 950: '#0E1216', 900: '#12171C', 800: '#1C232B', 700: '#242D37', 600: '#2E3843', 500: '#3A444F' },
        steel: '#9FB0BE',
        oath: { DEFAULT: '#D4AF5E', 600: '#B8923F' },
        frost: '#E9EDF0',
        ivory: '#F5F1E8',
        gold: {
          // Dec 2026 refresh: the film's oath gold
          50: '#FBF7EC',
          100: '#F5ECD3',
          200: '#EAD9A8',
          300: '#E2C27A',
          400: '#D4AF5E',
          500: '#C9A24E',
          600: '#94762C',
          700: '#7A6024',
          800: '#554013',
          900: '#2b200a',
        },
        gray: { 50: '#F6F4EE' },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        serif: ['Georgia', 'Cambria', 'serif'],
        display: ['var(--font-display)', 'Georgia', 'serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out',
        'fade-in-up': 'fadeInUp 0.6s ease-out',
        'fade-in-down': 'fadeInDown 0.6s ease-out',
        'marquee': 'marquee 30s linear infinite',
        'pulse-glow': 'pulseGlow 2s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        fadeInUp: {
          from: { opacity: '0', transform: 'translateY(20px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        fadeInDown: {
          from: { opacity: '0', transform: 'translateY(-20px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(200, 165, 90, 0.4)' },
          '50%': { boxShadow: '0 0 20px 10px rgba(200, 165, 90, 0)' },
        },
      },
      boxShadow: {
        'glow': '0 0 20px rgba(200, 165, 90, 0.3)',
        'glow-lg': '0 0 40px rgba(200, 165, 90, 0.4)',
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
};

export default config;
