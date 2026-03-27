/** @type {import('tailwindcss').Config} */
module.exports = {
  // NOTE: Update this to include the paths to all of your component files.
  content: [
    "./src/app/**/*.{js,jsx,ts,tsx}",
    "./src/components/**/*.{js,jsx,ts,tsx}",
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#3b82f6", // blue-500
          dark: "#2563eb", // blue-600
        },
        sidebar: {
          DEFAULT: "#ffffff",
          dark: "#000000",
        },
        cyan: {
          DEFAULT: "#06b6d4",
        },
        indigo: {
          DEFAULT: "#6366f1",
        },
        accent: "#3b82f6",
        background: {
          light: "#ffffff",
          dark: "#000000",
          element: {
            light: "#F0F0F3",
            dark: "#212225",
          },
        },
        glass: {
          light: "rgba(255, 255, 255, 0.7)",
          dark: "rgba(0, 0, 0, 0.7)",
        },
      },
      fontFamily: {
        sans: ["Spline Sans", "Inter", "sans-serif"],
        rounded: ["SF Pro Rounded", "sans-serif"],
      },
    },
  },
  plugins: [],
};
