import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          navy: "#1E293B",
          "navy-light": "#334155",
          "navy-dark": "#111827",
          blue: "#D97706",
          "blue-hover": "#B45309",
          "blue-light": "#FFFBEB",
          "blue-subtle": "#FEF3C7",
          surface: "#FAF7F2",
          slate: "#64748B",
          dark: "#111827",
          border: "#E7E2D8",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "-apple-system", "sans-serif"],
      },
      boxShadow: {
        soft: "0 2px 10px rgba(18, 59, 93, 0.04)",
        card: "0 4px 20px -2px rgba(18, 59, 93, 0.06)",
        float: "0 12px 30px -4px rgba(18, 59, 93, 0.12)",
      },
    },
  },
  plugins: [],
};
export default config;
