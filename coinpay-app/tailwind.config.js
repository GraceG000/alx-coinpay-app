/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#5B5FEF",
        background: "#0B0F1A",
        card: "#161B2E",
        muted: "#9CA3AF",
      },
    },
  },
  plugins: [],
};
