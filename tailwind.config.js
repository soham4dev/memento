/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        'brand-blue': '#5b7eff',
        'brand-blue-light': '#7a9eff',
        'text-primary': '#1a1a1a',
        'text-secondary': '#666666',
        'surface-light': '#f7f7f7',
        'surface-dark': '#1e1e1e',
        'border-light': '#e0e0e0',
        'success': '#2eaa60',
        'warning': '#d4841c',
        'danger': '#d63828',
      },
      fontFamily: {
        'sans': ['Inter', 'system-ui', 'sans-serif'],
        'mono': ['IBM Plex Mono', 'monospace'],
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '12px',
        'base': '16px',
        'lg': '24px',
        'xl': '32px',
        '2xl': '40px',
        '3xl': '48px',
      },
      transitionDuration: {
        'smooth': '200ms',
      },
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
  ],
  darkMode: 'class',
}
