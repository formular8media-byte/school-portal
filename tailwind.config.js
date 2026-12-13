/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          50: '#f0f4fa',
          100: '#dce6f2',
          200: '#bccde3',
          300: '#8fadcd',
          400: '#6289bb',
          500: '#426da4',
          600: '#325687',
          700: '#29456d',
          800: '#243c5b',
          900: '#1b2f4a',
          950: '#101d31',
        },
        gold: {
          50: '#fdf9ef',
          100: '#faf0d8',
          200: '#f4e0b0',
          300: '#ecc97f',
          400: '#e4af4f',
          500: '#dc972f',
          600: '#c07a24',
          700: '#9d5e20',
          800: '#7f4b20',
          900: '#693e1f',
        },
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
