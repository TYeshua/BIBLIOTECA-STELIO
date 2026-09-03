/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Ink & paper — a scholar's reading copy
        ink: '#26201A',        // warm iron-gall near-black (body text)
        'ink-soft': '#5B5044', // faded ink (secondary text)
        paper: '#F3EDE0',      // warm aged paper (main ground)
        'paper-deep': '#E8DDC8', // darker leaf (alternating sections)
        oxblood: '#7B1E28',    // primary — deepened from the old wine red
        pine: '#2E4232',       // "veredas antigas" — deep forest green
        gilt: '#B08542',       // sparing bronze/ochre for rules & marks

        // legacy aliases kept so stray references don't break
        primary: '#7B1E28',
        'brand-red': '#7B1E28',
        'brand-gold': '#B08542',
        'brand-cream': '#F3EDE0',
        secondary: '#F3EDE0',
        accent: '#B08542',
        text: '#26201A',
      },
      fontFamily: {
        serif: ['Newsreader', 'Georgia', 'serif'],
        sans: ['Newsreader', 'Georgia', 'serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
      },
      letterSpacing: {
        rail: '0.18em',
      },
      animation: {
        'fade-in': 'fade-in 0.5s ease-out both',
        'rise': 'rise 0.7s cubic-bezier(0.16, 1, 0.3, 1) both',
        'ink-in': 'ink-in 0.9s cubic-bezier(0.16, 1, 0.3, 1) both',
        'slide-left': 'slide-left 0.3s ease-out',
        'scale-up': 'scale-up 0.25s ease-out',
      },
      keyframes: {
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        rise: {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'ink-in': {
          '0%': { opacity: '0', transform: 'translateY(0.35em)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'slide-left': {
          '0%': { transform: 'translateX(100%)' },
          '100%': { transform: 'translateX(0)' },
        },
        'scale-up': {
          '0%': { transform: 'scale(0.97)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}
