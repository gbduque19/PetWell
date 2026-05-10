import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx,js,jsx,mdx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: "#1B4F72",
          50: "#EBF2F8",
          100: "#C9DBEB",
          200: "#94B7D6",
          300: "#5F92C2",
          400: "#3270A8",
          500: "#1B4F72",
          600: "#163F5C",
          700: "#102E43",
          800: "#0B1F2D",
          900: "#050F17",
        },
        amber: {
          DEFAULT: "#F39C12",
          50: "#FEF6E7",
          100: "#FCE7BC",
          200: "#F9CE85",
          300: "#F6B54E",
          400: "#F4A52A",
          500: "#F39C12",
          600: "#C57E0E",
          700: "#965F0A",
          800: "#684106",
          900: "#3A2403",
        },
        ink: "#0F172A",
        bg: "#FAFAFA",
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["Plus Jakarta Sans", "Inter", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 8px 30px rgba(15, 23, 42, 0.08)",
        glow: "0 0 0 6px rgba(243, 156, 18, 0.15)",
      },
      backgroundImage: {
        "grid-faint":
          "linear-gradient(to right, rgba(27,79,114,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(27,79,114,0.06) 1px, transparent 1px)",
      },
    },
  },
  plugins: [],
};

export default config;
