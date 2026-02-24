import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#090220",
        mid: "#180739",
        haze: "#f4f5fc"
      },
      boxShadow: {
        card: "0 14px 40px -24px rgba(16, 24, 40, 0.28)",
        cardHover: "0 24px 52px -22px rgba(16, 24, 40, 0.35)"
      }
    }
  },
  plugins: []
};

export default config;
