/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: { sans: ['Manrope', 'system-ui', 'sans-serif'] },
      colors: {
        ink: 'var(--text)',
        muted: 'var(--muted)',
        glass: 'var(--glass)',
        glass2: 'var(--glass2)',
        ring: 'var(--ring)',
        blue1: 'var(--blue1)',
        blue2: 'var(--blue2)',
        pale: 'var(--pale)',
        'soft-rose': 'var(--rose)',
        'soft-amber': 'var(--amber)',
      },
      boxShadow: {
        glass: 'inset 0 2px 3px var(--line), inset 0 -4px 9px var(--hole), 0 12px 26px var(--shadow)',
        pill: 'inset 0 2px 3px var(--line), inset 0 -3px 6px var(--hole), 0 6px 14px var(--shadow)',
        well: 'inset 0 3px 6px var(--hole), inset 0 -1px 2px var(--line)',
      },
      keyframes: {
        flip: {
          '50%': { transform: 'translateY(-46px) rotateX(900deg)' },
          '100%': { transform: 'rotateX(1800deg)' },
        },
        pulseRing: { '50%': { boxShadow: '0 0 0 4px var(--blue2)' } },
      },
      animation: { flip: 'flip 1.2s ease-in-out', pulseRing: 'pulseRing .5s 2' },
    },
  },
  plugins: [],
};
