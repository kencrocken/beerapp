import type { Config } from "tailwindcss";
import forms from "@tailwindcss/forms";

export default {
  content: ["./app/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#f0f7ff",
          100: "#d6e9ff",
          200: "#b4d4ff",
          300: "#82b6ff",
          400: "#5394ff",
          500: "#2a72f7",
          600: "#1f59d4",
          700: "#1a45a7",
          800: "#193a84",
          900: "#1a326b"
        }
      }
    }
  },
  plugins: [forms]
} satisfies Config;
