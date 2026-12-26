/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: { DEFAULT: "#D81B8A", dark: "#B0156F" },
        surface: { DEFAULT: "#111117", raised: "#18181F" },
      },
    },
  },
  plugins: [require("daisyui")],
  // One dark theme everywhere. daisyUI's defaults follow the visitor's light/dark setting, which is what
  // made some sections white and others slate on different devices.
  daisyui: {
    themes: [
      {
        kaagaz: {
          primary: "#D81B8A",
          "primary-content": "#ffffff",
          secondary: "#3B0E2C",
          accent: "#D81B8A",
          neutral: "#18181F",
          "base-100": "#0A0A0F",
          "base-200": "#111117",
          "base-300": "#18181F",
          "base-content": "#E5E7EB",
        },
      },
    ],
    darkTheme: "kaagaz",
  },
}
