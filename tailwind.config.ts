import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        petrol: {
          50: "#E8EEF3",
          100: "#C5D3DE",
          200: "#9EB5C7",
          300: "#7796AF",
          400: "#587E9E",
          500: "#3A678D",
          600: "#2D5980",
          700: "#1B4F72",
          800: "#143E5C",
          900: "#0D2B43",
        },
        amber: {
          50: "#FEF6E3",
          100: "#FCE8B7",
          200: "#FAD986",
          300: "#F8CA56",
          400: "#F6BE34",
          500: "#F39C12",
          600: "#E08E0E",
          700: "#C77B0A",
          800: "#A86706",
          900: "#7A4A04",
        },
        ink: "#0F172A",
        bg: "#FAFBFC",
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["'Plus Jakarta Sans'", "Inter", "sans-serif"],
      },
      boxShadow: {
        soft: "0 8px 24px -8px rgba(15,23,42,0.08), 0 2px 6px -2px rgba(15,23,42,0.05)",
        glow: "0 12px 40px -12px rgba(27,79,114,0.4)",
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
