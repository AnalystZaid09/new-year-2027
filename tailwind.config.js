/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        midnight: {
          950: '#0b0617',
          900: '#120a24',
          800: '#1d1136',
          700: '#2b194c',
        },
        lavender: {
          100: '#f3e8ff',
          200: '#e9d5ff',
          300: '#d8b4fe',
          400: '#c084fc',
        },
        blush: {
          100: '#fce7f3',
          200: '#fbcfe8',
          300: '#f9a8d4',
          400: '#f472b6',
        },
        champagne: {
          100: '#fef3c7',
          200: '#fde68a',
          300: '#fcd34d',
          400: '#f59e0b',
        },
        parchment: '#fffaf4',
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        handwriting: ['"Caveat"', 'cursive'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 0 40px -10px rgba(249, 168, 212, 0.35), 0 0 25px -8px rgba(192, 132, 252, 0.3)',
        'glow-gold': '0 0 36px -8px rgba(253, 230, 138, 0.45)',
        glass: '0 20px 60px -15px rgba(8, 4, 20, 0.65), inset 0 1px 0 0 rgba(255, 255, 255, 0.14)',
        paper: '0 24px 60px -18px rgba(10, 5, 24, 0.72), 0 4px 16px rgba(10, 5, 24, 0.35)',
      },
      animation: {
        twinkle: 'twinkle 3.8s ease-in-out infinite',
        floatSlow: 'floatSlow 8s ease-in-out infinite',
        shimmer: 'shimmer 4s linear infinite',
      },
      keyframes: {
        twinkle: {
          '0%, 100%': { opacity: '0.25', transform: 'scale(0.85)' },
          '50%': { opacity: '1', transform: 'scale(1.18)' },
        },
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-14px) rotate(4deg)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '0% 50%' },
          '100%': { backgroundPosition: '200% 50%' },
        },
      },
    },
  },
  plugins: [],
};
