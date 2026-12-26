/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif']
      },
      colors: {
        limebrand: {
          DEFAULT: '#C4EE2C',
          hover: '#B5DF1E',
          soft: '#EFF9D3'
        },
        navybrand: {
          DEFAULT: '#0F1E36',
          hover: '#192E50',
          deep: '#0A1526'
        },
        pastel: {
          lime: '#EFF9D3',
          peach: '#FBE1D4',
          blue: '#E3EBFE',
          pink: '#FBE0F0'
        }
      },
      boxShadow: {
        card: '0 14px 40px -16px rgba(15, 30, 54, 0.14)',
        deck: '0 30px 60px -20px rgba(15, 30, 54, 0.28)',
        glass: '0 12px 32px -12px rgba(0, 0, 0, 0.28)'
      }
    }
  },
  plugins: []
};
