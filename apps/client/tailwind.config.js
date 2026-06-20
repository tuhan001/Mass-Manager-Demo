/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif']
      },
      colors: {
        ink: {
          50: '#f8fafc',
          100: '#eef2f7',
          500: '#667085',
          700: '#344054',
          900: '#101828'
        },
        brand: {
          50: '#ecfdf5',
          100: '#d1fae5',
          500: '#10b981',
          600: '#059669',
          700: '#047857'
        },
        coral: {
          500: '#f97361',
          600: '#ea5a47'
        },
        iris: {
          500: '#6366f1',
          600: '#4f46e5'
        }
      },
      boxShadow: {
        soft: '0 18px 60px rgba(16, 24, 40, 0.10)',
        glow: '0 0 0 1px rgba(255,255,255,0.28), 0 18px 60px rgba(16, 24, 40, 0.18)'
      },
      borderRadius: {
        card: '8px'
      }
    }
  },
  plugins: []
};
