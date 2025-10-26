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
        healthcare: {
          red: {
            DEFAULT: "#DC2626",
            light: "#FEE2E2",
          },
          yellow: {
            DEFAULT: "#F59E0B",
            light: "#FEF3C7",
          },
          green: {
            DEFAULT: "#10B981",
            light: "#D1FAE5",
          },
          blue: {
            DEFAULT: "#3B82F6",
            light: "#DBEAFE",
          },
        },
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":
          "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
      },
    },
  },
  plugins: [],
};
export default config;

