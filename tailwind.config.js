/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#F8EBD5',
        parchment: '#F5E8D4',
        burgundy: '#740F26',
        rose: '#A52A35',
        gold: '#C6A15B',
        'gold-deep': '#8E6F2F',
        wine: '#54202A',
        champagne: '#FFF5E8',
      },
      fontFamily: {
        script: ['"Great Vibes"', '"Playfair Display"', 'cursive'],
        display: ['"Playfair Display"', '"Noto Serif Kannada"', 'serif'],
        serif: ['"Cormorant Garamond"', '"Noto Serif Kannada"', 'serif'],
        body: ['"Lora"', '"Libre Baskerville"', '"Noto Serif Kannada"', 'serif'],
        label: ['"Libre Baskerville"', '"Lora"', '"Noto Serif Kannada"', 'serif'],
        kannada: ['"Noto Serif Kannada"', '"Cormorant Garamond"', 'serif'],
      },
    },
  },
  plugins: [],
};
