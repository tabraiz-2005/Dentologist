import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Near-black text & dark panels
        ink: { DEFAULT: "#0B0B0D", 900: "#060608", 800: "#0B0B0D", 700: "#1C1C21", 600: "#2B2B31" },
        // Brand lavender / iris
        iris: {
          DEFAULT: "#8B6CF0",
          50: "#F5F2FE",
          100: "#ECE6FD",
          200: "#D9CEFB",
          300: "#BCA9F8",
          400: "#9E85F4",
          500: "#8B6CF0",
          600: "#7250E0",
          700: "#5A3CBB",
        },
        orchid: "#E3A6F2", // soft pink glow
        coral: "#E5484D", // highlight stat
        pearl: "#FBFBFC", // page sheet
        frame: "#EBEBED", // outer frame
        mist: "#F3F3F5", // soft card
        muted: "#5D5D68",
        brand: { cyan: "#19C3F0", blue: "#3B5BFA", purple: "#7B2FF0", navy: "#1B1150" },
      },
      fontFamily: {
        sans: ['"Geist Variable"', "system-ui", "sans-serif"],
        display: ['"Geist Variable"', "system-ui", "sans-serif"],
        mono: ['"Geist Mono Variable"', "ui-monospace", "monospace"],
      },
      boxShadow: {
        soft: "0 1px 2px rgba(11,11,13,.04), 0 24px 48px -24px rgba(11,11,13,.18)",
        float: "0 20px 60px -20px rgba(11,11,13,.45)",
        glow: "0 0 0 1px rgba(139,108,240,.25), 0 20px 60px -20px rgba(139,108,240,.6)",
      },
      keyframes: {
        rise: { "0%": { opacity: "0", transform: "translateY(16px)" }, "100%": { opacity: "1", transform: "translateY(0)" } },
        marquee: { "0%": { transform: "translateX(0)" }, "100%": { transform: "translateX(-50%)" } },
        pulseDot: { "0%,100%": { opacity: "1" }, "50%": { opacity: ".35" } },
        float: { "0%,100%": { transform: "translateY(0)" }, "50%": { transform: "translateY(-10px)" } },
        draw: { "0%": { strokeDashoffset: "600" }, "100%": { strokeDashoffset: "0" } },
        ping2: { "0%": { transform: "scale(1)", opacity: ".6" }, "100%": { transform: "scale(2.6)", opacity: "0" } },
        pop: { "0%": { opacity: "0", transform: "translateY(10px) scale(.96)" }, "100%": { opacity: "1", transform: "none" } },
      },
      animation: {
        rise: "rise .9s cubic-bezier(.2,.7,.2,1) both",
        marquee: "marquee 45s linear infinite",
        pulseDot: "pulseDot 1.6s ease-in-out infinite",
        float: "float 6s ease-in-out infinite",
        draw: "draw 2.4s cubic-bezier(.6,.1,.2,1) .4s both",
        ping2: "ping2 2.2s cubic-bezier(0,0,.2,1) infinite",
        pop: "pop .5s cubic-bezier(.2,.7,.2,1) both",
      },
    },
  },
  plugins: [],
};
export default config;
