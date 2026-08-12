/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}',
  ],

  theme: {
    extend: {
      fontFamily: {
        sans: ['"Lato"', 'ui-sans-serif', 'system-ui', 'Arial', 'sans-serif'],

      },

      colors: {
        primary: '#1B1F3B',
        secondary: '#2563EB',
        dark: '#0F172A',
      },

      maxWidth: {
        '8xl': '1440px',
      },

      letterSpacing: {
        corporate: '0.08em',
      },

      transitionTimingFunction: {
        smooth: 'cubic-bezier(0.4, 0, 0.2, 1)',
      },
    },
  },

  plugins: [require('tailwindcss-motion')],
};