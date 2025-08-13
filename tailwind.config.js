// tailwind.config.js
module.exports = {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      keyframes: {
        fadeInSlow: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        fadeInSlow: "fadeInSlow 1.2s ease-out forwards",
        'spin-slow': 'spin 12s linear infinite',
      },
    },
  },
  plugins: [],
};
