/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        zred: {
          DEFAULT: '#E23744',
          600: '#CC2D3A',
          700: '#B02330',
          50: '#FFF1F2',
          100: '#FFE1E3',
        },
        ink: {
          DEFAULT: '#111111',
          950: '#080808',
          900: '#111111',
          800: '#1A1A1C',
          700: '#262628',
        },
        mist: '#F5F5F5',
        paper: '#FAFAF8',
      },
      fontFamily: {
        display: ['Sora', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        sans: ['Manrope', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      letterSpacing: {
        tightest: '-0.06em',
      },
      boxShadow: {
        'red-glow': '0 0 80px -20px rgba(226, 55, 68, 0.55)',
        'card': '0 24px 70px -30px rgba(17, 17, 17, 0.28)',
        'soft': '0 10px 40px -18px rgba(17, 17, 17, 0.18)',
      },
      screens: {
        xs: '420px',
      },
    },
  },
  plugins: [],
}
