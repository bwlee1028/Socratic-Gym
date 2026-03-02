/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    darkMode: "class",
    theme: {
        extend: {
            colors: {
                "primary": "#705dac",
                "accent-gold": "#D4AF37",
                "creamy-gold": "#F5E6BE",
                "background-dark": "#0F0E17",
            },
            fontFamily: {
                "display": ["Playfair Display", "Noto Serif KR", "serif"],
                "sans": ["Noto Sans KR", "sans-serif"]
            },
            borderRadius: {
                "DEFAULT": "1rem",
                "lg": "2rem",
                "xl": "3rem",
                "full": "9999px"
            },
        },
    },
    plugins: [],
}
