import type { Config } from "tailwindcss";

export default {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#1DB954", // Spotify Green
          light: "#1ED760", // Slightly lighter variant
          dark: "#199342", // Slightly darker variant
        },
        background: {
          DEFAULT: "#121212", // Dark Charcoal
          secondary: "#1C1C1C", // Slightly lighter dark
        },
        text: {
          primary: "#ffffff", // White
          secondary: "#B3B3B3", // Light Gray
          muted: "#808080", // Muted Gray for less important text
        },
        accent: {
          red: "#E50914", // Netflix Red
          gold: "#FFD700", // Golden for highlights
          orange: "#FF5733", // Vivid Orange for new arrivals
        },
        card: {
          DEFAULT: "#1E1E1E", // Darker Gray for cards
          border: "#272727", // Border color for cards
        },
      },
    },
  },
  plugins: [],
} satisfies Config;
