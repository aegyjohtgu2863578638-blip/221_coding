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
        "mc-dark": "#1E1E1E",
        "mc-darker": "#151515",
        "mc-light": "#2A2A2A",
        "mc-border": "#3A3A3A",
        redstone: {
          light: "#FF0000",
          DEFAULT: "#CC0000",
          dark: "#990000",
        },
      },
      fontFamily: {
        pixel: ['"Press Start 2P"', "cursive", "monospace"],
        display: ['"VT323"', "monospace"],
        body: [
          "Inter",
          "-apple-system",
          "BlinkMacSystemFont",
          '"Segoe UI"',
          "Roboto",
          "sans-serif",
        ],
      },
      backgroundImage: {
        "redstone-gradient":
          "linear-gradient(135deg, #FF0000 0%, #CC0000 50%, #990000 100%)",
        "stone-texture":
          "linear-gradient(180deg, #1E1E1E 0%, #252525 50%, #1A1A1A 100%)",
      },
      boxShadow: {
        "mc-inset": "inset 0 2px 4px 0 rgba(0, 0, 0, 0.6)",
        "mc-card":
          "0 4px 6px -1px rgba(0, 0, 0, 0.5), 0 2px 4px -2px rgba(0, 0, 0, 0.4)",
      },
      animation: {
        "pulse-redstone": "pulse-redstone 2s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "fade-in-up": "fadeInUp 0.5s ease-out forwards",
        "fade-in": "fadeIn 0.4s ease-out forwards",
        "float": "float 3s ease-in-out infinite",
        "glow-pulse": "glowPulse 3s ease-in-out infinite",
        "redstone-blink": "redstoneBlink 1.5s step-end infinite",
        "wiggle": "pixelWiggle 0.3s ease-in-out",
        "title-glow": "titleGlow 3s ease-in-out infinite",
      },
      keyframes: {
        "pulse-redstone": {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.5" },
        },
        fadeInUp: {
          from: { opacity: "0", transform: "translateY(24px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-6px)" },
        },
        glowPulse: {
          "0%, 100%": { boxShadow: "0 4px 0 0 #1A1814, 0 6px 20px 0 rgba(0,0,0,0.6), 0 0 16px 0 rgba(255,60,20,0.08)" },
          "50%": { boxShadow: "0 4px 0 0 #1A1814, 0 6px 20px 0 rgba(0,0,0,0.6), 0 0 28px 0 rgba(255,60,20,0.2)" },
        },
        redstoneBlink: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.3" },
        },
        pixelWiggle: {
          "0%, 100%": { transform: "rotate(0deg)" },
          "25%": { transform: "rotate(-2deg)" },
          "75%": { transform: "rotate(2deg)" },
        },
        titleGlow: {
          "0%, 100%": { textShadow: "3px 3px 0 rgba(0,0,0,0.6), 0 0 8px rgba(255,50,20,0.3)" },
          "50%": { textShadow: "3px 3px 0 rgba(0,0,0,0.6), 0 0 20px rgba(255,50,20,0.6), 0 0 40px rgba(255,50,20,0.2)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;