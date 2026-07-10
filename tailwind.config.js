/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      colors: {
        ink: {
          50: '#f7f7f7',
          100: '#e3e3e3',
          200: '#c8c8c8',
          300: '#a4a4a4',
          400: '#818181',
          500: '#666666',
          600: '#515151',
          700: '#434343',
          800: '#383838',
          900: '#1a1a1a',
          950: '#0a0a0a',
        },
        gold: {
          50: '#fbf7ea',
          100: '#f4ecc9',
          200: '#e9d691',
          300: '#dfc161',
          400: '#d4ab3a',
          500: '#c19626',
          600: '#a3791d',
          700: '#7f5c1a',
          800: '#68491b',
          900: '#583c1a',
        },
        maroon: {
          50: '#fbeced',
          100: '#f4cfd1',
          200: '#e6a1a5',
          300: '#d3696f',
          400: '#bc3c44',
          500: '#9c1f28',
          600: '#7f1620',
          700: '#67131c',
          800: '#57131b',
          900: '#4c1319',
        },
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg, #dfc161 0%, #a3791d 100%)',
        'dark-gradient': 'linear-gradient(180deg, rgba(10,10,10,0) 0%, rgba(10,10,10,0.95) 100%)',
      },
    },
  },
  plugins: [],
}
