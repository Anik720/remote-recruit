/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        rr: {
          blue:       '#2B5FC7',
          'blue-dark':'#1A3F8E',
          'blue-mid': '#3472D4',
          teal:       '#22C5D0',
          'teal-dark':'#0BA8B8',
          'teal-bg':  '#D0EEF3',
          'teal-text':'#0B8B9B',
          section:    '#EEF4FF',
          card:       '#F2F5FB',
          'card-gray':'#EAECF3',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      backgroundImage: {
        'rr-gradient': 'linear-gradient(135deg, #2D63C8 0%, #1A3F8E 100%)',
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        'float-slow': 'float 8s ease-in-out 1s infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':      { transform: 'translateY(-10px)' },
        },
      },
      boxShadow: {
        card:    '0 4px 24px rgba(0,0,0,0.08)',
        'card-lg':'0 8px 40px rgba(0,0,0,0.12)',
        teal:    '0 4px 14px rgba(34,197,208,0.4)',
      },
    },
  },
  plugins: [],
}
