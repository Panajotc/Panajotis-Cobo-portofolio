import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#080b12",
        panel: "#0e1420",
        line: "#1d2838",
        copy: "#d6deea",
        muted: "#95a3b8",
        accent: "#56d4b8",
        gold: "#f7c66a",
        rose: "#f08aa6",
      },
      boxShadow: {
        glow: "0 22px 70px rgba(86, 212, 184, 0.12)",
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
} satisfies Config;
