export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: "#0B2545",
        "navy-light": "#1B4F8A",
        teal: "#60A5FA",
        sky: "#E8F2FB",
        offwhite: "#F7F8FA",
        muted: "#5A6478",
        border: "#DEE5EF",
      },
      fontFamily: {
        serif: ["'Playfair Display'", "serif"],
        sans: ["'DM Sans'", "sans-serif"],
      },
    },
  },
  plugins: [],
}
