import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Core
        limestone: "#E8E1D4",
        limestoneDark: "#C9BFA8",
        gold: "#B8924A",
        goldDeep: "#8B6F35",
        charcoal: "#2A2823",
        stone: "#6B6357",
        cream: "#F5F0E6",
        // Earth-strata accents (from the brand stone column)
        sandstone: "#D4A876",
        clay: "#A0492A",
        terracotta: "#C16A32",
        coal: "#2D2522",
        quartz: "#EFE5D2",
        bluestone: "#5A5854"
      },
      fontFamily: {
        display: ["var(--font-display)", "Fraunces", "Cormorant Garamond", "serif"],
        sans: ["var(--font-sans)", "Inter", "system-ui", "sans-serif"]
      },
      letterSpacing: {
        wider: "0.08em",
        widest: "0.22em"
      },
      backgroundImage: {
        "stone-grain":
          "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0.16  0 0 0 0 0.15  0 0 0 0 0.13  0 0 0 0.08 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")"
      }
    }
  },
  plugins: []
};

export default config;
