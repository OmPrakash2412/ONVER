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
          navy: "#123B5D",
          "navy-light": "#1B4F72",
          "navy-dark": "#0B253A",
          blue: "#2563EB",
          "blue-hover": "#1D4ED8",
          "blue-light": "#EFF6FF",
          "blue-subtle": "#DBEAFE",
          surface: "#F8FAFC",
          slate: "#64748B",
          dark: "#111827",
          border: "#E5E7EB",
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
