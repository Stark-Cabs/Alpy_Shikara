/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Backwater dusk palette — replaces the flat dark-green from the mockup
        "ivory-soft": "#FAF7EF", // page background
        "ivory-deep": "#F3EEE0", // recessed panels / card wells on light bg
        ink: "#0C1815",         // near-black backwater green — dark sections
        "ink-soft": "#16241F",  // cards sitting on the dark sections
        moss: "#5C7A68",        // secondary green — icons, muted copy on light bg
        "moss-deep": "#2F4A3A", // deeper green accent, used sparingly (badges)
        brass: "#C4972B",       // primary gold accent
        "brass-light": "#E3B65B",
        "brass-dark": "#8F6C1C",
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
        soft: "0 20px 60px -20px rgba(12, 24, 21, 0.25)",
        "soft-lg": "0 30px 80px -20px rgba(12, 24, 21, 0.35)",
      },
      borderRadius: {
        xl2: "1.25rem",
      },
    },
  },
  plugins: [],
};