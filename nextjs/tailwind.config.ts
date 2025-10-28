import type { Config } from "tailwindcss";
const config: Config = {
  darkMode: ["class"],
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#A3C4F3",
        accent: "#F5B5FC",
        base: "#FDFCFB"
      },
      borderRadius: { xl: "1rem" }
    }
  },
  plugins: []
};
export default config;


