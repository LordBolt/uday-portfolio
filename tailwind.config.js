/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: {
          DEFAULT: '#FAF8F5',
          50: '#FAF8F5',
          100: '#F8F6F3',
          200: '#F0EBE3',
        },
        ink: {
          DEFAULT: '#1C1917',
          muted: '#57534E',
          light: '#78716C',
        },
        accent: {
          DEFAULT: '#C45C3E',
          light: '#E8A090',
          dark: '#9E4A32',
          muted: 'rgba(196, 92, 62, 0.08)',
        },
      },
      fontFamily: {
        serif: ['Fraunces', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        paper: '0 1px 2px rgba(28, 25, 23, 0.05), 0 4px 10px rgba(28, 25, 23, 0.035)',
        'paper-lg': '0 8px 24px rgba(28, 25, 23, 0.07)',
        'paper-hover': '0 10px 28px rgba(28, 25, 23, 0.09)',
      },
      keyframes: {
        modalFadeIn: {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        modalSlideUp: {
          from: { opacity: '0', transform: 'scale(0.97) translateY(16px)' },
          to: { opacity: '1', transform: 'scale(1) translateY(0)' },
        },
        sheetSlideIn: {
          from: { transform: 'translateX(100%)' },
          to: { transform: 'translateX(0)' },
        },
        skillFadeIn: {
          from: { opacity: '0', transform: 'translateY(8px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'modal-fade': 'modalFadeIn 0.25s ease-out forwards',
        'modal-slide': 'modalSlideUp 0.35s ease-out forwards',
        'sheet-slide': 'sheetSlideIn 0.4s ease-out forwards',
        'skill-fade': 'skillFadeIn 0.3s ease-out forwards',
      },
    },
  },
  plugins: [],
}
