/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        paper: '#F4EFE6',
        ink: '#1A1A1A',
        fog: '#0E1A24',
        bridge: 'rgb(var(--c-red) / <alpha-value>)',
        teal: 'rgb(var(--c-teal) / <alpha-value>)',
        gold: 'rgb(var(--c-gold) / <alpha-value>)',
        rule: 'rgb(var(--c-rule) / <alpha-value>)',
        fg: 'rgb(var(--c-fg) / <alpha-value>)',
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        serif: ['"PT Serif"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
        mast: ['"UnifrakturCook"', '"Old Standard TT"', 'serif'],
        old: ['"Old Standard TT"', 'serif'],
        hand: ['"Caveat"', 'cursive'],
      },
    },
  },
  plugins: [],
};
