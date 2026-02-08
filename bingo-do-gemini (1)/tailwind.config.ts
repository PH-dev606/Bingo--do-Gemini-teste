
import type { Config } from 'tailwindcss'

const config: Config = {
  darkMode: 'class',
  content: [
    './index.html',
    './App.tsx',
    './index.tsx',
    './utils.ts',
  ],
  theme: {
    extend: {
      fontFamily: {
        lucky: ['Lucky Guy', 'cursive'],
      },
      keyframes: {
        'mark-pulse': {
          '0%': { transform: 'scale(1)', boxShadow: '0 0 0 0 rgba(34,197,94,0.7)' },
          '50%': { transform: 'scale(1.15)', boxShadow: '0 0 0 10px rgba(34,197,94,0)' },
          '100%': { transform: 'scale(1)', boxShadow: '0 0 0 0 rgba(34,197,94,0)' },
        },
        'error': {
          '0%, 100%': { transform: 'translateX(0)' },
          '25%': { transform: 'translateX(-4px)' },
          '75%': { transform: 'translateX(4px)' },
        },
        'hint-pulse': {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(234,179,8,0.4)' },
          '50%': { boxShadow: '0 0 0 6px rgba(234,179,8,0)' },
        },
      },
      animation: {
        'mark-pulse': 'mark-pulse 0.75s ease-out',
        'error': 'error 0.3s ease-out',
        'hint-pulse': 'hint-pulse 2s ease-in-out infinite',
      },
    },
  },
}

export default config
