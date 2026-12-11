import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        paper: "#faf7f2",
        accent: "#4f46e5",
      },
    },
  },
  plugins: [],
};

export default config;
