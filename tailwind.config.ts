import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: { DEFAULT: "#0B1B2B", 900: "#07131F", 800: "#0B1B2B", 700: "#13293F", 600: "#1E3A55" },
        mint: { DEFAULT: "#3FD0B0", 50: "#ECFBF7", 100: "#CFF5EB", 300: "#7FE3CC", 400: "#3FD0B0", 500: "#1FB394", 600: "#148F76" },
        pearl: "#F7F5F0",
        gold: "#E6B566",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "Georgia", "serif"],
      },
      boxShadow: {
        soft: "0 1px 2px rgba(11,27,43,.04), 0 12px 32px -12px rgba(11,27,43,.18)",
        glow: "0 0 0 1px rgba(63,208,176,.35), 0 20px 60px -20px rgba(63,208,176,.55)",
      },
      keyframes: {
        rise: { "0%": { opacity: "0", transform: "translateY(14px)" }, "100%": { opacity: "1", transform: "translateY(0)" } },
        marquee: { "0%": { transform: "translateX(0)" }, "100%": { transform: "translateX(-50%)" } },
      },
      animation: {
        rise: "rise .7s cubic-bezier(.2,.7,.2,1) both",
        marquee: "marquee 40s linear infinite",
      },
    },
  },
  plugins: [],
};
export default config;
