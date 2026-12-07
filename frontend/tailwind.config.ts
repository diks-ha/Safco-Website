import type { Config } from "tailwindcss";

const config: Config = {
  corePlugins: {
    // Use custom `.container` in globals.css (1200px centered)
    container: false,
  },
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/sections/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-jost)", "sans-serif"],
      },
      colors: {
        background: "#FAFAF8",
        foreground: "#25251F",
        primary: "#34342F",
        secondary: "#77745F",
        accent: "#A6A182",
        "brand-yellow": "#A6A182",
        "text-primary": "#25251F",
        "text-secondary": "#68675E",
      },
    },
  },
  plugins: [],
};

export default config;
