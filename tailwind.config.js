/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        'gib-off-white':    '#f5f5f0',
        'gib-olive-light':  '#e8edc4',
        'gib-olive-dark':   '#5a6844',
        'gib-purple-dark':  '#6b4b6e',
      }
    }
  },
  plugins: []
}