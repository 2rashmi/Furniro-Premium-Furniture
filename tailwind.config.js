/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'furniro-gold': '#D4AF37',
        'furniro-brown': '#8B4513',
        'furniro-beige': '#F5F5DC',
        'furniro-cream': '#FFF8DC',
      },
      fontFamily: {
        'sans': ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
