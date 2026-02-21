/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                background: '#0d0d1a', // Void Black
                surface: '#1a1744',    // Deep Midnight Navy
                accent: '#2d1b69',     // Royal Indigo
                primary: '#c9a84c',    // Antique Gold
                secondary: '#e8d5a3',  // Parchment Gold
                textMain: '#faf6f0',   // Cream
                support: '#6b8f71',    // Forest Sage
                emotional: '#c4636a',  // Dusty Rose
            },
            fontFamily: {
                display: ['"Cormorant Garamond"', 'serif'],
                body: ['"DM Sans"', 'sans-serif'],
                mono: ['"DM Mono"', 'monospace'],
            },
        }
    },
    plugins: [],
}
