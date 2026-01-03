/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#0fc1e0",
        secondary: "#fbbf24",
        surfaceBlue: "#EAF3FA",
        surfaceGreen: "#E6F4F1",
        textMain: "#1F2937",
      },
    },
  },
  plugins: [],
};
