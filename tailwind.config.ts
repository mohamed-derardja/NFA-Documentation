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
        sehatak: {
          teal: "#0996A7",
          green: "#62BA80",
          bg: "#f8fafc",
          text: "#1e293b",
        },
        background: "var(--background)",
        foreground: "var(--foreground)",
      },
      boxShadow: {
        'sehatak': '0 4px 20px -2px rgba(9, 150, 167, 0.15)',
        'sehatak-hover': '0 8px 30px -4px rgba(9, 150, 167, 0.25)',
      },
      backgroundImage: {
        'sehatak-gradient': 'linear-gradient(to right, #0996A7, #62BA80)',
      },
      fontFamily: {
        sans: ['var(--font-tajawal)'],
      },
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
  ],
};
export default config;
