import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        vedha: {
          dark: "#141518",
          charcoal: "#1F2127",
          warmGray: "#F6F4F0",
          cream: "#FAF8F5",
          sand: "#EFECE6",
          terracotta: "#B4654A",
          bronze: "#966E58",
          gold: "#C59B63",
          accent: "#A76B43",
          border: "#E5E1D8",
          textMuted: "#6B6964",
          cardBg: "#FFFFFF",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        serif: ["var(--font-serif)", "Georgia", "serif"],
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
      },
      animation: {
        fadeIn: "fadeIn 0.8s ease-in-out forwards",
      },
    },
  },
  plugins: [],
};
export default config;
