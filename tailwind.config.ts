import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Sampled from the Figma file
        chrome: "#181818", // bars, sidebars, editor chrome
        paper: "#1f1f1f", // content column
        cell: "#1f1f1f", // grid cells
        card: "#181818", // card header strips
        line: "#2b2b2b", // all borders
        gutter: "#4a4a4a", // line numbers
        muted: "#8f8f8f", // section labels, secondary text
        soft: "#b1b1b1", // body text
        fg: "#ffffff",
        butter: "#f7f4be", // arrow / highlight accent
        mint: "#7ee787", // status dot / heading accent
      },
      fontFamily: {
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
        display: ["var(--font-display)", "system-ui", "sans-serif"],
      },
      keyframes: {
        blink: {
          "0%,49%": { opacity: "1" },
          "50%,100%": { opacity: "0" },
        },
        pulseDot: {
          "0%,100%": { opacity: "1", transform: "scale(1)" },
          "50%": { opacity: "0.45", transform: "scale(0.82)" },
        },
      },
      animation: {
        blink: "blink 1.05s steps(1) infinite",
        pulseDot: "pulseDot 2s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
