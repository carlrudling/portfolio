import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        serif: ["Playfair Display", "Merriweather", "Lora", "Georgia", "serif"],
      },
      backgroundImage: {
        "gradient-blue": "linear-gradient(135deg, #e0f2fe 0%, #bae6fd 100%)",
      },
      colors: {
        "light-blue-50": "#f0f9ff",
        "light-blue-100": "#e0f2fe",
        "light-blue-200": "#bae6fd",
      },
    },
  },
  plugins: [],
};
export default config;
