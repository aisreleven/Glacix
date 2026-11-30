import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        glacix: {
          50: "#f0f9ff",
          100: "#e0f2fe",
          200: "#bae6fd",
          300: "#7dd3fc",
          400: "#38bdf8",
          500: "#0ea5e9", // Ice-blue primary
          600: "#0284c7",
          700: "#0369a1",
          800: "#075985",
          900: "#0c4a6e",
          950: "#082f49",
        },
        navy: {
          800: "#111827",
          850: "#0f172a",
          900: "#0a0f1d", // Midnight navy sidebar
          950: "#060913",
        },
        brand: {
          orange: "#FF6000",
          orangeHover: "#E65500",
          orangeLight: "#FFF4ED",
          charcoal: "#161513", // Mindlabs deep warm charcoal
          charcoalDark: "#0F0E0D",
          charcoalLight: "#242220",
          surface: "#F8FAFC",
        },
        surface: {
          light: "#f8fafc",
          card: "#ffffff",
          dark: "#0f172a",
          darkcard: "#1e293b",
          border: "#e2e8f0",
          darkborder: "#334155",
        },
      },
      fontFamily: {
        sans: ["Inter", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "Roboto", "sans-serif"],
        mono: ["JetBrains Mono", "ui-monospace", "SFMono-Regular", "monospace"],
      },
    },
  },
  plugins: [],
};

export default config;
