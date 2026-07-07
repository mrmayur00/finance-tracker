/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#172033',
        canvas: '#f6f8fb',
        brand: '#2563eb',
        mint: '#0f766e',
        coral: '#f97316'
      },
      boxShadow: {
        soft: '0 16px 48px rgba(23, 32, 51, 0.08)'
      }
    }
  },
  plugins: []
};
