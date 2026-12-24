/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        night: '#070812',
        night2: '#0c0d1d',
        surface: '#12132a',
        surface2: '#171936',
        ink: '#f4f5ff',
        muted: '#a6a8c8',
        faint: '#767aa3',
        violet2: '#7c5cff',
        cyan2: '#22d3ee',
        pink2: '#f472b6',
      },
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'Helvetica', 'Arial', 'sans-serif'],
      },
      maxWidth: { shell: '1220px' },
      boxShadow: {
        deep: '0 30px 80px rgba(0,0,0,.55)',
        glow: '0 12px 34px rgba(124,92,255,.45)',
      },
    },
  },
  plugins: [],
};
