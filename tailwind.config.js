/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}", "./public/index.html"],
  theme: {
    extend: {
      colors: {
        void: "#030303",
        glass: "rgba(255, 255, 255, 0.07)",
        cyanGlow: "#22d3ee",
        violetGlow: "#a78bfa",
        limeGlow: "#a3e635",
      },
      boxShadow: {
        glow: "0 0 24px rgba(34, 211, 238, 0.16)",
        violet: "0 0 24px rgba(167, 139, 250, 0.16)",
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "radial-grid":
          "radial-gradient(circle at 20% 20%, rgba(34, 211, 238, 0.16), transparent 28%), radial-gradient(circle at 82% 18%, rgba(167, 139, 250, 0.14), transparent 30%), radial-gradient(circle at 50% 82%, rgba(163, 230, 53, 0.08), transparent 24%)",
      },
    },
  },
  plugins: [],
};
