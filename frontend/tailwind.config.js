/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
        mono: ['"Fira Code"', 'monospace'],
      },
      colors: {
        terminal: {
          bg: '#0c0e14',
          card: '#13151f',
          border: '#1e2333',
          green: '#00ff88',
          blue: '#4f9eff',
          purple: '#9d4edd',
          yellow: '#ffd700',
          red: '#ff4757',
        },
      },
      animation: {
        'blink': 'blink 1s step-end infinite',
        'slide-up': 'slideUp 0.4s ease forwards',
        'fade-in': 'fadeIn 0.3s ease forwards',
        'pulse-green': 'pulseGreen 2s infinite',
        'typing': 'typing 1.5s steps(30) forwards',
      },
      keyframes: {
        blink: { '0%,100%': { opacity: 1 }, '50%': { opacity: 0 } },
        slideUp: { from: { opacity: 0, transform: 'translateY(16px)' }, to: { opacity: 1, transform: 'translateY(0)' } },
        fadeIn: { from: { opacity: 0 }, to: { opacity: 1 } },
        pulseGreen: { '0%,100%': { boxShadow: '0 0 0 0 rgba(0,255,136,0.3)' }, '50%': { boxShadow: '0 0 0 8px rgba(0,255,136,0)' } },
      },
    },
  },
  plugins: [],
};
