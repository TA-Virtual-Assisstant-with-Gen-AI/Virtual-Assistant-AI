import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":
          "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
      },
      fontFamily: {
        'poppins': ['Poppins', 'sans-serif'],
      },
      fontSize: {
        '48': '48px',
        '36': '36px',
        '30': '30px',
        '24': '24px',
        '20': '20px',
        '16': '16px',
        '14': '14px',
        '18': '18px',
        '12': '12px',
      },
      fontWeight: {
        'bold': '700',
        'semibold': '600',
        'medium': '500',
        'normal':'400'
      }
    },
  },
  plugins: [],
};
export default config;
