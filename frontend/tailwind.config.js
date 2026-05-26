/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#0a0a0f',
        accent: '#6366f1',
        panel: 'rgba(255, 255, 255, 0.03)',
        'panel-border': 'rgba(255, 255, 255, 0.06)'
      },
      fontFamily: {
        sans: ['Sora', 'sans-serif'],
        serif: ['Crimson Pro', 'serif'],
      },
      backgroundImage: {
        'glass-gradient': 'linear-gradient(135deg, rgba(255, 255, 255, 0.05) 0%, rgba(255, 255, 255, 0.01) 100%)',
      }
    },
  },
  plugins: [],
}
