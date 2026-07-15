import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        primary: "#0891B2",
        "primary-light": "#22D3EE",
        accent: "#D97706",
        "bg-main": "#ECFEFF",
        "text-primary": "#0E7490",
      },
    },
  },
  plugins: [],
};
export default config;
