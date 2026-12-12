/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#050303",
      },
      fontFamily: {
        sans: [
          '"Inter Tight"',
          'Inter',
          'ui-sans-serif',
          'system-ui',
          '-apple-system',
          '"Segoe UI"',
          'sans-serif',
        ],
        display: ['"Instrument Serif"', '"Times New Roman"', 'Georgia', 'serif'],
        mono: [
          '"JetBrains Mono"',
          'ui-monospace',
          'SFMono-Regular',
          'Menlo',
          'Consolas',
          'monospace',
        ],
      },
      animation: {
        'bounce-slow': 'bounce-slow 3s ease-in-out infinite',
        'float': 'float 15s ease-in-out infinite',
        'glitch-line': 'glitch-line 5s linear infinite',
        'pulse-slow': 'pulse-slow 8s ease-in-out infinite',
      },
      keyframes: {
        'bounce-slow': {
          '0%, 100%': { transform: 'translateY(-10%)' },
          '50%': { transform: 'translateY(0)' },
        },
        'float': {
          '0%, 100%': { transform: 'translate(0, 0)' },
          '33%': { transform: 'translate(2vw, -5vh)' },
          '66%': { transform: 'translate(-1vw, 3vh)' },
        },
        'glitch-line': {
          '0%': { top: '-10%' },
          '100%': { top: '110%' },
        },
        'pulse-slow': {
          '0%, 100%': { opacity: '0.02', scale: '1' },
          '50%': { opacity: '0.05', scale: '1.1' },
        },
      },
    },
  },
  plugins: [],
}
