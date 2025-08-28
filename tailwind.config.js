/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        sky: {
          50: "#f0f9ff",
          100: "#e0f2fe",
          200: "#bae6fd",
          300: "#7dd3fc",
          400: "#38bdf8",
          500: "#0ea5e9",
          600: "#0284c7",
          700: "#0369a1",
          800: "#075985",
          900: "#0c4a6e",
          // Extended accent shades
          950: "#052f49",
        },
        fuchsia: {
          50: "#fdf4ff",
          100: "#fae8ff",
          300: "#db2777",
          400: "#d026d6",
          500: "#c026d3",
          600: "#a21caf",
          700: "#86198f",
          900: "#5b0e5f",
        },
        violet: {
          50: "#f5f3ff",
          100: "#ede9fe",
          300: "#8b5cf6",
          400: "#7c3aed",
          500: "#6d28d9",
          600: "#5b21b6",
          700: "#4c1d95",
          900: "#2c0969",
        },
        amber: {
          50: "#fffbeb",
          100: "#fef3c7",
          300: "#fcd34d",
          400: "#fbbf24",
          500: "#f59e0b",
        },
        gray: {
          100: "#f5f5f5",
          300: "#d1d5db",
          400: "#9ca3af",
          600: "#4b5563",
          700: "#374151",
          900: "#111827",
        },
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        serif: ["Merriweather", "serif"],
        mono: ["Fira Code", "monospace"],
      },
      boxShadow: {
        // Subtle but elegant shadows
        "soft-md": "0 4px 14px 0 rgba(0,0,0,0.08)",
        "soft-lg": "0 10px 30px -10px rgba(0,0,0,0.06)",
      },
      borderRadius: {
        xl: "1rem",
        "2xl": "1.5rem",
      },
      keyframes: {
        floatup: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
        glowpulse: {
          "0%, 100%": { boxShadow: "0 0 6px 0 rgba(196, 181, 253, 0.7)" },
          "50%": { boxShadow: "0 0 14px 6px rgba(196, 181, 253, 0.9)" },
        },
        fadein: {
          "0%": { opacity: 0 },
          "100%": { opacity: 1 },
        },
        slideInUp: {
          "0%": { opacity: 0, transform: "translateY(10px)" },
          "100%": { opacity: 1, transform: "translateY(0)" },
        },
      },
      animation: {
        floatup: "floatup 4s ease-in-out infinite",
        glowpulse: "glowpulse 3s ease-in-out infinite",
        fadein: "fadein 1.5s ease forwards",
        slideinup: "slideInUp 0.9s ease forwards",
      },
      maxWidth: {
        "7xl": "80rem",
        "8xl": "90rem",
      },
      screens: {
        xs: "400px",
        "3xl": "1920px",
      },
      spacing: {
        18: "4.5rem", // e.g., for vertical margins/padding
        28: "7rem",
        76: "19rem",
        108: "27rem",
      },
    },
  },
  plugins: [],
};
