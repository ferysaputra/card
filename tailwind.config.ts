import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          "Inter",
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "sans-serif"
        ]
      },
      colors: {
        ink: "#111111",
        coal: "#171519",
        plum: "#241820",
        petal: "#E95F7D",
        honey: "#F4B860",
        mint: "#7DD3C7"
      },
      boxShadow: {
        card: "0 24px 70px rgba(0, 0, 0, 0.36)",
        glow: "0 0 0 1px rgba(244, 184, 96, 0.22), 0 18px 60px rgba(233, 95, 125, 0.18)"
      }
    }
  },
  plugins: []
} satisfies Config;
