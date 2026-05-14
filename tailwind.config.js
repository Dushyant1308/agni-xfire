/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        agnix: {
          primary: "#0177cb",
          cta: "#e63946",
          dark: "#0f172a",
          charcoal: "#1a1a1a",
        },
      },
      fontFamily: {
        sans: ["Segoe UI", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        executive: "0.12em",
      },
    },
  },
  plugins: [],
};
