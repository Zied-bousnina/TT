/** @type {import('tailwindcss').Config} */
export default {
  important: true,
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      scrollBehavior: {
        smooth: 'smooth',
      },
      height: {
        'screen-dynamic': '100dvh',
      },
      colors: {
        white: '#F2F2F2',
        grey90: '#1A1A1A',
        grey30: '#B0B0B0',
        grey: '#444444',
        grey85: '#272727',
        grey70: '#606060',
        soft_black: '#090909',
      },
      fontFamily: {
        roboto: ['Roboto', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
      },
      animation: {
        'loading-bar': 'loadingBar 1.5s ease-in-out infinite',
      },
      keyframes: {
        loadingBar: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(100%)' },
        },
      },
    },
  },
  plugins: [require('tailwind-scrollbar-hide')],
};
