/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        sodre: {
          red: '#C8102E',
          green: '#009739',
          yellow: '#FFDD00',
          dark: '#0f0f0f',
          dark2: '#1a1a1a',
          dark3: '#222222',
        }
      },
      fontFamily: {
        bebas: ['"Bebas Neue"', 'sans-serif'],
        inter: ['"Inter"', 'sans-serif'],
      },
      maxWidth: {
        '5xl': '72rem',
      }
    },
  },
  plugins: [],
}
