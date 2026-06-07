import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        gold: "#F5B041",
        orange: "#FF7A00",
        dark: "#080808",
        panel: "#111111"
      }
    }
  },
  plugins: []
};

export default config;
