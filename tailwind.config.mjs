/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{astro,html,js,jsx,md,mdx,ts,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        bg: {
          DEFAULT: "#FFFFFF",
          dark: "#0B0B0F",
        },
        fg: {
          DEFAULT: "#0B0B0F",
          dark: "#F5F5F7",
        },
        muted: {
          DEFAULT: "#64748B",
          dark: "#94A3B8",
        },
        border: {
          DEFAULT: "#E5E7EB",
          dark: "#1F2937",
        },
        accent: {
          DEFAULT: "#1E2A78",
          dark: "#6C7BFF",
        },
      },
      fontFamily: {
        sans: ['"Inter Variable"', "Inter", "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "monospace"],
      },
      maxWidth: {
        prose: "720px",
        content: "960px",
      },
    },
  },
  plugins: [],
};
