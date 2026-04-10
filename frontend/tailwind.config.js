/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        darkBg: "#0f111a",
        darkPanel: "#1a1d2d",
        darkBorder: "#2a2d3d",
        primary: "#6366f1",
        primaryHover: "#4f46e5",
        accent: "#a855f7"
      }
    },
  },
  plugins: [],
}
