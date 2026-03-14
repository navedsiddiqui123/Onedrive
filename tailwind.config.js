/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        ms: {
          blue:        "#0078D4",
          blueDark:    "#005A9E",
          blueLight:   "#EFF6FC",
          teal:        "#038387",
          tealLight:   "#E6F4F4",
          purple:      "#7719AA",
          purpleLight: "#F3E8FD",
          green:       "#107C10",
          greenLight:  "#DFF6DD",
          amber:       "#D83B01",
          amberLight:  "#FFF4CE",
          gray50:      "#FAF9F8",
          gray100:     "#F3F2F1",
          gray200:     "#E1DFDD",
          gray400:     "#A19F9D",
          gray600:     "#605E5C",
          gray900:     "#201F1E",
        }
      },
      fontFamily: {
        sans: ["Inter", "-apple-system", "system-ui", "sans-serif"],
      },
      borderRadius: {
        "xl2": "20px",
        "3xl": "24px",
      },
      boxShadow: {
        "card":    "0 2px 8px rgba(0,0,0,0.08)",
        "card-md": "0 4px 16px rgba(0,0,0,0.12)",
        "sheet":   "0 -4px 32px rgba(0,0,0,0.15)",
      },
      animation: {
        "shimmer":    "shimmer 1.5s infinite",
        "pulse-slow": "pulse 3s infinite",
        "sparkle":    "sparkle 2s ease-in-out infinite",
        "slide-up":   "slideUp 300ms cubic-bezier(0.32, 0.72, 0, 1)",
        "fade-in":    "fadeIn 200ms ease-out",
      },
      keyframes: {
        shimmer: {
          "0%":   { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        sparkle: {
          "0%, 100%": { opacity: 1, transform: "scale(1) rotate(0deg)" },
          "50%":      { opacity: 0.7, transform: "scale(1.2) rotate(15deg)" },
        },
        slideUp: {
          from: { transform: "translateY(100%)", opacity: 0 },
          to:   { transform: "translateY(0)", opacity: 1 },
        },
        fadeIn: {
          from: { opacity: 0 },
          to:   { opacity: 1 },
        },
      },
    },
  },
  plugins: [],
}
