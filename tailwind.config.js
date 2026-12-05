/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    fontFamily: {
      sans: ["DM Sans", "Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      display: ["DM Sans", "Inter", "ui-sans-serif", "system-ui", "sans-serif"],
    },
    fontSize: {
      xs: ["0.75rem", { lineHeight: "1.4" }],
      sm: ["0.875rem", { lineHeight: "1.55" }],
      base: ["1rem", { lineHeight: "1.7" }],
      lg: ["1.125rem", { lineHeight: "1.7" }],
      xl: ["1.25rem", { lineHeight: "1.4" }],
      "2xl": ["1.5rem", { lineHeight: "1.3" }],
      "3xl": ["1.875rem", { lineHeight: "1.2" }],
      "4xl": ["2.25rem", { lineHeight: "1.15" }],
      "5xl": ["3rem", { lineHeight: "1.1" }],
      "6xl": ["3.75rem", { lineHeight: "1.05" }],
      "7xl": ["4.5rem", { lineHeight: "1.02" }],
      "8xl": ["6rem", { lineHeight: "0.98" }],
      "9xl": ["8rem", { lineHeight: "0.95" }],
    },
    extend: {},
  },
  plugins: [],
};
