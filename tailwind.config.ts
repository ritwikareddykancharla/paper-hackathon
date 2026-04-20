/**
 * Tailwind v4 configuration mirror.
 *
 * NOTE: This project uses Tailwind CSS v4, which is CSS-first — all tokens
 * are declared in `app/globals.css` under `@theme { ... }` and Tailwind v4
 * does NOT read this file. It is kept here as a human-readable reference /
 * IDE hint and as a safety net if the project is ever downgraded to v3.
 *
 * The live source of truth for brand colors and font families is
 * `app/globals.css`.
 */
import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ground: "#FFFFFF",
        ink: "#0A0A0A",
        accent: "#FFD400",
        ash: "#6B6B6B",
        hairline: "#EDEDED",
        signal: "#E11D1D",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["var(--font-inter)", "ui-sans-serif", "system-ui", "sans-serif"],
        serif: ["var(--font-instrument-serif)", "ui-serif", "Georgia", "serif"],
        mono: ["var(--font-jetbrains-mono)", "ui-monospace", "SFMono-Regular", "Menlo", "monospace"],
      },
    },
  },
  plugins: [],
};

export default config;
