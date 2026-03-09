import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Street culture color palette
        'street-black': '#0A0A0A',
        'street-white': '#FAFAFA',
        'street-red': '#E31E24',
        'street-yellow': '#FFC600',
        'graffiti-purple': '#9333EA',
        'neon-green': '#10B981',
        concrete: {
          50: '#F7F7F7',
          100: '#E3E3E3',
          200: '#C8C8C8',
          300: '#A4A4A4',
          400: '#818181',
          500: '#666666',
          600: '#515151',
          700: '#434343',
          800: '#383838',
          900: '#1A1A1A',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        bebas: ['var(--font-bebas)', 'Impact', 'sans-serif'],
      },
      fontSize: {
        'hero': ['4rem', { lineHeight: '1', fontWeight: '900' }],
        'display': ['3rem', { lineHeight: '1.1', fontWeight: '900' }],
      },
      animation: {
        'diagonal-slide': 'diagonal-slide 0.6s ease-out',
        'glitch': 'glitch 0.3s ease-in-out infinite',
      },
      keyframes: {
        'diagonal-slide': {
          '0%': { transform: 'translate(-100%, -100%)', opacity: '0' },
          '100%': { transform: 'translate(0, 0)', opacity: '1' },
        },
        'glitch': {
          '0%, 100%': { transform: 'translate(0)' },
          '20%': { transform: 'translate(-2px, 2px)' },
          '40%': { transform: 'translate(-2px, -2px)' },
          '60%': { transform: 'translate(2px, 2px)' },
          '80%': { transform: 'translate(2px, -2px)' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
