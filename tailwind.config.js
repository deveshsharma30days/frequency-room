/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        /* Sleek matte black base */
        base: '#000000',
        surface: '#050505',
        card: '#0A0A0A',
        /* Text */
        primary: '#FAFAFA',
        secondary: '#EAEAEA',
        muted: '#A1A1AA',
        /* Brand - sleek purple */
        purple: '#a855f7',
        'purple-light': '#c084fc',
        'purple-dark': '#7e22ce',
        pink: '#d946ef',
        /* Borders - crisp, minimal with subtle purple hint */
        border: 'rgba(168, 85, 247, 0.08)',
        'border-bright': 'rgba(168, 85, 247, 0.15)',
      },
      fontFamily: {
        display: ['"Inter"', 'system-ui', 'sans-serif'],
        body: ['"Inter"', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-brand': 'linear-gradient(135deg, #a855f7 0%, #7e22ce 100%)',
        'gradient-brand-h': 'linear-gradient(90deg, #a855f7, #d946ef)',
      },
      boxShadow: {
        'glow-sm': '0 0 20px rgba(168, 85, 247, 0.15)',
        'glow-md': '0 0 40px rgba(168, 85, 247, 0.2)',
        'glow-brand': '0 0 30px rgba(168, 85, 247, 0.3)',
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        float: 'float 7s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
      },
    },
  },
  plugins: [],
}
