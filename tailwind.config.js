export default {content: [
  './index.html',
  './src/**/*.{js,ts,jsx,tsx}'
],
  theme: {
    extend: {
      colors: {
        void: '#000000',
        ash: '#08080a',
        smoke: '#131316',
        cream: '#f2ece1',
        muted: '#7e7a72',
        gold: '#c9a25f',
        dusk: '#7590b6',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        hand: ['Caveat', 'cursive'],
      },
      letterSpacing: {
        cinematic: '0.42em',
        wide2: '0.18em',
      },
    },
  },
}
