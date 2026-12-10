/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        background: 'var(--color-bg)',
        surface: {
          DEFAULT: 'var(--color-surface)',
          elevated: 'var(--color-surface-elevated)',
          border: 'var(--color-border)',
          'border-hover': 'var(--color-border-hover)',
        },
        primary: {
          DEFAULT: 'var(--color-accent)',
          light: 'var(--color-accent-light)',
          dark: 'var(--color-accent-dark)',
          foreground: 'var(--color-accent-fg)',
        },
        accent: {
          electric: 'var(--color-electric)',
          blue: 'var(--color-electric)',
          cyan: '#38BDF8',
        },
        text: {
          primary: 'var(--color-text-primary)',
          secondary: 'var(--color-text-secondary)',
          muted: 'var(--color-text-muted)',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        mono: ['"JetBrains Mono"', 'Fira Code', 'monospace'],
      },
      boxShadow: {
        'glow-gold': '0 0 40px -8px var(--color-accent-glow)',
        'glow-electric': '0 0 32px -8px var(--color-electric-glow)',
        'editorial': '0 24px 48px -18px rgba(0, 0, 0, 0.45)',
        'editorial-light': '0 20px 42px -18px rgba(17, 22, 34, 0.12)',
      },
    },
  },
  plugins: [],
}
