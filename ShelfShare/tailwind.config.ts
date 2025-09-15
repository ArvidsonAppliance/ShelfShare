import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/app/**/*.{ts,tsx}',
    './src/components/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          blue: '#5B6CF0',
          green: '#38B981',
          orange: '#FF8A4C',
        },
      },
      fontFamily: {
        sans: ['var(--font-pt-sans)'],
        serif: ['var(--font-literata)'],
      },
      boxShadow: {
        tab: '0 1px 2px rgba(0,0,0,0.06)'
      }
    },
  },
  plugins: [],
};
export default config;