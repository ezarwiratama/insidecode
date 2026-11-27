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
