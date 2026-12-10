import forms from "@tailwindcss/forms";
import containerQueries from "@tailwindcss/container-queries";

/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        primary: "#B6F36B",
        "on-primary": "#080808",
        "primary-container": "#1F3700",
        "on-primary-container": "#D2FF9A",
        secondary: "#1C1B1B",
        "on-secondary": "#F5F5F5",
        surface: "#080808",
        "surface-container-low": "#0C0C0C",
        "surface-container": "#111111",
        "surface-container-high": "#181818",
        "on-surface": "#F5F5F5",
        "on-surface-variant": "#929292",
        outline: "#3A3A3A",
        "outline-variant": "#222222",
        error: "#FF5449",
        "on-error": "#080808",
      },
      borderRadius: {
        none: "0px",
        sm: "2px",
        DEFAULT: "4px",
        md: "6px",
        lg: "8px",
        full: "9999px",
      },
      spacing: {
        "gutter-xs": "4px",
        "gutter-sm": "8px",
        "gutter-md": "16px",
        "gutter-lg": "24px",
        "gutter-xl": "32px",
        "section-sm": "48px",
        "section-lg": "96px",
        "section-xl": "128px",
        "page-margin": "24px",
      },
      fontFamily: {
        display: ['"Geist"', "sans-serif"],
        headline: ['"Geist"', "sans-serif"],
        title: ['"Geist"', "sans-serif"],
        body: ['"Geist"', "sans-serif"],
        label: ['"Geist Mono"', "sans-serif"],
      },
      fontSize: {
        "display-lg": [
          "64px",
          {
            lineHeight: "68px",
            letterSpacing: "-1.5px",
            fontWeight: "500",
          },
        ],
        "display-lg-mobile": [
          "32px",
          {
            lineHeight: "36px",
            letterSpacing: "-0.75px",
            fontWeight: "500",
          },
        ],
        "headline-lg": [
          "40px",
          {
            lineHeight: "46px",
            letterSpacing: "-0.8px",
            fontWeight: "500",
          },
        ],
        "headline-lg-mobile": [
          "28px",
          {
            lineHeight: "34px",
            letterSpacing: "-0.5px",
            fontWeight: "500",
          },
        ],
        "headline-md": [
          "28px",
          {
            lineHeight: "34px",
            letterSpacing: "-0.5px",
            fontWeight: "500",
          },
        ],
        "title-lg": [
          "22px",
          {
            lineHeight: "28px",
            letterSpacing: "-0.3px",
            fontWeight: "500",
          },
        ],
        "title-md": [
          "18px",
          {
            lineHeight: "24px",
            letterSpacing: "-0.2px",
            fontWeight: "500",
          },
        ],
        "body-lg": [
          "18px",
          {
            lineHeight: "28px",
            letterSpacing: "0px",
            fontWeight: "400",
          },
        ],
        "body-md": [
          "15px",
          {
            lineHeight: "24px",
            letterSpacing: "0px",
            fontWeight: "400",
          },
        ],
        "label-lg": [
          "14px",
          {
            lineHeight: "20px",
            letterSpacing: "0.2px",
            fontWeight: "500",
          },
        ],
        "label-md": [
          "12px",
          {
            lineHeight: "16px",
            letterSpacing: "0.8px",
            fontWeight: "500",
          },
        ],
        "label-sm": [
          "11px",
          {
            lineHeight: "16px",
            letterSpacing: "1px",
            fontWeight: "400",
          },
        ],
      },
      transitionDuration: {
        "state-change": "150ms",
        "link-shift": "200ms",
        reveal: "400ms",
      },
      transitionDelay: {
        "state-change": "0ms",
        "link-shift": "0ms",
        reveal: "0ms",
      },
      transitionTimingFunction: {
        "state-change": "ease-out",
        "link-shift": "cubic-bezier(0.2, 0, 0, 1)",
        reveal: "cubic-bezier(0.16, 1, 0.3, 1)",
      },
    },
  },
  plugins: [forms, containerQueries],
};
