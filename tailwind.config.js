/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        sage: '#6F8F72',
        forest: '#344E41',
        'sage-light': '#DDE7D8',
        canvas: '#F7F8F4',
        ink: '#26332B',
        muted: '#68756B',
        warning: '#A66A18',
        error: '#B54747',
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
