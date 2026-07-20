/** @type {import('tailwindcss').Config} */

/*
 * Paleta de marca Inovaris — sistema de ads "Paca Rentable" (2026-07).
 * Denim azul primario · navy en títulos · fondos crema · coral como acento
 * único · gold solo para detalles (estrellas/monedas).
 *
 * Los NOMBRES de token (brand.green / greenDark / orange / mint...) se
 * conservan por estabilidad de clases en los componentes; sus VALORES se
 * remapearon a la nueva paleta. Mapa: green=denim, greenDark=navy,
 * greenDeep=denim medio, orange=coral, cream=crema, mint=denim muy claro.
 */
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
        // Escala denim (usada por el tema de la calculadora legacy)
        rosa: { 50: "#eef3fa", 100: "#dce7f4", 200: "#b9cee8", 300: "#8fb0d8", 400: "#5b87c0", 500: "#2f66ad", 600: "#1E4B8F", 700: "#183c72", 800: "#132f5a", 900: "#102a54" },
        crema: "#FCFAF6",
        tinta: "#102A54",
        brand: {
          green: "#1E4B8F",      // primario · denim azul
          greenDark: "#102A54",  // navy · títulos y fondos oscuros
          greenDeep: "#2B5CA6",  // denim medio · glows sobre navy
          orange: "#EB7A64",     // acento ÚNICO · coral (CTAs, énfasis)
          cream: "#FCFAF6",      // crema · fondos y texto claro
          mint: "#E9EEF7",       // denim muy claro · fondos suaves de sección
          gold: "#DAB270",       // detalle · estrellas / monedas
        },
      },
    },
  },
  plugins: [],
};
