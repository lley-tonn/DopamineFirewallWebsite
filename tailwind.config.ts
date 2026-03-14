import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        accent: {
          primary: '#FF2D55',
          secondary: '#5AC8FA',
        },
        success: '#30D158',
        warning: '#FF9F43',
        dark: {
          bgPrimary: '#0B0B0F',
          bgSecondary: '#121217',
          card: '#1A1A22',
          textPrimary: '#FFFFFF',
          textSecondary: '#A1A1AA',
          divider: '#2A2A33',
        },
        light: {
          bgPrimary: '#F7F7FA',
          surface: '#FFFFFF',
          textPrimary: '#111111',
          textSecondary: '#4B5563',
          divider: '#E5E7EB',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        display: ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'float-slow': 'float 8s ease-in-out infinite',
        'particle': 'particle 15s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        particle: {
          '0%': { transform: 'translateY(100vh) rotate(0deg)', opacity: '0' },
          '10%': { opacity: '0.3' },
          '90%': { opacity: '0.3' },
          '100%': { transform: 'translateY(-100vh) rotate(720deg)', opacity: '0' },
        },
      },
      backgroundImage: {
        'hero-gradient': 'linear-gradient(180deg, #0B0B0F 0%, #121217 50%, #0B0B0F 100%)',
        'card-gradient': 'linear-gradient(145deg, #1A1A22 0%, #121217 100%)',
      },
    },
  },
  plugins: [],
}
export default config
