/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sarabun: ["Sarabun", "sans-serif"],
      },
      colors: {
        primary: "#3b82c4",
        "primary-dark": "#2f6aa0",
      },
      maxWidth: {
        container: "1000px",
      },
    },
  },
  plugins: [],
};
