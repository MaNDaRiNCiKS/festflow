/** @type {import('tailwindcss').Config} */
const token = (name) => `hsl(var(--${name}) / <alpha-value>)`;

export default {
  darkMode: ["class"],
  content: ["./index.html", "./src/**/*.{ts,tsx,js,jsx}"],
  theme: {
    container: {
      center: true,
      padding: { DEFAULT: "1rem", sm: "1.5rem", xl: "2.5rem" },
      screens: { "2xl": "1360px" },
    },
    extend: {
      fontFamily: {
        display: ['"Geologica"', "system-ui", "sans-serif"],
        sans: ['"Golos Text"', "system-ui", "sans-serif"],
        mono: ['"IBM Plex Mono"', "ui-monospace", "monospace"],
      },
      colors: {
        border: token("border"),
        input: token("input"),
        ring: token("ring"),
        background: token("background"),
        foreground: token("foreground"),
        primary: { DEFAULT: token("primary"), foreground: token("primary-foreground") },
        secondary: { DEFAULT: token("secondary"), foreground: token("secondary-foreground") },
        muted: { DEFAULT: token("muted"), foreground: token("muted-foreground") },
        accent: { DEFAULT: token("accent"), foreground: token("accent-foreground") },
        destructive: { DEFAULT: token("destructive"), foreground: token("destructive-foreground") },
        popover: { DEFAULT: token("popover"), foreground: token("popover-foreground") },
        card: { DEFAULT: token("card"), foreground: token("card-foreground") },
        hot: { DEFAULT: token("hot"), foreground: token("hot-foreground") },
        success: token("success"),
        warning: token("warning"),
      },
      borderRadius: {
        sm: "calc(var(--radius) - 8px)",
        md: "calc(var(--radius) - 6px)",
        lg: "calc(var(--radius) - 4px)",
        xl: "var(--radius)",
        "2xl": "calc(var(--radius) + 6px)",
        "3xl": "calc(var(--radius) + 12px)",
      },
      keyframes: {
        marquee: { from: { transform: "translateX(0)" }, to: { transform: "translateX(calc(-100% - var(--gap)))" } },
        // Error page: the equalizer plays, the sound cuts out (bars collapse, a flatline appears), then it recovers.
        "eq-drop": {
          "0%, 100%": { transform: "scaleY(0.3)" },
          "10%": { transform: "scaleY(0.9)" },
          "20%": { transform: "scaleY(0.45)" },
          "30%": { transform: "scaleY(0.8)" },
          "40%": { transform: "scaleY(0.35)" },
          "50%": { transform: "scaleY(1)" },
          "57%": { transform: "scaleY(0.55)" },
          "63%, 88%": { transform: "scaleY(0.05)" },
        },
        flatline: {
          "0%, 60%, 92%, 100%": { opacity: "0", transform: "scaleX(0.2)" },
          "64%, 88%": { opacity: "1", transform: "scaleX(1)" },
          "70%, 78%": { opacity: "0.35" },
        },
      },
      animation: {
        marquee: "marquee var(--duration) linear infinite",
        "eq-drop": "eq-drop 3.6s ease-in-out infinite",
        flatline: "flatline 3.6s ease-in-out infinite",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};
