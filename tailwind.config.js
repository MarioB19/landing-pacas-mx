/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
    "./lib/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      colors: {
        rosa: { 50: "#fdf2f6", 100: "#fce7ef", 200: "#fbcfe0", 300: "#f9a8c5", 400: "#f4719e", 500: "#ea4c7d", 600: "#d92a5e", 700: "#bc1c4a", 800: "#9c1a3f", 900: "#821a38" },
        crema: "#fdf9f6",
        tinta: "#3d2530",
        brand: {
          green: "#C13B63",
          greenDark: "#432127",
          greenDeep: "#8E2F4E",
          orange: "#E8742F",
          cream: "#FFF9F2",
          mint: "#FBEFF3",
        },
      },
    },
  },
  plugins: [],
};
