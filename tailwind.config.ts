import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        canvas: {
          DEFAULT: "#FAFAF8",
          secondary: "#F1F3F5",
          white: "#FFFFFF",
        },
        ink: {
          primary: "#171A21",
          secondary: "#475467",
          muted: "#667085",
        },
        brand: {
          DEFAULT: "#2457D6",
          hover: "#1947B8",
          soft: "#EAF0FF",
        },
        line: {
          DEFAULT: "#E4E7EC",
          strong: "#D0D5DD",
        },
      },
      fontFamily: {
        display: ['"Manrope"', "system-ui", "-apple-system", "sans-serif"],
        sans: ['"Inter"', "system-ui", "-apple-system", "sans-serif"],
      },
      boxShadow: {
        subtle: "0 1px 2px rgba(23, 26, 33, 0.04), 0 6px 20px rgba(23, 26, 33, 0.04)",
      },
    },
  },
  plugins: [],
};

export default config;
