/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          950: '#0A1931',
          900: '#0F274A',
          800: '#1E3A8A',
          700: '#1D4ED8',
          600: '#2563EB',
          500: '#3B82F6',
          100: '#DBEAFE',
          50: '#EFF6FF',
        },
        azure: {
          500: '#0EA5E9',
          400: '#38BDF8',
          300: '#7DD3FC',
          100: '#E0F2FE',
        },
        surface: {
          tint: '#F5F8FF',
          pricing: '#EEF4FF',
        },
        success: {
          bg: '#ECFDF5',
          text: '#047857',
        },
      },
      fontFamily: {
        sans: ['"Inter"', 'system-ui', '-apple-system', '"Segoe UI"', 'Roboto', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', '"Segoe UI"', 'Roboto', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
      boxShadow: {
        'brand-sm': '0 1px 2px rgba(15, 23, 42, 0.05)',
        'brand-md': '0 10px 30px -12px rgba(29, 78, 216, 0.14)',
        'brand-lg': '0 24px 60px -20px rgba(15, 39, 74, 0.22)',
        'brand-btn': '0 8px 20px -6px rgba(29, 78, 216, 0.45)',
        'brand-featured': '0 24px 54px -20px rgba(29, 78, 216, 0.30)',
      },
      transitionTimingFunction: {
        smooth: 'cubic-bezier(0.22, 1, 0.36, 1)',
        spring: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
      },
    },
  },
  plugins: [],
}
