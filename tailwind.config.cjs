/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],

  theme: {
    extend: {
      colors: {
        brand: {
          primary: "var(--brand-primary)",
          hover: "var(--brand-hover)",
          green: "var(--brand-green)",
          accent: "var(--brand-accent)",
          background: "var(--brand-background)",
          surface: "var(--brand-surface)",
          soft: "var(--brand-soft)",
          heading: "var(--brand-heading)",
          muted: "var(--brand-muted)",
          border: "var(--brand-border)",
        },
      },

      fontFamily: {
        brand: ["var(--brand-font)"],
      },
    },
  },

  plugins: [],
};
