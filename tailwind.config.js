/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        powder: '#f8f9fa',
        'powder-dark': '#1a1a1a',
        ski: '#0066cc',
        'snow-white': '#ffffff',
        'ice-blue': '#e0f2fe',
      },
    },
  },
  plugins: [],
}
