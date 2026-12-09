/** @type {import('tailwindcss').Config} */
module.exports = {
  presets: [require('@lemhauz/ui/tailwind-preset')],
  content: [
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './features/**/*.{js,ts,jsx,tsx,mdx}',
    '../../packages/ui/src/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        condensed: ['var(--font-condensed)', 'var(--font-sans)', 'sans-serif'],
      },
      colors: {
        // RELAY brand (/relay) — separate product, separate palette; web-only.
        relay: {
          bg: '#101510',
          surface: '#191F19',
          accent: '#C5F58B',
          text: '#F5F5EF',
          muted: '#A0AA9E',
          border: '#343C34',
        },
      },
    },
  },
  plugins: [],
}
