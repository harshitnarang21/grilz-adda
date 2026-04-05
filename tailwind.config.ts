import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#6366F1", // Electric Indigo
        accent: "#06B6D4", // Cyan
        background: "#030712", // Very dark navy/black
        surface: "#111827", // Slightly lighter for cards
        border: "#1F2937",
        text: {
          main: "#F9FAFB",
          muted: "#9CA3AF"
        }
      },
    },
  },
  plugins: [],
};
export default config;
