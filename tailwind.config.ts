import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#faf8f5',
          100: '#f5efe8',
          200: '#ead9c9',
          300: '#dfc3aa',
          400: '#d4ad8b',
          500: '#C49A6C',
          600: '#9e7a56',
          700: '#785a41',
          800: '#523d2c',
          900: '#2c1f17',
        },
        brand: {
          gold: '#C49A6C',
          black: '#000000',
          white: '#FFFFFF',
        },
      },
    },
  },
  plugins: [],
};
export default config;

