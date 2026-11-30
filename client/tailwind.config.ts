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
        ink: "#0B0F14",
        navy: "#0B1A5C",
        royal: "#2F5BFF",
        lime: "#D4F53C",
        white: "#FFFFFF",
      },
      fontFamily: {
        sans: ["var(--font-jakarta)", "Arial", "Helvetica", "sans-serif"],
        serif: ["var(--font-instrument)", "Georgia", "serif"],
        mono: ["var(--font-jetbrains)", "Courier New", "monospace"],
      },
      fontSize: {
        body: [
          "clamp(1rem, 0.95rem + 0.15vw, 1.0625rem)",
          { lineHeight: "1.6" },
        ],
        secondary: [
          "clamp(0.9375rem, 0.9rem + 0.1vw, 1rem)",
          { lineHeight: "1.6" },
        ],
        label: [
          "clamp(0.75rem, 0.72rem + 0.1vw, 0.8125rem)",
          { lineHeight: "1.4" },
        ],
        heading: [
          "clamp(2rem, 1.4rem + 2vw, 3rem)",
          { lineHeight: "1.1" },
        ],
      },
      letterSpacing: {
        editorial: "-0.045em",
      },
      screens: {
        "3xl": "1800px",
      },
    },
  },
  plugins: [],
};

export default config;
