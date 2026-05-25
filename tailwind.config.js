/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{vue,js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#003DA5',
          dark: '#002A7A',
        },
        secondary: '#00A651',
        warning: '#F59E0B',
        danger: '#EF4444',
        bg: '#F4F6F9',
        surface: '#FFFFFF',
        border: '#E2E8F0',
        sidebar: '#1A2B4A',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      borderRadius: {
        card: '8px',
      },
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
  ],
}
