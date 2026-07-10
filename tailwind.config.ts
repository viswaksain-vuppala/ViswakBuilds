import type { Config } from 'tailwindcss';

// Design tokens live as RGB triplets in globals.css (:root) so Tailwind
// opacity modifiers (e.g. text-ink/5) work against the same source of truth.
const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './lib/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        bg: 'rgb(var(--bg) / <alpha-value>)',
        accent: 'rgb(var(--accent) / <alpha-value>)',
        ink: 'rgb(var(--ink) / <alpha-value>)',
        muted: 'rgb(var(--muted) / <alpha-value>)',
        surface: 'rgb(var(--surface) / <alpha-value>)',
        edge: 'rgb(var(--edge) / <alpha-value>)',
      },
      fontFamily: {
        syne: ['var(--font-syne)', 'ui-sans-serif', 'sans-serif'],
        mono: ['var(--font-dm-mono)', 'ui-monospace', 'monospace'],
        serif: ['var(--font-instrument)', 'ui-serif', 'serif'],
      },
      letterSpacing: {
        label: '0.15em',
      },
    },
  },
  plugins: [],
};
export default config;
