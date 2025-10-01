/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}", // Asegúrate que esta ruta apunta a tus componentes
  ],
  theme: {
    extend: {
      colors: {
        cambridge: "#9ebc9e",
        teaRose: "#ffcfd2",
        cherry: "#ffafc5",
        eggplant: "#553e4e",
        cerise: "#e0479e",
      },
    },
  },
  plugins: [],
};
