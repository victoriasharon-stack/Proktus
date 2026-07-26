/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink:    '#070D18',
        slab:   '#0C1526',
        panel:  '#111D33',
        raise:  '#16263F',
        line:   '#1F3355',
        line2:  '#2C4670',
        mute:   '#7D93B4',
        paper:  '#E8EEF7',
        blue:   '#4C8DFF',
        blueDim:'#1B2F53',
        ok:     '#43C59E',
        warn:   '#E3A84C',
        bad:    '#E4707A'
      },
      fontFamily: {
        display: ['Newsreader', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace']
      },
      borderRadius: { sm: '2px', DEFAULT: '3px', md: '4px', lg: '6px' },
      maxWidth: { shell: '1180px' }
    }
  },
  plugins: []
}
