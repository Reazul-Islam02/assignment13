import daisyui from "daisyui";

/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
                heading: ['Outfit', 'sans-serif'],
            },
            colors: {
                primary: '#4F46E5', // Indigo 600
                secondary: '#8B5CF6', // Violet 500
                accent: '#F59E0B', // Amber 500
            }
        },
    },
    plugins: [
        daisyui,
    ],
    daisyui: {
        themes: ["light", "corporate", "bumblebee"], // Adding some professional themes
    },
}
