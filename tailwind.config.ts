import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: { DEFAULT: "#0A1A2F", text: "#13243B" },
        paper: { DEFAULT: "#F3EFE5" },
        sand: { DEFAULT: "#EAE3D4" },
        amber: { DEFAULT: "#F2A937", light: "#FFC25A", deep: "#C98F1E" },
        navy: { DEFAULT: "#2A63A8", soft: "#E8F0FA" },
        mint: { DEFAULT: "#1F9C7F", soft: "#E7F4EF" },
      },
      fontFamily: {
        sans: ["var(--font-body)", "Plus Jakarta Sans", "Cairo", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "Sora", "Cairo", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "Space Mono", "ui-monospace", "monospace"],
      },
      borderRadius: { tile: "14px" },
    },
  },
  plugins: [],
};

export default config;
