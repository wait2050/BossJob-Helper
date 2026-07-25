/** @type {import('tailwindcss').Config} */

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: "1.25rem",
        lg: "2rem",
        xl: "3rem",
      },
    },
    extend: {
      colors: {
        cream: "#FFF4E6",
        ink: "#0F0F0F",
        pink: "#FF2D6F",
        blue: "#2D3CFF",
        sun: "#FFD600",
      },
      fontFamily: {
        display: ['"Bricolage Grotesque"', '"Noto Sans SC"', "sans-serif"],
        body: ['"Plus Jakarta Sans"', '"Noto Sans SC"', "sans-serif"],
      },
      fontSize: {
        mega: ["clamp(3rem, 9vw, 8rem)", { lineHeight: "0.95", letterSpacing: "-0.03em" }],
        hero: ["clamp(2.5rem, 6vw, 5rem)", { lineHeight: "1", letterSpacing: "-0.02em" }],
      },
      borderRadius: {
        blob: "42% 58% 63% 37% / 41% 44% 56% 59%",
      },
      boxShadow: {
        hard: "8px 8px 0 0 #0F0F0F",
        "hard-sm": "4px 4px 0 0 #0F0F0F",
        "hard-pink": "8px 8px 0 0 #FF2D6F",
        "hard-blue": "8px 8px 0 0 #2D3CFF",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        blob: {
          "0%,100%": { borderRadius: "42% 58% 63% 37% / 41% 44% 56% 59%" },
          "50%": { borderRadius: "58% 42% 37% 63% / 56% 59% 41% 44%" },
        },
        float: {
          "0%,100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-14px)" },
        },
      },
      animation: {
        marquee: "marquee 28s linear infinite",
        blob: "blob 8s ease-in-out infinite",
        float: "float 6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
