import type { Config } from "tailwindcss";
import typography from "@tailwindcss/typography";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-inter)", "Inter", "system-ui", "sans-serif"]
      },
      colors: {
        ink: {
          950: "#0b0d0f",
          900: "#14171a",
          800: "#23272c",
          700: "#3a4047",
          600: "#59616b",
          100: "#eceff2",
          50: "#f7f8f9"
        }
      },
      boxShadow: {
        soft: "0 1px 2px rgba(11, 13, 15, 0.06)"
      }
    }
  },
  plugins: [typography]
};

export default config;
