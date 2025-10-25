/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./visualizer.html",
    "./Home",
    "./about.html",
    "./algorithms.html",
    "./index.html",
    "./*.js",
    "./scrpit.js"  // Your JS file name
  ],
  theme: {
    extend: {
      animation: {
        'sorted-glow': 'sortedGlow 700ms cubic-bezier(.2,.9,.3,1.2) both',
      },
      keyframes: {
        sortedGlow: {
          '0%': {
            transform: 'translateY(0) scaleY(1)',
            boxShadow: '0 0 0 rgba(16, 185, 129, 0)'
          },
          '30%': {
            transform: 'translateY(-10px) scaleY(1.05)',
            boxShadow: '0 12px 24px rgba(16, 185, 129, 0.6)'
          },
          '100%': {
            transform: 'translateY(0) scaleY(1)',
            boxShadow: '0 0 0 rgba(16, 185, 129, 0)'
          }
        }
      }
    }
  },
  plugins: []
}