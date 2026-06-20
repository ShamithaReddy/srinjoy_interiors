import type { Config } from "tailwindcss";

/**
 * Srinjoy Interiors — Brand Design System (Tailwind tokens)
 * Palette derived from the brand mark: deep "Ink Navy" field + "Brass Gold" emblem,
 * warm ivory paper, stone neutrals. Editorial serif display + clean sans body.
 */
const config: Config = {
  content: ["./src/**/*.{ts,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: "#14233A", // primary brand / dark surfaces
          900: "#0E1A2B",
          800: "#14233A",
          700: "#1E3251",
          600: "#2A4571",
        },
        brass: {
          DEFAULT: "#C9A24B", // gold accent
          600: "#B68B36",
          400: "#D9BC73",
          200: "#EBD9A8",
        },
        ivory: "#F6F1E7", // warm paper background
        stone: {
          DEFAULT: "#D9CFC0",
          300: "#E7DECF",
          500: "#C7BBA8",
          700: "#8C8273",
        },
        ink: "#1C1C1C", // primary text
      },
      fontFamily: {
        // Loaded via next/font in layout.tsx -> CSS variables
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      fontSize: {
        // Fluid display scale (clamp) — larger and tighter for an editorial, luxury feel
        "display-xl": ["clamp(3rem, 7vw, 6rem)", { lineHeight: "1.0", letterSpacing: "-0.03em" }],
        "display-lg": ["clamp(2.5rem, 5vw, 4.25rem)", { lineHeight: "1.05", letterSpacing: "-0.025em" }],
        "display-md": ["clamp(1.9rem, 3.4vw, 2.9rem)", { lineHeight: "1.1", letterSpacing: "-0.02em" }],
      },
      maxWidth: {
        container: "1280px",
      },
      borderRadius: {
        card: "14px",
      },
      boxShadow: {
        soft: "0 10px 40px -12px rgba(20, 35, 58, 0.18)",
        lift: "0 18px 60px -18px rgba(20, 35, 58, 0.30)",
      },
      letterSpacing: {
        label: "0.22em",
      },
      transitionTimingFunction: {
        brand: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "kenburns": {
          "0%": { transform: "scale(1) translateY(0)" },
          "100%": { transform: "scale(1.08) translateY(-2%)" },
        },
        "marquee": {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.7s var(--ease-brand) both",
        kenburns: "kenburns 18s ease-out infinite alternate",
        marquee: "marquee 28s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
