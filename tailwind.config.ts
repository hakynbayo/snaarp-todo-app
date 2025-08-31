module.exports = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx}", // adjust to your project structure
  ],
  theme: {
    extend: {
      colors: {
        primary: "#000000",
        gray: {
          DEFAULT: "#525C66",
        },
        blue: {
          DEFAULT: "#0353F2",
        },
        "soft-blue": "#011932",
        ash: "#868F98",
      },
      fontFamily: {
        poppins: ["Poppins", "var(--font-sans)", "sans-serif"],
      },
      animation: {
        pulse: "pulse 1.5s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "fade-out": "fadeOut 300ms ease-in-out",
      },
      keyframes: {
        fadeOut: {
          "0%": { opacity: 1 },
          "100%": { opacity: 0, transform: "scale(0.95)" },
        },
      },
    },
  },
  plugins: [],
};
