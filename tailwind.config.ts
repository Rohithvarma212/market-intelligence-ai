import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["var(--font-space-grotesk)", "system-ui", "sans-serif"],
        body: ["var(--font-dm-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-monospace)", "monospace"],
      },
      colors: {
        canvas: {
          light: "#F4F5F5",
          dark: "#0C0D0E",
        },
        surface: {
          light: "#FFFFFF",
          dark: "#141517",
        },
        text: {
          primary: {
            light: "#09090B",
            dark: "#F4F4F5",
          },
          muted: {
            light: "#44444B",
            dark: "#A1A1AA",
          },
        },
        border: {
          light: "#D6D6DB",
          dark: "#27272A",
        },
        primary: {
          DEFAULT: "#13707C",
          subtle: "rgba(19, 112, 124, 0.05)",
          soft: "rgba(19, 112, 124, 0.10)",
          border: "rgba(19, 112, 124, 0.25)",
        },
        accent: {
          DEFAULT: "#611DA5",
          subtle: "rgba(97, 29, 165, 0.08)",
        },
      },
      borderRadius: {
        sm: "var(--radius-sm)",
        md: "var(--radius-md)",
        lg: "var(--radius-lg)",
        xl: "var(--radius-xl)",
      },
      letterSpacing: {
        tightest: "-0.03em",
        tight: "-0.015em",
        normal: "0.01em",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
