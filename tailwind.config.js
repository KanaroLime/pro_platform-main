/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,jsx}', './components/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: { sans: ['var(--font-roboto)', 'system-ui', 'sans-serif'] },
      colors: {
        brand: {
          orange: 'var(--color-orange)',
          'orange-soft': 'var(--color-orange-soft)',
          steel: 'var(--color-steel)',
          gray: 'var(--color-gray)',
          'gray-light': 'var(--color-gray-light)',
          pearl: 'var(--color-pearl)',
          ink: 'var(--color-ink)',
          black: '#000000',
          white: '#FFFFFF'
        }
      },
      boxShadow: {
        card: '0 1px 2px rgba(0,0,0,0.06), 0 6px 16px rgba(0,0,0,0.08)'
      },
      borderRadius: { xl: '12px' }
    }
  },
  plugins: []
}
