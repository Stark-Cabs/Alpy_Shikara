/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Backwater palette, pulled from the logo — green foliage, teal
        // water ripples, red lettering, black boat. No gold/brass.
        "ivory-soft": "#FBF7EC",  // primary page background
        "ivory-deep": "#F3ECDA", // recessed panels / wells on the page bg
        sand: "#F1E6D0",         // warm alternate section background
        lagoon: "#E7F0E8",       // soft backwater-green alternate section background

        ink: "#153B32",          // deep foliage green — headings & body text (NOT a bg)
        "ink-soft": "#1F5245",   // lighter, secondary text/borders/hovers

        teal: "#1C6E82",         // from the logo's water ripples — icons, eyebrows, links, stars
        "teal-light": "#4FA2B5",
        "teal-dark": "#124C5A",

        rosewood: "#B3372B",     // from the logo's red lettering — buttons/CTAs & wordmark only
        "rosewood-light": "#D1584A",
        "rosewood-dark": "#8A2A20",

        moss: "#5C8A73",         // muted sage — tertiary icon accent
        "moss-deep": "#2A4A3B",  // deep moss — small badges only, never full sections
      },
      fontFamily: {
        display: ["'Fraunces'", "ui-serif", "Georgia", "serif"],
        body: ["'Inter'", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["'JetBrains Mono'", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      letterSpacing: {
        widest2: "0.28em",
      },
      boxShadow: {
        soft: "0 20px 60px -20px rgba(21, 59, 50, 0.15)",
        "soft-lg": "0 30px 80px -20px rgba(21, 59, 50, 0.22)",
      },
      borderRadius: {
        xl2: "1.25rem",
      },
    },
  },
  plugins: [],
};