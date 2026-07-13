/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        black: "#000000",
        zinc: {
          950: "#020202",
          900: "#0D0D12",
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Menlo', 'monospace'],
        display: ['Montserrat', 'Impact', 'sans-serif'],
      },
      letterSpacing: {
        'ultra': '0.5em',
        'mega': '1em',
      }
    },
  },
  plugins: [],
}
