/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#0F172A", // fondo principal (azul oscuro)
        secondary: "#1E293B", // gris azulado
        accent: "#38BDF8", // celeste brillante
      },
    },
  },
  plugins: [],
};
