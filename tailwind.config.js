/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
    './app/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#0066cc',
        'primary-dark': '#0052a3',
        'primary-light': '#e6f0ff',
        accent: '#00d4aa',
        'accent-dark': '#009977',
        consulting: '#0066cc',
        delivery: '#00d4aa',
        tailored: '#9333ea',
      },
      spacing: {
        xs: '0.5rem',
        sm: '1rem',
        md: '1.5rem',
        lg: '2rem',
        xl: '3rem',
        '2xl': '4rem',
      },
      animation: {
        'expand': 'expand 0.3s ease-out',
        'pulse-soft': 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        expand: {
          '0%': { opacity: '0', height: '0' },
          '100%': { opacity: '1', height: 'auto' },
        },
      },
    },
  },
  plugins: [],
}
