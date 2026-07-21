/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          'Inter',
          'Noto Sans SC',
          'ui-sans-serif',
          'system-ui',
          '-apple-system',
          'sans-serif',
        ],
      },
      colors: {
        brand: {
          50: '#FAF5FF',
          100: '#F3E8FF',
          200: '#E9D5FF',
          300: '#D8B4FE',
          400: '#C084FC',
          500: '#A855F7',
          600: '#9333EA',
          700: '#7E22CE',
          800: '#6B21A8',
          900: '#581C87',
        },
        accent: {
          400: '#FBBF24',
          500: '#F59E0B',
          600: '#D97706',
        },
        ink: {
          50: '#F8FAFC',
          100: '#F1F5F9',
          200: '#E2E8F0',
          300: '#CBD5E1',
          400: '#94A3B8',
          500: '#64748B',
          600: '#475569',
          700: '#334155',
          800: '#1E293B',
          900: '#0F172A',
        },
      },
      boxShadow: {
        soft: '0 2px 8px -2px rgba(15, 23, 42, 0.06), 0 4px 12px -4px rgba(15, 23, 42, 0.04)',
        luxe: '0 10px 30px -10px rgba(124, 58, 237, 0.25), 0 4px 10px -2px rgba(15, 23, 42, 0.04)',
        glow: '0 10px 40px -10px rgba(236, 72, 153, 0.4)',
      },
      backgroundImage: {
        'brand-gradient':
          'linear-gradient(135deg, #7C3AED 0%, #EC4899 50%, #F59E0B 100%)',
        'brand-gradient-soft':
          'linear-gradient(135deg, rgba(124,58,237,0.12) 0%, rgba(236,72,153,0.12) 50%, rgba(245,158,11,0.12) 100%)',
        'card-glow':
          'radial-gradient(120% 80% at 50% 0%, rgba(124,58,237,0.08) 0%, rgba(255,255,255,0) 60%)',
      },
      borderRadius: {
        '4xl': '2rem',
      },
      animation: {
        shimmer: 'shimmer 2s linear infinite',
        'float-slow': 'float 8s ease-in-out infinite',
      },
      keyframes: {
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
      },
    },
  },
  plugins: [],
}
