/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        'huastecas-blue-header': '#1a237e',
        'huastecas-red': '#e2231a',
        'huastecas-red-dark': '#b71c1c',
      },
    },
  },
  plugins: [],
}