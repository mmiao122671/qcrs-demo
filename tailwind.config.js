/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: '#0866A9',
          secondary: '#0866A9',
          green: '#43B02A',
          yellow: '#F2CB35',
          ink: '#26364A',
          'light-blue': '#F0F5FF',
          'pale-yellow': '#FFFBE5',
        },
      },
      fontFamily: {
        sans: ['"Open Sans"', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
        display: ['Montserrat', '"Open Sans"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 10px 30px -12px rgba(8, 102, 169, 0.14)',
        card: '0 4px 24px -8px rgba(8, 102, 169, 0.10)',
        lift: '0 20px 45px -18px rgba(8, 102, 169, 0.24)',
      },
      borderRadius: {
        '4xl': '2rem',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeInFast: {
          '0%': { opacity: '0', transform: 'translateY(6px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        fadeUp: 'fadeUp 0.6s cubic-bezier(0.22, 1, 0.36, 1) both',
        fadeIn: 'fadeIn 0.6s ease-out both',
        fadeInFast: 'fadeInFast 0.3s ease-out both',
      },
    },
  },
  plugins: [],
};
