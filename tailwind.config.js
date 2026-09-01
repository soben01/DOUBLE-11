/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './packages/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        background: '#090A0F',
        surface: {
          DEFAULT: '#11131F',
          50: '#1A1D2E',
          100: '#141724',
          200: '#0F111B',
          glass: 'rgba(17, 19, 31, 0.75)',
        },
        cyber: {
          red: '#FF1E56',
          crimson: '#E60049',
          gold: '#FFAC1C',
          amber: '#FFB800',
          cyan: '#00F0FF',
          blue: '#0070F3',
          purple: '#7928CA',
          neon: '#00FF9D',
        },
        border: {
          DEFAULT: 'rgba(255, 255, 255, 0.08)',
          glow: 'rgba(255, 30, 86, 0.3)',
          cyanGlow: 'rgba(0, 240, 255, 0.3)',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
        display: ['Outfit', 'Inter', 'sans-serif'],
      },
      boxShadow: {
        'neon-red': '0 0 25px -5px rgba(255, 30, 86, 0.5), 0 0 10px -2px rgba(255, 30, 86, 0.3)',
        'neon-cyan': '0 0 25px -5px rgba(0, 240, 255, 0.5), 0 0 10px -2px rgba(0, 240, 255, 0.3)',
        'neon-gold': '0 0 25px -5px rgba(255, 172, 28, 0.5), 0 0 10px -2px rgba(255, 172, 28, 0.3)',
        'glass': '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
      },
      animation: {
        'pulse-fast': 'pulse 1.2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'glow-flow': 'glowFlow 4s ease infinite',
        'radar-sweep': 'radarSweep 4s linear infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        glowFlow: {
          '0%, 100%': { opacity: '0.6', filter: 'drop-shadow(0 0 8px rgba(255, 30, 86, 0.6))' },
          '50%': { opacity: '1', filter: 'drop-shadow(0 0 20px rgba(0, 240, 255, 0.8))' },
        },
        radarSweep: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        }
      }
    },
  },
  plugins: [],
}
