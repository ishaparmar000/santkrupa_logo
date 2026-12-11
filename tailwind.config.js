/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        charcoal: {
          50: "#f6f6f6",
          100: "#e7e7e7",
          200: "#d1d1d1",
          300: "#b0b0b0",
          400: "#888888",
          500: "#6d6d6d",
          600: "#5d5d5d",
          700: "#4f4f4f",
          800: "#2a2725",
          900: "#1a1816",
          950: "#0f0e0d",
        },
        gold: {
          50: "#faf7ee",
          100: "#f4edcc",
          200: "#ecd999",
          300: "#e2c061",
          400: "#d9a836",
          500: "#c89124",
          600: "#a9701c",
          700: "#844f19",
          800: "#6e3f1b",
          900: "#5c341b",
          950: "#341b0b",
        },
        sand: {
          50: "#fcfaf7",
          100: "#f7f3ec",
          200: "#eee4d6",
          300: "#e2cfb7",
          400: "#d3b392",
          500: "#c69b73",
        },
      },
      fontFamily: {
        serif: ["var(--font-playfair)", "Georgia", "serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        luxury: "0 20px 40px -15px rgba(26, 24, 22, 0.08), 0 0 1px 1px rgba(212, 175, 55, 0.15)",
        "luxury-hover": "0 30px 60px -15px rgba(26, 24, 22, 0.16), 0 0 2px 1px rgba(212, 175, 55, 0.3)",
        glow: "0 0 25px rgba(217, 168, 54, 0.25)",
      },
      animation: {
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        float: "float 6s ease-in-out infinite",
        marquee: "marquee 35s linear infinite",
        "marquee-reverse": "marquee-reverse 35s linear infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px) rotate(0deg)" },
          "50%": { transform: "translateY(-10px) rotate(0.5deg)" },
        },
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "marquee-reverse": {
          "0%": { transform: "translateX(-50%)" },
          "100%": { transform: "translateX(0%)" },
        },
      },
    },
  },
  plugins: [],
};
