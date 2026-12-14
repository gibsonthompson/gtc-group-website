import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Pulled from the GTC logo: navy field, brass globe, route-blue swoosh
        navy: {
          700: '#1D3A63',
          800: '#12213A',
          900: '#0B1628',
          950: '#07101F',
        },
        gold: {
          300: '#E6D2A0',
          400: '#D8B96E',
          500: '#C9A452',
          600: '#8C6E2C',
        },
        cream: {
          50: '#F8F9FB',
          100: '#F1F3F6',
          200: '#E3E7EC',
        },
        steel: {
          400: '#8593A6',
          500: '#56657A',
        },
      },
      fontFamily: {
        display: ['var(--font-garamond)', 'Georgia', 'serif'],
        body: ['var(--font-jost)', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        page: '1180px',
      },
      keyframes: {
        drawRoute: {
          '0%': { strokeDashoffset: '1' },
          '100%': { strokeDashoffset: '0' },
        },
      },
      animation: {
        'draw-route': 'drawRoute 1.8s cubic-bezier(.65,0,.35,1) .25s both',
      },
    },
  },
  plugins: [],
}

export default config
