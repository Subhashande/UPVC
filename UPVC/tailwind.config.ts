import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        goldenOak: "#C0893B",
        mahogany: "#4B1E1B",
        walnut: "#7A4A28",
        mattBlack: "#222222",
        anthracite: "#4A4A4A",
        accent: {
          DEFAULT: "#D4AF37",
          soft: "#E6C65B"
        }
      },
      boxShadow: {
        soft: "0 6px 20px rgba(0,0,0,0.08)"
      },
      fontFamily: {
        sans: ['"Inter"', "system-ui", "Segoe UI", "Roboto", "Arial", "sans-serif"]
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0", transform: "translateY(8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" }
        }
      },
      animation: {
        fadeIn: "fadeIn 500ms ease-out"
      }
    }
  },
  plugins: []
} satisfies Config;
