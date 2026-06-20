/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        cream: {
          50: '#FDFAF5',
          100: '#FAF5E8',
          200: '#F5EFE0',
          300: '#EDE3CC',
          400: '#E0D4B0',
        },
        gold: {
          50: '#FDF8EE',
          100: '#FAF0D4',
          200: '#F5E4A8',
          300: '#E8C97A',
          400: '#DDB94E',
          500: '#D4A843',
          600: '#B8892A',
          700: '#9B6E1A',
          800: '#7A5210',
        },
        brown: {
          700: '#5C3D2A',
          800: '#4A2E1C',
          900: '#3D2B1F',
        },
        forest: {
          400: '#6FAD7A',
          500: '#4A7C59',
          600: '#3A6347',
        },
      },
      fontFamily: {
        display: ['Playfair Display', 'Georgia', 'serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'hero-pattern': "url('/hero-bg.jpg')",
        'grain': "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.08'/%3E%3C/svg%3E\")",
      },
      boxShadow: {
        'card': '0 4px 24px -4px rgba(61, 43, 31, 0.12)',
        'card-hover': '0 16px 48px -8px rgba(61, 43, 31, 0.2)',
        'gold': '0 4px 20px rgba(212, 168, 67, 0.35)',
        'glass': '0 8px 32px rgba(61, 43, 31, 0.08)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'float-delay': 'float 6s ease-in-out 2s infinite',
        'float-delay2': 'float 6s ease-in-out 4s infinite',
        'pulse-gold': 'pulseGold 2s ease-in-out infinite',
        'shimmer': 'shimmer 2s linear infinite',
        'spin-slow': 'spin 8s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '33%': { transform: 'translateY(-20px) rotate(5deg)' },
          '66%': { transform: 'translateY(-10px) rotate(-3deg)' },
        },
        pulseGold: {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(212, 168, 67, 0.4)' },
          '50%': { boxShadow: '0 0 0 12px rgba(212, 168, 67, 0)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
};
