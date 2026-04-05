import tailwindcss from '@tailwindcss/vite';

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",  // Scan all React files in src
  ],
  theme: {
    extend: {},
  },
  plugins: [
  tailwindcss(),

  ],
}