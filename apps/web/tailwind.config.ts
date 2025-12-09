import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: '#2b59c3',
        accent: '#ff6b4a',
      },
    },
  },
  plugins: [],
};

export default config;
