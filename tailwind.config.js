/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './public/index.html',
    './src/**/*.{vue,js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Manrope', 'system-ui', 'sans-serif'],
        display: ['Outfit', 'Manrope', 'sans-serif'],
      },
      colors: {
        // Leaf / corporate green — primary brand scale
        brand: {
          50: '#f2f7ec',
          100: '#e1efd0',
          200: '#c6e0a8',
          300: '#a3cd78',
          400: '#82b752',
          500: '#669b39',
          600: '#4f7d2b',
          700: '#3f6323',
          800: '#34501e',
          900: '#2b411a',
        },
        // Override the default violet scale so existing
        // `*-violet-*` gradients render as deeper green.
        violet: {
          400: '#669b39',
          500: '#4f7d2b',
          600: '#3f6323',
          700: '#34501e',
        },
        // Accent — light leaf green (dots, rating stars)
        accent: {
          400: '#82b752',
          500: '#669b39',
          600: '#4f7d2b',
        },
      },
      boxShadow: {
        glow: '0 24px 60px -30px rgba(79, 125, 43, 0.55)',
        soft: '0 20px 50px -35px rgba(15, 23, 42, 0.45)',
      },
      borderRadius: {
        '2.5xl': '1.375rem',
      },
    },
  },
  plugins: [],
};
