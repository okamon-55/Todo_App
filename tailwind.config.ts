import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        green: {
          50:  "#f0fdf4",
          100: "#dcfce7",
          200: "#bbf7d0",
          300: "#86efac",
          400: "#4ade80",
          500: "#22c55e",
          600: "#16a34a",
          700: "#15803d",
          800: "#166534",
          900: "#14532d",
          950: "#052e16",
        },
        emerald: {
          50:  "#ecfdf5",
          100: "#d1fae5",
          400: "#34d399",
          500: "#10b981",
          600: "#059669",
          700: "#047857",
        },
      },
      animation: {
        "slide-in":   "slideIn 0.35s ease-out",
        "slide-out":  "slideOut 0.3s ease-in forwards",
        "bounce-in":  "bounceIn 0.4s cubic-bezier(0.34,1.56,0.64,1)",
        "fade-in":    "fadeIn 0.25s ease-out",
        "check-pop":  "checkPop 0.3s cubic-bezier(0.34,1.56,0.64,1)",
        "bar-grow":   "barGrow 0.8s ease-out",
      },
      keyframes: {
        slideIn:   { from: { opacity: "0", transform: "translateY(-16px)" }, to: { opacity: "1", transform: "translateY(0)" } },
        slideOut:  { from: { opacity: "1", transform: "translateX(0)" },     to: { opacity: "0", transform: "translateX(100%)" } },
        bounceIn:  { from: { opacity: "0", transform: "scale(0.8)" },        to: { opacity: "1", transform: "scale(1)" } },
        fadeIn:    { from: { opacity: "0" },                                  to: { opacity: "1" } },
        checkPop:  { "0%": { transform: "scale(0)" }, "70%": { transform: "scale(1.3)" }, "100%": { transform: "scale(1)" } },
        barGrow:   { from: { width: "0%" },                                   to: {} },
      },
    },
  },
  plugins: [],
};

export default config;
