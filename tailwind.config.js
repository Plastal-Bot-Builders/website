/** @type {import('tailwindcss').Config} */

// The site's accent colour as a Tailwind colour. The pages have always used names such as text-accent,
// hover:border-accent, focus:ring-accent/20 and hover:bg-accent-hover, but no theme colour was defined, so until
// 28 Nov 2026 those classes were never generated and did nothing (accent numbers and links showed in plain text
// colour; hover and focus effects were dead). The values are the theme variables in src/App.css, so they follow
// light and dark mode. A plain variable is used unless a class asks for an opacity (text-accent stays valid in every
// browser); only the few "/20"-style uses need color-mix.
const fromVariable = (name) => ({ opacityValue }) =>
  opacityValue === undefined || String(opacityValue).startsWith('var(')
    ? `var(${name})`
    : `color-mix(in srgb, var(${name}) calc(${opacityValue} * 100%), transparent)`;

module.exports = {
  darkMode: 'class',
  content: ['./src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        accent: {
          DEFAULT: fromVariable('--accent'),
          // "accent-hover" and "accent-dark" are the same deeper shade: the pages use both names for hover states.
          hover: fromVariable('--accent-dark'),
          dark: fromVariable('--accent-dark'),
        },
      },
    },
  },
  plugins: [],
};
