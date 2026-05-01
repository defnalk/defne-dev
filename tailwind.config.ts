import type { Config } from "tailwindcss";
import typography from "@tailwindcss/typography";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/**/*.{ts,tsx,mdx}",
    "./content/**/*.{ts,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-outfit)", "ui-sans-serif", "system-ui"],
        mono: ["ui-monospace", "SFMono-Regular", "Menlo", "monospace"],
      },
      colors: {
        ink: {
          950: "#07090c",
          900: "#0a0d12",
          800: "#0f1319",
          700: "#161c25",
          600: "#1f2730",
          500: "#2a333f",
        },
        steam: {
          50: "#f4f7fb",
          100: "#e6edf5",
          200: "#c6d4e3",
          300: "#9eb3c9",
        },
        accent: {
          hot: "#ff7a3d",
          warm: "#ffb347",
          cool: "#5cd0c5",
          cold: "#5eaaff",
        },
      },
      letterSpacing: {
        widest2: "0.32em",
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(255,255,255,0.06), 0 20px 60px -10px rgba(0,0,0,0.6)",
      },
      backgroundImage: {
        "grid-fade":
          "radial-gradient(circle at 50% 0%, rgba(94,170,255,0.08), transparent 60%)",
      },
    },
  },
  plugins: [typography],
};

export default config;
