/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./App.{js,jsx,ts,tsx}",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: "#2E6319",
          dark: "#224B12",
          light: "#46832C",
          mint: "#DCF2D5",
          lime: "#D9F7C5",
          soft: "#EAF8E2",
        },
        surface: {
          DEFAULT: "#FFFFFF",
          alt: "#F8FAF8",
          muted: "#F2F5F1",
        },
        ink: {
          DEFAULT: "#151A13",
          muted: "#6B7468",
          subtle: "#9AA397",
        },
      },
    },
  },
  plugins: [],
};
