// tailwind.config.js
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      screens: {
        'lg': '768px',
           grayscale: {
        25: '25%',
        50: '50%',
        75: '75%',
      } // Responsive for laptop screens (≥768px)
      },
    },
  },
  plugins: [],
}