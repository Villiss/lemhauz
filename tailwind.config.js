/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './features/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-sans)', 'sans-serif'],
        // Headings — same family as body for now; point this elsewhere to give headings their own face.
        display: ['var(--font-sans)', 'sans-serif'],
        condensed: ['var(--font-condensed)', 'var(--font-sans)', 'sans-serif'],
      },
      // Design tokens — single source of truth for the whole site (see REDESIGN.md).
      // Hex values (not CSS variables) so opacity modifiers like `bg-fg-strong/85` work.
      colors: {
        bg: '#0A0A0A',
        surface: '#141414',
        line: {
          subtle: '#1C1C1C',
          DEFAULT: '#262626',
          strong: '#3A3A3A',
        },
        fg: {
          muted: '#8A8A8A',
          DEFAULT: '#B5B5B5',
          strong: '#F5F5F5',
        },
        // Dark text and lines used on the light band and the inverted card.
        ink: {
          DEFAULT: '#0A0A0A',
          soft: '#3A3A3A',
          muted: '#4A4A4A',
          subtle: '#5A5A5A',
        },
        // RELAY brand (/relay) — separate product, separate palette.
        relay: {
          bg: '#101510',
          surface: '#191F19',
          accent: '#C5F58B',
          text: '#F5F5EF',
          muted: '#A0AA9E',
          border: '#343C34',
        },
        light: {
          band: '#EDEDEB',
          card: '#F8F8F6',
          line: '#D4D4D2',
        },
      },
      maxWidth: {
        container: '1200px',
      },
    },
  },
  plugins: [],
}
