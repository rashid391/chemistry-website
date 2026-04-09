/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-in': 'slideIn 0.3s ease-out',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideIn: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(0)' },
        }
      },
      colors: {
        'alkali-metal': '#ff6b6b',
        'alkaline-earth': '#4ecdc4',
        'transition-metal': '#45b7d1',
        'post-transition': '#96ceb4',
        'metalloid': '#feca57',
        'nonmetal': '#ff9ff3',
        'halogen': '#54a0ff',
        'noble-gas': '#a29bfe',
        'lanthanide': '#fd79a8',
        'actinide': '#fdcb6e',
      }
    },
  },
  plugins: [],
}
