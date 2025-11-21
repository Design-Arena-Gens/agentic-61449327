import type { Config } from 'tailwindcss'

export default {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#E67E22',
        secondary: '#2C3E50',
        accent: '#F1C40F'
      }
    }
  },
  plugins: []
} satisfies Config
