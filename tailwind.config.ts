import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        graphite: "#252525",
        graphiteSoft: "#343230",
        paper: "#fbf8f2",
        card: "#fffdf8",
        ink: "#23211f",
        muted: "#756f66",
        line: "#e7dfd2",
        gold: "#b98d44",
        goldSoft: "#f4e8d0",
        sage: "#536b5b",
        bluegrey: "#5f6d77",
        cranberry: "#8f4b4b"
      },
      boxShadow: {
        soft: "0 18px 55px rgba(37, 37, 37, 0.08)"
      }
    }
  },
  plugins: []
};

export default config;
