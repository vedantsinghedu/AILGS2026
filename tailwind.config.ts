import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        ink: '#0a0e27',
        navy: '#0f1a35',
        cobalt: '#1e3a8a',
        burgundy: '#7d2a2e',
        gold: '#c7a500',
        amber: '#d97706',
        'light-blue': '#e0f2fe',
        'brand-blue': '#0284c7',
        'brand-dark': '#0f172a',
        'brand-red': '#e11d48'
      },
      animation: {
        'gradient': 'gradient 8s ease infinite',
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'shimmer': 'shimmer 2s infinite',
        'mesh': 'mesh 15s ease infinite',
      },
      keyframes: {
        gradient: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' }
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-20px)' }
        },
        shimmer: {
          '0%': { backgroundPosition: '-1000px 0' },
          '100%': { backgroundPosition: '1000px 0' }
        },
        mesh: {
          '0%': { opacity: '0.4', filter: 'blur(10px)' },
          '50%': { opacity: '0.7', filter: 'blur(20px)' },
          '100%': { opacity: '0.4', filter: 'blur(10px)' }
        }
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'hero-gradient': 'linear-gradient(135deg, #e0f2fe 0%, #f0f9ff 50%, #bae6fd 100%)',
      }
    }
  },
  plugins: []
}

export default config
