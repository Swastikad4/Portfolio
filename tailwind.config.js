/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        theme: {
          bg: '#EAE5D9', // beige background
          text: '#1C1C1C', // dark grey/black
          accentRed: '#D9534F', // faded red
          accentGreen: '#799E86', // sage green
          accentBlue: '#73A2A6', // muted blue
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        serif: ['"Playfair Display"', 'serif'],
      }
    },
  },
  plugins: [],
}
