/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        app: {
          bg: '#F3F4F6',
          surface: '#FFFFFF',
          sidebar: '#F7F7F8',
          border: '#E5E5E5',
          primary: '#171717',
          secondary: '#737373',
          muted: '#A3A3A3',
        },
        brand: {
          matcha: '#4A6B53',
          'matcha-light': '#E9F1EC',
          dango: '#F77F00',
          sweet: '#FCBF49',
          cream: '#FFFBEB',
          sakura: '#F4A261',
        },
        state: {
          success: '#16A34A',
          warning: '#D97706',
          danger: '#DC2626',
          info: '#2563EB',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'Courier New', 'monospace'],
      },
      boxShadow: {
        'tactile-sm': '0 1px 2px rgba(0,0,0,0.04), 0 1px 1px rgba(0,0,0,0.02)',
        'tactile-md': '0 4px 12px -2px rgba(0,0,0,0.06), 0 2px 6px -1px rgba(0,0,0,0.03)',
        'tactile-lg': '0 12px 24px -4px rgba(0,0,0,0.08), 0 4px 12px -2px rgba(0,0,0,0.04)',
        'stage-3d': '0 20px 40px -15px rgba(74, 107, 83, 0.15), 0 8px 16px -6px rgba(0, 0, 0, 0.06)',
      },
      borderRadius: {
        'panel': '14px',
        'card': '12px',
        'pill': '9999px',
      }
    },
  },
  plugins: [],
}
