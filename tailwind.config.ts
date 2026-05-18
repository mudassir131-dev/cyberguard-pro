import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "var(--bg)",
        "surface-1": "var(--surface-1)",
        "surface-2": "var(--surface-2)",
        "surface-3": "var(--surface-3)",
        border: "var(--border)",
        "border-glow": "var(--border-glow)",
        accent: "var(--accent)",
        "accent-blue": "var(--accent-blue)",
        danger: "var(--danger)",
        warn: "var(--warn)",
        "text-bright": "var(--text-bright)",
        "text-body": "var(--text-body)",
        "text-dim": "var(--text-dim)",
      },
      fontFamily: {
        display: ["Oxanium", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
        body: ["DM Sans", "sans-serif"],
      },
      backgroundImage: {
        "hex-grid": "url('/hex-pattern.svg')",
      },
      animation: {
        hexPulse: "hexPulse 3s infinite",
        blink: "blink 1s infinite",
        radarSweep: "radarSweep 1.5s linear infinite",
        reveal: "reveal 1s forwards",
        glowPulse: "glowPulse 2s infinite",
        slideUp: "slideUp 0.3s ease-out forwards",
      },
      keyframes: {
        hexPulse: {
          "0%, 100%": { opacity: "0.4" },
          "50%": { opacity: "0.8" },
        },
        blink: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0" },
        },
        radarSweep: {
          from: { transform: "rotate(0deg)" },
          to: { transform: "rotate(360deg)" },
        },
        reveal: {
          from: { width: "0" },
          to: { width: "100%" },
        },
        glowPulse: {
          "0%, 100%": { boxShadow: "0 0 8px #00ffa330" },
          "50%": { boxShadow: "0 0 24px #00ffa360" },
        },
        slideUp: {
          from: { transform: "translateY(16px)", opacity: "0" },
          to: { transform: "translateY(0)", opacity: "1" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
