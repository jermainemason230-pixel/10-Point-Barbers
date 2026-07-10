import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./hooks/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: "#F5EFE0", // warm off-white — primary background
        parchment: "#EDE3CC", // slightly darker — card backgrounds
        espresso: "#1C1008", // near-black — primary text, dark sections
        rust: "#B84A2F", // primary accent — CTAs, highlights
        olive: "#4E5E30", // secondary accent — badges, borders
        sand: "#C9A96E", // mid-tone warm tan — decorative
        charcoal: "#2B2B2B", // alternate dark section background
      },
      fontFamily: {
        display: ["var(--font-oswald)", "sans-serif"],
        serif: ["var(--font-crimson)", "Georgia", "serif"],
        mono: ["var(--font-courier)", "Courier New", "monospace"],
      },
      keyframes: {
        "hero-rise": {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "hero-rise": "hero-rise 320ms ease-out both",
      },
    },
  },
  plugins: [],
};

export default config;
