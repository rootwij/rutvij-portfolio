/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        space: {
          DEFAULT: '#060708',
          900: '#090b0f',
          800: '#0d1015',
          700: '#11151c',
        },
        graphite: {
          DEFAULT: '#14171d',
          light: '#1b1f27',
          line: '#242a33',
        },
        ice: '#eef1f5',
        silver: {
          DEFAULT: '#aab2c0',
          dim: '#7b8493',
          faint: '#525a68',
        },
        teal: {
          DEFAULT: '#6f9b97',
          dim: '#456360',
          deep: '#2b3f3d',
        },
        gold: {
          DEFAULT: '#c2a878',
          dim: '#8a7a55',
        },
      },
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      letterSpacing: {
        eyebrow: '0.34em',
        wide2: '0.18em',
      },
      maxWidth: {
        prose2: '64ch',
      },
      transitionTimingFunction: {
        cinematic: 'cubic-bezier(0.16, 1, 0.3, 1)',
        smooth: 'cubic-bezier(0.4, 0, 0.2, 1)',
      },
      keyframes: {
        beacon: {
          '0%,100%': { opacity: '0.3' },
          '50%': { opacity: '0.85' },
        },
      },
      animation: {
        beacon: 'beacon 4.5s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
