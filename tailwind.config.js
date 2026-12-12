/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        grafik: {
          bg: "#090D16",
          card: "#111827",
          accent: "#8B7CFF"
        }
      }
    }
  },
  plugins: []
};