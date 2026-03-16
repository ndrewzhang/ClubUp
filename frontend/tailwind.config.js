/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,jsx,ts,tsx}', './components/**/*.{js,jsx,ts,tsx}'],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        green: {
          primary: '#1B4332',
          light: '#40916C',
          muted: '#D8F3DC',
        },
        gold: '#C9A84C',
        cream: '#FAF7F2',
        charcoal: '#1C1C1E',
        gray: {
          light: '#F2F2F7',
          mid: '#C7C7CC',
          dark: '#636366',
        },
      },
    },
  },
  plugins: [],
};
